function getPalindrome(array) {
    let c = [];
    for (let i = 0; i < array.length; i++) {
        let reversed = array[i].split("").reverse().join("");
        if (array[i].toLowerCase() === reversed.toLowerCase()) {
            c.push(array[i]);
        }
    }
    return c;
}

console.log(getPalindrome(["mom", "car", "level", "dog"]));