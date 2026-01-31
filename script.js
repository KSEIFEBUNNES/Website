// ==========================================
// KSEI Website - JavaScript
// ==========================================

// ==========================================
// MOBILE MENU TOGGLE
// ==========================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Close menu when link clicked
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// ==========================================
// DEPARTMENT MODAL FUNCTIONS
// ==========================================
const departmentModals = {
  'ph': {
    title: 'Pengurus Harian',
    description: 'Mengelola operasional dan administrasi KSEI',
    content: `
      <div class="space-y-8">
        <div class="p-8 rounded-2xl border-2 border-orange-500/30" style="background: var(--surface);">
          <h3 class="text-2xl font-bold mb-4 text-orange-500">Tugas Utama</h3>
          <ul class="space-y-3 opacity-90">
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Mengelola administrasi dan operasional KSEI</span>
            </li>
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Koordinasi antar departemen</span>
            </li>
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Manajemen keanggotaan dan kehadiran</span>
            </li>
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Perencanaan dan evaluasi program</span>
            </li>
          </ul>
        </div>
      </div>
    `
  },
  'sdi': {
    title: 'Pengembangan SDI',
    description: 'Kaderisasi dan peningkatan kompetensi anggota'
  },
  'edukasi': {
    title: 'Edukasi dan Riset',
    description: 'Kajian mendalam dan publikasi ekonomi Islam',
    content: `
      <div class="space-y-8">
        <div class="p-8 rounded-2xl border-2 border-orange-500/30" style="background: var(--surface);">
          <h3 class="text-2xl font-bold mb-4 text-orange-500">Program Edukasi</h3>
          <ul class="space-y-3 opacity-90">
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Kajian Ekonomi Islam Mingguan</span>
            </li>
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Seminar dan Konferensi Internasional</span>
            </li>
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Publikasi Jurnal dan Artikel Ilmiah</span>
            </li>
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Research dan Studi Kasus</span>
            </li>
          </ul>
        </div>
      </div>
    `
  },
  'keuangan': {
    title: 'Keuangan dan Bisnis',
    description: 'Pengelolaan keuangan dan kewirausahaan',
    content: `
      <div class="space-y-8">
        <div class="p-8 rounded-2xl border-2 border-orange-500/30" style="background: var(--surface);">
          <h3 class="text-2xl font-bold mb-4 text-orange-500">Program Bisnis</h3>
          <ul class="space-y-3 opacity-90">
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Pengelolaan Kas dan Transparansi Keuangan</span>
            </li>
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Kemitraan Usaha Syariah</span>
            </li>
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Pelatihan Kewirausahaan</span>
            </li>
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Manajemen Investasi Syariah</span>
            </li>
          </ul>
        </div>
      </div>
    `
  },
  'media': {
    title: 'Media dan Jaringan',
    description: 'Branding dan pengembangan networking',
    content: `
      <div class="space-y-8">
        <div class="p-8 rounded-2xl border-2 border-orange-500/30" style="background: var(--surface);">
          <h3 class="text-2xl font-bold mb-4 text-orange-500">Program Media</h3>
          <ul class="space-y-3 opacity-90">
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Manajemen Media Sosial dan Branding</span>
            </li>
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Publikasi Konten Digital</span>
            </li>
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Pengembangan Network Eksternal</span>
            </li>
            <li class="flex gap-3">
              <span class="text-orange-500 text-xl">•</span>
              <span>Event dan Kolaborasi Strategis</span>
            </li>
          </ul>
        </div>
      </div>
    `
  }
};

function openDept(deptId) {
  const modal = document.getElementById(`modal-${deptId}`);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeDept(deptId) {
  const modal = document.getElementById(`modal-${deptId}`);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

// Close modal when clicking outside content
document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
});

