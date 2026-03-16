import type { IController } from "./IController.js";
export declare class OrderSuccessController implements IController {
    private userService;
    init(): Promise<void>;
    /**
     * Khớp các giá trị "pending", "completed", "cancel" từ db.json
     */
    private getStatusBadge;
    private translateStatus;
    private setText;
}
//# sourceMappingURL=OrderSuccessController.d.ts.map