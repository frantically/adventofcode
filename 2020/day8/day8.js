var fs = require("fs");

function loadData() {
    var text = fs.readFileSync("./data").toString()
    var lines = text.split("\n")
    lines = lines.map(line => {
        var operationValue = line.split(" ")
        operationValue[1] = parseInt(operationValue[1])
        return operationValue
    })
    return lines
}

function executeProgram(program) {
    var state = { value: 0, status: true, executedLines : []}
    var currentLine = 0
    while(state.status && currentLine < program.length) {
        currentLine += executeInstruction(currentLine, program[currentLine], state)
    }
    return state
}

function executeInstruction(index, instruction, state) {
    if(state.executedLines.includes(index)) {
        state.status = false
        return 0
    }
    state.executedLines.push(index)
    if(instruction[0] ==="jmp") {
        return instruction[1]
    }
    if(instruction[0] === "acc") {
        state.value += instruction[1]
    }
    return 1
}

function part1(program) {
    var result = executeProgram(program)
    console.log(`Part 1: ${result.value}`)
}

function part2(program) {
    for(var i=0;i<program.length;i++) {
        if(program[i][0] === "nop" || program[i][0] === "jmp") {
            var adjustedProgram = [...program]
            adjustedProgram[i] = [program[i][0] === "nop" ? "jmp" : "nop", program[i][1]]
            var state = executeProgram(adjustedProgram)
            if(state.status) {
                console.log(`Part 2: ${state.value}`)
            }
        }
    }
}

var program = loadData()
part1(program)
part2(program)