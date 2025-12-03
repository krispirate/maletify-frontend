// src/hooks/useListas.js
import { useState } from "react";
import { generarLista, marcarItemEmpacado } from "../api/listaApi";

export const useListas = () => {
    const [listaId, setListaId] = useState(null);
    const [loading, setLoading] = useState(false);

    const crearLista = async (idViaje, idUsuario, destino, clima, dias) => {
        setLoading(true);
        try {
            const id = await generarLista(idViaje, idUsuario, destino, clima, dias);
            setListaId(id);
        } catch (error) {
            console.error("Error generando lista:", error);
        } finally {
            setLoading(false);
        }
    };

    const marcarItem = async (listaId, detalleId) => {
        try {
            await marcarItemEmpacado(listaId, detalleId);
        } catch (error) {
            console.error("Error marcando item:", error);
        }
    };

    return {
        listaId,
        loading,
        crearLista,
        marcarItem,
    };
};
