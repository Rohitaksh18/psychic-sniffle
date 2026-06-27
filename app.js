// =========================================
// MOCK DATA REGISTRIES
// =========================================

const PROGRAMS_DATA = [
    {
        id: 1,
        title: "B.Tech in Computer Science & Engineering",
        school: "cse",
        level: "ug",
        duration: "4 Years",
        description: "Outcome-focused program integrating cloud computing, AI, and cybersecurity with industry certifications. Features Google and AWS curricula.",
        fee: 75000,
        outcomes: ["Software Engineer", "Cloud Solutions Architect", "AI Research Analyst"]
    },
    {
        id: 2,
        title: "B.Tech in Artificial Intelligence & Machine Learning",
        school: "cse",
        level: "ug",
        duration: "4 Years",
        description: "Specialized computer engineering pathway covering neural networks, deep learning, computer vision, and cognitive computing ecosystems.",
        fee: 80000,
        outcomes: ["Machine Learning Engineer", "Data Scientist", "NLP Developer"]
    },
    {
        id: 3,
        title: "B.Pharm (Bachelor of Pharmacy)",
        school: "pharmacy",
        level: "ug",
        duration: "4 Years",
        description: "PCI-approved program focused on pharmaceutics, medicinal chemistry, pharmacology, and clinical pharmacy practices. High-tech lab exposure.",
        fee: 85000,
        outcomes: ["Pharmacist", "Clinical Researcher", "Drug Safety Specialist"]
    },
    {
        id: 4,
        title: "MBA in Business Analytics & FinTech",
        school: "management",
        level: "pg",
        duration: "2 Years",
        description: "Industry-immersive business program focusing on corporate strategy, financial technology, big data analytics, and digital leadership.",
        fee: 65000,
        outcomes: ["Business Analyst", "Fintech Consultant", "Product Manager"]
    },
    {
        id: 5,
        title: "BCA (Bachelor of Computer Applications)",
        school: "cse",
        level: "ug",
        duration: "3 Years",
        description: "Fast-track software application degree emphasizing web development, database management, and mobile application ecosystems.",
        fee: 45000,
        outcomes: ["Full Stack Developer", "Web Master", "Database Administrator"]
    },
    {
        id: 6,
        title: "M.Tech in VLSI & Embedded Systems",
        school: "engineering",
        level: "pg",
        duration: "2 Years",
        description: "Advanced engineering degree focus on semiconductor technology, IC design, microprocessors, and IoT embedded coding frameworks.",
        fee: 60000,
        outcomes: ["VLSI Design Engineer", "Hardware Specialist", "Embedded System Lead"]
    },
    {
        id: 7,
        title: "B.Sc in Biotechnology",
        school: "lifesciences",
        level: "ug",
        duration: "3 Years",
        description: "Hands-on biological sciences degree specializing in genetic engineering, cell culture, molecular biology, and bio-informatics.",
        fee: 40000,
        outcomes: ["Biotechnologist", "Lab Research Associate", "Quality Officer"]
    },
    {
        id: 8,
        title: "LL.B (Bachelor of Laws)",
        school: "law",
        level: "ug",
        duration: "3 Years",
        description: "Professional law qualification covering constitutional jurisprudence, corporate law, litigation skills, and moot-court exercises.",
        fee: 55000,
        outcomes: ["Legal Advisor", "Litigator", "Corporate Counsel"]
    },
    {
        id: 9,
        title: "M.Pharm in Pharmaceutics",
        school: "pharmacy",
        level: "pg",
        duration: "2 Years",
        description: "Advanced research-grade postgraduate program focused on novel drug delivery systems, industrial pharmacy, and drug discovery processes.",
        fee: 90000,
        outcomes: ["Formulation Scientist", "Pharma QA Manager", "Regulatory Affairs Executive"]
    }
];

const PLACEMENTS_DATA = [
    { name: "Chanchal Sahu", branch: "B.Tech CSE", company: "Microsoft", package: "48.0 LPA", year: 2025 },
    { name: "Sahil Sakhuja", branch: "B.Tech CSE", company: "Amazon", package: "24.0 LPA", year: 2025 },
    { name: "Navneet M.", branch: "B.Tech CSE", company: "Google", package: "18.5 LPA", year: 2025 },
    { name: "Dipin A.", branch: "B.Tech IT", company: "Tech Mahindra", package: "12.0 LPA", year: 2024 },
    { name: "Nitesh K.", branch: "MBA", company: "IBM India", package: "10.5 LPA", year: 2025 },
    { name: "Abhishek B.", branch: "B.Tech Mech", company: "Royal Enfield", package: "8.5 LPA", year: 2024 },
    { name: "Prashant P.", branch: "B.Pharm", company: "Cipla Research", package: "7.8 LPA", year: 2025 },
    { name: "Sitaram P.", branch: "B.Tech CSE", company: "Wipro Technologies", package: "6.5 LPA", year: 2025 },
    { name: "Anirban S.", branch: "BCA", company: "Cognizant", package: "6.2 LPA", year: 2024 },
    { name: "Shashank Verma", branch: "B.Tech Electrical", company: "L&T Ltd", package: "7.0 LPA", year: 2025 },
    { name: "Riya Singh", branch: "MBA", company: "Aditya Birla Group", package: "9.2 LPA", year: 2025 },
    { name: "Aman Dewangan", branch: "B.Pharm", company: "Sun Pharma", package: "6.8 LPA", year: 2024 }
];

