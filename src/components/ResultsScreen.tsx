import styles from "../styles/ResultsScreen.module.css"

type Props = {
    triumph: boolean,
    onRestart: () => void
}

export function ResultsScreen({ triumph, onRestart }: Props) {
    return (
        <div className={styles.resultsOverlay}>
            <div className={styles.resultsContainer}>
                <div className={styles.resultContent}>
                    {triumph ? (
                        <>
                            <h1 className={styles.victoryTitle}>⚡ TRIUMPH ⚡</h1>
                            <p className={styles.victoryMessage}>You have vanquished all foes!</p>
                        </>
                    ) : (
                        <>
                            <h1 className={styles.defeatTitle}>☠️ DEFEATED ☠️</h1>
                            <p className={styles.defeatMessage}>Your adventure has ended...</p>
                        </>
                    )}
                </div>
                <button className={styles.restartButton} onClick={onRestart}>
                    Begin New Quest
                </button>
            </div>
        </div>
    )
}
