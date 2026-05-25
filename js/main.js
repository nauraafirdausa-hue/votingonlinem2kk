/**
 * MAIN.JS - Fungsi Global Sistem Voting
 * Loading screen, dark mode, toast, session, navbar, scroll-to-top, help modal
 */

// ==========================================
// SESSION MANAGEMENT
// ==========================================
function cekLogin() {
    let session = getSession();
    if (!session) { window.location.href = 'login.html'; return null; }
    return session;
}
function getSession() {
    const s = localStorage.getItem('votingSession');
    if (!s) return null;
    let parsed = JSON.parse(s);
    // Sinkronisasi data terbaru dari dataSiswa jika nama berubah
    if (typeof dataSiswa !== 'undefined') {
        const freshData = dataSiswa.find(d => d.nis === parsed.nis);
        if (freshData && (freshData.nama !== parsed.nama || freshData.kelas !== parsed.kelas)) {
            parsed.nama = freshData.nama;
            parsed.kelas = freshData.kelas;
            localStorage.setItem('votingSession', JSON.stringify(parsed));
        }
    }
    return parsed;
}
function logout() {
    localStorage.removeItem('votingSession');
    showToast('Logout berhasil! Sampai jumpa 👋', 'success');
    setTimeout(() => { window.location.href = 'login.html'; }, 1000);
}

// ==========================================
// DARK MODE
// ==========================================
function initDarkMode() {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') document.documentElement.setAttribute('data-theme', 'dark');
}
function toggleDarkMode() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('darkMode', 'false');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('darkMode', 'true');
    }
    renderNavbar(); // Re-render navbar to update theme icons/tooltips!
}
// Inisialisasi dark mode segera
initDarkMode();

// ==========================================
// TOAST NOTIFICATION
// ==========================================
function showToast(message, type = 'info', duration = 3500) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast-notification toast-' + type;
    const icons = { success:'✅', error:'❌', info:'ℹ️', warning:'⚠️' };
    toast.innerHTML = '<span class="toast-icon">' + (icons[type]||icons.info) + '</span>' +
        '<span class="toast-message">' + message + '</span>' +
        '<button class="toast-close" onclick="this.parentElement.remove()">×</button>';
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('toast-show'));
    setTimeout(() => {
        toast.classList.remove('toast-show');
        setTimeout(() => toast.remove(), 400);
    }, duration);
}

// ==========================================
// VOTING STORAGE
// ==========================================
function simpanVoting(votingId, kandidatId) {
    let votes = {};
    try {
        votes = JSON.parse(localStorage.getItem('votingData') || '{}');
        if (typeof votes !== 'object' || votes === null) {
            votes = {};
        }
    } catch (e) {
        console.error('Failed to parse votingData, resetting...', e);
        votes = {};
    }
    const session = getSession();
    if (!session) return false;
    const key = String(session.nis) + '_' + String(votingId);
    if (votes[key]) return false;
    
    var voteEntry = { kandidatId: kandidatId, timestamp: new Date().toISOString() };
    votes[key] = voteEntry;
    
    try {
        localStorage.setItem('votingData', JSON.stringify(votes));
        
        // Write to Firebase Realtime Database
        var databaseRef = (typeof db !== 'undefined') ? db : (typeof window.db !== 'undefined' ? window.db : null);
        if (databaseRef) {
            databaseRef.ref('votes/' + key).set(voteEntry);
        }
        
        return true;
    } catch (e) {
        console.error('Failed to save votingData:', e);
        return false;
    }
}
function sudahVoting(votingId) {
    const session = getSession();
    if (!session) return false;
    let votes = {};
    try {
        votes = JSON.parse(localStorage.getItem('votingData') || '{}');
        if (typeof votes !== 'object' || votes === null) {
            votes = {};
        }
    } catch (e) {
        votes = {};
    }
    const key = String(session.nis) + '_' + String(votingId);
    return !!votes[key];
}
function getVotingPilihan(votingId) {
    const session = getSession();
    if (!session) return null;
    let votes = {};
    try {
        votes = JSON.parse(localStorage.getItem('votingData') || '{}');
        if (typeof votes !== 'object' || votes === null) {
            votes = {};
        }
    } catch (e) {
        votes = {};
    }
    const key = String(session.nis) + '_' + String(votingId);
    return votes[key] || null;
}

