var fs = require("fs");

function loadData() {
    var text = fs.readFileSync("./data").toString()
    var data = text.split("\n\n")
    return data.map(p => 
        p.split(/\s/).reduce((a, c) => {
            var kv = c.split(":")
            a[kv[0]] = kv[1]
            return a
        }, {}))
}

function validNumberAsString(numberAsString, min, max) {
    return numberAsString && parseInt(numberAsString) >= min && parseInt(numberAsString) <= max
}

function validLength(lengthAsString) {
    if(lengthAsString) {
        if(lengthAsString.endsWith("cm")) {
            return validNumberAsString(lengthAsString.slice(0, -2), 150, 193)
        } else if(lengthAsString.endsWith("in")) {
            return validNumberAsString(lengthAsString.slice(0, -2), 59, 76)
        }
    }
    return false
}

function validHexColor(color) {
    return color && color.match(/^\#[0-9a-f]{6}$/)
}

function validEnumeration(value, enumeration) {
    return value && enumeration.includes(value)
}

function validPassportID(value) {
    return value && value.match(/^[0-9]{9}$/)
}

function part2Validation(passport) {

    return validNumberAsString(passport.byr, 1920, 2002)
        && validNumberAsString(passport.iyr, 2010, 2020)
        && validNumberAsString(passport.eyr, 2020, 2030)
        && validLength(passport.hgt)
        && validHexColor(passport.hcl)
        && validEnumeration(passport.ecl, ["amb", "blu", "brn", "gry", "grn", "hzl", "oth"])
        && validPassportID(passport.pid)
}

function part1(data) {
    var validPassports = data.filter(passport => (Object.keys(passport).length == 8 || (Object.keys(passport).length == 7 && !passport.cid)))
    console.log(`Part 1: ${validPassports.length}`)}

function part2(data) {
    var validPassports = data.filter(part2Validation)
    console.log(`Part 2: ${validPassports.length}`)
}

var data = loadData()
console.log(`Passport Count: ${data.length}`)
part1(data)
part2(data)
