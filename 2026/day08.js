import { log, readFileToLines } from '../utils.js'

const input = readFileToLines('08')
const [, seed] = input[0].split(' ')
const passwordStart = parseInt(input[1].split(': ')[1]) - 1
const passwordLength = parseInt(input[2].split(': ')[1])

// Part 1
let password = seed
let n = 1

while (password.length < passwordStart + passwordLength) {
  const toAppend = password
    .substring(n - 1, n - 1 + n)
    .split('')
    .reverse()
    .join('')
  password = `${password}${toAppend}`
  n++
}

log(
  1,
  'Password',
  password.substring(passwordStart, passwordStart + passwordLength)
)
