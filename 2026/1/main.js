utils = require('../../utils.js')

input = utils.fileToArray('input.txt')
    .map(line => parseInt(line))

sortedByFrequency = [...input.reduce((acc, curr) => acc.set(curr, (acc.get(curr) || 0) + 1), new Map()).entries()]
    .toSorted((a, b) => a[1] - b[1])

part1 = sortedByFrequency.slice(-3)
    .reduce((acc, [num, count]) => acc * num, 1)
console.log(`Part 1: ${JSON.stringify(part1)}`)

part2 = sortedByFrequency.slice(0, 3)
    .reduce((acc, [num, count]) => acc * num, 1)
console.log(`Part 2: ${JSON.stringify(part2)}`)
