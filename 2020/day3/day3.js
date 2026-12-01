var fs = require("fs");


function loadData() {
    var text = fs.readFileSync("./data").toString()
    var data = text.split("\n")
    data = data.map(d => d.split(""))
    return data
}

function rideSlope(data, xStepSize, yStepSize) {
    var treeCount = 0
    var xLocation = 0
    var yLocation = 0
    while(yLocation < data.length) {
        if(data[yLocation][xLocation%data[0].length] === "#") {
            treeCount++
        }
        xLocation += xStepSize
        yLocation += yStepSize
    }
    return treeCount
}

var data = loadData()

var part1 = rideSlope(data, 3, 1)
console.log(`Part 1: ${part1}`)

var part2 = [[1, 1], [3, 1], [5, 1], [7, 1], [1, 2]]
    .map(stepSize => rideSlope(data, stepSize[0], stepSize[1]))
    .reduce((a, c) => a * c, 1)
console.log("Part 2: " + part2)