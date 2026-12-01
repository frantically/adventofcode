var fs = require("fs");

function loadData() {
    var text = fs.readFileSync("./data").toString()
    return text.split("\n")
}

function binarySplit(code, start, end, size, lowerIndicator) {
    code.split("").forEach(part => {
        if(part === lowerIndicator) {
            end -= size
        } else {
            start += size
        }
        size = size/2
        // console.log(`${start} ${end}`)
    })
    return start
}

function seatID(seatCode) {
    var row = binarySplit(seatCode.slice(0, 7), 0, 127, 64, "F")
    var seat = binarySplit(seatCode.slice(7, 10), 0, 7, 4, "L")
    //console.log(`${row} ${seat}`)
    return row * 8 + seat
}

function part1(data) {
    var maxSeatID = data.map(seatID).reduce((a, c) => Math.max(a, c), 0)
    console.log(`Part 1: ${maxSeatID}`)
}

function part2(data) {
    var occupiedSeats = data.map(seatID)
    var freeSeats = []
    for(var i=0;i<128;i++) {
        for(var j=0;j<8;j++) {
            var seatToCheck = i * 8 + j
            if(!occupiedSeats.includes(seatToCheck)) {
                freeSeats.push(seatToCheck)
            }
        }
    }
    //TODO: REALLY SHOULD AUTOMATE THE STRIPPING OF SEATS AT THE FRONT AND BACK OF THE PLANE
    console.log(freeSeats)
}

var data = loadData()
part1(data)
part2(data)
