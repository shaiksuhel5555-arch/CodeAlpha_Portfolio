/**
 * S.A.SUHEL Portfolio JS Interactivity Module
 * Clean, structured, modern, and beginner-friendly scripts.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Reveal on Scroll
    initScrollReveal();

    // 2. Typing Animation in Hero
    initTypewriter();

    // 3. Navbar Scrolling Effect & Mobile Menu Toggle
    initNavbar();

    // 4. Skills Card Interactive Spotlights
    initSkillsHoverEffect();

    // 5. Projects Interactive Filtering Grid
    initProjectsFilter();

    // 6. Contact Form Validation & Submission
    initContactForm();

    // 7. Resume Auto-Generation & Download
    initResumeDownload();
});

/**
 * 1. Intersection Observer for Scroll Animations
 * Dynamically reveals elements as they enter the viewport
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('section, .stat-card, .project-card, .info-card, .edu-card, .cert-card');
    
    // Add default reveal-el class to elements
    revealElements.forEach(el => {
        el.classList.add('reveal-el');
    });

    const observerOptions = {
        root: null, // Viewport
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Offset triggers slightly for premium feel
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // If it's a skill card, trigger progress bar animations
                if (entry.target.classList.contains('skills-section')) {
                    const skillCards = entry.target.querySelectorAll('.skill-card');
                    skillCards.forEach(card => card.classList.add('animated'));
                }
                
                // Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });
}

/**
 * 2. Typewriter Effect
 * Types out role titles in the hero section sequentially
 */
function initTypewriter() {
    const textElement = document.getElementById('typewriter');
    if (!textElement) return;

    const phrases = ["Frontend Developer", "AI & ML Student", "Cybersecurity Enthusiast", "Problem Solver"];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            // Remove character
            textElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster deleting speed
        } else {
            // Add character
            textElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150; // Normal typing speed
        }

        // Handle Phrase Completion States
        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 2000; // Pause at end of phrase
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Small break before typing next phrase
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing loop
    setTimeout(type, 1000);
}

/**
 * 3. Sticky Navbar & Mobile Hamburger Interaction
 * Handles top nav color transitions, anchor highlights, and sidebar toggling
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('back-to-top-btn');

    // Scroll handlers
    window.addEventListener('scroll', () => {
        // Sticky Header toggle
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top button visibility toggle
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }

        // Active link highlighting on scroll
        highlightActiveSection();
    });

    // Mobile Hamburger Menu toggle
    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            hamburgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu on nav-link clicks
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu on document outside click
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target)) {
                hamburgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Smooth Back to Top click
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Active Section highlighting calculator logic
    function highlightActiveSection() {
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.scrollY + 200; // Offset for header overlap

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

/**
 * 4. Interactive Radial Spotlight Backgrounds for Tech Skills
 * Dynamically computes mouse vectors to update custom CSS coordinates inside cards
 */
function initSkillsHoverEffect() {
    const cards = document.querySelectorAll('.skill-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate inside the element
            const y = e.clientY - rect.top;  // y coordinate inside the element

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

/**
 * 5. Projects Interactive Filtering Grid
 * Gracefully switches active tags and performs smooth scaling updates on matching cards
 */
function initProjectsFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state in UI
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Add soft scale out before filter transitions
                card.style.transform = 'scale(0.92)';
                card.style.opacity = '0';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.transform = 'scale(1)';
                            card.style.opacity = '1';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });
}

/**
 * 6. Contact Form Validation & Futuristic Feedback Triggers
 * Provides real-time field validation, focused states, and dynamic status banners
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const inputs = document.querySelectorAll('.form-input');
    const successBanner = document.getElementById('success-banner');

    if (!form) return;

    // Monitor input changes to remove validation warning highlights
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.classList.contains('invalid')) {
                validateField(input);
            }
        });

        // Add blur listener to validate fields immediately as user moves away
        input.addEventListener('blur', () => {
            validateField(input);
        });
    });

    // Validate a specific field based on requirements
    function validateField(input) {
        let isValid = true;
        
        if (input.required && !input.value.trim()) {
            isValid = false;
        } else if (input.type === 'email') {
            // Basic regex checks for correct email formulation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value.trim())) {
                isValid = false;
            }
        }

        if (isValid) {
            input.classList.remove('invalid');
        } else {
            input.classList.add('invalid');
        }

        return isValid;
    }

    // Submit handler
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;

        inputs.forEach(input => {
            const isFieldValid = validateField(input);
            if (!isFieldValid) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Form is valid: Play dynamic animations and show visual success states
            const submitBtn = form.querySelector('.submit-btn');
            const originalBtnContent = submitBtn.innerHTML;
            
            // Loading State UI transition
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Transmitting...</span> <i class="fas fa-spinner fa-spin"></i>`;
            submitBtn.style.opacity = '0.85';

            setTimeout(() => {
                // Done State transition
                submitBtn.innerHTML = `<span>Sent Successfully!</span> <i class="fas fa-check"></i>`;
                submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                
                // Show floating banner block
                if (successBanner) {
                    successBanner.style.display = 'flex';
                    // Scroll banner into view smoothly
                    successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }

                // Reset form elements
                form.reset();

                // Revert buttons back to primary state after 5 seconds
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnContent;
                    submitBtn.style.background = '';
                    submitBtn.style.opacity = '';
                    if (successBanner) {
                        successBanner.style.display = 'none';
                    }
                }, 5000);

            }, 1800); // Realistic networking simulation delay
        }
    });
}

/**
 * 7. Dynamic Resume Auto-Generation & Direct Browser Download
 * Generates an elegant Markdown Resume Blob file directly from Suhel's profile details
 */
