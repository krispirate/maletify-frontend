// src/hooks/useClima.js
import { useState } from "react";
import { getClima } from "../api/climaApi";

export const useClima = () => {
    const [clima, setClima] = useState(null);
    const [loading, setLoading] = useState(false);

    const buscarClima = async (destino, fecha) => {
        setLoading(true);
        try {
            const data = await getClima(destino, fecha);
            setClima(data);
        } catch (error) {
            console.error("Error obteniendo clima:", error);
        } finally {
            setLoading(false);
        }
    };

    return { clima, loading, buscarClima };
};
