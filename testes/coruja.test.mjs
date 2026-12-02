import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../Model.js', import.meta.url), 'utf8').replace(/^\.pragma library\s*/, '')
const Model = new Function(source + '; return { characterFromJson, setCharacters, petRows, t }')()
const definition = Model.characterFromJson(readFileSync(new URL('../characters/owl.json', import.meta.url), 'utf8'), 'owl.json')
Model.setCharacters([definition], [])

test('coruja baseada na referência é válida e mantém detalhes em 64 pixels', () => {
  assert.ok(definition)
  assert.equal(Model.t('pt', 'owl'), 'Coruja')
  assert.equal(Model.t('en', 'owl'), 'Owl')
  const rows = Model.petRows('idle', 0, 'owl', 64)
  assert.equal(rows.length, 64)
  assert.ok(rows.every(row => row.length === 64))
  assert.ok(rows.join('').includes('Y'), 'olhos dourados')
  assert.ok(rows.join('').includes('W'), 'penas verdes')
  assert.ok(rows.slice(4, 15).some(row => row[12] !== '.'), 'orelhas')
  assert.ok(rows.every(row => row[0] === '.' && row[63] === '.'))
  assert.equal(rows[0], '.'.repeat(64))
})

test('ações e quatro quadros da coruja são visíveis sem cortar efeitos', () => {
  const states = ['idle', 'working', 'attention', 'done', 'focus', 'sleep', 'limit', 'petted', 'celebrate']
  for (const size of [16, 32, 64]) {
    const sprites = states.map(state => {
      const frames = [0, 1, 2, 3].map(frame => Model.petRows(state, frame, 'owl', size === 16 ? false : size === 32 ? true : 64))
      assert.ok(frames.every(rows => rows.length === size && rows.every(row => row.length === size)), `${size}/${state}`)
      assert.ok(frames.every(rows => rows[0] === '.'.repeat(size) && rows[size - 1] === '.'.repeat(size)), `${size}/${state}: borda`)
      if (state !== 'idle') assert.equal(new Set(frames.map(rows => rows.join('\n'))).size, 4, `${size}/${state}: quadros`)
      return frames[0].join('\n')
    })
    assert.equal(new Set(sprites).size, states.length, `${size}: estados repetidos`)
  }
  assert.notDeepEqual(Model.petRows('idle', 0, 'owl', 64), Model.petRows('idle', 0, 'owl', 64, 'normal', true), 'piscar')
})

test('coruja distingue os quatro humores em todos os tamanhos', () => {
  for (const size of [false, true, 64]) {
    const sprites = ['normal', 'animado', 'cansado', 'emburrado'].map(mood =>
      Model.petRows('idle', 0, 'owl', size, mood).join('\n'))
    assert.equal(new Set(sprites).size, 4, `humores repetidos em ${size}`)
  }
})

test('coruja bate asas sem abrir espaços vazios, move o olhar em idle e mostra efeitos temáticos em 64x64', () => {
  const idle0 = Model.petRows('idle', 0, 'owl', 64, 'normal', false, 0)
  const idle1 = Model.petRows('idle', 0, 'owl', 64, 'normal', false, 1)
  const idle2 = Model.petRows('idle', 0, 'owl', 64, 'normal', false, 2)
  assert.notDeepEqual(idle0, idle1, 'olhar ocioso não muda')
  assert.notDeepEqual(idle0, idle2, 'bater suave das asas no idle não muda')
  const work0 = Model.petRows('working', 0, 'owl', 64)
  const work2 = Model.petRows('working', 2, 'owl', 64)
  assert.equal(work0[45][5], '.', 'asa fechada no quadro 0')
  assert.notEqual(work2[45][5], '.', 'asa esquerda não abriu no quadro 2')
  assert.notEqual(work2[45][58], '.', 'asa direita não abriu no quadro 2')
  // Regressão: deslocar asas não pode abrir faixa vazia cortando a coruja
  for (const rows of [idle1, idle2, Model.petRows('working', 1, 'owl', 64), work2, Model.petRows('celebrate', 1, 'owl', 64)]) {
    for (let y = 36; y <= 50; y++) {
      assert.doesNotMatch(rows[y].slice(12, 52), /\./, `rasgo preto na linha ${y} da coruja`)
    }
  }
  const petted = Model.petRows('petted', 0, 'owl', 64)
  assert.match(petted.slice(4, 10).map(r => r.slice(27, 36)).join(''), /R/, 'coração ausente no carinho da coruja')
})
