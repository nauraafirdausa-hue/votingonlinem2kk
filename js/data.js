/**
 * DATA.JS - Sistem Voting Sekolah Digital
 * Berisi semua data dummy untuk login, voting, dan kandidat
 */

const dataSiswa = [
    { nis: "12345", password: "siswa123", nama: "Budi Utomo", kelas: "XII-IPA-1" },
    { nis: "67890", password: "osis2026", nama: "Siti Rahma", kelas: "XII-IPS-2" },
    { nis: "0098132323", password: "JDNFPO", nama: "Deandra", kelas: "XII-IPA-1" },
    { nis: "0102850940", password: "K74NQS", nama: "Fariz", kelas: "XII-IPA-1" },
    { nis: "3096838746", password: "RHJY95", nama: "Rafi", kelas: "XII-IPA-2" },
    { nis: "3106340519", password: "J17FPM", nama: "Naura", kelas: "XII-IPA-2" },
    { nis: "3106695448", password: "NM08TJ", nama: "Naila", kelas: "XII-IPS-1" },
    { nis: "3092584454", password: "32GVQ0", nama: "Intan", kelas: "XII-IPS-1" }
];

const dataVoting = [
    { id:"v1", judul:"Pemilihan Ketua OSIS", deskripsi:"Pemilihan Ketua OSIS periode 2026/2027.", kategori:"OSIS", status:"aktif", deadline:"2026-06-15", icon:"🏛️", totalPemilih:450, sudahMemilih:287 },
    { id:"v2", judul:"Pemilihan Wakil Ketua OSIS", deskripsi:"Pemilihan Wakil Ketua OSIS periode 2026/2027.", kategori:"OSIS", status:"aktif", deadline:"2026-06-15", icon:"🤝", totalPemilih:450, sudahMemilih:195 },
    { id:"v3", judul:"Pemilihan Ketua Kelas XII-IPA-1", deskripsi:"Pemilihan Ketua Kelas semester genap.", kategori:"Kelas", status:"aktif", deadline:"2026-05-30", icon:"👨‍🎓", totalPemilih:36, sudahMemilih:20 },
    { id:"v4", judul:"Pemilihan Sekretaris Kelas", deskripsi:"Pemilihan Sekretaris Kelas XII-IPA-1.", kategori:"Kelas", status:"aktif", deadline:"2026-05-30", icon:"📝", totalPemilih:36, sudahMemilih:15 },
    { id:"v5", judul:"Pemilihan Bendahara Kelas", deskripsi:"Pemilihan Bendahara Kelas XII-IPA-1.", kategori:"Kelas", status:"aktif", deadline:"2026-05-30", icon:"💰", totalPemilih:36, sudahMemilih:18 },
    { id:"v6", judul:"Voting Tema Prom Night 2026", deskripsi:"Pemilihan tema acara Prom Night angkatan 2026.", kategori:"Event", status:"aktif", deadline:"2026-06-01", icon:"🎉", totalPemilih:180, sudahMemilih:95 }
];

const dataKandidat = {
    "v1": [
        { id:"k1", nama:"Farhan Adi Nugroho", kelas:"XI-IPA-2", foto:"assets/images/kandidat_1.png", visi:"Membangun OSIS yang inovatif, inklusif, dan berdampak nyata.", misi:["Digitalisasi kegiatan OSIS","Program mentoring antar angkatan","Festival kreativitas bulanan"], nomorUrut:1 },
        { id:"k2", nama:"Aisyah Rahmawati", kelas:"XI-IPA-1", foto:"assets/images/kandidat_2.png", visi:"Mewujudkan OSIS sebagai wadah aspirasi siswa yang transparan.", misi:["Kotak aspirasi digital","Laporan keuangan transparan","Kolaborasi komunitas luar"], nomorUrut:2 },
        { id:"k3", nama:"Dimas Arya Pratama", kelas:"XI-IPS-1", foto:"assets/images/kandidat_3.png", visi:"Menciptakan lingkungan sekolah yang aktif dan kreatif.", misi:["Turnamen olahraga antar kelas","Workshop skill development","Green school initiative"], nomorUrut:3 }
    ],
    "v2": [
        { id:"k4", nama:"Putri Ayu Lestari", kelas:"XI-IPA-3", foto:"assets/images/kandidat_4.png", visi:"Menjembatani aspirasi siswa dengan program OSIS.", misi:["Forum diskusi rutin","Pendampingan organisasi kelas","Program anti-bullying"], nomorUrut:1 },
        { id:"k5", nama:"Reza Mahendra", kelas:"XI-IPS-2", foto:"assets/images/kandidat_5.png", visi:"Mendorong partisipasi aktif seluruh siswa.", misi:["Platform digital OSIS","Event lintas jurusan","Penguatan ekstrakurikuler"], nomorUrut:2 }
    ],
    "v3": [
        { id:"k6", nama:"Nadia Safitri", kelas:"XII-IPA-1", foto:"assets/images/kandidat_6.png", visi:"Memimpin kelas dengan semangat kebersamaan.", misi:["Jadwal piket terstruktur","Kelompok belajar aktif","Kegiatan bonding kelas"], nomorUrut:1 },
        { id:"k7", nama:"Bagas Firmansyah", kelas:"XII-IPA-1", foto:"assets/images/kandidat_1.png", visi:"Menjadikan kelas tempat belajar yang nyaman.", misi:["Komunikasi terbuka","Dekorasi kelas kreatif","Study group mingguan"], nomorUrut:2 }
    ],
    "v4": [
        { id:"k8", nama:"Anisa Dewi Pertiwi", kelas:"XII-IPA-1", foto:"assets/images/kandidat_4.png", visi:"Mengelola administrasi kelas secara rapi dan digital.", misi:["Arsip digital kelas","Notulen rapat online","Pengumuman terstruktur"], nomorUrut:1 },
        { id:"k9", nama:"Rizky Dwi Cahyono", kelas:"XII-IPA-1", foto:"assets/images/kandidat_3.png", visi:"Menjadi sekretaris yang cekatan dan bertanggung jawab.", misi:["Sistem pengingat tugas","Database nilai kelas","Laporan kegiatan mingguan"], nomorUrut:2 }
    ],
    "v5": [
        { id:"k10", nama:"Maya Indah Sari", kelas:"XII-IPA-1", foto:"assets/images/kandidat_2.png", visi:"Mengelola keuangan kelas dengan transparan.", misi:["Laporan keuangan bulanan","Sistem iuran digital","Dana darurat kelas"], nomorUrut:1 },
        { id:"k11", nama:"Farel Aditya Putra", kelas:"XII-IPA-1", foto:"assets/images/kandidat_5.png", visi:"Memastikan kas kelas untuk kepentingan bersama.", misi:["Transparansi pengeluaran","Proposal kegiatan terencana","Tabungan kelas wisata"], nomorUrut:2 }
    ],
    "v6": [
        { id:"k12", nama:"Enchanted Garden", kelas:"Tema #1", foto:"assets/images/kandidat_6.png", visi:"Taman ajaib dengan dekorasi bunga dan nuansa magical.", misi:["Dekorasi floral premium","Photo booth garden","Live acoustic music"], nomorUrut:1 },
        { id:"k13", nama:"Starry Night Gala", kelas:"Tema #2", foto:"assets/images/kandidat_1.png", visi:"Malam berbintang dengan dekorasi glamour dan elegan.", misi:["Dekorasi langit berbintang","Red carpet entrance","DJ performance"], nomorUrut:2 },
        { id:"k14", nama:"Neon Dreams", kelas:"Tema #3", foto:"assets/images/kandidat_3.png", visi:"Pesta neon futuristik dengan lighting modern.", misi:["Neon light installation","LED dance floor","UV glow party"], nomorUrut:3 }
    ]
};

