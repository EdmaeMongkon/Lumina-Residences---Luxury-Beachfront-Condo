// Real Estate Listings Dataset
const propertiesData = [
  {
    id: 1,
    title: "The Celestial Penthouse & Residences",
    type: "condo",
    purpose: "sale",
    location: "Sukhumvit, Bangkok",
    price: 89000000, // THB
    image: "./assets/images/condo_1.png",
    beds: 3,
    baths: 4,
    size: 245, // sq.m.
    featured: true,
    description: "Experience the pinnacle of sky-high luxury in this ultra-exclusive penthouse in the heart of Sukhumvit. Features panoramic 360-degree skyline views, private lift access, a private sky pool, double-height ceilings, and custom-imported Italian marble finishes. Residents enjoy 5-star concierge services, private lounge access, and state-of-the-art wellness facilities."
  },
  {
    id: 2,
    title: "Aura Horizon Luxury Pool Villa",
    type: "house",
    purpose: "sale",
    location: "Choeng Thale, Phuket",
    price: 45000000, // THB
    image: "./assets/images/house_1.png",
    beds: 4,
    baths: 5,
    size: 420, // sq.m.
    featured: true,
    description: "An architectural masterpiece nestled in the prestigious hills of Choeng Thale. This ultra-modern villa merges tropical elegance with clean minimalist aesthetics. Boasting a 15-meter private saltwater pool, glass-walled living spaces, custom-built kitchen, and breathtaking sunset views over the Andaman Sea. Perfect as a private sanctuary or high-yield investment."
  },
  {
    id: 3,
    title: "Summit Hills Prime Hillside Land",
    type: "land",
    purpose: "sale",
    location: "Mae Rim, Chiang Mai",
    price: 18500000, // THB
    image: "./assets/images/land_1.png",
    beds: 0,
    baths: 0,
    size: 1600, // sq.m. (1 Rai)
    featured: true,
    description: "An exceptional opportunity to build your dream retreat on this spectacular hillside land in Mae Rim. Surrounded by lush tropical greenery, mountain ranges, and organic rice paddies. The land is completely cleared, filled, and ready for luxury residential construction, with direct public road access, water, and 3-phase electricity already established."
  },
  {
    id: 4,
    title: "The Marina Bay Luxury Penthouse",
    type: "condo",
    purpose: "rent",
    location: "Pratumnak, Pattaya",
    price: 120000, // THB per month
    image: "./assets/images/condo_1.png",
    beds: 2,
    baths: 2,
    size: 135,
    featured: false,
    description: "Stunning beachfront penthouse available for long-term lease. Located in Pratumnak's most exclusive high-rise, this home offers direct sea views, modern Scandinavian design, and high-end built-in appliances. Includes a wraparound private balcony, resident-only beach access, rooftop gym, and 24/7 security."
  },
  {
    id: 5,
    title: "Baan Botanica Modern Family Residence",
    type: "house",
    purpose: "sale",
    location: "Bang Na, Bangkok",
    price: 29500000,
    image: "./assets/images/house_1.png",
    beds: 3,
    baths: 4,
    size: 310,
    featured: false,
    description: "A gorgeous modern family home designed with wellness in mind. Situated in a premium gated estate in Bang Na, featuring active air-purifying ventilation, private green gardens, a solar roof system, and large double-glazed windows. Located near international schools, premium golf clubs, and shopping malls."
  },
  {
    id: 6,
    title: "Sunset Coast Oceanview Development Land",
    type: "land",
    purpose: "sale",
    location: "Chaweng, Koh Samui",
    price: 68000000,
    image: "./assets/images/land_1.png",
    beds: 0,
    baths: 0,
    size: 3200, // sq.m. (2 Rai)
    featured: false,
    description: "One of the last premium beachfront hill plots available in Chaweng. Offering 180-degree unobstructed ocean views, perfect for a boutique villa development or custom private estate. Comes with Chanote title deed, direct concrete road access, and utility connections already piped to the property edge."
  }
];

// Favorites List State management
let favorites = JSON.parse(localStorage.getItem('property_favorites')) || [];

// Main Initialization
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initTheme();
  renderProperties(propertiesData);
  initFilters();
  initMortgageCalculator();
  initContactForms();
});

