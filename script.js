// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initScrollAnimations();
    initMobileMenu();
    initSmoothScrolling();
    initContactForm();
    initScrollToTop();
    initMarketData();
    initInteractiveMap();
    initVideoPlayer();
});

// Video Player Function
function initVideoPlayer() {
    const video = document.getElementById('heroVideo');

    if (video) {
        console.log('🎬 Video element found:', video);

        // Forzar reproducción del video
        const playPromise = video.play();

        if (playPromise !== undefined) {
            playPromise.then(() => {
                console.log('✅ Video is playing successfully');
            }).catch(error => {
                console.log('❌ Video autoplay blocked:', error);
                // Si el autoplay falla, intentar reproducir al hacer click
                video.addEventListener('click', function() {
                    this.play();
                    console.log('▶️ Video started by user click');
                });
            });
        }

        // Asegurar que el video esté en mute (requerido para autoplay)
        video.muted = true;
        console.log('🔇 Video muted:', video.muted);

        // Agregar controles si es necesario
        video.controls = false;

        // Verificar si el video se está cargando
        video.addEventListener('loadstart', function() {
            console.log('📥 Video started loading');
        });

        video.addEventListener('canplay', function() {
            console.log('🎯 Video can play - ready to display');
        });

        video.addEventListener('playing', function() {
            console.log('🎬 Video is now playing');
        });

        video.addEventListener('error', function(e) {
            console.log('❌ Video error:', e);
            console.log('Video source:', this.currentSrc);
        });

        // Mostrar información del video
        console.log('Video info:', {
            src: video.currentSrc,
            width: video.videoWidth,
            height: video.videoHeight,
            duration: video.duration,
            readyState: video.readyState
        });
    } else {
        console.log('❌ Video element not found');
    }
}

// Market Data API Integration
async function initMarketData() {
    const API_KEY = 'YOUR_ALPHA_VANTAGE_API_KEY'; // Replace with actual API key
    const indices = {
        'sp500': 'SPY',      // S&P 500 ETF
        'dow': 'DIA',        // Dow Jones ETF  
        'nasdaq': 'QQQ'      // NASDAQ ETF
    };

    async function fetchMarketData() {
        try {
            const updateTime = new Date().toLocaleTimeString();
            document.getElementById('last-updated').textContent = `Actualizado: ${updateTime}`;

            for (const [key, symbol] of Object.entries(indices)) {
                const response = await fetch(`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`);
                const data = await response.json();
                
                if (data['Global Quote']) {
                    const quote = data['Global Quote'];
                    const price = parseFloat(quote['05. price']).toFixed(2);
                    const change = parseFloat(quote['09. change']).toFixed(2);
                    const changePercent = parseFloat(quote['10. change percent'].replace('%', '')).toFixed(2);

                    updateIndexCard(key, price, change, changePercent);
                }
            }
        } catch (error) {
            console.error('Error fetching market data:', error);
            // Fallback to demo data
            loadDemoData();
        }
    }

    function updateIndexCard(indexKey, price, change, changePercent) {
        const valueElement = document.getElementById(`${indexKey}-value`);
        const changeElement = document.getElementById(`${indexKey}-change`);
        
        if (valueElement && changeElement) {
            valueElement.textContent = `$${price}`;
            changeElement.textContent = `${change} (${changePercent}%)`;
            
            // Color coding
            if (parseFloat(change) > 0) {
                changeElement.classList.add('positive');
                changeElement.classList.remove('negative');
            } else {
                changeElement.classList.add('negative');
                changeElement.classList.remove('positive');
            }
        }
    }

    function loadDemoData() {
        // Demo data for presentation
        const demoData = {
            sp500: { price: '4,193.80', change: '+12.34', changePercent: '+0.30' },
            dow: { price: '33,745.69', change: '-45.12', changePercent: '-0.13' },
            nasdaq: { price: '12,657.90', change: '+87.23', changePercent: '+0.69' }
        };

        Object.entries(demoData).forEach(([key, data]) => {
            updateIndexCard(key, data.price, data.change, data.changePercent);
        });
    }

    // Fetch data immediately and then every 5 minutes
    fetchMarketData();
    setInterval(fetchMarketData, 300000);
}

// Interactive Map
function initInteractiveMap() {
    const mapContainer = document.getElementById('map');
    
    if (mapContainer) {
        // Add click interaction to Google Maps
        mapContainer.addEventListener('click', function(e) {
            // Add subtle interaction effect
            this.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    }
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-on-scroll');
                
                // Special handling for market cards
                if (entry.target.classList.contains('index-card')) {
                    entry.target.style.animationDelay = `${Math.random() * 0.5}s`;
                }
            }
        });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Hide/show header on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            document.body.classList.toggle('menu-open');
        });

        // Close menu when clicking on nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }
}

// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Show loading state
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Enviando...';
            submitButton.disabled = true;

            try {
                // Simulate form submission (replace with actual endpoint)
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                // Show success message
                showNotification('¡Mensaje enviado exitosamente! Te contactaremos pronto.', 'success');
                contactForm.reset();
                
            } catch (error) {
                // Show error message
                showNotification('Error al enviar el mensaje. Por favor, intenta nuevamente.', 'error');
                console.error('Error submitting form:', error);
                
            } finally {
                // Reset button
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        });
    }
}

// Scroll to Section Function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = section.offsetTop - headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Scroll to Top Button
function initScrollToTop() {
    // Create scroll to top button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.setAttribute('aria-label', 'Volver arriba');
    document.body.appendChild(scrollToTopBtn);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Parallax Effect for Hero Background
function initParallaxEffect() {
    const heroSection = document.querySelector('.hero');
    const heroBg = document.querySelector('.hero-bg-animation');

    if (heroSection && heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            heroBg.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Counter Animation for Stats
function initCounterAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounter = (element) => {
        const target = parseInt(element.textContent.replace(/\D/g, ''));
        const suffix = element.textContent.replace(/\d/g, '');
        let current = 0;
        const increment = target / 60; // Animation duration in frames
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (element.textContent.includes('%')) {
                element.textContent = Math.floor(current) + '%';
            } else if (element.textContent.includes('+')) {
                element.textContent = Math.floor(current) + '+';
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16); // ~60fps
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));
}

// Initialize additional animations when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initParallaxEffect();
    initCounterAnimation();
});

// Service Cards Hover Effect
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Typing Effect for Hero Title (Optional Enhancement)
function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && !heroTitle.classList.contains('typing-complete')) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.classList.add('typing-complete');
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Start typing after a delay
        setTimeout(typeWriter, 1000);
    }
}

// Initialize typing effect
document.addEventListener('DOMContentLoaded', initTypingEffect);
