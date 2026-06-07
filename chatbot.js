/**
 * Kh.Bukhuu 2026 Portfolio - Interactive AI Chatbot Simulator
 * Language: Mongolian (Default) & English support.
 */

document.addEventListener('DOMContentLoaded', () => {
    const chatWidgetToggle = document.getElementById('chat-widget-toggle');
    const chatDrawer = document.getElementById('chat-drawer');
    const chatDrawerClose = document.getElementById('chat-drawer-close');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    const chatSuggestions = document.getElementById('chat-suggestions');
    
    // Toggle triggers in header and footer
    const chatTriggerNav = document.getElementById('chat-trigger-nav');
    const chatTriggerFooter = document.getElementById('chat-trigger-footer');
    const viewAllWorks = document.getElementById('view-all-works');

    // Notification Dot indicator helper
    const notificationDot = document.querySelector('.chat-notification-dot');

    // Bot Knowledge Base (Dynamic Sync with localStorage)
    const getChatbotRules = () => {
        const data = localStorage.getItem('kb_chatbot');
        if (!data) {
            localStorage.setItem('kb_chatbot', JSON.stringify(window.defaultChatbot));
            return window.defaultChatbot;
        }
        return JSON.parse(data);
    };

    const chatbotRules = getChatbotRules();

    // Helper to open drawer
    const openChat = () => {
        chatDrawer.classList.add('open');
        chatDrawer.setAttribute('aria-hidden', 'false');
        // Hide notification dot when opened
        if (notificationDot) {
            notificationDot.classList.add('hidden');
        }
        
        // Toggle icon states on floating button
        document.querySelector('.chat-icon-open').classList.add('hidden');
        document.querySelector('.chat-icon-close').classList.remove('hidden');

        // Autofocus input on desktop
        if (window.innerWidth > 768) {
            chatInput.focus();
        }
    };

    // Helper to close drawer
    const closeChat = () => {
        chatDrawer.classList.remove('open');
        chatDrawer.setAttribute('aria-hidden', 'true');
        
        // Toggle icon states on floating button
        document.querySelector('.chat-icon-open').classList.remove('hidden');
        document.querySelector('.chat-icon-close').classList.add('hidden');
    };

    // Floating Button Toggle
    chatWidgetToggle.addEventListener('click', () => {
        if (chatDrawer.classList.contains('open')) {
            closeChat();
        } else {
            openChat();
        }
    });

    // Close Button Click
    chatDrawerClose.addEventListener('click', closeChat);

    // Other Triggers
    if (chatTriggerNav) chatTriggerNav.addEventListener('click', openChat);
    if (chatTriggerFooter) chatTriggerFooter.addEventListener('click', openChat);

    // Close when clicking outside of drawer on mobile/desktop
    document.addEventListener('click', (e) => {
        if (!chatDrawer.contains(e.target) && 
            !chatWidgetToggle.contains(e.target) && 
            (chatTriggerNav && !chatTriggerNav.contains(e.target)) &&
            (chatTriggerFooter && !chatTriggerFooter.contains(e.target)) &&
            chatDrawer.classList.contains('open')) {
            closeChat();
        }
    });

    // Append Message to UI
    const appendMessage = (sender, text) => {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', sender === 'user' ? 'user-msg' : 'ai-msg');
        messageDiv.innerHTML = `<p>${text}</p>`;
        chatMessages.appendChild(messageDiv);
        
        // Smooth scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    // Show Typing Indicator
    const showTypingIndicator = () => {
        const indicator = document.createElement('div');
        indicator.classList.add('message', 'ai-msg', 'typing-indicator');
        indicator.id = 'typing-indicator';
        indicator.innerHTML = `
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        `;
        chatMessages.appendChild(indicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return indicator;
    };

    // Remove Typing Indicator
    const removeTypingIndicator = () => {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    };

    // Match Query and Find Response
    const getResponse = (query) => {
        const cleanQuery = query.toLowerCase().trim();
        
        // Loop through knowledge base to find matching keywords
        for (const item of chatbotRules) {
            // Split the comma-separated keywords string into an array and clean them
            const keywordsArray = item.keywords.split(',').map(kw => kw.toLowerCase().trim());
            const matches = keywordsArray.filter(keyword => keyword !== '' && cleanQuery.includes(keyword));
            if (matches.length > 0) {
                return item.answer;
            }
        }
        
        // Default Mongolian Response if no match
        return 'Уучлаарай, би энэ асуултыг сайн ойлгосонгүй. Та надаас Х.Бөхүүгийн намтар, одоо хийж буй гол ажил, уран бүтээлүүд, ажлын философи болон надтай хэрхэн холбоо барих талаар асууж болно. (Жишээ нь: "Таны хийсэн кинонууд?", "Намтар")';
    };

    // Form Submit Handler
    const handleChatSubmit = (queryText) => {
        if (!queryText.trim()) return;

        // 1. Add User Message
        appendMessage('user', queryText);
        chatInput.value = '';

        // Hide suggestions once user interacts
        if (chatSuggestions) {
            chatSuggestions.style.display = 'none';
        }

        // 2. Show Typing Indicator
        showTypingIndicator();

        // 3. Simulate AI delay
        const responseDelay = 800 + Math.random() * 800; // 800ms to 1600ms
        setTimeout(() => {
            removeTypingIndicator();
            const reply = getResponse(queryText);
            appendMessage('ai', reply);
        }, responseDelay);
    };

    // Form Submit Listener
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleChatSubmit(chatInput.value);
    });

    // Handle suggestion button clicks
    document.querySelectorAll('.suggest-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const query = e.target.getAttribute('data-query');
            handleChatSubmit(query);
        });
    });

    // Pulse notification dot on start to draw attention
    setTimeout(() => {
        if (notificationDot && !chatDrawer.classList.contains('open')) {
            notificationDot.classList.remove('hidden');
        }
    }, 4000);
});
