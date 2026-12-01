var fs = require("fs");

function loadData() {
    var text = fs.readFileSync("./data").toString()
    var groups = text.split("\n\n")
    groups = groups
        .map(g => g.split("\n").map(p => p.split("")))
    return groups
}

function part1(groupResponses) {
    var sumOfGroupYes = groupResponses
    .map(g => g.flat())
    .map(g => new Set(g))
    .map(g => [...g].length)
    .reduce((a, c) => a+ c, 0)
    console.log(`Part 1: ${sumOfGroupYes}`)
}

function part2(groupResponses) {
    var sharedAnswersByGroup = groupResponses.map(group => {
        var start = [...group[0]]
        group.forEach(person => {
            start = start.filter(question => person.includes(question))
        })
        return start.length
    }).reduce((a, c) => a + c, 0)
    console.log(`Part 2: ${sharedAnswersByGroup}`)
}

var groupResponses = loadData()
part1(groupResponses)
part2(groupResponses)