const TOUR_DATA = {
    main: {
        img: "assets/campus_main.jpg",
        alt: "Rungta University Campus Facade",
        hotspots: [
            { top: "35%", left: "45%", title: "Admin & Academic Block", desc: "The main structural administrative hub, hosting engineering classes and smart projection lecture halls." },
            { top: "60%", left: "65%", title: "RuBI Incubator Center", desc: "Rungta Business Incubator (RuBI) is a startup launchpad supporting over 20+ student ventures with funding and workspace." },
            { top: "50%", left: "20%", title: "IDEA Lab Center", desc: "AICTE sponsored state-of-the-art laboratory for laser cutting, 3D printing, and microcontroller prototyping." }
        ]
    },
    library: {
        img: "assets/campus_library.jpg",
        alt: "Central Library Reading Hall",
        hotspots: [
            { top: "30%", left: "30%", title: "Multi-Storey Books Stack", desc: "Houses over 100,000 reference volumes, national journals, and extensive e-library access nodes." },
            { top: "45%", left: "60%", title: "Quiet Collaborative Space", desc: "Fitted with high-speed Wi-Fi, study bays, and power sockets for research group meetups." }
        ]
    },
    lab: {
        img: "assets/campus_lab.jpg",
        alt: "Computer & Robotics Research Lab",
        hotspots: [
            { top: "35%", left: "55%", title: "Robotics Development Workstations", desc: "Equipped with NVIDIA Jetson kits, Arduino modules, and mechanical arm rigs for smart automated assemblies." },
            { top: "50%", left: "25%", title: "IoT Prototyping Benches", desc: "Where students wire sensors, configure embedded firmware, and program smart edge nodes for industrial projects." }
        ]
    }
};

const CHAT_RESPONSES = {
    "hello": "Hello! I am the Admissions Assistant. Ask me anything about fees, placements, REST exam, or scholarships.",
    "hi": "Hello! I am the Admissions Assistant. Ask me anything about fees, placements, REST exam, or scholarships.",
    "cse placements": "Rungta's B.Tech CSE has exceptional records. The highest package in 2025 was ₹48.0 LPA bagged at Microsoft, with average packages sitting around ₹6.5 LPA. Recruiters include Google, Amazon, TCS, and Wipro.",
    "what are b.tech cse placements like?": "Rungta's B.Tech CSE has exceptional records. The highest package in 2025 was ₹48.0 LPA bagged at Microsoft, with average packages sitting around ₹6.5 LPA. Recruiters include Google, Amazon, TCS, and Wipro.",
    "mba fees": "The standard tuition fee for the MBA program is ₹65,000 per semester. With the REST scholarship, you can get up to 100% tuition waiver depending on your score and academics.",
    "what is the fee for mba program?": "The standard tuition fee for the MBA program is ₹65,000 per semester. With the REST scholarship, you can get up to 100% tuition waiver depending on your score and academics.",
    "rest scholarship": "The Rungta Entrance Scholarship Test (REST) is a competitive exam that awards up to 100% tuition waivers for top scoring students. You can use our REST Calculator tab to check your estimated bracket.",
    "how does rest scholarship work?": "The Rungta Entrance Scholarship Test (REST) is a competitive exam that awards up to 100% tuition waivers for top scoring students. You can use our REST Calculator tab to check your estimated bracket.",
    "pharmacy courses": "We offer B.Pharm (4 Years) and M.Pharm (2 Years) in Pharmaceutics. Standard B.Pharm tuition fee is ₹85,000 per semester. Both are PCI approved with placements in Cipla, Sun Pharma, and more.",
    "what are pharmacy course eligibility?": "For B.Pharm, you must have cleared 12th Board with Physics, Chemistry, and Math/Biology with a minimum aggregate of 50%. Top scorers are eligible for REST scholarships."
};

// =========================================
// APPLICATION INITIALIZER & EVENT LISTENERS
// =========================================

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initThemeToggle();
    initProgramFinder();
    initScholarshipEstimator();
    initPlacementDashboard();
    initVirtualTour();
    initChatbot();
    initAdmissionForm();
    initHostelLife();
    initProspectusGenerator();
});

