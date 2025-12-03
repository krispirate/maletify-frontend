import api from "./axiosConfig"; 



export const actualizarUsuario = async (id, datos) => {
    // Usamos solo la ruta relativa. 
    // 'api' le pegará automáticamente el localhost o la URL de la nube al principio.
    const response = await api.put(`/api/usuarios/${id}`, datos);
    return response.data;
};

export const obtenerUsuario = async (id) => {
    const response = await api.get(`/api/usuarios/${id}`);
    return response.data;
};