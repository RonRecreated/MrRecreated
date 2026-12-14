import type { SceneElements } from '../types/scene';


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


    // Temporary doorbell interaction

    const doorbell =
        entrance.querySelector<HTMLButtonElement>(
            '.office-doorbell'
        );

    const greeting =
        entrance.querySelector<HTMLDivElement>(
            '.entrance-greeting'
        );


    doorbell?.addEventListener('click', () => {

        if (!greeting || doorbell.disabled) {
            return;
        }

        doorbell.disabled = true;

        entrance.classList.add('has-rung');

        greeting.innerHTML = `
            <strong>Mr. Recreated</strong>

            <p>
                Welcome! I'm glad you stopped by.
                Come on in!
            </p>
        `;

        greeting.classList.add('is-visible');


        // Temporary navigation until animation is added

        window.setTimeout(() => {

            if (
                entrance.isConnected &&
                !scene.container.hasAttribute('aria-busy')
            ) {
                window.location.hash = 'office';
            }

        }, 3000);

    });

}