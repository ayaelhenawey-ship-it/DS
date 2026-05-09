class DNode<T> {
    public value: T;
    public next: DNode<T> | null = null;
    public prev: DNode<T> | null = null;

    constructor(value: T) {
        this.value = value;
    }
}

export class DoublyLinkedList<T> {
    private head: DNode<T> | null = null;
    private tail: DNode<T> | null = null;
    private size: number = 0;

    append(value: T): void {
        const node = new DNode(value);
        if (!this.tail) {
            this.head = node;
            this.tail = node;
        } else {
            node.prev = this.tail;
            this.tail.next = node;
            this.tail = node;
        }
        this.size++;
    }

    prepend(value: T): void {
        const node = new DNode(value);
        if (!this.head) {
            this.head = node;
            this.tail = node;
        } else {
            node.next = this.head;
            this.head.prev = node;
            this.head = node;
        }
        this.size++;
    }

    delete(value: T): void {
        if (!this.head) return;

        let current: DNode<T> | null = this.head;
        while (current) {
            if (current.value === value) {

                if (current.prev) current.prev.next = current.next;
                else this.head = current.next;

                if (current.next) current.next.prev = current.prev;
                else this.tail = current.prev;

                this.size--;
                return;
            }
            current = current.next;
        }
    }

    removeLast(): void {
        if (!this.tail) return;
        if (this.tail.prev) {
            this.tail.prev.next = null;
            this.tail = this.tail.prev;
        } else {
            this.head = null;
            this.tail = null;
        }
        this.size--;
    }

    reverse(): void {
        let current = this.head;
        this.head = this.tail;
        this.tail = current;

        while (current) {
            const next = current.next;
            current.next = current.prev;
            current.prev = next;
            current = next;
        }
    }

    getSize(): number {
        return this.size;
    }

    printForward(): void {
        let current = this.head;
        let res = "Forward: ";
        while (current) {
            res += `${current.value} <-> `;
            current = current.next;
        }
        console.log(res + "null");
    }

    printBackward(): void {
        let current = this.tail;
        let res = "Backward: ";
        while (current) {
            res += `${current.value} <-> `;
            current = current.prev;
        }
        console.log(res + "null");
    }
}
