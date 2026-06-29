// 1. Inisialisasi Library Animasi Scroll (AOS)
AOS.init({
    duration: 1000,
    once: true
});

// 2. Transisi Loading Screen saat Halaman Selesai Dimuat
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => { 
        loader.style.visibility = 'hidden'; 
    }, 500);
});

// 3. Efek Transparansi Navbar ke Efek Glassmorphism saat Scroll
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// 4. Fitur Switcher Dark Mode & Light Mode
const themeBtn = document.getElementById('themeBtn');
const html = document.documentElement;

themeBtn.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        html.setAttribute('data-theme', 'light');
        themeBtn.classList.replace('fa-moon', 'fa-sun');
    } else {
        html.setAttribute('data-theme', 'dark');
        themeBtn.classList.replace('fa-sun', 'fa-moon');
    }
});

// 5. Kontrol Menu Navigasi Mobile (Responsive Toggle)
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuBtn.firstChild.classList.toggle('fa-xmark');
});

// Otomatis menutup menu mobile saat salah satu menu di-klik
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuBtn.firstChild.classList.remove('fa-xmark');
    });
});

const scriptURL = 'https://script.google.com/macros/s/AKfycbziCusaX3Qc0ZlAi49y1btzN6bXIrTVugic4wr3LhRm8YJp7w_WiaYoxKAjHpr-AYrA/exec'
const form = document.getElementById('contactForm');
const btnKirim = document.getElementById('btnKirim');

form.addEventListener('submit', e => {
    e.preventDefault();
    
    // Mengubah text tombol saat loading kirim data
    btnKirim.disabled = true;
    btnKirim.innerText = "Mengirim...";

    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
        .then(response => {
            btnKirim.disabled = false;
            btnKirim.innerText = "Kirim Pesan";
            alert('Terima kasih! Pesan kamu berhasil dikirim.');
            form.reset(); // Mengosongkan form kembali
        })
        .catch(error => {
            btnKirim.disabled = false;
            btnKirim.innerText = "Kirim Pesan";
            alert('Oops, terjadi kesalahan saat mengirim pesan.');
            console.error('Error!', error.message);
        });
});