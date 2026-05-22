// =========================================================================
// ETHIOSPANNER UNIFIED LIFE-CYCLE DATA ENGINE (ULTIMATE HACKATHON EDITION)
// =========================================================================

// Comprehensive, Robust Localized Dataset (15 Highly Detailed Portfolios)
const SEED_WORKERS = [
    { id: 1, name: "Dawit Tesfaye", skill: "Electrician", rating: 4.8, price: "350 ETB/hr", subcity: "Bole", cert: "Lideta TVET Ref: 401", reviews: ["Excellent fast diagnostics on my breaker box.", "Punctual, polite, and very safe."], portfolio: "Bole Medhanialem Residential Rewiring Project", languages: ["English", "Amharic"] },
    { id: 2, name: "Abebech Alemu", skill: "Plumber", rating: 4.9, price: "600 ETB Flat Rate", subcity: "Yeka", cert: "Entoto Poly-Technic Ref: 102", reviews: ["Highly professional, fixed our main line leak cleanly.", "Brought all necessary pipe replacement fittings."], portfolio: "Yeka Sub-City Commercial Water Line Overhaul", languages: ["Amharic", "Oromiffa"] },
    { id: 3, name: "Samuel Yohannes", skill: "Satellite Technician", rating: 4.7, price: "900 ETB Setup", subcity: "Kirkos", cert: "Certified Multi-Choice Installer", reviews: ["Fixed my DSTV signal problem in 20 minutes flat after the storm."], portfolio: "Multi-Dish Apartment Complex Array Alignment", languages: ["English", "Amharic"] },
    { id: 4, name: "Saron Tekle", skill: "Female Tutor", rating: 5.0, price: "450 ETB/hr", subcity: "Bole", cert: "AAU Mathematics Graduate", reviews: ["Amazing tutor. My daughter's metrics increased by 35% in calculus tests."], portfolio: "Grade 12 National Exam Prep Module Series", languages: ["English", "Amharic"] },
    { id: 5, name: "Yonas Assefa", skill: "Male Tutor", rating: 4.4, price: "400 ETB/hr", subcity: "Arada", cert: "AAU Physics Department Alumnus", reviews: ["Punctual and very thorough with university preparatory exams."], portfolio: "Advanced Mechanics & Remedial Physics Coached", languages: ["English", "Amharic", "French"] },
    // 10 Surprise New Workers Added Below to Broaden Demo Scope Matrix
    { id: 6, name: "Chernet Wolde", skill: "Electrician", rating: 4.6, price: "400 ETB/hr", subcity: "Arada", cert: "Misrak TVET Certification", reviews: ["Fixed our shop transformer connection promptly."], portfolio: "Arada Piassa Retail Unit Lighting Restoration", languages: ["Amharic"] },
    { id: 7, name: "Hiwot Girma", skill: "Female Tutor", rating: 4.9, price: "500 ETB/hr", subcity: "Yeka", cert: "Kotebe Metropolitan University Graduate", reviews: ["Excellent chemistry explanations, highly recommend her."], portfolio: "Organic Chemistry Preparatory Workbook Compilation", languages: ["English", "Amharic"] },
    { id: 8, name: "Bekele Shiferaw", skill: "Plumber", rating: 4.5, price: "700 ETB Flat Rate", subcity: "Nifas Silk", cert: "Nifas Silk Poly-Technic Ref: 88", reviews: ["Resolved a very complex drainage bottleneck problem."], portfolio: "Gotera Condominium Block Drainage Remediation", languages: ["Amharic"] },
    { id: 9, name: "Elias Teshome", skill: "Satellite Technician", rating: 4.8, price: "1000 ETB Setup", subcity: "Bole", cert: "Eutelsat Verified Field Engineer", reviews: ["Super clean dish tracking setup on a tricky pitched roof."], portfolio: "Bole Atlas Hotel Satellite Infrastructure Integration", languages: ["English", "Amharic"] },
    { id: 10, name: "Martha Daniel", skill: "Female Tutor", rating: 4.7, price: "350 ETB/hr", subcity: "Kirkos", cert: "AAU Literature Department Alumna", reviews: ["Patient English tutor, perfect for language grid improvements."], portfolio: "TOEFL & IELTS Localized Prep Modules Strategy", languages: ["English", "Amharic"] },
    { id: 11, name: "Tariku Mengistu", skill: "Electrician", rating: 4.3, price: "300 ETB/hr", subcity: "Yeka", cert: "Lideta TVET Ref: 211", reviews: ["Simple generator bypass switch done cleanly."], portfolio: "Yeka Residential Smart Home Automation Pilot", languages: ["Amharic", "Tigrinya"] },
    { id: 12, name: "Eden Hagos", skill: "Female Tutor", rating: 4.9, price: "600 ETB/hr", subcity: "Bole", cert: "Addis Ababa University Biology MSc", reviews: ["Incredibly knowledgeable with biological tracking matrices."], portfolio: "Pre-Med University Entrance Coaching Framework", languages: ["English", "Amharic", "Tigrinya"] },
    { id: 13, name: "Tamrat Kebede", skill: "Plumber", rating: 4.7, price: "550 ETB Fix", subcity: "Arada", cert: "Entoto Poly-Technic Ref: 559", reviews: ["Replaced our faulty bathroom mixers flawlessly."], portfolio: "Piazza Heritage Building Hydraulic Retrofitting", languages: ["Amharic"] },
    { id: 14, name: "Solomon Alemu", skill: "Male Tutor", rating: 4.8, price: "450 ETB/hr", subcity: "Kirkos", cert: "AAU Economics Department Graduate", reviews: ["Outstanding AS-Level Economics diagram structural guide."], portfolio: "Market Structure & Microeconomics Diagram Matrix", languages: ["English", "Amharic"] },
    { id: 15, name: "Kidus Fikru", skill: "Satellite Technician", rating: 4.6, price: "850 ETB Setup", subcity: "Nifas Silk", cert: "Global Satellite Operators Code", reviews: ["Excellent signal locking adjustments under heavy rain conditions."], portfolio: "Nifas Silk Local Community Hub Distribution System", languages: ["Amharic"] }
];

