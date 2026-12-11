import { log, readFileToLines } from '../utils.js'

const checkCondition = (condition, value) => {
  if (!condition) return true

  if (condition.type === '>') {
    return value > condition.value
  } else {
    return value < condition.value
  }
}

const lines = readFileToLines('11').map((row) => {
  const [_, rest] = row.split(' = ')
  const [calc, cond] = rest.split(' if ')

  let value, condition

  const type = calc.startsWith('acc') ? 'add' : 'subtract'

  if (type === 'add') {
    value = parseInt(calc.split(' + ')[1])
  } else {
    value = parseInt(calc.split(' - ')[0])
  }

  if (cond?.includes('>')) {
    condition = { type: '>', value: parseInt(cond.split(' > ')[1]) }
  } else if (cond?.includes('<')) {
    condition = { type: '<', value: parseInt(cond.split(' < ')[1]) }
  }

  return { type, value, condition }
})

let number = 2026

lines.forEach((line) => {
  const { type, value, condition } = line

  if (checkCondition(condition, number)) {
    if (type === 'add') {
      number += value
    } else {
      number = value - number
    }
  }
})

log(1, 'Location ID is', number)
