import {fetchWithTimeout, getJson} from "../utils/http";
import type {WeatherResponse} from "./types";

export type WeatherClientOptions = {
    apiKey: string; baseUrl?: string; timeoutMs?: number; fetchImpl?: typeof fetch;
};

export function createWeatherClient(opts: WeatherClientOptions) {
    const base = opts.baseUrl ?? "https://api.openweathermap.org";
    const timeoutMs = opts.timeoutMs ?? 8000;

    async function getCurrentTempC(cityQuery: string): Promise<number> {
        if (!cityQuery) throw new Error("cityQuery is required");
        const url = `${base}/data/2.5/weather?q=${encodeURIComponent(cityQuery)}&appid=${opts.apiKey}&units=metric`;
        const doFetch = opts.fetchImpl ?? fetch;

        const res = doFetch === fetch ? await fetchWithTimeout(url, undefined, timeoutMs) : await doFetch(url);

        const data = await getJson<WeatherResponse>(res);
        return data.main.temp;
    }

    return {getCurrentTempC};
}
