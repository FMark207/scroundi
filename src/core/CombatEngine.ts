import { getSpellPower } from "../components/ArcaneCard";
import type { CombatState, ArcaneCard } from "./entities";

export class CombatEngine {

    initializeCombat(): CombatState {
        return {
            vitality: 20,
            battleField: [],
            equipment: null,
            combatEnded: false,
            deckIdentifier: "",
            triumph: false
        }
    }

    setBattleField(state: CombatState, cards: ArcaneCard[]): CombatState {
        return {
            ...state,
            battleField: cards
        }
    }

    setDeckIdentifier(state: CombatState, id: string): CombatState {
        return {
            ...state,
            deckIdentifier: id
        }
    }

    receiveDamage(state: CombatState, enemyStrength: number): CombatState {
        let incomingDamage = enemyStrength
        if (state.equipment) {
            incomingDamage = Math.max(0, enemyStrength - getSpellPower(state.equipment.rank))
        }

        const remainingVitality = state.vitality - incomingDamage

        return {
            ...state,
            vitality: remainingVitality < 0 ? 0 : remainingVitality,
            combatEnded: remainingVitality <= 0,
            triumph: remainingVitality > 0
        }
    }

    restoreVitality(state: CombatState, amount: number): CombatState {
        let newVitality = state.vitality + amount

        if (newVitality > 20)
            newVitality = 20

        return {
            ...state,
            vitality: newVitality
        }
    }

    equipArtifact(state: CombatState, artifact: ArcaneCard): CombatState {
        return {
            ...state,
            equipment: artifact
        }
    }

    validateVictory(state: CombatState, remainingCards: number): boolean {
        return remainingCards === 0 && state.battleField.length === 0
    }
}
