//  Write a function sumNumbersRecursive that takes in an array of numbers
//    and returns the sum of all the numbers in the array. All elements will
//   be integers. Solve this recursively.

const sumNumRecursive = (n) =>{
if (n.length == 0 ){
    return 0
}
else {
    return n[0]+sumNumRecursive(n.slice(1))
}

}
console.log(sumNumRecursive([1,2,3,4,5,-8]))