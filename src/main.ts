// ========================================
// GLOBAL STYLES
// ========================================

import './styles/variables.css';
import './styles/global.css';
import './styles/components.css';
import './styles/scenes.css';
import './styles/rooms.css';


// ========================================
// COMPONENTS
// ========================================

import { createScene } from './components/scene';


// ========================================
// SYSTEMS
// ========================================

import { SceneManager } from './systems/scene-manager';


// ========================================
// APPLICATION INITIALIZATION
// ========================================

const app = document.querySelector<HTMLElement>('#app');

if (!app) {
    throw new Error('Application container was not found.');
}


// ========================================
// CREATE SCENE
// ========================================

const scene = createScene();

app.replaceChildren(scene.container);


// ========================================
// INITIALIZE SCENE MANAGER
// ========================================

const sceneManager = new SceneManager(scene);


// ========================================
// LOAD INITIAL ROOM
// ========================================

void sceneManager.goTo('entrance');