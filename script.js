// ==================== LOADING SCREEN ====================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
        animateStats();
    }, 800);
});

// ==================== NAVBAR SCROLL ====================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
    updateActiveNav();
});

// ==================== ACTIVE NAV ====================
function updateActiveNav() {
    const sections = ['home', 'tentang', 'kegiatan', 'galeri', 'kontak'];
    const navLinks = document.querySelectorAll('.navbar .nav-links a:not(.nav-cta)');
    const bottomNavLinks = document.querySelectorAll('.bottom-nav a');
    let currentSection = 'home';
    sections.forEach(id => {
        const sec = document.getElementById(id);
        if (sec) {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= 120 && rect.bottom >= 120) currentSection = id;
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) link.classList.add('active');
    });
    bottomNavLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === currentSection) link.classList.add('active');
    });
}

// ==================== SCROLL REVEAL ====================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Stat counter
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                const duration = 1800;
                const startTime = performance.now();
                function update(now) {
                    const progress = Math.min((now - startTime) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.floor(target * eased);
                    if (progress < 1) requestAnimationFrame(update);
                    else el.textContent = target + '+';
                }
                requestAnimationFrame(update);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => observer.observe(el));
}

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
document.querySelectorAll('.gallery-masonry .gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});
lightbox.addEventListener('click', () => { lightbox.classList.remove('active'); document.body.style.overflow = '' });
document.getElementById('lightboxClose').addEventListener('click', (e) => { e.stopPropagation(); lightbox.classList.remove('active'); document.body.style.overflow = '' });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lightbox.classList.contains('active')) { lightbox.classList.remove('active'); document.body.style.overflow = '' } });

// Toast
function showToast(type, msg) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'toastOut 0.4s ease-in forwards';
        toast.addEventListener('animationend', () => { if (toast.parentNode) toast.remove(); });
    }, 2800);
}

// Contact form
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('input').value.trim();
    if (name) showToast('success', '✅ Pesan terkirim! Kami akan menghubungi ' + name + ' segera.');
    this.reset();
});

// ==================== EVENT DETAIL DATA ====================
const eventsData = {
    'kerja-bakti': {
        title: 'Kerja Bakti Akbar',
        date: '15 Juni 2025',
        location: 'Lapangan Desa Sukamaju',
        status: 'Akan Datang',
        heroImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&q=80',
        desc: 'Kegiatan kerja bakti akbar ini merupakan agenda rutin tahunan yang melibatkan seluruh warga Desa Sukamaju. Bersama-sama kita membersihkan lingkungan, memperbaiki fasilitas umum, dan mempererat tali silaturahmi antar warga. Acara dimulai pukul 07.00 WIB, dilanjutkan dengan sarapan bersama dan hiburan sederhana. Ayo hadir dan tunjukkan semangat gotong royong!',
        gallery: [
            'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80',
            'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=400&q=80',
            'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80',
            'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&q=80'
        ]
    },
    'turnamen-futsal': {
        title: 'Turnamen Futsal Antar-RT',
        date: '22 Juni 2025',
        location: 'Lapangan Futsal Tirta Kencana',
        status: 'Akan Datang',
        heroImg: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1200&q=80',
        desc: 'Turnamen futsal antar-RT kembali hadir! Kompetisi ini mempertandingkan tim-tim terbaik dari setiap RT di desa kita. Selain hadiah menarik, turnamen ini bertujuan untuk mempererat persaudaraan dan menyalurkan bakat olahraga pemuda. Pendaftaran dibuka hingga 18 Juni 2025. Jangan lewatkan keseruannya!',
        gallery: [
            'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&q=80',
            'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&q=80',
            'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=400&q=80',
            'https://images.unsplash.com/photo-1590151022972-6d7d7e0e6b7b?w=400&q=80'
        ]
    },
    'festival-seni': {
        title: 'Festival Seni Budaya',
        date: '10 Mei 2025',
        location: 'Balai Desa Sukamaju',
        status: 'Selesai',
        heroImg: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=80',
        desc: 'Festival Seni Budaya tahun ini sukses menampilkan beragam kreasi warga: tari tradisional, drama musikal, pameran lukisan, hingga bazar kuliner khas desa. Acara ini menjadi bukti bahwa pemuda desa mampu melestarikan seni budaya di tengah modernisasi. Terima kasih kepada seluruh partisipan dan pengunjung!',
        gallery: [
            'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80',
            'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&q=80',
            'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&q=80',
            'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80'
        ]
    }
};

