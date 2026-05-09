class BSTNode {
    public value: number;
    public left: BSTNode | null = null;
    public right: BSTNode | null = null;

    constructor(value: number) {
        this.value = value;
    }
}

export class BST {
    private root: BSTNode | null = null;

    insert(value: number): void {
        const node = new BSTNode(value);
        if (!this.root) {
            this.root = node;
            return;
        }

        let current = this.root;
        while (true) {
            if (value < current.value) {
                if (!current.left) { current.left = node; return; }
                current = current.left;
            } else if (value > current.value) {
                if (!current.right) { current.right = node; return; }
                current = current.right;
            } else {
                return;
            }
        }
    }

    search(value: number): boolean {
        let current = this.root;
        while (current) {
            if (value === current.value) return true;
            current = value < current.value ? current.left : current.right;
        }
        return false;
    }

    delete(value: number): void {
        this.root = this.deleteNode(this.root, value);
    }

    private deleteNode(node: BSTNode | null, value: number): BSTNode | null {
        if (!node) return null;

        if (value < node.value) {
            node.left = this.deleteNode(node.left, value);
        } else if (value > node.value) {
            node.right = this.deleteNode(node.right, value);
        } else {

            if (!node.left) return node.right;
            if (!node.right) return node.left;

            let min = node.right;
            while (min.left) min = min.left;
            node.value = min.value;
            node.right = this.deleteNode(node.right, min.value);
        }
        return node;
    }

    findMin(): number | null {
        if (!this.root) return null;
        let current = this.root;
        while (current.left) current = current.left;
        return current.value;
    }

    findMax(): number | null {
        if (!this.root) return null;
        let current = this.root;
        while (current.right) current = current.right;
        return current.value;
    }

    inorder(): number[] {
        const result: number[] = [];
        const traverse = (node: BSTNode | null) => {
            if (!node) return;
            traverse(node.left);
            result.push(node.value);
            traverse(node.right);
        };
        traverse(this.root);
        return result;
    }

    preorder(): number[] {
        const result: number[] = [];
        const traverse = (node: BSTNode | null) => {
            if (!node) return;
            result.push(node.value);
            traverse(node.left);
            traverse(node.right);
        };
        traverse(this.root);
        return result;
    }

    postorder(): number[] {
        const result: number[] = [];
        const traverse = (node: BSTNode | null) => {
            if (!node) return;
            traverse(node.left);
            traverse(node.right);
            result.push(node.value);
        };
        traverse(this.root);
        return result;
    }

    print(): void {
        console.log("Inorder  (sorted):", this.inorder().join(" → "));
        console.log("Preorder         :", this.preorder().join(" → "));
        console.log("Postorder        :", this.postorder().join(" → "));
    }
}
