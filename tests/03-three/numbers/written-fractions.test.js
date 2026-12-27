import test from 'tape'
import nlp from '../lib.js'
const here = '[three/numbers/written-fractions] '

const convert = (str, method) => {
  const doc = nlp(str)
  doc.numbers()[method]()
  return doc.text()
}

test('fractions become decimals, without an ordinal suffix:', function (t) {
  const arr = [
    ['a third of people', '0.333 of people'],
    ['one fourth of the flour', '0.25 of the flour'],
    ['a fifth of the class', '0.2 of the class'],
    ['a hundredth of a second', '0.01 of a second'],
    ['two thirds of people', '0.667 of people'],
    ['one and a half cups', '1.5 cups'],
  ]
  arr.forEach(([str, want]) => {
    t.equal(convert(str, 'toNumber'), want, here + 'toNumber - ' + str)
  })
  t.equal(convert('a third of people', 'toLocaleString'), '0.333 of people', here + 'toLocaleString')
  t.end()
})

test('toOrdinal leaves numbers that are not whole:', function (t) {
  const arr = [
    'two thirds of people',
    'a quarter of the cake',
    'one and a half cups',
    'I ran 1.5 miles',
    'one point five',
  ]
  arr.forEach(str => {
    t.equal(convert(str, 'toOrdinal'), str, here + 'toOrdinal - ' + str)
  })
  t.end()
})

test('whole numbers keep their ordinal form:', function (t) {
  const arr = [
    ['the fifth of november', 'toNumber', 'the 5th of november'],
    ['I came third', 'toNumber', 'I came 3rd'],
    ['a twenty fifth anniversary', 'toLocaleString', 'a 25th anniversary'],
    ['I came 3', 'toOrdinal', 'I came 3rd'],
    ['half a million', 'toNumber', '500000'],
    ['half a million', 'toOrdinal', 'five hundred thousandth'],
  ]
  arr.forEach(([str, method, want]) => {
    t.equal(convert(str, method), want, here + method + ' - ' + str)
  })
  t.end()
})
