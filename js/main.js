

// ===== Mobile Nav Toggle =====
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.nav-list');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navList.classList.toggle('open');
    hamburger.innerHTML = navList.classList.contains('open')
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });
}

// Close mobile nav on link click
document.querySelectorAll('.nav-list a').forEach(link => {
  link.addEventListener('click', () => {
    navList.classList.remove('open');
    if (hamburger) hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// ===== Sticky Header Shadow =====
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (header) {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
});

// ===== Testimonial Slider =====
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.slider-btn');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  slides[index].classList.add('active');
  dots[index].classList.add('active');
  currentSlide = index;
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => showSlide(i));
});

slides.forEach(slide => {
  slide.addEventListener('click', (e) => {
    e.stopPropagation();
    showSlide((currentSlide + 1) % slides.length);
  });
});

const prevArrow = document.querySelector('.prev-arrow');
const nextArrow = document.querySelector('.next-arrow');

if (prevArrow) {
  prevArrow.addEventListener('click', () => {
    showSlide((currentSlide - 1 + slides.length) % slides.length);
  });
}

if (nextArrow) {
  nextArrow.addEventListener('click', () => {
    showSlide((currentSlide + 1) % slides.length);
  });
}

// Auto-advance testimonials
if (slides.length > 1) {
  setInterval(() => {
    showSlide((currentSlide + 1) % slides.length);
  }, 5000);
}

// ===== Event Filter =====
const filterBtns = document.querySelectorAll('.filter-bar .filter-btn, .gallery-filter .filter-btn');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const parent = btn.closest('.filter-bar') || btn.closest('.gallery-filter');
    parent.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    const targetGrid = btn.closest('section').querySelector('.events-grid, .gallery-masonry');

    if (targetGrid) {
      const items = targetGrid.querySelectorAll('.event-card, .gallery-item-grid');
      items.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    }
  });
});

// ===== Newsletter Form =====
const newsletterForms = document.querySelectorAll('#newsletterForm');
newsletterForms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const existingErr = form.querySelector('.newsletter-error');
    if (existingErr) existingErr.remove();
    input.style.borderColor = '';

    const email = input.value.trim();
    if (!email) {
      showNewsletterError(form, input, 'Email is required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showNewsletterError(form, input, 'Please enter a valid email address.');
      return;
    }
    if (!email.toLowerCase().endsWith('@gmail.com')) {
      showNewsletterError(form, input, 'Email must end with @gmail.com.');
      return;
    }

    window.location.href = '404.html';
  });
});

function showNewsletterError(form, input, message) {
  input.style.borderColor = '#e74c3c';
  const err = document.createElement('span');
  err.className = 'newsletter-error';
  err.textContent = message;
  err.style.cssText = 'color:#fff;font-size:0.85rem;margin-top:4px;display:block';
  const wrapper = input.closest('.newsletter-field');
  if (wrapper) wrapper.appendChild(err);
  else form.appendChild(err);
}

// ===== Contact Form =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  function clearContactErrors() {
    contactForm.querySelectorAll('.field-error').forEach(el => el.remove());
    contactForm.querySelectorAll('input, textarea').forEach(el => el.style.borderColor = '');
  }
  function showContactError(input, message) {
    const existing = input.parentElement.querySelector('.field-error');
    if (existing) existing.remove();
    const err = document.createElement('span');
    err.className = 'field-error';
    err.textContent = message;
    err.style.cssText = 'color:#e74c3c;font-size:0.85rem;margin-top:4px;display:block';
    input.parentElement.appendChild(err);
    input.style.borderColor = '#e74c3c';
  }
  contactForm.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => {
      el.style.borderColor = '';
      const err = el.parentElement.querySelector('.field-error');
      if (err) err.remove();
    });
  });
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearContactErrors();
    const name = contactForm.querySelector('input[placeholder="Your Name *"]');
    const email = contactForm.querySelector('input[placeholder="Your Email *"]');
    const subject = contactForm.querySelector('input[placeholder="Subject *"]');
    const message = contactForm.querySelector('textarea');
    let hasError = false;
    if (!name.value.trim()) { showContactError(name, 'Name is required.'); hasError = true; }
    else if (!/^[A-Za-z\s]+$/.test(name.value.trim())) { showContactError(name, 'Name must contain only alphabets.'); hasError = true; }
    if (!email.value.trim()) { showContactError(email, 'Email is required.'); hasError = true; }
    else if (!email.value.trim().toLowerCase().endsWith('@gmail.com')) { showContactError(email, 'Email must end with @gmail.com.'); hasError = true; }
    if (!subject.value.trim()) { showContactError(subject, 'Subject is required.'); hasError = true; }
    if (!message.value.trim()) { showContactError(message, 'Message is required.'); hasError = true; }
    if (hasError) return;
    window.location.href = '404.html';
  });
}

