import Navbar from "../components/Navbar";
import MagatamaList from "../components/MagatamaList";
import Textbox from "../components/Textbox";
import { MagatamaContext } from "../context/MagatamaProvider";
import { useContext } from "react";
import { useState } from "react";

export default function Index(){
    const {magatamas, magatamaCurrent, setCurrent} = useContext(MagatamaContext);
    const [order, setOrder] = useState("LvAsc");
    const [filter, setFilter] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    
    const itemsPerPage = 5;

    const processedMagatamas = [...magatamas]
    .filter((magatama) => {
        if (filter === "") return true;
        
        const resistChar = magatama.resists[Number(filter)];

        return resistChar !== "w" && resistChar !== "-";
    })
    .sort((a, b) => {
        switch (order) {
            case "LvAsc":
                return a.lvl - b.lvl;

            case "LvDesc":
                return b.lvl - a.lvl;

            case "Name":
                return a.name.localeCompare(b.name);

            default:
                return 0;
        }
    });

    const totalPages = Math.ceil(
        processedMagatamas.length / itemsPerPage
    );

    const startIndex =
        (currentPage - 1) * itemsPerPage;

    const paginatedMagatamas =
    processedMagatamas.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    return (
        <>
            <div id="navbar">
                <h1 className="title">Magatamas</h1>
                <Navbar
                    order={order}
                    setOrder={setOrder}
                    filter={filter}
                    setFilter={setFilter}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    totalPages={totalPages}
                />
            </div>

            <div id="content">
                <div id="list">
                    {paginatedMagatamas.map((magatama, index) => (
                        <MagatamaList key={index} magatama={magatama} setCurrent={setCurrent} />
                    ))}
                </div>
                <Textbox magatama={magatamaCurrent} />
            </div>
        </>
    );
}