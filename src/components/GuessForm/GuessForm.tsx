import s from "./GuessForm.module.css";

type Props = {
    guess: string; setGuess: (v: string) => void; loading: boolean; onSubmit: () => void; error: string | null;
};

export default function GuessForm({
                                      guess, setGuess, loading, onSubmit, error,
                                  }: Props) {
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit();
    };

    return (<>
        <form onSubmit={submit} className={s.root}>
            <div className={s.row}>
                <div className={s.inputWrap}>
                    <input
                        className={s.input}
                        type="number"
                        step="1"
                        inputMode="numeric"
                        placeholder="Your guess (°C)"
                        value={guess}
                        onChange={(e) => setGuess(e.target.value)}
                        disabled={loading}
                    />
                </div>
                <button className={s.button} disabled={loading || !guess}>
                    {loading ? "Checking..." : "Submit Guess"}
                </button>
            </div>
        </form>

        {error && <div className={s.error}>{error}</div>}
    </>);
}