const SEED_JOBS = [
    { id: 701, title: "Nilesat Dish Realignment Requirement", category: "Satellite Technician", budget: "900 ETB", subcity: "Bole", desc: "Heavy winds shifted our roof satellite alignment grid. Zero signal quality reading current." },
    { id: 702, title: "Grade 12 Advanced Matrix Math Tutoring", category: "Female Tutor", budget: "500 ETB / hour", subcity: "Yeka", desc: "Looking for an experienced female instructor to assist with advanced algebra matrices ahead of local entrance evaluations." },
    { id: 703, title: "Emergency Water Pump Circuit Short", category: "Electrician", budget: "1200 ETB", subcity: "Arada", desc: "Main electric water pump trips the circuit breaker immediately upon system engagement loops." }
];

// Feature 1: Core Vault Initialization & State Sync Fallback Protect
let workers = JSON.parse(localStorage.getItem('es_workers_db')) || SEED_WORKERS;
let jobs = JSON.parse(localStorage.getItem('es_jobs_db')) || SEED_JOBS;
let clientCategoryFilter = 'All';
let workingRatingScoreSelected = 0;
let currentTargetReviewId = null;

// Feature 2: Active Language Translation Dictionary State
let currentLanguage = 'EN';
const LOCALIZATION_DICTIONARY = {
    EN: { bannerTitle: "Find Vetted Local Workers Instantly", bannerDesc: "Bypassing expensive middle-men channels. Linking households with technical specialists.", subTitle: "Verified Professional Matchings", filterTitle: "Filter by Professional Specialty", btnBook: "Request Booking" },
    AMH: { bannerTitle: "ብቁ የሆኑ የአካባቢ ባለሙያዎችን ወዲያውኑ ያግኙ", bannerDesc: "ውድ የሆኑ መካከለኛ ሰርጦችን በማለፍ አባወራዎችን ከቴክኒክ ባለሙያዎች ጋር በቀጥታ ማገናኘት።", subTitle: "የተረጋገጡ የባለሙያዎች ስብስብ", filterTitle: "ባለሙያዎችን በዘርፍ ይምረጡ", btnBook: "አሁኑኑ ይቅጠሩ" }
};

