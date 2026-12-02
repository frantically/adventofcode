utils = require('../utils.js')

function distance(instructions, path) {
    i = 0
    while(instructions.length > 0) {
        destination = instructions.shift()
        while(path[++i % path.length] != destination) {
            continue
        }
    }
    return i
}

instructions = utils.fileToArray('input.txt')[0].split("")
path = "roygbv".split("")

part1 = distance([...instructions], path)
console.log(`Part 1: ${part1}`)

sortOrder = [...path]
sortOrder.push(sortOrder.shift())
sortedInstructions = instructions.toSorted((a, b) => sortOrder.indexOf(b) - sortOrder.indexOf(a))
part2 = distance(sortedInstructions, path)
console.log(`Part 2: ${part2}`)