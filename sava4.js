function getBigger(array) {
    let biggest = -Infinity;
    let bigger = -Infinity;

    for (let i = 0; i < array.length; i++) {
        if (array[i] > biggest) {
            bigger = biggest;
            biggest = array[i];
        } else if (array[i] > bigger) {
            bigger = array[i];
        }
    }
    return bigger;
}

console.log(getBigger([1,2,3,17,31,4,12])); 