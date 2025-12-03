import api from "./axiosConfig";

// GENERAR LISTA AUTOMÁTICA (Base en viaje y días)
export const generarLista = async (idViaje, idUsuario, destino, dias) => {
  const res = await api.post(`/api/listas/generar/${idViaje}`, null, {
    params: {
      idUsuario,
      destino,
      duracionDias: dias,
    },
  });
  return res.data; // <-- Retorna el ID de la lista
};

// OBTENER UNA LISTA POR SU ID
export const obtenerLista = async (idLista) => {
  const res = await api.get(`/api/listas/${idLista}`);
  return res.data;
};

// MARCAR UN ÍTEM COMO EMPACADO/DESEMPACADO
export const marcarItemEmpacado = async (listaId, detalleId, estado) => {
  // Enviamos el objeto { empacado: true/false }
  await api.put(`/api/listas/${listaId}/empacar/${detalleId}`, { empacado: estado });
};

// AGREGAR ÍTEM MANUALMENTE A UNA LISTA EXISTENTE
export const agregarItemManual = async (listaId, nombreItem) => {
  await api.post(`/api/listas/${listaId}/agregar`, { nombre: nombreItem });
};

// ELIMINAR ÍTEM DE UNA LISTA
export const eliminarItem = async (listaId, detalleId) => {
  await api.delete(`/api/listas/${listaId}/eliminar/${detalleId}`);
};

// CREAR LISTA PERSONALIZADA (DESDE CERO)
export const crearListaPersonalizada = async ({ idUsuario, nombre, items }) => {
  // Nota: Ajusté el parámetro para recibir un objeto, o puedes dejarlo separado según como lo llames
  // Si lo llamas como crearListaPersonalizada(id, nombre, items) usa la versión anterior.
  // Basado en tu código anterior, lo dejaremos tal cual lo tenías:
  const res = await api.post("/api/listas/crear-personalizada", {
    idUsuario,
    nombre,
    items
  });
  return res.data; // Retorna el ID de la nueva lista
};

// --- NUEVA FUNCIÓN: CONTAR LISTAS DEL USUARIO (PARA EL PERFIL) ---
export const contarListas = async (idUsuario) => {
  const res = await api.get(`/api/listas/conteo/${idUsuario}`);
  return res.data; // Retorna el número (Long)
};