// Sample data for games
const gamesData = [
    {
        id: 1,
        title: "Memory Match: Study Terms",
        category: "Memory",
        description: "Test your memory by matching study-related terms and definitions.",
        image: "https://images.unsplash.com/photo-1596496050827-8298e9ad6c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
        id: 2,
        title: "Quick Quiz Challenge",
        category: "Quiz",
        description: "Answer multiple-choice questions on various academic subjects against the clock.",
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80"
    },
    {
        id: 3,
        title: "Speed Typing Tutor",
        category: "Typing",
        description: "Improve your typing speed and accuracy with academic texts.",
        image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
        id: 4,
        title: "Budget Builder",
        category: "Simulation",
        description: "Learn to manage your student budget with this interactive simulation.",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1011&q=80"
    },
    {
        id: 5,
        title: "Time Management Puzzle",
        category: "Puzzle",
        description: "Arrange your daily schedule to maximize productivity and balance.",
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1139&q=80"
    },
    {
        id: 6,
        title: "Vocabulary Builder",
        category: "Word Game",
        description: "Expand your academic vocabulary with this engaging word game.",
        image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1073&q=80"
    }
];

// Sample data for articles
const articlesData = [
    {
        id: 1,
        title: "10 Study Hacks That Actually Work",
        category: "Study Tips",
        excerpt: "Discover evidence-based techniques to maximize your study efficiency and retention.",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        author: "Sarah Johnson",
        date: "Dec 10, 2023"
    },
    {
        id: 2,
        title: "How to Create the Perfect Study Schedule",
        category: "Productivity",
        excerpt: "Learn how to build a study schedule that actually works with your lifestyle and commitments.",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1172&q=80",
        author: "Michael Chen",
        date: "Dec 5, 2023"
    },
    {
        id: 3,
        title: "Budget-Friendly Meal Prep for Students",
        category: "Money Saving",
        excerpt: "Nutritious, easy-to-make meals that require minimal kitchen equipment and budget.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        author: "Emma Rodriguez",
        date: "Nov 28, 2023"
    },
    {
        id: 4,
        title: "The Pomodoro Technique Explained",
        category: "Productivity",
        excerpt: "How to use the Pomodoro technique to boost focus and prevent burnout during study sessions.",
        image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1168&q=80",
        author: "David Kim",
        date: "Nov 22, 2023"
    },
    {
        id: 5,
        title: "Maximizing Small Dorm Spaces",
        category: "Dorm Life",
        excerpt: "Creative solutions to transform your small dorm room into an organized, functional living area.",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1158&q=80",
        author: "Lisa Wang",
        date: "Nov 15, 2023"
    },
    {
        id: 6,
        title: "Balancing Social Life and Academics",
        category: "Wellness",
        excerpt: "Strategies to maintain a healthy social life while excelling in your academic pursuits.",
        image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        author: "Alex Turner",
        date: "Nov 8, 2023"
    }
];

// Sample data for reviews
const reviewsData = [
    {
        id: 1,
        rating: 5,
        text: "StudentLifeHub helped me raise my GPA from 2.8 to 3.5 in just one semester. The study planner and timer were game-changers for my productivity.",
        name: "Taylor Johnson",
        role: "Biology Major, University of Michigan"
    },
    {
        id: 2,
        rating: 5,
        text: "I saved over $1,200 last year using the budget tracker. Now I can afford to travel during breaks without stressing about finances.",
        name: "Alex Kim",
        role: "Engineering Student, UCLA"
    },
    {
        id: 3,
        rating: 4,
        text: "The time management strategies gave me back 10+ hours per week. I'm acing my classes while still having a social life.",
        name: "Maya Patel",
        role: "Business Major, NYU"
    },
    {
        id: 4,
        rating: 5,
        text: "The interactive games make studying actually enjoyable. I've learned more in a week with StudentLifeHub than in a month of traditional studying.",
        name: "Jordan Lee",
        role: "Computer Science, Stanford"
    },
    {
        id: 5,
        rating: 5,
        text: "As an international student, the vocabulary builder game has been invaluable for improving my academic English skills.",
        name: "Wei Zhang",
        role: "International Student, MIT"
    },
    {
        id: 6,
        rating: 4,
        text: "The community features helped me connect with study partners in my major. We've been acing our exams together ever since!",
        name: "Sofia Rodriguez",
        role: "Psychology Major, UC Berkeley"
    }
];

