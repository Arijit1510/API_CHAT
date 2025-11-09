// Configuration - Add your API keys here
const CONFIG = {
    OPENAI_API_KEY: '', // Add your OpenAI API key
    ANTHROPIC_API_KEY: '', // Add your Anthropic API key
    GOOGLE_API_KEY: 'AIzaSyBDepLxJIlgpjEjyPKPn3vmKqkvJxRnz6E', // Add your Google AI API key  AIzaSyBDepLxJIlgpjEjyPKPn3vmKqkvJxRnz6E
    GROK_API_KEY: '' // Add your Grok API key (when available)
};

// API endpoints
const ENDPOINTS = {
    openai: 'https://api.openai.com/v1/chat/completions',
    anthropic: 'https://api.anthropic.com/v1/messages',
    google: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
    grok: 'https://api.x.ai/v1/chat/completions' // Placeholder - may change when available
};

// Update status for each AI
function updateStatus(aiName, status, message = '') {
    const statusElement = document.getElementById(`${aiName}-status`);
    const contentElement = document.getElementById(`${aiName}-content`);
    
    statusElement.className = `status ${status}`;
    statusElement.textContent = message || status.charAt(0).toUpperCase() + status.slice(1);
    
    if (status === 'loading') {
        contentElement.innerHTML = '<p class="placeholder">Generating response...</p>';
    }
}

// Display response for each AI
function displayResponse(aiName, response, isError = false) {
    const contentElement = document.getElementById(`${aiName}-content`);
    
    if (isError) {
        contentElement.innerHTML = `<div class="error">${response}</div>`;
        updateStatus(aiName, 'error', 'Error');
    } else {
        contentElement.innerHTML = `<div class="ai-text">${response}</div>`;
        updateStatus(aiName, 'success', 'Complete');
    }
}

