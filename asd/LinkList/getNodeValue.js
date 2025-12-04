class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

const getNodeValue = (head, index) => {
    if (head == null) return null;      // Index out of bounds
    if (index === 0) return head.val;   // Found the node
    return getNodeValue(head.next, index - 1);
};

// Create linked list: 1 -> 2 -> 3 -> 4
const a = new Node("1");
const b = new Node("2");
const c = new Node("3");
const d = new Node("4");

a.next = b;
b.next = c;
c.next = d;

console.log(getNodeValue(b, 2)); // "4"
console.log(getNodeValue(a, 5)); // null
console.log(getNodeValue(a, 1)); // "2"
