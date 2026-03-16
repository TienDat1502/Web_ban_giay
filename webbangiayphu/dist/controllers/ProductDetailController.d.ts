import type { IController } from "./IController.js";
export declare class ProductDetailController implements IController {
    private cartService;
    private product;
    private pendingProductId;
    private pendingAction;
    private readonly AVAILABLE_SIZES;
    init(): Promise<void>;
    private initMainProductActions;
    private initRelatedProducts;
    private initRelatedProductsEvents;
    private openSizeModal;
    private initSizeModalEvents;
    private populatePage;
    private initThumbnailSwitch;
    private initSizeSelector;
    private initQuantityButtons;
    private getSelectedSize;
    private getQuantity;
    private setText;
}
//# sourceMappingURL=ProductDetailController.d.ts.map