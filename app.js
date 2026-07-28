let PROJECTS_DATA = {
  'champ-silencieux': {
    title: 'Projects',
    tag: 'Full Stack Projects',
    cover: 'assets/Cat Learning Coding.jpg',
    description: `1. Online Course Management System
Full-stack platform for course enrollment and content management, built with React and Spring Boot. Features JWT-based authentication, role-based access control, and a normalized MySQL schema for handling complex course-enrollment relationships.
Tech Stack: React, Spring Boot, JPA/Hibernate, MySQL, REST API.

2. DocConnect
A full-stack appointment booking platform connecting patients with doctors, built with React and Spring Boot. Features secure JWT authentication, role-based access, and real-time appointment scheduling backed by a MySQL database.
Tech Stack: React, Spring Boot, JPA/Hibernate, MySQL, JWT Auth.`,
    websiteLink: 'https://github.com/vasim-vaxe'
  },
  'les-silences-miroirs': {
    title: 'Hobbies',
    tag: 'Personal Interests & Activities',
    cover: 'assets/Untitled July 28 2026.png',
    description: "Beyond development, I'm someone who loves to travel and explore. I enjoy trekking through new trails and discovering places off the beaten path there's nothing quite like the fresh perspective it brings. Whether it's a weekend trek or planning my next big trip, exploring new terrains and cultures keeps me curious and energized. I find that this same sense of curiosity and patience translates into how I approach problem-solving in my development work always eager to explore new technologies and find the best path forward. ",
    images: [
      'assets/WhatsApp Image 2026-07-28 at 11.46.09 (1).jpeg'
    ]
  },
  'la-ou-dort-leau': {
    title: 'Resume',
    tag: 'Curriculum Vitae',
    cover: 'assets/WhatsApp Image 2026-07-28 at 12.11.40.jpeg',
    description: 'Full Stack Java Developer resume covering Spring Boot, React, REST APIs, and database architecture. Click below to view or download the full resume PDF.',
    websiteLink: 'assets/Vasim_Resume.pdf'
  },
  'lisiere': {
    title: 'Internship',
    tag: 'Full Stack Internship',
    cover: 'assets/thumb_projects.jpg',
    description: 'Wrapping up an incredible 4-month journey at Infograss Technologies! Grateful to have worked alongside such a talented and supportive team while I built a full-stack e-commerce platform supporting 3 user roles (Admin, Vendor, Customer). Developed secure REST APIs using Spring Boot + JWT, enabling role-based access control. Optimised MySQL queries and indexing, improving query performance under concurrent load. Implemented connection pooling, reducing database connection overhead. Deployed application on AWS (EC2, S3, RDS) ensuring scalable and reliable infrastructure.',
    websiteLink: 'https://www.infograss.com',
    images: [
      'assets/IMG_1082.JPG'
    ]
  },
  'revolte-douce': {
    title: 'Volunteer',
    tag: 'Community & Leadership',
    cover: 'assets/thumb_volunteer.jpg',
    description: "Beyond development, I'm passionate about building tech communities. As President of my college's Computer Science Club, I led technical initiatives and organized coding events to help fellow students grow their skills. I also served as Student Coordinator for a National Level Technical Symposium, managing logistics for over 500 participants — an experience that sharpened my organizational and leadership abilities alongside my technical skills.",
    images: [
      'assets/WhatsApp Image 2026-07-27 at 22.40.59 (1).jpeg'
    ]
  },
  'elan-brut': {
    title: 'Creative',
    tag: 'Artist',
    cover: 'assets/thumb_creative.jpg',
    description: 'Creative Mind is a conceptual illustration series exploring emotion, architecture, and surreal symbolism through handcrafted sketches. By combining minimalist composition, expressive linework, and psychological storytelling, each artwork transforms abstract ideas into visual narratives that invite personal interpretation. The project celebrates the beauty of imperfection while pushing the boundaries between art, design, and imagination.',
    websiteLink: 'https://artbyvaxsee.web.app/',
    images: [
      'assets/WhatsApp Image 2026-07-13 at 23.37.49.jpeg'
    ]
  }
};

let DEFAULT_NOTES_CONTENT = {
  experience: `
    <div class="note-editor">
      <div class="note-date">January 26, 2026 at 11:48AM</div>
      <h1 class="note-title">Experience</h1>
      <p class="note-paragraph" style="margin-top:16px;font-size:14px;color:#333;line-height:1.7;">
        Full Stack Java Developer with hands-on experience building scalable web applications using Spring Boot and React. I specialize in designing RESTful APIs, implementing secure JWT-based authentication, and managing relational databases with JPA and Hibernate.
      </p>
      <p class="note-paragraph" style="margin-top:14px;font-size:14px;color:#333;line-height:1.7;">
        During my internship at Infograss Technologies, I built an Online Course Management System from the ground up — handling everything from database schema design in MySQL to responsive React UIs, following clean MVC architecture and REST principles throughout.
      </p>
      <p class="note-paragraph" style="margin-top:14px;font-size:14px;color:#333;line-height:1.7;">
        I'm also exploring how Generative AI tools can boost developer productivity, and I bring strong leadership experience from organizing technical events and leading my college's Computer Science Club. Always looking to build efficient, maintainable software and keep learning new technologies.
      </p>
    </div>`,
  about: `
    <div class="note-editor">
      <div class="note-date">January 26, 2026 at 11:48AM</div>
      <h1 class="note-title">About</h1>
      <p class="note-paragraph" style="margin-top:16px;font-size:14px;color:#333;line-height:1.7;">
        Hi, I'm Vasim 👋 I'm a Full Stack Java Developer who loves turning ideas into working applications — from backend logic to frontend polish. I work mainly with Spring Boot and React, building REST APIs, handling secure authentication, and designing clean, efficient database structures with MySQL.
      </p>
      <p class="note-paragraph" style="margin-top:14px;font-size:14px;color:#333;line-height:1.7;">
        I'm also curious about Generative AI and how it's changing the way developers work, and I enjoy exploring AI tools that make coding faster and smarter.
      </p>
      <p class="note-paragraph" style="margin-top:14px;font-size:14px;color:#333;line-height:1.7;">
        Outside of code, I've led my college's Computer Science Club as President and coordinated a national-level tech symposium for 500+ participants — so I like building things, whether that's software or communities.
      </p>
    </div>`
};

let DEFAULT_ABOUT_ME = {
  name: "Vasim Khan",
  position: "Software Developer",
  email: "vasimkhanshaffi@gmail.com",
  bio1: "Hi, I'm Vasim 👋 I'm a Full Stack Java Developer who loves turning ideas into working applications — from backend logic to frontend polish. I work mainly with Spring Boot and React, building REST APIs, handling secure authentication, and designing clean, efficient database structures with MySQL.",
  bio2: "Outside of code, I've led my college's Computer Science Club as President and coordinated a national-level tech symposium for 500+ participants — so I like building things, whether that's software or communities."
};

// DEV MODE FLAG: Set to false to hide System Settings dock icon & card Edit buttons in production
const IS_DEV_MODE = false;

let customProjects = {};
let customNotes = {};
let customResume = null;
let customResumeName = "";
let customBackground = null;
let customAvatar = null;

