import test from 'tape'
import nlp from '../lib.js'
const here = '[three/verbs/according-to] '

// 'according to' is a preposition, and the noun after it is not an infinitive
test('according-to tags:', function (t) {
  const arr = [
    ['According to the report, sales fell.', 'According', '#Preposition'],
    ['Sales fell, according to the report.', 'according', '#Preposition'],
    ['The plan worked according to schedule.', 'according', '#Preposition'],
    ['The plan worked according to schedule.', 'schedule', '#Noun'],
    ['Everything went according to plan.', 'plan', '#Noun'],
    ['According to reports, prices rose.', 'reports', '#Noun'],
  ]
  arr.forEach(a => {
    const [str, word, tag] = a
    const m = nlp(str).match(word)
    t.equal(m.has(tag), true, here + `${word} ${tag} - '${str}'`)
    t.equal(m.has('#Verb'), false, here + `${word} !#Verb - '${str}'`)
  })
  t.end()
})

test('according-to verbs:', function (t) {
  const arr = [
    ['According to the report, sales fell.', ['fell.']],
    ['Sales fell, according to the report.', ['fell,']],
    ['The plan worked according to schedule.', ['worked']],
    ['Everything went according to plan.', ['went']],
    ['Prices are calculated according to weight.', ['are calculated']],
    ['Species are classified according to their features.', ['are classified']],
    // 'accord' is still a verb
    ['They accorded him great respect.', ['accorded']],
  ]
  arr.forEach(a => {
    const [str, want] = a
    t.deepEqual(nlp(str).verbs().out('array'), want, here + str)
  })
  t.end()
})

test('according-to conversions:', function (t) {
  const arr = [
    ['According to the report, sales fall.', 'toPastTense', 'According to the report, sales fell.'],
    ['According to the report, sales fell.', 'toFutureTense', 'According to the report, sales will fall.'],
    ['Everything went according to plan.', 'toPresentTense', 'Everything goes according to plan.'],
    ['The plan worked according to schedule.', 'toNegative', 'The plan did not work according to schedule.'],
    // a command stays a command
    ['Act according to your conscience.', 'toNegative', 'Do not act according to your conscience.'],
    ['Act according to your conscience.', 'toPastTense', 'Act according to your conscience.'],
  ]
  arr.forEach(a => {
    const [str, fn, want] = a
    const doc = nlp(str)
    doc.sentences()[fn]()
    t.equal(doc.text(), want, here + `${fn} - '${str}'`)
  })
  t.end()
})