function initResumeDownload() {
    const downloadBtns = document.querySelectorAll('#download-resume-btn, .resume-btn, .resume-btn-mobile');

    downloadBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Show dynamic micro-feedback on clicking
            const originalText = btn.innerHTML;
            btn.innerHTML = `<span>Downloading...</span> <i class="fas fa-spinner fa-spin"></i>`;
            
            setTimeout(() => {
                // Resume details formatted in clean, elegant Markdown
                const resumeContent = `# S.A.SUHEL - Curriculum Vitae
## Frontend Developer | AI & ML Specialist
**Email**: shaiksuhel5555@gmail.com
**Phone**: +91 6300572599
**Location**: Kuppam, Andhra Pradesh, India
**GitHub**: https://github.com/shaiksuhel5555-arch
**LinkedIn**: https://linkedin.com

---

### PROFESSIONAL SUMMARY
Motivated Computer Science (AI & ML) student with strong interest in Artificial Intelligence, Computer Vision, Cybersecurity, and modern web development. Passionate about engineering responsive, high-performance web applications and IoT modules while continuously learning new technologies. Internship-ready and driven.

### EDUCATION
**Kalasalingam Academy of Research and Education**
*B.Tech in Computer Science and Engineering (AI & ML)* | 2023 - 2027
- **CGPA**: 6.61 / 10

### TECHNICAL SKILLS
- **Languages**: HTML5, CSS3, JavaScript (ES6+), Python, C
- **Frontend Methodologies**: Responsive Web Design, Flexbox/CSS Grid, Glassmorphic UI/UX
- **Backend & Libraries**: Node.js, Firebase
- **Developer Tools**: Git, GitHub, VS Code

---

### ACADEMIC PROJECTS

#### 1. AgriTrade – Agricultural Trading Mobile App
- Designed and built a Flutter-based mobile trading marketplace application connecting regional farmers with local retailers.
- Configured Twilio API to handle secure Twilio OTP SMS user authentication, backed by Firebase database integrations.

#### 2. IoT-Based Heartbeat Monitoring System
- Engineered a real-time cardiovascular telemetry system utilizing ESP8266/ESP32 microcontrollers and pulse sensors.
- Programmed systems to capture and transmit heart-rate BPM signals continuously for elderly healthcare telemetry.

#### 3. IoT-Based Smart Parking System
- Designed a smart parking garage monitoring solution powered by ESP32, RFID tag readers, and ultrasonic distance sensors.
- Constructed systems to check vacant slot occupancy in real time and transmit metrics to a visual terminal.

#### 4. CodeAlpha Calculator
- Built a modern, fully responsive calculator using HTML5, CSS3, and native JavaScript.
- Added advanced glassmorphic styling, standard hover feedback, and native keyboard interaction keys.

---

### CERTIFICATIONS & ACCOMPLISHMENTS
- **NPTEL Courses**: Earned multiple certifications in core computer science courses.
- **Hackathons**: Participated in competitive programming and hardware modeling events, building operational prototypes.

---
*Generated dynamically from S.A.SUHEL's Developer Portfolio - 2026*
`;

                // Build a file download Blob
                const blob = new Blob([resumeContent], { type: 'text/markdown;charset=utf-8;' });
                const url = URL.createObjectURL(blob);
                const tempLink = document.createElement('a');
                tempLink.href = url;
                tempLink.setAttribute('download', 'S.A.SUHEL_Resume.md');
                document.body.appendChild(tempLink);
                tempLink.click();
                
                // Cleanup temporary link
                document.body.removeChild(tempLink);
                URL.revokeObjectURL(url);
                
                // Reset button text
                btn.innerHTML = `<span>Downloaded!</span> <i class="fas fa-check"></i>`;
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                }, 3000);
            }, 1000);
        });
    });
}
