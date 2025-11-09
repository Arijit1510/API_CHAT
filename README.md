# Multi-AI Chat Application

A web application that allows you to send prompts to multiple AI services (ChatGPT, Claude, Gemini, and Grok) simultaneously and compare their responses.

## Features

- **Multi-AI Support**: Get responses from ChatGPT, Claude, Gemini, and Grok at once
- **Real-time Responses**: See responses appear as they're generated
- **Responsive Design**: Works on desktop and mobile devices
- **Browser Automation Fallback**: Automatically opens AI service tabs if APIs aren't configured
- **Clean UI**: Modern, professional interface with status indicators

## Setup Instructions

### Method 1: With API Keys (Recommended)

1. **Get API Keys**:
   - OpenAI: https://platform.openai.com/api-keys
   - Anthropic: https://console.anthropic.com/
   - Google AI: https://makersuite.google.com/app/apikey
   - Grok: Not publicly available yet

2. **Configure API Keys**:
   - Open `script.js`
   - Add your API keys to the `CONFIG` object:
   ```javascript
   const CONFIG = {
       OPENAI_API_KEY: 'your-openai-key-here',
       ANTHROPIC_API_KEY: 'your-anthropic-key-here',
       GOOGLE_API_KEY: 'your-google-key-here',
       GROK_API_KEY: '' // Not available yet
   };
   ```

3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Start the Server**:
   ```bash
   npm start
   ```

5. **Open in Browser**:
   Go to `http://localhost:3000`

### Method 2: Browser Automation (No API Keys Required)

If you don't have API keys, the app will automatically:
- Open tabs for each AI service
- Copy your prompt to clipboard
- You manually paste the prompt in each tab

Simply open `index.html` directly in your browser.

## Usage

1. **Enter Your Prompt**: Type your question or prompt in the text area
2. **Send to All AIs**: Click the "Send to All AIs" button
3. **View Responses**: Watch as responses appear from each AI service
4. **Compare Results**: Compare the different responses side by side

## File Structure

```
multi-ai-chat/
├── index.html          # Main HTML file
├── styles.css          # Styling
├── script.js           # Frontend JavaScript
├── server.js           # Express server (for API proxy)
├── package.json        # Node.js dependencies
└── README.md           # This file
```

## API Integration Details

- **ChatGPT**: Uses OpenAI's GPT-3.5-turbo model
- **Claude**: Uses Anthropic's Claude-3-haiku model
- **Gemini**: Uses Google's Gemini Pro model
- **Grok**: Falls back to browser automation (API not public yet)

## Browser Automation Features

For services without API access or when API keys aren't configured:
- Automatically opens service tabs
- Copies prompt to clipboard
- Provides instructions for manual pasting

## Security Notes

- API keys are stored in frontend JavaScript (for demo purposes)
- For production use, implement proper backend API key management
- The server.js file provides CORS proxy endpoints for better security

## Troubleshooting

- **CORS Errors**: Use the Node.js server (`npm start`) instead of opening HTML directly
- **API Errors**: Check your API keys and rate limits
- **No Responses**: Ensure you have active API subscriptions

## Future Enhancements

- Add more AI services (Perplexity, Cohere, etc.)
- Implement conversation history
- Add response comparison tools
- Add export functionality
- Implement proper authentication