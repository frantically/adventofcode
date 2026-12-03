utils = require('../utils.js')

input = utils.fileToArray('input.txt')
    .map(line => line.split(''))

function isTree(input, row, col) {
    return row >= 0 && row < input.length && col >= 0 && col < input[row].length && input[row][col] == "#"
}

function countSquaresPart1(input, row, col) {
    var squares = 0
    for(var i = 1; col+i < input[row].length; i++) {
        if(isTree(input, row, col+i) && isTree(input, row+i, col) && isTree(input, row+i, col+i)) {
            squares++
        }
    }
    return squares
}

function countSquaresPart2(input, row, col) {
    var squares = 0
    for(var size = 1; size < input.length + input[0].length;size++) {
        for(var x = 1; x <= size; x++) {
            var y = size - x
            if(isTree(input, row+x, col+y) && isTree(input, row-y, col+x) && isTree(input, row+x-y, col+y+x)) {
                squares++
            }
        }
    }
    return squares
}

function countSquares(input, counter) {
    var squares = 0
    for(var row = 0; row < input.length; row++) {
        for(var col=0; col < input[row].length; col++) {
            if(input[row][col] == "#") {
                squares += counter(input, row, col)
            }
        }
    }
    return squares
}

part1 = countSquares(input, countSquaresPart1)
console.log(`Part 1: ${part1}`)

part2 = countSquares(input, countSquaresPart2)
console.log(`Part 2: ${part2}`)