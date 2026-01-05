import { ObjectId } from "mongodb";
import { ProductDatabase, type ProductListQuery } from "./product.database.js";
import type { ProductDoc } from "./product.model.js";

export class ProductService {
  private db: ProductDatabase;

  constructor() {
    this.db = new ProductDatabase();
  }

  async createProduct(data: Omit<ProductDoc, "createdAt" | "updatedAt">) {
    const newProduct: ProductDoc = {
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const id = await this.db.create(newProduct);
    return { _id: id, ...newProduct };
  }

  async getProductById(id: string) {
    if (!ObjectId.isValid(id)) {
      throw new Error("INVALID_ID");
    }

    const product = await this.db.findById(id);
    if (!product) {
      throw new Error("PRODUCT_NOT_FOUND");
    }
    return product;
  }

  async updateProduct(id: string, data: Partial<ProductDoc>) {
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

  async deleteProduct(id: string) {
    if (!ObjectId.isValid(id)) {
      throw new Error("INVALID_ID");
    }

    const success = await this.db.deletedById(id);
    if (!success) {
      throw new Error("PRODUCT_NOT_FOUND");
    }
    return { message: "Product deleted successfully" };
  }

  async listProducts(query: ProductListQuery) {
    const page = query.page > 0 ? query.page : 1;
    const limit = query.limit > 0 ? query.limit : 10;

    return await this.db.list({ ...query, page, limit });
  }
}
