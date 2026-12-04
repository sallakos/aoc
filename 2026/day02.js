import { readFile, log } from '../utils.js'

const input = readFile('02').split('')
const path = 'roygbv'.split('')

const distance = (arr) => {
  let currentIndex = 0
  let distance = 0

  arr.forEach((i) => {
    let newIndex = path.indexOf(i, currentIndex + 1)

    if (newIndex === -1) {
      newIndex = path.indexOf(i)
      distance += path.length - currentIndex + newIndex
    } else {
      distance += newIndex - currentIndex
    }

    currentIndex = newIndex
  })

  return distance
}

// Part 1
log(1, "Robot's travelled distance", distance(input))

// Part 2
const r = input.filter((i) => i === 'r')
const v = input.filter((i) => i === 'v')
const b = input.filter((i) => i === 'b')
const g = input.filter((i) => i === 'g')
const y = input.filter((i) => i === 'y')
const o = input.filter((i) => i === 'o')

const sorted = [...r, ...v, ...b, ...g, ...y, ...o]
log(1, "Robot's travelled distance", distance(sorted))
