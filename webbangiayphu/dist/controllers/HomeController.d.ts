import type { IController } from "./IController.js";
export declare class HomeController implements IController {
    private currentSlide;
    private autoplayTimer;
    private isInitialized;
    private pendingProductId;
    private pendingAction;
    private readonly AVAILABLE_SIZES;
    init(): Promise<void>;
    private initEvents;
    private openSizeModal;
    private initSizeModalEvents;
    private getSlides;
    private getDots;
    private showSlide;
    private startAutoplay;
    private initSlideshow;
    private renderHomeSections;
    private renderSection;
    private renderBrandLogos;
    private renderCategories;
}
//# sourceMappingURL=HomeController.d.ts.map