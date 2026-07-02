// ============================================================
// LINKED LISTS
//
// The big idea: a linked list is just a chain of objects (called
// "nodes"). Each node holds a value and a pointer (called `next`)
// to the node after it. The last node points to `null`, which is
// how we know the list has ended.
//
//   head                          tail
//    v                             v
//  { value: 12, next: --------> { value: 13, next: null }
//
// There's no "list" object that holds everything together - you
// just need a reference to the FIRST node (the "head"). From there
// you can reach every other node by following `.next`.
// ============================================================

{
  // The simplest possible linked list: two plain objects, linked
  // by hand. `tail` is built first so we have something for
  // `head.next` to point to.
  const tail = { value: 13, next: null };
  const head = { value: 12, next: tail };

  console.log(head);
  // { value: 12, next: { value: 13, next: null } }
}

// ------------------------------------------------------------
// Writing `{ value: ..., next: ... }` by hand every time is
// repetitive and error-prone. Instead, we can define a `Node`
// class as a reusable "recipe" for making nodes.
// ------------------------------------------------------------

// `class` defines a blueprint for a kind of object - here, a
// blueprint for nodes. Every node made from this blueprint will
// have the same two properties: `value` and `next`.
class Node {
  // `constructor` is a special method that runs automatically
  // every time we make a new Node (see `new Node(...)` below).
  // Whatever we pass in becomes the parameters here.
  constructor(value, next = null) {
    // `this` refers to the specific node currently being created.
    // These two lines are what actually set its `value` and
    // `next` properties.
    this.value = value;
    this.next = next;
  }
}

{
  // We use the `new` keyword to **instantiate** the class -
  // i.e. to use it as a template to make a new object.
  //
  // Notice we still have to build the list tail-first, since each
  // node needs to know what its `next` node already is.
  const tail = new Node(13); //          { value: 13, next: null }
  const middle = new Node(12, tail); //  { value: 12, next: tail }
  const head = new Node(11, middle); //  { value: 11, next: middle }

  // head -> middle -> tail -> null
  console.log(head);
}

{
  // Once nodes exist, they're just regular JavaScript objects.
  // There's no special "linked list API" - you read and write
  // `.value` and `.next` directly.

  const list = new Node(1);

  // Add a node to the end of the list by pointing the last
  // node's `next` at a brand new node.
  list.next = new Node(3);
  list.next.next = new Node(8);
  console.log(list); // 1 -> 3 -> 8 -> null

  // Modify a node in the list by reassigning its `.value`.
  list.next.next.value = 5;
  console.log(list); // 1 -> 3 -> 5 -> null

  // Delete a node (or a whole rest-of-the-list!) by pointing
  // `.next` at `null` instead. Anything that was after this
  // point is no longer reachable, so it just disappears.
  list.next.next = null;
  console.log(list); // 1 -> 3 -> null
}

// ============================================================
// TRAVERSING A LIST
//
// Arrays let you jump straight to any index (`arr[4]`), but
// linked lists don't work that way - the only way to get to the
// 5th node is to walk through the first four `.next` pointers one
// at a time.
//
// Because we don't know in advance how many nodes are in the
// list, we can't use a `for` loop with a fixed count. Instead we
// use a `while` loop that keeps going *until we fall off the end*
// (i.e. until our pointer becomes `null`).
// ============================================================

// Return the sum of every value in a linked list of numbers.
function sum(head) {
  // Running total we'll add each node's value into.
  let total = 0;

  // `current` is a pointer that starts at the head and walks
  // down the list. We never modify the original `head` variable,
  // so we always still have a reference to the start of the list.
  let current = head;

  // Keep looping as long as `current` is a real node (truthy).
  // When we walk off the end of the list, `current` becomes
  // `null`, which is falsy, and the loop stops.
  while (current) {
    // 1. Do something with the current node...
    total += current.value;

    // 2. ...then move the pointer forward to the next node.
    current = current.next;
  }

  return total;
}

// PRACTICE: write a function that returns how many nodes are in
// the list (rather than summing their values).
//
// Hint: follow the exact same shape as `sum` above:
//   1. Set up a counter, starting at 0.
//   2. Set a pointer to the head of the list.
//   3. `while` the pointer isn't null:
//        - increment the counter
//        - move the pointer to `.next`
//   4. Return the counter.
function length(list) {
  // Practice!
}
