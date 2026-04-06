// ===== FARM-SEC Main JavaScript =====

// ===== LOADER =====
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 1500);
});

// ===== HEADER SCROLL EFFECT =====
const header = document.getElementById('header');
const scrollTop = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  // Header shadow on scroll
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Scroll to top button
  if (window.scrollY > 500) {
    scrollTop.classList.add('visible');
  } else {
    scrollTop.classList.remove('visible');
  }

  // Active nav link
  updateActiveNav();
});

// ===== MOBILE MENU =====
function toggleMenu() {
  const navMenu = document.getElementById('navMenu');
  const menuToggle = document.getElementById('menuToggle');
  navMenu.classList.toggle('open');
  menuToggle.classList.toggle('active');
}

// Close menu on link click (mobile)
document.querySelectorAll('.nav-menu a:not(.nav-login)').forEach(link => {
  link.addEventListener('click', () => {
    const navMenu = document.getElementById('navMenu');
    const menuToggle = document.getElementById('menuToggle');
    navMenu.classList.remove('open');
    menuToggle.classList.remove('active');
  });
});

// ===== ACTIVE NAV UPDATE =====
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a:not(.nav-login)');
  
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ===== SCROLL TO TOP =====
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger animation delay based on index within parent
      const siblings = entry.target.parentElement.querySelectorAll('.animate-on-scroll');
      let delay = 0;
      siblings.forEach((sibling, i) => {
        if (sibling === entry.target) {
          delay = i * 100;
        }
      });
      
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const counters = document.querySelectorAll('[data-target]');
  
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
          current += step;
          if (current < target) {
            entry.target.textContent = Math.floor(current).toLocaleString('ar-EG');
            requestAnimationFrame(updateCounter);
          } else {
            entry.target.textContent = target.toLocaleString('ar-EG');
          }
        };
        
        updateCounter();
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));
}

animateCounters();

