import type { CardValue, ArcaneCard } from "../core/entities"
import styles from "../styles/ArcaneCard.module.css"

type Props = {
    card: ArcaneCard
    onClick?: () => void
}

export function ArcaneCard({ card, onClick }: Props) {
    return (
        <div className={styles.arcaneCard} onClick={onClick}>
            <img src={card.image} alt={card.code} className={styles.cardImage} />
        </div>
    )
}

export function classifySpell(card: ArcaneCard): "restoration" | "artifact" | "adversary" {
    switch (card.suit) {
        case "HEARTS":
            return "restoration"

        case "DIAMONDS":
            return "artifact"

        default:
            return "adversary"
    }
}

export function getSpellPower(value: CardValue): number {
    switch (value) {
        case "ACE":
            return 14
        case "KING":
            return 13
        case "QUEEN":
            return 12
        case "JACK":
            return 11
        default:
            return Number(value)
    }
}