// ==========================================
// NAVBAR RENDER (dengan dark mode toggle + notifikasi)
// ==========================================
function renderNavbar() {
    const session = getSession();
    if (!session) return;
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    
    // Get active page to highlight active tab on mobile navbar
    const path = window.location.pathname;
    const page = path.split("/").pop() || "";
    const isDashboard = page.indexOf('dashboard.html') !== -1;
    const isVoting = page.indexOf('voting.html') !== -1 || page.indexOf('kandidat.html') !== -1 || page.indexOf('sukses.html') !== -1;
    const isRiwayat = page.indexOf('riwayat.html') !== -1;
    const isProfil = page.indexOf('profil.html') !== -1;

    navbar.innerHTML =
        // Desktop Navbar (hidden on mobile via CSS)
        '<div class="navbar-inner navbar-desktop-only">' +
            '<a href="dashboard.html" class="navbar-brand">' +
                '<div class="navbar-logo">' +
                    '<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="8" fill="url(#grad1)"/><path d="M8 16l4 4 12-12" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><defs><linearGradient id="grad1" x1="0" y1="0" x2="32" y2="32"><stop stop-color="#7096D1"/><stop offset="1" stop-color="#CFE3F1"/></linearGradient></defs></svg>' +
                '</div>' +
                '<span class="navbar-title">E-Voting <span class="navbar-badge">Sekolah</span></span>' +
            '</a>' +
            '<div class="navbar-right">' +
                '<button class="nav-icon-btn" onclick="toggleDarkMode()" data-tooltip="' + (isDark ? 'Mode Terang' : 'Mode Gelap') + '">' +
                    (isDark
                        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
                        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>'
                    ) +
                '</button>' +
                '<div style="position:relative">' +
                    '<button class="nav-icon-btn" onclick="toggleNotif()" data-tooltip="Notifikasi">' +
                        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>' +
                        '<span class="notif-dot"></span>' +
                    '</button>' +
                    '<div class="notif-dropdown" id="notifDropdown">' +
                        '<div class="notif-header">🔔 Notifikasi</div>' +
                        '<div class="notif-item"><div class="notif-icon" style="background:var(--primary-100)">🗳️</div><div><div class="notif-text"><strong>Voting Ketua OSIS</strong> masih berlangsung. Jangan lupa berikan suaramu!</div><div class="notif-time">Hari ini</div></div></div>' +
                        '<div class="notif-item"><div class="notif-icon" style="background:var(--warning-light)">⏰</div><div><div class="notif-text"><strong>3 voting</strong> mendekati deadline. Segera ikuti!</div><div class="notif-time">2 jam lalu</div></div></div>' +
                        '<div class="notif-item"><div class="notif-icon" style="background:var(--success-light)">🎉</div><div><div class="notif-text">Selamat datang di <strong>E-Voting Sekolah Digital</strong>!</div><div class="notif-time">Saat login</div></div></div>' +
                    '</div>' +
                '</div>' +
                '<div class="navbar-user">' +
                    '<div class="navbar-avatar">' + session.nama.charAt(0) + '</div>' +
                    '<div class="navbar-info">' +
                        '<span class="navbar-name">' + session.nama + '</span>' +
                        '<span class="navbar-class">' + session.kelas + '</span>' +
                    '</div>' +
                '</div>' +
                '<button class="btn-logout" onclick="logout()" data-tooltip="Logout">' +
                    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>' +
                '</button>' +
            '</div>' +
        '</div>' +

        // Mobile Floating Bottom Navbar
        '<div class="navbar-mobile-inner">' +
            '<a href="dashboard.html" class="nav-mobile-item ' + (isDashboard ? 'active' : '') + '">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>' +
                '<span>Dashboard</span>' +
            '</a>' +
            '<a href="voting.html" class="nav-mobile-item ' + (isVoting ? 'active' : '') + '">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>' +
                '<span>Voting</span>' +
            '</a>' +
            '<a href="riwayat.html" class="nav-mobile-item ' + (isRiwayat ? 'active' : '') + '">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>' +
                '<span>Riwayat</span>' +
            '</a>' +
            '<a href="profil.html" class="nav-mobile-item ' + (isProfil ? 'active' : '') + '">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' +
                '<span>Profil</span>' +
            '</a>' +
            '<div class="nav-mobile-item" id="mobileMenuBtn" onclick="toggleMobileMenu()">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
                '<span>Menu</span>' +
            '</div>' +
        '</div>' +
        
        // Mobile Drawer Menu (Popup overlay for actions)
        '<div class="mobile-menu-drawer" id="mobileMenuDrawer">' +
            '<div class="mobile-drawer-overlay" onclick="toggleMobileMenu()"></div>' +
            '<div class="mobile-drawer-content">' +
                '<div class="mobile-drawer-header">' +
                    '<div class="navbar-user" style="display:flex">' +
                        '<div class="navbar-avatar">' + session.nama.charAt(0) + '</div>' +
                        '<div class="navbar-info" style="display:flex; flex-direction:column;">' +
                            '<span class="navbar-name">' + session.nama + '</span>' +
                            '<span class="navbar-class">' + session.kelas + '</span>' +
                        '</div>' +
                    '</div>' +
                    '<button class="close-drawer" onclick="toggleMobileMenu()">×</button>' +
                '</div>' +
                '<div class="mobile-drawer-body">' +
                    '<button class="drawer-action-btn" onclick="toggleDarkMode(); toggleMobileMenu();">' +
                        '<span class="action-icon">' + (isDark ? '☀️' : '🌙') + '</span>' +
                        '<span>' + (isDark ? 'Mode Terang' : 'Mode Gelap') + '</span>' +
                    '</button>' +
                    '<button class="drawer-action-btn" onclick="toggleNotif(); toggleMobileMenu();">' +
                        '<span class="action-icon">🔔</span>' +
                        '<span>Notifikasi</span>' +
                    '</button>' +
                    '<hr style="border:none; border-top: 1px solid var(--border); margin: 12px 0;">' +
                    '<button class="drawer-action-btn danger-action" onclick="logout()">' +
                        '<span class="action-icon">🚪</span>' +
                        '<span>Keluar (Logout)</span>' +
                    '</button>' +
                '</div>' +
            '</div>' +
        '</div>';
}

