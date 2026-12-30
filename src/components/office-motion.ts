import '../styles/office-motion.css';

export function mountOfficeMotion(office: HTMLElement): void {
    const room = office.querySelector<HTMLElement>('.office-environment');
    const character = office.querySelector<HTMLElement>('.avatar-character');
    const kiosk = office.querySelector<HTMLElement>('.office-kiosk');
    if (!room || !character || !kiosk || kiosk.querySelector('.app-display')) return;

    const pose = new Image();
    pose.className = 'presenting-pose';
    pose.alt = '';
    pose.draggable = false;
    pose.addEventListener('load', () => pose.classList.add('loaded'), { once: true });
    pose.src = '/images/avatar/mr-recreated-presenting.png';
    character.append(pose);

    const display = document.createElement('span');
    display.className = 'app-display';
    display.setAttribute('aria-hidden', 'true');
    display.innerHTML = `
        <span class="display-title">Explore<br>my apps</span>`;
    kiosk.prepend(display);

    const lighting = document.createElement('div');
    lighting.className = 'office-light';
    lighting.setAttribute('aria-hidden', 'true');
    room.prepend(lighting);

    // Events belong to this room and disappear with it during scene cleanup.
    const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    function reset(): void {

        if (!room) {
            return;
        }

        room.style.removeProperty('--office-x');
        room.style.removeProperty('--office-y');
    }

    room.addEventListener('pointermove', event => {
        if (!motion.matches || event.pointerType === 'touch' ||
            room.querySelector('.guide-panel:not([hidden])')) {
            reset();
            return;
        }
        const bounds = room.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        room.style.setProperty('--office-x', (x * 2).toFixed(3));
        room.style.setProperty('--office-y', (y * 2).toFixed(3));
    });
    room.addEventListener('pointerleave', reset);
    room.addEventListener('pointercancel', reset);
    room.addEventListener('focusin', reset);
}
