const uncompress = (s) =>{
let res = [] // res = []
let i = 0; // index = 0
while(i<s.length){  // 0<4   true
    let char = s[i];// char = n
    i++ //               i =1


    let numStr = "";  // numstr = empty
    while(i< s.length && s[i]>="0" && s[i]<="9"){ // 1<4 && 0>=0 && 0<=9   true 
numStr+=s[i]  // numstr = 1    
i++; // i = 2
    }
    let count = numStr?Number(numStr):1; 
    res.push(char.repeat(count)) 
}
return res.join("")
}
console.log(uncompress("n2m3i9z3x0"))