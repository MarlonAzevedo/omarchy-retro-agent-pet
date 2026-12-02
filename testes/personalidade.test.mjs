import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const source = readFileSync(new URL('../Model.js', import.meta.url), 'utf8').replace(/^\.pragma library\s*/, '')
const Model = new Function(source + '; return { petRows, characterFromJson, characterList, characterId, characterName, setCharacters, mood, pettingDetected, celebrationTrigger, format }')()
Model.setCharacters(['computer', 'cat', 'robot', 'dog', 'axolotl'].map(id =>
  Model.characterFromJson(readFileSync(new URL(`../characters/${id}.json`, import.meta.url), 'utf8'), `${id}.json`)), [])
const golden = JSON.parse(readFileSync(new URL('./fixtures/personagens-23aa180.json', import.meta.url), 'utf8'))

function sample(id = 'custom') {
  return { id, name: { pt: 'Meu pet', en: 'My pet' }, frames: 2,
    base: Array.from({ length: 16 }, () => '................'),
    eyes: [[5, 6], [10, 6]], face: 'B', mouth: [[7, 8], [8, 8]], work: [[6, 12], [9, 12]],
    overlays: [], detail: [] }
}

test('C1: sprites originais em todos os estados, quadros e tamanhos', () => {
  for (const [character, states] of Object.entries(golden))
    for (const [state, frames] of Object.entries(states))
      for (const [frame, sizes] of Object.entries(frames))
        for (const [size, expected] of Object.entries(sizes)) {
          const rows = Model.petRows(state, Number(frame), character, size === '32')
          const digest = createHash('sha256').update(rows.join('\n')).digest('hex')
          assert.equal(digest, expected, `${character}/${state}/${frame}/${size}`)
        }
})

test('C2: cópia do gato conserva o estilo em todos os tamanhos', () => {
  const cat = JSON.parse(readFileSync(new URL('../characters/cat.json', import.meta.url), 'utf8'))
  const copy = Model.characterFromJson(JSON.stringify({ ...cat, id: 'meu_gato' }), 'meu_gato.json')
  assert.ok(copy, 'cópia do gato inválida')
  for (const size of [false, true, 64])
    assert.deepEqual(Model.petRows('idle', 0, copy, size), Model.petRows('idle', 0, 'cat', size), `tamanho ${size}`)
})

test('painel 64x64 tem detalhe próprio e quatro fases por ação', () => {
  for (const character of ['computer', 'cat', 'robot', 'dog', 'axolotl']) {
    for (const state of ['working', 'attention', 'limit', 'celebrate', 'focus', 'sleep', 'petted']) {
      const frames = [0, 1, 2, 3].map(frame => Model.petRows(state, frame, character, 64))
      assert.ok(frames.every(rows => rows.length === 64 && rows.every(row => row.length === 64 && /^[.OECBFAZXHSGDRVWTUIJKYNPQ]+$/.test(row))), `${character}/${state}: tamanho ou paleta`)
      assert.equal(new Set(frames.map(rows => rows.join('\n'))).size, 4, `${character}/${state}: fases repetidas`)
    }
    const old = Model.petRows('idle', 0, character, true)
    const doubled = old.flatMap(row => [row.split('').map(pixel => pixel.repeat(2)).join('').repeat(1), row.split('').map(pixel => pixel.repeat(2)).join('')])
    assert.notDeepEqual(Model.petRows('idle', 0, character, 64), doubled, `${character}: apenas ampliação sem detalhe`)
  }
})

