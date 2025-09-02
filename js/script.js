// js/script.js - Complete New and Revised Version

// All code will execute after DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM fully loaded, script.js executing...");
    
    initMobileNavigation();
    initMenuFilter();
    initGalleryFilter();
    initLightbox();
    initFAQAccordion();
    initForms();
    initSmoothScrolling();
    initStickyHeader();
    
    console.log("All JavaScript functionality loaded");
});

// 1. Mobile Navigation Toggle
function initMobileNavigation() {
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    // Null check - very important
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", function() {
            console.log("Hamburger menu clicked");
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        // Close menu when navigation links are clicked
        document.querySelectorAll(".nav-link").forEach(function(navLink) {
            navLink.addEventListener("click", function() {
                console.log("Navigation link clicked");
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    } else {
        console.error("Navigation elements not found! Please check hamburger or navMenu classes");
    }
}

// 2. Menu Filter functionality
function initMenuFilter() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuCategories = document.querySelectorAll(".menu-category");

    if (filterButtons.length > 0 && menuCategories.length > 0) {
        filterButtons.forEach(function(button) {
            button.addEventListener("click", function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove("active"));
                // Add active class to clicked button
                button.classList.add("active");
                
                const filter = button.getAttribute("data-filter");
                console.log("Menu filter selected:", filter);
                
                menuCategories.forEach(function(category) {
                    if (filter === "all" || category.id === filter) {
                        category.style.display = "block";
                    } else {
                        category.style.display = "none";
                    }
                });
            });
        });
    }
}

// 3. Gallery Filter functionality
function initGalleryFilter() {
    const galleryFilterButtons = document.querySelectorAll(".gallery-filter .filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");

    if (galleryFilterButtons.length > 0 && galleryItems.length > 0) {
        galleryFilterButtons.forEach(function(button) {
            button.addEventListener("click", function() {
                // Remove active class from all buttons
                galleryFilterButtons.forEach(btn => btn.classList.remove("active"));
                // Add active class to clicked button
                button.classList.add("active");
                
                const filter = button.getAttribute("data-filter");
                console.log("Gallery filter selected:", filter);
                
                galleryItems.forEach(function(item) {
                    if (filter === "all" || item.classList.contains(filter)) {
                        item.style.display = "block";
                    } else {
                        item.style.display = "none";
                    }
                });
            });
        });
    }
}

// 4. Lightbox functionality
function initLightbox() {
    const galleryImages = document.querySelectorAll(".gallery-item");
    const lightbox = document.querySelector(".lightbox");
    const lightboxImage = document.querySelector(".lightbox-image");
    const lightboxCaption = document.querySelector(".lightbox-caption");
    const closeLightbox = document.querySelector(".close-lightbox");

    if (galleryImages.length > 0 && lightbox && lightboxImage) {
        galleryImages.forEach(function(image) {
            image.addEventListener("click", function() {
                const imgElement = image.querySelector("img");
                const captionElement = image.querySelector("h3");
                const descriptionElement = image.querySelector("p");
                
                if (imgElement) {
                    const imgSrc = imgElement.src;
                    let caption = "";
                    
                    if (captionElement) caption += captionElement.textContent;
                    if (descriptionElement) caption += " - " + descriptionElement.textContent;
                    
                    lightboxImage.src = imgSrc;
                    if (lightboxCaption) lightboxCaption.textContent = caption;
                    lightbox.classList.add("active");
                    
                    console.log("Lightbox opened:", imgSrc);
                }
            });
        });

        if (closeLightbox) {
            closeLightbox.addEventListener("click", function() {
                lightbox.classList.remove("active");
                console.log("Lightbox closed");
            });
        }
    }
}

// 5. FAQ Accordion functionality
function initFAQAccordion() {
    const faqQuestions = document.querySelectorAll(".faq-question");

    if (faqQuestions.length > 0) {
        faqQuestions.forEach(function(question) {
            question.addEventListener("click", function() {
                const answer = question.nextElementSibling;
                const icon = question.querySelector(".faq-icon");
                
                if (answer && icon) {
                    // Toggle active class on answer
                    answer.classList.toggle("active");
                    
                    // Change icon
                    if (answer.classList.contains("active")) {
                        icon.textContent = "-";
                        console.log("FAQ opened");
                    } else {
                        icon.textContent = "+";
                        console.log("FAQ closed");
                    }
                }
            });
        });
    }
}

// 6. Form validation and submission
function initForms() {
    const reservationForm = document.getElementById("reservationForm");
    const contactForm = document.getElementById("contactForm");

    // Reservation form
    if (reservationForm) {
        reservationForm.addEventListener("submit", function(e) {
            e.preventDefault();
            
            // Basic validation
            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const phone = document.getElementById("phone").value;
            const date = document.getElementById("date").value;
            const time = document.getElementById("time").value;
            const guests = document.getElementById("guests").value;
            
            if (!name || !email || !phone || !date || !time || !guests) {
                alert("Please fill in all required fields.");
                return;
            }
            
            // If validation passes, show success message
            alert("Thank you for your reservation! We will confirm shortly.");
            reservationForm.reset();
            console.log("Reservation form submitted");
        });
    }

    // Contact form
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            
            // Basic validation
            const name = document.getElementById("contactName").value;
            const email = document.getElementById("contactEmail").value;
            const subject = document.getElementById("contactSubject").value;
            const message = document.getElementById("contactMessage").value;
            
            if (!name || !email || !subject || !message) {
                alert("Please fill in all required fields.");
                return;
            }
            
            // If validation passes, show success message
            alert("Thank you for your message! We will get back to you soon.");
            contactForm.reset();
            console.log("Contact form submitted");
        });
    }

    // Set minimum date for reservation to today
    const dateInput = document.getElementById("date");
    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const todayStr ='${yyyy}-${mm}-${dd}';
        
        dateInput.setAttribute("min", todayStr);
        console.log("Minimum reservation date set to:", todayStr);
    }
}

// 7. Smooth scrolling for anchor links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                console.log("Smooth scrolling to:", targetId);
            }
        });
    });
}

// 8. Sticky header on scroll
function initStickyHeader() {
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (header) {
            if (window.scrollY > 100) {
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
                header.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                header.style.boxShadow = 'none';
                header.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        }
    });
}