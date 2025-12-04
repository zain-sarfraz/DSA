class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}
const DeleteNode = (head) => {
    if (head === null) {
        return "LinkList is Empty";
    }
    let ptr = head;
    if (head === null) return null;
    return head.next;
};
const DeleteEndNode = (head) => {
    if (head === null) return null;
    if (head.next === null) return null;

    let ptr = head;

    while (ptr.next.next !== null) {
        ptr = ptr.next;
    }

    ptr.next = null;
    return head;
};

const a = new Node(2);
const b = new Node(1);
const c = new Node(3);
a.next = b;
b.next = c;

let head = a;

// head = DeleteNode(head);
head = DeleteEndNode(head);
let ptr = head;
while (ptr !== null) {
    console.log(ptr.val);
    ptr = ptr.next;
}
