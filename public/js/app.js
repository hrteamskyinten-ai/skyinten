// State management
let currentUser = JSON.parse(localStorage.getItem('skyinten_user') || 'null');
let allCourses = [];
let allHackathons = [];
let allTestimonials = [];
let allFaqs = [];

document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  updateAuthUI();
  fetchCourses();
  fetchHackathons();
  fetchTestimonials();
  fetchFaqs();
  initScrollAnimations();
});

// Mobile menu toggle
function setupNavigation() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });
  }
}

// Auth UI status
function updateAuthUI() {
  const loggedOutGroup = document.getElementById('authActionsLoggedOut');
  const loggedInGroup = document.getElementById('authActionsLoggedIn');
  const navUserName = document.getElementById('navUserName');

  if (currentUser) {
    if (loggedOutGroup) loggedOutGroup.style.display = 'none';
    if (loggedInGroup) loggedInGroup.style.display = 'flex';
    if (navUserName) navUserName.textContent = currentUser.name.split(' ')[0];
  } else {
    if (loggedOutGroup) loggedOutGroup.style.display = 'flex';
    if (loggedInGroup) loggedInGroup.style.display = 'none';
  }
}

// Fetch Courses from API
async function fetchCourses() {
  try {
    const res = await fetch('/api/courses');
    const data = await res.json();
    if (data.success) {
      allCourses = data.courses;
      renderCourses(allCourses);
    }
  } catch (err) {
    console.error('Failed to load courses:', err);
  }
}

// Render Courses
function renderCourses(courses) {
  const grid = document.getElementById('coursesGrid');
  if (!grid) return;

  grid.innerHTML = courses.map(course => `
    <div class="course-card">
      <div class="course-thumb">
        <img src="${course.image}" alt="${course.title}">
        <span class="course-badge">${course.badge}</span>
        <span class="course-duration"><i class="fa-regular fa-clock"></i> ${course.duration}</span>
      </div>
      <div class="course-body">
        <div class="course-meta">
          <span>${course.category} • ${course.level}</span>
          <span class="course-rating"><i class="fa-solid fa-star"></i> ${course.rating} (${course.reviewsCount})</span>
        </div>
        <h3 class="course-title">${course.title}</h3>
        <p class="course-desc">${course.description}</p>
        
        <ul class="course-modules-list">
          ${course.modules.slice(0, 3).map(m => `<li><i class="fa-solid fa-check"></i> ${m}</li>`).join('')}
        </ul>

        <div class="course-footer">
          <div class="price-box">
            <span class="current-price">₹${course.price.toLocaleString()}</span>
            <span class="original-price">₹${course.originalPrice.toLocaleString()} (${course.discount})</span>
          </div>
          <button class="btn btn-primary" onclick="triggerEnroll('${course.id}')">
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  `).join('');

  // Re-observe dynamic course cards
  observeElements('.courses-grid .course-card');
}

// Filter courses by category
function filterCourses(category) {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    if (tab.textContent.includes(category) || (category === 'All' && tab.textContent.includes('All'))) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  if (category === 'All') {
    renderCourses(allCourses);
  } else {
    const filtered = allCourses.filter(c => c.category.toLowerCase().includes(category.toLowerCase()));
    renderCourses(filtered);
  }
}

// Fetch Hackathons
async function fetchHackathons() {
  try {
    const res = await fetch('/api/hackathons');
    const data = await res.json();
    if (data.success) {
      allHackathons = data.hackathons;
    }
  } catch (err) {
    console.error('Failed to load hackathons:', err);
  }
}

// Fetch Testimonials
async function fetchTestimonials() {
  try {
    const res = await fetch('/api/testimonials');
    const data = await res.json();
    if (data.success) {
      allTestimonials = data.testimonials;
      renderTestimonials(allTestimonials);
    }
  } catch (err) {
    console.error('Failed to load testimonials:', err);
  }
}

