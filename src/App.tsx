import { useState } from "react";
import "./styles.css";
import GameHeader from "./components/GameHeader";
import MetaBar from "./components/MetaBar";
import CityPrompt from "./components/CityPrompt";
import GuessForm from "./components/GuessForm";
import GuessList from "./components/GuessList";
import ResultCard from "./components/ResultCard";
import { CITY_POOL } from "./cities";
import type { GuessRecord, GameState } from "./types";
import {sampleWithoutReplacement} from "./utils/random.ts";
import { createWeatherClient } from "./weather/client";


function pickFiveDistinct(): string[] {
    return sampleWithoutReplacement(CITY_POOL, 5);
}

const weather = createWeatherClient({ apiKey: import.meta.env.VITE_OPENWEATHER_KEY });
async function fetchCityTempC(cityQ: string): Promise<number> {
    return weather.getCurrentTempC(cityQ);
}

export default function App() {
    const [cities, setCities] = useState<string[]>(() => pickFiveDistinct());
    const [round, setRound] = useState(0);
    const [guess, setGuess] = useState<string>("");
    const [loading, setLoading] = useState(false);
    const [records, setRecords] = useState<GuessRecord[]>([]);
    const [state, setState] = useState<GameState>("playing");
    const [error, setError] = useState<string | null>(null);

    const currentCity = cities[round];
    const rights = records.filter((r) => r.correct).length;

    const handleSubmit = async () => {
        setError(null);

        const parsed = Number(guess);
        if (!Number.isFinite(parsed)) {
            setError("Please enter a valid number (°C).");
            return;
        }

        try {
            setLoading(true);
            const actual = await fetchCityTempC(currentCity);
            const correct = Math.abs(actual - parsed) <= 5;

            const newRec: GuessRecord = {
                city: currentCity,
                guessC: parsed,
                actualC: Math.round(actual),
                correct,
            };

            setRecords((prev) => [...prev, newRec]);
            setGuess("");

            if (round === 4) {
                setState("done");
            } else {
                setRound((r) => r + 1);
            }
        } catch (e: unknown) {
            const message = e instanceof Error ? e.message : typeof e === "string" ? e : "Failed to fetch weather.";
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    const reset = () => {
        setCities(pickFiveDistinct());
        setRound(0);
        setRecords([]);
        setState("playing");
        setGuess("");
        setError(null);
    };

    return (
        <div className="container">
            <GameHeader />

            {state === "playing" ? (
                <section className="card">
                    <MetaBar round={round + 1} total={5} rights={rights} />
                    <CityPrompt cityQ={currentCity} />
                    <GuessForm
                        guess={guess}
                        setGuess={setGuess}
                        loading={loading}
                        onSubmit={handleSubmit}
                        error={error}
                    />
                    <GuessList records={records} />
                </section>
            ) : (
                <section className="card result">
                    <ResultCard rights={rights} onPlayAgain={reset} />
                </section>
            )}

            {state === "done" && (
                <section className="card answers-section">
                    <h3 className="answers-title">Your Answers</h3>
                    <GuessList records={records} />
                </section>
            )}
        </div>
    );
}
