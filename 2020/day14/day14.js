var fs = require("fs");

function loadData(filename) {
    var text = fs.readFileSync(filename).toString()
    var data = text.split("\n")
    data = data
        .map(line => line.split(" = "))
        .map(kv => {
            if(kv[0] === "mask") {
                return [kv[0], kv[1].split("")]
            } else {
                return [parseInt(kv[0].match(/\[([0-9]+)\]/)[1]), parseInt(kv[1])]
            }

        })
    return data;
}

function booleanArrayToDecimal(a){
    return a.reverse().reduce(function(x, y, i){
      return y ? x + Math.pow(2, i) : x;
    }, 0);
  }

function numberToBooleanArray(b) {
    var a = (b >>> 0).toString(2).split("").map(x => x ==="1")
    while(a.length < 36) {
        a.unshift(false)
    }
    return a
}

function maskValue(value, mask) {
    var valueAsArray = numberToBooleanArray(value)
    var result = [...valueAsArray]
    for(var i=0;i<mask.length;i++) {
        if(mask[i] === "1") {
            result[i] = true
        } else if(mask[i] === "0") {
            result[i] = false
        } else{
            result[i] = valueAsArray[i]
        }
    }
    return booleanArrayToDecimal(result)
}

function maskCombinations(maskedValue, results) {
    if(maskedValue.indexOf("X") > -1) {
        var zero =[...maskedValue]
        zero[maskedValue.indexOf("X")] = false
        maskCombinations(zero, results)
        var one = [...maskedValue]
        one[maskedValue.indexOf("X")] = true
        maskCombinations(one, results)
    } else {
        results.push(maskedValue)
    }
}

function maskValuePart2(value, mask) {
    var valueAsArray = numberToBooleanArray(value)
    var maskedValue = []
    for(var i=0;i<mask.length;i++) {
        if(mask[i] === "1") {
            maskedValue.push(true)
        } else if(mask[i] === "0") {
            maskedValue.push(valueAsArray[i])
        } else{
            maskedValue.push("X")
        }
    }
    var results = []
    maskCombinations(maskedValue, results)
    return results.map(booleanArrayToDecimal)
}

function part1(data) {
    var mask = undefined
    var memory = {}
    data.forEach(instruction => {
        if(instruction[0] === "mask") {
            mask = instruction[1]
        } else{
            memory[instruction[0]] = maskValue(instruction[1], mask)
        }
    })
    var total = Object.values(memory).reduce((a, c) => a+c, 0)
    console.log(`Part 1: ${total}`)
}

function part2(data) {
    var mask = undefined
    var memory = {}
    data.forEach(instruction => {
        if(instruction[0] === "mask") {
            mask = instruction[1]
        } else{
            maskValuePart2(instruction[0], mask)
                .forEach(address => memory[address] = instruction[1])
        }
    })
    var total = Object.values(memory).reduce((a, c) => a+c, 0)
    console.log(`Part 2: ${total}`)
}

// var data = loadData("./testdata")
var data = loadData("./data")
part1(data)
part2(data)