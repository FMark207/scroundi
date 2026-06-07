type Props = {
    vitality: number
}

export function HeroStatus({ vitality }: Props) {
    const vitalityPercentage = (vitality / 20) * 100;
    
    return (
        <div className="heroStatus">
            <div className="vitalityContainer">
                <h2 className="vitalityLabel">VITALITY</h2>
                <div className="vitalityBar">
                    <div 
                        className="vitalityFill" 
                        style={{ width: `${vitalityPercentage}%` }}
                    />
                </div>
                <span className="vitalityText">{vitality} / 20</span>
            </div>
        </div>
    )
}