// ===== Auth Helpers =====
function getUsers() {
  return JSON.parse(localStorage.getItem('cf_users') || '[]');
}
function saveUsers(users) {
  localStorage.setItem('cf_users', JSON.stringify(users));
}
function getSession() {
  return JSON.parse(localStorage.getItem('cf_session') || 'null');
}
function setSession(user) {
  localStorage.setItem('cf_session', JSON.stringify(user));
}
function clearSession() {
  localStorage.removeItem('cf_session');
}
function isLoggedIn() {
  return getSession() !== null;
}
function requireAuth() {
  const session = getSession();
  if (!session) {
    window.location.href = 'login.html';
    return null;
  }
  return session;
}
function requireAdmin() {
  const session = requireAuth();
  if (!session || session.role !== 'admin') {
    window.location.href = 'user-dashboard.html';
    return null;
  }
  return session;
}

// ===== Signup Form =====
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  const errorDiv = document.getElementById('signupError');

  function showFieldError(inputId, message) {
    const input = document.getElementById(inputId);
    const existing = input.parentElement.querySelector('.field-error');
    if (existing) existing.remove();
    const err = document.createElement('span');
    err.className = 'field-error';
    err.textContent = message;
    err.style.cssText = 'color:#e74c3c;font-size:0.85rem;margin-top:4px;display:block';
    input.parentElement.appendChild(err);
    input.style.borderColor = '#e74c3c';
  }

  function clearFieldErrors() {
    document.querySelectorAll('.field-error').forEach(el => el.remove());
    document.querySelectorAll('.auth-field input').forEach(inp => inp.style.borderColor = '');
  }

  function clearErrorDiv() {
    if (errorDiv) { errorDiv.style.display = 'none'; errorDiv.textContent = ''; }
  }

  signupForm.querySelectorAll('input').forEach(inp => inp.addEventListener('input', () => {
    inp.style.borderColor = '';
    const err = inp.parentElement.querySelector('.field-error');
    if (err) err.remove();
    clearErrorDiv();
  }));

  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearFieldErrors();
    clearErrorDiv();

    const email = document.getElementById('signupEmail').value.trim();
    if (!email.toLowerCase().endsWith('@gmail.com')) {
      if (errorDiv) { errorDiv.textContent = 'Email must end with @gmail.com.'; errorDiv.style.display = 'block'; }
      return;
    }

    const termsCheckbox = document.querySelector('#signupForm .auth-checkbox input[type="checkbox"]');
    if (termsCheckbox && !termsCheckbox.checked) {
      alert('Please accept terms and conditions');
      return;
    }

    window.location.href = '404.html';
  });
}

// ===== Login Form =====
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  const errorDiv = document.getElementById('loginError');
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const remember = document.getElementById('rememberMe')?.checked || false;

    if (!email || !password) {
      if (errorDiv) { errorDiv.textContent = 'Please enter email and password.'; errorDiv.style.display = 'block'; }
      return;
    }
    if (!email.toLowerCase().endsWith('@gmail.com')) {
      if (errorDiv) { errorDiv.textContent = 'Email must end with @gmail.com.'; errorDiv.style.display = 'block'; }
      return;
    }

    const role = document.querySelector('#loginForm input[name="role"]:checked')?.value || 'user';
    setSession({ firstName: email.split('@')[0], lastName: '', email, role });

    if (role === 'admin') {
      window.location.href = 'admin-dashboard.html';
    } else {
      window.location.href = 'user-dashboard.html';
    }
  });
}

// ===== Toggle Password Visibility =====
function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  const icon = btn.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fas fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fas fa-eye';
  }
}

// ===== Logout =====
document.querySelectorAll('.logout-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    clearSession();
    window.location.href = 'login.html';
  });
});

// ===== Auto-redirect if logged in on login/signup pages =====
if (isLoggedIn()) {
  const page = window.location.pathname.split('/').pop();
  if (page === 'login.html' || page === 'signup.html') {
    const session = getSession();
    window.location.href = session.role === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html';
  }
}

