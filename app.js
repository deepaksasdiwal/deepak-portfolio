// Data representing portfolio details
const portfolioData = {
    chai_era: {
        title: "Chai Era — Brand Reels & Social Creatives",
        description: "Built the full content pipeline for Chai Era, an Indian tea brand. This included designing high-engagement social media creatives and producing cinematic Reels utilizing Generative AI tools.",
        deliverables: [
            "15+ High-quality AI image assets using Lovart & Canva AI",
            "5+ Cinematic Reels using Flow AI and Runway ML",
            "Custom brand font and color consistency mapping",
            "Over 25% increase in organic reach over a 30-day period"
        ],
        tools: ["Lovart", "Flow AI", "Runway ML", "Canva"],
        image: "assets/chai_era_creative.png"
    },
    listing_images: {
        title: "AI Product Listing Images",
        description: "Created professional-grade e-commerce product mockups and listing backdrops for Amazon and Flipkart sellers using advanced diffusion modeling. Bypassed expensive physical studio shoots.",
        deliverables: [
            "Studio-quality backdrops generated dynamically around raw products",
            "Consistent shadow and lighting direction maps",
            "Optimized aspect ratios for Myntra, Meesho, Amazon, and Flipkart",
            "Bulk generation pipeline for fast catalog updates"
        ],
        tools: ["Adobe Firefly", "Lovart", "Antigravity AI", "Photoshop"],
        image: "assets/ai_product_listings.png"
    },
    media_audit: {
        title: "Social Media Audit Report",
        description: "Executed a comprehensive 74-post audit for a live brand account, dissecting competitor strategies, engagement patterns, and posting times using Claude AI analytical scripting.",
        deliverables: [
            "Competitor benchmarking sheet comparing 3 direct rivals",
            "Engagement and virality score optimization metrics",
            "Tailored content pillars (Educational, Promotional, Meme, Interactive)",
            "Step-by-step action plan directly adopted by brand leadership"
        ],
        tools: ["Claude AI", "MS Excel", "Perplexity AI"],
        image: "assets/social_media_audit.png"
    },
    content_calendar: {
        title: "Monthly Content Calendar",
        description: "Curated end-to-end social media schedules and engaging copy combining AI-assisted brainstorming with professional styling. Specializing in English and Hinglish content.",
        deliverables: [
            "30-day structural grid outlining visual formats & hook formulas",
            "Tailored SEO descriptions and high-performance hashtags",
            "Automated scheduling setups via Meta Business Suite",
            "Brand voice adaptation maps"
        ],
        tools: ["ChatGPT (GPT-4o)", "Google Workspace", "Instagram Suite"],
        image: null
    },
    flyers_brochures: {
        title: "Flyers, Brochures & PPTs",
        description: "Design-oriented materials created for print and digital usage. Blends generative assets with classic graphic layout practices for highly professional corporate presentations and flyers.",
        deliverables: [
            "Multi-page brochure templates for offline distributions",
            "High-impact slide decks tailored to pitch to clients",
            "Custom illustrations generated with Firefly and polished in Canva",
            "Ready-to-print vector files"
        ],
        tools: ["Canva (Advanced)", "Adobe Firefly", "PowerPoint"],
        image: null
    },
    experiments: {
        title: "AI Tool Experiments",
        description: "Active, daily benchmarking of cutting-edge creative tools. Compiling performance logs regarding frame consistency, prompt fidelity, rendering speeds, and production costs.",
        deliverables: [
            "Comparison spreadsheets of video creators (Flow AI vs Runway vs Pika)",
            "Prompt engineering cheat sheets for stable brand avatars",
            "Workflow automation blueprints using Antigravity AI and Flow AI",
            "Active developer community feedback logs"
        ],
        tools: ["Antigravity AI", "Flow AI", "Runway ML", "HeyGen"],
        image: null
    },
    yoga_video: {
        title: "YOGA DAY VIDEO WITHOUT LOGO",
        description: "A high-quality social media video created for International Yoga Day. Demonstrates advanced pacing, smooth transitions, and high-fidelity video generation without branding overlays.",
        deliverables: [
            "End-to-end timeline editing and sequence assembly",
            "Smooth transition mapping and audio synchronization",
            "Color correction and lighting enhancements",
            "Optimized aspect ratios for Instagram Reels and Shorts"
        ],
        tools: ["Flow AI", "Runway ML", "Canva", "CapCut AI"],
        video: "assets/YOGA DAY VIDEO WITHOUT LOGO.mp4"
    }
};

