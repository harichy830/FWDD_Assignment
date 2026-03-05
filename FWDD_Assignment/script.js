
document.addEventListener('DOMContentLoaded', function() {
    
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.main-nav ul');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('show');
            menuToggle.textContent = navMenu.classList.contains('show') ? '✕' : '☰';
        });
        
        document.addEventListener('click', function(event) {
            if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
                navMenu.classList.remove('show');
                if (menuToggle) menuToggle.textContent = '☰';
            }
        });
    }
    
    const flipCards = document.querySelectorAll('.flip-card');
    
    flipCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('flipped');
        });
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.classList.toggle('flipped');
            }
        });
        
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', 'Flip card to see animal facts');
    });
    
    const quizOptions = document.querySelectorAll('.quiz-option');
    let score = 0;
    let answered = new Array(10).fill(false);
    const scoreDisplay = document.getElementById('score');
    
    quizOptions.forEach(option => {
        option.addEventListener('click', function() {
            const questionTile = this.closest('.quiz-tile');
            if (!questionTile) return;
            
            const questionIndex = parseInt(questionTile.dataset.question);
            if (isNaN(questionIndex) || answered[questionIndex]) return;
            
            const isCorrect = this.hasAttribute('data-correct');
            
            if (isCorrect) {
                this.classList.add('correct');
                score++;
            } else {
                this.classList.add('wrong');
                const correctOption = questionTile.querySelector('[data-correct="true"]');
                if (correctOption) correctOption.classList.add('correct');
            }
            
            questionTile.querySelectorAll('.quiz-option').forEach(opt => {
                opt.classList.add('disabled');
            });
            
            answered[questionIndex] = true;
            if (scoreDisplay) {
                scoreDisplay.textContent = `Score: ${score} / 10`;
            }
            updateBadges(score);
        });
    });
    
    function updateBadges(score) {
        const badges = ['badge1', 'badge2', 'badge3', 'badge4'];
        badges.forEach(id => {
            const badge = document.getElementById(id);
            if (badge) {
                badge.style.background = '#ffffff';
                badge.style.color = '#2b2d42';
            }
        });
        
        if (score === 10) {
            const badge = document.getElementById('badge4');
            if (badge) {
                badge.style.background = 'linear-gradient(135deg, #4361ee, #4cc9f0)';
                badge.style.color = '#ffffff';
            }
        } else if (score >= 7) {
            const badge = document.getElementById('badge3');
            if (badge) {
                badge.style.background = 'linear-gradient(135deg, #4361ee, #4cc9f0)';
                badge.style.color = '#ffffff';
            }
        } else if (score >= 4) {
            const badge = document.getElementById('badge2');
            if (badge) {
                badge.style.background = 'linear-gradient(135deg, #4361ee, #4cc9f0)';
                badge.style.color = '#ffffff';
            }
        } else if (score >= 0) {
            const badge = document.getElementById('badge1');
            if (badge) {
                badge.style.background = 'linear-gradient(135deg, #4361ee, #4cc9f0)';
                badge.style.color = '#ffffff';
            }
        }
    }
    
    window.resetQuiz = function() {
        score = 0;
        answered = new Array(10).fill(false);
        if (scoreDisplay) {
            scoreDisplay.textContent = 'Score: 0 / 10';
        }
        
        document.querySelectorAll('.quiz-option').forEach(opt => {
            opt.classList.remove('correct', 'wrong', 'disabled');
        });
        
        updateBadges(0);
    };
    
    window.checkAnswers = function() {
        alert(`Your final score: ${score}/10`);
    };
    
    window.shareScore = function() {
        alert(`📤 I scored ${score}/10 on the Animal Facts Quiz! Can you beat me?`);
    };
    
    window.copyLink = function() {
        alert('🔗 Link copied to clipboard! Share with your friends!');
    };
    
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (this.id === 'loginForm') {
                alert('🎉 Login successful! (Demo version)');
                window.location.href = 'animal-cards.html';
            } else if (this.id === 'registerForm') {
                alert('🎉 Registration successful! (Demo version)');
                window.location.href = 'animal-cards.html';
            } else {
                alert('Thank you! This is a demo website.');
            }
        });
    });
    
    window.checkPasswordStrength = function() {
        const password = document.getElementById('password');
        if (!password) return;
        
        const strengthBar = document.getElementById('strengthBar');
        const strengthText = document.getElementById('strengthText');
        
        if (!strengthBar || !strengthText) return;
        
        const pwd = password.value;
        let strength = 0;
        
        if (pwd.length >= 8) strength++;
        if (pwd.match(/[a-z]+/)) strength++;
        if (pwd.match(/[A-Z]+/)) strength++;
        if (pwd.match(/[0-9]+/)) strength++;
        
        const percentage = (strength / 4) * 100;
        strengthBar.style.width = percentage + '%';
        
        if (pwd.length === 0) {
            strengthText.textContent = 'Enter a password';
            strengthBar.style.background = '#6c757d';
        } else if (strength <= 2) {
            strengthText.textContent = 'Weak password';
            strengthBar.style.background = '#ef476f';
        } else if (strength <= 3) {
            strengthText.textContent = 'Good password';
            strengthBar.style.background = '#ffd166';
        } else {
            strengthText.textContent = 'Strong password!';
            strengthBar.style.background = '#06d6a0';
        }
    };
    
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.main-nav .nav-link, .dropdown-menu a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
            
            const parentDropdown = link.closest('.dropdown-menu');
            if (parentDropdown) {
                const parentNavItem = parentDropdown.closest('.nav-item');
                if (parentNavItem) {
                    const parentLink = parentNavItem.querySelector('.nav-link');
                    if (parentLink) {
                        parentLink.classList.add('active');
                    }
                }
            }
        }
    });
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
    
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.animation = `fadeIn 0.6s ease forwards ${index * 0.1}s`;
    });
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
    
    console.log('AnimalFacts website loaded successfully');
});