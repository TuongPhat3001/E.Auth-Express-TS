import { ObjectId, type Filter, type Sort } from "mongodb";
import { getDb } from "../../database/mongo.js";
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

export class ProductDatabase {
  private col() {
    return getDb().collection<ProductDoc>("products");
  }

  async create(product: ProductDoc): Promise<string> {
    const result = await this.col().insertOne(product);
    return result.insertedId.toString();
  }

  async updatedById(
    id: string,
    updateData: Partial<ProductDoc>
  ): Promise<boolean> {
    const result = await this.col().updateOne(
      { _id: new ObjectId(id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    );
    return result.matchedCount > 0;
  }

  async findById(id: string): Promise<ProductDoc | null> {
    return this.col().findOne({ _id: new ObjectId(id) });
  }

  async deletedById(id: string): Promise<boolean> {
    const result = await this.col().deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }

  async list(query: ProductListQuery) {
    const filter: Filter<ProductDoc> = {};

    if (query.status) filter.status = query.status;
    if (query.category) filter.category = query.category;
    if (query.tags && query.tags.length > 0) {
      filter.tags = { $in: query.tags };
    }

    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
      filter.price = {};
      if (query.minPrice !== undefined) filter.price.$gte = query.minPrice;
      if (query.maxPrice !== undefined) filter.price.$lte = query.maxPrice;
    }

    if (query.q) {
      filter.title = { $regex: query.q, $options: "i" };
    }

    let sort: Sort = { createdAt: -1 };
    if (query.sort === "price_asc") sort = { price: 1 };
    if (query.sort === "price_desc") sort = { price: -1 };

    const page = query.page || 1;
    const limit = query.limit || 10;
    const skip = (page - 1) * limit;

    const cursor = this.col().find(filter).sort(sort).skip(skip).limit(limit);
    const total = await this.col().countDocuments(filter);
    const data = await cursor.toArray();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}
