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

    printList() {
        const listArray = [];
        let currentNode = this.head;
        while (currentNode !== null) {
            listArray.push(currentNode.value);
            currentNode = currentNode.next;
        }
        return listArray;
        // console.log(listArray);
    }

    insert(index, value) {
        // Check params
        if (index === 0) {
            return this.prepend(value);
        }
        else if (index >= this.length) {
            return this.append(value);
            // We just have to call the append method, but we returned it as well so that the code will be terminated here itself and further Node creation and insertion code should not run.
        }
        const newNode = { value: value, next: null, prev: null };
        let beforeNode = this.traverseNode(index - 1);
        // Here we made a separate function to traverse to the Node after which the newNode need to be Inserted. We made a separate function for traversal as this same function can be used for deletion as well, and can also be used at other places as well.
        // This function will give us the Node after which the newNode should be inserted OR the node after which the immediate next node should be deleted
        let afterNode = beforeNode.next;
        beforeNode.next = newNode;
        newNode.prev = beforeNode;
        newNode.next = afterNode;
        afterNode.prev = newNode;
        this.length++;
        return this.printList();
    }
    traverseToIndex(ind) {
        let counter = 0;
        let currentNode = this.head;
        while (counter !== ind) {
            currentNode = currentNode.next;
            counter++;
        }
        return currentNode;
    }
}

const myDoublyLinkedList = new DoublyLinkedList(10);
myDoublyLinkedList.append(5);
myDoublyLinkedList.append(16);
myDoublyLinkedList.prepend(1);
myDoublyLinkedList.printList();
myDoublyLinkedList.insert(1, 99);