import { ObjectId } from "mongodb";
import { ProductDatabase } from "./product.database.js";
export class ProductService {
    db;
    constructor() {
        this.db = new ProductDatabase();
    }
    async createProduct(data) {
        const newProduct = {
            ...data,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        const id = await this.db.create(newProduct);
        return { _id: id, ...newProduct };
    }
    async getProductById(id) {
        if (!ObjectId.isValid(id)) {
            throw new Error("INVALID_ID");
        }
        const product = await this.db.findById(id);
        if (!product) {
            throw new Error("PRODUCT_NOT_FOUND");
        }
        return product;
    }
    async updateProduct(id, data) {
        if (!ObjectId.isValid(id)) {
            throw new Error("INVALID_ID");
        }
        const exists = await this.db.findById(id);
        if (!exists) {
            throw new Error("PRODUCT_NOT_FOUND");
        }
        const success = await this.db.updatedById(id, data);
        if (!success) {
            throw new Error("UPDATE_FAILED");
        }
        return await this.db.findById(id);
    }
    async deleteProduct(id) {
        if (!ObjectId.isValid(id)) {
            throw new Error("INVALID_ID");
        }
        const success = await this.db.deletedById(id);
        if (!success) {
            throw new Error("PRODUCT_NOT_FOUND");
        }
        return { message: "Product deleted successfully" };
    }
    async listProducts(query) {
        const page = query.page > 0 ? query.page : 1;
        const limit = query.limit > 0 ? query.limit : 10;
        return await this.db.list({ ...query, page, limit });
    }
}
//# sourceMappingURL=product.service.js.map