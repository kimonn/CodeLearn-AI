export const reactNativeTutorialData = {
  name: "React Native",
  icon: "fab fa-react",
  color: "react-native",
  concepts: [
    {
      id: "installation",
      title: "Installation & Setup",
      what: "React Native requires Node.js, npm, and additional tools depending on your target platform (iOS or Android). You can use Expo CLI for easier setup or React Native CLI for more control.",
      why: "React Native needs specific development environments for each platform. Expo simplifies this process, while React Native CLI gives you more flexibility.",
      how: "Install the Expo CLI globally and create a new project. For iOS development, you'll need Xcode. For Android development, you'll need Android Studio.",
      example: `# Install Expo CLI globally
npm install -g expo-cli

# Create a new React Native project with Expo
expo init my-react-native-app

# Navigate to your project directory
cd my-react-native-app

# Start the development server
npm start

# To run on iOS (requires Xcode)
npm run ios

# To run on Android (requires Android Studio)
npm run android`
    },
    {
      id: "components",
      title: "Core Components",
      what: "React Native provides a set of built-in components that map to native iOS and Android UI elements.",
      why: "These components allow you to build native mobile apps using React syntax while maintaining native performance.",
      how: "Import components like <code>View</code>, <code>Text</code>, and <code>Image</code> from 'react-native' instead of using HTML elements.",
      example: `import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const App = () => {
  const [count, setCount] = React.useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>React Native Counter</Text>
      <Text style={styles.count}>Count: {count}</Text>
      <Button 
        title="Increment" 
        onPress={() => setCount(count + 1)} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5fcff',
  },
  title: {
    fontSize: 20,
    textAlign: 'center',
    margin: 10,
  },
  count: {
    fontSize: 18,
    textAlign: 'center',
    margin: 10,
  },
});

export default App;`
    },
    {
      id: "styling",
      title: "Styling and Layout",
      what: "React Native uses a JavaScript-based styling system similar to CSS, but with some differences. Layout is based on Flexbox.",
      why: "Styling is essential for creating visually appealing mobile applications with proper layout and design.",
      how: "Use the StyleSheet.create() method to create styles. Apply styles using the style prop. Use Flexbox properties for layout.",
      example: `import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const App = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Header</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.contentText}>Content Area</Text>
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>Footer</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  header: {
    height: 60,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  contentText: {
    fontSize: 18,
    textAlign: 'center',
  },
  footer: {
    height: 50,
    backgroundColor: '#2c3e50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: 'white',
    fontSize: 16,
  },
});

export default App;`
    },
    {
      id: "platform-apis",
      title: "Platform APIs",
      what: "React Native provides access to native device features like camera, geolocation, storage, and more through built-in APIs.",
      why: "Accessing native device features is essential for creating full-featured mobile applications.",
      how: "Import APIs from 'react-native' and use them according to their documentation. Handle permissions when required.",
      example: `import React, { useState, useEffect } from 'react';
import { View, Text, Button, Alert, Platform } from 'react-native';
import { Camera } from 'expo-camera';
import * as Location from 'expo-location';

const App = () => {
  const [hasCameraPermission, setHasCameraPermission] = useState(null);
  const [location, setLocation] = useState(null);

  // Request camera permission
  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasCameraPermission(status === 'granted');
    })();
  }, []);

  // Get current location
  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission denied', 'Location permission is required');
      return;
    }

    let location = await Location.getCurrentPositionAsync({});
    setLocation(location);
  };

  // Platform-specific code
  const platformSpecificFunction = () => {
    if (Platform.OS === 'ios') {
      // iOS-specific code
      console.log('Running on iOS');
    } else if (Platform.OS === 'android') {
      // Android-specific code
      console.log('Running on Android');
    }
  };

  if (hasCameraPermission === null) {
    return <View><Text>Requesting camera permission</Text></View>;
  }

  if (hasCameraPermission === false) {
    return <View><Text>No access to camera</Text></View>;
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Button title="Get Location" onPress={getLocation} />
      {location && (
        <Text>
          Latitude: {location.coords.latitude}
          {'\n'}
          Longitude: {location.coords.longitude}
        </Text>
      )}
      
      <Button 
        title={\`Running on \${Platform.OS}\`} 
        onPress={platformSpecificFunction} 
      />
      
      <Text>Device Info:</Text>
      <Text>Platform: {Platform.OS}</Text>
      <Text>Version: {Platform.Version}</Text>
    </View>
  );
};

export default App;`
    },
    {
      id: "navigation-basics",
      title: "Navigation Basics",
      what: "Navigation allows users to move between different screens in your React Native application.",
      why: "Navigation is essential for creating multi-screen applications with logical flow between different views.",
      how: "Use React Navigation library to implement navigation. Create a navigation container and define screens and navigators.",
      example: `import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text, Button } from 'react-native';

// Create a stack navigator
const Stack = createStackNavigator();

// Home screen component
function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen</Text>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate('Details')}
      />
    </View>
  );
}

// Details screen component
function DetailsScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Details Screen</Text>
      <Button
        title="Go to Home"
        onPress={() => navigation.navigate('Home')}
      />
      <Button
        title="Go Back"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

// App component with navigation
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Welcome' }}
        />
        <Stack.Screen 
          name="Details" 
          component={DetailsScreen} 
          options={{ title: 'Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}`
    },
    {
      id: "navigation",
      title: "Advanced Navigation",
      what: "React Navigation provides various navigators like stack, tab, and drawer for different navigation patterns.",
      why: "Different navigation patterns provide users with intuitive ways to navigate through your application.",
      how: "Use createStackNavigator, createBottomTabNavigator, and createDrawerNavigator to implement different navigation patterns.",
      example: `import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { View, Text, Button } from 'react-native';

// Create navigators
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Screen components
function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen</Text>
      <Button
        title="Open Drawer"
        onPress={() => navigation.openDrawer()}
      />
    </View>
  );
}

function SettingsScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Settings Screen</Text>
      <Button
        title="Go to Profile"
        onPress={() => navigation.navigate('Profile')}
      />
    </View>
  );
}

function ProfileScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Profile Screen</Text>
      <Button
        title="Go Back"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

// Stack Navigator
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}

// Tab Navigator
function TabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

// Drawer Navigator
export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator>
        <Drawer.Screen name="Home" component={TabNavigator} />
        <Drawer.Screen name="Settings" component={SettingsScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}`
    },
    {
      id: "state-management",
      title: "State Management",
      what: "State management in React Native involves managing data that changes over time and affects the UI.",
      why: "Proper state management is crucial for building responsive and predictable applications.",
      how: "Use React's built-in useState and useReducer hooks for local state, and libraries like Redux or Context API for global state.",
      example: `import React, { useState, useReducer, createContext, useContext } from 'react';
import { View, Text, Button, TextInput } from 'react-native';

// Local state with useState
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <View>
      <Text>Count: {count}</Text>
      <Button title="Increment" onPress={() => setCount(count + 1)} />
      <Button title="Decrement" onPress={() => setCount(count - 1)} />
      <Button title="Reset" onPress={() => setCount(0)} />
    </View>
  );
}

// Complex state with useReducer
const initialState = { count: 0, text: '' };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { ...state, count: state.count + 1 };
    case 'decrement':
      return { ...state, count: state.count - 1 };
    case 'reset':
      return { ...state, count: 0 };
    case 'setText':
      return { ...state, text: action.text };
    default:
      throw new Error();
  }
}

function ComplexState() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <View>
      <Text>Count: {state.count}</Text>
      <Button title="Increment" onPress={() => dispatch({ type: 'increment' })} />
      <Button title="Decrement" onPress={() => dispatch({ type: 'decrement' })} />
      <Button title="Reset" onPress={() => dispatch({ type: 'reset' })} />
      
      <TextInput
        value={state.text}
        onChangeText={text => dispatch({ type: 'setText', text })}
        placeholder="Enter text"
      />
      <Text>Text: {state.text}</Text>
    </View>
  );
}

// Global state with Context API
const AppContext = createContext();

function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');

  return (
    <AppContext.Provider value={{ user, setUser, theme, setTheme }}>
      {children}
    </AppContext.Provider>
  );
}

function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

function UserProfile() {
  const { user, setUser } = useAppContext();

  if (!user) {
    return (
      <View>
        <Text>Not logged in</Text>
        <Button title="Login" onPress={() => setUser({ name: 'John Doe' })} />
      </View>
    );
  }

  return (
    <View>
      <Text>Welcome, {user.name}!</Text>
      <Button title="Logout" onPress={() => setUser(null)} />
    </View>
  );
}

function App() {
  return (
    <AppProvider>
      <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
        <Counter />
        <ComplexState />
        <UserProfile />
      </View>
    </AppProvider>
  );
}

export default App;`
    },
    {
      id: "animations",
      title: "Animations",
      what: "Animations in React Native allow you to create smooth transitions and interactive UI elements.",
      why: "Animations enhance user experience by providing visual feedback and making the interface more engaging.",
      how: "Use the Animated API or libraries like react-native-reanimated for creating animations.",
      example: `import React, { useRef } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Animated } from 'react-native';

function FadeInView(props) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(
      fadeAnim,
      {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }
    ).start();
  }, [fadeAnim]);

  return (
    <Animated.View
      style={[
        styles.fadingContainer,
        {
          opacity: fadeAnim,
        }
      ]}
    >
      {props.children}
    </Animated.View>
  );
}

const App = () => {
  return (
    <View style={styles.container}>
      <FadeInView>
        <Text style={styles.fadingText}>Fading in</Text>
      </FadeInView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fadingContainer: {
    padding: 20,
    backgroundColor: 'powderblue',
  },
  fadingText: {
    fontSize: 28,
  },
});

export default App;`
    },
    {
      id: "networking",
      title: "Networking and APIs",
      what: "Networking in React Native allows you to communicate with web services and APIs to fetch or send data.",
      why: "Most mobile applications need to communicate with backend services to provide dynamic content and functionality.",
      how: "Use the fetch API or libraries like axios to make HTTP requests. Handle responses and errors appropriately.",
      example: `import React, { useState, useEffect } from 'react';
import { View, Text, Button, FlatList, ActivityIndicator } from 'react-native';

// Fetch data from an API
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Error: {error}</Text>
        <Button title="Retry" onPress={fetchUsers} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ padding: 10, borderBottomWidth: 1 }}>
            <Text>{item.name}</Text>
            <Text>{item.email}</Text>
          </View>
        )}
      />
    </View>
  );
}

// POST request example
function CreateUser() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const createUser = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
        }),
      });
      
      const data = await response.json();
      console.log('Created user:', data);
      // Reset form
      setName('');
      setEmail('');
    } catch (err) {
      console.error('Error creating user:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <Button 
        title={loading ? "Creating..." : "Create User"} 
        onPress={createUser} 
        disabled={loading}
      />
    </View>
  );
}

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <UserList />
      <CreateUser />
    </View>
  );
}`
    },
    {
      id: "native-modules",
      title: "Native Modules",
      what: "Native modules allow you to access platform-specific APIs and functionality that aren't available through React Native's core components.",
      why: "Native modules are necessary when you need to use device features or APIs that React Native doesn't provide out of the box.",
      how: "Create native modules in Java/Kotlin (Android) or Objective-C/Swift (iOS) and bridge them to JavaScript.",
      example: `// Native module example (Android - Java)
// MyNativeModule.java
package com.myapp;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Callback;

public class MyNativeModule extends ReactContextBaseJavaModule {
    public MyNativeModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return "MyNativeModule";
    }

    @ReactMethod
    public void showToast(String message, Callback callback) {
        // Show a toast message
        android.widget.Toast.makeText(getReactApplicationContext(), message, android.widget.Toast.LENGTH_SHORT).show();
        callback.invoke("Toast shown: " + message);
    }
}

// Package class
// MyNativePackage.java
package com.myapp;

import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.uimanager.ViewManager;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class MyNativePackage implements ReactPackage {
    @Override
    public List<NativeModule> createNativeModules(ReactApplicationContext reactContext) {
        List<NativeModule> modules = new ArrayList<>();
        modules.add(new MyNativeModule(reactContext));
        return modules;
    }

    @Override
    public List<ViewManager> createViewManagers(ReactApplicationContext reactContext) {
        return Collections.emptyList();
    }
}

// Register the package in MainApplication.java
// @Override
// protected List<ReactPackage> getPackages() {
//     return Arrays.<ReactPackage>asList(
//         new MainReactPackage(),
//         new MyNativePackage() // Add this line
//     );
// }

// JavaScript usage
import { NativeModules } from 'react-native';

const { MyNativeModule } = NativeModules;

function App() {
  const showToast = () => {
    MyNativeModule.showToast('Hello from native module!', (result) => {
      console.log(result);
    });
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Show Toast" onPress={showToast} />
    </View>
  );
}

export default App;`
    },
    {
      id: "performance",
      title: "Performance Optimization",
      what: "Performance optimization techniques help improve the speed and responsiveness of React Native applications.",
      why: "Optimized applications provide better user experiences, consume less battery, and use system resources more efficiently.",
      how: "Use techniques like memoization, lazy loading, and optimizing renders to improve performance.",
      example: `import React, { useState, memo, useMemo, useCallback } from 'react';
import { View, Text, FlatList, Button, TextInput } from 'react-native';

// Optimized list item component
const ListItem = memo(({ item, onPress }) => {
  console.log('Rendering item:', item.id);
  return (
    <View style={{ padding: 10, borderBottomWidth: 1 }}>
      <Text onPress={() => onPress(item)}>{item.name}</Text>
    </View>
  );
});

// Optimized list component
function OptimizedList() {
  const [data, setData] = useState([
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' },
  ]);
  
  const [selectedId, setSelectedId] = useState(null);

  // Memoize expensive computation
  const sortedData = useMemo(() => {
    console.log('Sorting data');
    return [...data].sort((a, b) => a.name.localeCompare(b.name));
  }, [data]);

  // Memoize callback function
  const handleItemPress = useCallback((item) => {
    setSelectedId(item.id);
  }, []);

  const keyExtractor = useCallback((item) => item.id.toString(), []);

  const renderItem = useCallback(({ item }) => (
    <ListItem item={item} onPress={handleItemPress} />
  ), [handleItemPress]);

  return (
    <View>
      <Text>Selected: {selectedId}</Text>
      <FlatList
        data={sortedData}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={10}
      />
    </View>
  );
}

// Optimized form component
const OptimizedForm = memo(({ onSubmit }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // Memoize submit handler
  const handleSubmit = useCallback(() => {
    onSubmit({ name, email });
  }, [name, email, onSubmit]);

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
});

// App component
export default function App() {
  const handleSubmit = useCallback((data) => {
    console.log('Form submitted:', data);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <OptimizedList />
      <OptimizedForm onSubmit={handleSubmit} />
    </View>
  );
}`
    },
    {
      id: "testing",
      title: "Testing Mobile Apps",
      what: "Testing React Native applications ensures they work correctly across different devices and scenarios.",
      why: "Testing helps catch bugs early, ensures code quality, and makes refactoring safer.",
      how: "Use Jest for unit testing and React Native Testing Library for component testing.",
      example: `// __tests__/components/Button.test.js
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Button from '../components/Button';

describe('Button', () => {
  it('renders correctly with title', () => {
    const { getByText } = render(<Button title="Click me" />);
    expect(getByText('Click me')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(<Button title="Click me" onPress={onPressMock} />);
    
    fireEvent.press(getByText('Click me'));
    expect(onPressMock).toHaveBeenCalled();
  });
});

// __tests__/components/UserList.test.js
import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import UserList from '../components/UserList';

// Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve([
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
    ])
  })
);

describe('UserList', () => {
  it('fetches and displays users', async () => {
    const { getByText } = render(<UserList />);
    
    // Wait for data to load
    await waitFor(() => {
      expect(getByText('John Doe')).toBeTruthy();
      expect(getByText('jane@example.com')).toBeTruthy();
    });
  });
});

// __tests__/hooks/useCounter.test.js
import { renderHook, act } from '@testing-library/react-hooks';
import useCounter from '../hooks/useCounter';

describe('useCounter', () => {
  it('initializes with zero', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  it('increments correctly', () => {
    const { result } = renderHook(() => useCounter());
    
    act(() => {
      result.current.increment();
    });
    
    expect(result.current.count).toBe(1);
  });
});

// jest.config.js
module.exports = {
  preset: 'jest-expo',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*)',
  ],
  setupFilesAfterEnv: ['@testing-library/jest-native/extend-expect'],
};

// Example hook to test
// hooks/useCounter.js
import { useState } from 'react';

export default function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(initialValue);
  
  return { count, increment, decrement, reset };
}`
    },
    {
      id: "debugging",
      title: "Debugging Techniques",
      what: "Debugging techniques help you identify and fix issues in your React Native applications.",
      why: "Effective debugging is essential for maintaining code quality and resolving issues quickly.",
      how: "Use React Native Debugger, console.log, React DevTools, and debugging tools provided by your development environment.",
      example: `import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';

// Using console.log for debugging
function DebugExample() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState([]);

  // Log state changes
  useEffect(() => {
    console.log('Count changed:', count);
  }, [count]);

  // Log API responses
  const fetchData = async () => {
    try {
      console.log('Fetching data...');
      const response = await fetch('https://api.example.com/data');
      console.log('Response status:', response.status);
      
      const result = await response.json();
      console.log('Data received:', result);
      
      setData(result);
    } catch (error) {
      console.error('Fetch error:', error);
    }
  };

  // Log function calls
  const handlePress = () => {
    console.log('Button pressed, current count:', count);
    setCount(count + 1);
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Count: {count}</Text>
      <Button title="Increment" onPress={handlePress} />
      <Button title="Fetch Data" onPress={fetchData} />
      
      {/* Conditional rendering for debugging */}
      {__DEV__ && (
        <View style={{ marginTop: 20 }}>
          <Text>Debug Info:</Text>
          <Text>Environment: Development</Text>
        </View>
      )}
    </View>
  );
}

// Using React DevTools
import { useDebugValue } from 'react';

function useCustomHook(value) {
  useDebugValue(value, (value) => \`Custom Value: \${value}\`);
  
  // Hook implementation
  return value * 2;
}

// Performance monitoring
import { InteractionManager } from 'react-native';

function PerformanceExample() {
  const [data, setData] = useState([]);

  const loadData = () => {
    // Defer expensive operations
    InteractionManager.runAfterInteractions(() => {
      // Expensive operation
      const newData = generateLargeDataSet();
      setData(newData);
    });
  };

  return (
    <View>
      <Button title="Load Data" onPress={loadData} />
      <Text>Data items: {data.length}</Text>
    </View>
  );
}

// Error boundaries for debugging
import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
    
    // Log to error reporting service
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={{ padding: 20 }}>
          <Text>Something went wrong.</Text>
          {__DEV__ && (
            <>
              <Text>Error: {this.state.error?.message}</Text>
              <Text>Stack: {this.state.errorInfo?.componentStack}</Text>
            </>
          )}
        </View>
      );
    }

    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <DebugExample />
    </ErrorBoundary>
  );
}`
    },
    {
      id: "architecture",
      title: "App Architecture",
      what: "App architecture defines how your React Native application is structured and organized.",
      why: "Good architecture makes your code more maintainable, scalable, and easier to understand.",
      how: "Organize your code into folders for components, screens, navigation, services, and utilities. Use a consistent pattern throughout your app.",
      example: `// Project structure example:
// src/
//   components/          # Reusable UI components
//   screens/             # Screen components
//   navigation/          # Navigation setup
//   services/            # API services
//   hooks/               # Custom hooks
//   utils/               # Utility functions
//   context/             # Context providers
//   assets/              # Images, fonts, etc.
//   constants/           # App constants

// Example service file (src/services/api.js)
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log('Request:', config);
    // Add auth token
    const token = getToken();
    if (token) {
      config.headers.Authorization = \`Bearer \${token}\`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('Response:', response);
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      logout();
    }
    return Promise.reject(error);
  }
);

export const userService = {
  getUser: (id) => api.get(\`/users/\${id}\`),
  updateUser: (id, data) => api.put(\`/users/\${id}\`, data),
  deleteUser: (id) => api.delete(\`/users/\${id}\`),
};

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => {
    // Clear token
    clearToken();
  },
};

// Example utility file (src/utils/helpers.js)
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

export const validateEmail = (email) => {
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
};

// Example context file (src/context/AppContext.js)
import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  theme: 'light',
  notifications: [],
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'ADD_NOTIFICATION':
      return { 
        ...state, 
        notifications: [...state.notifications, action.payload] 
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const value = {
    ...state,
    setUser: (user) => dispatch({ type: 'SET_USER', payload: user }),
    setTheme: (theme) => dispatch({ type: 'SET_THEME', payload: theme }),
    addNotification: (notification) => 
      dispatch({ type: 'ADD_NOTIFICATION', payload: notification }),
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

// Example navigation file (src/navigation/AppNavigator.js)
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Home" component={HomeStack} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}`
    },
    {
      id: "publishing",
      title: "Publishing to App Stores",
      what: "Publishing involves preparing and submitting your React Native app to the Apple App Store and Google Play Store.",
      why: "Publishing makes your app available to users worldwide and allows you to monetize your work.",
      how: "Follow platform-specific guidelines for app store optimization, testing, and submission.",
      example: `// App store optimization tips

// 1. App icons and splash screens
// Generate various sizes for different devices
// Use tools like Expo's asset generation tool

// 2. App store metadata
/*
Title: My Awesome App
Description: A brief, engaging description of your app's features and benefits
Keywords: relevant, keywords, for, search, optimization
Screenshots: High-quality screenshots showing key features
*/

// 3. Versioning
// package.json
{
  "name": "my-awesome-app",
  "version": "1.0.0",
  // ... other fields
}

// app.json (Expo)
{
  "expo": {
    "name": "My Awesome App",
    "slug": "my-awesome-app",
    "version": "1.0.0",
    "ios": {
      "bundleIdentifier": "com.yourcompany.myawesomeapp"
    },
    "android": {
      "package": "com.yourcompany.myawesomeapp"
    }
  }
}

// 4. Building for production

// For Expo:
// expo build:ios
// expo build:android

// For bare React Native:
// cd android && ./gradlew assembleRelease
// cd ios && xcodebuild -workspace MyAwesomeApp.xcworkspace -scheme MyAwesomeApp -configuration Release -destination generic/platform=iOS -archivePath MyAwesomeApp.xcarchive archive

// 5. App store submission preparation

// iOS (App Store)
// - Create app record in App Store Connect
// - Prepare screenshots and metadata
// - Upload build using Transporter
// - Submit for review

// Android (Google Play Store)
// - Create app in Google Play Console
// - Prepare store listing
// - Upload APK/AAB
// - Roll out to production

// 6. Environment-specific configurations
// .env.production
API_URL=https://api.production.com
DEBUG_MODE=false

// .env.staging
API_URL=https://api.staging.com
DEBUG_MODE=true

// Config utility
// utils/config.js
const Config = {
  API_URL: process.env.API_URL || 'https://api.development.com',
  DEBUG_MODE: process.env.DEBUG_MODE === 'true',
};

export default Config;

// 7. Code signing and certificates
// iOS: Apple Developer account, distribution certificates
// Android: Keystore file for signing

// Generate keystore for Android:
// keytool -genkeypair -v -storetype PKCS12 -keystore my-upload-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000

// 8. Testing before release
// - Test on multiple devices and OS versions
// - Perform beta testing with TestFlight (iOS) or Google Play Beta (Android)
// - Check app size and performance
// - Verify all features work correctly

// 9. Analytics and crash reporting
import analytics from '@react-native-firebase/analytics';
import crashlytics from '@react-native-firebase/crashlytics';

// Track screen views
analytics().logScreenView({
  screen_name: 'HomeScreen',
  screen_class: 'HomeScreen',
});

// Log custom events
analytics().logEvent('user_action', {
  action: 'button_click',
  screen: 'HomeScreen',
});

// Enable crash reporting in production
if (!__DEV__) {
  crashlytics().setCrashlyticsCollectionEnabled(true);
}`
    },
    {
      id: "ci-cd",
      title: "CI/CD for Mobile Apps",
      what: "Continuous Integration and Continuous Deployment (CI/CD) automate the testing and deployment of your React Native applications.",
      why: "CI/CD pipelines ensure code quality, reduce manual errors, and enable faster, more reliable releases.",
      how: "Set up workflows using GitHub Actions, Bitrise, or other CI/CD platforms to automatically build, test, and deploy your app.",
      example: `// GitHub Actions workflow (.github/workflows/ci.yml)
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run linting
      run: npm run lint
    
    - name: Run tests
      run: npm run test
    
    - name: Type checking
      run: npm run type-check

  build-android:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Setup Java
      uses: actions/setup-java@v2
      with:
        distribution: 'adopt'
        java-version: '11'
    
    - name: Setup Android SDK
      uses: android-actions/setup-android@v2
    
    - name: Build Android
      run: |
        cd android
        ./gradlew assembleRelease
    
    - name: Upload APK
      uses: actions/upload-artifact@v2
      with:
        name: app-release
        path: android/app/build/outputs/apk/release/app-release.apk

  build-ios:
    needs: test
    runs-on: macos-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Setup Xcode
      uses: maxim-lobanov/setup-xcode@v1
      with:
        xcode-version: latest-stable
    
    - name: Install CocoaPods
      run: |
        cd ios
        pod install
    
    - name: Build iOS
      run: |
        cd ios
        xcodebuild -workspace MyApp.xcworkspace -scheme MyApp -configuration Release -destination generic/platform=iOS -archivePath MyApp.xcarchive archive
    
    - name: Export IPA
      run: |
        cd ios
        xcodebuild -exportArchive -archivePath MyApp.xcarchive -exportPath . -exportOptionsPlist ExportOptions.plist
    
    - name: Upload IPA
      uses: actions/upload-artifact@v2
      with:
        name: app-release
        path: ios/MyApp.ipa

  deploy:
    needs: [build-android, build-ios]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - name: Download Android APK
      uses: actions/download-artifact@v2
      with:
        name: app-release
    
    - name: Deploy to Google Play
      uses: r0adkll/upload-google-play@v1
      with:
        serviceAccountJsonPlainText: \${{ secrets.GOOGLE_PLAY_SERVICE_ACCOUNT }}
        packageName: com.myapp
        releaseFiles: app-release.apk
        track: production
    
    - name: Deploy to App Store
      run: |
        # Use transporter or fastlane to upload to App Store
        echo "Deploying to App Store..."

// Fastlane configuration (fastlane/Fastfile)
default_platform(:ios)

platform :ios do
  desc "Push a new beta build to TestFlight"
  lane :beta do
    increment_build_number
    build_app(scheme: "MyApp")
    upload_to_testflight
  end
  
  desc "Deploy a new version to the App Store"
  lane :release do
    increment_build_number
    build_app(scheme: "MyApp")
    upload_to_app_store
  end
end

platform :android do
  desc "Submit a new version to Google Play"
  lane :deploy do
    gradle(task: "clean assembleRelease")
    supply(
      apk: "app/build/outputs/apk/release/app-release.apk",
      track: "production"
    )
  end
end

// Environment variables for CI/CD
// .env.ci
API_URL=https://api.staging.com
DEBUG_MODE=true
SENTRY_DSN=your-sentry-dsn

// Dockerfile for CI environment
FROM node:16-alpine

WORKDIR /app

# Install dependencies
RUN apk add --no-cache bash git openssh

# Install Android SDK for Android builds
ENV ANDROID_HOME=/usr/local/android-sdk
ENV PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools

# Install Java
RUN apk add --no-cache openjdk11-jdk

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Run tests
CMD ["npm", "test"]`
    },
    {
      id: "advanced-patterns",
      title: "Advanced Patterns",
      what: "Advanced patterns are sophisticated techniques and architectural approaches for building complex React Native applications.",
      why: "Advanced patterns help manage complexity, improve code reusability, and create more maintainable applications.",
      how: "Implement patterns like HOCs, render props, compound components, and state machines to solve complex problems.",
      example: `import React, { useState, useContext, createContext } from 'react';
import { View, Text, Button } from 'react-native';

// 1. Higher-Order Components (HOCs)
const withLoading = (WrappedComponent) => {
  return (props) => {
    const [loading, setLoading] = useState(false);
    
    const enhancedProps = {
      ...props,
      loading,
      setLoading
    };
    
    return <WrappedComponent {...enhancedProps} />;
  };
};

// Usage
const MyComponent = ({ loading, setLoading, data }) => {
  if (loading) {
    return <Text>Loading...</Text>;
  }
  
  return (
    <View>
      <Text>Data: {data}</Text>
      <Button title="Load" onPress={() => setLoading(true)} />
    </View>
  );
};

const MyComponentWithLoading = withLoading(MyComponent);

// 2. Render Props Pattern
class DataProvider extends React.Component {
  state = { data: null, loading: true };

  componentDidMount() {
    // Simulate data fetching
    setTimeout(() => {
      this.setState({ data: 'Sample Data', loading: false });
    }, 1000);
  }

  render() {
    return this.props.render(this.state);
  }
}

// Usage
const App = () => (
  <DataProvider
    render={({ data, loading }) => (
      <View>
        {loading ? <Text>Loading...</Text> : <Text>Data: {data}</Text>}
      </View>
    )}
  />
);

// 3. Compound Components Pattern
const TabsContext = createContext();

const Tabs = ({ children, defaultActiveTab }) => {
  const [activeTab, setActiveTab] = useState(defaultActiveTab);
  
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <View>{children}</View>
    </TabsContext.Provider>
  );
};

const TabList = ({ children }) => (
  <View style={{ flexDirection: 'row' }}>{children}</View>
);

const Tab = ({ id, children }) => {
  const { activeTab, setActiveTab } = useContext(TabsContext);
  
  return (
    <Button
      title={children}
      onPress={() => setActiveTab(id)}
      color={activeTab === id ? 'blue' : 'gray'}
    />
  );
};

const TabPanels = ({ children }) => <View>{children}</View>;

const TabPanel = ({ id, children }) => {
  const { activeTab } = useContext(TabsContext);
  
  if (activeTab !== id) return null;
  
  return <View>{children}</View>;
};

// Usage
const TabbedInterface = () => (
  <Tabs defaultActiveTab="tab1">
    <TabList>
      <Tab id="tab1">Tab 1</Tab>
      <Tab id="tab2">Tab 2</Tab>
    </TabList>
    <TabPanels>
      <TabPanel id="tab1">
        <Text>Content for Tab 1</Text>
      </TabPanel>
      <TabPanel id="tab2">
        <Text>Content for Tab 2</Text>
      </TabPanel>
    </TabPanels>
  </Tabs>
);

// 4. State Machine Pattern
class StateMachine {
  constructor(initialState, transitions) {
    this.state = initialState;
    this.transitions = transitions;
  }

  canTransition(event) {
    return !!this.transitions[this.state]?.[event];
  }

  transition(event) {
    const nextState = this.transitions[this.state]?.[event];
    if (nextState) {
      this.state = nextState;
      return true;
    }
    return false;
  }

  getState() {
    return this.state;
  }
}

// Usage in a component
const LoginForm = () => {
  const [machine] = useState(
    new StateMachine('idle', {
      idle: {
        SUBMIT: 'loading',
        ERROR: 'error'
      },
      loading: {
        SUCCESS: 'success',
        ERROR: 'error'
      },
      error: {
        SUBMIT: 'loading'
      },
      success: {
        RESET: 'idle'
      }
    })
  );
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!machine.canTransition('SUBMIT')) return;
    
    machine.transition('SUBMIT');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (email && password) {
        machine.transition('SUCCESS');
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (err) {
      setError(err.message);
      machine.transition('ERROR');
    }
  };

  const renderContent = () => {
    switch (machine.getState()) {
      case 'idle':
        return (
          <View>
            <TextInput
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            <Button title="Login" onPress={handleSubmit} />
          </View>
        );
      case 'loading':
        return <Text>Loading...</Text>;
      case 'error':
        return (
          <View>
            <Text>Error: {error}</Text>
            <Button title="Retry" onPress={handleSubmit} />
          </View>
        );
      case 'success':
        return (
          <View>
            <Text>Login successful!</Text>
            <Button 
              title="Reset" 
              onPress={() => {
                machine.transition('RESET');
                setEmail('');
                setPassword('');
                setError('');
              }} 
            />
          </View>
        );
    }
  };

  return <View>{renderContent()}</View>;
};

export default function App() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TabbedInterface />
      <LoginForm />
    </View>
  );
}`
    }
  ],
  learningPaths: [
    {
      id: "beginner",
      title: "Beginner",
      description: "Start building mobile apps with React Native",
      topics: [
        { id: "components", title: "Core Components" },
        { id: "styling", title: "Styling and Layout" },
        { id: "platform-apis", title: "Platform APIs" },
        { id: "navigation-basics", title: "Navigation Basics" }
      ]
    },
    {
      id: "intermediate",
      title: "Intermediate",
      description: "Enhance your mobile applications",
      topics: [
        { id: "navigation", title: "Advanced Navigation" },
        { id: "state-management", title: "State Management" },
        { id: "animations", title: "Animations" },
        { id: "networking", title: "Networking and APIs" }
      ]
    },
    {
      id: "advanced",
      title: "Advanced",
      description: "Master advanced React Native features",
      topics: [
        { id: "native-modules", title: "Native Modules" },
        { id: "performance", title: "Performance Optimization" },
        { id: "testing", title: "Testing Mobile Apps" },
        { id: "debugging", title: "Debugging Techniques" }
      ]
    },
    {
      id: "expert",
      title: "Expert",
      description: "Deep dive into advanced concepts and real-world applications",
      topics: [
        { id: "architecture", title: "App Architecture" },
        { id: "publishing", title: "Publishing to App Stores" },
        { id: "ci-cd", title: "CI/CD for Mobile Apps" },
        { id: "advanced-patterns", title: "Advanced Patterns" }
      ]
    }
  ]
};