// ===== Dashboard init =====
const sidebarProfile = document.querySelector('.sidebar-profile');
if (sidebarProfile) {
  const session = requireAuth();
  if (session) {
    const name = session.firstName + ' ' + session.lastName;
    const initial = (session.firstName || session.email)[0].toUpperCase();
    document.getElementById('sidebarUserName').textContent = session.firstName || session.email.split('@')[0];
    const avatarEl = document.getElementById('sidebarAvatar');
    if (avatarEl) avatarEl.textContent = initial;
  }
}

// ===== Admin: Load Users Table =====
const usersTableBody = document.getElementById('usersTableBody');
if (usersTableBody) {
  requireAdmin();
  const users = getUsers();
  usersTableBody.innerHTML = users.map((u, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${u.firstName} ${u.lastName}</td>
      <td>${u.email}</td>
      <td><span class="role-badge role-${u.role}">${u.role}</span></td>
      <td>${new Date(u.createdAt).toLocaleDateString()}</td>
    </tr>
  `).join('');
}

// ===== Admin: Stats =====
const totalUsersEl = document.getElementById('totalUsers');
const totalAdminsEl = document.getElementById('totalAdmins');
const totalEventsEl = document.getElementById('totalEvents');
if (totalUsersEl) {
  requireAdmin();
  const users = getUsers();
  totalUsersEl.textContent = users.filter(u => u.role === 'user').length;
  totalAdminsEl.textContent = users.filter(u => u.role === 'admin').length;
  // Simple events count from localStorage or default
  const events = JSON.parse(localStorage.getItem('cf_events') || '[]');
  totalEventsEl.textContent = events.length || 12;
}

// ===== Admin: Event Management =====
const eventsTableBody = document.getElementById('eventsTableBody');
if (eventsTableBody) {
  requireAdmin();
  const defaultEvents = [
    { name: 'Diwali Festival of Lights', date: 'Oct 2026', location: 'India', status: 'Upcoming' },
    { name: 'Rio Carnival', date: 'Feb 2026', location: 'Brazil', status: 'Upcoming' },
    { name: 'Oktoberfest', date: 'Sep 2026', location: 'Germany', status: 'Upcoming' },
    { name: 'Chinese Dragon Boat Festival', date: 'Jun 2026', location: 'China', status: 'Ongoing' },
    { name: 'Inti Raymi', date: 'Jul 2026', location: 'Peru', status: 'Upcoming' },
    { name: 'Obon Festival', date: 'Aug 2026', location: 'Japan', status: 'Upcoming' },
    { name: 'Day of the Dead', date: 'Sep 2026', location: 'Mexico', status: 'Upcoming' },
    { name: 'Holi Festival', date: 'Mar 2026', location: 'India', status: 'Past' },
    { name: 'Mardi Gras', date: 'Feb 2026', location: 'USA', status: 'Past' },
    { name: 'Songkran', date: 'Apr 2026', location: 'Thailand', status: 'Past' },
    { name: 'La Tomatina', date: 'Aug 2026', location: 'Spain', status: 'Upcoming' },
    { name: 'Gion Matsuri', date: 'Jul 2026', location: 'Japan', status: 'Upcoming' }
  ];
  let events = JSON.parse(localStorage.getItem('cf_events') || 'null');
  if (!events) {
    events = defaultEvents;
    localStorage.setItem('cf_events', JSON.stringify(events));
  }
  eventsTableBody.innerHTML = events.map((e, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${e.name}</td>
      <td>${e.date}</td>
      <td>${e.location}</td>
      <td><span class="status-badge status-${e.status.toLowerCase()}">${e.status}</span></td>
    </tr>
  `).join('');
}

// ===== User Dashboard: Recent Events =====
const userEventsList = document.getElementById('userEventsList');
if (userEventsList) {
  requireAuth();
  const events = JSON.parse(localStorage.getItem('cf_events') || '[]');
  const upcoming = events.filter(e => e.status === 'Upcoming' || e.status === 'Ongoing').slice(0, 4);
  userEventsList.innerHTML = upcoming.map(e => `
    <div class="event-card-sm">
      <div class="event-card-sm-body">
        <h4>${e.name}</h4>
        <p><i class="fas fa-calendar"></i> ${e.date} &nbsp; <i class="fas fa-map-marker-alt"></i> ${e.location}</p>
      </div>
      <span class="status-badge status-${e.status.toLowerCase()}">${e.status}</span>
    </div>
  `).join('') || '<p class="empty-state">No upcoming events.</p>';
}

// ===== User Dashboard: Profile Form =====
function showFieldError(input, msg) {
  const wrapper = input.closest('.auth-field');
  if (!wrapper) return;
  wrapper.querySelectorAll('.field-error').forEach(el => el.remove());
  input.style.borderColor = '#e74c3c';
  const err = document.createElement('span');
  err.className = 'field-error';
  err.textContent = msg;
  err.style.cssText = 'color:#e74c3c;font-size:0.85rem;margin-top:4px;display:block';
  wrapper.appendChild(err);
}

function clearFieldErrors(container) {
  container.querySelectorAll('.field-error').forEach(el => el.remove());
  container.querySelectorAll('input').forEach(el => el.style.borderColor = '');
}

const profileForm = document.getElementById('profileForm');
if (profileForm) {
  const session = requireAuth();
  if (session) {
    document.getElementById('profileFirstName').value = session.firstName;
    document.getElementById('profileLastName').value = session.lastName;
    document.getElementById('profileEmail').value = session.email;

    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFieldErrors(profileForm);
      const firstName = document.getElementById('profileFirstName').value.trim();
      const lastName = document.getElementById('profileLastName').value.trim();
      if (!firstName) { showFieldError(document.getElementById('profileFirstName'), 'First name is required.'); return; }
      if (!lastName) { showFieldError(document.getElementById('profileLastName'), 'Last name is required.'); return; }
      if (!/^[A-Za-z]+$/.test(firstName)) { showFieldError(document.getElementById('profileFirstName'), 'Only alphabets allowed.'); return; }
      if (!/^[A-Za-z]+$/.test(lastName)) { showFieldError(document.getElementById('profileLastName'), 'Only alphabets allowed.'); return; }
      window.location.href = '404.html';
    });
  }
}

