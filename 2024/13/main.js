utils = require('../utils.js')

input = utils.fileToArray('sample.txt').filter(line => line.length > 0).map(utils.extractNumbersFromString)

machineConfig = []
while(input.length > 0) {
    machineConfig.push(input.shift().concat(input.shift().concat(input.shift())))
}

function fewestTokensToWin(aX, aY, bX, bY, targetX, targetY) {
    result = 0
    minX = Math.min(aX, bX)
    minY = Math.min(aY, bY)
    min = Math.min(minX, minY)
    startingPoint = Math.floor(10000000000000/min)
    console.log(`MIN ${minX} ${minY} ${min} ${startingPoint}`)
    for(a=startingPoint;a<startingPoint+100000;a++) {
        for(b=startingPoint;b<startingPoint+100000;b++) {
            if(a*aX + b*bX == targetX && a*aY + b*bY == targetY) {
                tokens = a*3 + b
                // console.log(`${a} ${b}`)
                result = result == 0 || tokens < result ? tokens : result
            }
        }
    }
    return result
}

machineConfig.forEach(mc => {
    mc[4] = mc[4] + 10000000000000
    mc[5] = mc[5] + 10000000000000
})
console.log(machineConfig)
results = machineConfig.map(mc => fewestTokensToWin(mc[0], mc[1], mc[2], mc[3], mc[4], mc[5]))
part2 = results.reduce((a, c) => a+c, 0)
console.log(`Part 2: ${part2}`)