// =========================================
// MODULE 1: PORTAL NAVIGATION
// =========================================

function initNavigation() {
    const menuItems = document.querySelectorAll(".menu-item");
    const tabViews = document.querySelectorAll(".tab-view");
    const pageTitle = document.getElementById("page-title");
    const mobileToggle = document.getElementById("mobile-toggle");
    const sidebar = document.querySelector(".sidebar");

    menuItems.forEach(item => {
        item.addEventListener("click", () => {
            const selectedTab = item.getAttribute("data-tab");
            
            // Toggle active menu item
            menuItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");

            // Toggle active view
            tabViews.forEach(view => {
                view.classList.remove("active");
                if (view.id === `${selectedTab}-view`) {
                    view.classList.add("active");
                }
            });

            // Update title
            const tabName = item.querySelector("span").textContent;
            pageTitle.textContent = tabName;

            // Close mobile menu if open
            sidebar.classList.remove("active");
        });
    });

    // Mobile sidebar toggle
    mobileToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        sidebar.classList.toggle("active");
    });

    // Close sidebar on outer click
    document.addEventListener("click", (e) => {
        if (!sidebar.contains(e.target) && sidebar.classList.contains("active")) {
            sidebar.classList.remove("active");
        }
    });
}

// =========================================
// MODULE 2: LIGHT / DARK THEME TOGGLER
// =========================================

function initThemeToggle() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    const htmlElem = document.documentElement;

    themeBtn.addEventListener("click", () => {
        const currentTheme = htmlElem.getAttribute("data-theme");
        if (currentTheme === "dark") {
            htmlElem.setAttribute("data-theme", "light");
            themeBtn.innerHTML = `<i class="fa-solid fa-moon"></i> <span>Dark Mode</span>`;
        } else {
            htmlElem.setAttribute("data-theme", "dark");
            themeBtn.innerHTML = `<i class="fa-solid fa-sun"></i> <span>Light Mode</span>`;
        }
    });
}

// =========================================
// MODULE 3: PROGRAM FINDER CONTROLLER
// =========================================

function initProgramFinder() {
    const grid = document.getElementById("programs-grid");
    const searchInput = document.getElementById("program-search");
    const filterSchool = document.getElementById("filter-school");
    const filterLevel = document.getElementById("filter-level");
    const countLabel = document.getElementById("programs-count-label");

    function renderPrograms(list) {
        grid.innerHTML = "";
        
        if (list.length === 0) {
            grid.innerHTML = `
                <div class="glass-card" style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">
                    <i class="fa-solid fa-graduation-cap" style="font-size: 40px; color: var(--text-muted); margin-bottom: 15px;"></i>
                    <p>No programs matching your criteria. Try adjusting your filters or search term.</p>
                </div>
            `;
            countLabel.textContent = "Showing 0 programs";
            return;
        }

        list.forEach(p => {
            const card = document.createElement("div");
            card.className = "program-card glass-card";
            
            // Format outcomes
            const outcomesHtml = p.outcomes.map(o => `<span class="outcome-tag">${o}</span>`).join("");
            
            card.innerHTML = `
                <div class="card-top">
                    <div class="program-badge-row">
                        <span class="school-tag">${p.school.toUpperCase()}</span>
                        <span class="duration-tag"><i class="fa-regular fa-clock"></i> ${p.duration}</span>
                    </div>
                    <h3>${p.title}</h3>
                    <p>${p.description}</p>
                    <div class="program-outcomes">
                        <span class="outcome-title">Career Roles</span>
                        <div class="outcome-tags">${outcomesHtml}</div>
                    </div>
                </div>
                <div class="card-bottom">
                    <div class="fee-display">
                        <span class="fee-label">Semester Fee</span>
                        <span class="fee-value">₹${p.fee.toLocaleString('en-IN')}</span>
                    </div>
                    <button class="btn-details" onclick="triggerDetailsModal('${p.title}')">
                        <span>Details</span>
                    </button>
                </div>
            `;
            grid.appendChild(card);
        });

        countLabel.textContent = `Showing ${list.length} program${list.length === 1 ? '' : 's'}`;
    }

    function applyFilters() {
        const query = searchInput.value.toLowerCase().trim();
        const school = filterSchool.value;
        const level = filterLevel.value;

        const filtered = PROGRAMS_DATA.filter(p => {
            const matchesQuery = p.title.toLowerCase().includes(query) || 
                                 p.description.toLowerCase().includes(query) ||
                                 p.outcomes.some(o => o.toLowerCase().includes(query));
            
            const matchesSchool = school === "all" || p.school === school;
            const matchesLevel = level === "all" || p.level === level;

            return matchesQuery && matchesSchool && matchesLevel;
        });

        renderPrograms(filtered);
    }

    // Bind event listeners
    searchInput.addEventListener("input", applyFilters);
    filterSchool.addEventListener("change", applyFilters);
    filterLevel.addEventListener("change", applyFilters);

    // Initial render
    renderPrograms(PROGRAMS_DATA);
}

