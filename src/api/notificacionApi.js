import api from "./axiosConfig";

export const obtenerNotificaciones = async (idUsuario) => {
  const res = await api.get(`/api/notificaciones/usuario/${idUsuario}`);
  return res.data;
};

export const eliminarNotificacion = async (id) => {
  await api.delete(`/api/notificaciones/${id}`);
};