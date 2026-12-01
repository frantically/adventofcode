var fs = require("fs");

var text = fs.readFileSync("./data").toString()
var data = text.split("\n")
data = data.map(i => parseInt(i))
for(var i = 0;i<data.length;i++) {
    for(var j = i+1;j<data.length;j++) {
        if(data[i] + data[j] === 2020) {
            console.log(`PART 1: ${data[i]*data[j]}`)
        }
    }
}

for(var i = 0;i<data.length;i++) {
    for(var j = i+1;j<data.length;j++) {
        for(var k = j+1;k<data.length;k++) {
            if(data[i] + data[j] + data[k] === 2020) {
                console.log(`PART 2: ${data[i]*data[j]*data[k]}`)
            }
        }
    }
}