// lib/tutorialData.js
import { javascriptTutorialData } from './tutorialData/javascript.js';
import { pythonTutorialData } from './tutorialData/python.js';
import { javaTutorialData } from './tutorialData/java.js';
import { nextjsTutorialData } from './tutorialData/nextjs.js';
import { reactTutorialData } from './tutorialData/react.js';
import { reactNativeTutorialData } from './tutorialData/react-native.js';
import { phpTutorialData } from './tutorialData/php.js';
import { flutterTutorialData } from './tutorialData/flutter.js';
import { arduinoTutorialData } from './tutorialData/arduino.js';

export const getTutorialData = (language) => {
  const tutorials = {
    javascript: javascriptTutorialData,
    python: pythonTutorialData,
    java: javaTutorialData,
    nextjs: nextjsTutorialData,
    react: reactTutorialData,
    'react-native': reactNativeTutorialData,
    php: phpTutorialData,
    flutter: flutterTutorialData,
    arduino: arduinoTutorialData
  };

  return tutorials[language] || tutorials.javascript;
};

export const getAllLanguages = () => {
  return [
    { id: 'javascript', name: 'JavaScript', icon: 'fab fa-js' },
    { id: 'python', name: 'Python', icon: 'fab fa-python' },
    { id: 'java', name: 'Java', icon: 'fab fa-java' },
    { id: 'nextjs', name: 'Next.js', icon: 'fas fa-cube' },
    { id: 'react', name: 'React', icon: 'fab fa-react' },
    { id: 'react-native', name: 'React Native', icon: 'fab fa-react' },
    { id: 'php', name: 'PHP', icon: 'fab fa-php' },
    { id: 'flutter', name: 'Flutter', icon: 'fab fa-google' },
    { id: 'arduino', name: 'Arduino', icon: 'fas fa-microchip' }
  ];
};