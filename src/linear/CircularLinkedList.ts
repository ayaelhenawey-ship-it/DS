class CLLNode<T> {
    public value: T;
    public next: CLLNode<T> | null = null;

    constructor(value: T) {
        this.value = value;
    }
}

export class CircularLinkedList<T> {
    private head: CLLNode<T> | null = null;
    private tail: CLLNode<T> | null = null;
    private size: number = 0;

    append(value: T): void {
        const node = new CLLNode(value);
        if (!this.head) {
            this.head = node;
            this.tail = node;
            node.next = this.head;
        } else {
            this.tail!.next = node;
            this.tail = node;
            this.tail.next = this.head;
        }
        this.size++;
    }

    prepend(value: T): void {
        const node = new CLLNode(value);
        if (!this.head) {
            this.head = node;
            this.tail = node;
            node.next = this.head;
        } else {
            node.next = this.head;
            this.head = node;
            this.tail!.next = this.head;
        }
        this.size++;
    }

    delete(value: T): void {
        if (!this.head) return;

        if (this.head.value === value && this.size === 1) {
            this.head = null;
            this.tail = null;
            this.size--;
            return;
        }

        if (this.head.value === value) {
            this.head = this.head.next;
            this.tail!.next = this.head;
            this.size--;
            return;
        }

        let current = this.head;
        for (let i = 0; i < this.size - 1; i++) {
            if (current.next?.value === value) {
                if (current.next === this.tail) {
                    this.tail = current;
                }
                current.next = current.next.next;
                this.size--;
                return;
            }
            current = current.next!;
        }
    }

    search(value: T): boolean {
        if (!this.head) return false;
        let current = this.head;
        for (let i = 0; i < this.size; i++) {
            if (current.value === value) return true;
            current = current.next!;
        }
        return false;
    }

    getSize(): number { return this.size; }

    print(): void {
        if (!this.head) { console.log("Empty list"); return; }
        const values: T[] = [];
        let current = this.head;
        for (let i = 0; i < this.size; i++) {
            values.push(current.value);
            current = current.next!;
        }
        console.log(values.join(" → ") + ` → (back to ${this.head.value})`);
        console.log(`Size: ${this.size}`);
    }
}