function toggleMobileMenu() {
    var drawer = document.getElementById('mobileMenuDrawer');
    if (drawer) {
        drawer.classList.toggle('show');
    }
}

function toggleNotif() {
    if (window.innerWidth <= 768) {
        showNotifModal();
    } else {
        var dd = document.getElementById('notifDropdown');
        if (dd) dd.classList.toggle('show');
    }
}

function showNotifModal() {
    var modal = document.getElementById('notifModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.className = 'help-modal'; // reuse help modal styles for absolute match
        modal.id = 'notifModal';
        modal.addEventListener('click', function(e) { if (e.target === modal) modal.classList.remove('show'); });
        modal.innerHTML =
            '<div class="help-card">' +
                '<h2>🔔 Notifikasi</h2>' +
                '<div class="help-item"><h4>🗳️ Pemilihan Ketua OSIS</h4><p>Voting masih berlangsung. Jangan lupa berikan suaramu! <span style="font-size:10px;color:var(--text-muted)">· Hari ini</span></p></div>' +
                '<div class="help-item"><h4>⏰ Deadline Tersisa</h4><p>3 voting mendekati batas akhir (deadline). Segera berpartisipasi! <span style="font-size:10px;color:var(--text-muted)">· 2 jam lalu</span></p></div>' +
                '<div class="help-item"><h4>🎉 Sistem E-Voting</h4><p>Selamat datang di platform E-Voting Sekolah Digital! <span style="font-size:10px;color:var(--text-muted)">· Saat login</span></p></div>' +
                '<div style="margin-top:20px;text-align:center"><button class="btn-outline" onclick="document.getElementById(\'notifModal\').classList.remove(\'show\')">Tutup</button></div>' +
            '</div>';
        document.body.appendChild(modal);
    }
    modal.classList.add('show');
}

// Close notif dropdown when clicking outside
document.addEventListener('click', function(e) {
    var dd = document.getElementById('notifDropdown');
    if (dd && dd.classList.contains('show')) {
        if (!e.target.closest('.nav-icon-btn') && !e.target.closest('.notif-dropdown')) {
            dd.classList.remove('show');
        }
    }
});

// ==========================================
// LOADING SCREEN
// ==========================================
function createLoadingScreen() {
    if (document.querySelector('.loading-screen')) return;
    var ls = document.createElement('div');
    ls.className = 'loading-screen';
    ls.id = 'loadingScreen';
    ls.innerHTML =
        '<div class="loading-logo"><svg width="30" height="30" viewBox="0 0 40 40" fill="none"><path d="M8 20l8 8 16-16" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' +
        '<div class="loading-text">Memuat sistem voting...</div>' +
        '<div class="loading-bar"><div class="loading-bar-fill"></div></div>';
    document.body.prepend(ls);
}
function hideLoadingScreen() {
    var ls = document.getElementById('loadingScreen');
    if (ls) {
        ls.classList.add('hide');
        setTimeout(function() { ls.remove(); }, 600);
    }
}

