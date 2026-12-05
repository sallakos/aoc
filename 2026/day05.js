import { log, readFile, sum } from '../utils.js'

const buttonInput = readFile('05').split(' ')

const digit = /\[(\d)\]/g
const multiply = /\[\*(\d)\]/g
const division = /\[\/(\d)\]/g
const change = /\[(\d)->(\d)\]/g
const oct = /oct/g
const bksp = /bksp/g

const buttons = buttonInput.map((b) => {
  const isDigit = [...b.matchAll(digit)]
  const isMultiply = [...b.matchAll(multiply)]
  const isDivision = [...b.matchAll(division)]
  const isChange = [...b.matchAll(change)]
  if (isDigit.length > 0) {
    return {
      type: 'append',
      target: parseInt(isDigit[0][1]),
    }
  }
  if (isMultiply.length > 0) {
    return {
      type: '*',
      target: parseInt(isMultiply[0][1]),
    }
  }
  if (isDivision.length > 0) {
    return {
      type: '/',
      target: parseInt(isDivision[0][1]),
    }
  }
  if (isChange.length > 0) {
    return {
      type: 'change',
      from: parseInt(isChange[0][1]),
      target: parseInt(isChange[0][2]),
    }
  }
  if (b.match(oct)) {
    return {
      type: 'oct',
    }
  }
  if (b.match(bksp)) {
    return {
      type: 'bksp',
    }
  }
})

const getNewValues = (values) =>
  [
    ...new Set(
      Array.from(values)
        .map((value) => [
          ...new Set(
            buttons.map((button) => {
              const { type } = button

              switch (type) {
                case 'append':
                  return parseInt(`${value}${button.target}`)
                case '/':
                  return Math.floor(value / parseInt(button.target))
                case '*':
                  return value * parseInt(button.target)
                case 'change':
                  return parseInt(
                    value.toString().replaceAll(button.from, button.target)
                  )
                case 'oct':
                  return parseInt(value.toString(8))
                case 'bksp':
                  if (value < 10) {
                    return 0
                  } else {
                    return Math.floor(value / 10)
                  }
                default:
                  return
              }
            })
          ),
        ])
        .flat()
    ),
  ].filter((a) => a < 10000)

let values = new Set([0])

let round = 1
while (true) {
  const valuesLength = values.length
  values = getNewValues(values)

  if (round === 3) {
    log(1, 'Sum of reachable numbers with three presses', sum(values))
  }
  if (values.length === valuesLength) {
    break
  }

  round++
}

log(2, 'Sum of reachable numbers', sum(values))
