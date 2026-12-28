import test from 'tape'
import nlp from '../lib.js'
const here = '[three/numbers/plural-to-text] '

test('plural numbers to text', function (t) {
  const arr = [
    ['the 90s', 'the nineties'],
    [`the 90's`, 'the nineties'],
    ['the 60s were wild', 'the sixties were wild'],
    ['she was in her 20s', 'she was in her twenties'],
    ['it was 5s and 6s', 'it was fives and sixes'],
    ['10s of thousands', 'tens of thousands'],
    ['100s of fans', 'hundreds of fans'],
    ['1000s of people', 'thousands of people'],
    ['1,000s of people', 'thousands of people'],
    ['the 2000s', 'the two thousands'],
  ]
  arr.forEach(([str, want]) => {
    const doc = nlp(str)
    doc.numbers().toText()
    t.equal(doc.text(), want, here + str)
  })
  t.end()
})

test('decades and centuries are said like years', function (t) {
  const arr = [
    ['the 1990s', 'the nineteen nineties'],
    [`the 1980's`, 'the nineteen eighties'],
    ['the 1990’s', 'the nineteen nineties'],
    ['the 1920s.', 'the nineteen twenties.'],
    ['the 2010s', 'the twenty tens'],
    ['in the early 1900s', 'in the early nineteen hundreds'],
    ['the 1500s', 'the fifteen hundreds'],
  ]
  arr.forEach(([str, want]) => {
    const doc = nlp(str)
    doc.numbers().toText()
    t.equal(doc.text(), want, here + str)
  })
  t.end()
})

test('other suffixes are unchanged', function (t) {
  const arr = [
    [`2020's election`, 'two thousand and twenty\'s election'],
    ['it was 400USD', 'it was four hundred usd'],
    ['the 5th', 'the fifth'],
    ['5kg', 'five kg'],
  ]
  arr.forEach(([str, want]) => {
    const doc = nlp(str)
    doc.numbers().toText()
    t.equal(doc.text(), want, here + str)
  })
  // numeric formats keep the 's'
  let doc = nlp('the 1990s')
  doc.numbers().toNumber()
  t.equal(doc.text(), 'the 1990s', here + 'toNumber')
  doc = nlp('the 90s')
  doc.numbers().add(10)
  t.equal(doc.text(), 'the 100s', here + 'add')
  t.end()
})