// Global modal trigger helper (for prototype simplicity)
window.triggerDetailsModal = function(programTitle) {
    const chatInput = document.getElementById("chat-input");
    const chatbotToggle = document.getElementById("chatbot-toggle");
    const chatDrawer = document.getElementById("chatbot-drawer");

    // Open chat
    chatDrawer.classList.add("active");
    
    // Simulate inquiry
    chatInput.value = `Tell me more about ${programTitle}`;
    document.getElementById("chat-send-btn").click();
};

// =========================================
// MODULE 4: REST SCHOLARSHIP ESTIMATOR
// =========================================

function initScholarshipEstimator() {
    const schoolSelect = document.getElementById("calc-school");
    const marksRange = document.getElementById("marks-range");
    const marksValue = document.getElementById("marks-value");
    const restRange = document.getElementById("rest-range");
    const restValue = document.getElementById("rest-value");

    // Outputs
    const bracketTitle = document.getElementById("scholarship-bracket-title");
    const percentageDisp = document.getElementById("scholarship-percentage");
    const feeStandard = document.getElementById("fee-standard");
    const feeDeduction = document.getElementById("fee-deduction");
    const feeNet = document.getElementById("fee-net");

    function calculateScholarship() {
        const selectedOption = schoolSelect.options[schoolSelect.selectedIndex];
        const baseFee = parseFloat(selectedOption.getAttribute("data-fee"));

        const marks = parseInt(marksRange.value);
        const restScore = parseInt(restRange.value);

        // Determine Scholarship Bracket
        let scholarshipPercent = 0;
        let bracketName = "No Scholarship";

        if (marks >= 95 || restScore >= 97) {
            scholarshipPercent = 100;
            bracketName = "Diamond Medal Slab";
        } else if (marks >= 85 || restScore >= 88) {
            scholarshipPercent = 50;
            bracketName = "Gold Medal Slab";
        } else if (marks >= 75 || restScore >= 78) {
            scholarshipPercent = 25;
            bracketName = "Silver Medal Slab";
        } else if (marks >= 65 || restScore >= 68) {
            scholarshipPercent = 10;
            bracketName = "Bronze Medal Slab";
        }

        // Calculations
        const deduction = baseFee * (scholarshipPercent / 100);
        const netFee = baseFee - deduction;

        // Render Values
        bracketTitle.textContent = bracketName;
        percentageDisp.textContent = `${scholarshipPercent}%`;
        feeStandard.textContent = `₹${baseFee.toLocaleString('en-IN')}`;
        feeDeduction.textContent = scholarshipPercent > 0 ? `-₹${deduction.toLocaleString('en-IN')}` : `₹0`;
        feeNet.textContent = `₹${netFee.toLocaleString('en-IN')}`;
    }

    // Sync input events
    marksRange.addEventListener("input", () => {
        marksValue.textContent = `${marksRange.value}%`;
        calculateScholarship();
    });

    restRange.addEventListener("input", () => {
        restValue.textContent = `${restRange.value} Percentile`;
        calculateScholarship();
    });

    schoolSelect.addEventListener("change", calculateScholarship);

    // Initial trigger
    calculateScholarship();
}

// =========================================
// MODULE 5: PLACEMENT DASHBOARD CONTROLLER
// =========================================

function initPlacementDashboard() {
    const tableBody = document.getElementById("placement-table-body");
    const searchInput = document.getElementById("placement-search");

    function renderPlacements(list) {
        tableBody.innerHTML = "";

        if (list.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; color: var(--text-muted); padding: 30px;">
                        No placement records matched your query.
                    </td>
                </tr>
            `;
            return;
        }

        list.forEach(item => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td style="font-weight: 600; color: var(--text-primary);">${item.name}</td>
                <td>${item.branch}</td>
                <td><i class="fa-solid fa-building" style="color: var(--accent-gold); margin-right: 8px;"></i> ${item.company}</td>
                <td style="font-weight: 700; color: #4cd964;">${item.package}</td>
                <td>${item.year}</td>
            `;
            tableBody.appendChild(row);
        });
    }

    // Chart interactivity
    const dots = document.querySelectorAll(".chart-dot");
    dots.forEach(dot => {
        dot.addEventListener("mouseenter", (e) => {
            const val = dot.getAttribute("data-val");
            // Simple dynamic hover status representation
            const activeIndicator = document.querySelector(".offers-count .metric-val");
            activeIndicator.style.color = "var(--accent-gold)";
        });
        dot.addEventListener("mouseleave", () => {
            const activeIndicator = document.querySelector(".offers-count .metric-val");
            activeIndicator.style.color = "";
        });
    });

    // Search logic
    searchInput.addEventListener("input", () => {
        const query = searchInput.value.toLowerCase().trim();
        const filtered = PLACEMENTS_DATA.filter(item => {
            return item.name.toLowerCase().includes(query) ||
                   item.branch.toLowerCase().includes(query) ||
                   item.company.toLowerCase().includes(query);
        });
        renderPlacements(filtered);
    });

    // Initial render
    renderPlacements(PLACEMENTS_DATA);
}

