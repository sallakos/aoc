import { log, readFileToLines, sum } from '../utils.js'

const input = readFileToLines('04').map((row) => row.split(''))

const fewestInstructions = (code) => {
  const fixed = new Map()
  code.forEach((c, index) => {
    if (c !== '?') {
      fixed.set(index, c)
    }
  })

  const fixedArray = Array.from(fixed)
  if (fixedArray.length === 0) {
    return 1
  }

  for (let i = 0; i < code.length; i++) {
    const instruction = code
      .join('')
      .substring(0, i + 1)
      .split('')

    fixedLoop: for (let i = 0; i < fixedArray.length; i++) {
      const [index, char] = fixedArray[i]

      const instructionIndex = index % instruction.length
      if (instruction[instructionIndex] === '?') {
        instruction[instructionIndex] = char
      } else if (instruction[instructionIndex] !== char) {
        break fixedLoop
      }

      if (
        fixedArray.every(
          ([index, char]) => instruction[index % instruction.length] === char
        )
      ) {
        return instruction.length
      }
    }
  }
}

log(
  1,
  'Total number of required instructions',
  sum(input.map((code) => fewestInstructions(code)))
)
log(2, 'Fewest number of instructions', fewestInstructions(input.flat()))