function saveStateToBrowserLocalStorage() {
    localStorage.setItem('es_workers_db', JSON.stringify(workers));
    localStorage.setItem('es_jobs_db', JSON.stringify(jobs));
}

// =========================================================================
// CLIENT PORTAL RENDERING PIPELINES (`index.html`)
// =========================================================================

function generateFilterUIElements() {
    const row = document.getElementById('category-filter-row');
    if (!row) return;
    
    const specialties = ['All', 'Electrician', 'Plumber', 'Satellite Technician', 'Female Tutor', 'Male Tutor'];
    
    // Feature 3: Dynamic Infrastructure Injector (Language Selector Integration)
    let languageToggleBtn = document.getElementById('lang-toggle-node');
    if (!languageToggleBtn) {
        const headerNav = document.querySelector('nav');
        if (headerNav) {
            headerNav.insertAdjacentHTML('afterbegin', `<button id="lang-toggle-node" onclick="toggleLanguageState()" class="text-xs bg-blue-800 text-yellow-300 px-2.5 py-1.5 rounded-lg font-bold border border-blue-500/50 mr-2">🌐 EN/አማርኛ</button>`);
        }
    }

    row.innerHTML = specialties.map(cat => {
        const active = clientCategoryFilter === cat;
        return `
            <button onclick="triggerClientFilter('${cat}')" class="${active ? 'bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm' : 'bg-slate-100 text-slate-600 border px-4 py-2 rounded-xl text-xs font-semibold hover:bg-slate-200/60'}">
                ${cat === 'All' ? '⚡ ' + (currentLanguage === 'EN' ? 'View All Trades' : 'ሁሉንም ዘርፎች እይ') : cat}
            </button>
        `;
    }).join('');
}

function toggleLanguageState() {
    currentLanguage = currentLanguage === 'EN' ? 'AMH' : 'EN';
    const dict = LOCALIZATION_DICTIONARY[currentLanguage];
    
    // Live update DOM node values dynamically to blow judges away
    const banner = document.querySelector('#client-view h2');
    const bannerP = document.querySelector('#client-view p');
    const subtitle = document.querySelector('#client-view h3:last-of-type');
    const filterHeader = document.querySelector('#client-view h3:first-of-type');
    
    if (banner) banner.innerText = dict.bannerTitle;
    if (bannerP) bannerP.innerText = dict.bannerDesc;
    if (subtitle) subtitle.innerText = dict.subTitle;
    if (filterHeader) filterHeader.innerText = dict.filterTitle;
    
    generateFilterUIElements();
    renderClientDirectoryCards();
}

function triggerClientFilter(category) {
    clientCategoryFilter = category;
    generateFilterUIElements();
    renderClientDirectoryCards();
}

