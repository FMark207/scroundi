export type CardSuit =
  | "HEARTS"
  | "DIAMONDS"
  | "CLUBS"
  | "SPADES";

export type CardValue =
  | "ACE"
  | "KING"
  | "QUEEN"
  | "JACK"
  | "10"
  | "9"
  | "8"
  | "7"
  | "6"
  | "5"
  | "4"
  | "3"
  | "2";

export interface ArcaneCard {
    code: string,
    image: string,
    images: {
        svg: string,
        png: string
    },
    value: CardValue,
    suit: CardSuit
}

export interface CombatState {
    vitality: number;
    battleField: ArcaneCard[];
    equipment: ArcaneCard | null;
    combatEnded: boolean;
    deckIdentifier: string;
    triumph: boolean;
}
