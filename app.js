
const chats = [
    ['avatar_les_gros_nullos_du_cul.jpg', 'Les gros nullos du cul', 'Appuyez 2x pour répondre', 'groupe'],
    ['avatar_tacha.jpg', 'Tacha', 'Reçu · 1 j.', 'tacha'],
    ['avatar_victor.jpg', 'Victor', 'Appuyez 2x pour répondre', 'victor'],
    ['avatar_fafy.jpg', 'Ma Fafy', 'Reçu · 3 sem.', 'fafy'],
    ['avatar_sam.jpg', 'Qui fait la fête ?', 'A réagi à un Chat · 5 sem.', 'fete'],
    ['avatar_flo.jpg', 'Flooo', 'Reçu · 5 sem.', 'flo'],
    ['avatar_ju.jpg', 'Julian Pomes', 'Toulouse, Département de la Haute-Garonne', 'julian'],
    ['avatar_bastien.jpg', 'Bastien', 'Reçu · 10 sem.', 'bastien'],
    ['avatar_sam.jpg', 'Marine', 'Ouvert · 12 sem.', 'marine']
];

// Nombre de jours de flammes par contact
const streaks = [
    null,
    363,
    null,
    null,
    null,
    null,
    null,
    null,
    null
];

const storyData = [
    ['story_tony.jpg', 'Tony'],
    ['story_lau.jpg', 'Lau’'],
    ['story_charly.jpg', 'Charly ChauV1'],
    ['story_emee.jpg', 'EMEE'],
    ['story_tony.jpg', 'Moi']
];

// MESSAGES INITIAUX MODIFIABLES DANS LE CODE
// sender: "them" = reçu ; sender: "me" = envoyé

const initialMessages = {
    tacha: [
        { sender: "them", text: "Coucou ça va ?", time: "14:32" },
        { sender: "me", text: "Oui et toi ?", time: "14:35" },
        { sender: "them", text: "Tranquille !", time: "14:36" }
    ],

    victor: [
        { sender: "them", text: "Tu fais quoi ce soir ?", time: "18:20" },
        { sender: "me", text: "Je sais pas encore", time: "18:25" }
    ],

    groupe: [],
    fafy: [],
    fete: [],
    flo: [],
    julian: [],
    bastien: [],
    marine: []
};

const STORAGE_KEY = "flamme_demo_messages_v1";

let savedMessages = {};

try {
    savedMessages = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
} catch (error) {
    savedMessages = {};
}

let currentContact = null;

function getMessages(contactId) {
    if (savedMessages[contactId]) {
        return savedMessages[contactId];
    }

    return initialMessages[contactId] || [];
}

function saveMessages() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedMessages));
}

function renderChatList() {
    document.getElementById('chatlist').innerHTML = chats.map((c, index) => {

        let previewIcon = '';

if (c[2].startsWith('Reçu')) {
    previewIcon = 'recu.png';
} else if (c[2].startsWith('Ouvert')) {
    previewIcon = 'ouvert.png';
} else if (
    c[2].startsWith('Appuyez 2x') ||
    c[2].startsWith('Appuyé 2 fois')
) {
    previewIcon = 'app.png';
}

        return `
            <div class="chatrow" data-contact-id="${c[3]}">
                <img class="chatavatar" src="images/${c[0]}" alt="">
                <div class="chatmeta">
                    <div class="chatname">${c[1]}</div>
                    <div class="preview">
    ${previewIcon ? `<img class="preview-icon" src="images/icons/${previewIcon}" alt="">` : ''}
    <span>${escapeHTML(c[2])}</span>
</div>
                </div>
                ${streaks[index] !== null && streaks[index] !== undefined
                    ? `<span class="streak-count">${streaks[index]} 🔥</span>` : ''}
                <div class="cameraico">
                    <img src="images/icons/camera2.png" alt="">
                </div>
            </div>
        `;
    }).join('');
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}

// AFFICHAGE DES STORIES
document.getElementById('stories').innerHTML = storyData.map(s => `
    <div class="story">
        <div class="storyring">
            <img class="storypic" src="images/${s[0]}" alt="">
        </div>
        ${s[1]}
    </div>
`).join('');

// OUVERTURE D'UNE CONVERSATION
function openConversation(contactId) {
    const contact = chats.find(c => c[3] === contactId);
    if (!contact) return;

    currentContact = contactId;

    document.getElementById('conversationAvatar').src = `images/${contact[0]}`;
    document.getElementById('conversationName').textContent = contact[1];

    document.getElementById('chatScreen').classList.add('hidden');
    document.getElementById('cameraScreen').classList.add('hidden');
    document.getElementById('storiesScreen').classList.add('hidden');
    document.getElementById('conversationScreen').classList.remove('hidden');

    document.querySelector('.app').classList.add('conversation-open');

    renderMessages();
    // OUVRIR LE PROFIL DE TACHA
document.getElementById('conversationAvatar').addEventListener('click', () => {

    if (currentContact !== 'tacha') return;

    document.getElementById('conversationScreen').classList.add('hidden');
    document.getElementById('profileScreen').classList.remove('hidden');

});

// RETOUR DEPUIS LE PROFIL
document.getElementById('backFromTachaProfile').addEventListener('click', () => {

    document.getElementById('profileScreen').classList.add('hidden');
    document.getElementById('conversationScreen').classList.remove('hidden');

});
}

