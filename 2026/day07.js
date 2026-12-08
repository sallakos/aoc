import { log, readFileToLines } from '../utils.js'

const toCheck = []

const input = readFileToLines('07').map((row) => {
  if (row.includes('at')) {
    const [location, point] = row.split(' is at ')
    return {
      location,
      coordinates: point.split(',').map(Number),
      instructions: [],
    }
  } else if (row.includes('from')) {
    const [location, rest] = row.split(' is ')
    const [dist, from] = rest.split(' from ')
    const distance = dist.split(',').map(Number)
    toCheck.push({
      location: from,
      coordinates: null,
      instructions: [
        { type: 'from', from: location, distance: distance.map((d) => -d) },
      ],
    })
    return {
      location,
      coordinates: null,
      instructions: [
        {
          type: 'from',
          from,
          distance,
        },
      ],
    }
  } else if (row.includes('between')) {
    const [location, between] = row.split(' is between ')
    const points = between.split(' and ')
    return {
      location,
      coordinates: null,
      instructions: [{ type: 'between', points }],
    }
  }
})

const directions = new Map()
input.forEach((i) => {
  const { location, ...rest } = i
  if (directions.has(location)) {
    const existing = directions.get(location)
    const { instructions: existingInstructions } = existing
    const newInstructions = rest.instructions
    directions.set(location, {
      ...rest,
      instructions: existingInstructions.concat(newInstructions),
    })
  } else {
    directions.set(location, rest)
  }
})

while (directions.get('SHOVEL').coordinates === null) {
  Array.from(directions).forEach(([location, info]) => {
    info.instructions.forEach((direction) => {
      const { type } = direction
      if (type === 'from') {
        const { from } = direction
        if (directions.has(from)) {
          const startCoordinates = directions.get(from).coordinates
          if (startCoordinates) {
            const { distance } = direction
            const coordinates = [
              startCoordinates[0] + distance[0],
              startCoordinates[1] + distance[1],
            ]
            directions.set(location, { ...info, coordinates })
          }
        }
      }
      if (type === 'between') {
        const { points } = direction
        const [point1, point2] = points
        if (directions.has(point1) && directions.has(point2)) {
          const coordinates1 = directions.get(point1).coordinates
          const coordinates2 = directions.get(point2).coordinates

          if (coordinates1 && coordinates2) {
            const [x1, y1] = coordinates1
            const [x2, y2] = coordinates2

            const minX = Math.min(x1, x2)
            const minY = Math.min(y1, y2)

            const middle = [
              minX + Math.abs(x1 - x2) / 2,
              minY + Math.abs(y1 - y2) / 2,
            ]

            directions.set(location, { ...info, coordinates: middle })
          }
        }
      }
    })
  })
}

log(1, 'Coordinates of SHOVEL', directions.get('SHOVEL').coordinates.toString())
