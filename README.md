# CodeLearn AI - Programming Tutorial Application

CodeLearn AI is an interactive programming tutorial application that helps users learn various programming languages through hands-on practice with AI-powered assistance.

## Features

- **Multi-language Support**: Tutorials for JavaScript, Python, Java, Next.js, React, React Native, PHP, Flutter, and Arduino
- **Interactive Code Editor**: Write and test code directly in the browser with syntax highlighting
- **AI Assistant**: Get code suggestions, fixes, and completions powered by AI
- **Comprehensive Tutorials**: Learn concepts through "What, Why, How" explanations
- **Language References**: Quick reference for common statements and functions
- **Brunei Flag Theme**: Beautiful UI with Brunei national colors and UBD branding

## Prerequisites

Before installing the application, ensure you have the following software installed on your system:

1. **Node.js** (version 16 or higher) - [Download Node.js](https://nodejs.org/)
2. **npm** (comes with Node.js)

## Installation

### Option 1: Using the Batch File (Windows)

1. Double-click on `run-app.bat` in the project root directory
2. Select option 1: "Install Application"
3. Wait for the installation to complete

### Option 2: Manual Installation

1. Open a terminal/command prompt in the project directory
2. Run the following command to install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Development Mode

**Using Batch File:**
1. Double-click on `run-app.bat`
2. Select option 2: "Run Development Server"
3. Open your browser and navigate to http://localhost:3000

**Manual Method:**
```bash
npm run dev
```

### Production Mode

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Start the production server:**
   ```bash
   npm start
   ```

3. Open your browser and navigate to http://localhost:3000

## Usage Instructions

1. **Select a Programming Language**: Choose from the available languages on the home page
2. **Learn Concepts**: Navigate through topics using the sidebar
3. **Practice Code**: Use the interactive code editor to write and test code
4. **Get AI Assistance**: Use the AI Assistant for suggestions, code fixes, and completions
5. **Reference Materials**: Access common statements and functions for each language

## Supported Languages

- JavaScript
- Python
- Java
- Next.js
- React
- React Native
- PHP
- Flutter
- Arduino

## Project Structure

```
coding-tutorial-app/
├── components/          # React components
├── lib/                 # Utility functions and data
├── pages/               # Next.js pages and API routes
├── public/              # Static assets
├── styles/              # CSS styles
├── package.json         # Project dependencies and scripts
└── run-app.bat          # Windows batch script for easy setup
```

## Troubleshooting

### Common Issues

1. **Port already in use**: If port 3000 is occupied, the application will automatically use the next available port
2. **Installation fails**: Ensure you have a stable internet connection and Node.js properly installed
3. **Build errors**: Check the terminal output for specific error messages

### Getting Help

If you encounter any issues:
1. Check the console/terminal for error messages
2. Ensure all prerequisites are properly installed
3. Restart the development server

## Contributing

This is an educational project. Feel free to:
1. Add new programming languages
2. Improve existing tutorials
3. Enhance the UI/UX
4. Add new features

## License

This project is for educational purposes.

## Acknowledgments

- Built with Next.js, React, and Bootstrap
- Uses Monaco Editor for code editing
- Powered by Font Awesome for icons
- Brunei flag theme with UBD (Universiti Brunei Darussalam) branding