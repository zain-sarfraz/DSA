#include <iostream>
using namespace std;

// Node structure
class Node {
public:
    int data;
    Node* next;

    Node(int value) {
        data = value;
        next = nullptr;
    }
};

// Linked List class
class LinkedList {
public:
    Node* head;

    LinkedList() {
        head = nullptr;
    }

    // Insert at the end
    void insert(int value) {
        Node* newNode = new Node(value);
        if (head == nullptr) {
            head = newNode;
            return;
        }
        Node* temp = head;
        while (temp->next != nullptr) {
            temp = temp->next;
        }
        temp->next = newNode;
    }

    // Insert at a specific position (0-based index)
    void insert(int value, int pos) {
        if (pos < 0) {
            cout << "Invalid position" << endl;
            return;
        }

        Node* newNode = new Node(value);

        if (pos == 0) {
            newNode->next = head;
            head = newNode;
            return;
        }

        Node* temp = head;
        for (int i = 0; i < pos - 1; i++) {
            if (temp == nullptr) {
                cout << "Position out of bounds" << endl;
                delete newNode;
                return;
            }
            temp = temp->next;
        }

        newNode->next = temp->next;
        temp->next = newNode;
    }

    // Remove first element
    void pop_front() {
        if (head == nullptr) {
            cout << "LL is empty" << endl;
            return;
        }
        Node* temp = head;
        head = head->next;
        delete temp;
    }

    // Remove last element
    void pop_back() {
        if (head == nullptr) {
            cout << "LL is empty" << endl;
            return;
        }
        if (head->next == nullptr) {
            delete head;
            head = nullptr;
            return;
        }
        Node* temp = head;
        while (temp->next->next != nullptr) {
            temp = temp->next;
        }
        delete temp->next;
        temp->next = nullptr;
    }

    // Search for a value, return index or -1 if not found
    int search(int key) {
        Node* temp = head;
        int idx = 0;
        while (temp != nullptr) {
            if (temp->data == key) {
                return idx;
            }
            temp = temp->next;
            idx++;
        }
        return -1;
    }

    // Display the linked list
    void display() {
        Node* temp = head;
        while (temp != nullptr) {
            cout << temp->data << " -> ";
            temp = temp->next;
        }
        cout << "NULL" << endl;
    }
};

int main() {
    LinkedList list;

    // Insert elements at the end
    list.insert(10);
    list.insert(20);
    list.insert(30);
    list.insert(40);
    list.insert(50);
    list.insert(60);

    cout << "Original List: ";
    list.display();

    // Insert a node at position 2
    list.insert(25, 2);
    cout << "After inserting 25 at position 2: ";
    list.display();

    // Search for a value
    int pos = list.search(60);
    if (pos != -1)
        cout << "Number 60 found at index: " << pos << endl;
    else
        cout << "Number 60 not found" << endl;

    // Remove last element
    list.pop_back();
    cout << "After pop_back: ";
    list.display();

    // Remove first element
    list.pop_front();
    cout << "After pop_front: ";
    list.display();

    return 0;
}
