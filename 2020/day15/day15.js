function takeTurnNew(data, previousOccurences) {
    var lastNumber = data[data.length-1]
    var previousOccurence = previousOccurences[lastNumber]
    var result = previousOccurence === undefined ? 0 : data.length - 1 - previousOccurence
    previousOccurences[data[data.length-1]]= data.length-1
    data.push(result)
    if(data.length % 1000000 === 0) {
        console.log(`Done: ${data.length}`)
    }
}

function playNew(data, turns) {
    var previousOccurences = {}
    for(var i = 0;i< data.length-1;i++) {
        previousOccurences[data[i]] = i
    }
    while(data.length < turns) {
        takeTurnNew(data, previousOccurences, 2020)
    }
}

function part1(data) {
    playNew(data, 2020)
    console.log(`Part 1: ${data[data.length-1]}`)
}

function part2(data) {
    playNew(data, 30000000)
    console.log(`Part 2: ${data[data.length-1]}`)
}

part1([1,0,15,2,10,13])
part2([1,0,15,2,10,13])