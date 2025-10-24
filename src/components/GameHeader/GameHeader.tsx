import s from "./GameHeader.module.css";

type Props = {
    title?: string; subtitle?: string;
};

export default function GameHeader({
                                       title = "🌤️ Weather Guess Game",
                                       subtitle = "Guess the current temperature. ±5 °C counts as correct.",
                                   }: Props) {
    return (<header className={s.root} role="banner" aria-label="Game Header">
            <h1 className={s.title}>{title}</h1>
            <div className={s.subtitle}>{subtitle}</div>
        </header>);
}
