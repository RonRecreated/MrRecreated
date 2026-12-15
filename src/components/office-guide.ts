import '../styles/office-guide.css';

const stops = [
    {
        id: 'apps', title: 'App Showroom', choice: 'Show me your creations',
        text: 'The kiosk on your right leads to the App Showroom. There, you will find all of the apps that I have made.'
    },
    {
        id: 'about', title: 'Personal Study', choice: 'Tell me about yourself',
        text: 'My desk will tell you about me, Mr. Recreated, and the inspiration behind my name.'
    },
    {
        id: 'library', title: 'Inspiration Library', choice: 'Tell me about your faith',
        text: 'The bookshelf on your left is my library. You will find what inspires me. Hopefully , it will inspire you too.',
        verse: '“I am crucified with Christ: nevertheless I live; yet not I, but Christ liveth in me: and the life which I now live in the flesh I live by the faith of the Son of God, who loved me, and gave Himself for me.”',
        reference: 'Galatians 2:20 · KJV'
    },
    {
        id: 'innovation', title: 'Innovation Room', choice: 'What are you working on?',
        text: 'The blue drawing on the wall is my Innovation Space. This is where I\'ll share previews of what I am working on.'
    }
] as const;

let greeted = false;
let pausedStop: number | undefined;

function welcomeMessage(): string {
    try {
        const key = 'mrrecreated.office.visited';
        const returning = localStorage.getItem(key) === 'yes';
        localStorage.setItem(key, 'yes');
        if (returning) return 'Welcome back! Would you like a tour or a moment of encouragement?';
    } catch {
        // The conversation also works when browser storage is disabled.
    }
    return 'Welcome to my office! What would you like to explore?';
}

export function mountOfficeGuide(office: HTMLElement): void {
    const avatar = office.querySelector<HTMLElement>('.avatar');
    const environment = office.querySelector<HTMLElement>('.office-environment');
    if (!avatar || !environment) return;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'guide-trigger';
    trigger.setAttribute('aria-controls', 'office-conversation');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = '<span>Talk to Mr. Recreated</span>';
    // Anchor to the avatar's position without inheriting its loading opacity.
    avatar.after(trigger);

    const panel = document.createElement('section');
    panel.id = 'office-conversation';
    panel.className = 'guide-panel';
    panel.hidden = true;
    panel.setAttribute('aria-label', 'Conversation with Mr. Recreated');
    panel.innerHTML = `
        <header>Mr. Recreated<button type="button" aria-label="Close conversation">×</button></header>
        <div class="guide-copy" tabindex="-1" aria-live="polite" aria-atomic="true"></div>
        <div class="guide-actions"></div>`;
    environment.append(panel);

    const copy = panel.querySelector<HTMLElement>('.guide-copy')!;
    const actions = panel.querySelector<HTMLElement>('.guide-actions')!;
    let highlight: Element | null = null;

    function clearHighlight() {
        highlight?.classList.remove('guide-highlight');
        highlight = null;
    }

    function close() {
        clearHighlight();
        panel.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
        trigger.focus({ preventScroll: true });
    }

    function show(message: string, focus = true) {
        clearHighlight();
        panel.hidden = false;
        trigger.setAttribute('aria-expanded', 'true');
        copy.textContent = message;
        actions.replaceChildren();
        panel.scrollTop = 0;
        if (focus) copy.focus({ preventScroll: true });
    }

    function action(label: string, handle: () => void) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.onclick = handle;
        actions.append(button);
    }

    function welcome() {
        show(welcomeMessage(), false);
        action('Take the tour', () => visit(0, true));
        action('Ask me a question', menu);
        action('I’ll look around', close);
    }

    function menu() {
        show('What would you like to know?');
        if (pausedStop !== undefined) {
            action('Resume tour', () => visit(pausedStop ?? 0, true));
        }
        action('Take the tour', () => visit(0, true));
        stops.forEach((stop, index) => action(stop.choice, () => visit(index, false)));
        action('I’ll look around', close);
    }

    function visit(index: number, touring: boolean) {
        const stop = stops[index];
        if (!stop) return;
        if (touring) pausedStop = index;
        show(stop.text);
        const title = document.createElement('strong');
        title.textContent = touring
            ? `${index + 1} of ${stops.length} · ${stop.title}`
            : stop.title;
        copy.prepend(title);
        if ('verse' in stop) {
            const quote = document.createElement('blockquote');
            quote.textContent = stop.verse;
            const source = document.createElement('cite');
            source.textContent = stop.reference;
            copy.append(quote, source);
        }
        highlight = office.querySelector(`.office-hotspot[href="#${stop.id}"]`);
        highlight?.classList.add('guide-highlight');

        const link = document.createElement('a');
        link.href = '#' + stop.id;
        link.textContent = 'Visit ' + stop.title;
        actions.append(link);

        if (touring) {
            if (index > 0) action('Previous', () => visit(index - 1, true));
            if (index + 1 < stops.length) {
                action('Next stop', () => visit(index + 1, true));
            } else {
                action('Finish tour', () => {
                    pausedStop = undefined;
                    show('Thanks for joining me! You can explore any of the four rooms or ask me a question.');
                    action('Ask me a question', menu);
                    action('Explore on my own', close);
                });
            }
            action('Pause tour', close);
        } else {
            action('More questions', menu);
        }
    }

    trigger.onclick = () => panel.hidden ? menu() : close();
    panel.querySelector('button')!.onclick = close;
    office.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !panel.hidden) close();
    });
    if (!greeted) {
        greeted = true;
        welcome();
    }
}
