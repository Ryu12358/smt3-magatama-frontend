export default function MagatamaList({magatama, setCurrent}) {
    function onClick() {
        setCurrent(magatama);
    }
    
    return (
        <>
            <p id="list" onClick={onClick}>
                {magatama.name} - Level: {magatama.lvl} - {magatama.prereq}
            </p>
        </>
    )
}