test('gotas de água do axolote animam acima da cabeça sem tocar a borda', () => {
  const effects = []
  for (let frame = 0; frame < 4; frame++) {
    const rows = Model.petRows('petted', frame, 'axolotl', 64)
    const effect = rows.slice(0, 8).map(row => row.slice(23, 42)).join('')
    assert.equal(rows[0].slice(23, 42), '.'.repeat(19), `quadro ${frame}: gota toca o topo`)
    assert.equal(rows[7].slice(23, 42), '.'.repeat(19), `quadro ${frame}: gota encosta na cabeça`)
    assert.match(effect, /Q/, `quadro ${frame}: falta água`)
    if (frame === 0) {
      assert.equal(rows[1][28], 'Q', 'gota sem ponta inclinada')
      assert.equal(rows[1][26], '.', 'gota começa larga no topo')
      assert.equal(rows[4][26], 'Q', 'gota sem corpo arredondado')
      assert.equal(rows[5][27], 'Q', 'gota sem base')
    }
    assert.doesNotMatch(effect, /A/, `quadro ${frame}: coração antigo continua visível`)
    effects.push(effect)
  }
  assert.equal(new Set(effects).size, 4, 'gotas não se movem entre os quadros')
})

test('magia do gato muda de posição em todos os quadros do carinho', () => {
  const positions = [[10, 17, 53, 8], [14, 9, 49, 15], [8, 12, 56, 10], [12, 6, 51, 17]]
  for (let frame = 0; frame < 4; frame++) {
    const rows = Model.petRows('petted', frame, 'cat', 64)
    const [leftX, leftY, rightX, rightY] = positions[frame]
    assert.equal(rows[leftY][leftX], 'G', `quadro ${frame}: magia esquerda ausente`)
    assert.equal(rows[rightY][rightX], 'G', `quadro ${frame}: magia direita ausente`)
    assert.doesNotMatch(rows.slice(4, 21).map(row => row.slice(0, 17) + row.slice(47)).join(''), /X/, 'blocos antigos ainda aparecem')
  }
})

test('gato pisca durante o carinho, o repouso e o trabalho', () => {
  function eyeGold(rows, center) {
    let count = 0
    for (let y = 29; y <= 39; y++)
      for (let x = center - 6; x <= center + 6; x++)
        if (rows[y][x] === 'I') count++
    return count
  }
  const petted = [0, 1, 2, 3].map(frame => Model.petRows('petted', frame, 'cat', 64))
  for (const center of [23, 41]) {
    const gold = petted.map(rows => eyeGold(rows, center))
    assert.ok(gold[0] > gold[1] && gold[1] > gold[2], `olho ${center} não fecha gradualmente: ${gold}`)
    assert.equal(gold[2], 0, `olho ${center} não fecha por completo`)
    assert.equal(gold[3], gold[1], `olho ${center} não reabre`)
    const working = Model.petRows('working', 0, 'cat', 64, 'normal', false)
    const blink = Model.petRows('working', 0, 'cat', 64, 'normal', true)
    assert.ok(eyeGold(working, center) > 0, `olho ${center} já estava fechado no trabalho`)
    assert.equal(eyeGold(blink, center), 0, `olho ${center} não pisca no trabalho`)
    const idle = Model.petRows('idle', 0, 'cat', 64, 'normal', false)
    const idleBlink = Model.petRows('idle', 0, 'cat', 64, 'normal', true)
    assert.ok(eyeGold(idle, center) > 0, `olho ${center} já estava fechado quando o gato estava ocioso`)
    assert.equal(eyeGold(idleBlink, center), 0, `olho ${center} não pisca quando o gato está ocioso`)
  }
})

test('corações do computador e do cachorro ficam fora do sprite de 64x64', () => {
  for (const character of ['computer', 'dog']) {
    const topRows = character === 'computer' ? 4 : 6
    for (let frame = 0; frame < 4; frame++) {
      const rows = Model.petRows('petted', frame, character, 64)
      for (let y = 0; y < topRows; y++)
        assert.equal(rows[y].slice(26, 38), '............', `${character}/${frame}: símbolo encosta na cabeça`)
    }
  }
})

