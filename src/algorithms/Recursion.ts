export function factorial(n: number): number {
    if (n < 0) throw new Error("لا يوجد factorial لأرقام سالبة");
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

export function fibonacci(n: number): number {
    if (n < 0) throw new Error("n لازم تكون >= 0");
    if (n === 0) return 0;
    if (n === 1) return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

export function fibonacciMemo(n: number, memo: Map<number, number> = new Map()): number {
    if (n <= 1) return n;
    if (memo.has(n)) return memo.get(n)!;
    const result = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
    memo.set(n, result);
    return result;
}

export function power(base: number, exp: number): number {
    if (exp === 0) return 1;
    if (exp < 0) return 1 / power(base, -exp);
    return base * power(base, exp - 1);
}

export function sumArray(arr: number[], index: number = 0): number {
    if (index === arr.length) return 0;
    return arr[index]! + sumArray(arr, index + 1);
}

export function reverseString(str: string): string {
    if (str.length <= 1) return str;
    return reverseString(str.slice(1)) + str[0];
}

export function binarySearchRecursive(
    arr: number[],
    target: number,
    left: number = 0,
    right: number = arr.length - 1
): number {
    if (left > right) return -1;

    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) return mid;
    if (arr[mid]! < target) return binarySearchRecursive(arr, target, mid + 1, right);
    return binarySearchRecursive(arr, target, left, mid - 1);
}
