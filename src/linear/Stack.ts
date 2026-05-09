import { SinglyLinkedList } from "./SinglyLinkedList";

export class Stack<T> {
    private items: T[] = [];

    push(value: T): void {
        this.items.push(value);
        console.log(`"${value}" pushed → stack size: ${this.items.length}`);
    }

    pop(): T | undefined {
        if (this.isEmpty()) {
            console.log("Stack is empty — nothing to pop");
            return undefined;
        }
        const removed = this.items.pop();
        console.log(`"${removed}" popped`);
        return removed;
    }

    peek(): T | undefined {
        if (this.isEmpty()) return undefined;
        return this.items[this.items.length - 1];
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    size(): number {
        return this.items.length;
    }

    print(): void {
        console.log("Stack (top → bottom):", [...this.items].reverse().join(" | "));
    }
}

export class StackLL<T> {
    private list = new SinglyLinkedList<T>();

    push(value: T): void {
        this.list.prepend(value);
    }

    pop(): void {
        this.list.delete(this.list.toArray()[0]!);
    }

    peek(): T | undefined {
        return this.list.toArray()[0];
    }

    isEmpty(): boolean {
        return this.list.getSize() === 0;
    }

    print(): void {
        this.list.print();
    }
}
