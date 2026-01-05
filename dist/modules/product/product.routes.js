import { Router, } from "express";
import { ProductController } from "./product.controller.js";
const router = Router();
const controller = new ProductController();
const requireAuth = (req, res, next) => {
    const isAtuthorized = true; //Kiểm tra token với session
    if (!isAtuthorized)
        return res.status(401).json({ message: "Unauthorized" });
    next();
};
const requireAdmin = (req, res, next) => {
    //Kiểm tra logic role
    const role = "admin";
    if (role !== "admin")
        return res.status(403).json({ message: "Forbidden: Addmin only" });
};
router.get("/", controller.list.bind(controller));
router.get("/:id", controller.getById.bind(controller));
router.post("/", requireAuth, requireAdmin, controller.create.bind(controller));
router.put("/:id", requireAuth, requireAdmin, controller.update.bind(controller));
router.delete("/:id", requireAuth, requireAdmin, controller.delete.bind(controller));
export default router;
//# sourceMappingURL=product.routes.js.map