// DOM Elements
const gamesGrid = document.getElementById('gamesGrid');
const articlesGrid = document.getElementById('articlesGrid');
const reviewsGrid = document.getElementById('reviewsGrid');
const gameModal = document.getElementById('gameModal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const gameContainer = document.getElementById('gameContainer');
const closeModal = document.getElementById('closeModal');
const restartGame = document.getElementById('restartGame');
const hamburger = document.getElementById('hamburger');
const headerNav = document.getElementById('headerNav');
const header = document.getElementById('header');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderGames();
    renderArticles();
    renderReviews();
    setupEventListeners();
});

// Render games to the page
function renderGames() {
    gamesGrid.innerHTML = '';
    
    gamesData.forEach(game => {
        const gameCard = document.createElement('div');
        gameCard.className = 'game-card';
        gameCard.innerHTML = `
            <img src="${game.image}" alt="${game.title}" class="game-card__image">
            <div class="game-card__content">
                <div class="game-card__category">${game.category}</div>
                <h3 class="game-card__title">${game.title}</h3>
                <p class="game-card__description">${game.description}</p>
                <div class="game-card__meta">
                    <div class="game-card__play-btn" data-game-id="${game.id}">
                        <i class="fas fa-play-circle"></i>
                        Play Now
                    </div>
                </div>
            </div>
        `;
        
        gamesGrid.appendChild(gameCard);
    });
}

// Render articles to the page
function renderArticles() {
    articlesGrid.innerHTML = '';
    
    articlesData.forEach(article => {
        const articleCard = document.createElement('div');
        articleCard.className = 'article-card';
        articleCard.innerHTML = `
            <img src="${article.image}" alt="${article.title}" class="article-card__image">
            <div class="article-card__content">
                <div class="article-card__category">${article.category}</div>
                <h3 class="article-card__title">${article.title}</h3>
                <p class="article-card__excerpt">${article.excerpt}</p>
                <div class="article-card__meta">
                    <div class="article-card__author">
                        <div class="article-card__author-avatar">${article.author.split(' ').map(n => n[0]).join('')}</div>
                        <span>${article.author}</span>
                    </div>
                    <div class="article-card__date">${article.date}</div>
                </div>
            </div>
        `;
        
        articlesGrid.appendChild(articleCard);
    });
}

