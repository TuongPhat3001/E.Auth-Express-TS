import type { Request, Response } from "express";
import type { ProductListQuery } from "./product.database.js";
import { ProductService } from "./product.service.js";

const service = new ProductService();

export class ProductController {
  async list(req: Request, res: Response) {
    try {
      const query: ProductListQuery = {
        q: req.query.q as string,
        category: req.query.category as string,
        status: req.query.status as any,
        sort: req.query.sort as any,
        minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
        maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
        page: Number(req.query.page) || 1,
        limit: Number(req.query.limit) || 10,
        tags: req.query.tags
          ? (req.query.tags as string).split(",")
          : undefined,
      };

      const result = await service.listProducts(query);
      res.json(result);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  }

  async getById(req: Request<{ id: string }>, res: Response) {
    //Ngăn trình biên dịch báo lỗi Property id
    try {
      const result = await service.getProductById(req.params.id);
      res.json(result);
    } catch (error: any) {
      if (error.message === "PRODUCT_NOT_FOUND") {
        res.status(404).json({ message: "Product not found" });
      } else if (error.message === "INVALID_ID") {
        res.status(400).json({ message: "Invalid ID format" });
      } else {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
      }
    }
  }

  async create(req: Request, res: Response) {
    //Khai báo kiểu dữ liệu cho req.body gửi lên từ cilent
    try {
      const result = await service.createProduct(req.body);
      res.status(201).json(result);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  }

  async update(req: Request<{ id: string }>, res: Response) {
    try {
      const result = await service.updateProduct(req.params.id, req.body);
      res.json(result);
    } catch (error: any) {
      if (error.message === "PRODUCT_NOT_FOUND") {
        res.status(404).json({ message: "Product not found" });
      } else if (error.message === "INVALID_ID") {
        res.status(400).json({ message: "Invalid ID format" });
      } else if (error.message === "UPDATE_FAILED") {
        res.status(400).json({ message: "Update failed" });
      } else {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
      }
    }
  }

  async delete(req: Request<{ id: string }>, res: Response) {
    try {
      const result = await service.deleteProduct(req.params.id);
      res.json(result); // result thường là message
    } catch (error: any) {
      if (error.message === "PRODUCT_NOT_FOUND") {
        res.status(404).json({ message: "Product not found" });
      } else if (error.message === "INVALID_ID") {
        res.status(400).json({ message: "Invalid ID format" });
      } else {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
      }
    }
  }
}
