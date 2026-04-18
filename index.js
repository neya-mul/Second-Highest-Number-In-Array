function secondHighestNumber(arr) {
    const neyamul = arr.sort((a, b) => a - b)
    const re = neyamul[neyamul.length - 2]
    return re;

}
const arr = [4, 2, 39, 29, 39, 59, 42]
const result = secondHighestNumber(arr)
console.log(result)