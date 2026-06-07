import type { ArcaneCard } from "../core/entities"
import { ArcaneCard as ArcaneCardComponent } from "./ArcaneCard"
import styles from "../styles/BattleArena.module.css"

type Props = {
    cards: ArcaneCard[]
    remainingCards: number
    onCardSelected: (card: ArcaneCard) => void
}

export function BattleArena({ cards, remainingCards, onCardSelected }: Props) {
    return (
        <div className={styles.battleArena}>
            <div className={styles.cardGrid}>
                {cards.map(card =>
                    <ArcaneCardComponent 
                        key={card.code} 
                        card={card} 
                        onClick={() => onCardSelected(card)}
                    />
                )}
            </div>
            <div className={styles.cardCounter}>
                <span className={styles.counterLabel}>Spells Remaining</span>
                <span className={styles.counterValue}>{remainingCards}</span>
            </div>
        </div>
    )
}
