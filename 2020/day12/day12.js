var fs = require("fs");

const DIRECTIONS = ["N", "E", "S", "W"]

function loadData(filename) {
    var text = fs.readFileSync(filename).toString()
    var data = text.split("\n")
    data = data.map(d => {
        return {
            command: d.slice(0, 1), distance: parseInt(d.slice(1)), input: d
        }
    })
    return data
}

function moveInDirection(direction, distance, state) {
    if(direction === "N") {
        state.y += distance
    }
    if(direction === "S") {
        state.y -= distance
    }
    if(direction === "E") {
        state.x += distance
    }
    if(direction === "W") {
        state.x -= distance
    }
}

function rotateShip(instruction, state) {
    var rotateSteps = instruction.distance / 90
    if(instruction.command == "L") {
        rotateSteps = DIRECTIONS.length - rotateSteps
    }
    var currentStep = DIRECTIONS.indexOf(state.facing)
    state.facing = DIRECTIONS[(currentStep + rotateSteps) % DIRECTIONS.length]
}

function executeInstructionPart1(instruction, state) {
    var commandToFollowInstructionDirection = ["N", "S", "E", "W"]
    // console.log(instruction)
    if(instruction.command == "F") {
        moveInDirection(state.facing, instruction.distance, state)
    } else if(commandToFollowInstructionDirection.includes(instruction.command)) {
        moveInDirection(instruction.command, instruction.distance, state)
    } else {
        rotateShip(instruction, state)
    }
    // console.log(state)
}

function rotateWaypoint(instruction, state) {
    var rotateSteps = instruction.distance / 90
    for(var i=0;i<rotateSteps;i++) {
        var oldX = state.x
        if(instruction.command === "R") {
            state.x = state.y
            state.y = -1 * oldX
        } else if(instruction.command === "L") {
            state.x = -1 * state.y
            state.y = oldX
        }
    }
}

function moveTowardsWaypoint(instruction, state) {
    state.ship.x += (state.waypoint.x * instruction.distance)
    state.ship.y += (state.waypoint.y * instruction.distance)
}

function executeInstructionPart2(instruction, state) {
    var commandToFollowInstructionDirection = ["N", "S", "E", "W"]
    // console.log(instruction)
    if(instruction.command == "F") {
        moveTowardsWaypoint(instruction, state)
    } else if(commandToFollowInstructionDirection.includes(instruction.command)) {
        moveInDirection(instruction.command, instruction.distance, state.waypoint)
    } else {
        rotateWaypoint(instruction, state.waypoint)
    }
    // console.log(state)
}

function executeInstructions(instructions, state, instructionExecutor) {
    instructions.forEach(instruction => instructionExecutor(instruction, state))
}

function manhattanDistance(x, y) {
    return Math.abs(x) + Math.abs(y)
}

function part1(data) {
    var state = {x: 0, y: 0, facing: 'E'}
    executeInstructions(data, state, executeInstructionPart1)
    console.log(`Part 1: ${manhattanDistance(state.x, state.y)}`)
}

function part2(data) {
    var state = {ship: {x: 0, y: 0, facing: 'E'}, waypoint: {x: 10, y: 1, facing: 'E'}}
    executeInstructions(data, state, executeInstructionPart2)
    console.log(`Part 1: ${manhattanDistance(state.ship.x, state.ship.y)}`)
}

// var data = loadData("./testdata")
var data = loadData("./data")
part1(data)
part2(data)