const { randomBytes } = require("crypto");
var fs = require("fs");

function loadData(filename) {
    var text = fs.readFileSync(filename).toString()
    var data = text.split("\n\n")
    var result = {}
    result.notes = data[0].split("\n").map(line => {
        var match = line.match(/(.*)\: ([0-9]+)\-([0-9]+) or ([0-9]+)\-([0-9]+)/)
        return {name: match[1], ranges: [{start: parseInt(match[2]), end: parseInt(match[3])}, {start: parseInt(match[4]), end: parseInt(match[5])}]}
    })
    result.input = data
    result.myTicket = data[1].split("\n")[1].split(",").map(x => parseInt(x))
    result.nearbyTickets = data[2].split("\n").slice(1).map(x => x.split(",").map(x => parseInt(x)))

    return result
}


function isInRange(number, range) {
    return number >= range.start && number <= range.end
}

function isValidFor(number, note) {
    return isInRange(number,note.ranges[0]) || isInRange(number,note.ranges[1])
}

function isValidInAField(number, data) {
    for(var i = 0;i<data.notes.length;i++) {
        if(isValidFor(number, data.notes[i])) {
            return true
        }
    }
    return false
}

function part1(data) {
    var allValues = data.nearbyTickets.flat()
    var badValues = allValues.filter(value => !isValidInAField(value, data))
    console.log(`Part 1: ${badValues.reduce((a, c) => a+c, 0)}`)
}

function isValidTicket(ticket) {
    for(value of ticket) {
        if(!isValidInAField(value, data)) {
            return false
        }
    }
    return true
}

function part2(data) {
    var validTickets = data.nearbyTickets.filter(isValidTicket)
    
    //for each note, check all values and see if that column is a possible match
    var fieldsToPositions = {}
    for(note of data.notes) {
        fieldsToPositions[note.name] = []
        for(var i=0;i<validTickets[0].length;i++) {
            if(validTickets.map(t => t[i]).filter(value => isValidFor(value, note)).length === validTickets.length) {
                fieldsToPositions[note.name].push(i)
            }
        }
    }
    
    //until all fields have only one possibliity, remove options that are the only possible value for other fields
    while(Object.values(fieldsToPositions).flat().length > validTickets[0].length) {
        var onlyOneChoice = Object.values(fieldsToPositions).filter(possibleFields => possibleFields.length === 1)
        onlyOneChoice.forEach(fixedSelection => {
            Object.keys(fieldsToPositions).forEach(field => {
                var possibles = fieldsToPositions[field]
                if(possibles.length > 1 && possibles.includes(fixedSelection[0])) {
                    fieldsToPositions[field] = possibles.filter(v => v !== fixedSelection[0])
                }
            })
        })
    }
    Object.keys(fieldsToPositions).forEach(field => fieldsToPositions[field] = fieldsToPositions[field][0])

    var departureIndices = Object.entries(fieldsToPositions)
        .filter(kv => kv[0].startsWith("departure"))
        .map(kv => kv[1])
        .map(i => data.myTicket[i])
        .reduce((a, c) => a*c, 1)
    console.log(`Part 2: ${departureIndices}`)
}

// var data = loadData("./testdata")
// var data = loadData("./testdatapart2")
var data = loadData("./data")
part1(data)
part2(data)