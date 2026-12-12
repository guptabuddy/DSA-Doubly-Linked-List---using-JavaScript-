class DoublyLinkedList {
    constructor(value) {
        if (value === undefined) {
            this.head = null;
            this.tail = null;
            this.length = 0;
        }
        // This above if statement is for an Empty Linked List creation. Earlier an empty LinkedList was being created with value = undefined, and head and tail pointing to this Node. We resolved this bug below.
        // This above if statement will allow us to create an empty list when no value is added while Instantiating the Doubly Linked List (Ex. const myDbyLinkedList = new DoublyLinkedList() ), here in example no value is added.
        // This Empty Doubly Linked List creation is helpful when in the starting itself we used append or prepend method. Like in the Comments of append or prepend we wrote that after removal of all nodes append or prepend could become an issue (but we covered this issue in append and prepend method inside "if(!this.head)" statement)
        else {
            this.head = { value: value, next: null, prev: null };
            this.tail = this.head;
            this.length = 1;
        }
    }
    append(value) {
        const newNode = { value: value, next: null, prev: null };
        // 1. If the head and tail is not there (when there is no node in the Linked List).
        // 2. No Head & no tail happens when we created the Doubly Linked List and then removed that only existing node from the Linked List.
        // 3. Above we assumed the removal of the Only existing Node. For append method to work, we at least need the Doubly Linked List to be created, Because if the Doubly Linked List is not there then how can we call the append method (needs a variable like myDblyLinkedList on which we can call append OR prepend). This 2nd point shows the case when head does not exist but Linked List is there (after removal of all Nodes). 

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
        // 3. Above we assumed the removal of the Only existing Node. For prepend method to work, we at least need the Doubly Linked List to be created, Because if the Doubly Linked List is not there then how can we call the prepend method (needs a variable like myDblyLinkedList on which we can call append OR prepend). This 2nd point shows the case when head does not exist but Linked List is there (after removal of all Nodes).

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
        if (index <= 0) {
            return this.prepend(value);
        }
        else if (index >= this.length) {
            return this.append(value);
            // We just have to call the append method, but we returned it as well so that the code will be terminated here itself and further Node creation and insertion code should not run.
        }
        const newNode = { value: value, next: null, prev: null };
        let beforeNode = this.traverseToIndex(index - 1);
        // Here we made a separate function to traverse to the Node after which the newNode need to be Inserted. We made a separate function for traversal as this same function can be used for deletion as well, and can also be used at other places as well.
        // This function will give us the Node after which the newNode should be inserted OR the node after which the immediate next node should be deleted
        let afterNode = beforeNode.next;
        beforeNode.next = newNode;
        newNode.prev = beforeNode;
        newNode.next = afterNode;
        afterNode.prev = newNode;
        this.length++;
        return this;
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

    remove(index) {
        if (index < 0 || index >= this.length) {
            return null;
        }
        else if (index === 0) {
            let deletionNode = this.head;
            let afterNode = deletionNode.next;
            deletionNode.next = null;
            if (afterNode) {
                afterNode.prev = null;
                this.head = afterNode;
            }
            else {
                this.head = null;
                this.tail = null;
            }
            this.length--;
        }
        else if (index === this.length - 1) {
            let deletionNode = this.tail;
            let beforeNode = deletionNode.prev;
            beforeNode.next = null;
            this.tail = beforeNode;
            deletionNode.prev = null;
            this.length--;
        }
        else {
            let beforeNode = this.traverseToIndex(index - 1);
            let deletionNode = beforeNode.next;
            let afterNode = deletionNode.next;
            deletionNode.next = null;
            deletionNode.prev = null;
            beforeNode.next = afterNode;
            // This below line will not work if we have to delete the last node. As afterNode contains null, so afterNode.prev will be undefined. So we have to make a separate case for the last element deletion.
            afterNode.prev = beforeNode;
            this.length--;
        }
        return this;
    }
}

const myDoublyLinkedList = new DoublyLinkedList(10);
myDoublyLinkedList.append(5);
myDoublyLinkedList.append(16);
myDoublyLinkedList.prepend(1);
myDoublyLinkedList.printList();
myDoublyLinkedList.insert(1, 99);