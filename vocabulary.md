# Linear Data Structures

**Abstract Data Type (ADT)** describes the abstract _model_ of data i.e. its shape and behavior.

A **data structure** is an _implementation_ of an abstract data type.

Colloquially, we just say "data structures" when referring to either of these ideas.

## Linear Abstract Data Type

### Array

- Linear data structure with _fixed_ size
- These don't exist in JavaScript

### List

- Linear data structure with _flexible_ size
- these are called Arrays in JavaScript

If we implement a list with arrays that we copy every time we need more space:

- O(1) to grab something from the middle of array (directly access memory)
- O(n) occasionally to add something to the list b/c we might have to copy the array over
  to make more space

If we implement a list as a linked list:

- O(1) to add something to the head/tail of the list (1 operation to write memory address)
- O(n) to grab something from the middle of the list
  - we need to follow all the pointers from the head of the list

### Linked List

- _list_ where each element points to another (via a stored memory address)
- the element is called a **node**
- each **node** contains a **value** and a **pointer**
- **head** = the first node in the list
- **tail** = the last node in the list
  - the node w/ a null pointer is the tail

### Stack

- _list_ where we can only add/remove from the **top**
- `push` - add to the top of the stack
- `pop` - remove from the top of the stack
- LIFO = Last In First Out

### Queue

- _list_ but we can only add to back and remove from the front
- `shift` - remove from the front of the queue **dequeue**
- `push` - add to the back of the queue **enqueue**
- FIFO = First In First Out

### Hash Table

- _associative_ data structure with key:value pairs (JS object)
  We _hash_ the key to find the "slot" or index of where its value is stored in the underlying array.

- Hashing a key is really fast O(1)
- Using the hashed key as a memory address is really fast O(1)
- Hash tables are really fast at storing & retrieving key-value pairs

If the underlying array isn't big enough, you might run into **collisions**
where two different keys hash into the same index.
