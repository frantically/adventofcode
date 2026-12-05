utils = require('../utils.js')

FIT = 1
VALID_START = 2
FAIL = 3

function fits(combination, barcode) {
    for(var i = 0; i < barcode.length; i++) {
        if(barcode[i] != combination[i%combination.length] && barcode[i] != "?") {
            return i >= combination.length ? VALID_START : FAIL
        }
    }
    return FIT
}

function shortestCombination(barcode, combinations) {
    for(combination of combinations) {
        if(fits(combination, barcode) == FIT) {
            console.log(`Found combination for ${barcode}: ${combination}`)
            return combination
        }
    }
    console.log(`No combination found for ${barcode}`)
    System.exit(1)
}

function shortestCombinationRecursive(barcode, combination, colors) {
    console.log(`Combination ${combination}`)
    var result = fits(combination, barcode)
    if(result == FIT) {
        console.log(`Found combination for ${barcode}: ${combination}`)
        return combination
    } else if(result == VALID_START) {
        results = colors.map(color => shortestCombinationRecursive(input.join(""), combination + color, colors))
            .filter(result => result != null)
            .toSorted((a, b) => a.length - b.length)
        return results.length > 0 ? results[0] : null
    }
    return null
}

input = utils.fileToArray('input.txt')
colors = "roygbv".split("")
combinations = [...colors]
for(c of [1,2, 3, 4, 5, 6, 7]) {
    combinations.forEach(combination => colors.forEach(color => combinations.push(combination + color)))
    console.log(combinations)
}

part1 = input.map(barcode => shortestCombination(barcode, combinations).length)
    .reduce((acc, curr) => acc + curr, 0)


console.log(`Part 1: ${part1}`)

// part2 = null

// results = colors.map(color => shortestCombinationRecursive(input.join(""), color, colors))

// console.log(`Part 2: ${results}`)
