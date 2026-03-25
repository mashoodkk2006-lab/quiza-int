// --- Data ---
const categories = [
    { id: 'cs', name: 'Computer Science', desc: 'Algorithms, Data Structures & Tech' },
    { id: 'chem', name: 'Chemistry', desc: 'Elements, Reactions & Compounds' },
    { id: 'math', name: 'Maths', desc: 'Equations, Algebra & Calculus' },
    { id: 'eng', name: 'English', desc: 'Grammar, Literature & Vocabulary' },
    { id: 'hist', name: 'History', desc: 'World Events & Eras' },
    { id: 'ca', name: 'Current Affairs', desc: 'Global News & Updates' },
    { id: 'sport', name: 'Sports', desc: 'Athletics, Rules & Records' },
    { id: 'pol', name: 'Politics', desc: 'Governance & Systems' },
    { id: 'gk', name: 'General Knowledge', desc: 'Trivia & Facts' },
    { id: 'movies', name: 'Movies', desc: 'Films, Directors & Awards' }
];

const gkQuestions = [
    { id: 1, text: "What is the capital of Australia?", options: ["a) Sydney", "b) Melbourne", "c) Canberra", "d) Perth"] },
    { id: 2, text: "Who wrote Romeo and Juliet?", options: ["a) Charles Dickens", "b) William Shakespeare", "c) Jane Austen", "d) Mark Twain"] },
    { id: 3, text: "Which is the largest planet in our solar system?", options: ["a) Earth", "b) Mars", "c) Jupiter", "d) Saturn"] },
    { id: 4, text: "In which year did World War II end?", options: ["a) 1942", "b) 1945", "c) 1939", "d) 1950"] },
    { id: 5, text: "What is the chemical symbol for gold?", options: ["a) Ag", "b) Au", "c) Gd", "d) Go"] },
    { id: 6, text: "Who is known as the “Missile Man of India”?", options: ["a) Vikram Sarabhai", "b) Homi Bhabha", "c) A.P.J. Abdul Kalam", "d) C.V. Raman"] },
    { id: 7, text: "Which is the longest river in the world?", options: ["a) Amazon", "b) Nile", "c) Ganga", "d) Yangtze"] },
    { id: 8, text: "What is the currency of Japan?", options: ["a) Won", "b) Dollar", "c) Yen", "d) Peso"] },
    { id: 9, text: "Which continent is called the “Dark Continent”?", options: ["a) Asia", "b) Africa", "c) Europe", "d) Australia"] },
    { id: 10, text: "Who painted the Mona Lisa?", options: ["a) Pablo Picasso", "b) Vincent van Gogh", "c) Leonardo da Vinci", "d) Michelangelo"] }
];

const historyQuestions = [
    { id: 1, text: "Who discovered America in 1492?" },
    { id: 2, text: "What ship famously sank in 1912?" },
    { id: 3, text: "Who was the first President of the USA?" },
    { id: 4, text: "Who was the leader of Germany during World War II?" },
    { id: 5, text: "Which country gifted the Statue of Liberty to the USA?" },
    { id: 6, text: "Which country was formerly known as Persia?" },
    { id: 7, text: "Which explorer reached India by sea in 1498?" },
    { id: 8, text: "Which Indian leader is called the “Iron Man of India”?" },
    { id: 9, text: "Which Indus Valley city is known for its Great Bath?" },
    { id: 10, text: "Who unified Germany in 1871?" }
];

const sportsQuestions = [
    { id: 1, text: "Who won the F1 2025 championship?" },
    { id: 2, text: "What is the world record time for men’s 100m sprint?" },
    { id: 3, text: "Which country won the first FIFA World Cup (1930)?" },
    { id: 4, text: "Who was India’s first Olympic gold medalist (individual)?" },
    { id: 5, text: "Which team won the IPL 2010 title?" },
    { id: 6, text: "Who won the US Open women’s singles title in 2025?" },
    { id: 7, text: "Which country won the Olympic football gold medal in 2008?" },
    { id: 8, text: "How many Olympic gold medals has India won in hockey?" },
    { id: 9, text: "Who holds the record for most goals in international football?" },
    { id: 10, text: "Who won the FIFA World Cup 2018?" }
];

