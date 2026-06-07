import type { ArcaneCard } from "../core/entities";

export interface CardRepositoryResponse {
    success: boolean,
    deck_id: string,
    remaining: number,
    shuffled: boolean,
}

interface DrawCardResponse {
    success: boolean,
    deck_id: string,
    remaining: number,
    cards: ArcaneCard[]
}

export async function summonNewGrimoire(): Promise<CardRepositoryResponse> {
    const response = await fetch(
        "https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1"
    )

    return response.json()
}

export async function drawFromGrimoire(deckId: string, count: number): Promise<DrawCardResponse> {
    const response = await fetch(
        `https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=${count}`
    )

    if (!response.ok)
        throw new Error("Failed to draw from grimoire");

    return response.json()
}

export async function initiateBattle() {
    const grimoire = await summonNewGrimoire();
    const initialEncounter = await drawFromGrimoire(grimoire.deck_id, 4);

    return {
        deckIdentifier: grimoire.deck_id,
        battleField: initialEncounter.cards,
        remainingCards: initialEncounter.remaining
    }
}
