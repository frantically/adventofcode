utils = require('../utils.js')

input = utils.fileToArray('input.txt')
grid = input.slice(0, input.indexOf("")).map(line => line.split(""))
instructions = input.slice(input.indexOf("")+1).join("").split("")
instructionsToDirection = {"^": [-1, 0], "v": [1, 0], ">": [0, 1], "<": [0, -1]}

currentLocation = null
for(row=0;row<grid.length;row++) {
    for(col=0;col<grid[0].length;col++) {
        if(grid[row][col] == "@") {
            currentLocation = [row, col]
        }
    }
}

utils.printGrid(grid)
while(instructions.length > 0) {
    instruction = instructions.shift()
    console.log(`Move ${instruction} from ${currentLocation}:`)
    direction = instructionsToDirection[instruction]
    lookingForSpace = true
    space = null

    nextLocation = currentLocation
    while(lookingForSpace) {
        nextLocation = [nextLocation[0]+direction[0], nextLocation[1]+direction[1]]
        nextLocationValue = grid[nextLocation[0]][nextLocation[1]]
        console.log(`Checking ${nextLocation}: ${nextLocationValue}`)
        if(nextLocationValue == "#") {
            console.log(`No Space`)
            lookingForSpace = false
        } else if(nextLocationValue == ".") {
            lookingForSpace = false
            space = nextLocation
        }
    }
    if(space) {
        console.log(`Found Space: ${space}`)
        console.log(`${space} ${currentLocation}`)
        while(space[0] != currentLocation[0] || space[1] != currentLocation[1]) {
            console.log(`Making a flip`)
            nextLocation = [space[0]+direction[0]*-1, space[1]+direction[1]*-1]
            nextLocationValue = grid[nextLocation[0]][nextLocation[1]]
            spaceValue = grid[space[0]][space[1]]
            console.log(`Flipping ${space} and ${nextLocation}`)
            grid[space[0]][space[1]] = nextLocationValue
            grid[nextLocation[0]][nextLocation[1]] = spaceValue
            space = nextLocation
        }
        currentLocation = [currentLocation[0]+direction[0], currentLocation[1]+direction[1]]
    }
    utils.printGrid(grid)
}

part1 = 0
for(row=0;row<grid.length;row++) {
    for(col=0;col<grid[0].length;col++) {
        if(grid[row][col] == "O") {
            part1 += 100*row + col
        }
    }
}

console.log(`Part 1: ${part1}`)

part2 = 0
console.log(`Part 2: ${part2}`)