// Autocomplete lists
const searchSuggestions = [
    { text: "AI Creative Specialist", action: "scroll", target: "#specifications" },
    { text: "Social Media Manager", action: "scroll", target: "#description" },
    { text: "Hire Deepak", action: "hire" },
    { text: "Portfolio", action: "scroll", target: "#portfolio" }
];

document.addEventListener("DOMContentLoaded", () => {
    // 1. Sticky Header Shadow on Scroll
    const header = document.getElementById("stickyHeader");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 10) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 2. Timeline Slide-in Animation
    const workCards = document.querySelectorAll(".timeline-item-card");
    const animateTimeline = () => {
        const triggerBottom = window.innerHeight * 0.9;
        workCards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            if (cardTop < triggerBottom) {
                card.classList.add("visible");
            }
        });
    };
    window.addEventListener("scroll", animateTimeline);
    animateTimeline(); // Initial check

    // 3. Thumbnail Tab switching logic (Restored to swap mainImg directly)
    const thumbnails = document.querySelectorAll(".thumbnail-item");
    const mainImg = document.getElementById("mainDisplayImg");
    const zoomContainer = document.getElementById("zoomContainer");
    const interactivePreview = document.getElementById("interactivePreview");

    thumbnails.forEach(thumb => {
        thumb.addEventListener("click", () => {
            thumbnails.forEach(t => t.classList.remove("active"));
            thumb.classList.add("active");

            const tabType = thumb.getAttribute("data-tab");

            // Reset view elements
            mainImg.style.display = "block";
            interactivePreview.style.display = "none";
            zoomContainer.style.cursor = "zoom-in";

            if (tabType === "portfolio") {
                mainImg.src = "assets/deepak_profile.png?v=2";
            } else if (tabType === "reels") {
                mainImg.style.display = "none";
                interactivePreview.style.display = "block";
                zoomContainer.style.cursor = "default";
                interactivePreview.innerHTML = `
                    <div class="reels-preview-box" style="height: 100%; width: 100%; display: flex; justify-content: center; align-items: center; background-color: #000; border-radius: 4px; overflow: hidden;">
                        <video controls autoplay loop muted style="width: 100%; height: 100%; object-fit: contain;">
                            <source src="assets/YOGA DAY VIDEO WITHOUT LOGO.mp4" type="video/mp4">
                            Your browser does not support the video tag.
                        </video>
                    </div>
                `;
            } else if (tabType === "brand") {
                mainImg.src = "assets/chai_era_creative.png";
            } else if (tabType === "tools") {
                mainImg.style.display = "none";
                interactivePreview.style.display = "block";
                zoomContainer.style.cursor = "default";
                
                // Render an interactive tools grid inside the image box
                interactivePreview.innerHTML = `
                    <div style="font-weight: bold; font-size: 14px; margin-bottom: 10px; color: #2874F0; text-align: center;">Deepak's AI Tech Stack</div>
                    <div class="tools-grid">
                        <div class="tool-badge"><i class="fa-solid fa-wand-magic-sparkles"></i> Lovart</div>
                        <div class="tool-badge"><i class="fa-solid fa-robot"></i> Claude AI</div>
                        <div class="tool-badge"><i class="fa-solid fa-video"></i> Flow AI</div>
                        <div class="tool-badge"><i class="fa-solid fa-palette"></i> Canva AI</div>
                        <div class="tool-badge"><i class="fa-solid fa-clapperboard"></i> Runway ML</div>
                        <div class="tool-badge"><i class="fa-solid fa-microchip"></i> Antigravity AI</div>
                    </div>
                `;
            }
        });
    });

    // 4. Search suggestions autocompletion
    const searchBar = document.getElementById("searchBar");
    const searchSuggestionsBox = document.getElementById("searchSuggestions");

    searchBar.addEventListener("focus", () => {
        showSuggestions(searchBar.value);
    });

    searchBar.addEventListener("input", (e) => {
        showSuggestions(e.target.value);
    });

    // Close suggestions on outside click
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".fk-search-container")) {
            searchSuggestionsBox.style.display = "none";
        }
    });

    function showSuggestions(query) {
        const filtered = searchSuggestions.filter(item => 
            item.text.toLowerCase().includes(query.toLowerCase())
        );

        if (filtered.length > 0) {
            searchSuggestionsBox.innerHTML = filtered.map(item => `
                <div class="suggestion-item" data-action="${item.action}" data-target="${item.target || ''}">
                    <i class="fa-solid fa-clock-rotate-left" style="color: #878787; font-size: 12px;"></i>
                    <span>${item.text}</span>
                </div>
            `).join("");
            searchSuggestionsBox.style.display = "block";

            // Add click events to items
            document.querySelectorAll(".suggestion-item").forEach(el => {
                el.addEventListener("click", () => {
                    const action = el.getAttribute("data-action");
                    const target = el.getAttribute("data-target");

                    searchSuggestionsBox.style.display = "none";
                    searchBar.value = el.textContent.trim();

                    if (action === "scroll") {
                        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
                    } else if (action === "hire") {
                        openContactModal();
                    }
                });
            });
        } else {
            searchSuggestionsBox.style.display = "none";
        }
    }

    // 5. Wishlist heart toggle
    const wishlistBtn = document.getElementById("wishlistBtn");
    wishlistBtn.addEventListener("click", () => {
        wishlistBtn.classList.toggle("active");
        if (wishlistBtn.classList.contains("active")) {
            showToast("Added to shortlist!");
        } else {
            showToast("Removed from shortlist.");
        }
    });

    // 6. Modal Triggers
    const contactModal = document.getElementById("contactModal");
    const closeModal = document.getElementById("closeModal");
    const hireForm = document.getElementById("hireForm");

    const openContactModal = () => {
        contactModal.style.display = "flex";
    };

    const closeContactModal = () => {
        contactModal.style.display = "none";
    };

    // Header Login (Simulated)
    document.getElementById("headerLoginBtn").addEventListener("click", () => {
        alert("Login feature simulation: Verified client access session established.");
    });

    // Shortlist button triggers (Opens Mail client)
    document.getElementById("headerShortlistBtn").addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Added to Shortlist! Redirecting to mail...");
        setTimeout(() => {
            window.location.href = "mailto:Deep.3321826@gmail.com?subject=Shortlisted%20on%20DeepakKart&body=Hi%20Deepak,%20I%20shortlisted%20your%20profile%20for%20a%20project.";
        }, 800);
    });

    // Action buttons (Hire Now triggers Call, Shortlist triggers Mail)
    document.getElementById("hireNowBtn").addEventListener("click", () => {
        showToast("Initiating Call...");
        setTimeout(() => {
            window.location.href = "tel:+918884420188";
        }, 800);
    });

    document.getElementById("addToShortlistBtn").addEventListener("click", () => {
        // Increment cart counter
        const cartBadge = document.querySelector(".cart-count");
        let count = parseInt(cartBadge.textContent) || 0;
        cartBadge.textContent = count + 1;
        
        showToast("Added to Shortlist! Redirecting to mail...");
        setTimeout(() => {
            window.location.href = "mailto:Deep.3321826@gmail.com?subject=Shortlisted%20on%20DeepakKart&body=Hi%20Deepak,%20I%20shortlisted%20your%20profile%20for%20a%20project.";
        }, 800);
    });

    // Secondary buttons (Contact Deepak triggers WhatsApp)
    document.getElementById("sendInquiryBtn").addEventListener("click", () => {
        showToast("Opening WhatsApp...");
        setTimeout(() => {
            window.location.href = "https://wa.me/918884420188";
        }, 800);
    });

    document.getElementById("downloadResumeBtn").addEventListener("click", (e) => {
        e.preventDefault();
        triggerResumeDownload();
    });

    // Mobile buttons
    document.getElementById("mobileShortlistBtn").addEventListener("click", () => {
        showToast("Added to Shortlist! Redirecting to mail...");
        setTimeout(() => {
            window.location.href = "mailto:Deep.3321826@gmail.com?subject=Shortlisted%20on%20DeepakKart&body=Hi%20Deepak,%20I%20shortlisted%20your%20profile%20for%20a%20project.";
        }, 800);
    });

    document.getElementById("mobileHireBtn").addEventListener("click", () => {
        showToast("Initiating Call...");
        setTimeout(() => {
            window.location.href = "tel:+918884420188";
        }, 800);
    });

    closeModal.addEventListener("click", closeContactModal);
    window.addEventListener("click", (e) => {
        if (e.target === contactModal) {
            closeContactModal();
        }
    });

    // Form Submission
    hireForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const clientName = document.getElementById("clientName").value;
        const clientEmail = document.getElementById("clientEmail").value;
        const projectType = document.getElementById("projectType").value;
        const projectMessage = document.getElementById("projectMessage").value;

        showToast(`Inquiry sent successfully! Thank you, ${clientName}.`);
        closeContactModal();
        hireForm.reset();

        console.log("Hiring Inquiry Received:", { clientName, clientEmail, projectType, projectMessage });
    });

    // Toast Notification Creator
    function showToast(message) {
        const existing = document.querySelector(".fk-toast");
        if (existing) existing.remove();

        const toast = document.createElement("div");
        toast.className = "fk-toast";
        toast.textContent = message;
        document.body.appendChild(toast);

        // Styling the toast programmatically
        Object.assign(toast.style, {
            position: "fixed",
            bottom: "80px",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "#212121",
            color: "#ffffff",
            padding: "12px 24px",
            borderRadius: "4px",
            fontSize: "14px",
            fontWeight: "500",
            zIndex: "1001",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
            opacity: "0",
            transition: "opacity 0.3s ease"
        });

        setTimeout(() => {
            toast.style.opacity = "1";
        }, 100);

        setTimeout(() => {
            toast.style.opacity = "0";
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    function triggerResumeDownload() {
        showToast("Starting Resume download (Deepak_Prajapati_Resume.pdf)...");
        setTimeout(() => {
            alert("Resume Download Simulation:\nName: Deepak Prajapati\nRole: AI Creative & Social Media\nLocation: Bangalore, India\nStatus: File successfully downloaded!");
        }, 500);
    }
});

// 7. Portfolio details modal handlers
const portfolioModal = document.getElementById("portfolioModal");
const closePortfolioModal = document.getElementById("closePortfolioModal");

function openPortfolioModal(id) {
    const data = portfolioData[id];
    if (!data) return;

    const modalTitle = document.getElementById("portfolioModalTitle");
    const modalBody = document.getElementById("portfolioModalBody");

    modalTitle.textContent = data.title;
    
    let contentHtml = `
        <p style="font-size: 14px; color: #212121; margin-bottom: 16px; line-height: 1.5;">${data.description}</p>
        <h4 style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #2874F0;">Key Highlights / Deliverables:</h4>
        <ul style="padding-left: 20px; margin-bottom: 16px; font-size: 13px; line-height: 1.6;">
            ${data.deliverables.map(item => `<li>${item}</li>`).join("")}
        </ul>
        <h4 style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #2874F0;">Tools Employed:</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px;">
            ${data.tools.map(tool => `<span class="badge-pill badge-blue" style="padding: 4px 10px; font-size: 11px;">${tool}</span>`).join("")}
        </div>
    `;

    if (data.video) {
        contentHtml += `
            <div style="border: 1px solid #f0f0f0; border-radius: 4px; overflow: hidden; margin-top: 12px; display: flex; justify-content: center; background-color: #000; height: 320px;">
                <video controls autoplay loop muted style="width: 100%; height: 100%; object-fit: contain;">
                    <source src="${data.video}" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
            </div>
        `;
    } else if (data.image) {
        contentHtml += `
            <div style="border: 1px solid #f0f0f0; border-radius: 4px; overflow: hidden; margin-top: 12px; max-height: 250px; display: flex; justify-content: center; background-color: #fafafa;">
                <img src="${data.image}" alt="${data.title}" style="max-width: 100%; height: auto; object-fit: contain;">
            </div>
        `;
    }

    modalBody.innerHTML = contentHtml;
    portfolioModal.style.display = "flex";
}

closePortfolioModal.addEventListener("click", () => {
    portfolioModal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === portfolioModal) {
        portfolioModal.style.display = "none";
    }
});

