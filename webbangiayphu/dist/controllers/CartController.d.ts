import type { IController } from "./IController.js";
export declare class CartController implements IController {
    private cartService;
    private discountAmount;
    private isInitialized;
    private pendingProductId;
    private pendingAction;
    private readonly AVAILABLE_SIZES;
    init(): Promise<void>;
    private renderCartPage;
    private updateSummary;
    private updateShippingNotice;
    private renderSuggestedProducts;
    private initCartListEvents;
    private initSuggestedEvents;
    private openSizeModal;
    private initSizeModalEvents;
    private initVoucherEvent;
    private initClearCartEvent;
    private initCheckoutEvent;
    private setText;
}
//# sourceMappingURL=CartController.d.ts.map