function initPersistence() {
  try {
    const savedBg = localStorage.getItem('vasim_custom_bg');
    if (savedBg) {
      customBackground = savedBg;
      const viewport = document.querySelector('.viewport');
      if (viewport) viewport.style.backgroundImage = `url("${savedBg}")`;
    }

    const dockAvatarImg = document.querySelector('.dock-item-avatar img');
    if (dockAvatarImg) dockAvatarImg.src = 'assets/dock_avatar.png';

    const savedAvatar = localStorage.getItem('vasim_custom_avatar');
    if (savedAvatar) {
      customAvatar = savedAvatar;
    }

    const savedAboutMe = localStorage.getItem('vasim_custom_aboutme');
    if (savedAboutMe) {
      try {
        DEFAULT_ABOUT_ME = { ...DEFAULT_ABOUT_ME, ...JSON.parse(savedAboutMe) };
      } catch (e) { }
    }

    const savedProjects = localStorage.getItem('vasim_custom_projects');
    if (savedProjects) {
      customProjects = JSON.parse(savedProjects);
      const canvas = document.querySelector('.spatial-canvas');
      for (let key in customProjects) {
        if (PROJECTS_DATA[key]) {
          // Existing built-in project — only restore UI/position data, never overwrite content
          const { title, tag, description, websiteLink, images, cover, ...uiOnly } = customProjects[key];
          PROJECTS_DATA[key] = { ...PROJECTS_DATA[key], ...uiOnly };
        } else {
          // New project created by user — restore it fully
          PROJECTS_DATA[key] = { ...customProjects[key] };
          // Recreate the canvas node if it doesn't already exist
          if (canvas && !canvas.querySelector(`.project-node[data-project="${key}"]`)) {
            const data = PROJECTS_DATA[key];
            const ox = (Math.random() - 0.5) * 200;
            const oy = (Math.random() - 0.5) * 120;
            const node = document.createElement('div');
            node.className = 'project-node';
            node.setAttribute('data-project', key);
            node.style.setProperty('--drag-dx', `${ox}px`);
            node.style.setProperty('--drag-dy', `${oy}px`);
            node.innerHTML = `
              <div class="node-float-container">
                <div class="card-wrapper">
                  <img src="${data.cover}" alt="${data.title}" draggable="false">
                </div>
                <span class="node-title">${data.title}</span>
              </div>`;
            canvas.appendChild(node);
            // setupProjectNode is called after DOMContentLoaded so we queue it
            node._pendingSetup = true;
          }
        }
      }
    }

    const savedNotes = localStorage.getItem('vasim_custom_notes');
    if (savedNotes) {
      customNotes = JSON.parse(savedNotes);
      if (customNotes.experience) DEFAULT_NOTES_CONTENT.experience = customNotes.experience;
      if (customNotes.about) DEFAULT_NOTES_CONTENT.about = customNotes.about;
    }

    customResume = localStorage.getItem('vasim_custom_resume');
    customResumeName = localStorage.getItem('vasim_custom_resume_name') || "";
  } catch (e) {
    console.error("Local storage error:", e);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initPersistence();
  initDraggableProjectNodes();
  initDockActions();
  initModalCloseHandlers();
  initDockTooltips();
  initSystemSettings();
});


/* ==========================================================================
   Draggable & Interactive Spatial Project Nodes
   ========================================================================== */

function setupProjectNode(node) {
  let isPointerDown = false;
  let startX = 0, startY = 0, initDx = 0, initDy = 0, totalMoved = 0;
  let topZIndex = 100;

  node.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isPointerDown = true;
    totalMoved = 0;
    startX = e.clientX;
    startY = e.clientY;
    topZIndex += 1;
    node.style.zIndex = topZIndex;
    initDx = parseFloat(node.style.getPropertyValue('--drag-dx')) || 0;
    initDy = parseFloat(node.style.getPropertyValue('--drag-dy')) || 0;
    try { node.setPointerCapture(e.pointerId); } catch (err) { }
  });

  node.addEventListener('pointermove', (e) => {
    if (!isPointerDown) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    totalMoved = Math.hypot(dx, dy);
    if (totalMoved > 10) {
      node.classList.add('dragging');
      node.style.setProperty('--drag-dx', `${initDx + dx}px`);
      node.style.setProperty('--drag-dy', `${initDy + dy}px`);
    }
  });

  const handlePointerUp = (e) => {
    if (!isPointerDown) return;
    isPointerDown = false;
    node.classList.remove('dragging');
    try { node.releasePointerCapture(e.pointerId); } catch (err) { }
    if (totalMoved <= 10) {
      playClickSound();
      const projectId = node.getAttribute('data-project');
      const data = PROJECTS_DATA[projectId];
      if (data) {
        document.querySelectorAll('.project-node').forEach(n => n.classList.remove('selected'));
        node.classList.add('selected');
        openProjectModal(data);
      }
    }
  };

  node.addEventListener('pointerup', handlePointerUp);
  node.addEventListener('pointercancel', handlePointerUp);
}

function initDraggableProjectNodes() {
  const projectNodes = document.querySelectorAll('.project-node');
  const viewport = document.querySelector('.viewport');

  projectNodes.forEach(node => {
    node.style.removeProperty('left');
    node.style.removeProperty('top');
    const projectId = node.getAttribute('data-project');
    const data = PROJECTS_DATA[projectId];
    if (data) {
      const img = node.querySelector('.card-wrapper img');
      if (img) img.src = data.cover;
      const title = node.querySelector('.node-title');
      if (title) title.textContent = data.title;
    }
    // Always set up interaction (includes nodes restored from persistence)
    setupProjectNode(node);
    delete node._pendingSetup;
  });

  viewport?.addEventListener('pointerdown', (e) => {
    const isBackdrop = e.target === viewport ||
      e.target.classList.contains('spatial-canvas') ||
      e.target.classList.contains('grain-overlay') ||
      e.target.classList.contains('hero-image');
    if (isBackdrop) {
      document.querySelectorAll('.project-node').forEach(n => n.classList.remove('selected'));
    }
  });
}

/* ==========================================================================
   Multi-Window System — each call spawns an independent draggable window
   ========================================================================== */

let windowZCounter = 1000;

function createWindow(htmlContent) {
  windowZCounter += 1;

  const win = document.createElement('div');
  win.className = 'mac-window';
  win.style.zIndex = windowZCounter;
  win.innerHTML = htmlContent;
  document.body.appendChild(win);

  // Slight random offset so stacked windows feel natural
  const offsetX = (Math.random() - 0.5) * 80;
  const offsetY = (Math.random() - 0.5) * 60;
  win.style.marginLeft = `${offsetX}px`;
  win.style.marginTop = `${offsetY}px`;

  // Animate in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => win.classList.add('open'));
  });

  // Bring to front on any click
  win.addEventListener('pointerdown', () => {
    windowZCounter += 1;
    win.style.zIndex = windowZCounter;
  });

  // Draggable titlebar
  const titlebar = win.querySelector('.mac-titlebar');
  if (titlebar) {
    makeDraggable(win, titlebar);
  }

  // Red dot closes this window only
  const redDot = win.querySelector('.mac-dot.red');
  if (redDot) {
    redDot.addEventListener('click', (e) => {
      e.stopPropagation();
      closeWindow(win);
    });
  }

  return win;
}

function closeWindow(win) {
  win.classList.remove('open');
  setTimeout(() => win.remove(), 260);
}

function makeDraggable(win, handle) {
  handle.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.mac-dots')) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    // Snapshot current screen position
    const rect = win.getBoundingClientRect();
    let currentX = rect.left;
    let currentY = rect.top;

    // Disable transition completely during drag to prevent jitter/shaking
    win.style.transition = 'none';

    // Switch from centered CSS to absolute pixel coords
    win.classList.add('dragged');
    win.style.setProperty('--win-x', `${currentX}px`);
    win.style.setProperty('--win-y', `${currentY}px`);
    win.style.marginLeft = '0';
    win.style.marginTop = '0';

    const startX = e.clientX;
    const startY = e.clientY;

    const onMove = (mv) => {
      currentX = rect.left + (mv.clientX - startX);
      currentY = rect.top + (mv.clientY - startY);
      win.style.setProperty('--win-x', `${currentX}px`);
      win.style.setProperty('--win-y', `${currentY}px`);
    };

    const onUp = () => {
      // Re-enable transition once drag is done
      win.style.transition = '';
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
    };

    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
    e.preventDefault();
  });
}

