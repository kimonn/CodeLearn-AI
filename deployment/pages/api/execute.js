// pages/api/execute.js
import axios from 'axios';

// Configuration for cloud-based code execution service
const CODE_EXECUTION_SERVICE_URL = process.env.CODE_EXECUTION_SERVICE_URL || 'https://emkc.org/api/v2/piston/execute';

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { code, language = 'javascript' } = req.body;

  // Validate input
  if (!code || typeof code !== 'string') {
    return res.status(400).json({ error: 'Invalid code provided' });
  }

  // Security: Limit code length
  if (code.length > 10000) {
    return res.status(400).json({ error: 'Code too long' });
  }

  try {
    // For JavaScript, we can execute locally with some safety measures
    if (language === 'javascript') {
      return await executeJavaScriptLocally(code, res);
    }
    
    // For other languages, use a cloud-based service
    return await executeWithCloudService(code, language, res);

  } catch (error) {
    console.error('Code execution error:', error);
    return res.status(500).json({ 
      error: 'Failed to execute code',
      message: error.message 
    });
  }
}

async function executeJavaScriptLocally(code, res) {
  try {
    // Create a limited scope with timeout
    const startTime = Date.now();
    const consoleOutput = [];
    const limitedConsole = {
      log: function(...args) {
        // Check for timeout
        if (Date.now() - startTime > 3000) {
          throw new Error('Execution timeout');
        }
        consoleOutput.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
        ).join(' '));
      }
    };
    
    // Simple safety check - block dangerous patterns
    const dangerousPatterns = [
      /require\s*\(/i,
      /import\s+/i,
      /process\./i,
      /global\./i,
      /eval\s*\(/i,
      /Function\s*\(/i,
      /setTimeout\s*\(/i,
      /setInterval\s*\(/i,
      /fetch\s*\(/i,
      /XMLHttpRequest/i
    ];
    
    for (const pattern of dangerousPatterns) {
      if (pattern.test(code)) {
        return res.status(400).json({ 
          error: 'Code contains potentially dangerous operations',
          message: `Blocked pattern: ${pattern}`
        });
      }
    }
    
    // Execute the code in a limited scope
    const runCode = new Function('console', `{
      ${code}
    }`);
    runCode(limitedConsole);
    
    return res.status(200).json({ 
      success: true,
      output: consoleOutput.join('\n') || 'Code executed successfully with no output.',
      language: 'javascript'
    });

  } catch (error) {
    return res.status(200).json({ 
      success: true,
      output: `Execution Error: ${error.message}`,
      language: 'javascript'
    });
  }
}

async function executeWithCloudService(code, language, res) {
  // Handle Next.js, React, Flutter, and Arduino locally since they're UI components or embedded systems that can't be executed
  if (language === 'nextjs' || language === 'react' || language === 'react-native' || language === 'flutter' || language === 'arduino') {
    try {
      const transformedOutput = transformReactCode(code, language);
      return res.status(200).json({
        success: true,
        output: transformedOutput,
        language: language
      });
    } catch (error) {
      return res.status(200).json({
        success: true,
        output: `Error transforming ${language} code: ${error.message}`,
        language: language
      });
    }
  }
  
  try {
    // Map language names to Piston API format
    const languageMap = {
      'python': 'python',
      'java': 'java',
      'php': 'php'
    };
    
    const pistonLanguage = languageMap[language] || 'javascript';
    
    // For Java, check if we need to wrap the code in a class structure
    let processedCode = code;
    if (language === 'java') {
      processedCode = wrapJavaCode(code);
    }
    
    // Call the cloud execution service
    const response = await axios.post(CODE_EXECUTION_SERVICE_URL, {
      language: pistonLanguage,
      version: '*',
      files: [
        {
          content: processedCode
        }
      ]
    }, {
      timeout: 10000 // 10 second timeout
    });
    
    let output = '';
    if (response.data.run && response.data.run.output) {
      output = response.data.run.output;
      
      // For PHP, try to extract content between HTML body tags
      if (language === 'php') {
        const bodyMatch = output.match(/<body[^>]*>([\s\S]*)<\/body>/i);
        if (bodyMatch && bodyMatch[1]) {
          // Extract content from HTML body
          let bodyContent = bodyMatch[1];
          
          // Extract specific PHP output (paragraphs with messages)
          const paragraphMatches = bodyContent.match(/<p[^>]*>([^<]+)<\/p>/gi);
          if (paragraphMatches && paragraphMatches.length > 0) {
            // Extract text from paragraphs
            const paragraphTexts = paragraphMatches.map(p => 
              p.replace(/<[^>]+>/g, '').trim()
            ).filter(text => text.length > 0);
            
            if (paragraphTexts.length > 0) {
              output = paragraphTexts.join('\n');
            }
          } else {
            // Fallback to general HTML text extraction
            bodyContent = bodyContent.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, '');
            let textContent = bodyContent.replace(/<[^>]+>/g, ' ')
                                        .replace(/\s+/g, ' ')
                                        .trim();
            if (textContent && textContent.length > 0) {
              output = textContent;
            }
          }
        } else {
          // If no body tag, just clean up the HTML
          output = output.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, '')
                        .replace(/<[^>]+>/g, ' ')
                        .replace(/\s+/g, ' ')
                        .trim();
        }
      }
    } else {
      output = 'Code executed with no output.';
    }
    
    return res.status(200).json({
      success: true,
      output: output,
      language: language
    });
    
  } catch (error) {
    console.error('Cloud execution error:', error.response?.data || error.message);
    return res.status(200).json({
      success: true,
      output: `Cloud execution error: ${error.message}`,
      language: language
    });
  }
}

function wrapJavaCode(code) {
  // Check if the code already has a class structure
  if (code.includes('class ') && code.includes('public static void main')) {
    return code; // Already properly structured
  }
  
  // Check if this looks like a simple code snippet (variable declarations and print statements)
  const hasVariables = /\b(String|int|boolean|double|float|char|long)\s+\w+\s*=/.test(code);
  const hasPrints = /System\.out\.println\s*\(/.test(code);
  
  // If it looks like a simple snippet, wrap it in a proper class structure
  if (hasVariables || hasPrints) {
    // Extract package statements if any
    const packageMatch = code.match(/^(\s*package\s+[^;]+;\s*)/);
    const packageStatement = packageMatch ? packageMatch[1] : '';
    
    // Remove package statement from code for processing
    const codeWithoutPackage = packageStatement ? code.replace(packageStatement, '') : code;
    
    // Wrap in a proper Java class structure
    return `${packageStatement}public class Main {
  public static void main(String[] args) {
${codeWithoutPackage.split('\n').map(line => `    ${line}`).join('\n')}
  }
}`;
  }
  
  // Otherwise, return as is
  return code;
}

function transformReactCode(code, language) {
  // For Next.js, React, Flutter, and Arduino examples, provide an explanation of what the code does
  // rather than trying to execute it
  
  // Extract component names and descriptions
  const componentMatches = code.match(/export default function (\w+)/g);
  const componentName = componentMatches && componentMatches.length > 0 ? 
    componentMatches[0].replace('export default function ', '') : 'Component';
  
  // Count JSX elements
  const elementCount = (code.match(/<[a-zA-Z]/g) || []).length;
  
  // Check for specific patterns
  const hasRouting = code.includes('Link') || code.includes('href');
  const hasState = code.includes('useState') || code.includes('this.state');
  const hasProps = code.includes('props.');
  
  // Special handling for Arduino
  if (language === 'arduino') {
    // Check for Arduino-specific patterns
    const hasSetup = code.includes('void setup()');
    const hasLoop = code.includes('void loop()');
    const hasPinMode = code.includes('pinMode');
    const hasDigitalWrite = code.includes('digitalWrite');
    const hasDelay = code.includes('delay');
    
    let output = 'Arduino Sketch\n';
    output += '==============\n\n';
    output += 'This Arduino code would run on a microcontroller and:\n';
    
    // Try to extract meaningful content from the sketch
    const commentMatches = code.match(/\/\/.*$/gm);
    if (commentMatches && commentMatches.length > 0) {
      commentMatches.forEach(comment => {
        const cleanComment = comment.replace('//', '').trim();
        if (cleanComment.length > 0) {
          output += `- ${cleanComment}\n`;
        }
      });
    }
    
    // Add information about Arduino features
    if (hasSetup) {
      output += `\nStructure:\n- Uses setup() function for initialization (runs once)\n`;
    }
    
    if (hasLoop) {
      output += `- Uses loop() function for continuous execution (runs repeatedly)\n`;
    }
    
    if (hasPinMode) {
      output += `\nHardware Control:\n- Configures pin modes (input/output)\n`;
    }
    
    if (hasDigitalWrite) {
      output += `- Controls digital outputs (LEDs, relays, etc.)\n`;
    }
    
    if (hasDelay) {
      output += `- Uses delays for timing control\n`;
    }
    
    output += `\nNote: This is an Arduino sketch that runs on microcontrollers. In a real application, it would be\n`;
    output += `uploaded to an Arduino board where it would control hardware components like LEDs, sensors, and motors.\n`;
    
    return output;
  }
  
  // Special handling for Flutter
  if (language === 'flutter') {
    // Extract class names
    const classMatches = code.match(/class\s+(\w+)/g);
    const classNames = classMatches ? classMatches.map(match => match.replace('class ', '')) : ['Flutter Widget'];
    
    // Check for specific Flutter patterns
    const hasMaterialApp = code.includes('MaterialApp');
    const hasScaffold = code.includes('Scaffold');
    const hasWidgets = code.includes('Widget');
    const hasStatefulWidget = code.includes('StatefulWidget');
    const hasStatelessWidget = code.includes('StatelessWidget');
    
    let output = `${classNames[0]} Flutter Widget\n`;
    output += `=========================\n\n`;
    output += `This Flutter widget would render:\n`;
    
    // Try to extract meaningful content from widgets
    const textMatches = code.match(/Text\(['"]([^'"]+)['"]/g);
    if (textMatches && textMatches.length > 0) {
      const texts = textMatches.map(match => 
        match.replace(/Text\(['"]/, '').replace(/['"]\)/, '').trim()
      ).filter(text => text.length > 0);
      
      if (texts.length > 0) {
        texts.forEach(text => {
          output += `- "${text}"\n`;
        });
      }
    } else {
      output += `- A Flutter UI with widgets\n`;
    }
    
    // Add information about Flutter features
    if (hasMaterialApp) {
      output += `\nStructure:\n- Uses MaterialApp for Material Design\n`;
    }
    
    if (hasScaffold) {
      output += `- Uses Scaffold for basic page structure\n`;
    }
    
    if (hasStatefulWidget) {
      output += `\nState Management:\n- StatefulWidget with mutable state\n`;
    } else if (hasStatelessWidget) {
      output += `\nState Management:\n- StatelessWidget with immutable state\n`;
    }
    
    output += `\nNote: This is a Flutter widget that renders UI. In a real application, it would be\n`;
    output += `displayed on mobile devices (iOS/Android). The code above shows the structure and content of the widget.\n`;
    
    return output;
  }
  
  // For Next.js and React examples
  let output = `${componentName} ${language} Component\n`;
  output += `================================\n\n`;
  output += `This component would render:\n`;
  
  // Try to extract meaningful content from JSX
  const textMatches = code.match(/>\s*([^<]+?)\s*<\//g);
  if (textMatches && textMatches.length > 0) {
    const texts = textMatches.map(match => 
      match.replace(/>\s*/, '').replace(/\s*<\//, '').trim()
    ).filter(text => text.length > 0);
    
    if (texts.length > 0) {
      texts.forEach(text => {
        output += `- "${text}"\n`;
      });
    }
  } else {
    output += `- A ${language} UI component with ${elementCount} elements\n`;
  }
  
  // Add information about features
  if (hasRouting) {
    output += `\nNavigation Features:\n- Contains links to other pages\n`;
  }
  
  if (hasState) {
    output += `\nInteractive Features:\n- Contains state management\n`;
  }
  
  if (hasProps) {
    output += `\nComponent Communication:\n- Accepts props from parent components\n`;
  }
  
  output += `\nNote: This is a ${language} component that renders UI. In a real application, it would be\n`;
  output += `displayed in a browser. The code above shows the structure and content of the component.\n`;
  
  return output;
}