utils = require('../utils.js')

input = utils.fileToArray('sample2.txt')
    .map(line => line.split(""))

var basePrintTime = { "|": 2, "-": 3, "F": 5, "7": 7, "L": 11, "J": 13, ".": 0, "#": 0 }

function calculatePrintTime(input) {
    var result = 0
    for(var row = 0;row < input.length;row++) {
        for(var col = 0;col < input[0].length;col++) {
            result += (1 + row + 1000 * col) * basePrintTime[input[row][col]]
        }
    }
    return result
}

function connections(row, col, input) {
    var top = row == 0 ? false : (input[row-1][col] == "." ? null : ["|", "F", "7"].includes(input[row-1][col]))
    var right = col+1 >= input[row].length ? false : (input[row][col+1] == "." ? null : ["-", "7", "J"].includes(input[row][col+1]))
    var bottom = row+1 >= input.length ? false : (input[row+1][col] == "." ? null : ["|", "L", "J"].includes(input[row+1][col]))
    var left = col == 0 ? false : (input[row][col-1] == "." ? null : ["-", "F", "L"].includes(input[row][col-1]))

    var connections = [top, right, bottom, left]
    nullsTrue = connections.filter(c => c != false).length == 2
    return connections.map(c => c == null ? (nullsTrue?true:false) : c)
}

filled = true
while(filled) {
    filled = false
    // console.log("STARTING ROUND")
    // utils.printGrid(input)
    for(var row = 0;row < input.length;row++) {
        for(var col = 0;col < input[0].length;col++) {
            var gridValue = null
            if(input[row][col] == ".") {
                var conns = connections(row, col, input)
                // console.log(`${row},${col}: ${conns}`)
                if(conns.filter(c => c).length == 2) {
                    var [top, right, bottom, left] = conns
                    if(top && right) {
                        gridValue = "L"
                    } else if (top && left) {
                        gridValue = "J"
                    } else if (bottom && right) {
                        gridValue = "F"
                    } else if (bottom && left) {
                        gridValue = "7"
                    } else if (top && bottom) {
                        gridValue = "|"
                    } else if (left && right) {
                        gridValue = "-"
                    }
                }
                if(gridValue != null) {
                    input[row][col] = gridValue
                    filled = true
                }
            }
        }
    }
}

utils.printGrid(input)
part1 = calculatePrintTime(input)
console.log(`Part 1: ${part1}`)

part2 = 0
console.log(`Part 2: ${part2}`)