const currentAffairsQuestions = [
    { id: 1, text: "Which port in Kerala is developed as India’s first transshipment port?" },
    { id: 2, text: "Which district in Kerala is known for the Silent Valley National Park?" },
    { id: 3, text: "Which Indian state launched the ‘K-FON’ internet project?" },
    { id: 4, text: "Which wildlife sanctuary in Kerala is famous for Nilgiri Tahr?" },
    { id: 5, text: "Which Kerala district has the highest literacy rate?" },
    { id: 6, text: "Which Kerala city is known as the “Queen of the Arabian Sea”?" },
    { id: 7, text: "Which is the first eco-tourism project in Kerala?" },
    { id: 8, text: "Which city is known as the cultural capital of Kerala?" },
    { id: 9, text: "Which Kerala initiative aims to make the state fully digital in governance and services?" },
    { id: 10, text: "Which is the first fully solar-powered airport in the world located in Kerala?" }
];

const chemistryQuestions = [
    { id: 1, text: "Who is known as the father of modern chemistry?" },
    { id: 2, text: "Which element is represented by the symbol “K”?" },
    { id: 3, text: "What is the chemical formula of methane?" },
    { id: 4, text: "What is the atomic number of Carbon?" },
    { id: 5, text: "Which is the first element in the periodic table?" },
    { id: 6, text: "What type of bond is formed by transfer of electrons?" },
    { id: 7, text: "What is the chemical formula of carbon dioxide?" },
    { id: 8, text: "What is the common name of H₂SO₄?" },
    { id: 9, text: "Which metal is liquid at room temperature?" },
    { id: 10, text: "Which gas is most abundant in Earth’s atmosphere?" }
];

const computerScienceQuestions = [
    { id: 1, text: "What is the binary equivalent of the decimal number 10?" },
    { id: 2, text: "Which data structure uses the principle of FIFO (First In, First Out)?" },
    { id: 3, text: "What does HTTP stand for?" },
    { id: 4, text: "Which component is responsible for storing temporary data while a program is running?" },
    { id: 5, text: "What is the full form of IP in networking?" },
    { id: 6, text: "What does URL stand for?" },
    { id: 7, text: "Which number system is commonly used in computers to represent memory addresses?" },
    { id: 8, text: "What is the smallest unit of data in a computer?" },
    { id: 9, text: "What does WWW stand for?" },
    { id: 10, text: "Which protocol is used to send emails?" }
];

const mathsQuestions = [
    { id: 1, text: "A number is increased by 25% and becomes 125. What was the original number?" },
    { id: 2, text: "Find the value of:\n2³ + 3² × 4" },
    { id: 3, text: "The perimeter of a rectangle is 60 cm. If its length is 20 cm, what is its width?" },
    { id: 4, text: "If the ratio of two numbers is 3:5 and their sum is 64, find the numbers." },
    { id: 5, text: "Find the simple interest on ₹2000 at 5% per annum for 3 years." },
    { id: 6, text: "A train travels 60 km in 1 hour. How far will it travel in 2 hours 30 minutes at the same speed?" },
    { id: 7, text: "If (2/x) = (1/3), find the value of x" },
    { id: 8, text: "Find the missing number in the sequence:\n2, 6, 12, 20, ___" },
    { id: 9, text: "Solve:\n4x - 7 = 21" },
    { id: 10, text: "A shop gives a discount of 10% on a ₹500 item. What is the final price?" }
];

const politicsQuestions = [
    { id: 1, text: "Which Chief Minister of Kerala led the first democratically elected communist government in the world through parliamentary elections in 1957?" },
    { id: 2, text: "Which political movement in Kerala during 1959 led to the dismissal of the communist government by the central government?" },
    { id: 3, text: "Who was the first Governor of Kerala after the state was formed in 1956?" },
    { id: 4, text: "Which Kerala leader served as the Speaker of the Lok Sabha from 2004 to 2009?" },
    { id: 5, text: "Which Kerala Chief Minister introduced major land reform policies that transformed agrarian relations in the state?" },
    { id: 6, text: "Which Kerala politician became the Vice President of India before becoming President?" },
    { id: 7, text: "Which political alliance in Kerala is mainly led by the Indian National Congress?" },
    { id: 8, text: "Which Kerala political party was founded by K. M. George in 1964?" },
    { id: 9, text: "Who is the longest-serving Chief Minister in Kerala’s history (in total tenure)?" },
    { id: 10, text: "Which Kerala politician served as India’s Defence Minister between 2006 and 2014?" }
];

