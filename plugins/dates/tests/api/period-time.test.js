import test from 'tape'
import nlp from '../_lib.js'

const here = '[dates/api/period-time] '
const context = { today: '2026-12-11', timezone: 'Etc/UTC' }

test(here + 'parses period-separated clock times', function (t) {
  const arr = [
    ['5.30 pm', '5:30pm', '2026-12-11T17:30:00.000Z'],
    ['12.05 am', '12:05am', '2026-12-11T00:05:00.000Z'],
    ['11.45 am', '11:45am', '2026-12-11T11:45:00.000Z'],
    ['5.30 p.m.', '5:30pm', '2026-12-11T17:30:00.000Z'],
    ['we meet at 7.15 PM.', '7:15pm', '2026-12-11T19:15:00.000Z'],
  ]
  arr.forEach(([str, time, start]) => {
    t.equal(nlp(str).times().get(0).time, time, str + ' times')
    t.equal(nlp(str).dates(context).get(0).start, start, str + ' dates')
  })
  t.end()
})

test(here + 'reads words after the time', function (t) {
  const arr = [
    ['see you at 7.30 pm tonight', '2026-12-11T19:30:00.000Z'],
    ['5.30 pm this evening', '2026-12-11T17:30:00.000Z'],
    ['7.30 pm tomorrow night', '2026-12-12T19:30:00.000Z'],
  ]
  arr.forEach(([str, start]) => {
    t.equal(nlp(str).dates(context).get(0).start, start, str)
  })
  t.end()
})

test(here + 'leaves decimals alone', function (t) {
  const doc = nlp('it cost 5.30 dollars')
  t.deepEqual(doc.numbers().get(), [5.3], 'still a number')
  t.equal(doc.dates(context).found, false, 'not a date')
  t.end()
})
