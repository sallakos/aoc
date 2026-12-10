import { log, product, readFile, sum } from '../utils.js'

const input = readFile('10').split('\n\n')

const regions = input.map((i) => i.split('\n').map((row) => row.split('')))

const instructions = []

regions.forEach((region) => {
  const readyPaths = []

  const robots = region
    .map((row, rowIndex) =>
      row.map((c, i) => (c === '@' ? [rowIndex, i] : null)).filter(Boolean)
    )
    .filter((e) => e.length > 0)
    .flat()

  robots.forEach((robot) => {
    let [y, x] = robot
    let ready = false
    const impossiblePaths = []

    let paths = []

    const up = [y - 1, x]
    const down = [y + 1, x]
    const left = [y, x - 1]
    const right = [y, x + 1]

    const possible = [up, down, left, right].filter(
      (p) => region[p[0]][p[1]] === '.' || region[p[0]][p[1]] === 'S'
    )

    possible.forEach((p) => paths.push([p]))

    while (!ready) {
      paths.forEach((path, index) => {
        const [y, x] = path[path.length - 1]

        const up = [y - 1, x]
        const down = [y + 1, x]
        const left = [y, x - 1]
        const right = [y, x + 1]

        if (region[up[0]][up[1]] === 'S') {
          path.push(up)
          readyPaths.push(path)
          ready = true
        } else if (region[down[0]][down[1]] === 'S') {
          path.push(down)
          readyPaths.push(path)
          ready = true
        } else if (region[left[0]][left[1]] === 'S') {
          path.push(left)
          readyPaths.push(path)
          ready = true
        } else if (region[right[0]][right[1]] === 'S') {
          path.push(right)
          readyPaths.push(path)
          ready = true
        } else {
          const possible = [up, down, left, right]
            .filter((p) => region[p[0]][p[1]] === '.')
            .filter(
              (p) => !path.map((p) => p.toString()).includes(p.toString())
            )

          const newPaths = []

          if (possible.length === 0) {
            impossiblePaths.push(path)
          } else {
            possible.forEach((p) => newPaths.push([...path, p]))

            paths = paths.filter((p, i) => p.toString() !== path.toString())
            newPaths.forEach((n) => paths.push(n))
          }
        }
      })

      paths = paths.filter(
        (path) =>
          !impossiblePaths.map((rp) => rp.toString()).includes(path.toString())
      )
    }
  })

  instructions.push(sum(readyPaths.map((p) => p.length)))
})

log(1, 'Product of values', product(instructions))
