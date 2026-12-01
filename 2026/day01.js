import { readFileToLines, log } from '../utils.js'

const product = (list) => list[0][0] * list[1][0] * list[2][0]

const lines = readFileToLines('01')
const unique = new Set(lines)

const sorted = Array.from(unique)
  .map((n) => [parseInt(n), lines.filter((x) => x === n).length])
  .sort((a, b) => b[1] - a[1])

const reversed = [...sorted].reverse()

log(1, "Product of most common id's", product(sorted))
log(2, "Product of least common id's", product(reversed))
