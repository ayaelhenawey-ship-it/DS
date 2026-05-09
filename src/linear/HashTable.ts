type Entry<K, V> = { key: K; value: V };

export class HashTable<K extends string | number, V> {
    private buckets: Array<Array<Entry<K, V>>>;
    private capacity: number;
    private size: number = 0;

    constructor(capacity: number = 53) {

        this.capacity = capacity;
        this.buckets = Array.from({ length: capacity }, () => []);
    }

    private hash(key: K): number {
        const str = String(key);
        let hash = 0;
        const PRIME = 31;

        for (let i = 0; i < str.length; i++) {
            hash = (hash * PRIME + str.charCodeAt(i)) % this.capacity;
        }
        return hash;
    }

    set(key: K, value: V): void {
        const index = this.hash(key);
        const bucket = this.buckets[index]!;

        const existing = bucket.find(entry => entry.key === key);
        if (existing) {
            existing.value = value;
            return;
        }

        bucket.push({ key, value });
        this.size++;
    }

    get(key: K): V | undefined {
        const index = this.hash(key);
        const bucket = this.buckets[index]!;
        const entry = bucket.find(e => e.key === key);
        return entry?.value;
    }

    delete(key: K): boolean {
        const index = this.hash(key);
        const bucket = this.buckets[index]!;
        const entryIndex = bucket.findIndex(e => e.key === key);

        if (entryIndex === -1) return false;

        bucket.splice(entryIndex, 1);
        this.size--;
        return true;
    }

    has(key: K): boolean {
        return this.get(key) !== undefined;
    }

    keys(): K[] {
        return this.buckets.flatMap(bucket => bucket.map(e => e.key));
    }

    values(): V[] {
        return this.buckets.flatMap(bucket => bucket.map(e => e.value));
    }

    getSize(): number { return this.size; }

    print(): void {
        console.log(`HashTable (size: ${this.size}, capacity: ${this.capacity})`);
        this.buckets.forEach((bucket, i) => {
            if (bucket.length > 0) {
                const entries = bucket.map(e => `${String(e.key)}: ${e.value}`).join(", ");
                console.log(`  [${i}] → { ${entries} }`);
            }
        });
    }
}
