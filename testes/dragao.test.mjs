import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../Model.js', import.meta.url), 'utf8').replace(/^\.pragma library\s*/, '')
const Model = new Function(source + '; return { characterFromJson, setCharacters, petRows, t }')()
const definition = Model.characterFromJson(readFileSync(new URL('../characters/dragon.json', import.meta.url), 'utf8'), 'dragon.json')
Model.setCharacters([definition], [])

test('dragão estilo Charizard é válido e mantém asas, chifres, barriga creme e chama na cauda em 64 pixels', () => {
  assert.ok(definition)
  assert.equal(Model.t('pt', 'dragon'), 'Dragão')
  assert.equal(Model.t('en', 'dragon'), 'Dragon')
  const rows = Model.petRows('idle', 0, 'dragon', 64)
  assert.equal(rows.length, 64)
  assert.ok(rows.every(row => row.length === 64))
  const joined = rows.join('')
  assert.ok(joined.includes('B'), 'corpo vermelho')
  assert.ok(joined.includes('W'), 'asas azul-petróleo')
  assert.ok(joined.includes('F'), 'barriga creme')
  assert.ok(joined.includes('R') && joined.includes('Y'), 'chama na cauda')
  assert.ok(rows.slice(10, 16).some(row => row[19] !== '.' && row[38] !== '.'), 'chifres')
  assert.ok(rows.every(row => row[0] === '.' && row[63] === '.'))
  assert.equal(rows[0], '.'.repeat(64))
})

test('ações e quatro quadros do dragão são visíveis sem cortar efeitos', () => {
  const states = ['idle', 'working', 'attention', 'done', 'focus', 'sleep', 'limit', 'petted', 'celebrate']
  for (const size of [16, 32, 64]) {
    const sprites = states.map(state => {
      const frames = [0, 1, 2, 3].map(frame => Model.petRows(state, frame, 'dragon', size === 16 ? false : size === 32 ? true : 64))
      assert.ok(frames.every(rows => rows.length === size && rows.every(row => row.length === size)), `${size}/${state}`)
      assert.ok(frames.every(rows => rows[0] === '.'.repeat(size) && rows[size - 1] === '.'.repeat(size)), `${size}/${state}: borda`)
      if (state !== 'idle') assert.equal(new Set(frames.map(rows => rows.join('\n'))).size, 4, `${size}/${state}: quadros`)
      return frames[0].join('\n')
    })
    assert.equal(new Set(sprites).size, states.length, `${size}: estados repetidos`)
  }
  assert.notDeepEqual(Model.petRows('idle', 0, 'dragon', 64), Model.petRows('idle', 0, 'dragon', 64, 'normal', true), 'piscar')
})

test('dragão distingue os quatro humores em todos os tamanhos', () => {
  for (const size of [false, true, 64]) {
    const sprites = ['normal', 'animado', 'cansado', 'emburrado'].map(mood =>
      Model.petRows('idle', 0, 'dragon', size, mood).join('\n'))
    assert.equal(new Set(sprites).size, 4, `humores repetidos em ${size}`)
  }
})

test('dragão anima chama da cauda, bate asas sem rasgar, usa foguinhos ao redor e cospe fogo no carinho em 64x64', () => {
  const idle0 = Model.petRows('idle', 0, 'dragon', 64, 'normal', false, 0)
  const idle1 = Model.petRows('idle', 0, 'dragon', 64, 'normal', false, 1)
  const idle2 = Model.petRows('idle', 0, 'dragon', 64, 'normal', false, 2)
  assert.notDeepEqual(idle0, idle1, 'olhar/chama ociosa não muda')
  assert.notDeepEqual(idle0, idle2, 'bater suave das asas no idle não muda')
  const flame0 = idle0.slice(29, 43).map(r => r.slice(52, 62)).join('\n')
  const flame1 = idle1.slice(29, 43).map(r => r.slice(52, 62)).join('\n')
  assert.notEqual(flame0, flame1, 'chama da cauda deveria oscilar em idle')
  const work0 = Model.petRows('working', 0, 'dragon', 64)
  const work2 = Model.petRows('working', 2, 'dragon', 64)
  assert.equal(work0[26][3], '.', 'asa esquerda fechada no quadro 0')
  assert.notEqual(work2[26][3], '.', 'asa esquerda não abriu no quadro 2')
  // Foguinhos ao redor no trabalho (R/N/Y)
  assert.match(work0.slice(6, 13).map(r => r.slice(4, 12)).join(''), /R.*N.*Y/, 'foguinho ausente ao redor do dragão')
  // Regressão: deslocar asas não pode abrir faixa vazia no torso do dragão
  for (const rows of [idle1, idle2, Model.petRows('working', 1, 'dragon', 64), work2, Model.petRows('celebrate', 1, 'dragon', 64)]) {
    for (let y = 34; y <= 46; y++) {
      assert.doesNotMatch(rows[y].slice(21, 36), /\./, `rasgo vazio na linha ${y} do dragão`)
    }
  }
  const petted = Model.petRows('petted', 2, 'dragon', 64)
  // Cuspindo fogo saindo da boca para a esquerda + foguinho acima da cabeça
  const breath = petted.slice(24, 33).map(r => r.slice(8, 28)).join('')
  assert.match(breath, /N/, 'jato de fogo laranja ausente no carinho')
  assert.match(breath, /Y/, 'núcleo amarelo do jato de fogo ausente no carinho')
  assert.match(petted.slice(4, 10).map(r => r.slice(25, 33)).join(''), /R.*N.*Y/, 'foguinho acima da cabeça ausente no carinho')
})
