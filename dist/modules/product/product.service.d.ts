import { type ProductListQuery } from "./product.database.js";
import type { ProductDoc } from "./product.model.js";
export declare class ProductService {
    private db;
    constructor();
    createProduct(data: Omit<ProductDoc, "createdAt" | "updatedAt">): Promise<{
        sku: string;
        title: string;
        description: string;
        price: number;
        currency: "USD" | "VND";
        category: string;
        tags: string[];
        status: import("./product.model.js").ProductStatus;
        createdAt: Date;
        updatedAt: Date;
        _id: string;
    }>;
    getProductById(id: string): Promise<ProductDoc>;
    updateProduct(id: string, data: Partial<ProductDoc>): Promise<ProductDoc | null>;
    deleteProduct(id: string): Promise<{
        message: string;
    }>;
    listProducts(query: ProductListQuery): Promise<{
        data: import("mongodb").WithId<ProductDoc>[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
}
//# sourceMappingURL=product.service.d.ts.map