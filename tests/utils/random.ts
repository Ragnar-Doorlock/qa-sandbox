/** Returns one random item from the array. */
export function randomItem<T>(items: readonly T[]): T {
    return items[Math.floor(Math.random() * items.length)];
}

/**
 * Returns `count` unique random items from the array.
 * If `count` is omitted, returns a random number of items (from 1 to all).
 */
export function randomItems<T>(items: readonly T[], count?: number): T[] {
    const n = count ?? Math.floor(Math.random() * items.length) + 1;
    return [...items].sort(() => Math.random() - 0.5).slice(0, n);
}
