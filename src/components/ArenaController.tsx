import { useEffect, useMemo, useState } from "react";
import type { CombatState, ArcaneCard } from "../core/entities";
import { CombatEngine } from "../core/CombatEngine";
import { BattleArena } from "./BattleArena";
import { HeroStatus } from "./HeroStatus";
import { EquipmentBay } from "./EquipmentBay";
import { drawFromGrimoire, initiateBattle } from "../services/cardRepository";
import { classifySpell, getSpellPower } from "./ArcaneCard";
import { ResultsScreen } from "./ResultsScreen";
import "../styles/ArenaController.css";

export function ArenaController() {
    const combatSystem = useMemo(() => new CombatEngine(), [])
    const [state, setState] = useState<CombatState>(combatSystem.initializeCombat())
    const [remainingCards, setRemainingCards] = useState(0)

    async function handleCardSelection(card: ArcaneCard) {
        const spellType = classifySpell(card)

        let updatedState = state

        switch (spellType) {
            case "restoration":
                updatedState = combatSystem.restoreVitality(state, getSpellPower(card.value))
                break
            case "artifact":
                updatedState = combatSystem.equipArtifact(state, card)
                break
            case "adversary":
                updatedState = combatSystem.receiveDamage(state, getSpellPower(card.value))
                break
        }

        const drawResult = await drawFromGrimoire(state.deckIdentifier, 1)

        setRemainingCards(drawResult.remaining)
        if (combatSystem.validateVictory(state, drawResult.remaining)) {
            setState(prev => ({
                ...prev,
                combatEnded: true,
                triumph: true
            }))
        }

        const replacementCard = drawResult.cards[0]
        const updatedBattleField = updatedState.battleField.filter(c => c.code !== card.code)

        if (replacementCard) {
            updatedBattleField.push(replacementCard)
        }

        setState({
            ...updatedState,
            battleField: updatedBattleField
        })
    }

    async function startNewQuest() {
        const { deckIdentifier, battleField, remainingCards } = await initiateBattle();
        setState(
            combatSystem.setBattleField(
                {
                    ...combatSystem.initializeCombat(),
                    deckIdentifier: deckIdentifier
                },
                battleField
            )
        )
        setRemainingCards(remainingCards)
    }

    useEffect(() => {
        async function initialize() {
            const { battleField, remainingCards, deckIdentifier } = await initiateBattle()

            setState(prev => combatSystem.setBattleField(prev, battleField))
            setState(prev => combatSystem.setDeckIdentifier(prev, deckIdentifier))
            setRemainingCards(remainingCards)
        }
        initialize()
    }, [combatSystem])

    return (
        <div className="arenaController">
            <BattleArena 
                cards={state.battleField} 
                remainingCards={remainingCards} 
                onCardSelected={handleCardSelection}
            />
            <HeroStatus vitality={state.vitality} />
            <EquipmentBay equipment={state.equipment} />
            {state.combatEnded && <ResultsScreen triumph={state.triumph} onRestart={startNewQuest} />}
        </div>
    )
}