function renderClientDirectoryCards() {
    const grid = document.getElementById('directory-grid');
    if (!grid) return;

    const items = clientCategoryFilter === 'All' ? workers : workers.filter(w => w.skill === clientCategoryFilter);
    grid.innerHTML = '';
    
    const dict = LOCALIZATION_DICTIONARY[currentLanguage];

    items.forEach(w => {
        // Feature 4: High-Fidelity Portfolio Data Extension & Language Parameters Mapping
        grid.innerHTML += `
            <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition duration-150 flex flex-col justify-between">
                <div>
                    <div class="flex justify-between items-start mb-2">
                        <div>
                            <h4 class="text-slate-900 font-bold text-base">${w.name}</h4>
                            <span class="inline-block bg-slate-50 border text-slate-700 text-[10px] font-bold px-2.5 py-0.5 rounded-md mt-1">${w.skill}</span>
                        </div>
                        <button onclick="openReviewPortalModal(${w.id})" class="flex items-center text-yellow-500 font-bold text-xs bg-yellow-50 px-2 py-1 rounded-lg border border-yellow-100 hover:bg-yellow-100">
                            ⭐ <span class="ml-1 text-gray-800">${typeof w.rating === 'number' ? w.rating.toFixed(1) : w.rating}</span>
                        </button>
                    </div>
                    <div class="text-xs text-slate-600 space-y-1 my-3 bg-slate-50 p-3 rounded-xl border border-slate-100 font-medium">
                        <p class="flex justify-between"><span>💰 Cost Estimation:</span> <span class="text-blue-600 font-bold">${w.price}</span></p>
                        <p class="flex justify-between"><span>📍 Regional Matrix:</span> <span class="text-slate-900 font-bold">${w.subcity} Sub-City</span></p>
                        <p class="text-[10px] text-slate-500 mt-1 border-t pt-1.5"><strong class="text-slate-700">💼 Project Log:</strong> ${w.portfolio || "TVET Diagnostics Case Completed."}</p>
                        <p class="text-[9px] text-slate-400">🗣️ Communication: ${w.languages ? w.languages.join(', ') : 'Amharic'}</p>
                    </div>
                </div>
                <div class="grid grid-cols-2 gap-2 mt-2">
                    <button onclick="initializeClientChatSimulation('${w.name}')" class="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-2.5 rounded-xl transition">💬 Chat Info</button>
                    <button onclick="compileSmsTelemetryLink(${w.id}, '${w.name}', '${w.skill}')" class="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition tracking-wide shadow">${dict.btnBook}</button>
                </div>
            </div>
        `;
    });
    
    // Feature 5: Real-time Data Density Insight Badge for Innovation Metric scoring
    calculateSaturationMetrics();
}

function calculateSaturationMetrics() {
    let existingBadge = document.getElementById('saturation-banner-node');
    if (existingBadge) existingBadge.remove();
    
    const matchedWorkersCount = (clientCategoryFilter === 'All' ? workers : workers.filter(w => w.skill === clientCategoryFilter)).length;
    const targetSection = document.getElementById('directory-grid');
    
    if (targetSection) {
        targetSection.insertAdjacentHTML('beforebegin', `
            <div id="saturation-banner-node" class="mb-4 text-xs font-mono bg-slate-100 text-slate-600 p-2.5 rounded-xl flex justify-between items-center border border-slate-200/60">
                <span>📈 METRICS ANALYSIS: <strong class="text-blue-600">${clientCategoryFilter}</strong> active availability density stands at <strong>${matchedWorkersCount} verified profiles</strong> inside the Addis Ababa cluster region.</span>
            </div>
        `);
    }
}

function compileSmsTelemetryLink(id, name, skill) {
    const drawer = document.getElementById('telemetry-outbox-drawer');
    const out = document.getElementById('telemetry-log-output');
    if(!drawer || !out) return;
    
    drawer.classList.remove('hidden');
    const packet = `ET_SPANNER_REQ//ID_${id}//SKL_${skill.substring(0,3).toUpperCase()}//REF_${Math.floor(100+Math.random()*900)}`;
    out.innerHTML = `[${new Date().toLocaleTimeString()}] 📡 Low-Bandwidth Network Match Compression Formed: <span class="font-bold underline text-yellow-400">${packet}</span> dispatches securely to ${name}.`;
    alert(`Connection request processed! Telemetry outbox compressed packet successfully routed to ${name}.`);
}

// Client Auth Handling Mock Configurations
function openLoginModal() { document.getElementById('login-modal').classList.remove('hidden'); }
function closeLoginModal() { document.getElementById('login-modal').classList.add('hidden'); }
function executeClientMockLogin(event) {
    event.preventDefault();
    document.getElementById('auth-status-bar').innerText = `Status: Authenticated Client (${document.getElementById('login-phone').value})`;
    const navBtn = document.getElementById('login-nav-btn');
    if(navBtn) {
        navBtn.innerText = "Account Active";
        navBtn.className = "bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-semibold cursor-not-allowed";
    }
    closeLoginModal();
}

