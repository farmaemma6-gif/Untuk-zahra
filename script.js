const messages = [
    "Maaf ya, aku terlalu sibuk sama duniaku...",
    "Sampai aku lupa kasih kabar ke kamu.",
    "Aku kerja keras buat masa depan kita nanti,",
    "Biar nanti aku bisa kasih yang terbaik buat kamu.",
    "Jangan sedih lagi ya? Aku sayang banget sama kamu. 🌸"
];

const container = document.getElementById('animation-container');

function createMessage(index) {
    if (index >= messages.length) return;

    // Buat elemen box pesan
    const box = document.createElement('div');
    box.className = 'sentence-box fall-animation';

    // Buat Ulat (Emoji)
    const caterpillar = document.createElement('div');
    caterpillar.className = 'caterpillar';
    caterpillar.innerHTML = '🐛'; // Ulat lucu

    // Buat Tali Sutra ulat
    const thread = document.createElement('div');
    thread.className = 'silk-thread';

    // Buat Teksnya
    const text = document.createElement('div');
    text.className = 'text-bloom bloom-effect';
    text.innerText = messages[index];
    text.style.transform = "scale(1)"; // Munculkan teks

    box.appendChild(caterpillar);
    box.appendChild(thread);
    box.appendChild(text);
    container.appendChild(box);

    // Hapus pesan lama setelah 5 detik dan ganti yang baru
    setTimeout(() => {
        box.style.opacity = '0';
        box.style.transition = '2s';
        setTimeout(() => {
            box.remove();
            createMessage(index + 1);
        }, 2000);
    }, 6000);
}

// Mulai animasi
window.onload = () => {
    createMessage(0);
};