// ===== CALCULATOR LOGIC =====
const cropData = {
  wheat: {
    name: 'القمح',
    waterPerHectare: { arid: 6500, 'semi-arid': 5500, mediterranean: 4500, tropical: 5000, temperate: 4000 },
    seedPerHectare: 150,
    fertilizer: 'نيتروجين 120 كجم/هكتار + فوسفور 60 كجم/هكتار',
    irrigation: { clay: 'ري سطحي', sandy: 'ري بالرش', loamy: 'ري بالرش أو سطحي', silt: 'ري سطحي' },
    tips: 'يفضل الزراعة في الموسم الشتوي مع مراعاة التناوب المحصولي'
  },
  rice: {
    name: 'الأرز',
    waterPerHectare: { arid: 12000, 'semi-arid': 10000, mediterranean: 9000, tropical: 8000, temperate: 8500 },
    seedPerHectare: 80,
    fertilizer: 'نيتروجين 150 كجم/هكتار + فوسفور 40 كجم/هكتار + بوتاسيوم 40 كجم/هكتار',
    irrigation: { clay: 'ري غمر', sandy: 'غير مناسب للرمل', loamy: 'ري غمر', silt: 'ري غمر' },
    tips: 'يحتاج إلى تربة غمرية ودرجة حرارة عالية'
  },
  corn: {
    name: 'الذرة',
    waterPerHectare: { arid: 7000, 'semi-arid': 6000, mediterranean: 5000, tropical: 5500, temperate: 4500 },
    seedPerHectare: 25,
    fertilizer: 'نيتروجين 180 كجم/هكتار + فوسفور 80 كجم/هكتار',
    irrigation: { clay: 'ري بالتنقيط', sandy: 'ري بالتنقيط', loamy: 'ري بالرش أو التنقيط', silt: 'ري بالرش' },
    tips: 'يفضل الزراعة في الموسم الصيفي وتجنب فترات الصقيع'
  },
  tomato: {
    name: 'الطماطم',
    waterPerHectare: { arid: 8000, 'semi-arid': 7000, mediterranean: 6000, tropical: 6500, temperate: 5500 },
    seedPerHectare: 0.4,
    fertilizer: 'نيتروجين 200 كجم/هكتار + فوسفور 100 كجم/هكتار + بوتاسيوم 150 كجم/هكتار',
    irrigation: { clay: 'ري بالتنقيط', sandy: 'ري بالتنقيط', loamy: 'ري بالتنقيط', silt: 'ري بالتنقيط' },
    tips: 'يحتاج إلى دعامات ورش وقائي ضد الأمراض الفطرية'
  },
  potato: {
    name: 'البطاطس',
    waterPerHectare: { arid: 6000, 'semi-arid': 5000, mediterranean: 4500, tropical: 5000, temperate: 4000 },
    seedPerHectare: 2500,
    fertilizer: 'نيتروجين 150 كجم/هكتار + فوسفور 120 كجم/هكتار + بوتاسيوم 180 كجم/هكتار',
    irrigation: { clay: 'ري بالرش', sandy: 'ري بالتنقيط', loamy: 'ري بالرش', silt: 'ري بالرش' },
    tips: 'يفضل التربة الخفيفة جيدة الصرف وتجنب الري الزائد'
  },
  olive: {
    name: 'الزيتون',
    waterPerHectare: { arid: 4000, 'semi-arid': 3000, mediterranean: 2000, tropical: 3500, temperate: 2500 },
    seedPerHectare: 100,
    fertilizer: 'نيتروجين 80 كجم/هكتار + فوسفور 40 كجم/هكتار',
    irrigation: { clay: 'ري بالتنقيط', sandy: 'ري بالتنقيط', loamy: 'ري بالتنقيط', silt: 'ري بالتنقيط' },
    tips: 'شجرة معمرة تتحمل الجفاف، يراعى التقليم السنوي'
  },
  date: {
    name: 'التمور',
    waterPerHectare: { arid: 18000, 'semi-arid': 15000, mediterranean: 12000, tropical: 14000, temperate: 10000 },
    seedPerHectare: 130,
    fertilizer: 'سماد عضوي 30 كجم/نخلة + نيتروجين 2 كجم/نخلة',
    irrigation: { clay: 'ري بالتنقيط', sandy: 'ري بالتنقيط', loamy: 'ري بالتنقيط', silt: 'ري بالتنقيط أو الغمر' },
    tips: 'تحتاج حرارة عالية صيفاً ورطوبة قليلة أثناء النضج'
  },
  citrus: {
    name: 'الحمضيات',
    waterPerHectare: { arid: 9000, 'semi-arid': 7500, mediterranean: 6000, tropical: 7000, temperate: 5500 },
    seedPerHectare: 400,
    fertilizer: 'نيتروجين 200 كجم/هكتار + فوسفور 80 كجم/هكتار + بوتاسيوم 120 كجم/هكتار',
    irrigation: { clay: 'ري بالتنقيط', sandy: 'ري بالتنقيط', loamy: 'ري بالتنقيط أو الرش', silt: 'ري بالتنقيط' },
    tips: 'تحتاج حماية من الصقيع والرياح الشديدة'
  }
};

