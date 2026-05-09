export class MinHeap {
    private heap: number[] = [];

    insert(value: number): void {
        this.heap.push(value);
        this.bubbleUp(this.heap.length - 1);
    }

    extractMin(): number | undefined {
        if (this.heap.length === 0) return undefined;
        if (this.heap.length === 1) return this.heap.pop();

        const min = this.heap[0]!;
        this.heap[0] = this.heap.pop()!;
        this.sinkDown(0);
        return min;
    }

    peekMin(): number | undefined {
        return this.heap[0];
    }

    size(): number { return this.heap.length; }

    isEmpty(): boolean { return this.heap.length === 0; }

    private bubbleUp(index: number): void {
        while (index > 0) {
            const parentIdx = Math.floor((index - 1) / 2);
            if (this.heap[parentIdx]! <= this.heap[index]!) break;
            [this.heap[parentIdx], this.heap[index]] = [this.heap[index]!, this.heap[parentIdx]!];
            index = parentIdx;
        }
    }

    private sinkDown(index: number): void {
        const length = this.heap.length;
        while (true) {
            const left = 2 * index + 1;
            const right = 2 * index + 2;
            let smallest = index;

            if (left < length && this.heap[left]! < this.heap[smallest]!) smallest = left;
            if (right < length && this.heap[right]! < this.heap[smallest]!) smallest = right;
            if (smallest === index) break;

            [this.heap[index], this.heap[smallest]] = [this.heap[smallest]!, this.heap[index]!];
            index = smallest;
        }
    }

    print(): void {
        console.log("MinHeap:", this.heap.join(", "));
        console.log("Min (root):", this.peekMin());
    }
}

export class MaxHeap {
    private heap: number[] = [];

    insert(value: number): void {
        this.heap.push(value);
        this.bubbleUp(this.heap.length - 1);
    }

    extractMax(): number | undefined {
        if (this.heap.length === 0) return undefined;
        if (this.heap.length === 1) return this.heap.pop();

        const max = this.heap[0]!;
        this.heap[0] = this.heap.pop()!;
        this.sinkDown(0);
        return max;
    }

    peekMax(): number | undefined {
        return this.heap[0];
    }

    size(): number { return this.heap.length; }

    isEmpty(): boolean { return this.heap.length === 0; }

    private bubbleUp(index: number): void {
        while (index > 0) {
            const parentIdx = Math.floor((index - 1) / 2);
            if (this.heap[parentIdx]! >= this.heap[index]!) break;
            [this.heap[parentIdx], this.heap[index]] = [this.heap[index]!, this.heap[parentIdx]!];
            index = parentIdx;
        }
    }

    private sinkDown(index: number): void {
        const length = this.heap.length;
        while (true) {
            const left = 2 * index + 1;
            const right = 2 * index + 2;
            let largest = index;

            if (left < length && this.heap[left]! > this.heap[largest]!) largest = left;
            if (right < length && this.heap[right]! > this.heap[largest]!) largest = right;
            if (largest === index) break;

            [this.heap[index], this.heap[largest]] = [this.heap[largest]!, this.heap[index]!];
            index = largest;
        }
    }

    print(): void {
        console.log("MaxHeap:", this.heap.join(", "));
        console.log("Max (root):", this.peekMax());
    }
}
