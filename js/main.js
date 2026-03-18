/**
 * Valmiki Sena Punjab - Core JavaScript
 * Handles Navigation, Language Switching (English/Punjabi), and Dynamic Content Fetching
 */

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initLanguageSwitcher();
    fetchRecentEvents();
});

/* =========================================
   1. MOBILE NAVIGATION TOGGLE
   ========================================= */
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle FontAwesome icon between bars and times (X)
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
}

/* =========================================
   2. LANGUAGE SWITCHER (JSON-BASED)
   ========================================= */
// We embed the JSON data here to prevent local CORS errors, 
// but this acts exactly like fetching from a translations.json file.
const translations = {
    "en": {
        "announcement": "Welcome to the official website of Bhagwan Valmiki Sena Punjab. Join us!",
        "nav_home": "Home",
        "nav_about": "About Us",
        "nav_events": "Events",
        "nav_gallery": "Gallery",
        "nav_members": "Members",
        "nav_contact": "Contact",
        "nav_donate": "Donate",
        "hero_title": "Unity, Service, and Strength",
        "hero_tagline": "Empowering the people through education, and social welfare across the world.",
        "btn_learn_more": "Learn More",
        "btn_join_us": "Join The Sena",
        "mission_title": "Our Mission",
        "mission_desc": "To build a strong, educated, and self-reliant society inspired by the teachings of Bhagwan Valmiki Ji.",
        "card_edu_title": "Education",
        "card_edu_desc": "Promoting literacy and providing resources for the youth.",
        "card_welfare_title": "Social Welfare",
        "card_welfare_desc": "Supporting families in need and organizing health camps.",
        "card_culture_title": "Cultural Heritage",
        "card_culture_desc": "Preserving and celebrating our rich history and traditions.",
        "events_preview_title": "Upcoming Events",
        "view_all": "View All",
        "footer_desc": "For the People, By the People, Dedicated to the Progress, Unity, and Welfare of the Community.",
        "footer_links_title": "Quick Links",
        "footer_contact_title": "Contact Us"
    },
    "pa": {
        "announcement": "ਵਾਲਮੀਕਿ ਸੈਨਾ ਪੰਜਾਬ ਦੀ ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟ 'ਤੇ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ। ਸਮਾਜਿਕ ਭਲਾਈ ਲਈ ਸਾਡੇ ਮਿਸ਼ਨ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ!",
        "nav_home": "ਮੁੱਖ ਪੰਨਾ",
        "nav_about": "ਸਾਡੇ ਬਾਰੇ",
        "nav_events": "ਸਮਾਗਮ",
        "nav_gallery": "ਗੈਲਰੀ",
        "nav_members": "ਮੈਂਬਰ",
        "nav_contact": "ਸੰਪਰਕ",
        "nav_donate": "ਦਾਨ ਕਰੋ",
        "hero_title": "ਏਕਤਾ, ਸੇਵਾ, ਅਤੇ ਤਾਕਤ",
        "hero_tagline": "ਪੰਜਾਬ ਭਰ ਵਿੱਚ ਸਿੱਖਿਆ, ਸੱਭਿਆਚਾਰਕ ਸੰਭਾਲ ਅਤੇ ਸਮਾਜ ਭਲਾਈ ਰਾਹੀਂ ਵਾਲਮੀਕਿ ਭਾਈਚਾਰੇ ਦਾ ਸਸ਼ਕਤੀਕਰਨ।",
        "btn_learn_more": "ਹੋਰ ਜਾਣੋ",
        "btn_join_us": "ਸੈਨਾ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ",
        "mission_title": "ਸਾਡਾ ਮਿਸ਼ਨ",
        "mission_desc": "ਭਗਵਾਨ ਵਾਲਮੀਕਿ ਜੀ ਦੀਆਂ ਸਿੱਖਿਆਵਾਂ ਤੋਂ ਪ੍ਰੇਰਿਤ ਇੱਕ ਮਜ਼ਬੂਤ, ਪੜ੍ਹੇ-ਲਿਖੇ ਅਤੇ ਸਵੈ-ਨਿਰਭਰ ਸਮਾਜ ਦੀ ਉਸਾਰੀ ਕਰਨਾ।",
        "card_edu_title": "ਸਿੱਖਿਆ",
        "card_edu_desc": "ਸਾਖਰਤਾ ਨੂੰ ਉਤਸ਼ਾਹਿਤ ਕਰਨਾ ਅਤੇ ਨੌਜਵਾਨਾਂ ਲਈ ਸਾਧਨ ਪ੍ਰਦਾਨ ਕਰਨਾ।",
        "card_welfare_title": "ਸਮਾਜ ਭਲਾਈ",
        "card_welfare_desc": "ਲੋੜਵੰਦ ਪਰਿਵਾਰਾਂ ਦਾ ਸਮਰਥਨ ਕਰਨਾ ਅਤੇ ਸਿਹਤ ਕੈਂਪ ਲਗਾਉਣਾ।",
        "card_culture_title": "ਸੱਭਿਆਚਾਰਕ ਵਿਰਸਾ",
        "card_culture_desc": "ਸਾਡੇ ਅਮੀਰ ਇਤਿਹਾਸ ਅਤੇ ਪਰੰਪਰਾਵਾਂ ਨੂੰ ਸੰਭਾਲਣਾ ਅਤੇ ਮਨਾਉਣਾ।",
        "events_preview_title": "ਆਗਾਮੀ ਪ੍ਰੋਗਰਾਮ",
        "view_all": "ਸਾਰੇ ਦੇਖੋ",
        "footer_desc": "ਭਾਈਚਾਰੇ ਦੀ ਉੱਨਤੀ, ਏਕਤਾ ਅਤੇ ਭਲਾਈ ਲਈ ਸਮਰਪਿਤ।",
        "footer_links_title": "ਤੇਜ਼ ਲਿੰਕ",
        "footer_contact_title": "ਸੰਪਰਕ ਕਰੋ"
    }
};

