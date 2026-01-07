let currentSlide = 0;
const slides = document.querySelector(".slides");
const dots = document.querySelectorAll(".dot");

// Go to slide
function goToSlide(n) {
    if (!slides) return;
    currentSlide = n;
    slides.style.transform = `translateX(-${n * 100}%)`;

    if (dots && dots.length) {
        dots.forEach(dot => dot.classList.remove("active"));
        if (dots[n]) dots[n].classList.add("active");
    }
}

// Auto slide
if (slides) {
    setInterval(() => {
        currentSlide = (currentSlide + 1) % 3;
        goToSlide(currentSlide);
    }, 5000);
    goToSlide(0);
}

function recalcHeaderOffset(){
  var header = document.querySelector('.header');
  if(!header) return;
  var h = header.offsetHeight || 0;
  document.body.style.paddingTop = h + 'px';
}
if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', recalcHeaderOffset);
} else {
  recalcHeaderOffset();
}
window.addEventListener('resize', recalcHeaderOffset);
window.addEventListener('orientationchange', recalcHeaderOffset);
if(window.visualViewport){ window.visualViewport.addEventListener('resize', recalcHeaderOffset); }

// NAVBAR TOGGLE
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

function wireNavMenu(){
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  if (!toggle || !menu) return;
  const handler = () => {
    const isActive = menu.classList.toggle('active');
    if (isActive) {
      menu.style.position = 'fixed';
      menu.style.right = '0';
      menu.style.top = '0';
      menu.style.left = '';
      menu.style.display = 'flex';
      menu.style.zIndex = '100000';
      menu.style.width = '85vw';
      toggle.classList.add('active');
    } else {
      menu.style.right = '';
      menu.style.display = '';
      toggle.classList.remove('active');
    }
    recalcHeaderOffset();
  };
  toggle.addEventListener('click', handler);
  toggle.addEventListener('touchstart', (e) => { e.preventDefault(); handler(); }, { passive: false });
  // Close menu when a non-dropdown link is clicked (mobile UX)
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', (e) => {
    if (a.closest('.has-dd') && !a.closest('.dd')) { e.preventDefault(); return; }
    menu.classList.remove('active');
    menu.style.right = '';
    menu.style.display = '';
    toggle.classList.remove('active');
  }));
}

// Global fallback: ensure nav toggle works even if initial wiring fails
function setupGlobalNavToggle(){
  const invoke = () => {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    if (!toggle || !menu) return;
    const clickHandler = (e) => {
      e.preventDefault();
      const isActive = menu.classList.toggle('active');
      if (isActive) {
        menu.style.position = 'fixed';
        menu.style.right = '0';
        menu.style.top = '0';
        menu.style.left = '';
        menu.style.display = 'flex';
        menu.style.zIndex = '100000';
        menu.style.width = '85vw';
        toggle.classList.add('active');
      } else {
        menu.style.right = '';
        menu.style.display = '';
        toggle.classList.remove('active');
      }
      recalcHeaderOffset();
    };
    // Attach delegation on document to capture all clicks/touches on the toggle
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (target && (target.id === 'navToggle' || (target.closest && target.closest('#navToggle')))) {
        clickHandler(e);
      }
    }, true);
    document.addEventListener('touchstart', (e) => {
      const target = e.target;
      if (target && (target.id === 'navToggle' || (target.closest && target.closest('#navToggle')))) {
        e.preventDefault();
        clickHandler(e);
      }
    }, { passive: false, capture: true });
  };
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', invoke);
  } else {
    invoke();
  }
}

if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', wireNavMenu);
} else {
  wireNavMenu();
}
setupGlobalNavToggle();

function setupDropdownToggle(){
  var links = document.querySelectorAll('.nav-menu .has-dd > a');
  links.forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      e.stopPropagation();
      var li = a.parentElement;
      if(!li) return;
      li.classList.toggle('open');
      var navMenuEl = document.getElementById('navMenu');
      var navToggleEl = document.getElementById('navToggle');
      if(navMenuEl){
        navMenuEl.classList.add('active');
        navMenuEl.style.right = '0';
        navMenuEl.style.display = 'flex';
      }
      if(navToggleEl){ navToggleEl.classList.add('active'); }
      recalcHeaderOffset();
    });
  });
  document.addEventListener('click', function(e){
    var t = e.target;
    if(t && t.closest && t.closest('.nav-menu .has-dd')) return;
    document.querySelectorAll('.nav-menu .has-dd.open').forEach(function(li){ li.classList.remove('open'); });
  });
}

