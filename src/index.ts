import { SinglyLinkedList } from "./linear/SinglyLinkedList";
import { DoublyLinkedList } from "./linear/DoublyLinkedList";
import { CircularLinkedList } from "./linear/CircularLinkedList";
import { Stack, StackLL } from "./linear/Stack";
import { Queue, QueueLL } from "./linear/Queue";
import { HashTable } from "./linear/HashTable";
import { BST } from "./trees/BST";
import { MinHeap, MaxHeap } from "./trees/Heap";
import { factorial, fibonacci, fibonacciMemo, power, sumArray, reverseString } from "./algorithms/Recursion";
import { linearSearch, binarySearch } from "./algorithms/Search";
import { bubbleSort, selectionSort, insertionSort, mergeSort, quickSort } from "./algorithms/Sorting";

console.log("\n===== Singly Linked List =====");
const sll = new SinglyLinkedList<string>();
sll.append("Cairo");
sll.append("Alex");
sll.append("Giza");
sll.prepend("Aswan");
sll.print();
console.log("search Alex:", sll.search("Alex"));
sll.delete("Cairo");
sll.reverse();
sll.print();

console.log("\n===== Doubly Linked List =====");
const dll = new DoublyLinkedList<number>();
dll.append(100);
dll.append(200);
dll.append(300);
dll.prepend(50);
dll.printForward();
dll.printBackward();
dll.delete(200);
dll.reverse();
dll.printForward();

console.log("\n===== Circular Linked List =====");
const cll = new CircularLinkedList<string>();
cll.append("Mon");
cll.append("Wed");
cll.append("Fri");
cll.prepend("Sun");
cll.print();
console.log("search Wed:", cll.search("Wed"));
cll.delete("Wed");
cll.print();

console.log("\n===== Stack (Array) =====");
const stack = new Stack<string>();
stack.push("red");
stack.push("green");
stack.push("blue");
stack.print();
console.log("peek:", stack.peek());
stack.pop();
stack.print();

console.log("\n===== Stack (Linked List) =====");
const stackLL = new StackLL<number>();
stackLL.push(7);
stackLL.push(14);
stackLL.push(21);
stackLL.print();

console.log("\n===== Queue (Array) =====");
const queue = new Queue<string>();
queue.enqueue("Ahmed");
queue.enqueue("Sara");
queue.enqueue("Ali");
queue.print();
console.log("front:", queue.front());
queue.dequeue();
queue.print();

console.log("\n===== Queue (Linked List) =====");
const queueLL = new QueueLL<number>();
queueLL.enqueue(1);
queueLL.enqueue(2);
queueLL.enqueue(3);
queueLL.print();
queueLL.dequeue();
queueLL.print();

console.log("\n===== Hash Table =====");
const ht = new HashTable<string, number>();
ht.set("apple", 5);
ht.set("banana", 12);
ht.set("mango", 3);
ht.set("banana", 20);
ht.print();
console.log("get apple:", ht.get("apple"));
console.log("has mango:", ht.has("mango"));
ht.delete("apple");
console.log("after delete apple, keys:", ht.keys());

console.log("\n===== Binary Search Tree =====");
const bst = new BST();
[50, 30, 70, 20, 40, 60, 80].forEach(v => bst.insert(v));
bst.print();
console.log("search 40:", bst.search(40));
console.log("Min:", bst.findMin(), "| Max:", bst.findMax());
bst.delete(30);
console.log("After delete 30 ->", bst.inorder().join(" -> "));

console.log("\n===== Min Heap =====");
const minH = new MinHeap();
[9, 3, 7, 1, 8, 2].forEach(v => minH.insert(v));
minH.print();
console.log("extractMin:", minH.extractMin());
minH.print();

console.log("\n===== Max Heap =====");
const maxH = new MaxHeap();
[9, 3, 7, 1, 8, 2].forEach(v => maxH.insert(v));
maxH.print();
console.log("extractMax:", maxH.extractMax());
maxH.print();

console.log("\n===== Recursion =====");
console.log("factorial(6):", factorial(6));
console.log("fibonacci(8):", fibonacci(8));
console.log("fibonacciMemo(40):", fibonacciMemo(40));
console.log("power(2, 10):", power(2, 10));
console.log("sumArray([1,2,3,4,5]):", sumArray([1, 2, 3, 4, 5]));
console.log("reverseString('hello'):", reverseString("hello"));

console.log("\n===== Search Algorithms =====");
const unsorted = [64, 25, 12, 22, 11];
const sorted   = [2, 5, 8, 12, 16, 23, 38, 45];
linearSearch(unsorted, 22);
linearSearch(unsorted, 99);
binarySearch(sorted, 23);
binarySearch(sorted, 10);

console.log("\n===== Sorting Algorithms =====");
const arr = [64, 25, 12, 22, 11];
console.log("Original:       ", arr);
console.log("Bubble Sort:    ", bubbleSort(arr));
console.log("Selection Sort: ", selectionSort(arr));
console.log("Insertion Sort: ", insertionSort(arr));
console.log("Merge Sort:     ", mergeSort(arr));
console.log("Quick Sort:     ", quickSort(arr));