function initLanguageSwitcher() {
    const langBtn = document.getElementById('lang-switch');
    // Check local storage for saved language preference, default to 'en'
    let currentLang = localStorage.getItem('vsp_lang') || 'en';
    
    // Apply the initial language
    applyLanguage(currentLang);

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            // Toggle language
            currentLang = currentLang === 'en' ? 'pa' : 'en';
            localStorage.setItem('vsp_lang', currentLang);
            applyLanguage(currentLang);
        });
    }
}

function applyLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            // If the element has internal HTML (like the View All button with an icon), preserve it safely
            if (el.querySelector('i')) {
                const iconHtml = el.querySelector('i').outerHTML;
                el.innerHTML = translations[lang][key] + ' ' + iconHtml;
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });

    // Update button text to show the language that CAN be switched to
    const langBtn = document.getElementById('lang-switch');
    if (langBtn) {
        langBtn.textContent = lang === 'en' ? 'ਪੰਜਾਬੀ / EN' : 'EN / ਪੰਜਾਬੀ';
    }
}

/* =========================================
   3. FETCH RECENT EVENTS (FOR HOMEPAGE)
   ========================================= */
async function fetchRecentEvents() {
    const grid = document.getElementById('events-preview-grid');
    if (!grid) return; // Only run if we are on a page with the events grid (like index.html)

    try {
        // Fetch from the JSON file
        const response = await fetch('data/events.json');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const events = await response.json();
        
        // Clear the "Loading..." text
        grid.innerHTML = '';
        
        // Get up to 3 upcoming events
        const recentEvents = events.slice(0, 3);
        
        if (recentEvents.length === 0) {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color: var(--text-muted);">No upcoming events at the moment.</p>';
            return;
        }

        recentEvents.forEach(event => {
            const eventCard = `
                <div class="card event-card">
                    <div style="background-color: var(--light-bg); padding: 10px; border-radius: 8px; margin-bottom: 15px; color: var(--bhagwa-orange); font-weight: bold;">
                        <i class="far fa-calendar-alt"></i> ${event.date}
                    </div>
                    <h4>${event.title}</h4>
                    <p style="color: var(--text-muted); margin-bottom: 15px;">
                        <i class="fas fa-map-marker-alt"></i> ${event.location}
                    </p>
                    <p>${event.short_description}</p>
                </div>
            `;
            grid.innerHTML += eventCard;
        });

    } catch (error) {
        console.error("Could not load events:", error);
        grid.innerHTML = `
            <div class="card event-card">
                <p>Unable to load events at this time. Please check back later.</p>
            </div>
        `;
    }
}