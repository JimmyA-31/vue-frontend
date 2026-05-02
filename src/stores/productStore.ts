import api from "../services/api";
import { defineStore } from "pinia";

export const useProductStore = defineStore("product", {
    state: () => ({
        products: [] as any[],
        loading: false,
    }),
    actions: {
        async fetchProducts() {
            this.loading = true;
            try {
                const res = await api.get("/products");
                this.products = res.data.data;
            } finally {
                this.loading = false;
            }
        },

    async createProduct(data: any) {
        return await api.post("/products", data);
    },

    async getProduct(id: string) {
        const res = await api.get(`/products/${id}`);
        return res.data.data;
    },

    async updateProduct(id: string, data: any) {
        return await api.put(`/products/${id}`, data);
    }
}
});