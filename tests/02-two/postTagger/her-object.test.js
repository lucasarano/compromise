import test from 'tape'
import nlp from '../lib.js'
import assertSpec from '../../lib/spec.js'
const here = '[two/postTagger/her-object] '

test(here + 'her as an object is not possessive', t => {
  assertSpec(t, `
I like her. {.,.,Pronoun|!Possessive}
It was her! {.,.,Pronoun|!Possessive}
Give her the book. {.,Pronoun|!Possessive,Det,Noun}
I sent her a letter. {.,.,Pronoun|!Possessive,Det,Noun}
She told her about it. {.,.,Pronoun|!Possessive,Prep,Pronoun}
We asked her to leave. {.,.,Pronoun|!Possessive,.,Inf}
He told her you were here. {.,.,Pronoun|!Possessive,Pronoun,.,.}
I handed her her purse. {.,.,Pronoun|!Possessive,Possessive,Noun}
Thank her, and leave. {.,Pronoun|!Possessive,.,.}
`)
  t.end()
})

test(here + 'her before its noun stays possessive', t => {
  assertSpec(t, `
She lost her keys. {.,.,Possessive,Plural}
Watch her every move. {.,Possessive,.,.}
I met her in-laws. {.,.,Possessive,.,.}
She praised her on-screen persona. {.,.,Possessive,.,.,.}
She made her down payment. {.,.,Possessive,.,.}
She had her off day. {.,.,Possessive,.,.}
`)
  t.end()
})

test(here + 'replaceWith keeps the possessive only where her was one', t => {
  const arr = [
    ['I gave her the keys.', 'I gave Sam the keys.'],
    ['It was her.', 'It was Sam.'],
    ['I took her car.', "I took Sam's car."],
  ]
  arr.forEach(([str, want]) => {
    const doc = nlp(str)
    doc.match('her').replaceWith('Sam', { possessives: true })
    t.equal(doc.text(), want, here + str)
  })
  t.end()
})
