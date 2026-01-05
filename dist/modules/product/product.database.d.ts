import type { ProductDoc } from "./product.model.js";
export type ProductListQuery = {
    q?: string | undefined;
    category?: string | undefined;
    tags?: string[] | undefined;
    status?: "active" | "inactive" | undefined;
    minPrice?: number | undefined;
    maxPrice?: number | undefined;
    sort?: "newest" | "price_asc" | "price_desc" | undefined;
    page: number;
    limit: number;
};
export declare class ProductDatabase {
    private col;
    create(product: ProductDoc): Promise<string>;
    updatedById(id: string, updateData: Partial<ProductDoc>): Promise<boolean>;
    findById(id: string): Promise<ProductDoc | null>;
    deletedById(id: string): Promise<boolean>;
    list(query: ProductListQuery): Promise<{
        data: import("mongodb").WithId<ProductDoc>[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
}
//# sourceMappingURL=product.database.d.ts.map