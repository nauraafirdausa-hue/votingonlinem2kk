/**
 * LOGIN.JS - Autentikasi login siswa
 */
document.addEventListener('DOMContentLoaded', () => {
    // Redirect jika sudah login
    if (getSession()) {
        window.location.href = 'dashboard.html';
        return;
    }

    const form = document.getElementById('loginForm');
    const nisInput = document.getElementById('nisInput');
    const passInput = document.getElementById('passInput');
    const togglePass = document.getElementById('togglePass');
    const btnLogin = document.getElementById('btnLogin');
    const errorBox = document.getElementById('errorBox');

    // Toggle password visibility
    togglePass.addEventListener('click', () => {
        const type = passInput.type === 'password' ? 'text' : 'password';
        passInput.type = type;
        togglePass.innerHTML = type === 'password' 
            ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
            : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
    });

    // Form submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nis = nisInput.value.trim();
        const password = passInput.value.trim();

        // Validasi kosong
        if (!nis || !password) {
            showError('NIS dan Password harus diisi!');
            return;
        }

        // Loading state
        btnLogin.disabled = true;
        btnLogin.innerHTML = '<span class="spinner"></span> Memverifikasi...';

        // Simulasi delay
        setTimeout(() => {
            const siswa = dataSiswa.find(s => s.nis === nis && s.password === password);
            if (siswa) {
                // Simpan session
                localStorage.setItem('votingSession', JSON.stringify({
                    nis: siswa.nis,
                    nama: siswa.nama,
                    kelas: siswa.kelas,
                    loginTime: new Date().toISOString()
                }));
                showToast('Login berhasil! Selamat datang, ' + siswa.nama, 'success');
                setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
            } else {
                showError('NIS atau Password salah! Silakan coba lagi.');
                showToast('Login gagal! Periksa NIS dan Password Anda.', 'error');
                btnLogin.disabled = false;
                btnLogin.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3"/></svg> Masuk';
                passInput.value = '';
                passInput.focus();
            }
        }, 1200);
    });

    function showError(msg) {
        errorBox.innerHTML = `
            <div class="error-content">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                <span>${msg}</span>
            </div>
            <button class="error-close" onclick="document.getElementById('errorBox').classList.remove('show')">×</button>
        `;
        errorBox.classList.add('show');
    }

    // Input animations
    [nisInput, passInput].forEach(input => {
        input.addEventListener('focus', () => input.parentElement.classList.add('focused'));
        input.addEventListener('blur', () => {
            if (!input.value) input.parentElement.classList.remove('focused');
        });
    });
});