function calculateResults() {
  const cropType = document.getElementById('cropType').value;
  const landArea = parseFloat(document.getElementById('landArea').value);
  const location = document.getElementById('location').value;
  const soilType = document.getElementById('soilType').value;

  if (!cropType || !landArea || !location || !soilType) {
    showNotification('يرجى ملء جميع الحقول المطلوبة', 'warning');
    return;
  }

  const crop = cropData[cropType];
  if (!crop) return;

  const waterPerHectare = crop.waterPerHectare[location] || 5000;
  const totalWater = waterPerHectare * landArea;
  const totalSeeds = crop.seedPerHectare * landArea;
  const irrigation = crop.irrigation[soilType] || 'ري بالتنقيط';

  // Animate results
  const waterResult = document.getElementById('waterResult');
  const irrigationResult = document.getElementById('irrigationResult');
  const seedResult = document.getElementById('seedResult');
  const fertilizerResult = document.getElementById('fertilizerResult');
  const tipsResult = document.getElementById('tipsResult');

  waterResult.textContent = `${totalWater.toLocaleString('ar-EG')} متر مكعب / موسم`;
  irrigationResult.textContent = irrigation;
  seedResult.textContent = `${totalSeeds.toLocaleString('ar-EG')} كجم`;
  fertilizerResult.textContent = crop.fertilizer;
  tipsResult.textContent = crop.tips;

  // Highlight results
  document.querySelectorAll('.result-card').forEach((card, i) => {
    card.style.animation = 'none';
    card.offsetHeight; // Trigger reflow
    card.style.animation = `fadeInRight 0.5s ease-out ${i * 0.1}s both`;
  });

  showNotification('تم حساب التوصيات بنجاح!', 'success');
  
  // Scroll to results on mobile
  if (window.innerWidth < 1024) {
    document.getElementById('calcResults').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  
  const icons = {
    success: 'fas fa-check-circle',
    warning: 'fas fa-exclamation-triangle',
    error: 'fas fa-times-circle',
    info: 'fas fa-info-circle'
  };

  const colors = {
    success: '#2e7d32',
    warning: '#f57f17',
    error: '#c62828',
    info: '#1565c0'
  };

  notification.innerHTML = `
    <i class="${icons[type]}"></i>
    <span>${message}</span>
  `;

  Object.assign(notification.style, {
    position: 'fixed',
    top: '100px',
    left: '50%',
    transform: 'translateX(-50%) translateY(-20px)',
    background: 'white',
    padding: '16px 28px',
    borderRadius: '12px',
    boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    zIndex: '3000',
    fontFamily: 'Cairo, sans-serif',
    fontSize: '1rem',
    fontWeight: '600',
    color: colors[type],
    borderRight: `4px solid ${colors[type]}`,
    opacity: '0',
    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
  });

  document.body.appendChild(notification);
  
  requestAnimationFrame(() => {
    notification.style.opacity = '1';
    notification.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(-50%) translateY(-20px)';
    setTimeout(() => notification.remove(), 400);
  }, 3000);
}

// ===== FILE UPLOAD HANDLER =====
function handleFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    showNotification('يرجى اختيار ملف صورة صالح', 'error');
    return;
  }

  const uploadZone = document.getElementById('uploadZone');
  const reader = new FileReader();

  reader.onload = function(e) {
    uploadZone.innerHTML = `
      <img src="${e.target.result}" style="max-width: 100%; max-height: 250px; border-radius: 12px; margin-bottom: 16px; object-fit: cover;">
      <p style="color: #2e7d32; font-weight: 700;"><i class="fas fa-check-circle"></i> تم رفع الصورة بنجاح</p>
      <p style="font-size: 0.85rem; color: #757575; margin-top: 8px;">جاري تحليل الصورة بالذكاء الاصطناعي...</p>
      <div class="analysis-progress" style="margin-top: 16px;">
        <div style="width: 100%; height: 6px; background: #e0e0e0; border-radius: 3px; overflow: hidden;">
          <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #1b5e20, #43a047); border-radius: 3px; animation: progressBar 3s ease forwards;"></div>
        </div>
      </div>
    `;

    // Add progress animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes progressBar {
        0% { width: 0%; }
        50% { width: 70%; }
        100% { width: 100%; }
      }
    `;
    document.head.appendChild(style);

    // Simulate analysis result
    setTimeout(() => {
      uploadZone.innerHTML = `
        <img src="${e.target.result}" style="max-width: 100%; max-height: 200px; border-radius: 12px; margin-bottom: 16px; object-fit: cover;">
        <div style="background: #e8f5e9; padding: 20px; border-radius: 12px; text-align: right;">
          <h4 style="color: #1b5e20; margin-bottom: 8px; font-size: 1.1rem;"><i class="fas fa-stethoscope"></i> نتيجة التشخيص</h4>
          <p style="color: #2e7d32; font-weight: 700; margin-bottom: 12px;">تم تحليل الصورة بنجاح</p>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: white; border-radius: 8px;">
              <span style="font-weight: 600; color: #424242;">الحالة العامة:</span>
              <span style="color: #2e7d32; font-weight: 700;">تحت المراقبة</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: white; border-radius: 8px;">
              <span style="font-weight: 600; color: #424242;">الثقة:</span>
              <span style="color: #f57f17; font-weight: 700;">٨٧%</span>
            </div>
            <div style="padding: 12px; background: #fff3e0; border-radius: 8px; margin-top: 8px;">
              <p style="color: #e65100; font-size: 0.9rem; font-weight: 600;"><i class="fas fa-lightbulb"></i> توصية: يرجى متابعة النبات وإعادة التصوير بعد ٣ أيام للحصول على تشخيص أدق.</p>
            </div>
          </div>
        </div>
        <button onclick="resetUpload()" class="btn btn-outline" style="margin-top: 16px; border-color: #2e7d32; color: #2e7d32; width: 100%; justify-content: center;">
          <i class="fas fa-redo"></i> تحليل صورة أخرى
        </button>
      `;
    }, 3500);

    showNotification('تم رفع الصورة بنجاح!', 'success');
  };

  reader.readAsDataURL(file);
}

function resetUpload() {
  const uploadZone = document.getElementById('uploadZone');
  uploadZone.innerHTML = `
    <i class="fas fa-cloud-upload-alt"></i>
    <p>اسحب الصورة هنا أو <span>اختر ملف</span></p>
    <input type="file" id="fileInput" accept="image/*" style="display:none" onchange="handleFileUpload(event)">
  `;
  uploadZone.onclick = () => document.getElementById('fileInput').click();
}

// ===== LOGIN MODAL =====
function openLoginModal(e) {
  if (e) e.preventDefault();
  document.getElementById('loginModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLoginModal() {
  document.getElementById('loginModal').classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on overlay click
document.getElementById('loginModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('loginModal')) {
    closeLoginModal();
  }
});

// Close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLoginModal();
  }
});

function handleLogin() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    showNotification('يرجى ملء جميع الحقول', 'warning');
    return;
  }

  showNotification('جاري تسجيل الدخول...', 'info');
  
  setTimeout(() => {
    closeLoginModal();
    showNotification('تم تسجيل الدخول بنجاح! مرحباً بك', 'success');
  }, 1500);
}

// ===== SEARCH FUNCTIONALITY =====
document.getElementById('searchButton').addEventListener('click', handleSearch);
document.getElementById('searchInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleSearch();
});

function handleSearch() {
  const query = document.getElementById('searchInput').value.trim();
  if (!query) {
    showNotification('يرجى إدخال كلمة البحث', 'warning');
    return;
  }

  const searchTerms = {
    'حاسبة': '#calculator',
    'آلة': '#calculator',
    'محصول': '#calculator',
    'مخاطر': '#risk',
    'طقس': '#risk',
    'أمراض': '#diagnosis',
    'تشخيص': '#diagnosis',
    'مقال': '#articles',
    'تقرير': '#articles',
    'هدر': '#waste',
    'تقليل': '#waste',
    'عن': '#about',
    'توصيات': '#recommendations'
  };

  let found = false;
  for (const [term, section] of Object.entries(searchTerms)) {
    if (query.includes(term)) {
      document.querySelector(section).scrollIntoView({ behavior: 'smooth' });
      showNotification(`تم العثور على: ${term}`, 'success');
      found = true;
      break;
    }
  }

  if (!found) {
    showNotification('لم يتم العثور على نتائج. جرب كلمات أخرى مثل: حاسبة، طقس، تشخيص', 'info');
  }
}

// ===== DRAG AND DROP =====
const uploadZone = document.getElementById('uploadZone');
if (uploadZone) {
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    uploadZone.addEventListener(eventName, preventDefaults, false);
  });

  function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
  }

  ['dragenter', 'dragover'].forEach(eventName => {
    uploadZone.addEventListener(eventName, () => {
      uploadZone.style.borderColor = '#2e7d32';
      uploadZone.style.background = 'rgba(232, 245, 233, 0.6)';
    });
  });

  ['dragleave', 'drop'].forEach(eventName => {
    uploadZone.addEventListener(eventName, () => {
      uploadZone.style.borderColor = '';
      uploadZone.style.background = '';
    });
  });

  uploadZone.addEventListener('drop', (e) => {
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const fakeEvent = { target: { files: files } };
      handleFileUpload(fakeEvent);
    }
  });
}

// ===== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== PARALLAX EFFECT ON HERO =====
window.addEventListener('scroll', () => {
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg && window.scrollY < window.innerHeight) {
    heroBg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  }
});

// ===== FEATURE CARDS CLICK NAVIGATION =====
document.getElementById('feature-calculator')?.addEventListener('click', () => {
  document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('feature-risk')?.addEventListener('click', () => {
  document.getElementById('risk').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('feature-articles')?.addEventListener('click', () => {
  document.getElementById('articles').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('feature-diagnosis')?.addEventListener('click', () => {
  document.getElementById('diagnosis').scrollIntoView({ behavior: 'smooth' });
});

// ===== CONSOLE BRANDING =====
console.log(
  '%c🌿 FARM-SEC %c| نحو أمن غذائي واقتصادي ومناخي',
  'background: #1b5e20; color: white; padding: 8px 16px; font-size: 16px; font-weight: bold; border-radius: 4px 0 0 4px;',
  'background: #e8f5e9; color: #1b5e20; padding: 8px 16px; font-size: 16px; border-radius: 0 4px 4px 0;'
);