// Render reviews to the page
function renderReviews() {
    reviewsGrid.innerHTML = '';
    
    reviewsData.forEach(review => {
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card';
        
        // Generate star rating
        let stars = '';
        for (let i = 0; i < 5; i++) {
            if (i < review.rating) {
                stars += '<i class="fas fa-star"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        
        reviewCard.innerHTML = `
            <div class="review-card__rating">${stars}</div>
            <p class="review-card__text">"${review.text}"</p>
            <div class="review-card__author">
                <div class="review-card__avatar">${review.name.split(' ').map(n => n[0]).join('')}</div>
                <div class="review-card__info">
                    <div class="review-card__name">${review.name}</div>
                    <div class="review-card__role">${review.role}</div>
                </div>
            </div>
        `;
        
        reviewsGrid.appendChild(reviewCard);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Game play buttons
    document.querySelectorAll('.game-card__play-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const gameId = parseInt(this.getAttribute('data-game-id'));
            openGameModal(gameId);
        });
    });

    // Modal controls
    closeModal.addEventListener('click', closeGameModal);
    restartGame.addEventListener('click', restartCurrentGame);
    
    // Close modal when clicking outside
    gameModal.addEventListener('click', function(e) {
        if (e.target === gameModal) {
            closeGameModal();
        }
    });

    // Mobile navigation
    hamburger.addEventListener('click', toggleMobileNav);
    
    // Close mobile nav when clicking on a link
    document.querySelectorAll('.header__nav-link, .header__cta').forEach(link => {
        link.addEventListener('click', () => {
            headerNav.classList.remove('header__nav--open');
            hamburger.classList.remove('active');
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Email subscription form
    document.getElementById('subscribeForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('emailInput').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailRegex.test(email)) {
            alert('Thanks for subscribing! Check your email to confirm your account.');
            this.reset();
        } else {
            alert('Please enter a valid email address.');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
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
            }
        });
    });
}

// Open game modal
function openGameModal(gameId) {
    const game = gamesData.find(g => g.id === gameId);
    if (!game) return;
    
    modalTitle.textContent = game.title;
    modalDescription.textContent = game.description;
    
    // Load appropriate game based on category
    switch(game.category) {
        case 'Memory':
            loadMemoryGame();
            break;
        case 'Quiz':
            loadQuizGame();
            break;
        case 'Typing':
            loadTypingGame();
            break;
        default:
            gameContainer.innerHTML = `<p>This game is coming soon!</p>`;
    }
    
    gameModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Close game modal
function closeGameModal() {
    gameModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Restart current game
function restartCurrentGame() {
    // This would restart the current game based on what's loaded
    // For simplicity, we'll just reload the same game type
    const gameTitle = modalTitle.textContent;
    const game = gamesData.find(g => g.title === gameTitle);
    if (game) {
        openGameModal(game.id);
    }
}

// Toggle mobile navigation
function toggleMobileNav() {
    headerNav.classList.toggle('header__nav--open');
    hamburger.classList.toggle('active');
}

// Memory Game
function loadMemoryGame() {
    const cards = ['A', 'B', 'C', 'D', 'E', 'F', 'A', 'B', 'C', 'D', 'E', 'F'];
    let flippedCards = [];
    let matchedPairs = 0;
    
    // Shuffle cards
    cards.sort(() => Math.random() - 0.5);
    
    gameContainer.innerHTML = `
        <div class="memory-game" id="memoryGame">
            ${cards.map((card, index) => `
                <div class="memory-card" data-card="${card}" data-index="${index}">
                    ?
                </div>
            `).join('')}
        </div>
        <div class="game-stats" style="margin-top: 20px; text-align: center;">
            <p>Matches: <span id="matchCount">0</span>/6</p>
        </div>
    `;
    
    const memoryCards = document.querySelectorAll('.memory-card');
    const matchCount = document.getElementById('matchCount');
    
    memoryCards.forEach(card => {
        card.addEventListener('click', function() {
            if (flippedCards.length < 2 && !this.classList.contains('flipped') && !this.classList.contains('matched')) {
                this.classList.add('flipped');
                this.textContent = this.getAttribute('data-card');
                flippedCards.push(this);
                
                if (flippedCards.length === 2) {
                    const [card1, card2] = flippedCards;
                    
                    if (card1.getAttribute('data-card') === card2.getAttribute('data-card')) {
                        card1.classList.add('matched');
                        card2.classList.add('matched');
                        matchedPairs++;
                        matchCount.textContent = matchedPairs;
                        flippedCards = [];
                        
                        if (matchedPairs === 6) {
                            setTimeout(() => {
                                alert('Congratulations! You matched all pairs!');
                            }, 500);
                        }
                    } else {
                        setTimeout(() => {
                            card1.classList.remove('flipped');
                            card2.classList.remove('flipped');
                            card1.textContent = '?';
                            card2.textContent = '?';
                            flippedCards = [];
                        }, 1000);
                    }
                }
            }
        });
    });
}

// Quiz Game
function loadQuizGame() {
    const questions = [
        {
            question: "What is the capital of France?",
            options: ["London", "Berlin", "Paris", "Madrid"],
            correct: 2
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            correct: 1
        },
        {
            question: "What is the chemical symbol for gold?",
            options: ["Go", "Gd", "Au", "Ag"],
            correct: 2
        }
    ];
    
    let currentQuestion = 0;
    let score = 0;
    
    function showQuestion() {
        const question = questions[currentQuestion];
        gameContainer.innerHTML = `
            <div class="quiz-container">
                <div class="quiz-question">${question.question}</div>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <div class="quiz-option" data-index="${index}">${option}</div>
                    `).join('')}
                </div>
                <div class="quiz-result" id="quizResult"></div>
            </div>
        `;
        
        const options = document.querySelectorAll('.quiz-option');
        const quizResult = document.getElementById('quizResult');
        
        options.forEach(option => {
            option.addEventListener('click', function() {
                const selectedIndex = parseInt(this.getAttribute('data-index'));
                
                // Highlight selected option
                options.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                
                // Check if answer is correct
                if (selectedIndex === question.correct) {
                    quizResult.textContent = "Correct!";
                    quizResult.style.color = "var(--secondary-color)";
                    score++;
                } else {
                    quizResult.textContent = "Incorrect!";
                    quizResult.style.color = "var(--danger-color)";
                }
                
                // Move to next question after a delay
                setTimeout(() => {
                    currentQuestion++;
                    if (currentQuestion < questions.length) {
                        showQuestion();
                    } else {
                        gameContainer.innerHTML = `
                            <div class="quiz-container">
                                <div class="quiz-question">Quiz Complete!</div>
                                <div class="quiz-result">Your score: ${score}/${questions.length}</div>
                            </div>
                        `;
                    }
                }, 1500);
            });
        });
    }
    
    showQuestion();
}

// Typing Game
function loadTypingGame() {
    const texts = [
        "The quick brown fox jumps over the lazy dog. This sentence contains all the letters in the English alphabet.",
        "Programming is the process of creating a set of instructions that tell a computer how to perform a task.",
        "Education is the most powerful weapon which you can use to change the world. - Nelson Mandela"
    ];
    
    const randomText = texts[Math.floor(Math.random() * texts.length)];
    let startTime, endTime;
    let timerInterval;
    
    gameContainer.innerHTML = `
        <div class="typing-game">
            <div class="typing-text" id="typingText">${randomText}</div>
            <textarea class="typing-input" id="typingInput" placeholder="Start typing here..." rows="4"></textarea>
            <div class="typing-stats">
                <span>Time: <span id="typingTime">0</span>s</span>
                <span>Speed: <span id="typingSpeed">0</span> WPM</span>
                <span>Accuracy: <span id="typingAccuracy">0</span>%</span>
            </div>
        </div>
    `;
    
    const typingInput = document.getElementById('typingInput');
    const typingTime = document.getElementById('typingTime');
    const typingSpeed = document.getElementById('typingSpeed');
    const typingAccuracy = document.getElementById('typingAccuracy');
    const typingText = document.getElementById('typingText');
    
    let timeElapsed = 0;
    
    typingInput.addEventListener('focus', function() {
        startTime = new Date();
        timerInterval = setInterval(() => {
            timeElapsed++;
            typingTime.textContent = timeElapsed;
            
            // Calculate WPM
            const wordsTyped = typingInput.value.trim().split(/\s+/).length;
            const wpm = Math.round((wordsTyped / timeElapsed) * 60);
            typingSpeed.textContent = wpm;
            
            // Calculate accuracy
            const originalWords = randomText.split('');
            const typedWords = typingInput.value.split('');
            let correctChars = 0;
            
            for (let i = 0; i < typedWords.length; i++) {
                if (i < originalWords.length && typedWords[i] === originalWords[i]) {
                    correctChars++;
                }
            }
            
            const accuracy = Math.round((correctChars / originalWords.length) * 100);
            typingAccuracy.textContent = accuracy;
        }, 1000);
    });
    
    typingInput.addEventListener('input', function() {
        if (this.value === randomText) {
            clearInterval(timerInterval);
            endTime = new Date();
            const timeTaken = (endTime - startTime) / 1000;
            
            alert(`Congratulations! You completed the typing test in ${timeTaken.toFixed(2)} seconds!`);
        }
    });
}