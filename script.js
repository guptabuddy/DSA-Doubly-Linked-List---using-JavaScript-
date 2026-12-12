class DoublyLinkedList {
    constructor(value) {
        this.head = { value: value, next: null, prev: null };
        this.tail = this.head;
        this.length = 1;
    }
    append(value) {
        const newNode = { value: value, next: null, prev: null };
        // 1. If the head and tail is not there (when there is no node in the Linked List).
        // 2. No Head & no tail happens when we created the Doubly Linked List and then removed that only existing node from the Linked List.
        // 3. Above we assumed the removal of the Only existing Node. For append method to work, we at least need the Doubly Linked List to be created, Because if the Doubly Linked List is not there then how can we call the append method. This 2nd point shows the case when head does not exist but Linked List is there (after removal of all Nodes). 

        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        }
        else {
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
        }
        this.length++;
        return this;
    }
    prepend(value) {
        const newNode = { value: value, next: null, prev: null };
        // 1. If the head and tail is not there (when there is no node in the Linked List).
        // 2. No Head & no tail happens when we created the Doubly Linked List and then removed that only existing node from the Linked List.
        // 3. Above we assumed the removal of the Only existing Node. For prepend method to work, we at least need the Doubly Linked List to be created, Because if the Doubly Linked List is not there then how can we call the append method. This 2nd point shows the case when head does not exist but Linked List is there (after removal of all Nodes).

        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        }
        else {
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        }
        this.length++;
        return this;
    }
}