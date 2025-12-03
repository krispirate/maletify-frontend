import api from "./axiosConfig";

export const crearViaje = async ({
  userId,
  destino,
  fechaInicio,
  fechaFin,
  tipoViaje,
}) => {
  const res = await api.post("/api/viajes/crear", null, {
    params: {
      userId,
      destino,
      fechaInicio,
      fechaFin,
      tipoViaje,
    },
  });

  return res.data; // <--- ESTE ES EL ID DEL VIAJE
};