// =========================================
// MODULE 6: VIRTUAL CAMPUS TOUR
// =========================================

function initVirtualTour() {
    const viewPort = document.getElementById("tour-viewport");
    const sceneImg = document.getElementById("scene-image");
    const overlayCard = document.getElementById("hotspot-card");
    const overlayTitle = document.getElementById("hotspot-title");
    const overlayDesc = document.getElementById("hotspot-desc");
    const closeBtn = document.getElementById("close-hotspot-btn");
    const sceneItems = document.querySelectorAll(".scene-item");

    function renderScene(sceneKey) {
        const data = TOUR_DATA[sceneKey];
        if (!data) return;

        // Change image
        sceneImg.style.opacity = 0;
        setTimeout(() => {
            sceneImg.src = data.img;
            sceneImg.alt = data.alt;
            sceneImg.style.opacity = 1;
        }, 300);

        // Remove old hotspots
        const oldHotspots = viewPort.querySelectorAll(".hotspot");
        oldHotspots.forEach(h => h.remove());

        // Create new hotspots
        data.hotspots.forEach(hData => {
            const hDiv = document.createElement("div");
            hDiv.className = "hotspot";
            hDiv.style.top = hData.top;
            hDiv.style.left = hData.left;

            hDiv.innerHTML = `<div class="hotspot-pin"></div>`;

            // On click hotspot
            hDiv.addEventListener("click", (e) => {
                e.stopPropagation();
                overlayTitle.textContent = hData.title;
                overlayDesc.textContent = hData.desc;
                overlayCard.style.display = "block";
            });

            viewPort.appendChild(hDiv);
        });

        // Hide overlay on scene change
        overlayCard.style.display = "none";
    }

    // Toggle scenes
    sceneItems.forEach(item => {
        item.addEventListener("click", () => {
            sceneItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");
            
            const sceneKey = item.getAttribute("data-scene");
            renderScene(sceneKey);
        });
    });

    // Close overlay card
    closeBtn.addEventListener("click", () => {
        overlayCard.style.display = "none";
    });
}

// =========================================
// MODULE 7: AI ADMISSIONS CONCIERGE CHATBOT
// =========================================

function initChatbot() {
    const wrapper = document.getElementById("chatbot-wrapper");
    const toggleBtn = document.getElementById("chatbot-toggle");
    const drawer = document.getElementById("chatbot-drawer");
    const closeBtn = document.getElementById("close-chat-btn");
    const chatInput = document.getElementById("chat-input");
    const sendBtn = document.getElementById("chat-send-btn");
    const messagesContainer = document.getElementById("chat-messages-container");
    const suggestionChips = document.querySelectorAll(".chip");

    // Toggle Open/Close
    toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        drawer.classList.toggle("active");
    });

    closeBtn.addEventListener("click", () => {
        drawer.classList.remove("active");
    });

    // Close drawer on outer click
    document.addEventListener("click", (e) => {
        if (!wrapper.contains(e.target) && drawer.classList.contains("active")) {
            drawer.classList.remove("active");
        }
    });

    function appendMessage(text, sender) {
        const bubble = document.createElement("div");
        bubble.className = `msg ${sender}-msg`;
        bubble.innerHTML = `<p>${text}</p>`;
        
        messagesContainer.appendChild(bubble);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function showTypingIndicator() {
        const bubble = document.createElement("div");
        bubble.className = "msg bot-msg typing-indicator";
        bubble.id = "chat-typing";
        bubble.innerHTML = `<p><i class="fa-solid fa-ellipsis fa-bounce"></i> Admissions Officer is typing...</p>`;
        messagesContainer.appendChild(bubble);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById("chat-typing");
        if (indicator) indicator.remove();
    }

    function handleUserInput() {
        const text = chatInput.value.trim();
        if (!text) return;

        // Append User Bubble
        appendMessage(text, "user");
        chatInput.value = "";

        // Show Typing Indicator
        showTypingIndicator();

        // Evaluate Bot Answer
        setTimeout(() => {
            removeTypingIndicator();
            const lowerText = text.toLowerCase();
            let botAnswer = "I'm sorry, I didn't quite catch that. Would you like to reach our admissions helpdesk at **9016 224444** or email **online@rungta.ac.in** for specialized queries?";

            // Keywords matching search
            for (const key in CHAT_RESPONSES) {
                if (lowerText.includes(key)) {
                    botAnswer = CHAT_RESPONSES[key];
                    break;
                }
            }

            // Custom generic checks
            if (botAnswer === CHAT_RESPONSES["hello"] && lowerText.includes("detail")) {
                botAnswer = `Rungta Group offers comprehensive learning programs. Which stream (Engineering, Pharmacy, MBA) are you most interested in?`;
            }

            appendMessage(botAnswer, "bot");
        }, 1000);
    }

    // Triggers
    sendBtn.addEventListener("click", handleUserInput);
    chatInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") handleUserInput();
    });

    // Chips queries
    suggestionChips.forEach(chip => {
        chip.addEventListener("click", () => {
            const question = chip.getAttribute("data-question");
            chatInput.value = question;
            handleUserInput();
        });
    });
}

