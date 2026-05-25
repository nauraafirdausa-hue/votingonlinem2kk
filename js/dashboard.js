/**
 * DASHBOARD.JS - Render voting cards, search, filter, stats, recent activity
 */
document.addEventListener('DOMContentLoaded', function() {
    var session = cekLogin();
    if (!session) return;
    renderNavbar();

    // Sidebar user card
    var sidebarUser = document.getElementById('sidebarUser');
    if (sidebarUser) {
        sidebarUser.innerHTML =
            '<div class="sidebar-avatar">' + session.nama.charAt(0) + '</div>' +
            '<div><div class="sidebar-user-name">' + session.nama + '</div><div class="sidebar-user-class">' + session.kelas + '</div></div>';
    }

    var grid = document.getElementById('votingGrid');
    var searchInput = document.getElementById('searchVoting');
    var filterBtns = document.querySelectorAll('.filter-btn');
    var activityList = document.getElementById('recentActivity');
    var currentFilter = 'semua';

    // ==========================================
    // STATS
    // ==========================================
    function updateStats() {
        var total = dataVoting.length;
        var done = 0;
        dataVoting.forEach(function(v) { if (sudahVoting(v.id)) done++; });
        var el1 = document.getElementById('statsTotal');
        var el2 = document.getElementById('statsDone');
        var el3 = document.getElementById('statsRemaining');
        if (el1) animateNumber(el1, total);
        if (el2) animateNumber(el2, done);
        if (el3) animateNumber(el3, total - done);

        // Update progress ring
        var ring = document.getElementById('progressRing');
        if (ring) {
            var pct = total > 0 ? Math.round((done / total) * 100) : 0;
            var circ = 2 * Math.PI * 38;
            ring.style.strokeDasharray = circ;
            ring.style.strokeDashoffset = circ - (circ * pct / 100);
        }
        var pctText = document.getElementById('progressPct');
        if (pctText) pctText.textContent = (total > 0 ? Math.round((done/total)*100) : 0) + '%';
    }

    function animateNumber(el, target) {
        var start = 0;
        var duration = 600;
        var startTime = null;
        function step(ts) {
            if (!startTime) startTime = ts;
            var progress = Math.min((ts - startTime) / duration, 1);
            el.textContent = Math.floor(progress * target);
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = target;
        }
        requestAnimationFrame(step);
    }

    // ==========================================
    // RENDER VOTING CARDS
    // ==========================================
    function renderVoting(filter, search) {
        filter = filter || 'semua';
        search = search || '';
        var filtered = dataVoting.filter(function(v) {
            var matchSearch = v.judul.toLowerCase().indexOf(search.toLowerCase()) !== -1 ||
                              v.deskripsi.toLowerCase().indexOf(search.toLowerCase()) !== -1 ||
                              v.kategori.toLowerCase().indexOf(search.toLowerCase()) !== -1;
            var voted = sudahVoting(v.id);
            if (filter === 'belum') return !voted && matchSearch;
            if (filter === 'sudah') return voted && matchSearch;
            return matchSearch;
        });

        if (filtered.length === 0) {
            grid.innerHTML = '<div class="empty-state"><div class="empty-icon">📭</div><h3>Tidak ada voting ditemukan</h3><p>Coba ubah filter atau kata kunci pencarian.</p></div>';
            return;
        }

        grid.innerHTML = filtered.map(function(v, i) {
            var voted = sudahVoting(v.id);
            var sisaHari = hitungSisaHari(v.deadline);
            var persen = hitungPersentase(v.sudahMemilih, v.totalPemilih);
            var isExpired = sisaHari <= 0;
            var deadlineColor = isExpired ? 'var(--danger)' : sisaHari <= 3 ? 'var(--danger)' : sisaHari <= 7 ? 'var(--warning)' : 'var(--text-muted)';

            var buttonHtml = '';
            if (voted) {
                buttonHtml = '<button class="btn-voting btn-disabled" disabled>' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Sudah Memilih' +
                    '</button>';
            } else if (isExpired) {
                buttonHtml = '<button class="btn-voting btn-disabled" disabled>' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/></svg> Voting Ditutup' +
                    '</button>';
            } else {
                buttonHtml = '<button class="btn-voting btn-primary" onclick="navigateTo(\'kandidat.html?id=' + v.id + '\')">' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> Mulai Voting' +
                    '</button>';
            }

            return '<div class="voting-card ' + (voted ? 'voted' : '') + '" style="animation-delay:' + (i * 0.08) + 's">' +
                '<div class="card-header">' +
                    '<span class="card-icon">' + v.icon + '</span>' +
                    '<div class="card-badges">' +
                        '<span class="badge badge-' + v.kategori.toLowerCase() + '">' + v.kategori + '</span>' +
                        (voted ? '<span class="badge badge-done">✓ Sudah Memilih</span>' : isExpired ? '<span class="badge" style="background:var(--danger-light);color:var(--danger)">❌ Berakhir</span>' : '<span class="badge badge-active">● Aktif</span>') +
                    '</div>' +
                '</div>' +
                '<h3 class="card-title">' + v.judul + '</h3>' +
                '<p class="card-desc">' + v.deskripsi + '</p>' +
                '<div class="card-meta">' +
                    '<div class="meta-item">' +
                        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' +
                        '<span>' + formatTanggal(v.deadline) + '</span>' +
                    '</div>' +
                    '<div class="meta-item" style="color:' + deadlineColor + '">' +
                        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>' +
                        '<span>' + (!isExpired ? sisaHari + ' hari lagi' : 'Berakhir') + '</span>' +
                    '</div>' +
                '</div>' +
                '<div class="card-progress">' +
                    '<div class="progress-bar"><div class="progress-fill" style="width:' + persen + '%"></div></div>' +
                    '<span class="progress-text">' + v.sudahMemilih + '/' + v.totalPemilih + ' pemilih (' + persen + '%)</span>' +
                '</div>' +
                buttonHtml +
            '</div>';
        }).join('');
    }

    // ==========================================
    // SEARCH
    // ==========================================
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            renderVoting(currentFilter, e.target.value);
        });
    }

    // ==========================================
    // FILTER
    // ==========================================
    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            filterBtns.forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderVoting(currentFilter, searchInput ? searchInput.value : '');
        });
    });

    // ==========================================
    // SIDEBAR
    // ==========================================
    var sidebarLinks = document.querySelectorAll('.sidebar-link');
    sidebarLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            var target = link.dataset.target;
            if (target === 'logout') { e.preventDefault(); logout(); }
        });
    });

    var sidebarToggle = document.getElementById('sidebarToggle');
    var sidebar = document.getElementById('sidebar');
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function() { sidebar.classList.toggle('open'); });
        document.addEventListener('click', function(e) {
            if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        });
    }

    // ==========================================
    // GREETING
    // ==========================================
    var greetEl = document.getElementById('greeting');
    if (greetEl) {
        var hour = new Date().getHours();
        var greet = 'Selamat Malam';
        if (hour >= 5 && hour < 12) greet = 'Selamat Pagi';
        else if (hour >= 12 && hour < 15) greet = 'Selamat Siang';
        else if (hour >= 15 && hour < 18) greet = 'Selamat Sore';
        greetEl.textContent = greet + ', ' + session.nama + '!';
    }

    // ==========================================
    // RECENT ACTIVITY
    // ==========================================
    function renderRecentActivity() {
        if (!activityList) return;
        var allVotes = {};
        try {
            allVotes = JSON.parse(localStorage.getItem('votingData') || '{}');
            if (typeof allVotes !== 'object' || allVotes === null) {
                allVotes = {};
            }
        } catch (e) {
            console.error(e);
            allVotes = {};
        }
        var activities = [];
        for (var key in allVotes) {
            if (!allVotes.hasOwnProperty(key)) continue;
            var voteData = allVotes[key];
            var lastUnderscore = key.lastIndexOf('_');
            if (lastUnderscore === -1) continue;
            var nis = key.substring(0, lastUnderscore);
            var votingId = key.substring(lastUnderscore + 1);

            var siswa = dataSiswa.find(function(s) { return s.nis === nis; });
            var voterName = siswa ? siswa.nama : 'Siswa ' + nis;

            var voting = dataVoting.find(function(v) { return v.id === votingId; });
            if (!voting) continue;

            var kList = dataKandidat[votingId] || [];
            var k = kList.find(function(c) { return c.id === voteData.kandidatId; });

            activities.push({
                voterName: voterName,
                isSelf: (nis === session.nis),
                voting: voting.judul,
                kandidatName: k ? k.nama : 'Unknown',
                time: voteData.timestamp,
                icon: voting.icon
            });
        }
        activities.sort(function(a, b) { return new Date(b.time) - new Date(a.time); });

        if (activities.length > 0) {
            activityList.innerHTML = activities.slice(0, 5).map(function(a) {
                var t = new Date(a.time);
                var displayVoter = a.isSelf ? 'Anda' : a.voterName;
                var boldStyle = a.isSelf ? 'style="color:var(--primary)"' : '';
                return '<div class="activity-item">' +
                    '<div class="activity-icon">' + a.icon + '</div>' +
                    '<div class="activity-info">' +
                        '<div class="activity-text"><strong ' + boldStyle + '>' + displayVoter + '</strong> memilih <strong>' + a.kandidatName + '</strong> pada ' + a.voting + '</div>' +
                        '<div class="activity-time">' + t.toLocaleString('id-ID', {day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}) + '</div>' +
                    '</div>' +
                '</div>';
            }).join('');
        } else {
            activityList.innerHTML = '<div class="activity-empty">Belum ada aktivitas voting.</div>';
        }
    }

    // Expose global refresh function for real-time Firebase sync updates
    window.refreshVotingData = function() {
        updateStats();
        renderVoting(currentFilter, searchInput ? searchInput.value : '');
        renderRecentActivity();
    };

    updateStats();
    renderVoting();
    renderRecentActivity();
});
