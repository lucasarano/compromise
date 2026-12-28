import toText from './index.js'

// a plain '90s' or '90's'
const isPlural = obj => {
  return obj.prefix === '' && /^'?s$/.test(obj.suffix) && Number.isInteger(obj.num) && obj.num > 0
}

// 'ninety' -> 'nineties', 'six' -> 'sixes'
const pluralWord = w => {
  if (w.endsWith('y')) {
    return w.slice(0, -1) + 'ies'
  }
  if (w.endsWith('x')) {
    return w + 'es'
  }
  return w + 's'
}

// '90s' -> 'nineties', '1000s' -> 'thousands'
const textPlural = function (num) {
  let str = toText({ num })
  // decades and centuries are said like years - '1990s' -> 'nineteen nineties'
  if (num > 1000 && num < 10000 && num % 10 === 0 && num % 1000 !== 0) {
    const end = num % 100
    str = toText({ num: Math.floor(num / 100) }) + ' ' + (end ? toText({ num: end }) : 'hundred')
  }
  // 'thousands', not 'one thousands'
  str = str.replace(/^one (?=[a-z]+$)/, '')
  const words = str.split(' ')
  words.push(pluralWord(words.pop()))
  return words.join(' ')
}

export { isPlural }
export default textPlural
