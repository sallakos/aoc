import { log, readFileToLines } from '../utils.js'

let input = readFileToLines('09').map((row) =>
  row.split('').map((c) => [c, 'RLAB'])
)

const dotCount = (array) =>
  array
    .map((row) => row.map((a) => a[0]))
    .flat()
    .filter((c) => c === '.').length

let prevDotCount = dotCount(input)
let newDotCount = undefined

while (prevDotCount !== newDotCount) {
  prevDotCount = dotCount(input)

  input.forEach((row, rowIndex) => {
    row.forEach((i, columnIndex) => {
      if (i[0] === '.') {
        const above = input[rowIndex - 1]?.[columnIndex][0]
        const below = input[rowIndex + 1]?.[columnIndex][0]
        const left = input[rowIndex][columnIndex - 1]?.[0]
        const right = input[rowIndex][columnIndex + 1]?.[0]

        if (
          !above ||
          above === '#' ||
          above === 'L' ||
          above === 'J' ||
          above === '-'
        ) {
          const possible = input[rowIndex][columnIndex][1]
          input[rowIndex][columnIndex][1] = possible.replace('A', '')
        }
        if (
          !below ||
          below === '#' ||
          below === 'F' ||
          below === '7' ||
          below === '-'
        ) {
          const possible = input[rowIndex][columnIndex][1]
          input[rowIndex][columnIndex][1] = possible.replace('B', '')
        }
        if (
          !left ||
          left === '#' ||
          left === 'J' ||
          left === '7' ||
          left === '|'
        ) {
          const possible = input[rowIndex][columnIndex][1]
          input[rowIndex][columnIndex][1] = possible.replace('L', '')
        }
        if (
          !right ||
          right === '#' ||
          right === 'F' ||
          right === 'L' ||
          right === '|'
        ) {
          const possible = input[rowIndex][columnIndex][1]
          input[rowIndex][columnIndex][1] = possible.replace('R', '')
        }

        const possible = input[rowIndex][columnIndex][1]

        if (possible.length === 2) {
          if (possible.includes('A') && possible.includes('L')) {
            input[rowIndex][columnIndex][0] = 'J'
          }
          if (possible.includes('A') && possible.includes('R')) {
            input[rowIndex][columnIndex][0] = 'L'
          }
          if (possible.includes('A') && possible.includes('B')) {
            input[rowIndex][columnIndex][0] = '|'
          }
          if (possible.includes('B') && possible.includes('L')) {
            input[rowIndex][columnIndex][0] = '7'
          }
          if (possible.includes('B') && possible.includes('R')) {
            input[rowIndex][columnIndex][0] = 'F'
          }
          if (possible.includes('L') && possible.includes('R')) {
            input[rowIndex][columnIndex][0] = '-'
          }
        }

        if (
          (left === 'F' || left === 'L' || left === '-') &&
          (right === 'J' || right === '7' || right === '-')
        ) {
          input[rowIndex][columnIndex][0] = '-'
        }
        if (
          (above === 'F' || above === '7' || above === '|') &&
          (below === 'J' || below === 'L' || below === '|')
        ) {
          input[rowIndex][columnIndex][0] = '|'
        }
        if (
          (left === 'F' || left === 'L' || left === '-') &&
          (above === 'F' || above === '7' || above === '|')
        ) {
          input[rowIndex][columnIndex][0] = 'J'
        }
        if (
          (left === 'F' || left === 'L' || left === '-') &&
          (below === 'L' || below === 'J' || below === '|')
        ) {
          input[rowIndex][columnIndex][0] = '7'
        }
        if (
          (right === 'J' || right === '7' || right === '-') &&
          (above === 'F' || above === '7' || above === '|')
        ) {
          input[rowIndex][columnIndex][0] = 'L'
        }
        if (
          (right === 'J' || right === '7' || right === '-') &&
          (below === 'L' || below === 'J' || below === '|')
        ) {
          input[rowIndex][columnIndex][0] = 'F'
        }
      }
    })
  })

  newDotCount = dotCount(input)
}

const times = new Map()
times.set('|', 2)
times.set('-', 3)
times.set('F', 5)
times.set('7', 7)
times.set('L', 11)
times.set('J', 13)

let allTimes = 0

input.forEach((row, rowIndex) => {
  row.forEach((p, columnIndex) => {
    const char = p[0]
    if (char !== '.' && char !== '#') {
      allTimes += times.get(char) * (1 + rowIndex + 1000 * columnIndex)
    }
  })
})

log(1, 'Time to print in microseconds', allTimes)
