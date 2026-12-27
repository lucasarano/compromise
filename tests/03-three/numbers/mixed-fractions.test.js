import test from 'tape'
import nlp from '../lib.js'
const here = '[three/numbers/mixed-fractions] '

test('whole number and a quarter, or one half:', function (t) {
  const arr = [
    ['one and a quarter', [1.25]],
    ['1 and a quarter', [1.25]],
    ['it takes two and a quarter hours', [2.25]],
    ['add three and a quarter cups of flour', [3.25]],
    ['one and one quarter inches', [1.25]],
    ['two and one half', [2.5]],
    ['a rate of two and one-half percent', [2.5]],
    ['one and a quarter million', [1250000]],
    // unchanged
    ['two and a half', [2.5]],
    ['five and three quarters', [5.75]],
    ['we sold a hundred and one half-price tickets', [101]],
    ['in 2009 and a quarter century later', [2009]],
  ]
  arr.forEach(([str, want]) => {
    t.deepEqual(nlp(str).numbers().get(), want, here + str)
  })
  t.end()
})

test('mixed fraction is one number:', function (t) {
  let doc = nlp('add two and a quarter cups')
  t.deepEqual(doc.numbers().out('array'), ['two and a quarter'], here + 'one match')
  t.equal(doc.has('(quarter && #Fraction)'), true, here + 'quarter is a fraction')
  t.equal(doc.has('#Date'), false, here + 'quarter is not a date')

  doc = nlp('it took two and a quarter hours')
  doc.numbers().toNumber()
  t.equal(doc.text(), 'it took 2.25 hours', here + 'toNumber')
  t.end()
})
