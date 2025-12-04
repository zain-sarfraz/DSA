class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
        this.prev = null;
    }
}
class DoublyLinkList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }
    push_front(val) {
        const newNode = new Node(val);
        if (this.head === null) {
            (this.head = this.tail = newNode);
        } else {
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        }
        this.size++;
    }
    push_back(val) {
        const newNode = new Node(val);
        if (this.head === null) {
            this.head = this.tail = newNode;
        } else {
            newNode.prev = this.tail;
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.size++;
    }
    pop_front() {

        if (this.head === null) {
            return "LinkList is Empty";
        }
        const removed = this.head;

        if (this.head === this.tail) {
            this.head = null;
            this.tail = null;
        } else {
            this.head = this.head.next;
            this.head.prev = null;

        }
        this.size--;
        return removed.val;
    }
    pop_back() {
        if (this.head === null) {
            return "Linklist is empty";
        }
        const removed = this.tail;
        if (this.head === this.tail) {
            this.head = null;
            this.tail = null;
        } else {
            this.tail = this.tail.prev;
            this.tail.next = null;
        }
        this.size--;
        return removed.val;
    }

    printList() {
        let temp = this.head;
        let line = "";

        while (temp !== null) {
            line += temp.val + " ";
            temp = temp.next;
        }

        console.log(line.trim());
    }

}
const dll = new DoublyLinkList();

dll.push_front(10);
dll.push_front(20);
dll.push_front(30);
dll.push_front(50);
dll.push_front(60); //                     60 50 30 20 10
dll.push_back(40);//                     60 50 30 20 10 40
dll.pop_front();//                      50 30 20 10 40
dll.pop_back();// 50 30 20 10
dll.printList();
// console.log(dll.head);
// console.log(dll.tail);
// console.log("size", dll.size);