const englishQuestions = [
    { id: 1, text: "Choose the correct past tense:\nShe ___ a letter yesterday.", options: ["a) write", "b) writes", "c) wrote", "d) writing"] },
    { id: 2, text: "Identify the noun:", options: ["a) Run", "b) Quickly", "c) Happiness", "d) Blue"] },
    { id: 3, text: "Which literary period is William Shakespeare associated with?", options: ["a) Victorian Age", "b) Romantic Age", "c) Elizabethan Age", "d) Modern Age"] },
    { id: 4, text: "The Jungle Book was written by:", options: ["a) Rudyard Kipling", "b) Lewis Carroll", "c) Roald Dahl", "d) J.K. Rowling"] },
    { id: 5, text: "Harry Potter and the Philosopher’s Stone was written by:", options: ["a) J.R.R. Tolkien", "b) J.K. Rowling", "c) C.S. Lewis", "d) Suzanne Collins"] },
    { id: 6, text: "Who wrote Oliver Twist?", options: ["a) Charles Dickens", "b) George Orwell", "c) Jane Austen", "d) Oscar Wilde"] },
    { id: 7, text: "Who is known as a famous English playwright?", options: ["a) William Shakespeare", "b) Albert Einstein", "c) Isaac Newton", "d) Stephen Hawking"] },
    { id: 8, text: "Who wrote The Jungle Book?", options: ["a) Rudyard Kipling", "b) Roald Dahl", "c) J.K. Rowling", "d) Enid Blyton"] },
    { id: 9, text: "She is one of the best students who ___ passed the exam.", options: ["a) has", "b) have", "c) is", "d) was"] },
    { id: 10, text: "I look forward to ___ you.", options: ["a) meet", "b) meeting", "c) met", "d) meets"] }
];

const moviesQuestions = [
    { id: 1, text: "Which film won Best Picture at the Oscars in 1998?" },
    { id: 2, text: "Which Indian film won an Oscar for Best Original Song in 2023?" },
    { id: 3, text: "Which film won the most Oscars in a single ceremony (11 awards)?" },
    { id: 4, text: "Which movie series features the character Harry Potter?" },
    { id: 5, text: "Who is the main villain in The Dark Knight?" },
    { id: 6, text: "Which animated movie features a talking snowman named Olaf?" },
    { id: 7, text: "Who directed the movie Premam?" },
    { id: 8, text: "Which Malayalam movie won India’s first Golden Palm at Cannes?" },
    { id: 9, text: "Which Indian composer won an Oscar for Slumdog Millionaire?" },
    { id: 10, text: "Which Malayalam movie is inspired by Shakespeare’s Othello?" }
];

const getQuestionsForCategory = (categoryName) => {
    if (categoryName === 'General Knowledge') {
        return gkQuestions;
    }
    if (categoryName === 'History') {
        return historyQuestions;
    }
    if (categoryName === 'Sports') {
        return sportsQuestions;
    }
    if (categoryName === 'Current Affairs') {
        return currentAffairsQuestions;
    }
    if (categoryName === 'Chemistry') {
        return chemistryQuestions;
    }
    if (categoryName === 'Computer Science') {
        return computerScienceQuestions;
    }
    if (categoryName === 'Maths') {
        return mathsQuestions;
    }
    if (categoryName === 'Politics') {
        return politicsQuestions;
    }
    if (categoryName === 'English') {
        return englishQuestions;
    }
    if (categoryName === 'Movies') {
        return moviesQuestions;
    }
    return Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        text: `This is a sample question ${i + 1} for ${categoryName}. It demonstrates the layout of questions in the UI.`,
        options: []
    }));
};

// --- DOM Elements ---
const loadingScreen = document.getElementById('loading-screen');
const appContainer = document.getElementById('app');
const homeView = document.getElementById('home-view');
const categoryView = document.getElementById('category-view');
const categoriesGrid = document.getElementById('categories-grid');
const currentCategoryTitle = document.getElementById('current-category-title');
const questionsList = document.getElementById('questions-list');
const backBtn = document.getElementById('back-btn');
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

// Modal Elements
const modalOverlay = document.getElementById('question-modal');
const modalCloseBtn = document.getElementById('modal-close');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const modalOptions = document.getElementById('modal-options');

// --- Canvas Particles ---
let particlesArray = [];
const mouse = { x: null, y: null };

