// GLOBAL STYLES

import './styles/variables.css';
import './styles/global.css';
import './styles/components.css';
import './styles/scenes.css';
import './styles/rooms.css';
import './styles/navigation.css';
import './styles/responsive.css';
import './styles/entrance.css';
import './styles/office.css';
import './styles/avatar.css';
import './styles/environment.css';


// COMPONENTS

import { createScene } from './components/scene';
import { createOfficeNavigation } from './components/office-navigation';


// SYSTEMS

import { SceneManager } from './systems/scene-manager';
import { startRoomRouter } from './systems/room-router';


// APPLICATION INITIALIZATION

const app = document.querySelector<HTMLElement>('#app');

if (!app) {
    throw new Error('Application container was not found.');
}


// CREATE SCENE

const scene = createScene();

const directory = createOfficeNavigation();

// INITIALIZE SCENE MANAGER

const manager = new SceneManager(scene);

app.classList.add('office-layout');
app.replaceChildren(directory.element,scene.container);


// LOAD INITIAL ROOM

startRoomRouter(manager, directory.setCurrentRoom);