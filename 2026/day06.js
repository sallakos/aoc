import { log, readFileToLines } from '../utils.js'

const input = readFileToLines('06').map((row) => row.split('-'))
const connections = new Map()
input.forEach(([fromString, toString]) => {
  const from = parseInt(fromString)
  const to = toString.split(',').map(Number)
  if (connections.has(from)) {
    const prev = connections.get(from)
    connections.set(from, prev.concat(to))
  } else {
    connections.set(from, to)
  }
  to.forEach((t) => {
    if (connections.has(t)) {
      const prev = connections.get(t)
      connections.set(t, prev.concat([from]))
    } else {
      connections.set(t, [from])
    }
  })
})

const middle = new Map(Array.from(connections).filter((r) => r[1].length === 4))
const corners = new Map(
  Array.from(connections).filter((r) => r[1].length === 2)
)
const edges = new Map(Array.from(connections).filter((r) => r[1].length === 3))

const gridSize = edges.size / 4 + 2
const middleIndex = Math.floor(gridSize / 2)

let grid = Array.from(Array(gridSize)).map((row) => Array.from(Array(gridSize)))

const startCorner = Array.from(corners)[0]

const placed = []

grid[0][0] = startCorner[0]
placed.push(startCorner[0])

const previous = connections.get(startCorner[0])
grid[0][1] = previous[0]
placed.push(previous[0])

for (let i = 0; i < gridSize; i++) {
  for (let j = 0; j < gridSize; j++) {
    if (i === 0 && (j === 0 || j === 1)) {
      continue
    }
    const toCheckLeft = j === 0 ? grid[i - 1][0] : grid[i][j - 1]
    const targetsOfPreviousLeft = connections.get(toCheckLeft)

    if (
      (i === 0 && j === gridSize - 1) ||
      (i === gridSize - 1 && (j === 0 || j === gridSize - 1))
    ) {
      targetsOfPreviousLeft
        .filter((e) => e !== placed)
        .forEach((t) => {
          if (corners.has(t)) {
            grid[i][j] = t
            placed.push(t)
          }
        })
      continue
    }

    const toCheckAbove = i > 0 ? grid[i - 1][j] : []
    const targetsOfPreviousAbove =
      i > 0 ? connections.get(toCheckAbove) : targetsOfPreviousLeft

    const findFrom =
      i === 0 || i === gridSize - 1 || j === 0 || j === gridSize - 1
        ? edges
        : middle

    targetsOfPreviousLeft
      .filter((e) => !placed.includes(e))
      .forEach((t) => {
        if (targetsOfPreviousAbove.includes(t) && findFrom.has(t)) {
          grid[i][j] = t
          placed.push(t)
        }
      })
  }
}

// Part 1
log(1, 'ID of middle light', grid[middleIndex][middleIndex])

// Part 2
const targetIndices = { 1: [47, 30], 2: [29, 59], 3: [56, 35] }

const findIndex = (i, grid) =>
  grid
    .map((row, rowIndex) => [rowIndex, row.indexOf(i)])
    .filter((a) => a[1] !== -1)
    .flat()

const getDistance = (index, grid) => {
  const [y, x] = findIndex(index, grid)
  const [targetY, targetX] = targetIndices[index]
  return [targetY - y, targetX - x]
}

const correctAlignment = (d1, d2, d3) =>
  d1.toString() === d2.toString() && d1.toString() === d3.toString()

let distanceOf1 = getDistance(1, grid)
let distanceOf2 = getDistance(2, grid)
let distanceOf3 = getDistance(3, grid)

// rotate and transpose
for (let rotation = 0; rotation < 4; rotation++) {
  if (correctAlignment(distanceOf1, distanceOf2, distanceOf3)) {
    break
  }

  // rotate
  const rotatedGrid = Array.from(Array(gridSize)).map((row) =>
    Array.from(Array(gridSize))
  )
  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      rotatedGrid[i][j] = grid[j][gridSize - i]
    }
  }

  distanceOf1 = getDistance(1, rotatedGrid)
  distanceOf2 = getDistance(2, rotatedGrid)
  distanceOf3 = getDistance(3, rotatedGrid)

  if (correctAlignment(distanceOf1, distanceOf2, distanceOf3)) {
    break
  }

  // transpose
  const transposeGrid = Array.from(Array(gridSize)).map((row) =>
    Array.from(Array(gridSize))
  )
  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      transposeGrid[i][j] = grid[i][gridSize - j]
    }
  }

  distanceOf1 = getDistance(1, transposeGrid)
  distanceOf2 = getDistance(2, transposeGrid)
  distanceOf3 = getDistance(3, transposeGrid)

  if (correctAlignment(distanceOf1, distanceOf2, distanceOf3)) {
    grid = transposeGrid
    break
  }

  grid = rotatedGrid
}

const distance = getDistance(1, grid)

const xMove = distance[1]
const yMove = distance[0]
const indexOf2026 = findIndex(2026, grid)

log(
  2,
  'Coordinates of light with ID 2026',
  `${indexOf2026[0] + yMove},${indexOf2026[1] + xMove}`
)
