export type Rng = () => number;

export function shuffle<T>(arr: T[], rng: Rng = Math.random): T[] {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

export function sampleWithoutReplacement<T>(source: T[], k: number, rng: Rng = Math.random): T[] {
    if (k <= 0) return [];
    if (k >= source.length) return [...source];
    const copy = [...source];
    shuffle(copy, rng);
    return copy.slice(0, k);
}
