function mostOccurCharacter  (str){
const map = {};
str.split("").forEach(element => { // split array into single alphabets 
    map[element] = map[element]?map[element]+1:1 // if element is present then its value 1 +1 otherwise its value is 1 
});

let max = 0;// value that have to be compared
let char= str[0]; // variable char have value of 0 index
for( let k in map){ //  value is present more than 1 time  in map 
    if(map[k] >max){  // if value is bigger than max value which is 0 
    max=map[k]// we will store that value in max
    char = k // store k value in variable char 
    }
}
return char // return char value which is the most repeating alphabet
}

console.log(mostOccurCharacter("qweqwwwwweeeyyyyyyyyyyyyyyyyyyyyyyyeqweeee"))