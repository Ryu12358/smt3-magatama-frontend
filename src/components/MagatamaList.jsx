export default function MagatamaList({magatama, setCurrent}) {
    function onClick() {
        setCurrent(magatama);
    }
    
    return (
        <>
            <p className="list_item" onClick={onClick}>
                {magatama.name} - Level: {magatama.lvl} - {magatama.prereq}
            </p>
        </>
    )
}