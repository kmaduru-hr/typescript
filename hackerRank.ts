TypeScript Intermediate Coding Problems (with Solutions)
1. Unique Character Frequency
Problem

Given a string, return an object where keys are characters and values are their frequencies, sorted by frequency descending.
Example

Input: "banana"  
Output: { a: 3, n: 2, b: 1 }
Solution (TypeScript)
ts

function charFrequency(s: string): Record<string, number> {
    const map: Record<string, number> = {};

    for (const ch of s) {
        map[ch] = (map[ch] || 0) + 1;
    }

    return Object.fromEntries(
        Object.entries(map).sort((a, b) => b[1] - a[1])
    );
}

2. Merge Intervals
Problem

Given an array of intervals [[start, end], ...], merge all overlapping intervals.
Example

Input: [[1,3],[2,6],[8,10],[15,18]]  
Output: [[1,6],[8,10],[15,18]]
Solution
ts

function mergeIntervals(intervals: number[][]): number[][] {
    intervals.sort((a, b) => a[0] - b[0]);

    const res: number[][] = [];

    for (const interval of intervals) {
        if (!res.length || res[res.length - 1][1] < interval[0]) {
            res.push(interval);
        } else {
            res[res.length - 1][1] = Math.max(res[res.length - 1][1], interval[1]);
        }
    }

    return res;
}

3. Promise Pool
Problem

Implement a function that runs asynchronous tasks with a maximum concurrency limit.
Example

If limit = 2, only 2 tasks run at a time.
Solution
ts

async function promisePool(tasks: (() => Promise<any>)[], limit: number) {
    const executing: Promise<any>[] = [];

    for (const task of tasks) {
        const p = task();
        executing.push(p);

        if (executing.length >= limit) {
            await Promise.race(executing);
            executing.splice(executing.findIndex(e => e === p), 1);
        }
    }

    return Promise.all(executing);
}

4. Deep Clone Object
Problem

Implement a deep clone function without using structuredClone or JSON tricks.
Solution
ts

function deepClone<T>(obj: T): T {
    if (obj === null || typeof obj !== "object") return obj;

    if (Array.isArray(obj)) {
        return obj.map(item => deepClone(item)) as T;
    }

    const result: any = {};
    for (const key in obj) {
        result[key] = deepClone((obj as any)[key]);
    }
    return result;
}

5. LRU Cache
Problem

Implement an LRU cache with get() and put() in O(1) time.
Solution
ts

class LRUCache {
    private map = new Map<number, number>();

    constructor(private capacity: number) {}

    get(key: number): number {
        if (!this.map.has(key)) return -1;
        const value = this.map.get(key)!;
        this.map.delete(key);
        this.map.set(key, value);
        return value;
    }

    put(key: number, value: number): void {
        if (this.map.has(key)) {
            this.map.delete(key);
        } else if (this.map.size >= this.capacity) {
            const firstKey = this.map.keys().next().value;
            this.map.delete(firstKey);
        }
        this.map.set(key, value);
    }
}

6. Type Narrowing Utility
Problem

Write a function that narrows a union type using custom predicates.
Example

Input: (value: string | number)  
Output: "string" or "number"
Solution
ts

function typeOf(value: string | number): "string" | "number" {
    return typeof value === "string" ? "string" : "number";
}

7. Async Retry
Problem

Retry an async function up to n times with delay.
Solution
ts

async function retry<T>(fn: () => Promise<T>, retries: number, delay: number): Promise<T> {
    try {
        return await fn();
    } catch (err) {
        if (retries === 0) throw err;
        await new Promise(res => setTimeout(res, delay));
        return retry(fn, retries - 1, delay);
    }
}

