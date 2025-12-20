import { log, sum, readFile, product } from '../utils.js'

const i = readFile('12').split('\n\n')
const a = i.pop().split('\n')

const bricks = i.map((b) => {
  const [_, brick] = b.split(':')

  const br = brick.split('\n').filter(Boolean)

  return {
    brick: br,
    area: sum(br.map((l) => l.split('').filter((c) => c === '#').length)),
    maxArea: br.join('').length,
  }
})

const areas = a.map((a) => {
  const [ar, br] = a.split(': ')

  const area = product(ar.split('x').map(Number))
  const areaBricks = br.split(' ').map(Number)

  return {
    area,
    bricks: areaBricks,
    bricksArea: sum(areaBricks.map((b, index) => bricks[index].area * b)),
    bricksMaxArea: sum(areaBricks.map((b, index) => bricks[index].maxArea * b)),
  }
})

const possible = areas.filter((a) => a.area >= a.bricksArea)
const definitelyPossible = possible.filter((p) => p.area >= p.bricksMaxArea)
const toExamine = possible.filter((p) => p.area < p.bricksMaxArea)

if (toExamine.length === 0) {
  log(
    1,
    'Number of regions that can fit all the presents',
    definitelyPossible.length
  )
}
