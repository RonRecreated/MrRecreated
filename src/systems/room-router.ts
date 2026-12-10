import { rooms } from '../data/rooms';
import type { RoomId } from '../types/room';
import type { SceneManager } from './scene-manager';

function isRoomId(value: string): value is RoomId {
    return Object.prototype.hasOwnProperty.call(rooms, value);
}

function readRoomFromUrl(): RoomId {
    const id = window.location.hash.slice(1);

    if (id === '') {
        return 'entrance';
    }

    if (isRoomId(id)) {
        return id;
    }

    // Correct an unknown room without adding another Back entry.
    const url = new URL(window.location.href);
    url.hash = '';
    window.history.replaceState(window.history.state, '', url);

    return 'entrance';
}

export function startRoomRouter(
    manager: SceneManager,
    onRoomShown: (room: RoomId) => void
): void {
    let syncing = false;

    async function syncRoom(): Promise<void> {
        if (syncing) return;

        syncing = true;

        try {
            let destination = readRoomFromUrl();

            while (manager.getCurrentRoom() !== destination) {
                await manager.goTo(destination);
                onRoomShown(destination);

                // Back or Forward may have changed the URL during the fade.
                destination = readRoomFromUrl();
            }
        } finally {
            syncing = false;
        }
    }

    const syncFromBrowser = () => {
        void syncRoom().catch((error: unknown) => {
            console.error('Unable to display the requested room.', error);
        });
    };

    window.addEventListener('hashchange', syncFromBrowser);
    syncFromBrowser();
}