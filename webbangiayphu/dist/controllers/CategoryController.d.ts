import type { IController } from "./IController.js";
export declare class CategoryController implements IController {
    private cartService;
    private isInitialized;
    private pendingProductId;
    private pendingAction;
    private readonly AVAILABLE_SIZES;
    private originalProducts;
    init(): Promise<void>;
    private renderProductDisplay;
    private initFilterEvents;
    private applyFilters;
    private initResetFilterEvent;
    private initEvents;
    private openSizeModal;
    private initSizeModalEvents;
    private renderBanner;
    private filterProductsByCategory;
}
//# sourceMappingURL=CategoryController.d.ts.map