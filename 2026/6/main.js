utils = require('../utils.js')

var connections = new Map()

function addConnection(from, to) {
    var fromConnections = connections.get(from)
    if(fromConnections == null) {
        fromConnections = new Set()
        connections.set(from, fromConnections)
    }
    fromConnections.add(to)
}

input = utils.fileToArray('input.txt')
    .map(line => line.split("-"))
    .map(line => [line[0], line[1].split(",")])
    .forEach((line) => line[1].forEach(to => {
        addConnection(line[0] , to)
        addConnection(to, line[0])
    }))

console.log(connections)

var gridSize = Math.sqrt(connections.size)
var grid = new Array(gridSize).fill(null).map(() => new Array(gridSize).fill(null))
console.log(grid)
for(var row = 0;row<gridSize;row++) {
    for(var col = 0;col<gridSize;col++) {
        console.log(`${row},${col}`)
        var gridValue = null
        if(row == 0 && col == 0) {
            //pick the first corner and use it
            gridValue = Array.from(connections.entries().filter(([from, tos]) => tos.size == 2))[0][0]
            // console.log(`Corner: ${typeof gridValue}`)
        } else {
            if(row > 0 && col > 0) {
                var left = grid[row][col-1]
                var above = grid[row-1][col]
                possibles = connections.get(left).intersection(connections.get(above))
                
            } else {
                from = row == 0 ? grid[row][col-1] : grid[row-1][col]
                possibles = connections.get(from)
                
            }
            // console.log(possibles)
            gridValue = Array.from(possibles).toSorted((a, b) => connections.get(a).size - connections.get(b).size )[0]
        }
        grid[row][col] = gridValue
        connections.values().forEach(c => c.delete(gridValue))
    }
}

console.log(grid)
// console.log(connections)

console.log()
middleOfGrid = Math.floor(gridSize/2.0)
part1 = grid[middleOfGrid][middleOfGrid]
console.log(`Part 1: ${part1}`)

part2 = 0
console.log(`Part 2: ${part2}`)

console.log(gridSize)

for(var row = 0;row<gridSize;row++) {
    for(var col = 0;col<gridSize;col++) {
        if(grid[row][col] < 4 || grid[row][col] == 2026) {
            console.log(`${grid[row][col]} is at ${row}/${col}`)
        }
    }
}

// 1 is at 13/4
// 2 is at 31/33
// 3 is at 4/9
// 2026 is at 17/31

// The light with ID 1 goes at coordinates 47,30.
// The light with ID 2 goes at coordinates 29,59.
// The light with ID 3 goes at coordinates 56,35.
