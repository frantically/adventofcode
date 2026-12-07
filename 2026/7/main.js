utils = require('../utils.js')

input = utils.fileToArray('input.txt')

instructions = {}
input.map(line => {
    var isAtMatch = /^(.+) is at ([0-9]+),([0-9]+$)/.exec(line)
    var fromMatch = /^(.+) is ([\+\-][0-9]+),([\+\-][0-9]+) from (.*)$/.exec(line)
    var betweenMatch = /^(.+) is between (.+) and (.+$)/.exec(line)
    if(isAtMatch != null) return ["IS_AT", isAtMatch[1], parseInt(isAtMatch[2]), parseInt(isAtMatch[3])]
    if(fromMatch != null) return ["FROM", fromMatch[1], parseInt(fromMatch[2]), parseInt(fromMatch[3]), fromMatch[4]]
    if(betweenMatch != null) return ["BETWEEN", betweenMatch[1], betweenMatch[2], betweenMatch[3]]
    return "ASDASD"
}).forEach(instruction => instructions[instruction[1]] = instruction )

function location(item, instructions) {
    var instruction = instructions[item]
    var result = null
    switch(instruction[0]) {
        case "IS_AT":
            result = [instruction[2], instruction[3]]
            break
        case "FROM":
            var a = location(instruction[4], instructions)
            result = [a[0]+instruction[2], a[1]+instruction[3]]
            break
        case "BETWEEN":
            var start = location(instruction[2], instructions)
            var end = location(instruction[3], instructions)
            result = [start[0] + ((end[0]-start[0])/2), start[1] + ((end[1]-start[1])/2)]
            break
    }
    return result
}

shovel = location("SHOVEL", instructions)
part1 = `${shovel[0]},${shovel[1]}`
console.log(`Part 1: ${part1}`)

part2 = 0
console.log(`Part 2: ${part2}`)

