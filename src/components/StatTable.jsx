export default function StatTable({ stats }) {
    return (
        <>
            <p>Strenght +{stats[0]}</p>
            <p>Magic +{stats[1]}</p>
            <p>Vitality +{stats[2]}</p>
            <p>Agility +{stats[3]}</p>
            <p>Luck +{stats[4]}</p>
        </>
    )
}