function renderTestimonials(testimonials) {
  const grid = document.getElementById('testimonialsGrid');
  if (!grid) return;

  grid.innerHTML = testimonials.map(t => `
    <div class="testimonial-card">
      <div class="t-top-row">
        <div class="t-stars">
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
        </div>
        <span class="t-hike-pill"><i class="fa-solid fa-arrow-trend-up"></i> ${t.hike || '+120% Hike'}</span>
      </div>
      <p class="t-quote">"${t.quote}"</p>
      <div class="t-footer">
        <div class="t-user">
          <img src="${t.avatar}" alt="${t.name}" class="t-avatar">
          <div>
            <div class="t-name">${t.name} <i class="fa-solid fa-circle-check text-success" title="Verified Graduate" style="font-size: 0.8rem;"></i></div>
            <div class="t-role">${t.role}</div>
            <div class="t-company"><i class="fa-solid fa-building" style="font-size: 0.72rem; color: #0284c7;"></i> ${t.company || 'Hired Partner'}</div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Re-observe dynamic testimonial cards
  observeElements('.testimonials-grid .testimonial-card');
}

// Fetch FAQs
async function fetchFaqs() {
  try {
    const res = await fetch('/api/faqs');
    const data = await res.json();
    if (data.success) {
      allFaqs = data.faqs;
      renderFaqs(allFaqs);
    }
  } catch (err) {
    console.error('Failed to load FAQs:', err);
  }
}

function renderFaqs(faqs) {
  const container = document.getElementById('faqAccordion');
  if (!container) return;

  container.innerHTML = faqs.map((faq, idx) => `
    <div class="faq-card ${idx === 0 ? 'open' : ''}" onclick="toggleFaq(this)">
      <div class="faq-question">
        <div class="faq-q-left">
          <span class="faq-num">0${idx + 1}</span>
          <span class="faq-title">${faq.q}</span>
        </div>
        <div class="faq-toggle-icon">
          <i class="fa-solid fa-chevron-down"></i>
        </div>
      </div>
      <div class="faq-answer">
        <p>${faq.a}</p>
      </div>
    </div>
  `).join('');

  // Re-observe dynamic FAQ cards
  observeElements('.faq-accordion .faq-card');
}

function toggleFaq(item) {
  item.classList.toggle('open');
}

// Toggle mobile footer dropdown menus
function toggleFooterDropdown(headingEl) {
  if (window.innerWidth <= 768) {
    const parentCol = headingEl.parentElement;
    if (parentCol) {
      parentCol.classList.toggle('open');
    }
  }
}

// Modal Handlers
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('active');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('active');
}

function switchModal(fromId, toId) {
  closeModal(fromId);
  openModal(toId);
}

// Trigger Enrollment Modal
function triggerEnroll(courseId) {
  const course = allCourses.find(c => c.id === courseId);
  if (!course) return;

  document.getElementById('enrollCourseId').value = course.id;
  document.getElementById('enrollCourseTitle').textContent = course.title;
  document.getElementById('enrollCourseDesc').textContent = course.description;
  document.getElementById('enrollOriginalPrice').textContent = `₹${course.originalPrice.toLocaleString()}`;
  document.getElementById('enrollDiscountTag').textContent = course.discount;
  document.getElementById('enrollPrice').textContent = `₹${course.price.toLocaleString()}`;

  if (currentUser) {
    document.getElementById('enrollName').value = currentUser.name;
    document.getElementById('enrollEmail').value = currentUser.email;
  }

  openModal('enrollModal');
}

// Trigger Hackathon Modal
function openHackathonModal(hackathonId) {
  document.getElementById('hackathonModalId').value = hackathonId;
  if (currentUser) {
    document.getElementById('hackName').value = currentUser.name;
    document.getElementById('hackEmail').value = currentUser.email;
    if (currentUser.phone) document.getElementById('hackPhone').value = currentUser.phone;
  }
  openModal('hackathonModal');
}

// Handle User Registration
async function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const phone = document.getElementById('regPhone').value.trim();
  const password = document.getElementById('regPassword').value;
  const feedback = document.getElementById('registerFeedback');

  feedback.textContent = 'Creating account...';
  feedback.className = 'form-feedback';

  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, password })
    });
    const data = await res.json();
    if (data.success) {
      feedback.textContent = data.message;
      feedback.className = 'form-feedback success';
      currentUser = data.user;
      localStorage.setItem('skyinten_user', JSON.stringify(currentUser));
      updateAuthUI();
      setTimeout(() => {
        closeModal('registerModal');
        openDashboard();
      }, 1000);
    } else {
      feedback.textContent = data.message;
      feedback.className = 'form-feedback error';
    }
  } catch (err) {
    feedback.textContent = 'Server error during registration.';
    feedback.className = 'form-feedback error';
  }
}

// Handle User Login
async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const feedback = document.getElementById('loginFeedback');

  feedback.textContent = 'Authenticating...';
  feedback.className = 'form-feedback';

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (data.success) {
      feedback.textContent = data.message;
      feedback.className = 'form-feedback success';
      currentUser = data.user;
      localStorage.setItem('skyinten_user', JSON.stringify(currentUser));
      updateAuthUI();
      setTimeout(() => {
        closeModal('loginModal');
        openDashboard();
      }, 800);
    } else {
      feedback.textContent = data.message;
      feedback.className = 'form-feedback error';
    }
  } catch (err) {
    feedback.textContent = 'Server error during sign in.';
    feedback.className = 'form-feedback error';
  }
}

// Logout
function logout() {
  currentUser = null;
  localStorage.removeItem('skyinten_user');
  updateAuthUI();
  alert('You have been logged out.');
}

// Handle Course Enrollment
async function handleEnrollSubmit(e) {
  e.preventDefault();
  const courseId = document.getElementById('enrollCourseId').value;
  const name = document.getElementById('enrollName').value.trim();
  const email = document.getElementById('enrollEmail').value.trim();
  const feedback = document.getElementById('enrollFeedback');

  feedback.textContent = 'Processing secure enrollment & unlocking modules...';
  feedback.className = 'form-feedback';

  try {
    const res = await fetch('/api/enroll', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: currentUser ? currentUser.id : null,
        userName: name,
        userEmail: email,
        courseId
      })
    });
    const data = await res.json();
    if (data.success) {
      feedback.textContent = data.message;
      feedback.className = 'form-feedback success';

      if (!currentUser) {
        currentUser = {
          id: data.enrollment.userId,
          name,
          email
        };
        localStorage.setItem('skyinten_user', JSON.stringify(currentUser));
        updateAuthUI();
      }

      setTimeout(() => {
        closeModal('enrollModal');
        openDashboard();
      }, 1200);
    } else {
      feedback.textContent = data.message;
      feedback.className = 'form-feedback error';
    }
  } catch (err) {
    feedback.textContent = 'Error processing enrollment.';
    feedback.className = 'form-feedback error';
  }
}

// Handle Hackathon Registration
async function handleHackathonSubmit(e) {
  e.preventDefault();
  const hackathonId = document.getElementById('hackathonModalId').value;
  const name = document.getElementById('hackName').value.trim();
  const email = document.getElementById('hackEmail').value.trim();
  const phone = document.getElementById('hackPhone').value.trim();
  const track = document.getElementById('hackTrack').value;
  const teamName = document.getElementById('hackTeam').value.trim();
  const feedback = document.getElementById('hackFeedback');

  feedback.textContent = 'Registering your spot...';
  feedback.className = 'form-feedback';

  try {
    const res = await fetch('/api/hackathon/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hackathonId, name, email, phone, track, teamName })
    });
    const data = await res.json();
    if (data.success) {
      feedback.textContent = data.message;
      feedback.className = 'form-feedback success';
      setTimeout(() => {
        closeModal('hackathonModal');
        alert('Welcome to Hackathon Hero 2026! Confirmation sent to ' + email);
      }, 1200);
    } else {
      feedback.textContent = data.message;
      feedback.className = 'form-feedback error';
    }
  } catch (err) {
    feedback.textContent = 'Error registering for hackathon.';
    feedback.className = 'form-feedback error';
  }
}

// Handle Contact Form Submit
async function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const subject = document.getElementById('contactSubject').value;
  const message = document.getElementById('contactMessage').value.trim();
  const feedback = document.getElementById('contactFeedback');

  feedback.textContent = 'Sending message...';
  feedback.className = 'form-feedback';

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message })
    });
    const data = await res.json();
    if (data.success) {
      feedback.textContent = data.message;
      feedback.className = 'form-feedback success';
      document.getElementById('contactForm').reset();
    } else {
      feedback.textContent = data.message;
      feedback.className = 'form-feedback error';
    }
  } catch (err) {
    feedback.textContent = 'Could not send inquiry.';
    feedback.className = 'form-feedback error';
  }
}

// Student Dashboard Viewer
async function openDashboard() {
  if (!currentUser) {
    openModal('loginModal');
    return;
  }

  document.getElementById('dashUserName').textContent = currentUser.name;
  document.getElementById('dashUserEmail').textContent = currentUser.email;

  try {
    const res = await fetch(`/api/dashboard/${currentUser.id}`);
    const data = await res.json();
    
    // Render enrollments
    const enrollmentsList = document.getElementById('dashEnrollmentsList');
    if (data.enrollments && data.enrollments.length > 0) {
      enrollmentsList.innerHTML = data.enrollments.map(enr => `
        <div class="dash-item-card">
          <div>
            <h4>${enr.courseTitle}</h4>
            <p style="font-size: 0.85rem; color: #94a3b8;">Enrolled: ${new Date(enr.date).toLocaleDateString()} • Progress: ${enr.progress}%</p>
            <div class="progress-bar-container" style="max-width: 250px; margin: 8px 0;">
              <div class="progress-bar-fill" style="width: ${enr.progress}%;"></div>
            </div>
          </div>
          <div>
            <button class="btn btn-outline" onclick="alert('Launching Interactive Video & Code Sandbox...')">
              <i class="fa-solid fa-play"></i> Continue Learning
            </button>
          </div>
        </div>
      `).join('');
    } else {
      enrollmentsList.innerHTML = `
        <div style="text-align: center; padding: 30px;">
          <p style="color: #94a3b8; margin-bottom: 14px;">You have not enrolled in any program yet.</p>
          <button class="btn btn-primary" onclick="closeModal('dashboardModal'); location.href='#courses';">Browse Catalog</button>
        </div>
      `;
    }

    // Render Hackathons
    const hackathonsList = document.getElementById('dashHackathonsList');
    if (data.hackathons && data.hackathons.length > 0) {
      hackathonsList.innerHTML = data.hackathons.map(h => `
        <div class="dash-item-card">
          <div>
            <h4>Hackathon Hero 2026</h4>
            <p style="font-size: 0.85rem; color: #94a3b8;">Track: ${h.track} • Team: ${h.teamName}</p>
          </div>
          <span class="badge-live">Confirmed Spot</span>
        </div>
      `).join('');
    } else {
      hackathonsList.innerHTML = `
        <div style="text-align: center; padding: 30px;">
          <p style="color: #94a3b8; margin-bottom: 14px;">No active hackathon registrations found.</p>
          <button class="btn btn-accent" onclick="closeModal('dashboardModal'); location.href='#hackathons';">Join Hackathon Hero</button>
        </div>
      `;
    }

  } catch (err) {
    console.error('Failed to load dashboard data:', err);
  }

  openModal('dashboardModal');
}

function switchDashTab(tabId) {
  document.querySelectorAll('.dash-tab').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.dash-tab-pane').forEach(pane => pane.classList.remove('active'));

  event.currentTarget.classList.add('active');
  document.getElementById(tabId).classList.add('active');
}

// Preset contact subject
function openContactWithSubject(subject) {
  const select = document.getElementById('contactSubject');
  if (select) select.value = subject;
  location.href = '#contact';
}

// Policy details
function openPolicyModal(type) {
  const title = document.getElementById('policyModalTitle');
  const content = document.getElementById('policyModalContent');

  if (type === 'refund') {
    title.textContent = '7-Day Satisfaction & Refund Policy';
    content.innerHTML = `
      <h4>Fair & Transparent Guarantee</h4>
      <p>Skyinten Technologies Pvt. Ltd. provides a 7-day money-back guarantee for all course enrollments.</p>
      <p><strong>Eligibility:</strong> You are entitled to a 100% full refund if requested within 7 calendar days from the date of purchase, provided that less than 25% of the total course video lessons and assignments have been accessed or completed.</p>
      <p><strong>Processing:</strong> Approved refunds will be credited back to your original source of payment within 5 to 7 business days.</p>
    `;
  } else if (type === 'delivery') {
    title.textContent = 'Digital Product Delivery Policy';
    content.innerHTML = `
      <h4>Immediate Online Access</h4>
      <p>All Skyinten educational courses, resources, repositories, and certifications are 100% digital goods.</p>
      <p><strong>Fulfillment:</strong> Upon successful transaction completion, access credentials and dashboard permissions are activated instantly. An automated onboarding confirmation with login instructions is dispatched to the user's registered email address.</p>
      <p><strong>Access Duration:</strong> Learners receive perpetual lifetime access to all recorded modules and syllabus updates for enrolled programs.</p>
    `;
  } else if (type === 'privacy') {
    title.textContent = 'Privacy Policy';
    content.innerHTML = `
      <h4>Commitment to Data Security</h4>
      <p>Skyinten Technologies Pvt. Ltd. respects your privacy. We collect minimal personal data (name, email, contact number) exclusively to administer training services, verify certifications, and facilitate internship matching with accredited corporate hiring partners.</p>
      <p>We do not sell, barter, or distribute your personal contact information to unauthorized third-party advertisers. For privacy queries, email privacy@skyinten.com.</p>
    `;
  } else {
    title.textContent = 'Terms of Service';
    content.innerHTML = `
      <h4>Acceptable Platform Usage</h4>
      <p>By registering or purchasing a seat at Skyinten, you agree to adhere to our code of conduct. Course materials, video streams, and intellectual property are licensed exclusively for your individual educational benefit and may not be redistributed or duplicated.</p>
    `;
  }

  openModal('policyModal');
}

// Global Scroll Animation Observer
let scrollObserver = null;

function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) {
    // Fallback if browser doesn't support IntersectionObserver
    document.querySelectorAll('.reveal, .reveal-up, .reveal-fade, .reveal-left, .reveal-right, .reveal-zoom').forEach(el => {
      el.classList.add('is-revealed');
    });
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.12
  };

  scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Target all static section headers, hero elements and containers
  observeElements('.hero-reveal-1, .hero-reveal-2, .hero-reveal-3, .hero-reveal-4, .hero-reveal-5, .section-header, .hackathon-banner, .timeline-steps .step-card, .features-grid .feature-box, .hiring-callout, .contact-card, .hero-card-preview, .trust-bar');
}

function observeElements(selectorOrEls) {
  if (!scrollObserver) return;
  let elements = [];
  if (typeof selectorOrEls === 'string') {
    elements = Array.from(document.querySelectorAll(selectorOrEls));
  } else if (selectorOrEls instanceof NodeList || Array.isArray(selectorOrEls)) {
    elements = Array.from(selectorOrEls);
  } else if (selectorOrEls instanceof HTMLElement) {
    elements = [selectorOrEls];
  }

  elements.forEach((el, index) => {
    if (!el.classList.contains('reveal') &&
        !el.classList.contains('reveal-up') &&
        !el.classList.contains('reveal-left') &&
        !el.classList.contains('reveal-right') &&
        !el.classList.contains('reveal-zoom') &&
        !el.classList.contains('reveal-fade')) {
      el.classList.add('reveal-up');
    }
    // Add staggered delay for grid items
    if (!el.className.includes('stagger-') && el.parentElement && (el.parentElement.classList.contains('timeline-steps') || el.parentElement.classList.contains('features-grid') || el.parentElement.classList.contains('courses-grid') || el.parentElement.classList.contains('testimonials-grid'))) {
      const staggerIndex = (index % 8) + 1;
      el.classList.add(`stagger-${staggerIndex}`);
    }
    scrollObserver.observe(el);
  });
}

