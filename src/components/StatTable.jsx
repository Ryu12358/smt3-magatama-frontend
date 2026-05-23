export default function StatTable({ stats }) {
    return (
        <>
            <p className="stat">Strenght +{stats[0]}</p>
            <p className="stat">Magic +{stats[1]}</p>
            <p className="stat">Vitality +{stats[2]}</p>
            <p className="stat">Agility +{stats[3]}</p>
            <p className="stat">Luck +{stats[4]}</p>
        </>
    )
}