function setupH2Nav(){
  var t = document.getElementById('h2Toggle');
  var m = document.getElementById('h2Items');
  if(t && m){
    var h = function(e){
      if(e) e.preventDefault();
      m.classList.toggle('active');
      t.classList.toggle('active');
    };
    t.addEventListener('click', h);
    t.addEventListener('touchstart', function(e){ e.preventDefault(); h(e); }, { passive:false });
    m.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(e){ if(a.closest('.has-dd') && !a.closest('.dd')){ e.preventDefault(); return; } m.classList.remove('active'); t.classList.remove('active'); }); });
  }
  var dlinks = document.querySelectorAll('.h2-subnav .has-dd > a');
  dlinks.forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      e.stopPropagation();
      var li = a.parentElement;
      if(!li) return;
      li.classList.toggle('open');
      var tgl = document.getElementById('h2Toggle');
      var items = document.getElementById('h2Items');
      if(items){ items.classList.add('active'); }
      if(tgl){ tgl.classList.add('active'); }
    });
  });
  var mEl = document.getElementById('h2Items');
  var tEl = document.getElementById('h2Toggle');
  if(mEl){
    mEl.addEventListener('click', function(ev){
      var trigger = ev.target.closest('.has-dd > a');
      if(trigger){
        ev.preventDefault();
        ev.stopPropagation();
        var li = trigger.parentElement;
        if(li){ li.classList.toggle('open'); }
        if(tEl){ tEl.classList.add('active'); }
        mEl.classList.add('active');
        return;
      }
      var ddItem = ev.target.closest('.has-dd .dd a');
      if(ddItem){
        ev.preventDefault();
        ev.stopPropagation();
        var href = ddItem.getAttribute('href');
        if(href){ window.location.href = href; }
      }
    }, true);
  }
  // Ensure dropdown items navigate immediately
  var ddLinks = document.querySelectorAll('.h2-subnav .has-dd .dd a');
  ddLinks.forEach(function(link){
    link.addEventListener('click', function(e){
      var href = link.getAttribute('href');
      if(!href) return;
      e.stopPropagation();
      var items = document.getElementById('h2Items');
      var tgl = document.getElementById('h2Toggle');
      if(items){ items.classList.remove('active'); }
      if(tgl){ tgl.classList.remove('active'); }
      window.location.href = href;
    });
  });
  document.addEventListener('click', function(e){
    var t = e.target;
    var items = document.getElementById('h2Items');
    if(items && items.classList.contains('active')){
      if(t && t.closest && t.closest('.h2-subnav .items')) return;
    }
    if(t && t.closest && t.closest('.h2-subnav .has-dd')) return;
    document.querySelectorAll('.h2-subnav .has-dd.open').forEach(function(li){ li.classList.remove('open'); });
  });
}

if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', setupDropdownToggle);
} else {
  setupDropdownToggle();
}

if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', setupH2Nav);
} else {
  setupH2Nav();
}

// AUTH STATE
function getAuth() {
  try {
    return JSON.parse(localStorage.getItem('stackly_auth') || 'null');
  } catch (_) {
    return null;
  }
}

function logout() {
  localStorage.removeItem('stackly_auth');
  window.location.href = 'index.html';
}

