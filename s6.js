function getFrequent(array) {
   let number = [];
    let tvla = [];

    for (let i = 0; i < array.length; i++) {
        let index = number.indexOf(array[i]);
        if (index === -1) {
            number.push(array[i]);
            tvla.push(1);
        } else {
            tvla[index]++;
        }
    }

    let maxTvla = 0;
    let result = null;

    for (let i = 0; i < tvla.length; i++) {
        if (tvla[i] > maxTvla) {
            maxTvla = tvla[i];
            result = number[i];
        }
    }

    return result;
}
console.log(getFrequent([4,5,6,5,4,5])); 