// OpenAI ChatGPT API call
async function callChatGPT(prompt) {
    try {
        updateStatus('chatgpt', 'loading');
        
        if (!CONFIG.OPENAI_API_KEY) {
            throw new Error('OpenAI API key not configured');
        }
        
        const response = await fetch(ENDPOINTS.openai, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${CONFIG.OPENAI_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                max_tokens: 1000
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        const aiResponse = data.choices[0].message.content;
        displayResponse('chatgpt', aiResponse);
        
    } catch (error) {
        displayResponse('chatgpt', `Error: ${error.message}`, true);
    }
}

// Anthropic Claude API call
async function callClaude(prompt) {
    try {
        updateStatus('claude', 'loading');
        
        if (!CONFIG.ANTHROPIC_API_KEY) {
            throw new Error('Anthropic API key not configured');
        }
        
        const response = await fetch(ENDPOINTS.anthropic, {
            method: 'POST',
            headers: {
                'x-api-key': CONFIG.ANTHROPIC_API_KEY,
                'Content-Type': 'application/json',
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: 'claude-3-haiku-20240307',
                max_tokens: 1000,
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ]
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        const aiResponse = data.content[0].text;
        displayResponse('claude', aiResponse);
        
    } catch (error) {
        displayResponse('claude', `Error: ${error.message}`, true);
    }
}

// Google Gemini API call
async function callGemini(prompt) {
    try {
        updateStatus('gemini', 'loading');
        
        if (!CONFIG.GOOGLE_API_KEY) {
            throw new Error('Google API key not configured');
        }
        
        const response = await fetch(`${ENDPOINTS.google}?key=${CONFIG.GOOGLE_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: prompt
                            }
                        ]
                    }
                ]
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        const aiResponse = data.candidates[0].content.parts[0].text;
        displayResponse('gemini', aiResponse);
        
    } catch (error) {
        displayResponse('gemini', `Error: ${error.message}`, true);
    }
}

// Grok API call (placeholder - browser automation fallback)
async function callGrok(prompt) {
    try {
        updateStatus('grok', 'loading');
        
        // Since Grok API might not be available, we'll use browser automation
        // For now, we'll show a message about browser automation
        setTimeout(() => {
            displayResponse('grok', 'Grok integration requires browser automation. Opening Grok in a new tab...', false);
            // Open Grok in a new tab
            window.open('https://grok.x.ai/', '_blank');
        }, 1000);
        
    } catch (error) {
        displayResponse('grok', `Error: ${error.message}`, true);
    }
}

// Browser automation alternative for services without APIs
function openAIBrowserTabs(prompt) {
    const services = [
        { name: 'ChatGPT', url: 'https://chat.openai.com/' },
        { name: 'Claude', url: 'https://claude.ai/' },
        { name: 'Gemini', url: 'https://gemini.google.com/' },
        { name: 'Grok', url: 'https://grok.x.ai/' }
    ];
    
    services.forEach(service => {
        setTimeout(() => {
            window.open(service.url, '_blank');
        }, 500);
    });
    
    // Copy prompt to clipboard for easy pasting
    navigator.clipboard.writeText(prompt).then(() => {
        alert('Prompt copied to clipboard! Paste it in each AI service tab that opened.');
    }).catch(() => {
        alert('Please manually copy your prompt and paste it in each AI service tab that opened.');
    });
}

// Main function to send prompt to all AIs
async function sendPrompt() {
    const promptInput = document.getElementById('promptInput');
    const sendBtn = document.getElementById('sendBtn');
    const prompt = promptInput.value.trim();
    
    if (!prompt) {
        alert('Please enter a prompt first!');
        return;
    }
    
    // Disable button during processing
    sendBtn.disabled = true;
    sendBtn.textContent = 'Processing...';
    
    // Check if any API keys are configured
    const hasApiKeys = CONFIG.OPENAI_API_KEY || CONFIG.ANTHROPIC_API_KEY || CONFIG.GOOGLE_API_KEY;
    
    if (!hasApiKeys) {
        // Fallback to browser automation
        const useBrowserAutomation = confirm(
            'No API keys configured. Would you like to open browser tabs for each AI service instead? ' +
            'The prompt will be copied to your clipboard for easy pasting.'
        );
        
        if (useBrowserAutomation) {
            openAIBrowserTabs(prompt);
        } else {
            alert('Please configure API keys in the CONFIG section of script.js');
        }
        
        sendBtn.disabled = false;
        sendBtn.textContent = 'Send to All AIs';
        return;
    }
    
    // Call all AI services simultaneously
    const promises = [];
    
    if (CONFIG.OPENAI_API_KEY) {
        promises.push(callChatGPT(prompt));
    } else {
        displayResponse('chatgpt', 'API key not configured. Opening ChatGPT in browser...', false);
        setTimeout(() => window.open('https://chat.openai.com/', '_blank'), 1000);
    }
    
    if (CONFIG.ANTHROPIC_API_KEY) {
        promises.push(callClaude(prompt));
    } else {
        displayResponse('claude', 'API key not configured. Opening Claude in browser...', false);
        setTimeout(() => window.open('https://claude.ai/', '_blank'), 1000);
    }
    
    if (CONFIG.GOOGLE_API_KEY) {
        promises.push(callGemini(prompt));
    } else {
        displayResponse('gemini', 'API key not configured. Opening Gemini in browser...', false);
        setTimeout(() => window.open('https://gemini.google.com/', '_blank'), 1000);
    }
    
    // Always use browser automation for Grok for now
    promises.push(callGrok(prompt));
    
    // Wait for all promises to complete
    await Promise.allSettled(promises);
    
    // Re-enable button
    sendBtn.disabled = false;
    sendBtn.textContent = 'Send to All AIs';
}

// Allow Enter key to send prompt
document.getElementById('promptInput').addEventListener('keydown', function(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendPrompt();
    }
});

// Initialize status on page load
document.addEventListener('DOMContentLoaded', function() {
    ['chatgpt', 'claude', 'gemini', 'grok'].forEach(ai => {
        updateStatus(ai, 'ready');
    });
});