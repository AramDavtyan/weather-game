import s from "./CityPrompt.module.css";

type Props = { cityQ: string };

export default function CityPrompt({cityQ}: Props) {
    const [name, country] = cityQ.split(",");
    return (<div className={s.root}>
            <span className={s.name}>{name}</span>{" "}
            <span className={s.country}>({country})</span>
        </div>);
}
