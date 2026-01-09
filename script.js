// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Loading screen functionality
    const loadingScreen = document.getElementById('loading-screen');
    
    // Hide loading screen after 3 seconds
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.classList.add('fade-out');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 500);
        }
    }, 3000);
    
    // Prevent scrolling during loading
    document.body.style.overflow = 'hidden';
    
    // Navigation functionality
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Smooth scrolling for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 120;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active navigation link
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop - 150 && scrollPos < sectionTop + sectionHeight - 150) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Animate skill progress bars when they come into view
    const skillCards = document.querySelectorAll('.skill-card');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.progress-bar');
                if (progressBar) {
                    const width = progressBar.getAttribute('data-width');
                    setTimeout(() => {
                        progressBar.style.width = width + '%';
                    }, 200);
                }
                skillObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    skillCards.forEach(card => {
        skillObserver.observe(card);
    });
    
    // Animate elements on scroll
    const animateElements = document.querySelectorAll('.skill-card, .project-card, .stat-item');
    
    const elementObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
        elementObserver.observe(element);
    });
});

// Add role text animation
function animateRoleText() {
    const roleElement = document.querySelector('.animated-role');
    if (!roleElement) return;
    
    const roles = ['UI/UX Designer', 'Mobile Developer'];
    let currentIndex = 0;
    
    function typeText(text, callback) {
        roleElement.textContent = '';
        let i = 0;
        const typing = setInterval(() => {
            roleElement.textContent += text[i];
            i++;
            if (i >= text.length) {
                clearInterval(typing);
                setTimeout(callback, 2000);
            }
        }, 100);
    }
    
    function deleteText(callback) {
        const text = roleElement.textContent;
        let i = text.length;
        const deleting = setInterval(() => {
            roleElement.textContent = text.substring(0, i);
            i--;
            if (i < 0) {
                clearInterval(deleting);
                setTimeout(callback, 500);
            }
        }, 50);
    }
    
    function cycle() {
        typeText(roles[currentIndex], () => {
            deleteText(() => {
                currentIndex = (currentIndex + 1) % roles.length;
                cycle();
            });
        });
    }
    
    cycle();
}

// Initialize role animation when page loads
window.addEventListener('load', () => {
    setTimeout(animateRoleText, 1000);
});

// Interactive Skills Section
document.addEventListener('DOMContentLoaded', function() {
    const skillCards = document.querySelectorAll('.skill-card');
    const techStacks = document.querySelectorAll('.tech-stack');
    
    // Show frontend stack by default
    document.getElementById('frontend-stack').classList.add('active');
    document.querySelector('[data-skill="frontend"]').classList.add('active');
    
    skillCards.forEach(card => {
        card.addEventListener('click', function() {
            const skillType = this.getAttribute('data-skill');
            
            // Remove active class from all cards and stacks
            skillCards.forEach(c => c.classList.remove('active'));
            techStacks.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked card and corresponding stack
            this.classList.add('active');
            document.getElementById(skillType + '-stack').classList.add('active');
        });
    });
});

// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    if (themeToggle) {
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            body.classList.add('light-mode');
            themeToggle.checked = true;
        }
        
        themeToggle.addEventListener('change', () => {
            if (themeToggle.checked) {
                body.classList.add('light-mode');
                localStorage.setItem('theme', 'light');
            } else {
                body.classList.remove('light-mode');
                localStorage.setItem('theme', 'dark');
            }
        });
    }
});

// Image Modal Functionality
function openImageModal(img) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const caption = document.getElementById('modalCaption');
    
    modal.style.display = 'block';
    modalImg.src = img.src;
    caption.textContent = img.alt;
    
    // Prevent body scrolling when modal is open
    document.body.style.overflow = 'hidden';
}

function closeImageModal() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'none';
    
    // Restore body scrolling
    document.body.style.overflow = 'auto';
}

// Close modal when pressing Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeImageModal();
    }
});