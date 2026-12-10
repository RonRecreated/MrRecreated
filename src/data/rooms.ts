import type { Room, RoomId } from '../types/room';


// ========================================
// OFFICE ROOMS
// ========================================

export const rooms: Record<RoomId, Room> = {

    // ------------------------------------
    // ROOM 00 - ENTRANCE
    // ------------------------------------

    entrance: {
        id: 'entrance',

        number: '00',

        title: 'Mr. Recreated',

        subtitle: 'Creating with purpose.',

        description:
            'Where faith, creativity, and technology come together to inspire meaningful transformation.',

        greeting: '',

        backgroundClass: 'room-entrance',

        actions: [
            {
                label: 'Enter My Office',
                destination: 'office'
            }
        ]
    },


    // ------------------------------------
    // ROOM 01 - MAIN OFFICE
    // ------------------------------------

    office: {
        id: 'office',

        number: '01',

        title: 'Main Office',

        subtitle: 'Welcome to my office.',

        description:
            'Explore my creations, discover inspirational content, and learn more about the person behind Mr. Recreated.',

        greeting:
            "Welcome! I'm Mr. Recreated. Feel free to look around. I'd love to show you what I've been creating.",

        backgroundClass: 'room-office',

        actions: [
            {
                label: 'App Showroom',
                destination: 'apps'
            },
            {
                label: 'Inspiration Library',
                destination: 'library'
            },
            {
                label: 'Innovation Room',
                destination: 'innovation'
            },
            {
                label: 'Personal Study',
                destination: 'about'
            }
        ]
    },


    // ------------------------------------
    // ROOM 02 - APP SHOWROOM
    // ------------------------------------

    apps: {
        id: 'apps',

        number: '02',

        title: 'App Showroom',

        subtitle: 'Technology with purpose.',

        description:
            'Discover applications designed to encourage intentional living, personal growth, and a deeper prayer life.',

        greeting:
            'Each application here was created with a meaningful purpose. Feel free to explore them.',

        backgroundClass: 'room-apps',

        actions: [
            {
                label: 'Return to Main Office',
                destination: 'office'
            }
        ]
    },


    // ------------------------------------
    // ROOM 03 - INSPIRATION LIBRARY
    // ------------------------------------

    library: {
        id: 'library',

        number: '03',

        title: 'Inspiration Library',

        subtitle: 'A moment of reflection.',

        description:
            'Discover biblical encouragement, inspirational messages, and content designed to strengthen your faith.',

        greeting:
            'Take a moment to slow down. Sometimes a single word of encouragement can change the direction of our day.',

        backgroundClass: 'room-library',

        actions: [
            {
                label: 'Return to Main Office',
                destination: 'office'
            }
        ]
    },


    // ------------------------------------
    // ROOM 04 - INNOVATION ROOM
    // ------------------------------------

    innovation: {
        id: 'innovation',

        number: '04',

        title: 'Innovation Room',

        subtitle: 'Something new is taking shape.',

        description:
            'Discover a glimpse of upcoming creations and ideas currently being explored.',

        greeting:
            "There are a few things I'm working on behind the scenes. I look forward to sharing them when the time is right.",

        backgroundClass: 'room-innovation',

        actions: [
            {
                label: 'Return to Main Office',
                destination: 'office'
            }
        ]
    },


    // ------------------------------------
    // ROOM 05 - PERSONAL STUDY
    // ------------------------------------

    about: {
        id: 'about',

        number: '05',

        title: 'Personal Study',

        subtitle: 'The person behind the creations.',

        description:
            'Learn more about my journey, my mission, and the inspiration behind Mr. Recreated.',

        greeting:
            'Faith, creativity, and technology are important parts of my journey. Let me share a little about myself.',

        backgroundClass: 'room-about',

        actions: [
            {
                label: 'Return to Main Office',
                destination: 'office'
            }
        ]
    }
};