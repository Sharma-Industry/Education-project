// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Menu
    const menuIcon = document.getElementById('menuIcon');
    const closeMenu = document.getElementById('closeMenu');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-links ul li a');

    // Open mobile menu
    if (menuIcon) {
        menuIcon.addEventListener('click', function() {
            navLinks.classList.add('active');
        });
    }

    // Close mobile menu
    if (closeMenu) {
        closeMenu.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    }

    // Close menu when clicking on nav links
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });

    // Course Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const courseCards = document.querySelectorAll('.course-card');

    // Add click event to filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Filter courses
            courseCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Testimonial Slider
    const testimonials = document.querySelectorAll('.testimonial');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;

    // Hide all testimonials except the first one
    testimonials.forEach((testimonial, index) => {
        if (index !== 0) {
            testimonial.style.display = 'none';
        }
    });

    // Previous button click event
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            testimonials[currentIndex].style.display = 'none';
            currentIndex = (currentIndex === 0) ? testimonials.length - 1 : currentIndex - 1;
            testimonials[currentIndex].style.display = 'block';
        });
    }

    // Next button click event
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            testimonials[currentIndex].style.display = 'none';
            currentIndex = (currentIndex === testimonials.length - 1) ? 0 : currentIndex + 1;
            testimonials[currentIndex].style.display = 'block';
        });
    }

    // Auto-rotate testimonials every 5 seconds
    setInterval(function() {
        if (testimonials.length > 1) {
            testimonials[currentIndex].style.display = 'none';
            currentIndex = (currentIndex === testimonials.length - 1) ? 0 : currentIndex + 1;
            testimonials[currentIndex].style.display = 'block';
        }
    }, 5000);

    // Statistics Counter Animation
    const statNumbers = document.querySelectorAll('.stat-number');
    let counted = false;

    // Function to animate stat numbers
    function animateStats() {
        if (counted) return;
        
        const statsSection = document.querySelector('.stats-section');
        const statsSectionTop = statsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (statsSectionTop < windowHeight) {
            counted = true;
            
            statNumbers.forEach(stat => {
                const targetValue = parseInt(stat.getAttribute('data-count'));
                let currentValue = 0;
                const increment = targetValue / 100;
                const duration = 2000; // 2 seconds
                const interval = duration / 100;
                
                const counter = setInterval(function() {
                    currentValue += increment;
                    stat.textContent = Math.floor(currentValue);
                    
                    if (currentValue >= targetValue) {
                        stat.textContent = targetValue;
                        clearInterval(counter);
                    }
                }, interval);
            });
        }
    }

    // Run on page load and scroll
    window.addEventListener('scroll', animateStats);
    animateStats(); // Check on page load

    // Newsletter Form Submission
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get email value
            const email = newsletterForm.querySelector('input[type="email"]').value;
            
            // Show success message
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            
            // Reset form
            newsletterForm.reset();
        });
    }

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Show success message
            showNotification('Your message has been sent successfully!', 'success');
            
            // Reset form
            contactForm.reset();
        });
    }

    // Code Editor Functionality
    const codeInput = document.getElementById('code-input');
    const codeOutput = document.getElementById('code-output');
    const runCodeBtn = document.getElementById('run-code-btn');
    const codeTabs = document.querySelectorAll('.tool-tab');
    
    // Sample code for different languages
    const sampleCode = {
        html: '<!DOCTYPE html>\n<html>\n<head>\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello, World!</h1>\n  <p>This is a paragraph.</p>\n</body>\n</html>',
        css: 'body {\n  font-family: Arial, sans-serif;\n  line-height: 1.6;\n  color: #333;\n  margin: 20px;\n}\n\nh1 {\n  color: #4CAF50;\n  text-align: center;\n}\n\np {\n  background-color: #f5f5f5;\n  padding: 10px;\n  border-radius: 5px;\n}',
        js: '// JavaScript Sample\nfunction greet() {\n  const name = prompt("Enter your name:");\n  document.body.innerHTML += `<h2>Hello, ${name}!</h2>`;\n}\n\n// Create a button\nconst button = document.createElement("button");\nbutton.textContent = "Click me";\nbutton.onclick = greet;\ndocument.body.appendChild(button);'
    };
    
    // Set default code (HTML)
    if (codeInput) {
        codeInput.value = sampleCode.html;
    }
    
    // Tab switching
    codeTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            codeTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Update code input with sample code for selected language
            const language = this.getAttribute('data-tab');
            codeInput.value = sampleCode[language];
        });
    });
    
    // Run code button
    if (runCodeBtn && codeInput && codeOutput) {
        runCodeBtn.addEventListener('click', function() {
            const activeTab = document.querySelector('.tool-tab.active');
            const language = activeTab ? activeTab.getAttribute('data-tab') : 'html';
            
            const code = codeInput.value;
            
            // Write code to iframe
            const iframe = codeOutput;
            const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
            
            iframeDoc.open();
            
            // Include CSS if needed
            if (language === 'css') {
                iframeDoc.write(`
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <style>${code}</style>
                    </head>
                    <body>
                        <h1>CSS Preview</h1>
                        <p>This is a paragraph to show CSS styling.</p>
                        <button>Sample Button</button>
                    </body>
                    </html>
                `);
            } 
            // Include JavaScript if needed
            else if (language === 'js') {
                iframeDoc.write(`
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <title>JavaScript Preview</title>
                    </head>
                    <body>
                        <h1>JavaScript Preview</h1>
                        <div id="output"></div>
                        <script>
                            // Override alert to show in the output div
                            const originalAlert = window.alert;
                            window.alert = function(message) {
                                document.getElementById('output').innerHTML += 
                                    '<div style="padding: 10px; margin: 5px; border: 1px solid #ccc; border-radius: 5px;">' + 
                                    message + '</div>';
                            };
                            
                            // Override console.log
                            console.log = function(message) {
                                document.getElementById('output').innerHTML += 
                                    '<div style="padding: 10px; margin: 5px; background-color: #f5f5f5; border-radius: 5px;">' + 
                                    message + '</div>';
                            };
                            
                            ${code}
                        </script>
                    </body>
                    </html>
                `);
            } 
            // HTML output
            else {
                iframeDoc.write(code);
            }
            
            iframeDoc.close();
        });
        
        // Initial code run
        runCodeBtn.click();
    }

    // Quiz Functionality
    const checkAnswerBtn = document.getElementById('check-answer');
    const nextQuestionBtn = document.getElementById('next-question');
    const quizQuestion = document.getElementById('quiz-question');
    const quizResult = document.getElementById('quiz-result');
    
    // Quiz questions
    const quizQuestions = [
        {
            question: 'Which data structure operates on a LIFO basis?',
            options: ['Queue', 'Stack', 'Linked List', 'Tree'],
            correctAnswer: 1, // Stack (0-indexed)
            explanation: 'A stack operates on Last-In-First-Out (LIFO) basis, where the last element added is the first one to be removed.'
        },
        {
            question: 'Which sorting algorithm has the best average-case time complexity?',
            options: ['Bubble Sort', 'Insertion Sort', 'Quick Sort', 'Selection Sort'],
            correctAnswer: 2, // Quick Sort
            explanation: 'Quick Sort has an average-case time complexity of O(n log n), which is better than Bubble Sort, Insertion Sort, and Selection Sort.'
        },
        {
            question: 'What is the time complexity of binary search?',
            options: ['O(n)', 'O(log n)', 'O(n²)', 'O(n log n)'],
            correctAnswer: 1, // O(log n)
            explanation: 'Binary search has a time complexity of O(log n) because it divides the search space in half with each step.'
        },
        {
            question: 'Which of the following is not a programming paradigm?',
            options: ['Object-Oriented', 'Procedural', 'Functional', 'Sequential'],
            correctAnswer: 3, // Sequential
            explanation: 'Sequential is not a programming paradigm. The main programming paradigms are Object-Oriented, Procedural, Functional, and Declarative.'
        },
        {
            question: 'What does HTML stand for?',
            options: ['HyperText Markup Language', 'High-Level Text Management Language', 'HyperText Management Language', 'High-Level Markup Language'],
            correctAnswer: 0, // HyperText Markup Language
            explanation: 'HTML stands for HyperText Markup Language, which is the standard markup language for creating web pages.'
        }
    ];
    
    let currentQuestionIndex = 0;
    
    // Function to load a question
    function loadQuestion(index) {
        const question = quizQuestions[index];
        
        // Update question text
        quizQuestion.querySelector('h4').textContent = question.question;
        
        // Update options
        const optionElements = quizQuestion.querySelectorAll('.quiz-option label');
        const optionInputs = quizQuestion.querySelectorAll('.quiz-option input');
        
        question.options.forEach((option, i) => {
            optionElements[i].textContent = option;
            optionInputs[i].checked = false;
        });
        
        // Hide result
        quizResult.style.display = 'none';
    }
    
    // Check answer button
    if (checkAnswerBtn) {
        checkAnswerBtn.addEventListener('click', function() {
            const selectedOption = document.querySelector('input[name="quiz"]:checked');
            
            if (!selectedOption) {
                showNotification('Please select an answer', 'error');
                return;
            }
            
            const selectedValue = parseInt(selectedOption.value) - 1; // Converting to 0-indexed
            const correctAnswer = quizQuestions[currentQuestionIndex].correctAnswer;
            
            quizResult.textContent = quizQuestions[currentQuestionIndex].explanation;
            quizResult.style.display = 'block';
            
            if (selectedValue === correctAnswer) {
                quizResult.className = 'quiz-result correct';
                quizResult.textContent = 'Correct! ' + quizResult.textContent;
            } else {
                quizResult.className = 'quiz-result incorrect';
                quizResult.textContent = 'Incorrect. ' + quizResult.textContent;
            }
        });
    }
    
    // Next question button
    if (nextQuestionBtn) {
        nextQuestionBtn.addEventListener('click', function() {
            currentQuestionIndex = (currentQuestionIndex + 1) % quizQuestions.length;
            loadQuestion(currentQuestionIndex);
        });
    }
    
    // Load first question
    if (quizQuestion) {
        loadQuestion(0);
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for fixed navbar
                    behavior: 'smooth'
                });
            }
        });
    });

    // Create and show notifications
    function showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <p>${message}</p>
                <span class="notification-close">&times;</span>
            </div>
        `;
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            zIndex: '1000',
            maxWidth: '300px',
            padding: '15px',
            borderRadius: '5px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            backgroundColor: type === 'success' ? '#4CAF50' : '#F44336',
            color: 'white',
            transform: 'translateY(100px)',
            opacity: '0',
            transition: 'all 0.3s ease'
        });
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateY(0)';
            notification.style.opacity = '1';
        }, 10);
        
        // Add close functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            closeNotification(notification);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            closeNotification(notification);
        }, 5000);
    }
    
    function closeNotification(notification) {
        notification.style.transform = 'translateY(100px)';
        notification.style.opacity = '0';
        
        setTimeout(() => {
            notification.remove();
        }, 300);
    }

    // Add a floating back-to-top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    document.body.appendChild(backToTopBtn);
    
    // Style the button
    Object.assign(backToTopBtn.style, {
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        cursor: 'pointer',
        display: 'none',
        zIndex: '999',
        transition: 'all 0.3s ease'
    });
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });
    
    // Scroll to top when button is clicked
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Animation on hover for back-to-top button
    backToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.2)';
    });
    
    backToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    });
});