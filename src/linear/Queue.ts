import { SinglyLinkedList } from "./SinglyLinkedList";

export class Queue<T> {
    private items: T[] = [];

    enqueue(value: T): void {
        this.items.push(value);
        console.log(`"${value}" enqueued → queue size: ${this.items.length}`);
    }

    dequeue(): T | undefined {
        if (this.isEmpty()) {
            console.log("Queue is empty — nothing to dequeue");
            return undefined;
        }
        const removed = this.items.shift();
        console.log(`"${removed}" dequeued`);
        return removed;
    }

    front(): T | undefined {
        return this.items[0];
    }

    rear(): T | undefined {
        return this.items[this.items.length - 1];
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    size(): number {
        return this.items.length;
    }

    print(): void {
        console.log("Queue (front → rear):", this.items.join(" → "));
    }
}

export class QueueLL<T> {
    private list = new SinglyLinkedList<T>();

    enqueue(value: T): void {
        this.list.append(value);
    }

    dequeue(): void {
        const first = this.list.toArray()[0];
        if (first !== undefined) this.list.delete(first);
    }

    front(): T | undefined {
        return this.list.toArray()[0];
    }

    isEmpty(): boolean {
        return this.list.getSize() === 0;
    }

    size(): number {
        return this.list.getSize();
    }

    print(): void {
        this.list.print();
    }
}
