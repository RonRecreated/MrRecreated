import type { SceneElements } from '../types/scene';

import type { RoomId } from '../types/room';

import { rooms } from '../data/rooms';

import { createAvatar } from './avatar';

import { mountOfficeGuide } from './office-guide';

import { mountOfficeMotion } from './office-motion';


// ========================================
// OFFICE INTERACTIVE OBJECT
// ========================================

interface OfficeObject {

    id: string;

    destination: RoomId;

    mobileLabel: string;
}


// ========================================
// INTERACTIVE OFFICE OBJECTS
// ========================================

const officeObjects: OfficeObject[] = [

    {
        id: 'bookshelf',
        destination: 'library',
        mobileLabel: 'Library'
    },

    {
        id: 'artwork',
        destination: 'innovation',
        mobileLabel: 'Innovation'
    },

    {
        id: 'desk',
        destination: 'about',
        mobileLabel: 'Personal Study'
    },

    {
        id: 'kiosk',
        destination: 'apps',
        mobileLabel: 'Apps'
    }

];


// ========================================
// RENDER MAIN OFFICE
// ========================================

export function renderOffice(
    scene: SceneElements
): void {

    const office = document.createElement('div');

    office.classList.add('main-office');


    office.innerHTML = `

        <h1
            class="room-title office-accessible-title"
            tabindex="-1"
        >
            Main Office
        </h1>


        <div class="office-environment">

            <!-- Office background -->

            <picture class="office-picture">

                <source
                    media="(orientation: portrait)"
                    srcset="/images/rooms/office-mobile.png"
                />

                <img
                    src="/images/rooms/office-desktop.png"
                    alt=""
                    fetchpriority="high"
                    draggable="false"
                />

            </picture>


            <!-- Interactive objects -->

            <div class="office-interactions"></div>


            <!-- Mr. Recreated avatar -->

            <div class="office-host"></div>

        </div>

    `;


    scene.objects.append(office);

    // INITIALIZE MR. RECREATED AVATAR

    const host =
        office.querySelector<HTMLDivElement>(
            '.office-host'
        );


    if (!host) {

        throw new Error(
            'Office avatar container was not found.'
        );
    }


    // Create the avatar
    const avatar = createAvatar();


    // Display avatar in the office
    host.append(avatar);


    // ========================================
    // LOCATE INTERACTION LAYER
    // ========================================

    const interactions =
        office.querySelector<HTMLDivElement>(
            '.office-interactions'
        );


    if (!interactions) {

        throw new Error(
            'Office interaction layer was not found.'
        );
    }


    // ========================================
    // CREATE INTERACTIVE DESTINATIONS
    // ========================================

    officeObjects.forEach((item) => {

        const destination = rooms[item.destination];


        const link = document.createElement('a');

        link.classList.add(
            'office-hotspot',
            `office-${item.id}`
        );

        link.href = `#${item.destination}`;

        link.setAttribute(
            'aria-label',
            destination.title
        );


        // Illuminated indicator

        const indicator = document.createElement('span');

        indicator.classList.add('hotspot-indicator');

        indicator.setAttribute('aria-hidden', 'true');


        // Destination label

        const label = document.createElement('span');

        label.classList.add('hotspot-label');


        // Desktop label

        const desktopLabel =
            document.createElement('span');

        desktopLabel.classList.add(
            'hotspot-label-desktop'
        );

        desktopLabel.textContent = destination.title;


        // Mobile label

        const mobileLabel =
            document.createElement('span');

        mobileLabel.classList.add(
            'hotspot-label-mobile'
        );

        mobileLabel.textContent = item.mobileLabel;


        label.append(
            desktopLabel,
            mobileLabel
        );


        link.append(
            indicator,
            label
        );


                interactions.append(link);

    });


    // INITIALIZE INTERACTIVE OFFICE GUIDE

    mountOfficeGuide(office);

    // Initialize environmental movement
    mountOfficeMotion(office);

}