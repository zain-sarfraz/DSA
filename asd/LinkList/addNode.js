class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

const addNode = (head, val) => {
    const newNode = new Node(val);
    newNode.next = head;
    return newNode;
};
const addLastListNode = (head, val) => {
    const newNode = new Node(val);
    if (head == null) {
        return newNode;
    }
    let ptr = head;
    while (ptr.next !== null) {
        ptr = ptr.next;
    }
    ptr.next = newNode;
    return head;

};
const a = new Node(1);
const b = new Node(2);
const c = new Node(3);
const d = new Node(4);

a.next = b;
b.next = c;
c.next = d;

let head = a;
head = addNode(head, 55);
head = addLastListNode(head, 0);
let ptr = head;
while (ptr !== null) {
    console.log(ptr.val);
    ptr = ptr.next;
}