// Helper functions
function formatTanggal(dateString) {
    const bulan = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    const d = new Date(dateString);
    return d.getDate() + ' ' + bulan[d.getMonth()] + ' ' + d.getFullYear();
}

function hitungSisaHari(deadline) {
    return Math.ceil((new Date(deadline) - new Date()) / (1000*60*60*24));
}

function hitungPersentase(sudah, total) {
    return total === 0 ? 0 : Math.round((sudah / total) * 100);
}

// Dynamically update dataVoting based on localStorage votes
function syncVotesData() {
    try {
        const votes = JSON.parse(localStorage.getItem('votingData') || '{}');
        const baselines = { v1: 287, v2: 195, v3: 20, v4: 15, v5: 18, v6: 95 };
        dataVoting.forEach(function(v) {
            let extraVotes = 0;
            for (let key in votes) {
                if (key.endsWith('_' + v.id)) {
                    extraVotes++;
                }
            }
            const baseline = baselines[v.id] || 0;
            v.sudahMemilih = baseline + extraVotes;
        });
    } catch (e) {
        console.error('Failed to sync votingData:', e);
    }
}
// Run sync initially
syncVotesData();

// Helper to calculate tallies for each candidate of a voting event
function getCandidateVotes(votingId) {
    const voting = dataVoting.find(function(v) { return v.id === votingId; });
    if (!voting) return {};
    const candidates = dataKandidat[votingId] || [];
    
    // Count how many actual votes in localStorage
    let extraVotes = 0;
    let localData = {};
    try {
        localData = JSON.parse(localStorage.getItem('votingData') || '{}');
        for (let key in localData) {
            if (key.endsWith('_' + votingId)) {
                extraVotes++;
            }
        }
    } catch (e) {}

    // Distribute original mock votes (total minus extraVotes) deterministically
    let mockTotal = voting.sudahMemilih - extraVotes;
    let votesMap = {};
    
    if (candidates.length === 2) {
        votesMap[candidates[0].id] = Math.round(mockTotal * 0.54);
        votesMap[candidates[1].id] = mockTotal - votesMap[candidates[0].id];
    } else if (candidates.length === 3) {
        votesMap[candidates[0].id] = Math.round(mockTotal * 0.45);
        votesMap[candidates[1].id] = Math.round(mockTotal * 0.35);
        votesMap[candidates[2].id] = mockTotal - votesMap[candidates[0].id] - votesMap[candidates[1].id];
    } else {
        candidates.forEach(function(c, idx) {
            if (idx === 0) {
                votesMap[c.id] = mockTotal;
            } else {
                votesMap[c.id] = 0;
            }
        });
    }
    
    // Credit the actual votes from localStorage to the selected candidate
    for (let key in localData) {
        if (key.endsWith('_' + votingId)) {
            const vote = localData[key];
            if (votesMap[vote.kandidatId] !== undefined) {
                votesMap[vote.kandidatId]++;
            } else {
                votesMap[vote.kandidatId] = 1;
            }
        }
    }
    
    return votesMap;
}
