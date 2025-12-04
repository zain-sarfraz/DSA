class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }

}
const traverse = (head) => {
    if (head == null) {
        console.log("Linklist is empty");
        return;
    }
    let ptr = head;
    while (ptr !== null) {
        console.log(ptr.val);
        ptr = ptr.next;
    }
};
const a = new Node(1);
const b = new Node(2);
const c = new Node(3);
const d = new Node(4);
const e = new Node(5);

a.next = b;
b.next = c;
c.next = d;
d.next = e;

traverse(a);
