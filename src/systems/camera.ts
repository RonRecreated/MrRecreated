// ========================================
// CAMERA ANIMATION OPTIONS
// ========================================

export interface CameraOptions {

    duration?: number;

    delay?: number;

    zoomMultiplier?: number;

    easing?: string;
}


// ========================================
// CAMERA SYSTEM
// ========================================

export class Camera {

    private readonly environment: HTMLElement;

    private readonly viewport: HTMLElement;

    private currentAnimation: Animation | null = null;


    // ========================================
    // CONSTRUCTOR
    // ========================================

    constructor(
        environment: HTMLElement,
        viewport: HTMLElement
    ) {

        this.environment = environment;

        this.viewport = viewport;
    }


    // ========================================
    // MOVE TOWARD AN OBJECT
    // ========================================

    public async moveTo(
        target: HTMLElement,
        options: CameraOptions = {}
    ): Promise<void> {

        // Respect reduced-motion preferences
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        if (reducedMotion) {
            return;
        }


        // Default animation settings
        const duration = options.duration ?? 2400;

        const delay = options.delay ?? 0;

        const zoomMultiplier =
            options.zoomMultiplier ?? 1.15;

        const easing =
            options.easing ?? 'cubic-bezier(0.45, 0, 0.2, 1)';


        // Reset previous camera movement
        this.reset();


        // Measure the viewport
        const viewportRect =
            this.viewport.getBoundingClientRect();


        // Measure the environment
        const environmentRect =
            this.environment.getBoundingClientRect();


        // Measure the destination
        const targetRect =
            target.getBoundingClientRect();


        // Prevent invalid calculations
        if (
            targetRect.width === 0 ||
            targetRect.height === 0
        ) {
            return;
        }


        // ========================================
        // CALCULATE TARGET CENTER
        // ========================================

        const targetCenterX =
            targetRect.left + targetRect.width / 2;

        const targetCenterY =
            targetRect.top + targetRect.height / 2;


        // ========================================
        // CALCULATE VIEWPORT CENTER
        // ========================================

        const viewportCenterX =
            viewportRect.left + viewportRect.width / 2;

        const viewportCenterY =
            viewportRect.top + viewportRect.height / 2;


        // ========================================
        // CALCULATE REQUIRED ZOOM
        // ========================================

        const scaleX =
            viewportRect.width / targetRect.width;

        const scaleY =
            viewportRect.height / targetRect.height;

        const scale =
            Math.max(scaleX, scaleY) * zoomMultiplier;


        // ========================================
        // CALCULATE CAMERA MOVEMENT
        // ========================================

        const translateX =
            viewportCenterX - targetCenterX;

        const translateY =
            viewportCenterY - targetCenterY;


        // Establish the zoom origin
        const originX =
            targetCenterX - environmentRect.left;

        const originY =
            targetCenterY - environmentRect.top;

        this.environment.style.transformOrigin =
            `${originX}px ${originY}px`;


        // ========================================
        // ANIMATE CAMERA
        // ========================================

        const animation = this.environment.animate(

            [
                {
                    transform:
                        'translate3d(0, 0, 0) scale(1)'
                },

                {
                    transform:
                        `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`
                }
            ],

            {
                duration,
                delay,
                easing,
                fill: 'forwards'
            }

        );


        this.currentAnimation = animation;


        try {

            await animation.finished;

        } catch (error) {

            if (
                error instanceof DOMException &&
                error.name === 'AbortError'
            ) {
                return;
            }

            throw error;
        }
    }


    // ========================================
    // RESET CAMERA
    // ========================================

    public reset(): void {

        this.currentAnimation?.cancel();

        this.currentAnimation = null;

        this.environment.style.removeProperty(
            'transform'
        );

        this.environment.style.removeProperty(
            'transform-origin'
        );
    }
}