import api from "./axiosConfig";

// clima real
export const obtenerClima = async (destino, fecha) => {
  try {
    const res = await api.get("/api/clima/obtener", {
      params: { destino, fecha }
    });

    return res.data; 

  } catch (error) {
    console.error("Error obteniendo clima:", error);
    return { descripcion: "desconocido" }; // fallback
  }
};

// Genera lista
export const generarLista = async (idViaje, idUsuario, destino, clima, dias) => {
  const res = await api.post(`/api/listas/generar/${idViaje}`, null, {
    params: {
      idUsuario,
      destino,
      clasificacionClima: clima,
      duracionDias: dias,
    },
  });
  return res.data; // idLista
};

// Marca item como empacado
export const marcarItemEmpacado = async (listaId, detalleId) => {
  const res = await api.put(`/api/listas/${listaId}/empacar/${detalleId}`);
  return res.data;
};
