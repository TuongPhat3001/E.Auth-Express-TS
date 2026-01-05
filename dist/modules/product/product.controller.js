import { ProductService } from "./product.service.js";
const service = new ProductService();
export class ProductController {
    async list(req, res) {
        try {
            const query = {
                q: req.query.q,
                category: req.query.category,
                status: req.query.status,
                sort: req.query.sort,
                minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
                maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
                page: Number(req.query.page) || 1,
                limit: Number(req.query.limit) || 10,
                tags: req.query.tags
                    ? req.query.tags.split(",")
                    : undefined,
            };
            const result = await service.listProducts(query);
            res.json(result);
        }
        catch (error) {
            console.error(error);
            res.status(500).json({ message: "Internal server error" });
        }
    }
    async getById(req, res) {
        //Ngăn trình biên dịch báo lỗi Property id
        try {
            const result = await service.getProductById(req.params.id);
            res.json(result);
        }
        catch (error) {
            if (error.message === "PRODUCT_NOT_FOUND") {
                res.status(404).json({ message: "Product not found" });
            }
            else if (error.message === "INVALID_ID") {
                res.status(400).json({ message: "Invalid ID format" });
            }
            else {
                console.error(error);
                res.status(500).json({ message: "Internal server error" });
            }
        }
    }
    async create(req, res) {
        //Khai báo kiểu dữ liệu cho req.body gửi lên từ cilent
        try {
            const result = await service.createProduct(req.body);
            res.status(201).json(result);
        }
        catch (error) {
            console.error(error);
            res.status(500).json({ message: "Internal server error" });
        }
    }
    async update(req, res) {
        try {
            const result = await service.updateProduct(req.params.id, req.body);
            res.json(result);
        }
        catch (error) {
            if (error.message === "PRODUCT_NOT_FOUND") {
                res.status(404).json({ message: "Product not found" });
            }
            else if (error.message === "INVALID_ID") {
                res.status(400).json({ message: "Invalid ID format" });
            }
            else if (error.message === "UPDATE_FAILED") {
                res.status(400).json({ message: "Update failed" });
            }
            else {
                console.error(error);
                res.status(500).json({ message: "Internal server error" });
            }
        }
    }
    async delete(req, res) {
        try {
            const result = await service.deleteProduct(req.params.id);
            res.json(result); // result thường là message
        }
        catch (error) {
            if (error.message === "PRODUCT_NOT_FOUND") {
                res.status(404).json({ message: "Product not found" });
            }
            else if (error.message === "INVALID_ID") {
                res.status(400).json({ message: "Invalid ID format" });
            }
            else {
                console.error(error);
                res.status(500).json({ message: "Internal server error" });
            }
        }
    }
}
//# sourceMappingURL=product.controller.js.map