// 8. Offer click modal helpers (similar products)
function openOfferModal(type) {
    let details = "";
    if (type === 'smm') {
        details = "Social Media Management starting from ₹8,000/month. Includes monthly calendars, regular scheduling, hashtags, and performance reports.";
    } else if (type === 'video') {
        details = "High fidelity AI Video and Reels Production starting from ₹5,000 per video. Includes scriptwriting, visual asset creation, and voiceover synchronization.";
    } else if (type === 'suite') {
        details = "Brand Content Suite package starting from ₹15,000/month. A full-stack creative suite containing regular Reels, flyers, promotional listing creatives, and copywriting assets.";
    } else if (type === 'audit') {
        details = "Comprehensive Social Media Audit starting from ₹3,500. Deep competitor benchmarking, visual style mapping, and optimization reports.";
    } else if (type === 'calendar') {
        details = "Monthly Content Calendar outline starting from ₹4,000/month. Pre-written copy, hooks, formats, and design suggestions.";
    } else if (type === 'listing') {
        details = "E-Commerce Listing Images starting from ₹2,500/set. Custom product graphics for catalog pages.";
    }
    
    alert(`Related Service Option Selected:\n\n${details}\n\nTo purchase or configure, click 'HIRE NOW' to send an inquiry directly!`);
}
