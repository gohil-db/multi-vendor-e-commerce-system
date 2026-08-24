import api from "./axios";

export const getProducts = (params) => api.get("/admin/products",{params});
export const getProduct = (id) => api.get(`/admin/products/${id}`);   
// export const createProduct = (data) => api.post("/admin/products", data);
export const updateProduct = (id, data) => api.put(`/admin/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/admin/products/${id}`)


export const createProduct = (data) =>
    api.post(
        "/admin/products",
        data,
        {
            headers: {
                "Content-Type":
                    "multipart/form-data",
            },
        }
    );