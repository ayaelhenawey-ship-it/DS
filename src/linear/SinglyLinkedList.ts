class SLLNode<T> {
    public value: T;
    public next: SLLNode<T> | null = null;

    constructor(value: T) {
        this.value = value;
    }
}

export class SinglyLinkedList<T> {
    private head: SLLNode<T> | null = null;
    private tail: SLLNode<T> | null = null;
    private size: number = 0;

    append(value: T): void {
        const node = new SLLNode(value);
        if (!this.head) {
            this.head = node;
            this.tail = node;
        } else {
            this.tail!.next = node;
            this.tail = node;
        }
        this.size++;
    }

    prepend(value: T): void {
        const node = new SLLNode(value);
        if (!this.head) {
            this.head = node;
            this.tail = node;
        } else {
            node.next = this.head;
            this.head = node;
        }
        this.size++;
    }

    delete(value: T): void {
        if (!this.head) return;

        if (this.head.value === value) {
            this.head = this.head.next;
            if (!this.head) this.tail = null;
            this.size--;
            return;
        }

        let current = this.head;
        while (current.next) {
            if (current.next.value === value) {
                if (current.next === this.tail) this.tail = current;
                current.next = current.next.next;
                this.size--;
                return;
            }
            current = current.next;
        }
    }

    search(value: T): boolean {
        let current = this.head;
        while (current) {
            if (current.value === value) return true;
            current = current.next;
        }
        return false;
    }

    reverse(): void {
        let prev: SLLNode<T> | null = null;
        let current = this.head;
        this.tail = this.head;

        while (current) {
            const next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        this.head = prev;
    }

    removeLast(): void {
        if (!this.head) return;

        if (!this.head.next) {
            this.head = null;
            this.tail = null;
            this.size--;
            return;
        }

        let current = this.head;
        while (current.next?.next) {
            current = current.next;
        }
        current.next = null;
        this.tail = current;
        this.size--;
    }

    getSize(): number {
        return this.size;
    }

    toArray(): T[] {
        const result: T[] = [];
        let current = this.head;
        while (current) {
            result.push(current.value);
            current = current.next;
        }
        return result;
    }

    print(): void {
        console.log(this.toArray().join(" -> ") + " -> null");
        console.log(`Size: ${this.size}`);
    }
}
