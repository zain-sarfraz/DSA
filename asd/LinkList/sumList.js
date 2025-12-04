class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

const sumList = (head) => {
    if (head == null) return 0;
    return sumList(head.next) + head.val;
};
const a = new Node(1);
const b = new Node(-2);
const c = new Node(-3);
const d = new Node(-4);
const e = new Node(5);
const f = new Node(-6);
const g = new Node(-7);
const h = new Node(8);
const i = new Node(9);
const j = new Node(-10);


a.next = b;
b.next = c;
c.next = d;
d.next = e;
e.next = f;
f.next = g;
g.next = h;
h.next = i;
i.next = j;
console.log(sumList(a)); 