// ==========================================
// SCROLL TO TOP
// ==========================================
function createScrollToTop() {
    var btn = document.createElement('button');
    btn.className = 'scroll-top-btn';
    btn.id = 'scrollTopBtn';
    btn.setAttribute('data-tooltip', 'Ke Atas');
    btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>';
    btn.addEventListener('click', function() { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.body.appendChild(btn);
    window.addEventListener('scroll', function() {
        btn.classList.toggle('show', window.scrollY > 300);
    });
}

// ==========================================
// HELP MODAL
// ==========================================
function createHelpButton() {
    var fab = document.createElement('button');
    fab.className = 'help-fab';
    fab.setAttribute('data-tooltip', 'Bantuan');
    fab.innerHTML = '?';
    fab.addEventListener('click', function() { toggleHelpModal(); });
    document.body.appendChild(fab);

    var modal = document.createElement('div');
    modal.className = 'help-modal';
    modal.id = 'helpModal';
    modal.addEventListener('click', function(e) { if (e.target === modal) modal.classList.remove('show'); });
    modal.innerHTML =
        '<div class="help-card">' +
            '<h2>💡 Bantuan</h2>' +
            '<div class="help-item"><h4>🔐 Login</h4><p>Masukkan NIS dan Password yang telah diberikan oleh panitia pemilihan sekolah.</p></div>' +
            '<div class="help-item"><h4>🗳️ Cara Voting</h4><p>Pilih voting di Dashboard → Klik "Mulai Voting" → Pilih kandidat → Konfirmasi pilihan Anda.</p></div>' +
            '<div class="help-item"><h4>🔒 Keamanan</h4><p>Setiap siswa hanya bisa voting satu kali per pemilihan. Suara tidak dapat diubah setelah dikonfirmasi.</p></div>' +
            '<div class="help-item"><h4>🌙 Mode Gelap</h4><p>Klik ikon bulan di navbar untuk mengaktifkan mode gelap.</p></div>' +
            '<div class="help-item"><h4>📱 Responsif</h4><p>Website ini bisa diakses dari HP, tablet, atau laptop.</p></div>' +
            '<div style="margin-top:20px;text-align:center"><button class="btn-outline" onclick="document.getElementById(\'helpModal\').classList.remove(\'show\')">Tutup Bantuan</button></div>' +
        '</div>';
    document.body.appendChild(modal);
}
function toggleHelpModal() {
    var m = document.getElementById('helpModal');
    if (m) m.classList.toggle('show');
}

// ==========================================
// FOOTER (internal pages)
// ==========================================
function renderFooter() {
    if (document.querySelector('.app-footer')) return;
    var f = document.createElement('footer');
    f.className = 'app-footer';
    f.innerHTML = '© 2026 <a href="index.html">E-Voting Sekolah Digital</a>. Semua hak dilindungi.';
    document.body.appendChild(f);
}

// ==========================================
// PAGE TRANSITION
// ==========================================
function navigateTo(url) {
    document.body.classList.add('page-exit');
    setTimeout(function() { window.location.href = url; }, 300);
}

// ==========================================
// INIT ON DOM READY
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    var isLanding = document.querySelector('.hero') !== null;

    if (!isLanding) {
        // Loading screen
        createLoadingScreen();
        setTimeout(hideLoadingScreen, 800);
    }

    // Page enter animation
    document.body.classList.add('page-enter');
    setTimeout(function() { document.body.classList.add('page-visible'); }, 50);

    // Scroll to top & help button (only on internal pages)
    if (getSession() && !isLanding) {
        createScrollToTop();
        createHelpButton();
        renderFooter();
    }
    
    // Init Smart Navbar for mobile
    initSmartNavbar();
});

// ==========================================
// SMART NAVBAR
// ==========================================
function initSmartNavbar() {
    var navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    var lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        if (window.innerWidth > 768) {
            navbar.classList.remove('navbar-hidden');
            return;
        }
        
        var currentScrollY = window.scrollY;
        
        if (currentScrollY < 60) {
            navbar.classList.remove('navbar-hidden');
        } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.classList.add('navbar-hidden');
        } else if (currentScrollY < lastScrollY) {
            navbar.classList.remove('navbar-hidden');
        }
        
        lastScrollY = currentScrollY;
    }, { passive: true });
}

// Real-time synchronization between Firebase and LocalStorage
(function() {
    var activeDb = (typeof db !== 'undefined') ? db : (typeof window.db !== 'undefined' ? window.db : null);
    if (activeDb) {
        activeDb.ref('votes').on('value', function(snapshot) {
            var cloudVotes = snapshot.val() || {};
            localStorage.setItem('votingData', JSON.stringify(cloudVotes));
            
            // Sync local dataVoting array with new votes
            if (typeof syncVotesData === 'function') {
                syncVotesData();
            }
            
            // Call the global callback if defined to update the UI on the fly
            if (typeof window.refreshVotingData === 'function') {
                try {
                    window.refreshVotingData();
                } catch (e) {
                    console.error('Error refreshing UI:', e);
                }
            }
        });
    }
})();


