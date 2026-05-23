import { useState } from "react";

export default function Navbar({
    order, setOrder, filter, setFilter, currentPage, setCurrentPage, totalPages}) {
    const handleOrderChange = (e) => {
        setOrder(e.target.value);
        setCurrentPage(1);
    };

    const handleFilterChange = (e) => {
        setFilter(e.target.value);
        setCurrentPage(1);
    };

    return (
        <>
            <div>
                <div className="groupers">
                    <p>Order:</p>
                    <select name="Order" value={order} className="selection" onChange={handleOrderChange}>
                        <option value="LvAsc">Level Ascending</option>
                        <option value="LvDesc">Level Descending</option>
                        <option value="Name">Name</option>
                    </select>
                </div>

                <div className="groupers">
                    <p>Filter:</p>
                    <select name="Filter" value={filter} className="selection" onChange={handleFilterChange}>
                        <option value="">None</option>
                        <option value="0">Physical</option>
                        <option value="1">Fire</option>
                        <option value="2">Ice</option>
                        <option value="3">Elec</option>
                        <option value="4">Force</option>
                        <option value="5">Expel</option>
                        <option value="6">Death</option>
                        <option value="7">Mind</option>
                        <option value="8">Nerve</option>
                        <option value="9">Curse</option>
                    </select>
                </div>
            </div>

            

            <div className="pager">
                <button
                    onClick={() => setCurrentPage(currentPage - 1) }
                    disabled={currentPage <= 1}
                    id="back">
                    &lt;
                </button>
                <p>{currentPage}/{totalPages}</p>
                <button
                    onClick={() => setCurrentPage(currentPage + 1) }
                    disabled={currentPage >= totalPages}
                    id="next">
                    &gt;
                </button>
            </div>
        </>
    )
}