/* Escape key closes the top-most (highest z-index) open window */
window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const windows = [...document.querySelectorAll('.mac-window.open')];
  if (!windows.length) return;
  const top = windows.reduce((a, b) =>
    parseInt(a.style.zIndex) > parseInt(b.style.zIndex) ? a : b
  );
  closeWindow(top);
});

function openProjectModal(data) {
  const projectId = Object.keys(PROJECTS_DATA).find(k => PROJECTS_DATA[k] === data) ||
    Object.keys(PROJECTS_DATA).find(k => PROJECTS_DATA[k].title === data.title);

  const existingWin = document.querySelector(`.mac-window[data-title="${data.title}"]`);
  if (existingWin) { windowZCounter += 1; existingWin.style.zIndex = windowZCounter; return; }

  const defaultIds = new Set(['champ-silencieux', 'les-silences-miroirs', 'la-ou-dort-leau', 'lisiere', 'revolte-douce', 'elan-brut']);
  const canDelete = projectId && !defaultIds.has(projectId);

  const html = `
    <div class="mac-titlebar">
      <div class="mac-dots">
        <span class="mac-dot red"></span>
        <span class="mac-dot yellow"></span>
        <span class="mac-dot green"></span>
      </div>
      <span class="mac-title">${data.title}</span>
      ${IS_DEV_MODE ? `
      <button class="modal-edit-btn" id="modal-edit-toggle" title="Edit card">
        <svg viewBox="0 0 24 24" style="width:14px;height:14px;fill:currentColor;"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
        Edit
      </button>` : ''}
    </div>

    <div class="mac-body-content" style="padding: 0;">
      <!-- VIEW MODE -->
      <div id="modal-view-mode">
        <div class="mac-banner-container"></div>
        <div style="padding: 24px 32px 32px;">
          <h1 class="mac-heading" id="view-title" style="margin-top:0;">${data.title}</h1>
          <div class="mac-description" id="view-desc" style="margin-bottom:0; white-space: pre-line; display: flex; flex-direction: column; gap: 16px;">
            ${(data.description || '').split('\n\n').map(p => `<p style="margin: 0; line-height: 1.6; font-size: 14px; color: #555;">${p}</p>`).join('')}
          </div>
          <div id="view-website-link-container" style="margin-top:20px;"></div>
        </div>
      </div>

      <!-- EDIT MODE -->
      <div id="modal-edit-mode" style="display:none; padding: 4px 0;">
        <div class="modal-edit-field">
          <label class="modal-edit-label">Title</label>
          <input type="text" class="modal-edit-input" id="edit-title" value="${data.title}">
        </div>
        <div class="modal-edit-field">
          <label class="modal-edit-label">Description</label>
          <textarea class="modal-edit-textarea" id="edit-desc">${data.description}</textarea>
        </div>
        <!-- External Link Field -->
        <div class="modal-edit-field" style="margin-bottom: 16px;">
          <label class="modal-edit-label">External Website Link</label>
          <input type="url" class="modal-edit-input" id="edit-website-link" placeholder="https://example.com" value="${data.websiteLink || ''}">
        </div>

        <!-- Cover Photo Section -->
        <div class="modal-edit-field" style="margin-bottom: 16px;">
          <label class="modal-edit-label">Cover Photo (Thumbnail on canvas)</label>
          <div style="display: flex; align-items: center; gap: 12px; margin-top: 6px;">
            <img id="edit-cover-preview" src="${data.cover || 'assets/thumb_projects.jpg'}" style="width: 48px; height: 48px; object-fit: cover; border-radius: 6px; border: 1px solid rgba(0,0,0,0.15);" />
            <div>
              <label class="settings-file-btn" for="edit-cover-file" style="cursor:pointer; background:#f4f4f5; border:1px solid #e4e4e7; padding:6px 12px; border-radius:6px; font-size:12px; color:#111; font-weight:500; display:inline-flex; align-items:center; gap:6px;">
                Choose Cover Photo...
              </label>
              <input type="file" id="edit-cover-file" accept="image/*" style="display:none;">
            </div>
          </div>
        </div>

        <!-- Gallery Images Section -->
        <div class="modal-edit-field" style="margin-bottom: 16px;">
          <label class="modal-edit-label">Gallery Images</label>
          <div id="modal-edit-gallery-list" style="display:flex; flex-direction:column; gap:8px; margin-top:6px; margin-bottom:8px;"></div>
          <div>
            <label class="settings-file-btn" for="edit-add-image-file" style="cursor:pointer; background:#f4f4f5; border:1px solid #e4e4e7; padding:6px 12px; border-radius:6px; font-size:12px; color:#111; font-weight:500; display:inline-flex; align-items:center; gap:6px;">
              <svg viewBox="0 0 24 24" style="width:14px;height:14px;fill:currentColor;"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
              + Add Gallery Images
            </label>
            <input type="file" id="edit-add-image-file" accept="image/*" style="display:none;" multiple>
          </div>
        </div>
        <div style="display:flex; gap:10px; margin-top:16px; justify-content:space-between; align-items:center;">
          ${canDelete ? `<button class="modal-delete-btn" id="modal-delete-edit">
            <svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:currentColor;"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
            Delete
          </button>` : `<span></span>`}
          <div style="display:flex;gap:10px;">
            <button class="modal-cancel-btn" id="modal-cancel-edit">Cancel</button>
            <button class="modal-save-btn" id="modal-save-edit">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const win = createWindow(html);
  win.setAttribute('data-title', data.title);

  const editToggleBtn = win.querySelector('#modal-edit-toggle');
  const viewMode = win.querySelector('#modal-view-mode');
  const editMode = win.querySelector('#modal-edit-mode');
  const cancelBtn = win.querySelector('#modal-cancel-edit');
  const saveBtn = win.querySelector('#modal-save-edit');
  const deleteBtn = win.querySelector('#modal-delete-edit');
  const coverInput = win.querySelector('#edit-cover-file');
  const coverPreview = win.querySelector('#edit-cover-preview');
  const addImageInput = win.querySelector('#edit-add-image-file');
  const galleryEditList = win.querySelector('#modal-edit-gallery-list');
  const websiteLinkInput = win.querySelector('#edit-website-link');

  let tempCover = data.cover || 'assets/thumb_projects.jpg';
  let currentGallery = Array.isArray(data.images) ? [...data.images] : [];
  let tempWebsiteLink = data.websiteLink || '';

  function renderEditGallery() {
    if (!currentGallery.length) {
      galleryEditList.innerHTML = `<div style="font-size:12px; color:#777; font-style:italic; padding:4px 0;">No gallery images added yet.</div>`;
      return;
    }
    galleryEditList.innerHTML = currentGallery.map((imgSrc, idx) => `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; background:#f4f4f5; border:1px solid #e4e4e7; padding:6px 10px; border-radius:6px;">
        <div style="display:flex; align-items:center; gap:10px; overflow:hidden;">
          <img src="${imgSrc}" style="width:36px; height:36px; object-fit:cover; border-radius:4px; flex-shrink:0;" />
          <span style="font-size:12px; color:#333; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">Gallery Photo ${idx + 1}</span>
        </div>
        <button type="button" class="remove-img-btn" data-idx="${idx}" style="background:rgba(255,71,87,0.15); border:1px solid rgba(255,71,87,0.3); color:#ff4757; border-radius:4px; padding:4px 8px; font-size:11px; cursor:pointer; font-weight:600;">
          Remove
        </button>
      </div>
    `).join('');

    galleryEditList.querySelectorAll('.remove-img-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const i = parseInt(e.currentTarget.getAttribute('data-idx'));
        currentGallery.splice(i, 1);
        renderEditGallery();
      });
    });
  }

  function renderViewGallery() {
    const bannerContainer = win.querySelector('.mac-banner-container');
    const linkContainer = win.querySelector('#view-website-link-container');
    if (!bannerContainer) return;

    if (linkContainer) {
      if (tempWebsiteLink && tempWebsiteLink.trim()) {
        const isLocal = tempWebsiteLink.startsWith('/') || tempWebsiteLink.startsWith('assets/') || tempWebsiteLink.startsWith('./');
        const fullUrl = isLocal || tempWebsiteLink.startsWith('http://') || tempWebsiteLink.startsWith('https://')
          ? tempWebsiteLink
          : 'https://' + tempWebsiteLink;
        const isPdf = tempWebsiteLink.toLowerCase().endsWith('.pdf');
        const btnText = isPdf ? 'Download / View Resume PDF ↗' : 'Visit Official Website ↗';
        linkContainer.innerHTML = `
          <a href="${fullUrl}" ${isPdf ? 'download' : 'target="_blank" rel="noopener"'} style="display:inline-flex; align-items:center; gap:8px; padding:10px 18px; background:#111; color:#fff; font-size:13px; font-weight:600; text-decoration:none; border-radius:8px; box-shadow:0 4px 12px rgba(0,0,0,0.1); transition:transform 0.15s;">
            <svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            ${btnText}
          </a>
        `;
      } else {
        linkContainer.innerHTML = '';
      }
    }

    let galleryHTML = '';

    if (currentGallery.length) {
      galleryHTML += `
        <div class="modal-gallery-container" style="display:flex; flex-direction:column; width:100%;">
          ${currentGallery.map((src, i) => `
            <div style="width:100%; max-height:52vh; overflow:hidden; background:#ffffff; display:flex; justify-content:center; align-items:center;">
              <img src="${src}" alt="Gallery image ${i + 1}" style="width:100%; height:auto; max-height:52vh; display:block; object-fit:contain;" />
            </div>
          `).join('')}
        </div>
      `;
    }

    bannerContainer.innerHTML = galleryHTML;
  }

  // Initial render for view gallery
  renderViewGallery();

  editToggleBtn.addEventListener('click', () => {
    viewMode.style.display = 'none';
    editMode.style.display = 'block';
    editToggleBtn.style.display = 'none';
    renderEditGallery();
    playClickSound();
  });

  cancelBtn?.addEventListener('click', () => {
    viewMode.style.display = 'block';
    editMode.style.display = 'none';
    editToggleBtn.style.display = 'flex';
    playClickSound();
  });

  coverInput?.addEventListener('change', () => {
    const file = coverInput.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => {
        tempCover = ev.target.result;
        if (coverPreview) coverPreview.src = tempCover;
      };
      reader.readAsDataURL(file);
    }
  });

  addImageInput?.addEventListener('change', () => {
    const files = Array.from(addImageInput.files);
    if (!files.length) return;

    let loadedCount = 0;
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => {
        currentGallery.push(ev.target.result);
        loadedCount++;
        if (loadedCount === files.length) {
          renderEditGallery();
        }
      };
      reader.readAsDataURL(file);
    });
    addImageInput.value = '';
  });

  saveBtn?.addEventListener('click', () => {
    const newTitle = win.querySelector('#edit-title').value;
    const newDesc = win.querySelector('#edit-desc').value;
    const newClient = win.querySelector('#edit-client').value;
    const newYear = win.querySelector('#edit-year').value;
    const newType = win.querySelector('#edit-type').value;
    const newCredits = win.querySelector('#edit-credits').value;
    tempWebsiteLink = websiteLinkInput?.value || '';

    if (projectId) {
      customProjects[projectId] = {
        title: newTitle,
        tag: PROJECTS_DATA[projectId]?.tag || '',
        year: newYear,
        client: newClient,
        credits: newCredits,
        type: newType,
        description: newDesc,
        cover: tempCover,
        images: [...currentGallery],
        websiteLink: tempWebsiteLink
      };
      PROJECTS_DATA[projectId] = { ...PROJECTS_DATA[projectId], ...customProjects[projectId] };
      localStorage.setItem('vasim_custom_projects', JSON.stringify(customProjects));
      const canvasNode = document.querySelector(`.project-node[data-project="${projectId}"]`);
      if (canvasNode) {
        const t = canvasNode.querySelector('.node-title'); if (t) t.textContent = newTitle;
        const i = canvasNode.querySelector('.card-wrapper img'); if (i) i.src = tempCover;
      }
    }

    const viewTitle = win.querySelector('#view-title');
    const viewDesc = win.querySelector('#view-desc');
    if (viewTitle) viewTitle.textContent = newTitle;
    if (viewDesc) {
      viewDesc.innerHTML = newDesc.split('\n\n').map(p => `<p style="margin: 0; line-height: 1.6; font-size: 14px; color: #555;">${p}</p>`).join('');
    }
    win.querySelector('#view-client').textContent = newClient;
    win.querySelector('#view-year').textContent = newYear;
    win.querySelector('#view-type').textContent = newType;
    win.querySelector('#view-credits').textContent = newCredits;
    win.querySelector('.mac-title').textContent = newTitle;
    win.setAttribute('data-title', newTitle);

    renderViewGallery();

    viewMode.style.display = 'block';
    editMode.style.display = 'none';
    editToggleBtn.style.display = 'flex';
    playClickSound();
  });

  deleteBtn?.addEventListener('click', () => {
    if (!confirm(`Delete "${PROJECTS_DATA[projectId]?.title || projectId}"? This cannot be undone.`)) return;
    delete PROJECTS_DATA[projectId];
    delete customProjects[projectId];
    localStorage.setItem('vasim_custom_projects', JSON.stringify(customProjects));
    const canvasNode = document.querySelector(`.project-node[data-project="${projectId}"]`);
    if (canvasNode) canvasNode.remove();
    closeWindow(win);
    playClickSound();
  });
}



/* ==========================================================================
   Dock Actions & Bio Modal
   ========================================================================== */

function initDockActions() {
  const avatarDockBtn = document.getElementById('dock-avatar');
  const notesDockBtn = document.getElementById('dock-notes');

  avatarDockBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    playClickSound();

    const existingWin = document.querySelector('.mac-window[data-title="About Me"]');
    if (existingWin) {
      windowZCounter += 1;
      existingWin.style.zIndex = windowZCounter;
      return;
    }

    const avatarSrc = customAvatar || ("assets/about_avatar.jpg?v=" + Date.now());

    const html = `
      <div class="mac-titlebar" style="background: transparent; border-bottom: none; padding: 18px 20px 0px;">
        <div class="mac-dots">
          <span class="mac-dot red"></span>
          <span class="mac-dot yellow"></span>
          <span class="mac-dot green"></span>
        </div>
      </div>

      <div class="about-card-body" style="padding: 12px 24px 28px;">
        <!-- Top Row: Avatar & Metadata -->
        <div style="display: flex; gap: 20px; align-items: center; margin-bottom: 20px;">
          <img src="${avatarSrc}" alt="${DEFAULT_ABOUT_ME.name} Portrait"
               style="width: 125px; height: 150px; border-radius: 16px; object-fit: cover; flex-shrink: 0; background: #222;">
          
          <div style="flex-grow: 1; display: flex; flex-direction: column;">
            <div style="padding: 10px 0; border-bottom: 1px solid #eef0f3; display: flex; align-items: center; gap: 14px;">
              <span style="font-size: 11px; font-weight: 700; color: #8e8e93; letter-spacing: 0.05em; width: 60px; text-transform: uppercase;">NAME</span>
              <span style="font-size: 14px; font-weight: 500; color: #555;">${DEFAULT_ABOUT_ME.name}</span>
            </div>
            
            <div style="padding: 10px 0; border-bottom: 1px solid #eef0f3; display: flex; align-items: center; gap: 14px;">
              <span style="font-size: 11px; font-weight: 700; color: #8e8e93; letter-spacing: 0.05em; width: 60px; text-transform: uppercase;">POSITION</span>
              <span style="font-size: 14px; font-weight: 500; color: #555;">${DEFAULT_ABOUT_ME.position}</span>
            </div>
            
            <div style="padding: 10px 0; display: flex; align-items: center; gap: 14px;">
              <span style="font-size: 11px; font-weight: 700; color: #8e8e93; letter-spacing: 0.05em; width: 60px; text-transform: uppercase;">MAIL</span>
              <a href="mailto:${DEFAULT_ABOUT_ME.email}" style="font-size: 14px; font-weight: 500; color: #007aff; text-decoration: none;">${DEFAULT_ABOUT_ME.email}</a>
            </div>
          </div>
        </div>

        <!-- Bottom Bio Box -->
        <div style="background: #f2f2f7; border-radius: 16px; padding: 18px 20px;">
          <p style="font-size: 13.5px; line-height: 1.55; color: #2c2c2e; margin-bottom: 12px; font-weight: 400;">
            ${DEFAULT_ABOUT_ME.bio1}
          </p>
          <p style="font-size: 13.5px; line-height: 1.55; color: #2c2c2e; margin: 0; font-weight: 400;">
            ${DEFAULT_ABOUT_ME.bio2}
          </p>
        </div>
      </div>
    `;

    const win = createWindow(html);
    win.setAttribute('data-title', 'About Me');
    win.style.maxWidth = '470px';
  });

  notesDockBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    playClickSound();

    const resumeHTML = customResume
      ? `
        <div class="resume-view-container">
          <div class="resume-icon-box">
            <svg viewBox="0 0 24 24" style="width: 32px; height: 32px; fill: currentColor;">
              <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
            </svg>
          </div>
          <h2 class="resume-title">${customResumeName || "Uploaded Resume"}</h2>
          <p class="resume-meta">Document format successfully uploaded</p>
          <a href="${customResume}" download="${customResumeName || 'resume.pdf'}" class="resume-download-btn">
            <svg viewBox="0 0 24 24" style="width: 16px; height: 16px; fill: currentColor;">
              <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/>
            </svg>
            Download Resume
          </a>
        </div>`
      : `
        <div class="resume-view-container">
          <div class="resume-icon-box">
            <svg viewBox="0 0 24 24" style="width: 32px; height: 32px; fill: currentColor;">
              <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
            </svg>
          </div>
          <h2 class="resume-title">Vasim Resume.pdf</h2>
          <p class="resume-meta">Curriculum Vitae Document</p>
          <a href="assets/Vasim_Resume.pdf" download="Vasim Resume.pdf" class="resume-download-btn">
            <svg viewBox="0 0 24 24" style="width: 16px; height: 16px; fill: currentColor;">
              <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/>
            </svg>
            Download Resume
          </a>
        </div>`;

    const NOTES_CONTENT = {
      experience: DEFAULT_NOTES_CONTENT.experience,
      about: DEFAULT_NOTES_CONTENT.about,
      resume: resumeHTML
    };

    const html = `
      <div class="mac-titlebar">
        <div class="mac-dots">
          <span class="mac-dot red"></span>
          <span class="mac-dot yellow"></span>
          <span class="mac-dot green"></span>
        </div>
        <span class="mac-title">Notes</span>
      </div>

      <div class="notes-window-layout">
        <aside class="notes-sidebar">
          <div class="notes-sidebar-item active" data-note="experience">
            <div class="sidebar-item-title">Experience</div>
            <div class="sidebar-item-meta">
              <span class="sidebar-item-date">22/01/2026</span>
              <span class="sidebar-item-preview">Creative...</span>
            </div>
          </div>
          <div class="notes-sidebar-item" data-note="about">
            <div class="sidebar-item-title">About</div>
            <div class="sidebar-item-meta">
              <span class="sidebar-item-date">22/01/2026</span>
              <span class="sidebar-item-preview">I'm Vasim...</span>
            </div>
          </div>
          <div class="notes-sidebar-item" data-note="resume">
            <div class="sidebar-item-title">Resume</div>
            <div class="sidebar-item-meta">
              <span class="sidebar-item-date">View PDF</span>
              <span class="sidebar-item-preview">Curriculum Vitae</span>
            </div>
          </div>
        </aside>

        <main class="notes-body" id="notes-body-content">
          ${NOTES_CONTENT['experience']}
        </main>
      </div>
    `;

    const win = createWindow(html);

    // Attach sidebar toggle listeners to this specific window
    const sidebarItems = win.querySelectorAll('.notes-sidebar-item');
    const bodyContent = win.querySelector('#notes-body-content');

    sidebarItems.forEach(item => {
      item.addEventListener('click', () => {
        sidebarItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        bodyContent.innerHTML = NOTES_CONTENT[item.getAttribute('data-note')];
        playClickSound();
      });
    });
  });
}

/* ==========================================================================
   Modal Close Handlers  (legacy stub — no-op, windows self-manage now)
   ========================================================================== */

function initModalCloseHandlers() {
  // Multi-window system: each window handles its own close via red dot & Escape
}

/* ==========================================================================
   Web Audio Synthesizer (Subtle UI Click Haptics)
   ========================================================================== */

function playClickSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(920, ctx.currentTime + 0.03);

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.035);
  } catch (err) {
    // Ignore audio autoplay restrictions
  }
}


/* ==========================================================================
   macOS Dynamic Dock Hover Tooltip Engine
   ========================================================================== */

function initDockTooltips() {
  const dockItems = document.querySelectorAll('.dock-item');
  let tooltipEl = null;
  let showTimeout = null;

  dockItems.forEach(item => {
    item.addEventListener('pointerenter', () => {
      const text = item.getAttribute('data-tooltip');
      if (!text) return;

      clearTimeout(showTimeout);
      if (tooltipEl) {
        tooltipEl.remove();
        tooltipEl = null;
      }

      showTimeout = setTimeout(() => {
        // Step 1: Insert tooltip invisibly so we can measure its real width
        tooltipEl = document.createElement('div');
        tooltipEl.className = 'mac-tooltip';
        tooltipEl.innerHTML = `${text}<div class="mac-tooltip-arrow"></div>`;
        tooltipEl.style.visibility = 'hidden';
        tooltipEl.style.opacity = '0';
        tooltipEl.style.transition = 'none';
        tooltipEl.style.transform = 'translateY(0px)';
        document.body.appendChild(tooltipEl);

        // Step 2: Measure real dimensions now that it's in the DOM
        const itemRect = item.getBoundingClientRect();
        const tipRect = tooltipEl.getBoundingClientRect();

        // Step 3: Compute exact pixel-perfect center — no translateX needed
        const left = itemRect.left + (itemRect.width / 2) - (tipRect.width / 2);
        const top = itemRect.top - tipRect.height - 10;

        tooltipEl.style.left = `${left}px`;
        tooltipEl.style.top = `${top + 8}px`; // start 8px below final position
        tooltipEl.style.visibility = 'visible';

        // Step 4: Trigger reflow then animate upward
        tooltipEl.offsetHeight;

        tooltipEl.style.transition = 'opacity 0.18s cubic-bezier(0.165, 0.84, 0.44, 1), top 0.18s cubic-bezier(0.165, 0.84, 0.44, 1)';
        tooltipEl.style.top = `${top}px`;
        tooltipEl.style.opacity = '1';

        // Store final top for use in hide animation
        tooltipEl._finalTop = top;
      }, 150);
    });

    item.addEventListener('pointerleave', () => {
      clearTimeout(showTimeout);
      if (tooltipEl) {
        const tempTooltip = tooltipEl;
        tooltipEl = null;

        setTimeout(() => tempTooltip.remove(), 180);
      }
    });
  });
}

function initSystemSettings() {
  const settingsDockBtn = document.getElementById('dock-settings');

  if (!IS_DEV_MODE) {
    if (settingsDockBtn) settingsDockBtn.style.display = 'none';
    return;
  }

  settingsDockBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    playClickSound();

    const existingWin = document.querySelector('.mac-window[data-title="System Settings"]');
    if (existingWin) {
      windowZCounter += 1;
      existingWin.style.zIndex = windowZCounter;
      return;
    }

    const html = `
      <div class="mac-titlebar">
        <div class="mac-dots">
          <span class="mac-dot red"></span>
          <span class="mac-dot yellow"></span>
          <span class="mac-dot green"></span>
        </div>
        <span class="mac-title">System Settings</span>
      </div>

      <div class="settings-window-layout">
        <aside class="settings-sidebar">
          <div class="settings-sidebar-item active" data-pane="edit-general">
            <svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:currentColor;">
              <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
            </svg>
            Background Image
          </div>
          <div class="settings-sidebar-item" data-pane="edit-aboutme">
            <svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:currentColor;">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
            About Me Card
          </div>
          <div class="settings-sidebar-item" data-pane="edit-projects">
            <svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:currentColor;">
              <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z"/>
            </svg>
            Project Cards
          </div>
          <div class="settings-sidebar-item" data-pane="edit-resume">
            <svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:currentColor;">
              <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
            </svg>
            Resume & Notes
          </div>
        </aside>

        <main class="settings-body">
          <!-- Pane 1: Background Image -->
          <div class="settings-pane active" id="pane-edit-general">
            <h2 class="settings-header">Wallpaper & Background Image</h2>
            
            <div class="settings-form-group">
              <label>Upload Custom Background Image</label>
              <div class="settings-file-container">
                <label class="settings-file-btn" for="bg-image-file">Choose Background Image...</label>
                <input type="file" id="bg-image-file" class="settings-file-input" accept="image/*">
                <span class="settings-file-name" id="bg-image-name">No file chosen</span>
              </div>
            </div>

            <div style="margin-top: 16px; font-size: 13px; color: #86868b;">
              Tip: Upload a high-resolution landscape photo or artwork to set as the main viewport background.
            </div>

            <div class="settings-action-row">
              <button class="settings-btn-primary" id="save-bg-btn">Apply & Save Background</button>
            </div>
          </div>

          <!-- Pane 2: About Me Card -->
          <div class="settings-pane" id="pane-edit-aboutme">
            <h2 class="settings-header">Edit About Me Card</h2>

            <div class="settings-form-group">
              <label>Upload Avatar Image</label>
              <div class="settings-file-container">
                <label class="settings-file-btn" for="avatar-image-file">Choose Avatar Image...</label>
                <input type="file" id="avatar-image-file" class="settings-file-input" accept="image/*">
                <span class="settings-file-name" id="avatar-image-name">No file chosen</span>
              </div>
            </div>

            <div class="settings-row">
              <div class="settings-form-group">
                <label for="aboutme-name">Full Name</label>
                <input type="text" id="aboutme-name" class="settings-input" value="${DEFAULT_ABOUT_ME.name}">
              </div>
              <div class="settings-form-group">
                <label for="aboutme-position">Position / Role</label>
                <input type="text" id="aboutme-position" class="settings-input" value="${DEFAULT_ABOUT_ME.position}">
              </div>
            </div>

            <div class="settings-form-group">
              <label for="aboutme-email">Email Address</label>
              <input type="email" id="aboutme-email" class="settings-input" value="${DEFAULT_ABOUT_ME.email}">
            </div>

            <div class="settings-form-group">
              <label for="aboutme-bio1">Bio Paragraph 1</label>
              <textarea id="aboutme-bio1" class="settings-textarea" style="min-height: 70px;">${DEFAULT_ABOUT_ME.bio1}</textarea>
            </div>

            <div class="settings-form-group">
              <label for="aboutme-bio2">Bio Paragraph 2</label>
              <textarea id="aboutme-bio2" class="settings-textarea" style="min-height: 85px;">${DEFAULT_ABOUT_ME.bio2}</textarea>
            </div>

            <div class="settings-action-row">
              <button class="settings-btn-primary" id="save-aboutme-btn">Save About Me Card</button>
            </div>
          </div>

          <!-- Pane 3: Edit Project Cards -->
          <div class="settings-pane" id="pane-edit-projects">
            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:4px;">
              <h2 class="settings-header" style="margin:0;">Edit Project Cards</h2>
              <button class="settings-add-btn" id="add-new-project-btn">
                <svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:currentColor;"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
                New Card
              </button>
            </div>
            
            <div class="settings-form-group">
              <label for="project-selector">Select Project</label>
              <select id="project-selector" class="settings-select">
                <option value="champ-silencieux">Champ Silencieux</option>
                <option value="les-silences-miroirs">Les Silences Miroirs</option>
                <option value="la-ou-dort-leau">Resume</option>
                <option value="lisiere">Internship</option>
                <option value="revolte-douce">Révolte douce</option>
                <option value="elan-brut">Élan Brut</option>
              </select>
            </div>

            <div class="settings-row">
              <div class="settings-form-group">
                <label for="project-title">Project Title</label>
                <input type="text" id="project-title" class="settings-input">
              </div>
              <div class="settings-form-group">
                <label for="project-tag">Category / Tag</label>
                <input type="text" id="project-tag" class="settings-input">
              </div>
            </div>

            <div class="settings-form-group">
              <label for="project-description">Description</label>
              <textarea id="project-description" class="settings-textarea"></textarea>
            </div>

            <div class="settings-form-group" style="margin-bottom: 16px;">
              <label>External Website Link</label>
              <input type="url" id="project-website-link" class="settings-input" placeholder="https://example.com">
            </div>

            <div class="settings-form-group" style="margin-bottom: 16px;">
              <label>Cover Photo (Thumbnail on canvas)</label>
              <div class="settings-file-container" style="margin-top:4px;">
                <label class="settings-file-btn" for="project-image-file">Choose Cover Photo...</label>
                <input type="file" id="project-image-file" class="settings-file-input" accept="image/*">
                <span class="settings-file-name" id="project-image-name">No file chosen</span>
              </div>
            </div>

            <div class="settings-form-group">
              <label>Gallery Images</label>
              <div id="settings-gallery-list" style="display:flex; flex-direction:column; gap:8px; margin-top:6px; margin-bottom:8px;"></div>
              <div class="settings-file-container">
                <label class="settings-file-btn" for="project-gallery-file">+ Add Gallery Images</label>
                <input type="file" id="project-gallery-file" class="settings-file-input" accept="image/*" multiple style="display:none;">
              </div>
            </div>

            <div class="settings-action-row" style="justify-content:space-between;">
              <button class="settings-btn-danger" id="delete-project-btn">
                <svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:currentColor;"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
                Delete Card
              </button>
              <button class="settings-btn-primary" id="save-project-btn">Save Project Card</button>
            </div>
          </div>

          <!-- Pane 4: Edit Resume -->
          <div class="settings-pane" id="pane-edit-resume">
            <h2 class="settings-header">Resume & Notes Settings</h2>

            <div class="settings-form-group">
              <label>Upload Resume PDF / Document</label>
              <div class="settings-file-container">
                <label class="settings-file-btn" for="resume-file-input">Choose PDF...</label>
                <input type="file" id="resume-file-input" class="settings-file-input" accept=".pdf,.doc,.docx,application/pdf">
                <span class="settings-file-name" id="resume-file-name">${customResumeName || "No file chosen"}</span>
              </div>
            </div>

            <div class="settings-form-group">
              <label for="resume-experience">Edit Experience Notes</label>
              <textarea id="resume-experience" class="settings-textarea" style="min-height: 110px;"></textarea>
            </div>

            <div class="settings-form-group">
              <label for="resume-about">Edit About Notes</label>
              <textarea id="resume-about" class="settings-textarea" style="min-height: 110px;"></textarea>
            </div>

            <div class="settings-action-row">
              <button class="settings-btn-primary" id="save-resume-btn">Save Resume & Notes</button>
            </div>
          </div>
        </main>
      </div>

      <!-- Toast Feedback Message -->
      <div class="settings-toast" id="settings-toast">Changes saved successfully!</div>
    `;

    const win = createWindow(html);
    win.setAttribute('data-title', 'System Settings');

    // Sidebar Pane Switching Logic
    const sidebarItems = win.querySelectorAll('.settings-sidebar-item');
    const panes = win.querySelectorAll('.settings-pane');

    sidebarItems.forEach(item => {
      item.addEventListener('click', () => {
        sidebarItems.forEach(i => i.classList.remove('active'));
        panes.forEach(p => p.classList.remove('active'));

        item.classList.add('active');
        const targetPane = win.querySelector(`#pane-${item.getAttribute('data-pane')}`);
        if (targetPane) targetPane.classList.add('active');
        playClickSound();
      });
    });

    const toast = win.querySelector('#settings-toast');

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 2500);
      playClickSound();
    }

    // --- Pane 1: Background Image Logic ---
    const bgFileInput = win.querySelector('#bg-image-file');
    const bgFileNameLabel = win.querySelector('#bg-image-name');
    const saveBgBtn = win.querySelector('#save-bg-btn');
    let tempBgBase64 = "";

    bgFileInput.addEventListener('change', () => {
      const file = bgFileInput.files[0];
      if (file) {
        bgFileNameLabel.textContent = file.name;
        const reader = new FileReader();
        reader.onload = (ev) => {
          tempBgBase64 = ev.target.result;
        };
        reader.readAsDataURL(file);
      }
    });

    saveBgBtn.addEventListener('click', () => {
      if (tempBgBase64) {
        customBackground = tempBgBase64;
        const viewport = document.querySelector('.viewport');
        if (viewport) viewport.style.backgroundImage = `url("${tempBgBase64}")`;
        localStorage.setItem('vasim_custom_bg', tempBgBase64);
        showToast("Background image updated!");
      } else {
        showToast("Please choose a background image first");
      }
    });

    // --- Pane 2: About Me Card Logic ---
    const avatarFileInput = win.querySelector('#avatar-image-file');
    const avatarFileNameLabel = win.querySelector('#avatar-image-name');
    const inputAboutName = win.querySelector('#aboutme-name');
    const inputAboutPosition = win.querySelector('#aboutme-position');
    const inputAboutEmail = win.querySelector('#aboutme-email');
    const inputAboutBio1 = win.querySelector('#aboutme-bio1');
    const inputAboutBio2 = win.querySelector('#aboutme-bio2');
    const saveAboutMeBtn = win.querySelector('#save-aboutme-btn');
    let tempAvatarBase64 = "";

    avatarFileInput.addEventListener('change', () => {
      const file = avatarFileInput.files[0];
      if (file) {
        avatarFileNameLabel.textContent = file.name;
        const reader = new FileReader();
        reader.onload = (ev) => {
          tempAvatarBase64 = ev.target.result;
        };
        reader.readAsDataURL(file);
      }
    });

    saveAboutMeBtn.addEventListener('click', () => {
      DEFAULT_ABOUT_ME = {
        name: inputAboutName.value,
        position: inputAboutPosition.value,
        email: inputAboutEmail.value,
        bio1: inputAboutBio1.value,
        bio2: inputAboutBio2.value
      };
      localStorage.setItem('vasim_custom_aboutme', JSON.stringify(DEFAULT_ABOUT_ME));

      if (tempAvatarBase64) {
        customAvatar = tempAvatarBase64;
        localStorage.setItem('vasim_custom_avatar', tempAvatarBase64);
      }

      showToast("About Me card updated!");
    });

    // --- Pane 3: Edit Projects Logic ---
    const projectSelector = win.querySelector('#project-selector');
    const inputTitle = win.querySelector('#project-title');
    const inputTag = win.querySelector('#project-tag');
    const inputDesc = win.querySelector('#project-description');
    const inputLink = win.querySelector('#project-website-link');
    const imageInput = win.querySelector('#project-image-file');
    const imageNameLabel = win.querySelector('#project-image-name');
    const galleryInput = win.querySelector('#project-gallery-file');
    const galleryListEl = win.querySelector('#settings-gallery-list');
    const saveProjectBtn = win.querySelector('#save-project-btn');

    let projectCoverBase64 = "";
    let projectGallery = [];

    function renderSettingsGallery() {
      if (!projectGallery.length) {
        galleryListEl.innerHTML = `<div style="font-size:12px; color:#777; font-style:italic;">No gallery images.</div>`;
        return;
      }
      galleryListEl.innerHTML = projectGallery.map((imgSrc, idx) => `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; background:#f4f4f5; border:1px solid #e4e4e7; padding:6px 10px; border-radius:6px;">
          <div style="display:flex; align-items:center; gap:10px; overflow:hidden;">
            <img src="${imgSrc}" style="width:36px; height:36px; object-fit:cover; border-radius:4px; flex-shrink:0;" />
            <span style="font-size:12px; color:#333; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">Gallery Photo ${idx + 1}</span>
          </div>
          <button type="button" class="remove-settings-img-btn" data-idx="${idx}" style="background:rgba(255,71,87,0.15); border:1px solid rgba(255,71,87,0.3); color:#ff4757; border-radius:4px; padding:4px 8px; font-size:11px; cursor:pointer; font-weight:600;">
            Remove
          </button>
        </div>
      `).join('');

      galleryListEl.querySelectorAll('.remove-settings-img-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const i = parseInt(e.currentTarget.getAttribute('data-idx'));
          projectGallery.splice(i, 1);
          renderSettingsGallery();
        });
      });
    }

    function loadSelectedProject() {
      const id = projectSelector.value;
      const data = PROJECTS_DATA[id];
      if (data) {
        inputTitle.value = data.title;
        inputTag.value = data.tag;
        inputDesc.value = data.description;
        if (inputLink) inputLink.value = data.websiteLink || '';
        imageNameLabel.textContent = "Current cover active";
        projectCoverBase64 = data.cover;
        projectGallery = Array.isArray(data.images) ? [...data.images] : [];
        renderSettingsGallery();

        // Keep dropdown option text in sync with project title
        const currentOpt = [...projectSelector.options].find(o => o.value === id);
        if (currentOpt && data.title) {
          currentOpt.textContent = data.title;
        }
      }
    }

    projectSelector.addEventListener('change', loadSelectedProject);

    // Populate dropdown with any user-created custom projects not in the default 6
    const defaultIds = new Set(['champ-silencieux', 'les-silences-miroirs', 'la-ou-dort-leau', 'lisiere', 'revolte-douce', 'elan-brut']);
    for (const key in customProjects) {
      if (!defaultIds.has(key)) {
        const alreadyInList = [...projectSelector.options].some(o => o.value === key);
        if (!alreadyInList) {
          const opt = document.createElement('option');
          opt.value = key;
          opt.textContent = customProjects[key].title || key;
          projectSelector.appendChild(opt);
        }
      }
    }

    loadSelectedProject();

    // --- + New Card Button ---
    const addNewProjectBtn = win.querySelector('#add-new-project-btn');
    addNewProjectBtn?.addEventListener('click', () => {
      playClickSound();

      const newId = `project-${Date.now()}`;
      const newTitle = 'New Project';

      PROJECTS_DATA[newId] = {
        title: newTitle,
        tag: 'Category',
        cover: 'assets/thumb_champ_silencieux.png',
        description: 'Add a description for this project.',
        images: [],
        websiteLink: ''
      };
      customProjects[newId] = { ...PROJECTS_DATA[newId] };
      localStorage.setItem('vasim_custom_projects', JSON.stringify(customProjects));

      const opt = document.createElement('option');
      opt.value = newId;
      opt.textContent = newTitle;
      projectSelector.appendChild(opt);
      projectSelector.value = newId;
      loadSelectedProject();

      const canvas = document.querySelector('.spatial-canvas');
      if (canvas) {
        const node = document.createElement('div');
        node.className = 'project-node';
        node.setAttribute('data-project', newId);
        const ox = (Math.random() - 0.5) * 200;
        const oy = (Math.random() - 0.5) * 120;
        node.style.setProperty('--drag-dx', `${ox}px`);
        node.style.setProperty('--drag-dy', `${oy}px`);
        node.innerHTML = `
          <div class="node-float-container">
            <div class="card-wrapper">
              <img src="${PROJECTS_DATA[newId].cover}" alt="${newTitle}" draggable="false">
            </div>
            <span class="node-title">${newTitle}</span>
          </div>`;
        canvas.appendChild(node);
        setupProjectNode(node);
      }

      showToast('New card created — fill in the details and save!');
    });

    imageInput.addEventListener('change', () => {
      const file = imageInput.files[0];
      if (file) {
        imageNameLabel.textContent = file.name;
        const reader = new FileReader();
        reader.onload = (ev) => {
          projectCoverBase64 = ev.target.result;
        };
        reader.readAsDataURL(file);
      }
    });

    galleryInput?.addEventListener('change', () => {
      const files = Array.from(galleryInput.files);
      if (!files.length) return;

      let loadedCount = 0;
      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = ev => {
          projectGallery.push(ev.target.result);
          loadedCount++;
          if (loadedCount === files.length) {
            renderSettingsGallery();
          }
        };
        reader.readAsDataURL(file);
      });
      galleryInput.value = '';
    });

    saveProjectBtn.addEventListener('click', () => {
      const id = projectSelector.value;
      if (!customProjects[id]) customProjects[id] = {};

      customProjects[id] = {
        ...PROJECTS_DATA[id],
        title: inputTitle.value,
        tag: inputTag.value,
        description: inputDesc.value,
        cover: projectCoverBase64,
        images: [...projectGallery],
        websiteLink: inputLink?.value || ''
      };

      PROJECTS_DATA[id] = { ...PROJECTS_DATA[id], ...customProjects[id] };

      const node = document.querySelector(`.project-node[data-project="${id}"]`);
      if (node) {
        const titleEl = node.querySelector('.node-title');
        if (titleEl) titleEl.textContent = inputTitle.value;
        const imgEl = node.querySelector('.card-wrapper img');
        if (imgEl) imgEl.src = projectCoverBase64;
      }

      localStorage.setItem('vasim_custom_projects', JSON.stringify(customProjects));
      showToast("Project card saved!");
    });

    // --- Delete Project Card ---
    const deleteProjectBtn = win.querySelector('#delete-project-btn');
    const defaultProjectIds = new Set(['champ-silencieux', 'les-silences-miroirs', 'la-ou-dort-leau', 'lisiere', 'revolte-douce', 'elan-brut']);

    deleteProjectBtn?.addEventListener('click', () => {
      const id = projectSelector.value;
      if (!id) return;

      if (defaultProjectIds.has(id)) {
        showToast('Default cards cannot be deleted.');
        return;
      }

      // Confirm before deleting
      if (!confirm(`Delete "${PROJECTS_DATA[id]?.title || id}"? This cannot be undone.`)) return;

      // Remove from memory
      delete PROJECTS_DATA[id];
      delete customProjects[id];
      localStorage.setItem('vasim_custom_projects', JSON.stringify(customProjects));

      // Remove canvas node
      const node = document.querySelector(`.project-node[data-project="${id}"]`);
      if (node) node.remove();

      // Remove from dropdown
      const opt = [...projectSelector.options].find(o => o.value === id);
      if (opt) opt.remove();

      // Select first available and reload
      projectSelector.selectedIndex = 0;
      loadSelectedProject();

      showToast('Project card deleted.');
      playClickSound();
    });


    const resumeInput = win.querySelector('#resume-file-input');
    const resumeNameLabel = win.querySelector('#resume-file-name');
    const inputExperience = win.querySelector('#resume-experience');
    const inputAbout = win.querySelector('#resume-about');
    const saveResumeBtn = win.querySelector('#save-resume-btn');

    function getCleanNotesText(htmlStr) {
      const div = document.createElement('div');
      div.innerHTML = htmlStr;
      return div.innerText || div.textContent || "";
    }

    function buildNotesHTML(title, bodyText) {
      const lines = bodyText.split('\n').map(l => l.trim()).filter(Boolean);
      let listContent = "";
      let hasStartedList = false;

      lines.forEach(line => {
        if (line.startsWith('-') || line.startsWith('•') || line.startsWith('*')) {
          if (!hasStartedList) {
            listContent += `<ul class="note-bullets">`;
            hasStartedList = true;
          }
          listContent += `<li>${line.substring(1).trim()}</li>`;
        } else {
          if (hasStartedList) {
            listContent += `</ul>`;
            hasStartedList = false;
          }
          if (line.toLowerCase().includes("present") || line.toLowerCase().includes("wieden") || line.toLowerCase().includes("akqa")) {
            listContent += `<p class="note-subtitle">${line}</p>`;
          } else {
            listContent += `<p class="note-paragraph" style="margin-top:12px;font-size:14px;color:#333;line-height:1.6;">${line}</p>`;
          }
        }
      });
      if (hasStartedList) listContent += `</ul>`;

      return `
        <div class="note-editor">
          <div class="note-date">January 26, 2026 at 11:48AM</div>
          <h1 class="note-title">${title}</h1>
          ${listContent}
        </div>`;
    }

    inputExperience.value = getCleanNotesText(DEFAULT_NOTES_CONTENT.experience).replace(/^Experience\n/i, "").trim();
    inputAbout.value = getCleanNotesText(DEFAULT_NOTES_CONTENT.about).replace(/^About\n/i, "").trim();

    resumeInput.addEventListener('change', () => {
      const file = resumeInput.files[0];
      if (file) {
        resumeNameLabel.textContent = file.name;
        customResumeName = file.name;
        const reader = new FileReader();
        reader.onload = (ev) => {
          customResume = ev.target.result;
        };
        reader.readAsDataURL(file);
      }
    });

    saveResumeBtn.addEventListener('click', () => {
      const expHTML = buildNotesHTML("Experience", inputExperience.value);
      const aboutHTML = buildNotesHTML("About", inputAbout.value);

      DEFAULT_NOTES_CONTENT.experience = expHTML;
      DEFAULT_NOTES_CONTENT.about = aboutHTML;

      customNotes = {
        experience: expHTML,
        about: aboutHTML
      };

      localStorage.setItem('vasim_custom_notes', JSON.stringify(customNotes));
      if (customResume) {
        localStorage.setItem('vasim_custom_resume', customResume);
        localStorage.setItem('vasim_custom_resume_name', customResumeName);
      }

      showToast("Resume & notes saved!");
    });
  });
}
