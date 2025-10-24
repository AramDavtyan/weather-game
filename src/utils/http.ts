export async function fetchWithTimeout(input: RequestInfo | URL, init: RequestInit = {}, timeoutMs = 8000): Promise<Response> {
    const ctrl = new AbortController();
    const id = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
        const res = await fetch(input, {...init, signal: ctrl.signal});
        return res;
    } finally {
        clearTimeout(id);
    }
}

export async function getJson<T>(res: Response): Promise<T> {
    if (!res.ok) {
        let msg = `HTTP ${res.status}`;
        try {
            const body = await res.json();
            if (typeof body?.message === "string") msg += ` – ${body.message}`;
        } catch { /* empty */
        }
        throw new Error(msg);
    }
    return res.json() as Promise<T>;
}