window.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
});

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        // Red hue
        this.color = `rgba(255, ${Math.random() * 50}, ${Math.random() * 50}, ${Math.random() * 0.8 + 0.2})`;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Wrap around
        if (this.x > canvas.width) this.x = 0;
        else if (this.x < 0) this.x = canvas.width;
        
        if (this.y > canvas.height) this.y = 0;
        else if (this.y < 0) this.y = canvas.height;
        
        // Interactive glow
        if (mouse.x != null && mouse.y != null) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 120) {
                this.size = 2.5;
            } else if (this.size > 1 && distance > 120) {
                this.size -= 0.05;
            }
        }
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
        
        // Glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ff2a2a';
    }
}

function initParticles() {
    particlesArray = [];
    // Calculate relative to screen size
    const numberOfParticles = (canvas.width * canvas.height) / 8000;
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// --- App Logic ---
function initApp() {
    renderCategories();
    
    // Simulate loading for 2.5 seconds
    setTimeout(() => {
        // Fade out loader
        loadingScreen.classList.add('fade-out');
        
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            loadingScreen.classList.remove('active', 'fade-out');
            
            // Show main app
            appContainer.classList.remove('hidden');
            appContainer.classList.add('fade-in');
        }, 1000); // Wait for fade out animation
        
    }, 2500);
}

function renderCategories() {
    categoriesGrid.innerHTML = '';
    categories.forEach(cat => {
        const card = document.createElement('div');
        card.className = 'category-card';
        card.innerHTML = `
            <h3>${cat.name}</h3>
            <p>${cat.desc}</p>
        `;
        card.addEventListener('click', () => openCategory(cat));
        categoriesGrid.appendChild(card);
    });
}

function openCategory(category) {
    // Fade out home grid
    homeView.classList.add('fade-out');
    
    setTimeout(() => {
        homeView.classList.add('hidden');
        homeView.classList.remove('fade-out');
        
        // Update data
        currentCategoryTitle.textContent = category.name;
        renderQuestions(category.name);
        
        // Show category view
        categoryView.classList.remove('hidden');
        categoryView.classList.add('fade-in');
        
        setTimeout(() => {
            categoryView.classList.remove('fade-in');
        }, 1000);
        
    }, 300); // Fast transition
}

function renderQuestions(categoryName) {
    const questions = getQuestionsForCategory(categoryName);
    questionsList.innerHTML = '';
    
    questions.forEach((q, index) => {
        const qBtn = document.createElement('button');
        qBtn.className = 'question-btn';
        // Add staggered animation delay
        qBtn.style.animation = `fadeIn 0.5s ease forwards ${index * 0.05}s`;
        qBtn.style.opacity = '0';
        
        qBtn.textContent = `Question ${q.id}`;
        
        qBtn.addEventListener('click', () => openModal(q));
        
        questionsList.appendChild(qBtn);
    });
}

// --- Modal Logic ---
function openModal(question) {
    modalTitle.textContent = `Question ${question.id}`;
    modalText.textContent = question.text;
    
    // Render options
    modalOptions.innerHTML = '';
    if (question.options && question.options.length > 0) {
        question.options.forEach(opt => {
            const optDiv = document.createElement('div');
            optDiv.className = 'modal-option';
            optDiv.textContent = opt;
            modalOptions.appendChild(optDiv);
        });
    }
    
    modalOverlay.classList.remove('hidden');
    // small delay to allow display block to apply before opacity transitions
    setTimeout(() => {
        modalOverlay.classList.add('active');
    }, 10);
}

function closeModal() {
    modalOverlay.classList.remove('active');
    setTimeout(() => {
        modalOverlay.classList.add('hidden');
    }, 300); // match css transition
}

function closeCategory() {
    // Fade out category view
    categoryView.classList.add('fade-out');
    
    setTimeout(() => {
        categoryView.classList.add('hidden');
        categoryView.classList.remove('fade-out');
        
        // Show home view
        homeView.classList.remove('hidden');
        homeView.classList.add('fade-in');
        
        setTimeout(() => {
            homeView.classList.remove('fade-in');
        }, 1000);
        
    }, 300);
}

// Event Listeners
backBtn.addEventListener('click', closeCategory);

modalCloseBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

// Document ready
document.addEventListener('DOMContentLoaded', initApp);