// ==========================================
// PRESTASI SECTION
// ==========================================
const prestasiData = {
  'internasional': [
    {
      title: 'Best Idea Business Plan Competition',
      year: '2025',
      organizer: 'Maliki Internasional Competition Of Economic and Business (MICEBIS 11)'
    },
    {
      title: 'Juara 3 Business Plan Competition',
      year: '2025',
      organizer: 'International Islamic Economic Competition (IIEC) '
    },
    {
      title: ' Best Presenter',
      year: '2025',
      organizer: ' International Collaboration Conference On Islamic'
    },
    {
      title: 'Silver Medal',
      year: '2025',
      organizer: 'World Invention Competition and Exhebition (WICE)'
    },
    {
      title: 'Best Presenter Parallel Sessions',
      year: '2025',
      organizer: 'International Conference On Economics, Business and Economic Education'
    },
    {
      title: ' Silver Medal Equal Category',
      year: '2025',
      organizer: 'Karangturi International Choir Competition 2025'
    }
  ],
  'nasional': [
    {
      title: 'Juara 1 Artikel Populer',
      year: '2025',
      organizer: 'Bidang Keilmuan Forum Silahturahmi Studi Ekonomi Islam 2025'
    },
    {
      title: 'Juara 2 Business Plan Competition',
      year: '2025',
      organizer: 'National Sharia Competition'
    },
    {
      title: 'Juara 2 Essay Competition',
      year: '2025',
      organizer: 'National Sharia Competition'
    },
    {
      title: 'Juara 3 lomba karya tulis ilmiah',
      year: '2025',
      organizer: ' Lomba Karya Tulis Ilmiah Iqrishoduna 2025'
    },
    {
      title: ' Juara 3 Essay Competition',
      year: '2025',
      organizer: 'National Essay Competition (NEC) 2025'
    },
    {
      title: 'Juara 2 Graphic Design Competition',
      year: '2025',
      organizer: 'Ekonom Syiar Islam (EKSIS)2025'
    },
    {
      title: 'Best Insight Award',
      year: '2025',
      organizer: 'NIFO REALS COMPETITION 2025'
    },
    {
      title: 'Delegasi UNNES',
      year: '2025',
      organizer: 'Lomba Inovasi Digital Mahasiswa (LIDM) 2025 '
    }
  ],
  'regional': [
    {
      title: 'Juara Harapan 3 Policy Brief',
      year: '2025',
      organizer: 'Temu Ilmiah Regional FoSSEI Regional Jawa Tengah x  KSEI ISSEN UMP'
    },
    {
      title: 'Juara 3 Cabor Volly Ball Putri',
      year: '2025',
      organizer: 'Pekan Olahraga dan Seni (PORSENI) Universitas Negeri Semarang 2025'
    },
    {
      title: 'Peserta Akhwat Terbaik',
      year: '2025',
      organizer: 'Pelatihan Kepemimpinan Islam Tingkat 1 Gelombang 2 UKKI UNNES'
    },
    {
      title: '2 Fungsionaris Awardee Bright Scholarship',
      year: '2024',
      organizer: 'Yayasan Baitul Maal BRIiliant Regional Offile Semarang'
    },
    {
      title: 'Peserta Akhwat Terbaik',
      year: '2025',
      organizer: 'Pelatihan Kepemimpnan Islam Tingkat 2 UKKI UNNES'
    },
    {
      title: 'lolos Tahap 2',
      year: '2025',
      organizer: 'Pekan Kreativitas Mahasiswa (PKM) Riset Humaniora'
    },
    {
      title: 'Lolos Tahap 2',
      year: '2025',
      organizer: 'Program Pembinaan Mahasiswa Wirausaha (P2MW) Tahapan Awal Industri Kreatif, Seni dan Budaya.'
    },
    {
      title: 'Juara 1 Olimpiade',
      year: '2025',
      organizer: 'Ekonomi dan Keuangan Islam (EKIS) CUP 2025'
    },
    {
      title: 'Juara 1 Musabaqoh Tilawatil Quran (MTQ)',
      year: '2025',
      organizer: 'Ekonomi dan Keuangan Islam (EKIS) CUP 2025'
    },
    {
      title: 'Juara 2 Olimpiade',
      year: '2025',
      organizer: 'Ekonomi dan Keuangan Islam (EKIS) CUP 2025'
    },
    {
      title: 'Juara 1 Volly Ball',
      year: '2025',
      organizer: 'Accounting (ACC) CUP 2025'
    },
  ]
};

