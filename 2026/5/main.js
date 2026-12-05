utils = require('../utils.js')

function execute(value, button) {
    if(button[0] == "*") {
        return value * parseInt(button[1])
    } else if(button[0] == "/") {
        return Math.floor(value / (parseInt(button[1])*1.0))
    } else if(button.length == 1) {
        return value * 10 + parseInt(button)
    } else if(button[0] == "o") {
        return parseInt(new Number(value).toString(8))
    } else if(button[0] == "b") {
        return Math.floor(value/10.0)
    } else {
        return parseInt(value.toString().replaceAll(button[0], button[3]))
    }
}

function pushAllButtons(buttons, values) {
    Array.from(values)
        .flatMap(value => buttons.map(button => execute(value, button)))
        .filter(value => value < 10000)
        .forEach(value => values.add(value))

}

function part1(buttons, values) {
    for(var i=0;i<3;i++) {
        pushAllButtons(buttons, values)
    }
}
function part2(buttons, values) {
    var lastCount = -1
    while(lastCount != values.size) {
        lastCount = values.size
        pushAllButtons(buttons, values)
    }
}

function runner(buttons, strategy) {
    var values = new Set()
    values.add(0)
    strategy(buttons, values)
    return Array.from(new Set(values)).reduce((a, c) => a + c, 0)
}

buttons = utils.fileToArray('input.txt')[0].split(" ")
    .map(instruction => instruction.substring(1, instruction.length -1))

console.log(`Part 1: ${runner(buttons, part1)}`)
console.log(`Part 2: ${runner(buttons, part2)}`)