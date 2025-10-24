import s from "./MetaBar.module.css";

type Props = { round: number; total: number; rights: number };

export default function MetaBar({round, total, rights}: Props) {
    return (<div className={s.root} role="status" aria-live="polite">
            <span className={`${s.badge}`}>Round {round} / {total}</span>
            <span className={`${s.badge}`}>Correct: {rights}</span>
        </div>);
}
