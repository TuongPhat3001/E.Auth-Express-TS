import type { Request, Response } from "express";
export declare class ProductController {
    list(req: Request, res: Response): Promise<void>;
    getById(req: Request<{
        id: string;
    }>, res: Response): Promise<void>;
    create(req: Request, res: Response): Promise<void>;
    update(req: Request<{
        id: string;
    }>, res: Response): Promise<void>;
    delete(req: Request<{
        id: string;
    }>, res: Response): Promise<void>;
}
//# sourceMappingURL=product.controller.d.ts.map