function showPrestasi(category) {
  const prestasiList = prestasiData[category];
  const modal = document.getElementById('prestasi-modal');
  
  if (!modal) {
    const newModal = document.createElement('div');
    newModal.id = 'prestasi-modal';
    newModal.className = 'modal';
    newModal.innerHTML = `
      <div class="max-w-7xl mx-auto px-6 py-8">
        <button onclick="closePrestasi()" class="flex items-center gap-2 text-white hover:text-orange-500 transition mb-8">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          Kembali
        </button>
        <h1 class="text-4xl md:text-5xl font-bold mb-8">Prestasi ${category.charAt(0).toUpperCase() + category.slice(1)}</h1>
        <div id="prestasi-content" class="space-y-4">
          <!-- Content will be inserted here -->
        </div>
      </div>
    `;
    document.body.appendChild(newModal);
  }

  const prestasiContent = document.getElementById('prestasi-content');
  prestasiContent.innerHTML = prestasiList.map(prestasi => `
    <div class="p-6 rounded-2xl border-2 border-orange-500/30" style="background: var(--surface);">
      <div class="flex items-start justify-between gap-4">
        <div>
          <h3 class="text-xl font-bold text-orange-500 mb-2">${prestasi.title}</h3>
          <p class="opacity-80">${prestasi.organizer}</p>
        </div>
        <span class="px-4 py-2 rounded-lg text-sm font-semibold text-orange-500" style="background: rgba(255,107,53,0.1);">${prestasi.year}</span>
      </div>
    </div>
  `).join('');

  const prestasiModal = document.getElementById('prestasi-modal');
  prestasiModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closePrestasi() {
  const prestasiModal = document.getElementById('prestasi-modal');
  if (prestasiModal) {
    prestasiModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

// Close prestasi modal when clicking outside
document.addEventListener('click', (e) => {
  const prestasiModal = document.getElementById('prestasi-modal');
  if (prestasiModal && e.target === prestasiModal) {
    closePrestasi();
  }
});

// ==========================================
// TESTIMONIAL CAROUSEL (if needed)
// ==========================================
let currentTestimonial = 0;

function nextTestimonial() {
  const testimonials = document.querySelectorAll('.testimonial-card');
  if (testimonials.length > 0) {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    updateTestimonialDisplay();
  }
}

function prevTestimonial() {
  const testimonials = document.querySelectorAll('.testimonial-card');
  if (testimonials.length > 0) {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    updateTestimonialDisplay();
  }
}

function updateTestimonialDisplay() {
  const testimonials = document.querySelectorAll('.testimonial-card');
  testimonials.forEach((card, index) => {
    card.style.display = index === currentTestimonial ? 'block' : 'none';
  });
}

// ==========================================
// FAQ ACCORDION
// ==========================================
function toggleFAQ(element) {
  const content = element.nextElementSibling;
  const icon = element.querySelector('.rotate-icon');

  // Close other FAQs
  document.querySelectorAll('.faq-content').forEach(item => {
    if (item !== content) {
      item.classList.remove('active');
      item.previousElementSibling.classList.remove('active');
      item.previousElementSibling.querySelector('.rotate-icon').classList.remove('active');
    }
  });

  // Toggle current FAQ
  content.classList.toggle('active');
  element.classList.toggle('active');
  icon.classList.toggle('active');
}

// ==========================================
// SMOOTH SCROLL BEHAVIOR
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// ==========================================
// NAVBAR BACKGROUND ON SCROLL
// ==========================================
const navbar = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar?.style.setProperty('background', 'rgba(26,32,46,0.98)');
  } else {
    navbar?.style.setProperty('background', 'rgba(26,32,46,0.9)');
  }
});

// ==========================================
// ANIMATION ON SCROLL
// ==========================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.animate-fade, .animate-slide-left, .animate-slide-right').forEach(el => {
  observer.observe(el);
});

// ==========================================
// KEYBOARD NAVIGATION
// ==========================================
document.addEventListener('keydown', (e) => {
  // ESC to close modals
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal.active').forEach(modal => {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  }
});

// ==========================================
// FORM VALIDATION (if contact form exists)
// ==========================================
function validateForm(form) {
  const inputs = form.querySelectorAll('input, textarea');
  let isValid = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = 'var(--primary)';
      isValid = false;
    } else {
      input.style.borderColor = '';
    }
  });

  return isValid;
}

// ==========================================
// INITIALIZE ON PAGE LOAD
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  console.log('KSEI Website initialized successfully');
  
  // Initialize testimonials if they exist
  updateTestimonialDisplay();
  
  // Trigger animations on page load
  document.querySelectorAll('.animate-fade').forEach((el, index) => {
    el.style.animationDelay = `${index * 0.1}s`;
    el.style.opacity = '1';
  });
});
