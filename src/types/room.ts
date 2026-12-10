// ========================================
// ROOM IDENTIFIERS
// ========================================

export type RoomId =
    | 'entrance'
    | 'office'
    | 'apps'
    | 'library'
    | 'innovation'
    | 'about';


// ========================================
// ROOM ACTION
// ========================================

export interface RoomAction {
    label: string;
    destination: RoomId;
}


// ========================================
// ROOM CONFIGURATION
// ========================================

export interface Room {
    id: RoomId;

    number: string;

    title: string;

    subtitle: string;

    description: string;

    greeting: string;

    backgroundClass: string;

    actions: RoomAction[];
}