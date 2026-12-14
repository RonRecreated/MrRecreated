import type { SceneElements } from '../types/scene';

import { playDoorbell } from '../systems/audio';


// ========================================
// ENTRANCE TIMING
// ========================================

const entranceTiming = {

    greetingDelay: 500,

    greetingDuration: 3000,

    greetingFade: 500,

    officePreview: 700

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


    if (!doorbell || !greeting || doors.length !== 2) {

        throw new Error(
            'Required entrance elements were not found.'
        );
    }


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
        // OPEN THE DOORS
        // ========================================

        entrance.classList.add('is-opening');


        // Wait for both door animations
        const animations = Array.from(doors)
            .flatMap(door => door.getAnimations());

        await Promise.allSettled(

            animations.map(animation => animation.finished)

        );


        if (!isEntranceActive()) {
            return;
        }


        // Mark the doors as fully opened
        entrance.classList.add('is-open');


        // Briefly reveal the office interior
        await delay(entranceTiming.officePreview);

        if (!isEntranceActive()) {
            return;
        }


        // ========================================
        // ENTER MAIN OFFICE
        // ========================================

        window.location.hash = 'office';

    });
}