// AFFICHAGE DES MESSAGES
function renderMessages() {
    const container = document.getElementById('messagesList');
    const messages = getMessages(currentContact);

    container.innerHTML = '';

    messages.forEach(message => {
        const bubble = document.createElement('div');
        bubble.className = `message-bubble ${message.sender === 'me' ? 'message-me' : 'message-them'}`;

        const text = document.createElement('div');
        text.className = 'message-text';
        text.textContent = message.text;

        const time = document.createElement('div');
        time.className = 'message-time';
        time.textContent = message.time || '';

        bubble.appendChild(text);
        bubble.appendChild(time);
        container.appendChild(bubble);
    });

    container.scrollTop = container.scrollHeight;
}

// ENVOI D'UN FAUX MESSAGE
function sendFakeMessage() {
    const input = document.getElementById('messageInput');
    const text = input.value.trim();

    if (!text || !currentContact) return;

    if (!savedMessages[currentContact]) {
        savedMessages[currentContact] = [...(initialMessages[currentContact] || [])];
    }

    const now = new Date();
    const time = now.toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit'
    });

    savedMessages[currentContact].push({
        sender: 'me',
        text: text,
        time: time
    });

    saveMessages();

    input.value = '';
    renderMessages();
    renderChatList();
}

// BOUTON ENVOYER
document.getElementById('sendMessage').addEventListener('click', sendFakeMessage);

// ENVOI AVEC LA TOUCHE ENTRÉE
document.getElementById('messageInput').addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        event.preventDefault();
        sendFakeMessage();
    }
});

// RETOUR À LA LISTE DES CHATS
document.getElementById('backToChats').addEventListener('click', () => {
    document.getElementById('conversationScreen').classList.add('hidden');
    document.getElementById('chatScreen').classList.remove('hidden');
    document.querySelector('.app').classList.remove('conversation-open');

    currentContact = null;
});

// CLIC SUR UN CONTACT
document.getElementById('chatlist').addEventListener('click', event => {
    const row = event.target.closest('.chatrow');
    if (row) {
        openConversation(row.dataset.contactId);
    }
});


// =================================
// VRAIE CAMERA
// =================================

const cameraVideo = document.getElementById('cameraVideo');
const capturedPhoto = document.getElementById('capturedPhoto');
const takePhotoButton = document.getElementById('takePhoto');
const retakePhotoButton = document.getElementById('retakePhoto');
const switchCameraButton = document.getElementById('switchCamera');
const cameraError = document.getElementById('cameraError');

let cameraStream = null;
let facingMode = 'environment';
let cameraStarting = false;

// Démarrer la caméra
async function startCamera() {

    if (cameraStream || cameraStarting) return;

    cameraStarting = true;

    capturedPhoto.style.display = 'none';
    cameraVideo.style.display = 'block';
    takePhotoButton.style.visibility = 'visible';
    retakePhotoButton.style.visibility = 'hidden';
    cameraError.style.display = 'none';

    try {

        if (!navigator.mediaDevices?.getUserMedia) {
            throw new Error("Caméra indisponible : HTTPS requis.");
        }

        cameraStream = await navigator.mediaDevices.getUserMedia({
            audio: false,
            video: {
                facingMode: { ideal: facingMode },
                width: { ideal: 1280 },
                height: { ideal: 720 }
            }
        });

        cameraVideo.srcObject = cameraStream;

        await cameraVideo.play();

    } catch (error) {

        console.error("Erreur caméra :", error);

        cameraError.style.display = 'block';
        cameraError.textContent = error.name + " : " + error.message;

        stopCamera();

    } finally {
        cameraStarting = false;
    }
}

// Arrêter la caméra
function stopCamera() {

    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }

    cameraVideo.srcObject = null;
}

// Changer de caméra
switchCameraButton.addEventListener('click', async () => {

    const wasRunning = !!cameraStream;

    stopCamera();

    facingMode = facingMode === 'environment'
        ? 'user'
        : 'environment';

    if (wasRunning) {
        await startCamera();
    }
});

// Prendre une photo
takePhotoButton.addEventListener('click', () => {

    if (!cameraVideo.videoWidth) return;

    const canvas = document.createElement('canvas');

    canvas.width = cameraVideo.videoWidth;
    canvas.height = cameraVideo.videoHeight;

    const context = canvas.getContext('2d');

    context.drawImage(
        cameraVideo,
        0,
        0,
        canvas.width,
        canvas.height
    );

    capturedPhoto.src = canvas.toDataURL('image/jpeg');

    capturedPhoto.style.display = 'block';
    cameraVideo.style.display = 'none';

    takePhotoButton.style.visibility = 'hidden';
    retakePhotoButton.style.visibility = 'visible';

});

// Reprendre une photo
retakePhotoButton.addEventListener('click', () => {

    capturedPhoto.removeAttribute('src');

    capturedPhoto.style.display = 'none';
    cameraVideo.style.display = 'block';

    takePhotoButton.style.visibility = 'visible';
    retakePhotoButton.style.visibility = 'hidden';

});

// NAVIGATION
const screens = {
    chat: 'chatScreen',
    camera: 'cameraScreen',
    stories: 'storiesScreen'
};

document.querySelectorAll('.bottomnav button[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
        let tab = btn.dataset.tab;
        if (!screens[tab]) tab = 'chat';

        currentContact = null;
        document.querySelector('.app').classList.remove('conversation-open');
        document.getElementById('conversationScreen').classList.add('hidden');

        Object.values(screens).forEach(id => {
            document.getElementById(id).classList.add('hidden');
        });

        document.getElementById(screens[tab]).classList.remove('hidden');

        // Active un mode plein écran uniquement pour l'onglet caméra.
        document.querySelector('.app').classList.toggle('camera-open', tab === 'camera');

        if (tab === 'camera') {
            startCamera();
        } else {
            stopCamera();
        }

        document.querySelectorAll('.bottomnav button').forEach(b => {
            b.classList.remove('active');
        });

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

// PREMIER AFFICHAGE
renderChatList();
