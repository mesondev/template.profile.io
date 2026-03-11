//   <script>
    const defaultAccount = {
      name: '220401048',
      password: '20030505'
    };

    const jadwalData = [
      { dosen: 'Dr. Andi Saputra, M.Kom', semester: '6', matkul: 'Pemrograman Web', hari: 'Senin', waktu: '08:00 - 10:00', ruangan: 'Lab Komputer 1' },
      { dosen: 'Siti Rahma, S.Kom., M.T', semester: '6', matkul: 'Sistem Basis Data', hari: 'Senin', waktu: '10:15 - 12:15', ruangan: 'R. 204' },
      { dosen: 'Budi Santoso, M.Kom', semester: '6', matkul: 'Analisis Sistem', hari: 'Selasa', waktu: '08:00 - 10:00', ruangan: 'R. 305' },
      { dosen: 'Maria Yosephina, M.Cs', semester: '6', matkul: 'Interaksi Manusia dan Komputer', hari: 'Rabu', waktu: '09:00 - 11:00', ruangan: 'R. Multimedia' },
      { dosen: 'Ir. Joko Prabowo, M.T', semester: '6', matkul: 'Jaringan Komputer', hari: 'Kamis', waktu: '08:00 - 10:00', ruangan: 'Lab Jaringan' },
      { dosen: 'Yuliana Karet, S.Kom., M.Kom', semester: '6', matkul: 'Manajemen Proyek TI', hari: 'Kamis', waktu: '13:00 - 15:00', ruangan: 'R. 202' },
      { dosen: 'Rudi Hartono, M.Kom', semester: '6', matkul: 'Keamanan Informasi', hari: 'Jumat', waktu: '08:30 - 10:30', ruangan: 'R. 207' },
      { dosen: 'Dian Lestari, M.Kom', semester: '6', matkul: 'Kewirausahaan Digital', hari: 'Jumat', waktu: '10:45 - 12:15', ruangan: 'R. 101' }
    ];

    const aktivitasData = [
      { icon: '🎓', title: 'Seminar Teknologi Kampus', desc: 'Mengikuti seminar pengembangan aplikasi digital dan transformasi teknologi di lingkungan kampus.' },
      { icon: '📖', title: 'Kunjungan Perpustakaan', desc: 'Rutin melakukan kunjungan untuk membaca referensi, mengerjakan tugas, dan riset akademik.' },
      { icon: '🤝', title: 'Rapat Organisasi Mahasiswa', desc: 'Aktif berkontribusi dalam perencanaan agenda organisasi dan pengembangan program mahasiswa.' },
      { icon: '💻', title: 'Workshop Web Development', desc: 'Mengikuti pelatihan HTML, CSS, JavaScript, dan desain antarmuka modern.' },
      { icon: '🏆', title: 'Lomba Inovasi Digital', desc: 'Berpartisipasi dalam lomba ide kreatif berbasis teknologi untuk kampus modern.' }
    ];

    const komunitasData = [
      { icon: '🤝', title: 'Himpunan Mahasiswa Sistem Informasi', desc: 'Aktif sebagai anggota divisi pengembangan digital dan dokumentasi kegiatan.', anggota: '68 Anggota', jabatan: 'Anggota Aktif', fokus: 'Akademik & Kepemimpinan' },
      { icon: '🌐', title: 'Komunitas Web Developer Kampus', desc: 'Belajar bersama tentang front-end, dashboard interaktif, dan pengembangan website responsif.', anggota: '35 Anggota', jabatan: 'Koordinator Tim UI', fokus: 'Teknologi Web' },
      { icon: '📚', title: 'Komunitas Literasi Digital', desc: 'Mendorong budaya baca dan pemanfaatan perpustakaan digital di lingkungan kampus.', anggota: '24 Anggota', jabatan: 'Relawan Program', fokus: 'Literasi & Edukasi' }
    ];

    const projectData = [
      { icon: '🚀', title: 'Dashboard Portofolio Kampus', desc: 'Membangun aplikasi dashboard mahasiswa modern dengan HTML, CSS, JavaScript, tabel, dan grafik.', progress: '92%', status: 'Selesai', tools: 'HTML, CSS, JS' },
      { icon: '🗂️', title: 'Sistem Arsip Dokumen', desc: 'Membuat rancangan sistem penyimpanan dokumen akademik secara terstruktur dan digital.', progress: '80%', status: 'Berjalan', tools: 'UI/UX, Database' },
      { icon: '📊', title: 'Visualisasi Data Akademik', desc: 'Mendesain grafik nilai, kehadiran, dan aktivitas mahasiswa untuk keperluan monitoring.', progress: '76%', status: 'Berjalan', tools: 'Chart.js, JS' },
      { icon: '📱', title: 'Mockup Aplikasi Kampus', desc: 'Membuat desain tampilan aplikasi kampus mobile dengan konsep modern dan responsif.', progress: '88%', status: 'Prototype', tools: 'Figma, UI Design' }
    ];

    const kunjunganPerpus = {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
      data: [3, 4, 2, 5, 6, 4, 3, 5, 4, 6, 3, 3]
    };

    const distribusiAktivitas = {
      labels: ['Akademik', 'Organisasi', 'Workshop', 'Perpustakaan', 'Kompetisi'],
      data: [30, 22, 18, 20, 10]
    };

    const organisasiGrafik = {
      labels: ['Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'],
      data: [2, 4, 6, 8, 10]
    };

    const projectGrafik = {
      labels: ['Portofolio', 'Arsip', 'Visualisasi', 'Mockup'],
      data: [92, 80, 76, 88]
    };

    const authScreen = document.getElementById('authScreen');
    const dashboardScreen = document.getElementById('dashboardScreen');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const showLoginBtn = document.getElementById('showLoginBtn');
    const showRegisterBtn = document.getElementById('showRegisterBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    function showLogin() {
      loginForm.classList.remove('hidden');
      registerForm.classList.add('hidden');
      showLoginBtn.classList.add('active');
      showRegisterBtn.classList.remove('active');
    }

    function showRegister() {
      registerForm.classList.remove('hidden');
      loginForm.classList.add('hidden');
      showRegisterBtn.classList.add('active');
      showLoginBtn.classList.remove('active');
    }

    showLoginBtn.addEventListener('click', showLogin);
    showRegisterBtn.addEventListener('click', showRegister);

    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Registrasi berhasil. Silakan login menggunakan akun demo Name 220401048 dan password 20030505.');
      showLogin();
    });

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const loginName = document.getElementById('loginName').value.trim();
      const loginPassword = document.getElementById('loginPassword').value.trim();

      if (loginName === defaultAccount.name && loginPassword === defaultAccount.password) {
        authScreen.classList.add('hidden');
        dashboardScreen.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        alert('Login gagal. Gunakan Name 220401048 dan password 20030505.');
      }
    });

    logoutBtn.addEventListener('click', () => {
      dashboardScreen.classList.add('hidden');
      authScreen.classList.remove('hidden');
      showLogin();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const jadwalBody = document.getElementById('jadwalBody');
    jadwalData.forEach((item, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${item.dosen}</td>
        <td><span class="badge badge-accent">Semester ${item.semester}</span></td>
        <td>${item.matkul}</td>
        <td><span class="badge badge-info">${item.hari}</span></td>
        <td>${item.waktu}</td>
        <td><span class="badge badge-success">${item.ruangan}</span></td>
      `;
      jadwalBody.appendChild(tr);
    });

    const activityList = document.getElementById('activityList');
    aktivitasData.forEach(item => {
      const div = document.createElement('div');
      div.className = 'activity-item';
      div.innerHTML = `
        <div class="activity-icon">${item.icon}</div>
        <div>
          <h4>${item.title}</h4>
          <p>${item.desc}</p>
        </div>
      `;
      activityList.appendChild(div);
    });

    const communityList = document.getElementById('communityList');
    komunitasData.forEach(item => {
      const div = document.createElement('div');
      div.className = 'community-card';
      div.innerHTML = `
        <div class="community-head">
          <div class="community-icon">${item.icon}</div>
          <div>
            <h4>${item.title}</h4>
            <p>${item.desc}</p>
          </div>
        </div>
        <div class="metric-row">
          <div class="metric-box"><span>Jumlah</span><strong>${item.anggota}</strong></div>
          <div class="metric-box"><span>Peran</span><strong>${item.jabatan}</strong></div>
          <div class="metric-box"><span>Fokus</span><strong>${item.fokus}</strong></div>
        </div>
      `;
      communityList.appendChild(div);
    });

    const projectList = document.getElementById('projectList');
    projectData.forEach(item => {
      const div = document.createElement('div');
      div.className = 'project-card';
      div.innerHTML = `
        <div class="project-head">
          <div class="project-icon">${item.icon}</div>
          <div>
            <h4>${item.title}</h4>
            <p>${item.desc}</p>
          </div>
        </div>
        <div class="metric-row">
          <div class="metric-box"><span>Progress</span><strong>${item.progress}</strong></div>
          <div class="metric-box"><span>Status</span><strong>${item.status}</strong></div>
          <div class="metric-box"><span>Tools</span><strong>${item.tools}</strong></div>
        </div>
      `;
      projectList.appendChild(div);
    });

    new Chart(document.getElementById('libraryChart'), {
      type: 'bar',
      data: {
        labels: kunjunganPerpus.labels,
        datasets: [{
          label: 'Jumlah Kunjungan',
          data: kunjunganPerpus.data,
          backgroundColor: [
            'rgba(56,189,248,0.75)','rgba(34,197,94,0.75)','rgba(129,140,248,0.75)','rgba(236,72,153,0.75)',
            'rgba(245,158,11,0.75)','rgba(56,189,248,0.75)','rgba(34,197,94,0.75)','rgba(129,140,248,0.75)',
            'rgba(236,72,153,0.75)','rgba(245,158,11,0.75)','rgba(56,189,248,0.75)','rgba(34,197,94,0.75)'
          ],
          borderRadius: 12
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#eef4ff' } } },
        scales: {
          y: { beginAtZero: true, ticks: { color: '#a9b8d9' }, grid: { color: 'rgba(255,255,255,0.08)' } },
          x: { ticks: { color: '#a9b8d9' }, grid: { display: false } }
        }
      }
    });

    new Chart(document.getElementById('activityChart'), {
      type: 'doughnut',
      data: {
        labels: distribusiAktivitas.labels,
        datasets: [{
          data: distribusiAktivitas.data,
          backgroundColor: [
            'rgba(56,189,248,0.85)',
            'rgba(129,140,248,0.85)',
            'rgba(245,158,11,0.85)',
            'rgba(34,197,94,0.85)',
            'rgba(236,72,153,0.85)'
          ],
          borderColor: 'rgba(7,17,31,0.9)',
          borderWidth: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#eef4ff', padding: 18 }
          }
        }
      }
    });

    new Chart(document.getElementById('organizationChart'), {
      type: 'line',
      data: {
        labels: organisasiGrafik.labels,
        datasets: [{
          label: 'Partisipasi Organisasi',
          data: organisasiGrafik.data,
          fill: true,
          tension: 0.35,
          borderColor: 'rgba(56,189,248,1)',
          backgroundColor: 'rgba(56,189,248,0.18)',
          pointBackgroundColor: 'rgba(129,140,248,1)',
          pointRadius: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#eef4ff' } } },
        scales: {
          y: { beginAtZero: true, ticks: { color: '#a9b8d9' }, grid: { color: 'rgba(255,255,255,0.08)' } },
          x: { ticks: { color: '#a9b8d9' }, grid: { display: false } }
        }
      }
    });

    new Chart(document.getElementById('projectChart'), {
      type: 'radar',
      data: {
        labels: projectGrafik.labels,
        datasets: [{
          label: 'Progress Project (%)',
          data: projectGrafik.data,
          backgroundColor: 'rgba(129,140,248,0.20)',
          borderColor: 'rgba(129,140,248,1)',
          pointBackgroundColor: 'rgba(34,197,94,1)',
          pointRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#eef4ff' } } },
        scales: {
          r: {
            angleLines: { color: 'rgba(255,255,255,0.08)' },
            grid: { color: 'rgba(255,255,255,0.08)' },
            pointLabels: { color: '#eef4ff' },
            ticks: { color: '#a9b8d9', backdropColor: 'transparent' }
          }
        }
      }
    });

    const toggleThemeBtn = document.getElementById('toggleTheme');
    let lightMode = false;

    toggleThemeBtn.addEventListener('click', () => {
      lightMode = !lightMode;
      if (lightMode) {
        document.documentElement.style.setProperty('--panel', 'rgba(255,255,255,0.86)');
        document.documentElement.style.setProperty('--text', '#0f172a');
        document.documentElement.style.setProperty('--muted', '#475569');
        document.documentElement.style.setProperty('--border', 'rgba(15,23,42,0.08)');
        document.body.style.background = 'linear-gradient(135deg, #eff6ff 0%, #f8fafc 55%, #dbeafe 100%)';
        toggleThemeBtn.textContent = '☀️ Mode';
      } else {
        document.documentElement.style.setProperty('--panel', 'rgba(255,255,255,0.08)');
        document.documentElement.style.setProperty('--text', '#eef4ff');
        document.documentElement.style.setProperty('--muted', '#a9b8d9');
        document.documentElement.style.setProperty('--border', 'rgba(255,255,255,0.12)');
        document.body.style.background = 'radial-gradient(circle at top right, rgba(56,189,248,0.20), transparent 22%), radial-gradient(circle at bottom left, rgba(129,140,248,0.22), transparent 30%), linear-gradient(135deg, #07111f 0%, #0d1b2f 45%, #08111d 100%)';
        toggleThemeBtn.textContent = '🌙 Mode';
      }
    });

    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
      });
    });
//   </script>