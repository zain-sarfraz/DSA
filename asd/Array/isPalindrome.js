// Palindrome means it will remain same after the text got reverse.


let value = "114411";
const isPalindrome = (n) =>{
let reverse= n.toString().split("").reverse().join("")
if(n  == reverse  ){
console.log("they are Palindrome ")
}
else{
    console.log("The charcter is non Palindrome ")
}
}
isPalindrome(value)