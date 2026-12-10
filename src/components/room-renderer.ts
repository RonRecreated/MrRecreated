import type { SceneElements } from '../types/scene';

import type { Room, RoomId } from '../types/room';


// ========================================
// ROOM RENDERER
// ========================================

export function renderRoom(
    scene: SceneElements,
    room: Room,
    onNavigate: (destination: RoomId) => void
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


    // Create room content container
    const content = document.createElement('div');

    content.classList.add('room-content');


    // ========================================
    // ROOM NUMBER
    // ========================================

    const number = document.createElement('p');

    number.classList.add('room-number');

    number.textContent = room.id === 'entrance'
        ? 'Welcome to'
        : `Room ${room.number}`;

    content.append(number);


    // ========================================
    // ROOM TITLE
    // ========================================

    const title = document.createElement('h1');

    title.classList.add('room-title');

    title.textContent = room.title;

    title.tabIndex = -1;

    if (room.id === 'entrance') {
        title.classList.add('room-entrance-title');
    }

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


    // ========================================
    // TEMPORARY ENTRANCE DOORS
    // ========================================

    if (room.id === 'entrance') {

        const doors = document.createElement('div');

        doors.classList.add('entrance-doors');

        doors.setAttribute('aria-hidden', 'true');

        doors.innerHTML = `
            <div class="entrance-door entrance-door-left">
            </div>

            <div class="entrance-door entrance-door-right">
            </div>
        `;

        content.append(doors);
    }


    // ========================================
    // TEMPORARY AVATAR GREETING
    // ========================================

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


    room.actions.forEach((action) => {

        const button = document.createElement('button');

        button.type = 'button';

        button.classList.add('btn');


        if (room.id === 'entrance') {

            button.classList.add('btn-primary');

        } else {

            button.classList.add('btn-secondary');

        }


        button.textContent = action.label;


        // Request navigation
        button.addEventListener('click', () => {

            onNavigate(action.destination);

        });


        actions.append(button);

    });


    content.append(actions);


    // Add completed content to the scene
    scene.objects.append(content);
}