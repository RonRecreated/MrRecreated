// ========================================
// AUDIO SYSTEM
// ========================================

let audioContext: AudioContext | null = null;


// ========================================
// CREATE A SINGLE CHIME NOTE
// ========================================

function playNote(
    context: AudioContext,
    frequency: number,
    startTime: number,
    duration: number,
    volume: number
): void {

    const oscillator = context.createOscillator();

    const gain = context.createGain();

    oscillator.type = 'sine';

    oscillator.frequency.setValueAtTime(
        frequency,
        startTime
    );


    // Gentle attack
    gain.gain.setValueAtTime(
        0.0001,
        startTime
    );

    gain.gain.exponentialRampToValueAtTime(
        volume,
        startTime + 0.015
    );


    // Natural decay
    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        startTime + duration
    );


    // Connect audio nodes
    oscillator.connect(gain);

    gain.connect(context.destination);


    // Play note
    oscillator.start(startTime);

    oscillator.stop(startTime + duration);


    // Clean up audio nodes
    oscillator.addEventListener('ended', () => {

        oscillator.disconnect();

        gain.disconnect();

    });
}


// ========================================
// PLAY DOORBELL
// ========================================

export async function playDoorbell(): Promise<void> {

    try {

        if (!audioContext || audioContext.state === 'closed') {

            audioContext = new AudioContext();

        }


        if (audioContext.state === 'suspended') {

            await audioContext.resume();

        }


        const context = audioContext;

        const now = context.currentTime;


        // First note - Ding
        playNote(context, 659.25, now, 1.5, 0.18);

        playNote(context, 1318.50, now, 0.8, 0.035);


        // Second note - Dong
        playNote(context, 523.25, now + 0.45, 1.8, 0.16);

        playNote(context, 1046.50, now + 0.45, 0.9, 0.03);

    } catch (error) {

        console.warn(
            'Unable to play the doorbell sound.',
            error
        );

    }
}