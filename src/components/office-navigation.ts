import { rooms } from '../data/rooms';

import type { RoomId } from '../types/room';


// ========================================
// MOBILE NAVIGATION LABELS
// ========================================

const mobileLabels: Record<
    Exclude<RoomId, 'entrance'>,
    string
> = {
    office: 'Office',
    apps: 'Apps',
    library: 'Library',
    innovation: 'Innovation',
    about: 'About'
};


// ========================================
// CREATE OFFICE NAVIGATION
// ========================================

export function createOfficeNavigation() {

    const element = document.createElement('nav');

    element.className = 'office-directory';

    element.setAttribute(
        'aria-label',
        'Office directory'
    );

    element.hidden = true;


    const links = new Map<RoomId, HTMLAnchorElement>();


    for (const room of Object.values(rooms)) {

        if (room.id === 'entrance') {
            continue;
        }


        // Create navigation link
        const link = document.createElement('a');

        link.href = `#${room.id}`;

        link.setAttribute('aria-label', room.title);


        // Desktop label
        const desktopLabel =
            document.createElement('span');

        desktopLabel.className = 'nav-label-desktop';

        desktopLabel.textContent = room.title;


        // Mobile label
        const mobileLabel =
            document.createElement('span');

        mobileLabel.className = 'nav-label-mobile';

        mobileLabel.textContent = mobileLabels[room.id];


        // Assemble navigation link
        link.append(
            desktopLabel,
            mobileLabel
        );

        element.append(link);

        links.set(room.id, link);
    }


    // ========================================
    // UPDATE ACTIVE ROOM
    // ========================================

    function setCurrentRoom(roomId: RoomId): void {

        element.hidden = roomId === 'entrance';


        for (const [id, link] of links) {

            if (id === roomId) {

                link.setAttribute(
                    'aria-current',
                    'page'
                );

            } else {

                link.removeAttribute('aria-current');

            }
        }


        // Keep the active room visible
        const activeLink = links.get(roomId);

        activeLink?.scrollIntoView({
            behavior: 'instant',
            block: 'nearest',
            inline: 'nearest'
        });
    }


    return {
        element,
        setCurrentRoom
    };
}