function ensureAuthLinks() {
  const menu = document.getElementById('navMenu');
  if (!menu) return;
  const auth = getAuth();
  let li = document.getElementById('navAuthItem');
  const placeholder = document.getElementById('navAuthItemPlaceholder');
  if (!li && placeholder) {
    li = placeholder;
    li.id = 'navAuthItem';
    while (li.firstChild) li.removeChild(li.firstChild);
  }
  if (!li) {
    li = document.createElement('li');
    li.id = 'navAuthItem';
  } else {
    while (li.firstChild) li.removeChild(li.firstChild);
  }

  if (auth) {
    const userLink = document.createElement('a');
    userLink.href = 'dashboard.html';
    userLink.textContent = `Hi, ${auth.name.split(' ')[0]}`;
    userLink.id = 'userNameLink';

    const logoutLink = document.createElement('a');
    logoutLink.href = '#';
    logoutLink.id = 'logoutLink';
    logoutLink.style.marginLeft = '10px';
    logoutLink.textContent = 'Logout';
    logoutLink.addEventListener('click', (e) => { e.preventDefault(); logout(); });

    li.appendChild(userLink);
    li.appendChild(logoutLink);
  } else {
    const loginLink = document.createElement('a');
    loginLink.href = 'login.html';
    loginLink.textContent = 'Login';
    loginLink.id = 'loginLink';

    const sep = document.createTextNode(' / ');

    const signupLink = document.createElement('a');
    signupLink.href = 'signup.html';
    signupLink.textContent = 'Signup';
    signupLink.id = 'signupLink';

    li.appendChild(loginLink);
    li.appendChild(sep);
    li.appendChild(signupLink);
  }

  if (!li.parentElement) menu.appendChild(li);
}

// NEWSLETTER SUBSCRIPTION SUCCESS TOAST
function showToast(message){
    let toast = document.getElementById('toast');
    if(!toast){
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function wireNewsletter(){
    const forms = document.querySelectorAll('.newsletter-form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input[type="email"], input');
            const val = (input && input.value || '').trim();
            if(val.length === 0){
                showToast('Please enter your email');
                return;
            }
            // Simulate success
            showToast('Your subscription was successful');
            if(input) input.value = '';
        });
    });
}

// Initialize newsletter after DOM is ready
if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', wireNewsletter);
} else {
    wireNewsletter();
}

// Services page interactions
function wireServices(){
  const tabs = document.querySelectorAll('.srv-tab');
  const panels = document.querySelectorAll('.srv-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const id = tab.getAttribute('data-tab');
      panels.forEach(p => p.classList.remove('show'));
      const target = document.getElementById(id);
      if(target) target.classList.add('show');
    });
  });

  const track = document.querySelector('.srv-track');
  const dots = document.querySelectorAll('.srv-dot');
  let idx = 0;
  function go(n){
    idx = n;
    dots.forEach(d => d.classList.remove('active'));
    if(dots[n]) dots[n].classList.add('active');
    if(track) track.style.transform = `translateX(-${n * 100}%)`;
  }
  dots.forEach(d => d.addEventListener('click', () => go(parseInt(d.getAttribute('data-slide'),10))));
  if(track) go(0);
}

if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', wireServices);
} else {
  wireServices();
}


// NAV MENU AUTO ACTIVE
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll(".nav-menu a").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === currentPage);
});

ensureAuthLinks();

// Swap images to WebP with graceful fallback
function swapImagesToWebp(){
  const imgs = document.querySelectorAll('img[src]');
  imgs.forEach(img => {
    const src = img.getAttribute('src');
    if(!src) return;
    const ext = src.split('.').pop().toLowerCase();
    if(['jpg','jpeg','png'].includes(ext)){
      const webp = src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
      const original = src;
      img.onerror = function(){ img.src = original; };
      img.src = webp;
    }
  });
}

if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', swapImagesToWebp);
} else {
  swapImagesToWebp();
}

// MOBILE MENU TOGGLE - Removed duplicate handler, using the one above

// CONTACT FORM POPUP
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
const contactForm = document.getElementById("contactForm");
const contactPhone = document.getElementById("contactPhone");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        window.location.href = '404.html';
    });
}

if (contactPhone) {
    contactPhone.addEventListener('input', function(){
        var v = contactPhone.value.replace(/\D/g, '').slice(0, 10);
        contactPhone.value = v;
    });
    contactPhone.addEventListener('keypress', function(e){
        if (!/[0-9]/.test(e.key) || contactPhone.value.length >= 10) { e.preventDefault(); }
    });
}

if (closePopup) {
    closePopup.onclick = () => {
        if (popup) popup.style.display = "none";
    };
}

