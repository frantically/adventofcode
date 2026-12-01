var fs = require("fs");

function loadData(filename) {
    var text = fs.readFileSync(filename).toString()
    var data = text.split("\n")
    data = data.map(d => d.split(""))
    return data
}

function adjacentSeats(row, column, data) {
    var result = []
    if(row > 0) {
        result.push(data[row-1].slice(Math.max(0, column-1), column+2))
    }
    if(column > 0) {
        result.push(data[row][column-1])
    }
    if(column < data[row].length-1) {
        result.push(data[row][column+1])
    }
    if(row < data.length-1) {
        result.push(data[row+1].slice(Math.max(0, column-1), column+2))
    }
    return result.flat()
}

function firstVisible(row, column, data) {
    return [[-1, 0], [-1, 1], [0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1]].map(path => firstVisibleSeat(row, column, path[0], path[1], data))
}

function firstVisibleSeat(row, column, rowDelta, columnDelta, data) {
    var currentRow = row
    var currentColumn = column
    var seat = "."
    while(seat == ".") {
        currentRow += rowDelta
        currentColumn += columnDelta
        if(currentRow < 0 || currentRow >= data.length) {
            return seat
        }
        if(currentColumn < 0 || currentColumn >= data[0].length) {
            return seat
        }
        seat = data[currentRow][currentColumn]
    }
    return seat
}

function newSeatValue(row, column, data, seatsToConsider, tooManySeatsNearby) {
    if (data[row][column] === ".") {
        return "." 
    }
    if(data[row][column] === "L") {
        return !seatsToConsider(row,column, data).includes("#") ? "#" : "L"
    }
    if(data[row][column] === "#") {
        return seatsToConsider(row, column, data).filter(i => i === "#").length > tooManySeatsNearby ? "L" : "#"
    }
}

function updateSeatOccupancy(data, seatsToConsider, tooManySeatsNearby) {
    var result = []
    for(var i=0;i<data.length;i++) {
        var row = []
        for(var j=0;j<data[i].length;j++) {
            row.push(newSeatValue(i, j, data, seatsToConsider, tooManySeatsNearby))
        }
        result.push(row)
    }
    return result
}

function countOccupiedSeats(data) {
    return data.flat().filter(i => i === "#").length
}

function moveSeatsUntilNoChanges(data, seatsToConsider, tooManySeatsNearby) {
    var occupiedSeats = countOccupiedSeats(data)
    var newOccupiedSeats = 0

    do {
        occupiedSeats = newOccupiedSeats
        data = updateSeatOccupancy(data, seatsToConsider, tooManySeatsNearby)
        newOccupiedSeats = countOccupiedSeats(data)
    } while(occupiedSeats != newOccupiedSeats)
    return occupiedSeats
}

function part1(data) {
    var occupiedSeats = moveSeatsUntilNoChanges(data, adjacentSeats, 3)
    console.log(`Part 1: ${occupiedSeats}`)
}

function part2(data) {
    var occupiedSeats = moveSeatsUntilNoChanges(data, firstVisible, 4)
    console.log(`Part 2: ${occupiedSeats}`)
}

function printStatus(data) {
    for(var i=0;i<data.length;i++) {
        console.log(data[i].join(""))
    }
}

function testPart2() {
    var testData = loadData("./visibleSeatTestData")
    printStatus(testData)
    var visibleSeats = [[-1, 0], [-1, 1], [0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1]].map(path => firstVisibleSeat(4, 3, path[0], path[1], testData))
    //should be array of numbers 1 - 8
    console.log(visibleSeats)
}

// var data = loadData("./testdata")
var data = loadData("./data")

part1(data)
part2(data)