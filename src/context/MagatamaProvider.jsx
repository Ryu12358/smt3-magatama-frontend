import React from "react";
import { createContext } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useContext } from "react";

export const MagatamaContext = createContext();

export function MagatamaProvider({children}) {
    const [magatamas, setMagatamas] = useState([]);
    const [magatamaCurrent, setCurrent] = useState(null);

    useEffect(() => {

        async function loadMagatamas() {
            try {
                const response = await fetch(
                "https://raw.githubusercontent.com/aqiu384/megaten-fusion-tool/refs/heads/master/src/app/smt3/data/magatama-data.json"
                );

                const data = await response.json();

                const magatamaArray = Object.entries(data).map(
                    ([name, info]) => ({
                        name,
                        ...info
                    })
                );

                setMagatamas(magatamaArray);
            } catch (error) {
                console.error("Error cargando magatamas:", error);
            }
        }

        loadMagatamas();

    }, []);

    return(
        <MagatamaContext.Provider value={{ magatamas, magatamaCurrent, setCurrent }}>
            {children}
        </MagatamaContext.Provider>
    )
}