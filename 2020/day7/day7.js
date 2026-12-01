var fs = require("fs");

function _convertRule(line) {
    var keyValue = line.split(" bags contain ")
    var parts = keyValue[1].split(", ")
    var result = {}
    parts = parts.map(part => {
        if(part === "no other bags.") {
            return undefined
        }
        var match = part.match(/([0-9]+) (.*) bags?\.?/)
        result[match[2]] = parseInt(match[1])
    })
    keyValue[1] = result
    return keyValue
}

function loadData() {
    var text = fs.readFileSync("./data").toString()
    var lines = text.split("\n")
    var data = {}
    lines = lines.forEach(line => {
        var keyValue = _convertRule(line)
        data[keyValue[0]] = keyValue[1]
    })
    return data
}

function _canContainRecursive(target, data, result) {
    Object.entries(data).forEach(kv => {
        if(Object.keys(kv[1]).includes(target)) {
            if(!result.has(kv[0])) {
                _canContainRecursive(kv[0], data, result)
            }
            result.add(kv[0])
        }
    })
}

function _bagCount(target, data) {
    var contents = data[target]
    var contentCount = Object.entries(contents).map(kv => (_bagCount(kv[0], data)+1) * kv[1] )
    var total = contentCount.reduce(( a, c ) => a + c, 0 )
    return total
}

function part1(data) {
    var result = new Set()
    _canContainRecursive('shiny gold', data, result)
    console.log(`Part 1: ${[...result].length}`)
}
function part2(data) {
    var result = _bagCount("shiny gold", data)
    console.log(`Part 2: ${result}`)
}

data = loadData()
part1(data)
part2(data)