utils = require('../utils.js')

input = utils.fileToArray('input.txt')

regions = []
currentRegion = []
for(line of input) {
    if(line.length == 0) {
        regions.push(currentRegion)
        currentRegion = []
    } else {
        currentRegion.push(line)
    }
}
regions.push(currentRegion)

console.log(regions)

function walkPath(grid, row, col, visited) {
    var key = [row, col].join()
    // console.log(`Visiting ${row},${col}: ${grid[row][col]} with path ${visited.join("->")}`)
    if(visited.includes(key)) {
        return null
    }
    visited = [...visited, key]
    if (row >= grid.length || row < 0 || col < 0 || col >= grid[0].length || grid[row][col] == "#") {
        // console.log("end of the line")
        return null
    } else if (grid[row][col] == "S") {
        return visited
    }
    else {
        return [
            walkPath(grid, row, col-1, visited),
            walkPath(grid, row, col+1, visited),
            walkPath(grid, row-1, col, visited),
            walkPath(grid, row+1, col, visited)
        ].filter(path => path != null).toSorted((a, b) => a.length - b.length)[0]
    }
}

function walkRobots(grid) {
    total = 0
    for(var row = 0;row<grid.length;row++) {
        for(var col=0;col<grid[row].length;col++) {
            if(grid[row][col] == "@") {
                console.log(`Walking Robot Starting at: ${row},${col}`)
                path = walkPath(grid, row, col, [])
                console.log(path)
                total += (path.length-1)
            }
        }
    }
    return total
}

part1 = regions.map(region => walkRobots(region)).reduce((a, c) => a * c, 1)
console.log(`Part 1: ${part1}`)

part2 = 0
console.log(`Part 2: ${part2}`)