export function linearSearch<T>(arr: T[], target: T): number {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            console.log(`Found "${target}" at index ${i}`);
            return i;
        }
    }
    console.log(`"${target}" not found`);
    return -1;
}

export function binarySearch(arr: number[], target: number): number {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            console.log(`Found ${target} at index ${mid}`);
            return mid;
        }

        if (arr[mid]! < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    console.log(`${target} not found`);
    return -1;
}
