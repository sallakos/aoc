import { log, readFileToLines } from '../utils.js'

const map = readFileToLines('03').map((row) => row.split(''))
let squares = 0

// Part 1
map.forEach((row, rowIndex) => {
  row.forEach((char, index) => {
    if (char === '#') {
      const possibleCorners = []
      let i = index
      while (i >= 0) {
        const next = row.indexOf('#', i + 1)
        if (next > 0) {
          possibleCorners.push(next)
        }
        i = next
      }

      possibleCorners.forEach((corner) => {
        const distance = corner - index
        const endRowIndex = rowIndex + distance

        if (
          endRowIndex < map.length &&
          map[endRowIndex][index] === '#' &&
          map[endRowIndex][index + distance] === '#'
        ) {
          squares++
        }
      })
    }
  })
})

log(1, 'Number of squares', squares)

// Part 2
const trees = map
  .map((row, rowIndex) =>
    row
      .map((c, index) => {
        if (c === '#') return [rowIndex, index]
        else return null
      })
      .filter((v) => v !== null)
  )
  .flat()

const rotatedSquares = []

map.forEach((row, rowIndex) => {
  row.forEach((char, index) => {
    if (char === '#') {
      const possibleCorners = trees.filter(
        ([treeRowIndex, treeColumnIndex]) =>
          rowIndex !== treeRowIndex && treeColumnIndex > index
      )

      possibleCorners.forEach((corner) => {
        const y = corner[0] - rowIndex
        const x = corner[1] - index

        const xCoord1 = corner[1] - y
        const yCoord1 = corner[0] + x
        const xCoord2 = index - y
        const yCoord2 = rowIndex + x

        const points = [
          [yCoord1, xCoord1],
          [yCoord2, xCoord2],
        ]

        if (
          points.every((p) => trees.some(([y, x]) => y === p[0] && x === p[1]))
        ) {
          rotatedSquares.push(
            [[rowIndex, index], corner, ...points].sort((a, b) => {
              if (a[0] === b[0]) {
                return a[1] - b[1]
              }
              return a[0] - b[0]
            })
          )
        }
      })
    }
  })
})

const uniqueRotatedSquares = new Set(
  rotatedSquares.map((coords) => coords.flat().toString())
).size

log(2, 'Number of squares', squares + uniqueRotatedSquares)
