function getmax (array) {
    var max = array[0]
    for (var i = 1; i < array.length; i++) {
        if (max < array[i]) {
            max = array[i]
        }
    }
     return max
}

console.log(getmax([31, 35, 27]))
console.log(getmax([8, 1, 2]))
console.log(getmax([313, 283, 453]))