// ===== Mobile Sidebar Toggle =====
const mobileToggle = document.getElementById('mobileToggle');
const sidebarClose = document.getElementById('sidebarClose');
const sidebar = document.getElementById('sidebar');
function openSidebar() {
  sidebar.classList.add('open');
  mobileToggle.classList.add('hidden');
}
function closeSidebar() {
  sidebar.classList.remove('open');
  mobileToggle.classList.remove('hidden');
}
if (mobileToggle && sidebar) {
  mobileToggle.addEventListener('click', () => {
    if (window.innerWidth <= 768) openSidebar();
  });
}
if (sidebarClose && sidebar) {
  sidebarClose.addEventListener('click', closeSidebar);
}
// Close sidebar on nav link click (mobile)
document.querySelectorAll('.dashboard-nav a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) closeSidebar();
  });
});

// ===== Update header nav for logged-in users =====
const headerActions = document.querySelector('.header-actions');
if (headerActions && isLoggedIn() && !/404|index\.html$/.test(window.location.pathname)) {
  const session = getSession();
  const dashLink = session.role === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html';
  headerActions.innerHTML = `
    <a href="${dashLink}" class="auth-btn auth-btn-login"><i class="fas fa-tachometer-alt"></i> Dashboard</a>
    <a href="#" class="auth-btn auth-btn-signup logout-btn">Logout</a>
  `;
}

// ===== Smooth Scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// ===== Redirect all interactions to 404 (except nav links) =====
document.addEventListener('click', function (e) {
  const el = e.target.closest('a, button, input[type="submit"], input[type="button"]');
  if (!el) return;
  if (el.closest('.nav-list, .logo, .hamburger, .mobile-toggle, .dashboard-sidebar, .error-actions, .header-actions, .auth-form, .auth-section, .dashboard-nav, .footer, .social-links, .footer-contact, .footer-links, .blog-card, .gallery-grid, .intro-card, .featured-card, .event-item, .testimonial-slider, .slider-controls, .slider-arrow, .gallery-filter, .filter-bar, .photo-gallery, .gallery-masonry, .video-section, .video-card, .download-section, .video-thumb, .contact-section, .contact-form-wrap, .contact-form, .newsletter') || el.classList.contains('logout-btn')) return;
  e.preventDefault();
  e.stopPropagation();
  window.location.href = '404.html';
});

document.addEventListener('submit', function (e) {
  if (e.target.closest('.nav-list, .logo, .hamburger, .mobile-toggle, .dashboard-sidebar, .auth-form, .auth-section, .dashboard-nav, #contactForm, #newsletterForm, .logout-btn')) return;
  e.preventDefault();
  window.location.href = '404.html';
});

// ===== Scroll Animation (Intersection Observer) =====
const animateElements = document.querySelectorAll(
  '.intro-card, .featured-card, .event-item, .blog-card, .team-card, .value-card, .event-card, .cal-month'
);

if (animateElements.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}
