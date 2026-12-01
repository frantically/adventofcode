var fs = require("fs");

const DIRECTIONS = ["N", "E", "S", "W"]

function loadData(filename) {
    var text = fs.readFileSync(filename).toString()
    var data = text.split("\n")
    console.log(data)
    return {
        timestamp: parseInt(data[0]),
        busIds: data[1].split(",").map(id => parseInt(id))
    }
}

function firstBus(busId, timestamp) {
    var time = 0
    while(time < timestamp) {
        time += busId
    }
    return time
}

function part1(data) {
    var firstBusById = data.busIds
    .filter(busId => !isNaN(busId))
        .map(busId => [busId, firstBus(busId, data.timestamp)])
    var first = [0, Number.MAX_VALUE]
    for(busDeparture of firstBusById) {
        if(busDeparture[1] < first[1]) {
            first = busDeparture
        }
    }
    console.log(`Part 1: ${(first[1]-data.timestamp)*first[0]}`)
    //console.log(result)
}

//TODO: UPDATE TO USE CHINESE REMAINDER THEOREM, NOW I KNOW IT EXISTS!
function part2(data) {
    var timestamp = 0
    var busIds = data.busIds
    var count = 0
    var indexOfMaxValue = busIds.reduce((iMax, x, i, arr) => x > arr[iMax] ? i : iMax, 0);
    var maxValue = busIds[indexOfMaxValue]
    timestamp = maxValue-indexOfMaxValue
    while(true) {
        if(++count % 100000000 === 0) {
            console.log(`At: ${timestamp}`)
        }
        var valid = true
        for(var i=0;i<busIds.length;i++) {
            if(!isNaN(busIds[i]) && ((timestamp+i) % busIds[i] !== 0)) {
                valid = false
                break;
            }
        }
        if(valid) {
            console.log(`Part 2: ${timestamp}`)
            break
        } else {
            timestamp += maxValue
        }
    }
}

var data = loadData("./data")
// var data = loadData("./testdata")
part1(data)
part2(data)