test('axolote 64x64 redesenha rosto e guelras de forma visível', () => {
  const detailed = Model.petRows('idle', 0, 'axolotl', true)
  const enlarged = detailed.flatMap(row => {
    const doubled = row.split('').map(pixel => pixel.repeat(2)).join('')
    return [doubled, doubled]
  })
  const redesigned = Model.petRows('idle', 0, 'axolotl', 64)
  let changed = 0
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++)
    if (enlarged[y][x] !== redesigned[y][x]) changed++
  assert.ok(changed > 500, `Só ${changed} pixels mudaram; o redesenho ficou imperceptível`)
  for (const shade of ['R', 'V', 'W']) assert.ok(redesigned.join('').includes(shade), `Falta a cor ${shade}`)
})

test('axolote mantém olhos redondos com reflexo', () => {
  const rows = Model.petRows('idle', 0, 'axolotl', 64)
  for (const left of [18, 38]) {
    assert.notEqual(rows[24][left], 'E', 'canto superior quadrado')
    assert.notEqual(rows[31][left], 'E', 'canto inferior quadrado')
    assert.equal(rows[27][left + 3], 'E', 'centro do olho')
    assert.equal(rows[25][left + 2], 'G', 'reflexo ausente')
  }
})

test('axolote não tem faixa clara na testa e gato mágico aparece na prévia', () => {
  const axolotl = Model.petRows('idle', 0, 'axolotl', 64)
  for (let y = 16; y < 22; y++) assert.doesNotMatch(axolotl[y].slice(16, 48), /H/, `faixa na testa na linha ${y}`)
  const cat = Model.petRows('idle', 0, 'cat', 64)
  assert.equal(cat[8][30], 'V', 'chapéu roxo')
  assert.equal(cat[34][23], 'K', 'pupila')
  assert.ok(cat.join('').includes('I'), 'olhos amarelos ausentes')
  assert.equal(cat[51][32], 'Y', 'pingente dourado')
  const preview = Model.petRows('idle', 0, 'cat', true)
  assert.equal(preview.length, 32)
  assert.ok(preview.join('').includes('Y') && preview.join('').includes('I'), 'prévia perdeu chapéu ou olhos')
})

test('antena do ET fica inteira e computador conserva o desenho aprovado', () => {
  const computer = Model.petRows('idle', 0, 'computer', 64)
  assert.equal(createHash('sha256').update(computer.join('\n')).digest('hex'),
    '26b5cf9ccdc3b34cf5e8a46a721136d8643e2c7b572bc1e8db5cdfd38b12558b')
  for (const state of ['idle', 'working', 'attention', 'limit', 'celebrate']) for (let frame = 0; frame < 4; frame++) {
    const rows = Model.petRows(state, frame, 'robot', 64)
    assert.ok(rows.slice(0, 2).every(row => /^\.+$/.test(row.slice(25, 40))), `${state}/${frame}: ponta encostou no topo`)
  }
  const antenna = Model.petRows('idle', 0, 'robot', 64)
  const width = y => (antenna[y].slice(25, 40).match(/[^.]/g) || []).length
  assert.ok(width(3) < width(4) && width(4) < width(5) && width(5) > width(6), 'ponta da antena não é arredondada')
  assert.equal(antenna[7][32], 'B', 'haste da antena ficou invisível')
  assert.equal(antenna[8][32], 'B', 'antena não se liga à cabeça')
})

test('C4: JSON inválido é ignorado sem afetar os válidos', () => {
  const valid = JSON.stringify(sample())
  assert.equal(Model.characterFromJson(valid, 'custom.json').id, 'custom')
  const cases = [
    ['quebrado', '{'], ['vazio', ''],
    ['15 linhas', JSON.stringify({ ...sample(), base: sample().base.slice(1) })],
    ['pixel Q', JSON.stringify({ ...sample(), base: ['Q...............', ...sample().base.slice(1)] })],
    ['estilo desconhecido', JSON.stringify({ ...sample(), style: 'outro' })],
    ['id diferente', valid.replace('"custom"', '"outro"')],
    ['olhos fora', JSON.stringify({ ...sample(), eyes: [[16, 6], [10, 6]] })]
  ]
  for (const [name, data] of cases) assert.equal(Model.characterFromJson(data, 'custom.json'), null, name)
  assert.equal(Model.characterFromJson(valid, 'custom.json').id, 'custom')
})

