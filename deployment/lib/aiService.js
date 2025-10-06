// lib/aiService.js
import axios from 'axios';

// In a real application, you would use a proper API key management system
const AI_API_URL = process.env.NEXT_PUBLIC_AI_API_URL || 'https://api.openai.com/v1/chat/completions';
const AI_API_KEY = process.env.NEXT_PUBLIC_AI_API_KEY;

export const getAISuggestions = async (code, language, action = 'suggest') => {
  // In development mode, return mock responses
  if (process.env.NODE_ENV === 'development' || !AI_API_KEY) {
    return mockAIResponse(code, language, action);
  }

  try {
    const prompt = generatePrompt(code, language, action);
    
    const response = await axios.post(
      AI_API_URL,
      {
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a helpful programming assistant that provides code suggestions, fixes, and completions."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.2
      },
      {
        headers: {
          'Authorization': `Bearer ${AI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('AI Service Error:', error);
    return `Error: ${error.message || 'Failed to get AI response'}`;
  }
};

const generatePrompt = (code, language, action) => {
  const languageName = language === 'react-native' ? 'React Native' : 
                      language === 'nextjs' ? 'Next.js' : 
                      language.charAt(0).toUpperCase() + language.slice(1);
  
  switch (action) {
    case 'fix':
      return `Fix the following ${languageName} code. Only return the corrected code without any explanation:\n\n${code}`;
    case 'complete':
      return `Complete the following ${languageName} code. Only return the completed code without any explanation:\n\n${code}`;
    case 'suggest':
    default:
      return `Provide 2-3 concise suggestions to improve the following ${languageName} code. Format as a bullet list without any code:\n\n${code}`;
  }
};

// Mock AI responses for development
const mockAIResponse = (code, language, action) => {
  const languageName = language === 'react-native' ? 'React Native' : 
                      language === 'nextjs' ? 'Next.js' : 
                      language.charAt(0).toUpperCase() + language.slice(1);
  
  switch (action) {
    case 'fix':
      return code
        .replace(/console\.log/g, 'console.log') // Fix common typo
        .replace(/var/g, 'let') // Modernize var to let
        .replace(/function\s+\w+\s*\(\s*\)\s*\{/g, match => match.replace('function', 'const')); // Convert to arrow functions where possible
    
    case 'complete':
      if (language === 'javascript') {
        return code + '\n\n// Completed function\nfunction processData(data) {\n  return data.map(item => ({\n    ...item,\n    processed: true\n  }));\n}';
      } else if (language === 'python') {
        return code + '\n\n# Completed function\ndef process_data(data):\n    return [{**item, "processed": True} for item in data]';
      }
      return code + '\n\n// AI completed the code here';
    
    case 'suggest':
    default:
      return `- Use descriptive variable names instead of generic ones\n- Add error handling for edge cases\n- Consider breaking this into smaller, reusable functions`;
  }
};