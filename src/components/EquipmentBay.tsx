import type { ArcaneCard } from "../core/entities";
import styles from "../styles/EquipmentBay.module.css";

type Props = {
    equipment?: ArcaneCard | null;
};

export function EquipmentBay({ equipment }: Props) {
    return (
        <div className={styles.equipmentBay}>
            <div className={styles.equipmentSlot}>
                <span className={styles.slotLabel}>⚔️ EQUIPPED</span>
                {equipment ? (
                    <img src={equipment.image} alt="Equipped artifact" className={styles.equipmentImage} />
                ) : (
                    <div className={styles.emptySlot}>
                        <span>No Artifact</span>
                    </div>
                )}
            </div>
        </div>
    );
}