test('C5: embutido vence id duplicado', () => {
  const builtin = { ...sample('computer'), name: { pt: 'Original' } }
  const user = { ...sample('computer'), name: { pt: 'Outro' } }
  assert.equal(Model.characterList([builtin], [user])[0].name.pt, 'Original')
})

test('C6: id salvo inexistente cai no computador', () => {
  assert.equal(Model.characterId('sumiu', [sample('computer')]), 'computer')
})

test('C8: nome usa idioma, inglês e id nessa ordem', () => {
  const pet = sample()
  assert.equal(Model.characterName(pet, 'pt'), 'Meu pet')
  assert.equal(Model.characterName(pet, 'fr'), 'My pet')
  assert.equal(Model.characterName({ ...pet, name: {} }, 'pt'), 'custom')
})

test('C9: carinho exige três viradas em 1,5 s', () => {
  function gesture(times) {
    let state = null
    for (let i = 0; i < times.length; i++) state = Model.pettingDetected(state, i % 2 ? 10 : 0, times[i])
    return state.gesture
  }
  assert.equal(gesture([0, 100, 500, 1000, 1400]), true)
  assert.equal(gesture([0, 100, 600, 1200, 1700]), false)
  assert.equal(gesture([0, 100, 600, 1200]), false)
  assert.equal(gesture([0, 100, 200, 300, 400].map((at) => at)), true)
  let still = null
  for (const at of [0, 100, 200, 300, 400]) still = Model.pettingDetected(still, 5, at)
  assert.equal(still.gesture, false)
})

test('C10: atenção e limite impedem carinho', () => {
  assert.equal(Model.pettingDetected(null, 0, 0, 'attention').gesture, false)
  assert.equal(Model.pettingDetected(null, 0, 0, 'limit').gesture, false)
})

test('C11: carinho tem cara própria nos cinco personagens', () => {
  for (const character of Object.keys(golden)) {
    const states = ['idle', 'working', 'attention', 'done', 'focus', 'sleep', 'limit', 'petted']
    assert.equal(new Set(states.map(state => Model.petRows(state, 0, character).join())).size, states.length, character)
  }
})

test('C20: humor respeita prioridade e limites exatos', () => {
  const now = 500000
  const day = { completed_responses: 19, active_seconds: 14400 }
  assert.equal(Model.mood([], [], day, now), 'normal')
  assert.equal(Model.mood([], [], { ...day, completed_responses: 20 }, now), 'animado')
  assert.equal(Model.mood([], [], { ...day, active_seconds: 14401, completed_responses: 20 }, now), 'cansado')
  assert.equal(Model.mood([], [{ percent: .75 }], day, now), 'cansado')
  assert.equal(Model.mood([{ status: 'attention', activity_started_at: now - 300000 }], [], day, now), 'normal')
  assert.equal(Model.mood([{ status: 'attention', activity_started_at: now - 301000 }], [{ percent: .75 }], day, now), 'emburrado')
})

test('C21: dia novo sem arquivo volta ao normal', () => {
  assert.equal(Model.mood([], [], { date: '2026-11-08', active_seconds: 15000 }, Date.parse('2026-11-09T12:00:00')), 'normal')
})

test('C22: cada personagem possui quatro faces de humor', () => {
  for (const character of Object.keys(golden))
    assert.equal(new Set(['animado', 'normal', 'cansado', 'emburrado'].map(name => Model.petRows('idle', 0, character, false, name).join())).size, 4, character)
})

test('C23: resumo traduz o humor', () => {
  assert.equal(Model.format('pt', 'todaySummary', [12, '1h 30min', 'animado']), 'Hoje · 12 respostas · 1h 30min · animado')
  assert.equal(Model.format('en', 'todaySummary', [12, '1h 30min', 'excited']), 'Today · 12 replies · 1h 30min · excited')
})

test('C24: sessão terminada aciona comemoração', () => {
  assert.equal(Model.celebrationTrigger({ state: 'working', focus: 'work', responses: 0 }, { state: 'idle', focus: 'work', responses: 0 }), 'session')
})

