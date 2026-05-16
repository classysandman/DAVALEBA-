function massive(array) {
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        sum = sum + array[i];
    }
    let mean = sum / array.length;
    return mean;
}

console.log(massive([4, 8, 15, 16, 23, 42]));