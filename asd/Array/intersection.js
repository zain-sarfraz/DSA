const  intersection = (a,b) => {
let set  = new Set(a)
let res = []
for( const el of b){
    if(set.has(el)){
        res.push(el)
    }
}
return res;
}
console.log(
    intersection([4, 2, 1, 6], [3, 6, 9, 2, 10])

)