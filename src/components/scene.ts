import type { SceneElements } from '../types/scene';


// ========================================
// CREATE A SCENE LAYER
// ========================================

function createLayer(
    className: string
): HTMLDivElement {

    const layer = document.createElement('div');

    layer.classList.add('scene-layer', className);

    return layer;
}


// ========================================
// CREATE THE SCENE
// ========================================

export function createScene(): SceneElements {

    // Main scene container
    const container = document.createElement('section');

    container.classList.add('scene');


    // Camera
    const camera = document.createElement('div');

    camera.classList.add('scene-camera');


    // Physical environment layers
    const background = createLayer('scene-background');

    const furniture = createLayer('scene-furniture');

    const objects = createLayer('scene-objects');

    const avatar = createLayer('scene-avatar');


    // Decorative layers
    background.setAttribute('aria-hidden', 'true');

    furniture.setAttribute('aria-hidden', 'true');


    // Interface layers
    const dialogue = createLayer('scene-dialogue');

    const overlay = createLayer('scene-overlay');

    const modal = createLayer('scene-modal');


    // Navigation
    const navigation = document.createElement('nav');

    navigation.classList.add(
        'scene-layer',
        'scene-navigation'
    );

    navigation.setAttribute(
        'aria-label',
        'Office navigation'
    );


    // Assemble camera environment
    camera.append(
        background,
        furniture,
        objects,
        avatar
    );


    // Assemble complete scene
    container.append(
        camera,
        dialogue,
        navigation,
        overlay,
        modal
    );


    // Return references to every scene element
    return {
        container,
        camera,
        background,
        furniture,
        objects,
        avatar,
        dialogue,
        navigation,
        overlay,
        modal
    };
}