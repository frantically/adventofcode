var fs = require("fs");
var text = fs.readFileSync("./data").toString()
var data = text.split("\n")
console.log(`Part 1: ${checkAgainstPolicy(data, checkPasswordPart1)} / ${data.length}`)
console.log(`Part 2: ${checkAgainstPolicy(data, checkPasswordPart2)} / ${data.length}`)

function checkPasswordPart1(line) {
    var match = line.match(/(.*)-(.*) ([a-zA-Z])\: (.*)/)
    var minOccurences = parseInt(match[1])
    var maxOccurences = parseInt(match[2])
    var letter = match[3]
    var password = match[4]
    var letterCount = password.split("").reduce((a, c) => letter == c ? a+1 : a,0)
    return letterCount >= minOccurences && letterCount <= maxOccurences
}

function checkPasswordPart2(line) {
    var match = line.match(/(.*)-(.*) ([a-zA-Z])\: (.*)/)
    var firstLocation = parseInt(match[1])-1
    var secondLocation = parseInt(match[2])-1
    var letter = match[3]
    var password = match[4]
    var passwordAsChars = password.split("")
    var result = passwordAsChars[firstLocation] == letter ^ passwordAsChars[secondLocation] == letter
    console.log(`${line} ${firstLocation}=${passwordAsChars[firstLocation]} ${secondLocation}=${passwordAsChars[secondLocation]} ${letter} ${password} ${result}`)
    return result
}

function checkAgainstPolicy(data, policy) {
    return data.map(policy).reduce((a, c) => c ? a+1: a, 0)
}