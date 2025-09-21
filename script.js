document.addEventListener('DOMContentLoaded', () => {
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');

    // 🔒 NO TOKEN HERE! Backend handles it securely
    // const API_URL = '/api/chat'; // Your backend endpoint (when you set it up)
    
    // For now, using fallback mode - you can enable backend later
    const USE_BACKEND = true; // Set to true when backend is ready
    const BACKEND_URL = '/api/chat'; // Your backend endpoint

    // Toggle chatbot window
    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.classList.toggle('hidden');
        if (!chatbotWindow.classList.contains('hidden')) {
            chatInput.focus();
        }
    });

    // Close chatbot window
    chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.add('hidden');
    });

    // Function to add messages to chat
    function addMessage(text, sender, isTemporary = false) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', sender);
        
        if (isTemporary) {
            messageDiv.classList.add('temporary');
        }
        
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return messageDiv;
    }

    // Remove temporary messages
    function removeTemporaryMessages() {
        const tempMessages = chatMessages.querySelectorAll('.temporary');
        tempMessages.forEach(msg => msg.remove());
    }

    // 🔒 SECURE AI CHAT FUNCTION - NO TOKEN EXPOSED
    async function sendMessage() {
        const userMessage = chatInput.value.trim();
        if (userMessage === '') return;

        // Debug command
        if (userMessage.toLowerCase() === 'debug') {
            chatInput.value = '';
            addMessage("🔒 Security Status: No tokens exposed in frontend code! ✅", 'bot');
            if (USE_BACKEND) {
                addMessage("🌐 Backend Mode: Enabled - Token stored securely on server", 'bot');
            } else {
                addMessage("💡 Fallback Mode: Active - Set up backend for AI responses", 'bot');
            }
            return;
        }

        // Disable input while processing
        chatInput.disabled = true;
        chatSend.disabled = true;
        
        addMessage(userMessage, 'user');
        chatInput.value = '';

        const typingMessage = addMessage("CareerBot is thinking... 🤔", 'bot', true);

        try {
            let botReply = "";

            if (USE_BACKEND) {
                // 🔒 SECURE METHOD: Call your backend (token hidden on server)
                const response = await fetch(BACKEND_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        message: userMessage
                    })
                });

                removeTemporaryMessages();

                if (!response.ok) {
                    throw new Error(`Backend Error: ${response.status}`);
                }

                const data = await response.json();
                botReply = data.reply || "I'm having trouble understanding. Can you rephrase?";
                
            } else {
                // 🤖 FALLBACK: Smart local responses (no AI, but still helpful)
                removeTemporaryMessages();
                botReply = getSmartFallbackResponse(userMessage);
            }

            addMessage(botReply, 'bot');

        } catch (error) {
            removeTemporaryMessages();
            console.error('Chat Error:', error);
            
            let errorMessage = "🤖 I'm having connection issues. Here's what I can help with based on your question:";
            const fallback = getSmartFallbackResponse(userMessage);
            addMessage(errorMessage, 'bot');
            setTimeout(() => addMessage(fallback, 'bot'), 500);
            
        } finally {
            // Re-enable input
            chatInput.disabled = false;
            chatSend.disabled = false;
            chatInput.focus();
        }
    }

    // 🧠 SMART FALLBACK RESPONSES (Works without AI)
    function getSmartFallbackResponse(userMessage) {
        const msg = userMessage.toLowerCase();
        
        // Career guidance responses
        if (msg.includes('career') || msg.includes('job') || msg.includes('profession') || msg.includes('future')) {
            if (msg.includes('engineering') || msg.includes('engineer')) {
                return "⚙️ Engineering careers are diverse! Computer Science leads to software development, AI, cybersecurity. Mechanical involves design and manufacturing. Electrical focuses on electronics and power systems. Civil handles infrastructure projects. Check our Career Assessment for personalized recommendations!";
            }
            if (msg.includes('medical') || msg.includes('doctor') || msg.includes('mbbs')) {
                return "🩺 Medical careers require NEET preparation. MBBS (5.5 years) for becoming a doctor, BDS for dentistry, BAMS for Ayurveda. Consider your interest in biology, patient care, and long study commitments. Our platform can guide your preparation strategy!";
            }
            if (msg.includes('commerce') || msg.includes('business') || msg.includes('finance')) {
                return "💼 Commerce stream opens doors to CA, CS, MBA, Banking, Finance, and Entrepreneurship. Strong in math and economics? Consider Chartered Accountancy. Interested in management? Aim for top B-schools. Check our Skills Development for relevant courses!";
            }
            return "🎯 Career selection depends on your interests, skills, and aptitude! Our Career Assessment tool can help match you with suitable paths. Popular fields include Technology, Healthcare, Finance, Creative Arts, and Public Service. What interests you most?";
        }
        
        // Skills development responses
        if (msg.includes('skill') || msg.includes('learn') || msg.includes('course') || msg.includes('study')) {
            if (msg.includes('programming') || msg.includes('coding') || msg.includes('software')) {
                return "💻 Programming skills are crucial today! Start with Python (easy for beginners), then learn web development (HTML, CSS, JavaScript). Consider data science, app development, or cybersecurity specialization. Free resources: Codecademy, freeCodeCamp, Python.org tutorials.";
            }
            if (msg.includes('communication') || msg.includes('english') || msg.includes('speaking')) {
                return "🗣️ Communication skills boost any career! Practice public speaking, read regularly, write daily. Join debate clubs, Toastmasters, or online speaking groups. Good communication helps in interviews, teamwork, and leadership roles across all fields.";
            }
            return "📚 Skill development is key to career success! Focus on both technical skills (relevant to your field) and soft skills (communication, leadership, problem-solving). Our Skills Development section provides personalized roadmaps. What specific skills interest you?";
        }
        
        // Interview preparation responses
        if (msg.includes('interview') || msg.includes('prepare') || msg.includes('tips') || msg.includes('job application')) {
            return "💼 Interview success tips: 1) Research the company thoroughly 2) Practice common questions (tell me about yourself, strengths/weaknesses) 3) Prepare specific examples using STAR method 4) Dress appropriately 5) Ask thoughtful questions about the role. Our Interview Prep section has mock interviews and detailed guides!";
        }
        
        // Stream selection responses
        if (msg.includes('10th') || msg.includes('12th') || msg.includes('stream') || msg.includes('subject') || msg.includes('science') || msg.includes('commerce') || msg.includes('arts')) {
            return "🎓 Stream selection after 10th is crucial! Science (PCM/PCB) → Engineering/Medical careers. Commerce → Business/Finance/CA paths. Arts → Creative/Social/Administrative fields. Consider your interests, strengths, and career goals. Don't choose based on peer pressure - choose what excites you!";
        }
        
        // College and admission responses
        if (msg.includes('college') || msg.includes('admission') || msg.includes('entrance') || msg.includes('jee') || msg.includes('neet')) {
            return "🏫 Entrance exam strategy: 1) Start early with NCERT foundation 2) Join coaching or online courses 3) Practice previous years' papers 4) Take regular mock tests 5) Stay consistent with study schedule. For JEE: Focus on Physics, Chemistry, Math. For NEET: Biology is key alongside PCB fundamentals.";
        }
        
        // Specific subject or field queries
        if (msg.includes('computer') || msg.includes('it') || msg.includes('technology')) {
            return "💻 Computer Science/IT offers excellent opportunities! Key areas: Software Development, Data Science, AI/ML, Cybersecurity, Web Development, Mobile Apps. Strong in math and logical thinking? This field suits you. High demand and good salaries in tech industry!";
        }
        
        if (msg.includes('management') || msg.includes('mba') || msg.includes('business')) {
            return "📈 Management careers need leadership, communication, and analytical skills. MBA opens doors to corporate roles, consulting, finance, marketing. Consider your undergraduate background and work experience. Top B-schools require CAT/GMAT preparation and strong academic record.";
        }
        
        // Default helpful response
        return "🤖 I'm here to help with career guidance! I can assist with:\n• Career exploration and planning\n• Stream selection (10th/12th)\n• Skills development advice\n• Interview preparation tips\n• College admission guidance\n\nExplore our Services section or ask specific questions about your educational journey!";
    }

    // Event listeners for the chatbot
    chatSend.addEventListener('click', sendMessage);
    
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Enhanced input experience for the chatbot
    chatInput.addEventListener('focus', () => {
        chatInput.placeholder = "Ask about careers, skills, interviews...";
    });

    chatInput.addEventListener('blur', () => {
        chatInput.placeholder = "Ask about careers, skills, etc...";
    });

    // Initialize chatbot with welcome message
    setTimeout(() => {
        addMessage("Hello! I'm your AI Career Advisor 🤖\n\nI can help you with:\n• Career exploration & guidance\n• Skills development advice\n• Interview preparation tips\n• Study path recommendations\n• Stream selection for 10th/12th students\n\nWhat would you like to know?", 'bot');
        
        // Show security status
        setTimeout(() => {
            addMessage("🔒 This chatbot uses secure backend architecture - no tokens exposed! Type 'debug' to see security status.", 'bot');
        }, 1000);
    }, 500);

    // --- New Features ---

    // Search Bar Functionality
    document.getElementById('searchInput').addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const serviceCards = document.querySelectorAll('.service-card, .hero-section, .about-section, .contact-container'); 
    
        serviceCards.forEach(card => {
            const textContent = card.textContent.toLowerCase();
            if (textContent.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });

    // Back to Top Button Functionality
    const backToTopBtn = document.getElementById("backToTopBtn");

    window.onscroll = function() {
        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
            backToTopBtn.style.display = "block";
        } else {
            backToTopBtn.style.display = "none";
        }
    };

    backToTopBtn.addEventListener('click', () => {
        document.body.scrollTop = 0; // For Safari
        document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
    });

    // Contact Modal Functionality
    const contactToggle = document.getElementById('contact-toggle');
    const contactModal = document.getElementById('contact-modal');
    const contactClose = document.getElementById('contact-close');
    
    contactToggle.addEventListener('click', () => {
        contactModal.classList.toggle('hidden');
    });

    contactClose.addEventListener('click', () => {
        contactModal.classList.add('hidden');
    });
});