test('C25: foco concluído aciona uma vez', () => {
  assert.equal(Model.celebrationTrigger({ state: 'focus', focus: 'work', responses: 0 }, { state: 'idle', focus: 'done', responses: 0 }), 'focus')
  assert.equal(Model.celebrationTrigger({ state: 'idle', focus: 'done', responses: 0 }, { state: 'idle', focus: 'done', responses: 0 }), '')
})

test('C26: marcos de 25 respostas disparam sem fogos ao iniciar', () => {
  const state = responses => ({ state: 'idle', focus: '', responses })
  assert.equal(Model.celebrationTrigger(null, state(30)), '')
  assert.equal(Model.celebrationTrigger(state(24), state(25)), 'responses')
  assert.equal(Model.celebrationTrigger(state(25), state(26)), '')
  assert.equal(Model.celebrationTrigger(state(49), state(51)), 'responses')
})

test('C27: atenção ou limite prevalece sobre comemoração', () => {
  assert.equal(Model.celebrationTrigger({ state: 'working', responses: 24 }, { state: 'attention', responses: 25 }), '')
  assert.equal(Model.celebrationTrigger({ state: 'working', responses: 24 }, { state: 'limit', responses: 25 }), '')
})

test('C28: fogos animam e diferem dos outros estados', () => {
  for (const character of Object.keys(golden)) {
    const fire0 = Model.petRows('celebrate', 0, character).join()
    const fire1 = Model.petRows('celebrate', 1, character).join()
    assert.notEqual(fire0, fire1, character)
    for (const state of ['idle', 'working', 'attention', 'done', 'focus', 'sleep', 'limit', 'petted'])
      assert.notEqual(fire0, Model.petRows(state, 0, character).join(), `${character}/${state}`)
  }
  const oneFrame = { ...sample('one'), frames: 1 }
  assert.notDeepEqual(Model.petRows('celebrate', 0, oneFrame), Model.petRows('celebrate', 1, oneFrame))
})

test('carinho e fogos em 32x32 aplicam detail próprio quando definido', () => {
  for (const character of Object.keys(golden)) {
    const petted32 = Model.petRows('petted', 0, character, true).join('\n')
    const idle32 = Model.petRows('idle', 0, character, true).join('\n')
    const fire0 = Model.petRows('celebrate', 0, character, true).join('\n')
    const fire1 = Model.petRows('celebrate', 1, character, true).join('\n')
    assert.notEqual(petted32, idle32, `${character}/petted 32x32`)
    assert.notEqual(fire0, fire1, `${character}/celebrate 32x32 animates`)
    assert.notEqual(fire0, idle32, `${character}/celebrate 32x32 differs from idle`)
  }
  const custom = { ...sample('custom'), detail: [{ when: { awake: true }, lines: [[0, 0, 'X']] }] }
  assert.equal(Model.petRows('petted', 0, custom, true)[0][0], '.', 'detail genérico não deve vazar para petted')
})

// Regressão: com humor animado/cansado/emburrado (>= 20 respostas no dia), detail 32x32 sumia e o pet voltava ao bloco 16x16 dobrado
test('humor não apaga detalhes 32x32 nos estados ativos nem na silhueta do idle', () => {
  for (const character of Object.keys(golden)) {
    for (const mood of ['animado', 'cansado', 'emburrado']) {
      for (const state of ['working', 'attention', 'done', 'focus', 'sleep', 'limit', 'petted', 'celebrate']) {
        assert.deepEqual(
          Model.petRows(state, 0, character, true, mood),
          Model.petRows(state, 0, character, true, 'normal'),
          `${character}/${state}/${mood} perdeu detail 32x32`
        )
      }
    }
    const moods32 = ['animado', 'normal', 'cansado', 'emburrado'].map(m => Model.petRows('idle', 0, character, true, m).join('\n'))
    assert.equal(new Set(moods32).size, 4, `${character} deve ter 4 faces de humor em 32x32`)
    // Silhueta refinada (linha 31) deve ser preservada no idle animado em vez de voltar ao bloco dobrado
    assert.equal(
      Model.petRows('idle', 0, character, true, 'animado')[31],
      Model.petRows('idle', 0, character, true, 'normal')[31],
      `${character}/idle/animado perdeu silhueta 32x32`
    )
  }
})

