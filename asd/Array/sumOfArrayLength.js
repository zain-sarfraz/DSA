const sumOfArrayLength = (n) =>{
if(n.length == 0 ) return 0;
return n[0].length+ sumOfArrayLength(n.slice(1))

}
console.log(sumOfArrayLength(['asd','asdff','asdwqe']))