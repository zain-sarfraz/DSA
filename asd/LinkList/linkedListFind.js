class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

const linkedListFind = (head, target) => {
    if (head == null) return false;
    if (head.val == target) return true;
    return linkedListFind(head.next, target);
};

const a = new Node("1");
const b = new Node("2");
const c = new Node("3");
const d = new Node("4");

a.next = b;
b.next = c;
c.next = d;

console.log(linkedListFind(a, "a"));
// console.log(linkedListFind(a, "5"));
// console.log(linkedListFind(a, "1"));
