import s from "./GuessList.module.css";
import type {GuessRecord} from "../../types";

type Props = { records: GuessRecord[] };

export default function GuessList({records}: Props) {
    return (<div className={s.root}>
            {records.map((r, idx) => (<div className={s.item} key={`${r.city}-${idx}`}>
                    <div className={s.top}>
                        <span>{idx + 1}. {r.city}</span>
                        <span className={r.correct ? s.ok : s.bad}>
              {r.correct ? "✔ Correct" : "✖ Off"}
            </span>
                    </div>
                    <div className={s.lines}>
                        <div className={s.line}>
                            Your guess: <strong>{r.guessC}°C</strong>
                        </div>
                        <div className={`${s.line} ${s.muted}`}>
                            Actual: <strong>{r.actualC}°C</strong>
                        </div>
                    </div>
                </div>))}
        </div>);
}
