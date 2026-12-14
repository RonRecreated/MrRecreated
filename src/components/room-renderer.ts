import { renderEntrance } from './entrance';

import type { SceneElements } from '../types/scene';

import type { Room } from '../types/room';

import { renderOffice } from './office';


// ========================================
// ROOM RENDERER
// ========================================

export function renderRoom(
    scene: SceneElements,
    room: Room
): void {

    // Update browser title
    document.title = room.id === 'entrance'
        ? 'Mr. Recreated | Creating With Purpose'
        : `${room.title} | Mr. Recreated`;


    // Update accessibility information
    scene.container.setAttribute(
        'aria-label',
        room.title
    );


    // Set active room identifier
    scene.container.dataset.room = room.id;


    // Apply room background
    scene.background.classList.add(
        room.backgroundClass
    );

    // PHOTOREALISTIC ENTRANCE

    if (room.id === 'entrance') {

        renderEntrance(scene);

        return;
    }

    // PHOTOREALISTIC MAIN OFFICE

    if (room.id === 'office') {

        renderOffice(scene);

        return;
    }

    // Create room content container
    const content = document.createElement('div');

    content.classList.add('room-content');


    // ========================================
    // ROOM NUMBER
    // ========================================

    const number = document.createElement('p');

    number.classList.add('room-number');

    number.textContent = `Room ${room.number}`;

    content.append(number);


    // ========================================
    // ROOM TITLE
    // ========================================

    const title = document.createElement('h1');

    title.classList.add('room-title');

    title.textContent = room.title;

    title.tabIndex = -1;

    content.append(title);


    // ========================================
    // DECORATIVE DIVIDER
    // ========================================

    const divider = document.createElement('div');

    divider.classList.add('gold-divider');

    divider.setAttribute('aria-hidden', 'true');

    content.append(divider);


    // ========================================
    // ROOM SUBTITLE
    // ========================================

    const subtitle = document.createElement('p');

    subtitle.classList.add('room-subtitle');

    subtitle.textContent = room.subtitle;

    content.append(subtitle);


    // ========================================
    // ROOM DESCRIPTION
    // ========================================

    const description = document.createElement('p');

    description.classList.add('room-description');

    description.textContent = room.description;

    content.append(description);


    // TEMPORARY AVATAR GREETING

    if (room.greeting) {

        const greeting = document.createElement('div');

        greeting.classList.add('room-greeting');


        const name = document.createElement('span');

        name.classList.add('room-greeting-name');

        name.textContent = 'Mr. Recreated';


        const message = document.createElement('p');

        message.classList.add('room-greeting-message');

        message.textContent = room.greeting;


        greeting.append(name, message);

        content.append(greeting);
    }


    // ========================================
    // ROOM NAVIGATION ACTIONS
    // ========================================

    const actions = document.createElement('div');

    actions.classList.add('room-actions');


    for (const action of room.actions) {
        const link = document.createElement('a');

        link.href = `#${action.destination}`;
        link.textContent = action.label;
        link.classList.add('btn', 'btn-secondary');

        actions.append(link);
    }


    content.append(actions);


    // Add completed content to the scene
    scene.objects.append(content);
}