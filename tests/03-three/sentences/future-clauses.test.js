import test from 'tape'
import nlp from '../lib.js'
const here = '[three/sentences/future-clauses] '

test('later verbs with their own subject keep agreeing with it', function (t) {
  const arr = [
    ['he left before she arrived', 'he will leave before she arrives'],
    ['I cooked while she cleaned', 'I will cook while she cleans'],
    ['he leaves when mary arrives', 'he will leave when mary arrives'],
    ['he will leave when the bus arrives', 'he will leave when the bus arrives'],
    [`It only happens when he watched them alone.`, `It only will happen when he watches them alone.`],
    ['he bought the milk she wanted', 'he will buy the milk she wants'],
    ['he left before she gave up', 'he will leave before she gives up'],
    ['he left because she had gone', 'he will leave because she has gone'],
    // a modal has no tense to change
    ['he said she would come', 'he will say she would come'],
    ['he knew she could swim', 'he will know she could swim'],
    ['she hoped they could stay', 'she will hope they could stay'],
    // these were already right
    ['we left when they arrived', 'we will leave when they arrive'],
    ['he left because she did not care', 'he will leave because she does not care'],
    ['he walked and talked', 'he will walk and talk'],
    ['he fed the dog, walked the cat', 'he will feed the dog, walk the cat'],
    ['he made the room look bigger', 'he will make the room look bigger'],
  ]
  arr.forEach(a => {
    const doc = nlp(a[0])
    doc.sentences().toFutureTense()
    t.equal(doc.text(), a[1], here + a[0])
  })
  t.end()
})
