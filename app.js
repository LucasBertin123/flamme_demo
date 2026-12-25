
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

// Nombre de jours de flammes par contact
// Mets null pour ne pas afficher de flamme.
const streaks = [
    null,   // Les gros nullos du cul
    363,   // Tacha
    null,  // Victor
    null, // Ma Fafy
    null,   // Qui fait la fête ?
    null,    // Flooo
    null, // Julian Pomes
    null,   // Bastien
    null  // Marine
];

const storyData = [
    ['story_tony.jpg', 'Tony'],
    ['story_lau.jpg', 'Lau’'],
    ['story_charly.jpg', 'Charly ChauV1'],
    ['story_emee.jpg', 'EMEE'],
    ['story_tony.jpg', 'Moi']
];

// Génération des discussions
document.getElementById('chatlist').innerHTML = chats.map((c, index) => `
    <div class="chatrow">
        <img class="chatavatar" src="images/${c[0]}" alt="">
        <div class="chatmeta">
            <div class="chatname">${c[1]}</div>
            <div class="preview">${c[2]}</div>
        </div>
        ${streaks[index] !== null && streaks[index] !== undefined
            ? `<span class="streak-count">🔥 ${streaks[index]}</span>`
            : ''}
        <div class="cameraico">
            <img src="images/icons/camera2.png" alt="">
        </div>
    </div>
`).join('');

// Stories
document.getElementById('stories').innerHTML = storyData.map(s => `
    <div class="story">
        <div class="storyring">
            <img class="storypic" src="images/${s[0]}" alt="">
        </div>
        ${s[1]}
    </div>
`).join('');

// Navigation
const screens = {
    chat: 'chatScreen',
    camera: 'cameraScreen',
    stories: 'storiesScreen'
};

document.querySelectorAll('.bottomnav button[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
        let tab = btn.dataset.tab;
        if (!screens[tab]) tab = 'chat';

        Object.values(screens).forEach(id =>
            document.getElementById(id).classList.add('hidden')
        );

        document.getElementById(screens[tab]).classList.remove('hidden');

        document.querySelectorAll('.bottomnav button').forEach(b =>
            b.classList.remove('active')
        );

        btn.classList.add('active');

        document.getElementById('pageTitle').textContent =
            tab === 'chat' ? 'Chat' : tab === 'stories' ? 'Stories' : '';
    });
});

document.querySelector('.avatar').addEventListener('click', () => {
    alert('Profil Flamme Démo');
});

document.querySelector('.compose').addEventListener('click', () => {
    alert('Nouveau chat (démo)');
});
