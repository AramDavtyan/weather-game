export type GuessRecord = {
    city: string;
    guessC: number;
    actualC: number;
    correct: boolean;
};

export type GameState = "playing" | "done";
