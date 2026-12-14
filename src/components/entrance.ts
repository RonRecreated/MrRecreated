import type { SceneElements } from '../types/scene';

import { playDoorbell } from '../systems/audio';

import { Camera } from '../systems/camera';


// ========================================
// ENTRANCE TIMING
// ========================================

const entranceTiming = {

    greetingDelay: 500,

    greetingDuration: 3000,

    greetingFade: 500,

    cameraDelay: 800,

    cameraDuration: 2400,

    cameraZoom: 1.2

};


// ========================================
// DELAY HELPER
// ========================================

function delay(milliseconds: number): Promise<void> {

    return new Promise((resolve) => {

        window.setTimeout(resolve, milliseconds);

    });
}


// ========================================
// CREATE OFFICE ENTRANCE
// ========================================

export function renderEntrance(
    scene: SceneElements
): void {

    const entrance = document.createElement('div');

    entrance.classList.add('office-entrance');


    entrance.innerHTML = `

        <div class="entrance-environment">

            <!-- Office background -->

            <picture class="entrance-picture">

                <source
                    media="(orientation: portrait)"
                    srcset="/images/entrance/entrance-mobile.png"
                />

                <img
                    src="/images/entrance/entrance-desktop.png"
                    alt="Mr. Recreated executive office entrance"
                    fetchpriority="high"
                    draggable="false"
                />

            </picture>


            <!-- Double doors -->

            <div class="office-doorway" aria-hidden="true">

                <div class="office-door office-door-left">

                    <img
                        src="/images/entrance/door-left.png"
                        alt=""
                        draggable="false"
                    />

                </div>

                <div class="office-door office-door-right">

                    <img
                        src="/images/entrance/door-left.png"
                        alt=""
                        draggable="false"
                    />

                </div>

            </div>


            <!-- Doorbell -->

            <button
                type="button"
                class="office-doorbell"
                aria-label="Ring the doorbell"
            >

                <span class="doorbell-pulse"></span>

                <span class="doorbell-indicator">
                    Ring the doorbell
                </span>

            </button>

        </div>


        <!-- Welcome message -->

        <div
            class="entrance-greeting"
            role="status"
            aria-live="polite"
        ></div>

    `;


    scene.objects.append(entrance);


    // ========================================
    // ELEMENT REFERENCES
    // ========================================

    const doorbell =
        entrance.querySelector<HTMLButtonElement>(
            '.office-doorbell'
        );

    const greeting =
        entrance.querySelector<HTMLDivElement>(
            '.entrance-greeting'
        );

    const doors =
        entrance.querySelectorAll<HTMLElement>(
            '.office-door'
        );
    
    const environment =
        entrance.querySelector<HTMLElement>(
            '.entrance-environment'
        );

    const doorway =
        entrance.querySelector<HTMLElement>(
            '.office-doorway'
        );


    if (!doorbell || !greeting || !environment || !doorway || doors.length !== 2) {

        throw new Error(
            'Required entrance elements were not found.'
        );
    }

    // INITIALIZE CAMERA

    const camera = new Camera(environment, entrance);


    // ========================================
    // VERIFY ACTIVE ENTRANCE
    // ========================================

    function isEntranceActive(): boolean {

        return (
            entrance.isConnected &&
            scene.container.dataset.room === 'entrance' &&
            !scene.container.hasAttribute('aria-busy') &&
            (
                window.location.hash === '' ||
                window.location.hash === '#entrance'
            )
        );
    }


    // ========================================
    // DOORBELL INTERACTION
    // ========================================

    doorbell.addEventListener('click', async () => {

        // Prevent repeated activation
        if (doorbell.disabled) {
            return;
        }

        doorbell.disabled = true;

        entrance.classList.add('has-rung');


        // Play doorbell sound
        void playDoorbell();


        // Wait before displaying greeting
        await delay(entranceTiming.greetingDelay);

        if (!isEntranceActive()) {
            return;
        }


        // Display welcome message
        greeting.innerHTML = `

            <strong>Mr. Recreated</strong>

            <p>
                Welcome! I'm glad you stopped by.
                Come on in!
            </p>

        `;

        greeting.classList.add('is-visible');


        // Allow visitor to read the message
        await delay(entranceTiming.greetingDuration);

        if (!isEntranceActive()) {
            return;
        }


        // Hide welcome message
        greeting.classList.remove('is-visible');

        await delay(entranceTiming.greetingFade);

        if (!isEntranceActive()) {
            return;
        }


        // ========================================
        // BEGIN ENTRANCE SEQUENCE
        // ========================================

        entrance.classList.add('is-opening');

        entrance.classList.add('is-entering');


        // ========================================
        // COLLECT DOOR ANIMATIONS
        // ========================================

        const doorAnimations = Array.from(doors)
            .flatMap(door => door.getAnimations());


        // ========================================
        // START CAMERA MOVEMENT
        // ========================================

        const cameraMovement = camera.moveTo(
            doorway,
            {
                duration: entranceTiming.cameraDuration,

                delay: entranceTiming.cameraDelay,

                zoomMultiplier: entranceTiming.cameraZoom,

                easing: 'cubic-bezier(0.45, 0, 0.2, 1)'
            }
        );


        // ========================================
        // WAIT FOR THE DOORS
        // ========================================

        await Promise.allSettled(

            doorAnimations.map(
                animation => animation.finished
            )

        );


        if (!isEntranceActive()) {

            camera.reset();

            return;
        }


        // Both doors are now open
        entrance.classList.add('is-open');


        // ========================================
        // WAIT FOR CAMERA TO ARRIVE
        // ========================================

        await cameraMovement;


        if (!isEntranceActive()) {

            camera.reset();

            return;
        }


        // ========================================
        // ENTER THE MAIN OFFICE
        // ========================================

        window.location.hash = 'office';

    });
}