// MODAL FUNCTIONS FOR INTERACTIVE CARDS
function openJobModal(title, location, experience, type, description) {
    const modal = document.getElementById("jobModal");
    const modalBody = document.getElementById("jobModalBody");
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${title}</h2>
            <span class="close" onclick="closeJobModal()">&times;</span>
        </div>
        <div class="modal-content">
            <div class="job-details">
                <p><strong>Location:</strong> ${location}</p>
                <p><strong>Experience:</strong> ${experience}</p>
                <p><strong>Type:</strong> ${type}</p>
            </div>
            <div class="job-description">
                <h3>Job Description</h3>
                <p>${description}</p>
            </div>
            <div class="modal-actions">
                <button class="btn-primary" onclick="applyForJob('${title}')">Apply Now</button>
                <button class="btn-secondary" onclick="closeJobModal()">Close</button>
            </div>
        </div>
    `;
    
    modal.style.display = "flex";
}

function closeJobModal() {
    document.getElementById("jobModal").style.display = "none";
}

function openCultureModal(title, description) {
    const modal = document.getElementById("cultureModal");
    const modalBody = document.getElementById("cultureModalBody");
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${title}</h2>
            <span class="close" onclick="closeCultureModal()">&times;</span>
        </div>
        <div class="modal-content">
            <p>${description}</p>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeCultureModal()">Close</button>
            </div>
        </div>
    `;
    
    modal.style.display = "flex";
}

function closeCultureModal() {
    document.getElementById("cultureModal").style.display = "none";
}

function openHrModal(name, position, description) {
    const modal = document.getElementById("hrModal");
    const modalBody = document.getElementById("hrModalBody");
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${name}</h2>
            <span class="close" onclick="closeHrModal()">&times;</span>
        </div>
        <div class="modal-content">
            <h3>${position}</h3>
            <p>${description}</p>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeHrModal()">Close</button>
            </div>
        </div>
    `;
    
    modal.style.display = "flex";
}

function closeHrModal() {
    document.getElementById("hrModal").style.display = "none";
}

function applyForJob(jobTitle) {
    alert(`Thank you for your interest in the ${jobTitle} position! Please email your resume to careers@stackly.com`);
    closeJobModal();
}

// Close modals when clicking outside
window.onclick = function(event) {
    const jobModal = document.getElementById("jobModal");
    const cultureModal = document.getElementById("cultureModal");
    const hrModal = document.getElementById("hrModal");
    const governorModal = document.getElementById("governorModal");
    const leaderModal = document.getElementById("leaderModal");
    
    if (event.target === jobModal) {
        closeJobModal();
    }
    if (event.target === cultureModal) {
        closeCultureModal();
    }
    if (event.target === hrModal) {
        closeHrModal();
    }
    if (event.target === governorModal) {
        closeGovernorModal();
    }
    if (event.target === leaderModal) {
        closeLeaderModal();
    }
}

// GOVERNOR MODAL FUNCTIONS
function openGovernorModal(name, position, image, bio) {
    const modal = document.getElementById("governorModal");
    const modalBody = document.getElementById("governorModalBody");
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <img src="${image}" alt="${name}" class="modal-image">
            <div class="modal-title-section">
                <h2>${name}</h2>
                <h3>${position}</h3>
            </div>
        </div>
        <div class="modal-content">
            <p>${bio}</p>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeGovernorModal()">Close</button>
            </div>
        </div>
    `;
    
    modal.style.display = "flex";
}

function closeGovernorModal() {
    document.getElementById("governorModal").style.display = "none";
}

// LEADER MODAL FUNCTIONS
function openLeaderModal(name, position, image, bio) {
    const modal = document.getElementById("leaderModal");
    const modalBody = document.getElementById("leaderModalBody");
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <img src="${image}" alt="${name}" class="modal-image">
            <div class="modal-title-section">
                <h2>${name}</h2>
                <h3>${position}</h3>
            </div>
        </div>
        <div class="modal-content">
            <p>${bio}</p>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeLeaderModal()">Close</button>
            </div>
        </div>
    `;
    
    modal.style.display = "flex";
}

function closeLeaderModal() {
    document.getElementById("leaderModal").style.display = "none";
}