// Navigation scroll animations
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Light & Dark Theme Controller
function initTheme() {
  const themeToggle = document.querySelector('.theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  themeToggle.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('.theme-toggle i');
  if (theme === 'dark') {
    icon.className = 'fas fa-sun';
  } else {
    icon.className = 'fas fa-moon';
  }
}

// Render property listings grid
function renderProperties(data) {
  const grid = document.querySelector('.properties-grid');
  grid.innerHTML = '';
  
  if (data.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 24px; color: var(--text-secondary);">
        <i class="fas fa-search-minus" style="font-size: 3rem; margin-bottom: 16px; color: var(--text-muted);"></i>
        <h3>ไม่พบประกาศอสังหาริมทรัพย์ที่คุณต้องการ</h3>
        <p>ลองปรับเกณฑ์การค้นหาหรือตัวกรองใหม่อีกครั้ง</p>
      </div>
    `;
    return;
  }

  data.forEach(property => {
    const card = document.createElement('div');
    card.className = 'property-card';
    card.dataset.id = property.id;
    
    const formattedPrice = formatPrice(property.price);
    const purposeText = property.purpose === 'sale' ? 'ขาย' : 'เช่า';
    const purposeClass = property.purpose === 'sale' ? 'badge-sale' : 'badge-rent';
    const isFav = favorites.includes(property.id) ? 'active' : '';
    const priceUnit = property.purpose === 'rent' ? '/เดือน' : '';
    
    // Check if property is land to display suitable spec indicators
    const specHtml = property.type === 'land' 
      ? `
        <div class="spec-item"><i class="fas fa-vector-square"></i> <span>${property.size} ตร.ม.</span></div>
        <div class="spec-item"><i class="fas fa-map-marked-alt"></i> <span>${(property.size / 4).toFixed(0)} ตร.วา</span></div>
        <div class="spec-item"><i class="fas fa-file-contract"></i> <span>โฉนด</span></div>
      `
      : `
        <div class="spec-item"><i class="fas fa-bed"></i> <span>${property.beds} ห้องนอน</span></div>
        <div class="spec-item"><i class="fas fa-bath"></i> <span>${property.baths} ห้องน้ำ</span></div>
        <div class="spec-item"><i class="fas fa-expand-arrows-alt"></i> <span>${property.size} ตร.ม.</span></div>
      `;

    card.innerHTML = `
      <div class="card-img-wrap">
        <span class="card-badge ${purposeClass}">${purposeText}</span>
        <div class="card-fav-btn ${isFav}" onclick="toggleFavorite(${property.id}, event)">
          <i class="fas fa-heart"></i>
        </div>
        <img src="${property.image}" alt="${property.title}" loading="lazy">
      </div>
      <div class="card-content">
        <span class="card-type">${translateType(property.type)}</span>
        <h3 class="card-title">${property.title}</h3>
        <div class="card-location"><i class="fas fa-map-marker-alt"></i> ${property.location}</div>
        <div class="card-specs">
          ${specHtml}
        </div>
        <div class="card-footer">
          <div class="card-price">${formattedPrice} <span>${priceUnit}</span></div>
          <button class="btn-detail" onclick="openPropertyDetails(${property.id})">
            <i class="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Helpers for translations and formatting
function translateType(type) {
  switch (type) {
    case 'condo': return 'คอนโดมิเนียม';
    case 'house': return 'บ้านเดี่ยว / วิลล่า';
    case 'land': return 'ที่ดินเปล่า';
    default: return type;
  }
}

function formatPrice(price) {
  if (price >= 1000000) {
    return (price / 1000000).toFixed(1) + ' ล้านบาท';
  }
  return price.toLocaleString('th-TH') + ' บาท';
}

// Favorite Toggle Controller
window.toggleFavorite = function(id, event) {
  event.stopPropagation();
  const btn = event.currentTarget;
  
  if (favorites.includes(id)) {
    favorites = favorites.filter(favId => favId !== id);
    btn.classList.remove('active');
    showToast('นำออกจากรายการโปรดแล้ว');
  } else {
    favorites.push(id);
    btn.classList.add('active');
    showToast('เพิ่มในรายการโปรดเรียบร้อย');
  }
  
  localStorage.setItem('property_favorites', JSON.stringify(favorites));
};

// Filter & Advanced Search Controllers
function initFilters() {
  // Tab search filters (All, Sale, Rent)
  const tabs = document.querySelectorAll('.search-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      executeFilter();
    });
  });

  // Category filters (All, Condo, House, Land)
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      executeFilter();
    });
  });

  // Search Submit button
  const searchBtn = document.querySelector('.search-btn');
  if (searchBtn) {
    searchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      executeFilter();
      
      // Scroll smoothly to properties section
      const propertiesSection = document.getElementById('properties');
      propertiesSection.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

function executeFilter() {
  const activeTab = document.querySelector('.search-tab.active').dataset.purpose; // 'all', 'sale', 'rent'
  const activeCategory = document.querySelector('.filter-btn.active').dataset.type; // 'all', 'condo', 'house', 'land'
  
  // Fields in search bar
  const locationSelect = document.getElementById('search-location').value;
  const priceSelect = document.getElementById('search-price').value;
  const typeSelect = document.getElementById('search-type').value;

  let filtered = propertiesData;

  // Filter 1: Purpose (Sale/Rent)
  if (activeTab !== 'all') {
    filtered = filtered.filter(p => p.purpose === activeTab);
  }

  // Filter 2: Category (Menu filter or search type dropdown)
  let targetType = activeCategory;
  if (typeSelect !== 'all') {
    targetType = typeSelect;
  }
  if (targetType !== 'all') {
    filtered = filtered.filter(p => p.type === targetType);
  }

  // Filter 3: Location
  if (locationSelect !== 'all') {
    filtered = filtered.filter(p => p.location.includes(locationSelect));
  }

  // Filter 4: Price
  if (priceSelect !== 'all') {
    const [min, max] = priceSelect.split('-').map(Number);
    filtered = filtered.filter(p => {
      if (max) {
        return p.price >= min && p.price <= max;
      } else {
        return p.price >= min;
      }
    });
  }

  renderProperties(filtered);
}

// Property Details Modal controller
window.openPropertyDetails = function(id) {
  const property = propertiesData.find(p => p.id === id);
  if (!property) return;

  const modal = document.querySelector('.modal-overlay');
  
  const purposeText = property.purpose === 'sale' ? 'สำหรับขาย' : 'สำหรับเช่า';
  const priceUnit = property.purpose === 'rent' ? '/เดือน' : '';
  const specText = property.type === 'land' ? 'ขนาดที่ดิน' : 'พื้นที่ใช้สอย';
  const bedsHtml = property.type === 'land' ? '-' : `${property.beds} ห้องนอน`;
  const bathsHtml = property.type === 'land' ? '-' : `${property.baths} ห้องน้ำ`;

  modal.innerHTML = `
    <div class="modal-box">
      <div class="modal-close" onclick="closeModal()"><i class="fas fa-times"></i></div>
      <div class="modal-gallery">
        <img src="${property.image}" alt="${property.title}">
      </div>
      <div class="modal-content-wrap">
        <div class="modal-header-section">
          <div class="modal-title-area">
            <h2 class="modal-title">${property.title}</h2>
            <div class="modal-location"><i class="fas fa-map-marker-alt"></i> ${property.location}</div>
          </div>
          <div class="modal-price-area">
            <div class="modal-price">${formatPrice(property.price)}<span>${priceUnit}</span></div>
            <div style="font-size: 0.9rem; font-weight: 700; color: var(--text-secondary); margin-top: 4px;">${purposeText}</div>
          </div>
        </div>
        
        <div class="modal-details-grid">
          <div class="modal-detail-item">
            <span class="modal-detail-label">ประเภท</span>
            <span class="modal-detail-val">${translateType(property.type)}</span>
          </div>
          <div class="modal-detail-item">
            <span class="modal-detail-label">ห้องนอน</span>
            <span class="modal-detail-val">${bedsHtml}</span>
          </div>
          <div class="modal-detail-item">
            <span class="modal-detail-label">ห้องน้ำ</span>
            <span class="modal-detail-val">${bathsHtml}</span>
          </div>
          <div class="modal-detail-item">
            <span class="modal-detail-label">${specText}</span>
            <span class="modal-detail-val">${property.size} ตร.ม.</span>
          </div>
        </div>
        
        <h3 class="modal-desc-title">รายละเอียดโครงการ</h3>
        <p class="modal-desc-text">${property.description}</p>
        
        <div class="modal-actions">
          <button class="btn-contact-agent" onclick="contactAgent(${property.id})">
            <i class="fas fa-comments"></i> สนใจติดต่อเจ้าหน้าที่ดูแลโครงการ
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeModal = function() {
  const modal = document.querySelector('.modal-overlay');
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
};

// Auto-closing modal when clicking overlay bg
document.querySelector('.modal-overlay').addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    closeModal();
  }
});

// Interactive Mortgage Loan Calculator
function initMortgageCalculator() {
  const priceSlider = document.getElementById('calc-price');
  const downSlider = document.getElementById('calc-down');
  const rateSlider = document.getElementById('calc-rate');
  const termSlider = document.getElementById('calc-term');

  if (!priceSlider) return;

  const sliders = [priceSlider, downSlider, rateSlider, termSlider];
  
  sliders.forEach(slider => {
    slider.addEventListener('input', () => {
      // Down payment percent safety cap (shouldn't exceed property price)
      if (slider.id === 'calc-price') {
        const currentPrice = Number(priceSlider.value);
        downSlider.max = currentPrice * 0.9;
        if (Number(downSlider.value) > currentPrice * 0.9) {
          downSlider.value = currentPrice * 0.2;
        }
      }

      updateCalculatorValues();
    });
  });

  updateCalculatorValues();
}

function updateCalculatorValues() {
  const price = Number(document.getElementById('calc-price').value);
  const down = Number(document.getElementById('calc-down').value);
  const rate = Number(document.getElementById('calc-rate').value) / 100;
  const term = Number(document.getElementById('calc-term').value);

  // Update slider label readouts
  document.getElementById('val-price').innerText = formatPrice(price);
  document.getElementById('val-down').innerText = formatPrice(down) + ` (${((down/price)*100).toFixed(0)}%)`;
  document.getElementById('val-rate').innerText = (rate * 100).toFixed(1) + '%';
  document.getElementById('val-term').innerText = term + ' ปี';

  // Calculate monthly payment formula
  const principal = price - down;
  const monthlyRate = rate / 12;
  const totalMonths = term * 12;
  
  let monthlyPayment = 0;
  if (principal > 0) {
    if (monthlyRate === 0) {
      monthlyPayment = principal / totalMonths;
    } else {
      monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
                       (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }
  }

  document.getElementById('calc-monthly-payment').innerText = monthlyPayment.toLocaleString('th-TH', {
    maximumFractionDigits: 0
  }) + ' บาท';
}

// Contact form simulation with toast feedback
function initContactForms() {
  const contactForm = document.getElementById('lead-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.form-btn');
      const originalText = submitBtn.innerHTML;
      
      // Loading animation simulation
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> กำลังส่งข้อมูล...';
      
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        contactForm.reset();
        showToast('ส่งข้อความเรียบร้อย! เจ้าหน้าที่จะติดต่อกลับโดยเร็วที่สุด');
      }, 1500);
    });
  }

  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input.value.trim() !== '') {
        input.value = '';
        showToast('สมัครรับข่าวสารและสิทธิพิเศษเรียบร้อย!');
      }
    });
  }
}

// Interactive modal agent connection
window.contactAgent = function(id) {
  closeModal();
  
  // Smoothly scroll down to contact section
  const contactSection = document.getElementById('contact');
  contactSection.scrollIntoView({ behavior: 'smooth' });
  
  // Populate the message field with property details
  const property = propertiesData.find(p => p.id === id);
  if (property) {
    const messageField = document.getElementById('form-message');
    if (messageField) {
      messageField.value = `สวัสดีครับ ผมมีความสนใจในโครงการ "${property.title}" (${property.location}) รหัสอสังหาฯ #${property.id} รบกวนเจ้าหน้าที่ติดต่อกลับเพื่อขอข้อมูลเพิ่มเติมด้วยครับ`;
      messageField.focus();
    }
  }
};

// Toast Alert micro-animation alert manager
function showToast(message) {
  const toastContainer = document.querySelector('.toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${message}</span>`;
  
  toastContainer.appendChild(toast);
  
  // Trigger entry animation
  setTimeout(() => {
    toast.classList.add('show');
  }, 50);
  
  // Auto-remove toast
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 450);
  }, 3500);
}
