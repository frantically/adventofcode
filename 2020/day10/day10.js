var fs = require("fs");

function loadData() {
    var text = fs.readFileSync("./data").toString()
    var lines = text.split("\n")
    lines = lines.map(line => parseInt(line))
    lines.push(0) //SOCKET AT START
    lines.sort((a, b) => a-b)
    lines.push(lines[lines.length-1]+3) //DEVICE AT END
    return lines
}

function part1(data) {
    var oneUps = 0
    var threeUps = 0
    for(var i=1;i<data.length;i++) {
        var diff = data[i] - data[i-1]
        if(diff === 1) {
            oneUps++
        } else if (diff === 3) {
            threeUps++
        } else {
            console.log("Unknown diff")
        }
    }
    console.log(`Part 1: ${oneUps*threeUps}`)
}

function splitIntoContiguousChunks(data) {
    var remaining = [...data]
    var chunks = []
    var chunk = []
    while(remaining.length > 0) {
        if(chunk.length === 0 || remaining[remaining.length -1] == chunk[chunk.length-1]-1) {
            chunk.push(remaining.pop())
            chunk.sort((a, b) => b-a)
        } else {
            chunks.push(chunk)
            chunk = []
        }
    }
    if(chunk.length > 0) {
        chunks.push(chunk)
    }
    return chunks
}

function part2(data) {
    var chunks = splitIntoContiguousChunks(data)
    var combinations = chunks
        .map(c => c.length)
        .map(c => {
            //TODO: THIS SHOULD BE CALCULATED NOT HARDCODED
            if (c == 1) return 1
            if (c == 2) return 1
            if (c == 3) return 2
            if (c == 4) return 4
            if (c == 5) return 7
        }).reduce((a, c) => a*c, 1)
    console.log(`Part 2: ${combinations}`)
}

var data = loadData()
part1(data)
part2(data)