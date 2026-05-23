import StatTable from "./StatTable";

export default function Textbox({magatama}) {
    if (!magatama) return (
        <>
            <div id="textbox">
                <h2 className="subtitle">You haven't selected a magatama.</h2>
                <div className="info">
                    <p>Select a magatama to view its details.</p>
                </div>
            </div>
            
        </>
    )
    
    const skillsArray = Object.entries(magatama.skills).map(
        ([name, info]) => ({
            name,
            ...info
        })
    );

    const levelsArray = Object.values(magatama.skills);

    let skillsString = skillsArray[0].name + " at Lv." + levelsArray[0];

    skillsArray.slice(1).map((s, index) => (
        skillsString += ", " + s.name + " at Lv." + levelsArray[index]
    ));

    const elements = [
        "Physical",
        "Fire",
        "Ice",
        "Elec",
        "Force",
        "Expel",
        "Death",
        "Mind",
        "Nerve",
        "Curse"
    ]

    const resistances = [...magatama.resists];
    let weak = "";
    let strong = "";
    let nullify = "";
    let repel = "";
    let drain = "";
    for (let i = 0; i < resistances.length; i++) {
        switch (resistances[i]) {
            case "w":
                weak += elements[i] + "/";
                break;
            case "s":
                strong += elements[i] + "/";
                break;
            case "n":
                nullify += elements[i] + "/";
                break;
            case "r":
                repel += elements[i] + "/";
                break;
            case "d":
                drain += elements[i] + "/";
                break;
        }
    }
    
    return (
        <>
            <div id="textbox">
                <h2 className="subtitle">{magatama.name}:</h2>
                
                <div className="info">
                    <div className="stats">
                        <StatTable stats={magatama.stats}/>
                    </div>

                    <div className="affinities">
                        <p>Skills: {skillsString}.</p>
                        {weak !== "" && <p>Weak: {weak.slice(0, -1)}</p>}
                        {strong !== "" && <p>Strong: {strong.slice(0, -1)}</p>}
                        {nullify !== "" && <p>Null: {nullify.slice(0, -1)}</p>}
                        {repel !== "" && <p>Repel: {repel.slice(0, -1)}</p>}
                        {drain !== "" && <p>Drain: {drain.slice(0, -1)}</p>}
                    </div>
                </div>
            </div>
        </>
    )
}