import s from "./ResultCard.module.css";

type Props = { rights: number; onPlayAgain: () => void };

export default function ResultCard({rights, onPlayAgain}: Props) {
    const win = rights >= 3;
    return (<div className={s.root}>
            <h2 className={s.title}>{win ? "🏆 You win!" : "😅 You lost"}</h2>
            <p className={s.text}>
                You got {rights} out of 5 {win ? "within" : "within only"} ±5 °C.
            </p>
            <div className={s.actions}>
                <button className={s.button} onClick={onPlayAgain}>Play Again</button>
            </div>
        </div>);
}