// =========================================
// MODULE 8: MULTI-STEP ADMISSION FORM
// =========================================

function initAdmissionForm() {
    const btnNext1 = document.getElementById("btn-next-1");
    const btnNext2 = document.getElementById("btn-next-2");
    const btnPrev2 = document.getElementById("btn-prev-2");
    const btnPrev3 = document.getElementById("btn-prev-3");
    const btnSubmit = document.getElementById("btn-submit-form");
    const declareCheck = document.getElementById("form-declare");

    // Form inputs
    const inputName = document.getElementById("form-name");
    const inputEmail = document.getElementById("form-email");
    const inputPhone = document.getElementById("form-phone");
    const inputState = document.getElementById("form-state");
    const inputProgram = document.getElementById("form-program");
    const inputMarks = document.getElementById("form-marks-12");
    const inputSchool = document.getElementById("form-school-name");

    // Review fields
    const revName = document.getElementById("rev-name");
    const revEmail = document.getElementById("rev-email");
    const revPhone = document.getElementById("rev-phone");
    const revState = document.getElementById("rev-state");
    const revProgram = document.getElementById("rev-program");
    const revMarks = document.getElementById("rev-marks");

    function validateStep1() {
        if (!inputName.value.trim()) return alert("Please enter your name");
        if (!inputEmail.value.trim() || !inputEmail.value.includes("@")) return alert("Please enter a valid email");
        if (inputPhone.value.trim().length < 10) return alert("Please enter a 10-digit mobile number");
        if (!inputState.value) return alert("Please select your state");
        return true;
    }

    function validateStep2() {
        if (!inputProgram.value) return alert("Please choose your preferred program");
        const marks = parseInt(inputMarks.value);
        if (isNaN(marks) || marks < 50 || marks > 100) return alert("Please enter 12th percentage between 50% and 100%");
        if (!inputSchool.value.trim()) return alert("Please enter your last attended school");
        return true;
    }

    function switchStep(fromStep, toStep) {
        // Toggle panes
        document.getElementById(`step-pane-${fromStep}`).classList.remove("active");
        document.getElementById(`step-pane-${toStep}`).classList.add("active");

        // Stepper navigation node highlight
        const nodes = document.querySelectorAll(".step-node");
        const lines = document.querySelectorAll(".step-line");

        nodes.forEach((node, idx) => {
            const stepNum = idx + 1;
            node.classList.remove("active", "completed");
            if (stepNum === toStep) {
                node.classList.add("active");
            } else if (stepNum < toStep) {
                node.classList.add("completed");
            }
        });

        lines.forEach((line, idx) => {
            const lineNum = idx + 1;
            line.classList.remove("active");
            if (lineNum < toStep) {
                line.classList.add("active");
            }
        });
    }

    btnNext1.addEventListener("click", () => {
        if (validateStep1()) switchStep(1, 2);
    });

    btnPrev2.addEventListener("click", () => {
        switchStep(2, 1);
    });

    btnNext2.addEventListener("click", () => {
        if (validateStep2()) {
            // Populate review
            revName.textContent = inputName.value;
            revEmail.textContent = inputEmail.value;
            revPhone.textContent = inputPhone.value;
            revState.textContent = inputState.value.toUpperCase();
            revProgram.textContent = inputProgram.value;
            revMarks.textContent = `${inputMarks.value}%`;
            switchStep(2, 3);
        }
    });

    btnPrev3.addEventListener("click", () => {
        switchStep(3, 2);
    });

    declareCheck.addEventListener("change", () => {
        btnSubmit.disabled = !declareCheck.checked;
    });

    btnSubmit.addEventListener("click", () => {
        alert("Success! Your admission application has been registered.\nApplication ID: RU-2026-EN90X.\nOur counselor will contact you shortly.");
        
        // Reset form
        inputName.value = "";
        inputEmail.value = "";
        inputPhone.value = "";
        inputState.value = "";
        inputProgram.value = "";
        inputMarks.value = "";
        inputSchool.value = "";
        declareCheck.checked = false;
        btnSubmit.disabled = true;

        // Route to home/finder tab
        document.querySelector("[data-tab='program-finder']").click();
        switchStep(3, 1);
    });
}

