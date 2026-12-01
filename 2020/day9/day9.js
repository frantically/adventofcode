var fs = require("fs");

function loadData() {
    var text = fs.readFileSync("./data").toString()
    var lines = text.split("\n")
    return lines.map(line => parseInt(line))
}

function sumOfTwoExistsInArray(total, array) {
    for(var i=0;i<array.length;i++) {
        for(var j=i;j<array.length;j++) {
            if(array[i] + array[j] === total) {
                return true
            }
        }
    }
    return false
}

function part1(data) {
    var preamble = 25
    for(var i=preamble;i<data.length;i++) {
        if(!sumOfTwoExistsInArray(data[i], data.slice(i-preamble, i))) {
            console.log(`Part 1: ${data[i]}`)
            return data[i]
        }
    }
}

function part2(data) {
    for(var i=0;i<data.length;i++) {
        var total = 0
        for(var j=i;j<data.length;j++) {
            total += data[j]
            if(total == lookingFor) {
                var range = data.slice(i, j+1)
                var result = Math.min(...range) + Math.max(...range)
                console.log(`Part 2: ${result}`)
                return
            }
        }
    }
}

var data = loadData()
var lookingFor = part1(data)
part2(data, lookingFor)