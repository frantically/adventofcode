utils = require('../utils.js')

input = utils.fileToArray('input.txt')
    .map(line => line.split(" if "))
    .map(inst => { inst[0] = inst[0].substring(6); return inst})
    .map(instruction => instruction.length > 1 ? `${instruction[1]} ? ${instruction[0]} : acc` : instruction[0])
    .map(instruction => `return ${instruction}`)
    .map(instruction => Function("acc", instruction))


part1 = 2026
for(instruction of input) {
    part1 = instruction(part1)
}

console.log(`Part 1: ${part1}`)

part2 = 0
console.log(`Part 2: ${part2}`)