const eventDetailPage = document.getElementById('event-detail-page');
const mainContent = document.getElementById('main-content');
const eventHeroImg = document.getElementById('eventHeroImg');
const eventTitle = document.getElementById('eventTitle');
const eventMeta = document.getElementById('eventMeta');
const eventDesc = document.getElementById('eventDesc');
const eventGallery = document.getElementById('eventGallery');
const eventBackBtn = document.getElementById('eventBackBtn');

function showEventDetail(eventId) {
    const data = eventsData[eventId];
    if (!data) return;

    // Fill content
    eventHeroImg.src = data.heroImg;
    eventTitle.textContent = data.title;
    eventMeta.innerHTML = `<span>📅 ${data.date}</span><span>📍 ${data.location}</span><span class="event-status ${data.status === 'Selesai' ? 'done' : 'upcoming'}">${data.status}</span>`;
    eventDesc.querySelector('p').textContent = data.desc;

    // Build gallery
    eventGallery.innerHTML = '';
    data.gallery.forEach((src, index) => {
        const thumb = document.createElement('div');
        thumb.className = 'gallery-thumb';
        thumb.style.transitionDelay = `${index * 0.08}s`;
        thumb.innerHTML = `<img src="${src}" alt="Gallery ${index+1}" loading="lazy">`;
        thumb.addEventListener('click', () => {
            lightboxImg.src = src;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        eventGallery.appendChild(thumb);
    });

    // Show detail page with animation
    document.body.classList.add('event-detail-active');
    eventDetailPage.classList.add('active');
    // Reset container animation
    const container = document.getElementById('eventDetailContainer');
    container.style.animation = 'none';
    container.offsetHeight; // trigger reflow
    container.style.animation = 'eventDetailFadeIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';

    // Observe gallery thumbs for stagger reveal
    setTimeout(() => {
        document.querySelectorAll('.event-detail-gallery .gallery-thumb').forEach((thumb) => {
            thumb.classList.add('revealed');
        });
    }, 200);

    // Update URL hash
    window.location.hash = `event/${eventId}`;
}

function hideEventDetail() {
    document.body.classList.remove('event-detail-active');
    eventDetailPage.classList.remove('active');
    window.location.hash = '';
}

// Event cards click
document.querySelectorAll('.event-card').forEach(card => {
    card.addEventListener('click', function() {
        const eventId = this.dataset.eventId;
        if (eventId) showEventDetail(eventId);
    });
});

// Back button
eventBackBtn.addEventListener('click', hideEventDetail);

// Handle browser back/forward
window.addEventListener('hashchange', () => {
    const hash = window.location.hash;
    if (hash.startsWith('#event/')) {
        const eventId = hash.replace('#event/', '');
        if (eventsData[eventId] && !eventDetailPage.classList.contains('active')) {
            showEventDetail(eventId);
        }
    } else {
        if (eventDetailPage.classList.contains('active')) {
            hideEventDetail();
        }
    }
});

// Initial load check
if (window.location.hash.startsWith('#event/')) {
    const eventId = window.location.hash.replace('#event/', '');
    if (eventsData[eventId]) {
        setTimeout(() => showEventDetail(eventId), 100);
    }
}

// Parallax effect on hero image while scrolling detail page
eventDetailPage.addEventListener('scroll', () => {
    const hero = document.querySelector('.event-detail-hero');
    if (!hero || window.innerWidth < 769) return;
    const scrollTop = eventDetailPage.scrollTop;
    const speed = 0.15;
    hero.style.transform = `translateY(${scrollTop * speed}px)`;
});

// Reset hero transform when leaving detail
const detailObserver = new MutationObserver(() => {
    if (!eventDetailPage.classList.contains('active')) {
        const hero = document.querySelector('.event-detail-hero');
        if (hero) hero.style.transform = '';
    }
});
detailObserver.observe(eventDetailPage, { attributes: true, attributeFilter: ['class'] });

// Initial active nav
updateActiveNav();

// ==================== LOADING SCREEN ====================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
        animateStats();
    }, 800);
});

// ==================== NAVBAR SCROLL ====================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
    updateActiveNav();
});

