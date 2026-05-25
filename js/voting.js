/**
 * VOTING.JS - Pilih kandidat, modal konfirmasi, simpan suara
 */
document.addEventListener('DOMContentLoaded', function() {
    var session = cekLogin();
    if (!session) return;
    renderNavbar();

    // Ambil voting ID dari URL
    var params = new URLSearchParams(window.location.search);
    var votingId = params.get('id');
    if (!votingId) { navigateTo('dashboard.html'); return; }

    // Cek sudah voting
    if (sudahVoting(votingId)) {
        showToast('Anda sudah memilih pada voting ini. ✅', 'info');
        setTimeout(function() { navigateTo('dashboard.html'); }, 1500);
        return;
    }

    // Cari data voting & kandidat
    var voting = dataVoting.find(function(v) { return v.id === votingId; });
    var kandidat = dataKandidat[votingId];
    if (!voting || !kandidat) { navigateTo('dashboard.html'); return; }

    // Cek deadline
    if (hitungSisaHari(voting.deadline) <= 0) {
        showToast('Voting ini sudah berakhir. ❌', 'error');
        setTimeout(function() { navigateTo('dashboard.html'); }, 1500);
        return;
    }

    // Render judul
    var titleEl = document.getElementById('votingTitle');
    var subtitleEl = document.getElementById('votingSubtitle');
    if (titleEl) titleEl.textContent = voting.judul;
    if (subtitleEl) subtitleEl.textContent = voting.deskripsi;

    // Back button
    var backBtn = document.getElementById('backBtn');
    if (backBtn) backBtn.addEventListener('click', function() { navigateTo('dashboard.html'); });

    // Render kandidat cards
    var grid = document.getElementById('kandidatGrid');
    if (!grid) return;
    grid.innerHTML = kandidat.map(function(k, i) {
        return '<div class="kandidat-card" style="animation-delay:' + (i * 0.1) + 's" data-id="' + k.id + '">' +
            '<div class="kandidat-number">' + k.nomorUrut + '</div>' +
            '<div class="kandidat-photo-wrap">' +
                '<img src="' + k.foto + '" alt="Foto ' + k.nama + '" class="kandidat-photo" ' +
                     'onerror="this.src=\'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22><rect fill=%22%232563eb%22 width=%22400%22 height=%22300%22/><text x=%2250%25%22 y=%2250%25%22 fill=%22white%22 font-size=%22100%22 font-family=%22sans-serif%22 text-anchor=%22middle%22 dy=%22.35em%22>' + k.nama.charAt(0) + '</text></svg>\'">' +
            '</div>' +
            '<div class="kandidat-info">' +
                '<div class="kandidat-nama">' + k.nama + '</div>' +
                '<span class="kandidat-kelas">' + k.kelas + '</span>' +
                '<div class="kandidat-visi"><h4>Visi</h4><p>' + k.visi + '</p></div>' +
                '<div class="kandidat-misi"><h4>Misi</h4><ul>' +
                    k.misi.map(function(m) { return '<li>' + m + '</li>'; }).join('') +
                '</ul></div>' +
                '<button class="btn-pilih" onclick="pilihKandidat(\'' + k.id + '\',\'' + k.nama.replace(/'/g,"&#39;") + '\',\'' + k.foto + '\')">' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>' +
                    'Pilih Kandidat Ini' +
                '</button>' +
            '</div>' +
        '</div>';
    }).join('');
});

// ==========================================
// MODAL KONFIRMASI
// ==========================================
function pilihKandidat(kandidatId, nama, foto) {
    var modal = document.getElementById('confirmModal');
    var modalName = document.getElementById('modalName');
    var modalPhoto = document.getElementById('modalPhoto');
    if (!modal || !modalName || !modalPhoto) return;

    modalName.textContent = nama;
    modalPhoto.src = foto;
    modalPhoto.onerror = function() {
        this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60"><rect fill="%232563eb" width="60" height="60" rx="10"/><text x="50%" y="50%" fill="white" font-size="28" text-anchor="middle" dy=".35em">' + nama.charAt(0) + '</text></svg>';
    };

    modal.classList.add('show');

    document.getElementById('btnKonfirmasi').onclick = function() { konfirmasiVoting(kandidatId); };
    document.getElementById('btnBatal').onclick = function() { modal.classList.remove('show'); };
    modal.onclick = function(e) { if (e.target === modal) modal.classList.remove('show'); };

    // Trap keyboard
    document.addEventListener('keydown', function escClose(e) {
        if (e.key === 'Escape') { modal.classList.remove('show'); document.removeEventListener('keydown', escClose); }
    });
}

function konfirmasiVoting(kandidatId) {
    var params = new URLSearchParams(window.location.search);
    var votingId = params.get('id');
    var modal = document.getElementById('confirmModal');

    var btn = document.getElementById('btnKonfirmasi');
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Menyimpan...';

    setTimeout(function() {
        var success = simpanVoting(votingId, kandidatId);
        if (success) {
            modal.classList.remove('show');
            showToast('Suara berhasil disimpan! 🎉', 'success');
            setTimeout(function() { navigateTo('sukses.html?voting=' + votingId); }, 900);
        } else {
            showToast('Kamu sudah memilih pada voting ini.', 'warning');
            modal.classList.remove('show');
            setTimeout(function() { navigateTo('dashboard.html'); }, 1200);
        }
    }, 800);
}
