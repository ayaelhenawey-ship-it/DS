export function bubbleSort(arr: number[]): number[] {
    const a = [...arr];
    const n = a.length;

    for (let i = 0; i < n - 1; i++) {
        let swapped = false;

        for (let j = 0; j < n - i - 1; j++) {
            if (a[j]! > a[j + 1]!) {
                [a[j], a[j + 1]] = [a[j + 1]!, a[j]!];
                swapped = true;
            }
        }

        if (!swapped) break;
    }

    return a;
}

export function selectionSort(arr: number[]): number[] {
    const a = [...arr];
    const n = a.length;

    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;

        for (let j = i + 1; j < n; j++) {
            if (a[j]! < a[minIdx]!) {
                minIdx = j;
            }
        }

        if (minIdx !== i) {
            [a[i], a[minIdx]] = [a[minIdx]!, a[i]!];
        }
    }

    return a;
}

export function insertionSort(arr: number[]): number[] {
    const a = [...arr];
    const n = a.length;

    for (let i = 1; i < n; i++) {
        const current = a[i]!;
        let j = i - 1;

        while (j >= 0 && a[j]! > current) {
            a[j + 1] = a[j]!;
            j--;
        }

        a[j + 1] = current;
    }

    return a;
}

export function mergeSort(arr: number[]): number[] {
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    return merge(left, right);
}

function merge(left: number[], right: number[]): number[] {
    const result: number[] = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
        if (left[i]! <= right[j]!) {
            result.push(left[i]!);
            i++;
        } else {
            result.push(right[j]!);
            j++;
        }
    }

    while (i < left.length) result.push(left[i++]!);
    while (j < right.length) result.push(right[j++]!);

    return result;
}

export function quickSort(arr: number[], low: number = 0, high: number = arr.length - 1): number[] {
    const a = low === 0 && high === arr.length - 1 ? [...arr] : arr;

    if (low < high) {
        const pivotIdx = partition(a, low, high);
        quickSort(a, low, pivotIdx - 1);
        quickSort(a, pivotIdx + 1, high);
    }

    return a;
}

function partition(arr: number[], low: number, high: number): number {
    const pivot = arr[high]!;
    let i = low - 1;

    for (let j = low; j < high; j++) {
        if (arr[j]! <= pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j]!, arr[i]!];
        }
    }

    [arr[i + 1], arr[high]] = [arr[high]!, arr[i + 1]!];
    return i + 1;
}