// =========================================
// MODULE 9: HOSTEL LIFE & MESS SERVICES
// =========================================

const MESS_MENU = {
    monday: [
        { meal: "Breakfast", menu: "Idli, Vada, Chutney, Sambhar, Tea & Coffee" },
        { meal: "Lunch", menu: "Dal Tadka, Steamed Rice, Roti, Aloo Gobi, Papad, Pickle" },
        { meal: "Evening Snacks", menu: "Veg Sandwich, Tea & Milk" },
        { meal: "Dinner", menu: "Mix Veg Masala, Dal Fry, Roti, Jeera Rice, Gulab Jamun" }
    ],
    tuesday: [
        { meal: "Breakfast", menu: "Aloo Paratha, Curd, Butter, Tea & Coffee" },
        { meal: "Lunch", menu: "Rajma Masala, Roti, Rice, Bhindi Do Pyaza, Salad, Raita" },
        { meal: "Evening Snacks", menu: "Samosa, Green Chutney, Tea" },
        { meal: "Dinner", menu: "Kadhai Paneer, Yellow Dal, Roti, Rice, Fruit Custard" }
    ],
    wednesday: [
        { meal: "Breakfast", menu: "Poha, Jalebi, Sprouts, Tea & Coffee" },
        { meal: "Lunch", menu: "Kadhi Pakora, Rice, Roti, Aloo Methi, Papad" },
        { meal: "Evening Snacks", menu: "Kachori, Sweet Chutney, Tea" },
        { meal: "Dinner", menu: "Special Egg Curry / Paneer Bhurji, Dal, Roti, Rice, Kheer" }
    ],
    thursday: [
        { meal: "Breakfast", menu: "Puri, Aloo Tamatar Sabji, Halwa, Tea & Coffee" },
        { meal: "Lunch", menu: "Chole Bhature, Pulao, Pickle, Raita, Salad" },
        { meal: "Evening Snacks", menu: "Dhokla, Green Chillies, Tea" },
        { meal: "Dinner", menu: "Aloo Jeera, Green Moong Dal, Roti, Steamed Rice, Ice Cream" }
    ],
    friday: [
        { meal: "Breakfast", menu: "Bread Toast, Butter, Omelette/Veg Cutlet, Tea & Coffee" },
        { meal: "Lunch", menu: "Veg Biryani, Raita, Shahi Paneer, Roti, Papad" },
        { meal: "Evening Snacks", menu: "Veg Pakora, Tomato Ketchup, Tea" },
        { meal: "Dinner", menu: "Paneer Butter Masala, Dal Makhani, Butter Naan, Rice, Rasgulla" }
    ]
};

function initHostelLife() {
    const cards = document.querySelectorAll(".room-card");
    const typeLabel = document.getElementById("boarding-type-text");
    const baseFee = document.getElementById("hostel-base-fee");
    const totalFee = document.getElementById("hostel-total-fee");
    const daySelect = document.getElementById("dining-day-select");
    const mealsContainer = document.getElementById("mess-meals-container");

    // Room Selection
    cards.forEach(card => {
        card.addEventListener("click", () => {
            cards.forEach(c => c.classList.remove("active"));
            card.classList.add("active");

            const type = card.querySelector("h4").textContent;
            const price = parseInt(card.getAttribute("data-price"));

            typeLabel.textContent = type;
            baseFee.textContent = `₹${price.toLocaleString('en-IN')}`;
            totalFee.textContent = `₹${price.toLocaleString('en-IN')}`;
        });
    });

    // Mess Menu Switcher
    function renderMessMenu(day) {
        mealsContainer.innerHTML = "";
        const menu = MESS_MENU[day] || MESS_MENU["monday"];
        menu.forEach(item => {
            const div = document.createElement("div");
            div.className = "meal-item";
            div.innerHTML = `
                <div>
                    <span class="meal-label">${item.meal}</span>
                    <div class="meal-value">${item.menu}</div>
                </div>
            `;
            mealsContainer.appendChild(div);
        });
    }

    daySelect.addEventListener("change", () => {
        renderMessMenu(daySelect.value);
    });

    // Initial Mess render
    renderMessMenu("monday");
}

