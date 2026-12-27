import test from 'tape'
import nlp from '../lib.js'
const here = '[three/verbs/question-demonstrative] '

const check = (t, method, rows) => {
  rows.forEach(([str, want]) => {
    for (const selection of ['verbs', 'sentences']) {
      const doc = nlp(str)
      doc[selection]()[method]()
      t.equal(doc.text(), want, here + selection + '.' + method + ': ' + str)
    }
  })
}

test(here + 'a demonstrative can be the whole subject', t => {
  check(t, 'toFutureTense', [
    ['Is this a dog?', 'Will this be a dog?'],
    ['Is that a problem?', 'Will that be a problem?'],
    ['Are these my keys?', 'Will these be my keys?'],
    ['Is this your dog?', 'Will this be your dog?'],
    ['Were those the days?', 'Will those be the days?'],
    ['Is this real?', 'Will this be real?'],
    ['is this real life?', 'will this be real life?'],
    ['Is that John?', 'Will that be John?'],
    ['Why is this a problem?', 'Why will this be a problem?'],
    ["Isn't this a joke?", "Won't this be a joke?"],
  ])
  check(t, 'toNegative', [
    ['Is this a dog?', 'Is this not a dog?'],
    ['Is this your dog?', 'Is this not your dog?'],
    ['Is this real?', 'Is this not real?'],
    ['is this real life?', 'is this not real life?'],
    ['Are these real diamonds?', 'Are these not real diamonds?'],
    ['Was that good advice?', 'Was that not good advice?'],
    ['Why is this a problem?', 'Why is this not a problem?'],
    ['Is this not a dog?', 'Is this not a dog?'],
  ])
  const doc = nlp('Is this a dog?')
  doc.verbs().toPastParticiple()
  t.equal(doc.text(), 'Has this been a dog?', here + 'verbs.toPastParticiple')
  t.end()
})

test(here + 'a demonstrative with its own noun', t => {
  check(t, 'toFutureTense', [
    ['Is this house big?', 'Will this house be big?'],
    ['Is this real estate expensive?', 'Will this real estate be expensive?'],
    ['Is this book on the table?', 'Will this book be on the table?'],
    ['Is that dog a poodle?', 'Will that dog be a poodle?'],
    // the wh-word is the predicate
    ['What is that noise?', 'What will that noise be?'],
  ])
  check(t, 'toNegative', [
    ['Is this house big?', 'Is this house not big?'],
    ['Is this book on the table?', 'Is this book not on the table?'],
    ['Is that dog a poodle?', 'Is that dog not a poodle?'],
  ])
  t.end()
})