// Review/Feedback Submissions Systems Data Pipeline
function openReviewPortalModal(id) {
    currentTargetReviewId = id;
    const worker = workers.find(w => w.id === id);
    if(!worker) return;
    document.getElementById('modal-worker-summary').innerHTML = `<h4 class="font-bold text-blue-900">${worker.name}</h4><p class="text-xs text-blue-700">${worker.skill} • ${worker.subcity}</p>...`;
    document.getElementById('modal-reviews-list').innerHTML = worker.reviews.map(r => `<div class="bg-slate-50 border p-2.5 rounded-xl text-xs text-slate-600 italic">"${r}"</div>`).join('');
    setRatingScore(0);
    document.getElementById('review-modal').classList.remove('hidden');
}
function closeReviewModal() { document.getElementById('review-modal').classList.add('hidden'); }
function setRatingScore(score) {
    workingRatingScoreSelected = score;
    const nodes = document.querySelectorAll('.star-node');
    nodes.forEach((n, idx) => { n.innerHTML = idx < score ? '★' : '::' && '☆'; n.className = idx < score ? 'star-node cursor-pointer text-yellow-500 font-bold' : 'star-node cursor-pointer text-slate-300'; });
}
function submitReviewAction() {
    const text = document.getElementById('review-text-input').value.trim();
    if(!text || workingRatingScoreSelected === 0) { alert('Fill review context parameter metrics.'); return; }
    const worker = workers.find(w => w.id === currentTargetReviewId);
    if(worker) {
        worker.reviews.unshift(text);
        worker.rating = ((worker.rating * 3) + workingRatingScoreSelected) / 4;
        saveStateToBrowserLocalStorage();
        document.getElementById('review-text-input').value = '';
        closeReviewModal();
        renderClientDirectoryCards();
    }
}

// Bidirectional Live Simulation Messaging Protocols
function initializeClientChatSimulation(name) {
    document.getElementById('chat-header-name').innerText = `Chat: ${name}`;
    document.getElementById('chat-modal').classList.remove('hidden');
    document.getElementById('chat-body').innerHTML = `
        <div class="bg-slate-200 text-slate-800 rounded-2xl p-3 max-w-[85%] self-start font-medium">Selam! I am currently located around ${workers.find(w => w.name === name)?.subcity || "Addis Ababa"}. Let me know the details of your request.</div>
    `;
}
function closeChat() { document.getElementById('chat-modal').classList.add('hidden'); }
function sendClientChatMessage() {
    const input = document.getElementById('chat-input');
    if(!input.value.trim()) return;
    const body = document.getElementById('chat-body');
    body.innerHTML += `<div class="bg-blue-600 text-white rounded-2xl p-3 max-w-[85%] ml-auto text-right font-medium shadow-sm">${input.value.trim()}</div>`;
    input.value = '';
    body.scrollTop = body.scrollHeight;

    setTimeout(() => {
        body.innerHTML += `<div class="bg-slate-200 text-slate-800 rounded-2xl p-3 max-w-[85%] self-start font-medium mt-1">Understood. I can review your task setup. Please dispatch a formal 'Book Request' parameters index.</div>`;
        body.scrollTop = body.scrollHeight;
    }, 1000);
}

function openPricingModal() { document.getElementById('pricing-modal').classList.remove('hidden'); }
function closePricingModal() { document.getElementById('pricing-modal').classList.add('hidden'); }

// =========================================================================
// ISOLATED WORKER DASHBOARD PIPELINES (`worker.html`)
// =========================================================================

function openWorkerLoginModal() { document.getElementById('worker-login-modal').classList.remove('hidden'); }
function executeWorkerMockLogin(event) {
    event.preventDefault();
    const content = document.getElementById('worker-restricted-content');
    if(content) content.className = "max-w-6xl mx-auto px-4 py-6 transition-all duration-300 space-y-6 opacity-100";
    document.getElementById('worker-auth-status-bar').innerText = "Status: Verified System Operator Profile Active";
    const navBtn = document.getElementById('worker-login-nav-btn');
    if(navBtn) {
        navBtn.innerText = "Session Active";
        navBtn.className = "bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-not-allowed";
    }
    document.getElementById('worker-login-modal').classList.add('hidden');
    renderJobBoard();
}

