
const chats = [
    ['avatar_les_gros_nullos_du_cul.jpg', 'Les gros nullos du cul', 'Appuyez 2x pour répondre'],
    ['avatar_tacha.jpg', 'Tacha', '2 nouveaux Chats · 1j'],
    ['avatar_victor.jpg', 'Victor', 'Appuyez 2x pour répondre'],
    ['avatar_fafy.jpg', 'Ma Fafy', 'Reçu · 3 sem.'],
    ['avatar_sam.jpg', 'Qui fait la fête ?', 'A réagi à un Chat · 5 sem.'],
    ['avatar_flo.jpg', 'Flooo', 'Reçu · 5 sem.'],
    ['avatar_ju.jpg', 'Julian Pomes', 'Toulouse, Département de la Haute-Garonne'],
    ['avatar_bastien.jpg', 'Bastien', 'Reçu · 10 sem.'],
    ['avatar_sam.jpg', 'Marine', 'Ouvert · 12 sem.']
];

const storyData = [
    ['story_tony.jpg', 'Tony'],
    ['story_lau.jpg', 'Lau’'],
    ['story_charly.jpg', 'Charly ChauV1'],
    ['story_emee.jpg', 'EMEE'],
    ['story_tony.jpg', 'Moi']
];

// --------------------------------
// SYSTEME DE FLAMMES
// --------------------------------

const STORAGE_KEY = 'flammeDemo_streaks';

let streaks = {};

try {
    streaks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
} catch (error) {
    streaks = {};
}

function saveStreaks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(streaks));
}

function renderChats() {
    document.getElementById('chatlist').innerHTML = chats.map((c, index) => {
        const hasStreak = Object.prototype.hasOwnProperty.call(streaks, index);

        return `
            <div class="chatrow">
                <img class="chatavatar" src="images/${c[0]}" alt="">
                
                <div class="chatmeta">
                    <div class="chatname">${c[1]}</div>
                    <div class="preview">${c[2]}</div>
                </div>

                <button class="streak-button" data-chat-index="${index}" aria-label="Gérer la flamme de ${c[1]}">
                    ${hasStreak ? `🔥 ${streaks[index]}` : '＋🔥'}
                </button>

                <div class="cameraico">
                    <img src="images/icons/camera2.png" alt="">
                </div>
            </div>
        `;
    }).join('');
}

renderChats();

// Fenêtre de gestion des flammes
const streakModal = document.createElement('div');
streakModal.className = 'streak-modal hidden';

streakModal.innerHTML = `
    <div class="streak-panel">
        <button class="streak-close" aria-label="Fermer">×</button>
        <div class="streak-fire">🔥</div>
        <h2 class="streak-title">Gérer la flamme</h2>
        <p class="streak-contact"></p>

        <label for="streakInput">Nombre de jours</label>
        <input id="streakInput" type="number" min="0" step="1" value="0">

        <button class="streak-save">Enregistrer</button>
        <button class="streak-delete">Supprimer la flamme</button>
    </div>
`;

document.body.appendChild(streakModal);

let selectedChatIndex = null;

function openStreakModal(index) {
    selectedChatIndex = index;

    const chat = chats[index];
    const input = document.getElementById('streakInput');

    document.querySelector('.streak-contact').textContent = chat[1];

    input.value = Object.prototype.hasOwnProperty.call(streaks, index)
        ? streaks[index]
        : 0;

    streakModal.classList.remove('hidden');
    input.focus();
    input.select();
}

function closeStreakModal() {
    streakModal.classList.add('hidden');
    selectedChatIndex = null;
}

document.getElementById('chatlist').addEventListener('click', event => {
    const button = event.target.closest('.streak-button');

    if (button) {
        openStreakModal(Number(button.dataset.chatIndex));
    }
});

document.querySelector('.streak-close').addEventListener('click', closeStreakModal);

streakModal.addEventListener('click', event => {
    if (event.target === streakModal) {
        closeStreakModal();
    }
});

document.querySelector('.streak-save').addEventListener('click', () => {
    if (selectedChatIndex === null) return;

    const input = document.getElementById('streakInput');
    const value = Number(input.value);

    if (!Number.isInteger(value) || value < 0) {
        alert('Entre un nombre entier positif.');
        return;
    }

    streaks[selectedChatIndex] = value;
    saveStreaks();
    renderChats();
    closeStreakModal();
});

document.querySelector('.streak-delete').addEventListener('click', () => {
    if (selectedChatIndex === null) return;

    delete streaks[selectedChatIndex];
    saveStreaks();
    renderChats();
    closeStreakModal();
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        closeStreakModal();
    }
});

// --------------------------------
// STORIES
// --------------------------------

document.getElementById('stories').innerHTML = storyData.map(s => `
    <div class="story">
        <div class="storyring">
            <img class="storypic" src="images/${s[0]}" alt="">
        </div>
        ${s[1]}
    </div>
`).join('');

// --------------------------------
// NAVIGATION
// --------------------------------

const screens = {
    chat: 'chatScreen',
    camera: 'cameraScreen',
    stories: 'storiesScreen'
};

document.querySelectorAll('.bottomnav button[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
        let tab = btn.dataset.tab;

        if (!screens[tab]) tab = 'chat';

        Object.values(screens).forEach(id => {
            document.getElementById(id).classList.add('hidden');
        });

        document.getElementById(screens[tab]).classList.remove('hidden');

        document.querySelectorAll('.bottomnav button').forEach(b => {
            b.classList.remove('active');
        });

        btn.classList.add('active');

        document.getElementById('pageTitle').textContent =
            tab === 'chat' ? 'Chat' :
            tab === 'stories' ? 'Stories' : '';
    });
});

document.querySelector('.avatar').addEventListener('click', () => {
    alert('Profil Flamme Démo');
});

document.querySelector('.compose').addEventListener('click', () => {
    alert('Nouveau chat (démo)');
});