// ==================== ACTIVE NAV ====================
function updateActiveNav() {
    const sections = ['home', 'tentang', 'kegiatan', 'galeri', 'kontak'];
    const navLinks = document.querySelectorAll('.navbar .nav-links a:not(.nav-cta)');
    const bottomNavLinks = document.querySelectorAll('.bottom-nav a');
    let currentSection = 'home';
    sections.forEach(id => {
        const sec = document.getElementById(id);
        if (sec) {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= 120 && rect.bottom >= 120) currentSection = id;
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) link.classList.add('active');
    });
    bottomNavLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === currentSection) link.classList.add('active');
    });
}

// ==================== SCROLL REVEAL ====================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Stat counter
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                const duration = 1800;
                const startTime = performance.now();
                function update(now) {
                    const progress = Math.min((now - startTime) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.floor(target * eased);
                    if (progress < 1) requestAnimationFrame(update);
                    else el.textContent = target + '+';
                }
                requestAnimationFrame(update);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => observer.observe(el));
}

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
document.querySelectorAll('.gallery-masonry .gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});
lightbox.addEventListener('click', () => { lightbox.classList.remove('active'); document.body.style.overflow = '' });
document.getElementById('lightboxClose').addEventListener('click', (e) => { e.stopPropagation(); lightbox.classList.remove('active'); document.body.style.overflow = '' });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lightbox.classList.contains('active')) { lightbox.classList.remove('active'); document.body.style.overflow = '' } });

// Toast
function showToast(type, msg) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'toastOut 0.4s ease-in forwards';
        toast.addEventListener('animationend', () => { if (toast.parentNode) toast.remove(); });
    }, 2800);
}

// Contact form
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('input').value.trim();
    if (name) showToast('success', '✅ Pesan terkirim! Kami akan menghubungi ' + name + ' segera.');
    this.reset();
});

// ==================== EVENT DETAIL DATA ====================
const eventsData = {
    'kerja-bakti': {
        title: 'Kerja Bakti Akbar',
        date: '15 Juni 2025',
        location: 'Lapangan Desa Sukamaju',
        status: 'Akan Datang',
        heroImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&q=80',
        desc: 'Kegiatan kerja bakti akbar ini merupakan agenda rutin tahunan yang melibatkan seluruh warga Desa Sukamaju. Bersama-sama kita membersihkan lingkungan, memperbaiki fasilitas umum, dan mempererat tali silaturahmi antar warga. Acara dimulai pukul 07.00 WIB, dilanjutkan dengan sarapan bersama dan hiburan sederhana. Ayo hadir dan tunjukkan semangat gotong royong!',
        gallery: [
            'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80',
            'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=400&q=80',
            'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80',
            'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&q=80'
        ]
    },
    'turnamen-futsal': {
        title: 'Turnamen Futsal Antar-RT',
        date: '22 Juni 2025',
        location: 'Lapangan Futsal Tirta Kencana',
        status: 'Akan Datang',
        heroImg: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1200&q=80',
        desc: 'Turnamen futsal antar-RT kembali hadir! Kompetisi ini mempertandingkan tim-tim terbaik dari setiap RT di desa kita. Selain hadiah menarik, turnamen ini bertujuan untuk mempererat persaudaraan dan menyalurkan bakat olahraga pemuda. Pendaftaran dibuka hingga 18 Juni 2025. Jangan lewatkan keseruannya!',
        gallery: [
            'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&q=80',
            'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&q=80',
            'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=400&q=80',
            'https://images.unsplash.com/photo-1590151022972-6d7d7e0e6b7b?w=400&q=80'
        ]
    },
    'festival-seni': {
        title: 'Festival Seni Budaya',
        date: '10 Mei 2025',
        location: 'Balai Desa Sukamaju',
        status: 'Selesai',
        heroImg: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=80',
        desc: 'Festival Seni Budaya tahun ini sukses menampilkan beragam kreasi warga: tari tradisional, drama musikal, pameran lukisan, hingga bazar kuliner khas desa. Acara ini menjadi bukti bahwa pemuda desa mampu melestarikan seni budaya di tengah modernisasi. Terima kasih kepada seluruh partisipan dan pengunjung!',
        gallery: [
            'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80',
            'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&q=80',
            'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&q=80',
            'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80'
        ]
    }
};

