import api from "./axios";

export const getMasterData = () => api.get("/admin/product-master");
export const getProductMaster = () => api.get("/admin/product-master");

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