// =========================================
// MODULE 10: CUSTOM PROSPECTUS GENERATOR
// =========================================

function initProspectusGenerator() {
    const inputName = document.getElementById("prop-name");
    const inputSchool = document.getElementById("prop-school");
    const inputHobby = document.getElementById("prop-hobby");
    const generateBtn = document.getElementById("btn-generate-prospectus");
    const previewPanel = document.getElementById("prospectus-preview");

    const schoolInfo = {
        cse: {
            title: "School of Computer Science & IT",
            pathway: "B.Tech in CSE / AIML / Cloud & Data Science",
            details: "Core skill integration featuring Cloud Architectures (AWS/Google partner labs), Machine Learning models, and Software Engineering methodologies.",
            outcome: "Graduates are placed in top tech hubs with average packages of ₹6.5 LPA (Class of 2025)."
        },
        pharmacy: {
            title: "School of Pharmacy",
            pathway: "B.Pharm & M.Pharm (Pharmaceutics)",
            details: "UGC & PCI approved lab research models focusing on formulation science, industrial drug design, organic synthesis, and pharmacology setups.",
            outcome: "Top recruiters include Sun Pharma, Cipla, and Novartis with strong R&D careers."
        },
        management: {
            title: "School of Management & Commerce",
            pathway: "MBA / BBA in Business Analytics",
            details: "Covers financial technology frameworks, quantitative market metrics, digital brand logistics, and organizational behavior models.",
            outcome: "Leading placements in consulting, marketing leadership, and financial corporate services."
        },
        law: {
            title: "School of Law",
            pathway: "LL.B / Integrated B.A. LL.B",
            details: "Jurisprudential study covering corporate legal counseling, litigation modules, cyber laws, and practical moot court courtrooms.",
            outcome: "Alumni placed in top corporate firms and consulting offices nationwide."
        }
    };

    const hobbyInfo = {
        coding: {
            title: "RSDC Coding Hub",
            details: "Focuses on daily competitive coding sprints, hackathons, and software prototyping, supported by AWS and Github campus groups."
        },
        innovation: {
            title: "RuBI Business Incubator",
            details: "Where student ideas transition to startups. Provides mentorship, lean canvas validations, co-working space, and seed funding support."
        },
        cultural: {
            title: "RSDC Cultural Clubs",
            details: "Engage in music bands, contemporary dance squads, theater productions, and the grand annual day fest Vyom."
        },
        sports: {
            title: "Athletic & Sports Clubs",
            details: "Access to basketball courts, cricket turfs, indoor athletic halls, and annual inter-university sports meets."
        }
    };

    function generateProspectus() {
        const name = inputName.value.trim() || "Future Leader";
        const schoolKey = inputSchool.value;
        const hobbyKey = inputHobby.value;

        const sData = schoolInfo[schoolKey];
        const hData = hobbyInfo[hobbyKey];

        previewPanel.innerHTML = `
            <div>
                <div class="prop-header">
                    <h2>RUNGTA UNIVERSITY</h2>
                    <span>Personalized Career Prospectus</span>
                </div>

                <div class="prop-salutation">
                    Dear ${name},
                </div>

                <div class="prop-section">
                    <h4>1. Your Academic Pathway: ${sData.title}</h4>
                    <p><strong>Primary Program:</strong> ${sData.pathway}</p>
                    <p style="margin-top: 8px;">${sData.details}</p>
                    <p style="margin-top: 8px; font-weight: 600; color: var(--primary-maroon);"><i class="fa-solid fa-chart-line"></i> ${sData.outcome}</p>
                </div>

                <div class="prop-section">
                    <h4>2. Campus Experience: ${hData.title}</h4>
                    <p>${hData.details}</p>
                </div>

                <div class="prop-section">
                    <h4>3. Accreditations & Key Stats</h4>
                    <p>Rungta University holds a NAAC 'A' Grade certification with engineering and pharmacy departments ranked in the top bands nationally. Spread across a 70-acre campus featuring modern incubation units and high-speed WiFi networks.</p>
                </div>
            </div>

            <div class="prop-actions" style="margin-top: 20px; border-top: 1px solid #eee; padding-top: 15px; display: flex; justify-content: space-between; align-items: center;">
                <span class="prop-footer" style="margin: 0; text-align: left;">Generated for: ${name} | RU-2026</span>
                <button class="btn-primary" style="padding: 6px 12px; font-size: 11px;" onclick="window.print()">
                    <i class="fa-solid fa-print"></i> Print PDF
                </button>
            </div>
        `;
    }

    generateBtn.addEventListener("click", generateProspectus);

    // Initial preview render
    generateProspectus();
}