const eventDetailPage = document.getElementById('event-detail-page');
const mainContent = document.getElementById('main-content');
const eventHeroImg = document.getElementById('eventHeroImg');
const eventTitle = document.getElementById('eventTitle');
const eventMeta = document.getElementById('eventMeta');
const eventDesc = document.getElementById('eventDesc');
const eventGallery = document.getElementById('eventGallery');
const eventBackBtn = document.getElementById('eventBackBtn');

function showEventDetail(eventId) {
    const data = eventsData[eventId];
    if (!data) return;

    // Fill content
    eventHeroImg.src = data.heroImg;
    eventTitle.textContent = data.title;
    eventMeta.innerHTML = `<span>📅 ${data.date}</span><span>📍 ${data.location}</span><span class="event-status ${data.status === 'Selesai' ? 'done' : 'upcoming'}">${data.status}</span>`;
    eventDesc.querySelector('p').textContent = data.desc;

    // Build gallery
    eventGallery.innerHTML = '';
    data.gallery.forEach((src, index) => {
        const thumb = document.createElement('div');
        thumb.className = 'gallery-thumb';
        thumb.style.transitionDelay = `${index * 0.08}s`;
        thumb.innerHTML = `<img src="${src}" alt="Gallery ${index+1}" loading="lazy">`;
        thumb.addEventListener('click', () => {
            lightboxImg.src = src;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        eventGallery.appendChild(thumb);
    });

    // Show detail page with animation
    document.body.classList.add('event-detail-active');
    eventDetailPage.classList.add('active');
    // Reset container animation
    const container = document.getElementById('eventDetailContainer');
    container.style.animation = 'none';
    container.offsetHeight; // trigger reflow
    container.style.animation = 'eventDetailFadeIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';

    // ✅ Auto-scroll to top of detail page after slight delay for smooth transition
    setTimeout(() => {
        eventDetailPage.scrollTo({ top: 0, behavior: 'smooth' });
    }, 150);

    // Observe gallery thumbs for stagger reveal
    setTimeout(() => {
        document.querySelectorAll('.event-detail-gallery .gallery-thumb').forEach((thumb) => {
            thumb.classList.add('revealed');
        });
    }, 200);

    // Update URL hash
    window.location.hash = `event/${eventId}`;
}

function hideEventDetail() {
    document.body.classList.remove('event-detail-active');
    eventDetailPage.classList.remove('active');
    window.location.hash = '';

    // ✅ Auto-scroll back to kegiatan section on the main page
    const kegiatanSection = document.getElementById('kegiatan');
    if (kegiatanSection) {
        setTimeout(() => {
            kegiatanSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}

// Event cards click
document.querySelectorAll('.event-card').forEach(card => {
    card.addEventListener('click', function() {
        const eventId = this.dataset.eventId;
        if (eventId) showEventDetail(eventId);
    });
});

// Back button
eventBackBtn.addEventListener('click', hideEventDetail);

// Handle browser back/forward
window.addEventListener('hashchange', () => {
    const hash = window.location.hash;
    if (hash.startsWith('#event/')) {
        const eventId = hash.replace('#event/', '');
        if (eventsData[eventId] && !eventDetailPage.classList.contains('active')) {
            showEventDetail(eventId);
        }
    } else {
        if (eventDetailPage.classList.contains('active')) {
            hideEventDetail();
        }
    }
});

// Initial load check
if (window.location.hash.startsWith('#event/')) {
    const eventId = window.location.hash.replace('#event/', '');
    if (eventsData[eventId]) {
        setTimeout(() => showEventDetail(eventId), 100);
    }
}

// Parallax effect on hero image while scrolling detail page
eventDetailPage.addEventListener('scroll', () => {
    const hero = document.querySelector('.event-detail-hero');
    if (!hero || window.innerWidth < 769) return;
    const scrollTop = eventDetailPage.scrollTop;
    const speed = 0.15;
    hero.style.transform = `translateY(${scrollTop * speed}px)`;
});

// Reset hero transform when leaving detail
const detailObserver = new MutationObserver(() => {
    if (!eventDetailPage.classList.contains('active')) {
        const hero = document.querySelector('.event-detail-hero');
        if (hero) hero.style.transform = '';
    }
});
detailObserver.observe(eventDetailPage, { attributes: true, attributeFilter: ['class'] });

// Initial active nav
updateActiveNav();