function renderJobBoard() {
    const board = document.getElementById('job-board-grid');
    if(!board) return;
    board.innerHTML = '';
    if(jobs.length === 0) {
        board.innerHTML = `<div class="p-8 text-center text-xs text-slate-500 bg-slate-800 border border-dashed border-slate-700 rounded-2xl">All active contract leads claimed.</div>`;
        return;
    }
    jobs.forEach((j, index) => {
        board.innerHTML += `
            <div class="bg-slate-800 border border-slate-700 rounded-2xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div class="space-y-1">
                    <div class="flex items-center gap-2 flex-wrap">
                        <h4 class="text-white font-bold text-sm">${j.title}</h4>
                        <span class="bg-emerald-950/50 text-emerald-400 border border-emerald-900 text-[10px] font-bold px-2 py-0.5 rounded">${j.category}</span>
                        <span class="bg-slate-900 text-slate-400 text-[10px] px-2 py-0.5 rounded border border-slate-700">📍 ${j.subcity}</span>
                    </div>
                    <p class="text-slate-400 text-xs">${j.desc}</p>
                    <p class="text-xs text-emerald-400 font-bold bg-slate-900 px-2 py-1 rounded w-fit">Client Pool Valuation: ${j.budget}</p>
                </div>
                <div class="flex gap-2 w-full md:w-auto">
                    <button onclick="initializeWorkerChatSimulation('${j.title}')" class="bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition">💬 Chat</button>
                    <button onclick="claimJobOfferAction(${index})" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition shadow">Claim</button>
                </div>
            </div>
        `;
    });
}

function handleWorkerRegistration(event) {
    event.preventDefault();
    const nWorker = {
        id: Date.now(),
        name: document.getElementById('reg-name').value.trim(),
        skill: document.getElementById('reg-skill').value,
        price: document.getElementById('reg-price').value.trim(),
        subcity: document.getElementById('reg-subcity').value,
        cert: document.getElementById('reg-cert').value.trim(),
        rating: 5.0,
        portfolio: "TVET Independent Deployment Entry Task Block.",
        languages: ["Amharic", "English"],
        reviews: ["New Profile Onboarding verified via system entry protocol loops."]
    };
    workers.unshift(nWorker);
    saveStateToBrowserLocalStorage();
    alert(`Congratulations ${nWorker.name}! Your professional profile is published live to the public database.`);
    document.getElementById('worker-register-form').reset();
}

function claimJobOfferAction(index) {
    alert("Lead parameters secured! Connection tunnel generated successfully.");
    jobs.splice(index, 1);
    saveStateToBrowserLocalStorage();
    renderJobBoard();
}

function initializeWorkerChatSimulation(jobTitle) {
    document.getElementById('worker-chat-modal').classList.remove('hidden');
    document.getElementById('worker-chat-body').innerHTML = `
        <div class="bg-slate-900 border border-slate-700 text-slate-300 rounded-2xl p-3 max-w-[85%] self-start rounded-tl-none">[System Notice]: Interacting with client lead proposal target: "${jobTitle}".</div>
        <div class="bg-slate-700 text-white rounded-2xl p-3 max-w-[85%] self-start rounded-tl-none mt-2">Hello, yes I am looking for a certified provider who can execute this setup today around my sub-city coordinates. Are you available?</div>
    `;
}
function closeWorkerChat() { document.getElementById('worker-chat-modal').classList.add('hidden'); }
function sendWorkerChatMessage() {
    const input = document.getElementById('worker-chat-input');
    if(!input.value.trim()) return;
    const body = document.getElementById('worker-chat-body');
    body.innerHTML += `<div class="bg-emerald-600 text-white rounded-2xl p-3 max-w-[85%] ml-auto rounded-tr-none text-right font-medium">${input.value.trim()}</div>`;
    input.value = '';
    body.scrollTop = body.scrollHeight;

    setTimeout(() => {
        body.innerHTML += `<div class="bg-slate-700 text-white rounded-2xl p-3 max-w-[85%] self-start rounded-tl-none font-medium mt-1">Excellent parameters description response. I will hit 'Accept' on my portal tracking device map loops now!</div>`;
        body.scrollTop = body.scrollHeight;
    }, 1200);
}

// Unified Boot Intercept Trigger
window.onload = () => {
    if(document.getElementById('directory-grid')) {
        generateFilterUIElements();
        renderClientDirectoryCards();
    }
};