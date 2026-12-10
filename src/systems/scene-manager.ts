import type { SceneElements } from '../types/scene';

import type { RoomId } from '../types/room';

import { rooms } from '../data/rooms';

import { renderRoom } from '../components/room-renderer';


// ========================================
// SCENE MANAGER
// ========================================

export class SceneManager {

    // ========================================
    // PRIVATE PROPERTIES
    // ========================================

    private readonly scene: SceneElements;

    private currentRoom: RoomId | null = null;

    private previousRoom: RoomId | null = null;

    private isTransitioning: boolean = false;


    // ========================================
    // CONSTRUCTOR
    // ========================================

    constructor(scene: SceneElements) {

        this.scene = scene;
    }


    // ========================================
    // CURRENT ROOM
    // ========================================

    public getCurrentRoom(): RoomId | null {

        return this.currentRoom;
    }


    // ========================================
    // PREVIOUS ROOM
    // ========================================

    public getPreviousRoom(): RoomId | null {

        return this.previousRoom;
    }


    // ========================================
    // TRANSITION STATUS
    // ========================================

    public getTransitionStatus(): boolean {

        return this.isTransitioning;
    }


    // ========================================
    // NAVIGATE TO ROOM
    // ========================================

    public async goTo(roomId: RoomId): Promise<void> {

        // Prevent conflicting transitions
        if (this.isTransitioning) {
            return;
        }


        // Prevent reloading the current room
        if (this.currentRoom === roomId) {
            return;
        }


        // Determine whether this is the first load
        const isFirstLoad = this.currentRoom === null;


        // Lock navigation
        this.isTransitioning = true;

        this.scene.container.classList.add(
            'is-transitioning'
        );

        this.scene.container.setAttribute(
            'aria-busy',
            'true'
        );

        this.setInteractionEnabled(false);


        try {

            // Fade out the previous room
            if (!isFirstLoad) {

                await this.fadeOut();

            }


            // Clear previous environment
            this.clearScene();


            // Reset camera position
            this.resetCamera();


            // Retrieve destination room
            const room = rooms[roomId];


            // Render destination room
            renderRoom(
                this.scene,
                room,
                (destination) => {

                    void this.goTo(destination);

                }
            );


            // Update room history
            this.previousRoom = this.currentRoom;

            this.currentRoom = roomId;


            // Fade in the new room
            if (!isFirstLoad) {

                await this.fadeIn();

            }


            // Development logging
            console.log(
                `Entered room: ${room.title}`
            );

            console.log(
                `Previous room: ${this.previousRoom ?? 'None'}`
            );

        } finally {

            // Ensure the overlay is removed
            this.scene.overlay.classList.remove(
                'is-active'
            );


            // Unlock navigation
            this.isTransitioning = false;

            this.scene.container.classList.remove(
                'is-transitioning'
            );

            this.scene.container.removeAttribute(
                'aria-busy'
            );

            this.setInteractionEnabled(true);


            // Restore keyboard focus
            if (!isFirstLoad) {

                this.focusRoomTitle();

            }
        }
    }


    // ========================================
    // RETURN TO PREVIOUS ROOM
    // ========================================

    public async goBack(): Promise<void> {

        if (this.previousRoom === null) {
            return;
        }

        await this.goTo(this.previousRoom);
    }


    // ========================================
    // CLEAR CURRENT SCENE
    // ========================================

    private clearScene(): void {

        // Reset background classes
        this.scene.background.className =
            'scene-layer scene-background';


        // Remove previous room elements
        this.scene.background.replaceChildren();

        this.scene.furniture.replaceChildren();

        this.scene.objects.replaceChildren();

        this.scene.avatar.replaceChildren();

        this.scene.dialogue.replaceChildren();

        this.scene.navigation.replaceChildren();

        this.scene.modal.replaceChildren();
    }


    // ========================================
    // RESET CAMERA
    // ========================================

    private resetCamera(): void {

        const camera = this.scene.camera;


        // Temporarily disable camera animation
        camera.classList.add('is-resetting');


        // Remove previous zoom
        camera.classList.remove('is-zoomed');


        // Remove inline camera positioning
        camera.style.removeProperty('transform');

        camera.style.removeProperty('transform-origin');


        // Apply reset before restoring transitions
        void camera.offsetWidth;


        // Restore normal camera transitions
        camera.classList.remove('is-resetting');
    }


    // ========================================
    // FADE OUT
    // ========================================

    private async fadeOut(): Promise<void> {

        this.scene.overlay.classList.add('is-active');

        await this.waitForOverlayTransition();
    }


    // ========================================
    // FADE IN
    // ========================================

    private async fadeIn(): Promise<void> {

        this.scene.overlay.classList.remove('is-active');

        await this.waitForOverlayTransition();
    }


    // ========================================
    // WAIT FOR TRANSITION
    // ========================================

    private async waitForOverlayTransition(): Promise<void> {

        const animations =
            this.scene.overlay.getAnimations();


        await Promise.allSettled(

            animations.map(
                animation => animation.finished
            )

        );
    }


    // ========================================
    // ENABLE OR DISABLE INTERACTION
    // ========================================

    private setInteractionEnabled(
        enabled: boolean
    ): void {

        this.scene.camera.inert = !enabled;

        this.scene.dialogue.inert = !enabled;

        this.scene.navigation.inert = !enabled;

        this.scene.modal.inert = !enabled;
    }


    // ========================================
    // KEYBOARD ACCESSIBILITY
    // ========================================

    private focusRoomTitle(): void {

        const title =
            this.scene.objects.querySelector<HTMLElement>(
                '.room-title'
            );

        title?.focus({
            preventScroll: true
        });
    }
}