test('C30: política lista leituras, gravações e remoção', () => {
  const policy = readFileSync(new URL('../PRIVACIDADE.md', import.meta.url), 'utf8')
  for (const term of ['sessions/', 'day/', 'focus.json', 'config.json', 'Agents', 'characters/',
    '.claude/settings.json', '.codex/hooks.json', '.bak.', 'internet', 'Como apagar'])
    assert.ok(policy.includes(term), term)
  assert.match(policy, /O código do pet não envia[^.\n]*internet/)
})

test('C31: README liga política e descreve formatos', () => {
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8')
  for (const term of ['[PRIVACIDADE.md](PRIVACIDADE.md)', 'Custom characters',
    '<id>.json', 'XDG_CONFIG_HOME'])
    assert.ok(readme.includes(term), term)
})

test('todos os cinco pets piscam e têm micro-vida em idle 64x64', () => {
  for (const character of ['computer', 'cat', 'robot', 'dog', 'axolotl']) {
    const base = Model.petRows('idle', 0, character, 64, 'normal', false, 0)
    const blinkIdle = Model.petRows('idle', 0, character, 64, 'normal', true, 0)
    const lookLeft = Model.petRows('idle', 0, character, 64, 'normal', false, 1)
    const lookRight = Model.petRows('idle', 0, character, 64, 'normal', false, 3)
    assert.notDeepEqual(base, blinkIdle, `${character}: não pisca em idle`)
    assert.notDeepEqual(base, lookLeft, `${character}: não move olhar/detalhe em idlePose 1`)
    assert.notDeepEqual(lookLeft, lookRight, `${character}: idlePose 1 e 3 iguais`)
    const work = Model.petRows('working', 0, character, 64, 'normal', false)
    const workBlink = Model.petRows('working', 0, character, 64, 'normal', true)
    assert.notDeepEqual(work, workBlink, `${character}: não pisca em working`)
  }
  const dog0 = Model.petRows('petted', 0, 'dog', 64)
  const dog2 = Model.petRows('petted', 2, 'dog', 64)
  assert.notEqual(dog0.slice(43, 56).map(r => r.slice(49, 63)).join(''), dog2.slice(43, 56).map(r => r.slice(49, 63)).join(''), 'rabinho do cachorro não abana no carinho')
  // Regressão: rabinho do cachorro e guelras do axolote não podem abrir fendas vazias
  for (let frame = 1; frame < 4; frame++) {
    const tailRows = Model.petRows('working', frame, 'dog', 64).slice(46, 56).map(r => r.slice(50, 63))
    const active = tailRows.map(r => /[^.]/.test(r))
    const first = active.indexOf(true), last = active.lastIndexOf(true)
    assert.ok(first >= 0 && active.slice(first, last + 1).every(Boolean), `quadro ${frame}: rabinho do cachorro com fenda horizontal`)
  }
  const cat0 = Model.petRows('petted', 0, 'cat', 64)
  const cat2 = Model.petRows('petted', 2, 'cat', 64)
  assert.notEqual(cat0.slice(45, 60).map(r => r.slice(52, 63)).join(''), cat2.slice(45, 60).map(r => r.slice(52, 63)).join(''), 'cauda do gato não abana no carinho')
  assert.equal(cat2[56][53], 'O', 'cauda do gato não deve morder o contorno da capa')
  const axo0 = Model.petRows('working', 0, 'axolotl', 64)
  assert.match(axo0.slice(0, 8).map(r => r.slice(0, 8) + r.slice(56, 64)).join(''), /Q/, 'axolote sem bolhas de água no working')
})
