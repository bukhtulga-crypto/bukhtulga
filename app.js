/**
 * Kh.Bukhuu 2026 Portfolio - Core Application Logic
 * Dynamic localStorage Integration
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. LocalStorage Sync Initialization ---
    const getLocalData = (key, defaultVal) => {
        const data = localStorage.getItem(key);
        if (!data) {
            localStorage.setItem(key, JSON.stringify(defaultVal));
            return defaultVal;
        }
        return JSON.parse(data);
    };

    const works = getLocalData('kb_works', window.defaultWorks);
    const journals = getLocalData('kb_journals', window.defaultJournals);
    const nowList = getLocalData('kb_now', window.defaultNow);
    const gallery = getLocalData('kb_gallery', window.defaultGallery);
    const philosophy = getLocalData('kb_philosophy', window.defaultPhilosophy);
    const contactSettings = getLocalData('kb_contact', window.defaultContact);
    const aboutData = getLocalData('kb_about', window.defaultAbout);

    // --- 3. Dynamic Rendering ---

    // A. Selected Works Render
    const worksGrid = document.getElementById('works-grid');
    if (worksGrid) {
        worksGrid.innerHTML = '';
        works.forEach(work => {
            const card = document.createElement('div');
            card.className = 'work-card scroll-reveal';
            card.setAttribute('data-category', work.category);
            card.setAttribute('data-id', work.id);
            
            const categoryLabel = work.category === 'film' ? 'Film & Directing' : 
                                  work.category === 'creative' ? 'Creative Projects' : 
                                  work.category === 'documentary' ? 'Documentary Projects' : 
                                  work.category === 'tvshow' ? 'TV & Show' : 
                                  work.category === 'aiproject' ? 'AI Projects' : 'News & Journalism';

            card.innerHTML = `
                <div class="card-img-wrapper">
                    <img src="${work.image}" alt="${work.title}" class="card-img" loading="lazy">
                    <div class="card-overlay">
                        <span class="view-project-btn">Унших &rarr;</span>
                    </div>
                </div>
                <div class="card-info">
                    <span class="card-category">${categoryLabel}</span>
                    <h3 class="card-title">${work.title}</h3>
                    <p class="card-desc">${work.description.replace(/<[^>]*>/g, '').substring(0, 110)}...</p>
                </div>
            `;
            worksGrid.appendChild(card);
        });
    }

    // B. Journal List Render
    const journalGrid = document.querySelector('.journal-grid');
    if (journalGrid) {
        journalGrid.innerHTML = '';
        journals.forEach(post => {
            const article = document.createElement('article');
            article.className = 'journal-card scroll-reveal';
            article.setAttribute('data-journal-id', post.id);

            let cardImgHtml = '';
            if (post.image) {
                cardImgHtml = `
                    <div class="journal-card-img-wrapper" style="width: 100%; aspect-ratio: 16/10; overflow: hidden; border-radius: 4px; margin-bottom: 20px; border: 1px solid var(--border-color);">
                        <img src="${post.image}" style="width: 100%; height: 100%; object-fit: cover; transition: var(--transition-smooth);" class="journal-card-img">
                    </div>
                `;
            }

            article.innerHTML = `
                ${cardImgHtml}
                <div class="journal-card-header">
                    <span class="journal-date">${post.date}</span>
                    <span class="read-time">${post.time}</span>
                </div>
                <h3 class="journal-card-title">${post.title}</h3>
                <p class="journal-card-excerpt">${post.excerpt}</p>
                <span class="journal-read-more">Унших &rarr;</span>
            `;
            journalGrid.appendChild(article);
        });
    }

    // C. Now Status Render
    const nowListContainer = document.querySelector('.now-list');
    if (nowListContainer) {
        nowListContainer.innerHTML = '';
        nowList.forEach(item => {
            if (!item) return;
            const li = document.createElement('li');
            let innerHtml = '';
            
            // Format "Title — description" dynamically (using first occurrence of dash)
            if (item.includes('—')) {
                const idx = item.indexOf('—');
                const part1 = item.substring(0, idx).trim();
                const part2 = item.substring(idx + 1).trim();
                innerHtml = `<strong>${part1}</strong> &mdash; ${part2}`;
            } else if (item.includes('-')) {
                const idx = item.indexOf('-');
                const part1 = item.substring(0, idx).trim();
                const part2 = item.substring(idx + 1).trim();
                innerHtml = `<strong>${part1}</strong> &mdash; ${part2}`;
            } else {
                innerHtml = item;
            }
            li.innerHTML = innerHtml;
            nowListContainer.appendChild(li);
        });
    }

    // D. About Me Render
    const aboutPortrait = document.querySelector('.about-portrait');
    if (aboutPortrait) {
        aboutPortrait.src = aboutData.portrait;
    }
    const aboutText = document.querySelector('.about-text');
    if (aboutText) {
        aboutText.innerHTML = aboutData.bio;
    }
    const statItems = document.querySelectorAll('.stat-item');
    if (statItems.length >= 3) {
        statItems[0].querySelector('.stat-num').textContent = aboutData.stat1Num;
        statItems[0].querySelector('.stat-label').textContent = aboutData.stat1Label;
        
        statItems[1].querySelector('.stat-num').textContent = aboutData.stat2Num;
        statItems[1].querySelector('.stat-label').textContent = aboutData.stat2Label;
        
        statItems[2].querySelector('.stat-num').textContent = aboutData.stat3Num;
        statItems[2].querySelector('.stat-label').textContent = aboutData.stat3Label;
    }

    // E. Gallery Render
    const galleryGrid = document.querySelector('.gallery-grid');
    if (galleryGrid) {
        galleryGrid.innerHTML = '';
        gallery.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'gallery-item scroll-reveal';
            div.setAttribute('data-index', index);
            div.innerHTML = `
                <img src="${item.src}" alt="${item.caption || 'Gallery Image'}" loading="lazy">
                <div class="gallery-hover">
                    <span class="gallery-caption">${item.caption || 'Тайлбаргүй'}</span>
                </div>
            `;
            galleryGrid.appendChild(div);
        });
    }

    // F. Philosophy Render
    const philosophyList = document.querySelector('.philosophy-list');
    if (philosophyList) {
        philosophyList.innerHTML = '';
        philosophy.forEach(phil => {
            const row = document.createElement('div');
            row.className = 'philosophy-row scroll-reveal';
            row.innerHTML = `
                <span class="philosophy-num">${phil.num}</span>
                <div class="philosophy-content">
                    <h3>${phil.title}</h3>
                    <p>${phil.desc}</p>
                </div>
            `;
            philosophyList.appendChild(row);
        });
    }

    // G. Contact & Social Render
    const contactTitleDisplay = document.getElementById('contact-title-display');
    if (contactTitleDisplay) {
        contactTitleDisplay.textContent = contactSettings.title;
    }
    const contactDescDisplay = document.getElementById('contact-desc-display');
    if (contactDescDisplay) {
        contactDescDisplay.textContent = contactSettings.desc;
    }
    const contactEmailLink = document.getElementById('contact-email-link');
    if (contactEmailLink) {
        contactEmailLink.setAttribute('href', `mailto:${contactSettings.email}`);
    }
    const contactEmailDisplay = document.getElementById('contact-email-display');
    if (contactEmailDisplay) {
        contactEmailDisplay.textContent = contactSettings.email;
    }
    const footerDescDisplay = document.getElementById('footer-desc-display');
    if (footerDescDisplay) {
        footerDescDisplay.textContent = contactSettings.footerDesc;
    }
    const footerFbLink = document.getElementById('footer-fb-link');
    if (footerFbLink) {
        if (contactSettings.fb) {
            footerFbLink.setAttribute('href', contactSettings.fb);
            footerFbLink.style.display = '';
        } else {
            footerFbLink.style.display = 'none';
        }
    }
    const footerIgLink = document.getElementById('footer-ig-link');
    if (footerIgLink) {
        if (contactSettings.ig) {
            footerIgLink.setAttribute('href', contactSettings.ig);
            footerIgLink.style.display = '';
        } else {
            footerIgLink.style.display = 'none';
        }
    }
    const footerYtLink = document.getElementById('footer-yt-link');
    if (footerYtLink) {
        if (contactSettings.yt) {
            footerYtLink.setAttribute('href', contactSettings.yt);
            footerYtLink.style.display = '';
        } else {
            footerYtLink.style.display = 'none';
        }
    }

    // --- 4. Custom Cursor Glow Track ---
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        });
    }

    // --- 5. Mobile Nav Menu Toggle ---
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
            
            // Toggle hamburger animation
            const bars = navToggle.querySelectorAll('.bar');
            if (navToggle.classList.contains('open')) {
                bars[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
                bars[1].style.transform = 'rotate(-45deg) translate(5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.transform = 'none';
            }
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navMenu.classList.remove('open');
                const bars = navToggle.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.transform = 'none';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target) && navMenu.classList.contains('open')) {
                navToggle.classList.remove('open');
                navMenu.classList.remove('open');
                const bars = navToggle.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.transform = 'none';
            }
        });
    }

    // --- 6. Scroll-Spy and Sticky Header ---
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        const scrollPosition = window.scrollY + 100;

        // Sticky Header class
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(7, 7, 9, 0.9)';
            header.style.height = '70px';
        } else {
            header.style.backgroundColor = 'rgba(7, 7, 9, 0.7)';
            header.style.height = '80px';
        }

        // Scroll Spy active nav links
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };
    window.addEventListener('scroll', handleScroll);

    // --- 7. Scroll Reveal Intersection Observer ---
    const revealElements = document.querySelectorAll('.scroll-reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('active'));
    }

    // --- 8. Selected Works Portfolio Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const workCards = document.querySelectorAll('.work-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            workCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // --- 9. Works Details Modal ---
    const worksModal = document.getElementById('works-modal');
    const worksModalContent = document.getElementById('works-modal-content');
    const worksModalClose = document.getElementById('works-modal-close');
    const worksModalOverlay = document.getElementById('works-modal-overlay');

    const getYouTubeId = (url) => {
        if (!url) return null;
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    const openWorksModal = (projectId) => {
        const data = works.find(w => w.id === projectId);
        if (!data) return;

        const categoryLabel = data.category === 'film' ? 'Film & Directing' : 
                              data.category === 'creative' ? 'Creative Projects' : 
                              data.category === 'documentary' ? 'Documentary Projects' : 
                              data.category === 'tvshow' ? 'TV & Show' : 
                              data.category === 'aiproject' ? 'AI Projects' : 'News & Journalism';

        const ytId = getYouTubeId(data.videoUrl);
        let mediaHtml = '';
        if (ytId) {
            mediaHtml = `
                <div class="modal-video-wrapper" style="position:relative; padding-bottom:56.25%; height:0; overflow:hidden; margin-bottom: 30px; border-radius: 8px; border: 1px solid var(--border-color); box-shadow: 0 10px 25px rgba(0,0,0,0.3);">
                    <iframe src="https://www.youtube.com/embed/${ytId}" style="position:absolute; top:0; left:0; width:100%; height:100%;" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
            `;
        } else {
            mediaHtml = `<img src="${data.image}" alt="${data.title}" class="modal-project-img">`;
        }

        worksModalContent.innerHTML = `
            ${mediaHtml}
            <div class="modal-project-meta">
                <div class="meta-item">
                    <span class="meta-label">Category</span>
                    <span class="meta-value">${categoryLabel}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Role</span>
                    <span class="meta-value">${data.role}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Year / Client</span>
                    <span class="meta-value">${data.year} / ${data.client || data.year.split('/')[1]?.trim() || ''}</span>
                </div>
            </div>
            <div class="modal-project-content">
                <h3>${data.title}</h3>
                ${data.description}
            </div>
        `;

        worksModal.classList.add('open');
        worksModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; 
    };

    const closeWorksModal = () => {
        worksModal.classList.remove('open');
        worksModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    // Bind click dynamically on cards
    if (worksGrid) {
        worksGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.work-card');
            if (card) {
                const projectId = card.getAttribute('data-id');
                openWorksModal(projectId);
            }
        });
    }

    if (worksModalClose) worksModalClose.addEventListener('click', closeWorksModal);
    if (worksModalOverlay) worksModalOverlay.addEventListener('click', closeWorksModal);

    // --- 10. Journal Reader Modal ---
    const journalModal = document.getElementById('journal-modal');
    const journalModalContent = document.getElementById('journal-modal-content');
    const journalModalClose = document.getElementById('journal-modal-close');
    const journalModalOverlay = document.getElementById('journal-modal-overlay');
    const readMoreJournalBtn = document.getElementById('read-more-journal-btn');

    const openJournalModal = (journalId) => {
        const data = journals.find(j => j.id === journalId);
        if (!data) return;

        let mediaHtml = '';
        if (data.image) {
            mediaHtml = `<img src="${data.image}" alt="${data.title}" class="reader-cover-img" style="width: 100%; aspect-ratio: 16/9; object-fit: cover; border-radius: 8px; margin-bottom: 30px; border: 1px solid var(--border-color); box-shadow: 0 10px 30px rgba(0,0,0,0.3);">`;
        }

        journalModalContent.innerHTML = `
            ${mediaHtml}
            <span class="reader-date">${data.date} &middot; Journal Entry</span>
            <h2 class="reader-title">${data.title}</h2>
            <div class="reader-content">
                ${data.content}
            </div>
        `;

        journalModal.classList.add('open');
        journalModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeJournalModal = () => {
        journalModal.classList.remove('open');
        journalModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    if (journalGrid) {
        journalGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.journal-card');
            if (card) {
                const journalId = card.getAttribute('data-journal-id');
                openJournalModal(journalId);
            }
        });
    }

    if (journalModalClose) journalModalClose.addEventListener('click', closeJournalModal);
    if (journalModalOverlay) journalModalOverlay.addEventListener('click', closeJournalModal);

    if (readMoreJournalBtn) {
        readMoreJournalBtn.addEventListener('click', () => {
            window.location.hash = '#contact';
        });
    }

    // --- 11. Lightbox Gallery Controller ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxOverlay = document.getElementById('lightbox-overlay');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    let currentGalleryIndex = 0;
    const galleryData = gallery; // Use the dynamic gallery array directly

    const openLightbox = (index) => {
        currentGalleryIndex = parseInt(index);
        const data = galleryData[currentGalleryIndex];
        if (!data) return;

        lightboxImg.setAttribute('src', data.src);
        lightboxImg.setAttribute('alt', data.caption || 'Gallery Image');
        lightboxCaption.textContent = data.caption || 'Тайлбаргүй';

        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    const navigateLightbox = (direction) => {
        currentGalleryIndex += direction;
        
        if (currentGalleryIndex >= galleryData.length) {
            currentGalleryIndex = 0;
        } else if (currentGalleryIndex < 0) {
            currentGalleryIndex = galleryData.length - 1;
        }

        const data = galleryData[currentGalleryIndex];
        if (!data) return;

        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            lightboxImg.setAttribute('src', data.src);
            lightboxImg.setAttribute('alt', data.caption || 'Gallery Image');
            lightboxCaption.textContent = data.caption || 'Тайлбаргүй';
            lightboxImg.style.opacity = '1';
        }, 150);
    };

    // Use event delegation on gallery grid for dynamic items
    const galleryGridEl = document.querySelector('.gallery-grid');
    if (galleryGridEl) {
        galleryGridEl.addEventListener('click', (e) => {
            const item = e.target.closest('.gallery-item');
            if (item) {
                const index = item.getAttribute('data-index');
                openLightbox(index);
            }
        });
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => navigateLightbox(1));

    // --- 12. Contact Form Submission (To Admin Panel) ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const message = document.getElementById('form-message').value.trim();

            if (!name || !email || !message) return;

            // Save to messages array in localStorage
            const messages = JSON.parse(localStorage.getItem('kb_messages') || '[]');
            messages.push({
                name,
                email,
                message,
                timestamp: new Date().toISOString()
            });
            localStorage.setItem('kb_messages', JSON.stringify(messages));

            alert('Зурвас амжилттай илгээгдлээ. Баярлалаа!');
            contactForm.reset();
        });
    }

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('open')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') navigateLightbox(1);
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
        }
        if (worksModal.classList.contains('open') && e.key === 'Escape') {
            closeWorksModal();
        }
        if (journalModal.classList.contains('open') && e.key === 'Escape') {
            closeJournalModal();
        }
    });
});
