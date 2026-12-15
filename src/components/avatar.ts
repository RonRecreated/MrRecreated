// ========================================
// AVATAR CONFIGURATION
// ========================================

export interface AvatarOptions {

    image?: string;

    name?: string;
}


// ========================================
// CREATE MR. RECREATED AVATAR
// ========================================

export function createAvatar(
    options: AvatarOptions = {}
): HTMLDivElement {

    // Default avatar settings
    const imageSource =
        options.image ??
        '/images/avatar/mr-recreated-standing.png';

    const avatarName =
        options.name ?? 'Mr. Recreated';


    // ========================================
    // AVATAR CONTAINER
    // ========================================

    const avatar = document.createElement('div');

    avatar.classList.add('avatar');


    // ========================================
    // GROUND SHADOW
    // ========================================

    const shadow = document.createElement('div');

    shadow.classList.add('avatar-shadow');

    shadow.setAttribute('aria-hidden', 'true');


    // ========================================
    // CHARACTER CONTAINER
    // ========================================

    const character = document.createElement('div');

    character.classList.add('avatar-character');


    // ========================================
    // AVATAR IMAGE
    // ========================================

    const image = document.createElement('img');

    image.classList.add('avatar-image');

    image.alt = avatarName;

    image.draggable = false;

    image.decoding = 'async';


    // ========================================
    // IMAGE LOADED
    // ========================================

    image.addEventListener('load', () => {

        avatar.classList.add('is-ready');

    });


    // ========================================
    // IMAGE ERROR
    // ========================================

    image.addEventListener('error', () => {

        console.error(
            'Unable to load avatar image:',
            imageSource
        );

        avatar.remove();

    });


    // Load image
    image.src = imageSource;


    // ========================================
    // ASSEMBLE AVATAR
    // ========================================

    character.append(image);

    avatar.append(
        shadow,
        character
    );


    return avatar;
}