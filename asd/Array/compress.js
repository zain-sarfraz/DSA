const compress = (s) => {
  let i = 0, j = 0;
  let res = [];

  while (i < s.length) {
    while (j < s.length && s[j] === s[i]) {
      j++;// j= 1;
    }

    let count = j - i;// count = 1-0 = 1

    if (count === 1) { //true
      res.push(s[i]);//res = 1
    } else {
      res.push(s[i],count  );// count,1
    }

    i = j; // 1=1
  }

  return res.join("");//1,1
};
console.log(compress("wonwwderful"))