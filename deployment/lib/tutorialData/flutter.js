export const flutterTutorialData = {
  name: "Flutter",
  icon: "fab fa-google",
  color: "flutter",
  concepts: [
    {
      id: "installation",
      title: "Installation & Setup",
      what: "Flutter requires the Flutter SDK, which includes the Dart SDK, and either Android Studio for Android development or Xcode for iOS development.",
      why: "Flutter needs specific development tools for each target platform. The Flutter SDK provides the framework and tools for building cross-platform applications.",
      how: "Download the Flutter SDK, add it to your PATH, and run flutter doctor to check for missing dependencies. Install Android Studio or Xcode as needed.",
      example: `# Download Flutter SDK from flutter.dev
# Extract to a desired location (e.g., C:\\src\\flutter on Windows)

# Add Flutter to your PATH
# On Windows: Add C:\\src\\flutter\\bin to your PATH
# On macOS/Linux: export PATH="$PATH:/path/to/flutter/bin"

# Verify installation
flutter --version

# Check for missing dependencies
flutter doctor

# Create a new Flutter project
flutter create my_flutter_app

# Navigate to your project directory
cd my_flutter_app

# Run the app on a connected device or emulator
flutter run

# Build for release
flutter build apk  # for Android
flutter build ios  # for iOS (macOS only)`
    },
    {
      id: "widgets",
      title: "Widgets",
      what: "Everything in Flutter is a widget. Widgets are the basic building blocks of a Flutter app's user interface. They describe what their view should look like according to their current configuration and state.",
      why: "Widgets allow you to build complex UIs by composing simpler widgets together. This approach promotes reusability and makes UI development more declarative.",
      how: "There are two types of widgets: Stateless widgets (immutable) and Stateful widgets (mutable). Use <code>StatelessWidget</code> for static content and <code>StatefulWidget</code> for interactive content.",
      example: `import 'package:flutter/material.dart';

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Demo',
      home: Scaffold(
        appBar: AppBar(
          title: Text('Welcome to Flutter'),
        ),
        body: Center(
          child: Text('Hello World'),
        ),
      ),
    );
  }
}`
    },
    {
      id: "layout",
      title: "Layout Widgets",
      what: "Flutter provides a rich set of layout widgets to arrange your UI elements. These include Row, Column, Stack, ListView, GridView, and more.",
      why: "Layout widgets help you create responsive and adaptive UIs that work across different screen sizes and orientations.",
      how: "Combine layout widgets to achieve complex designs. Use <code>Row</code> for horizontal arrangements and <code>Column</code> for vertical arrangements.",
      example: `import 'package:flutter/material.dart';

class MyLayoutDemo extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceEvenly,
          children: [
            Icon(Icons.star, color: Colors.red),
            Icon(Icons.star, color: Colors.green),
            Icon(Icons.star, color: Colors.blue),
          ],
        ),
        Container(
          margin: EdgeInsets.all(10),
          padding: EdgeInsets.all(20),
          color: Colors.amber,
          child: Text('Container Widget'),
        ),
      ],
    );
  }
}`
    },
    {
      id: "assets",
      title: "Working with Assets",
      what: "Flutter allows you to include assets like images, fonts, and other files in your application package.",
      why: "Assets are essential for creating rich applications with custom images, icons, and fonts.",
      how: "Declare assets in pubspec.yaml and access them using AssetImage or specific widgets like Image.asset.",
      example: `# pubspec.yaml
flutter:
  assets:
    - assets/images/logo.png
    - assets/images/profile.jpg
    - assets/fonts/
  fonts:
    - family: CustomFont
      fonts:
        - asset: assets/fonts/CustomFont-Regular.ttf
        - asset: assets/fonts/CustomFont-Bold.ttf
          weight: 700

// Dart code
import 'package:flutter/material.dart';

class AssetDemo extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Assets Demo'),
      ),
      body: Column(
        children: [
          // Image asset
          Image.asset(
            'assets/images/logo.png',
            width: 100,
            height: 100,
          ),
          
          // Network image
          Image.network(
            'https://example.com/image.jpg',
            width: 100,
            height: 100,
          ),
          
          // Icon
          Icon(
            Icons.favorite,
            color: Colors.red,
            size: 48,
          ),
          
          // Text with custom font
          Text(
            'Custom Font Text',
            style: TextStyle(
              fontFamily: 'CustomFont',
              fontSize: 24,
            ),
          ),
        ],
      ),
    );
  }
}`
    },
    {
      id: "basic-ui",
      title: "Basic UI Components",
      what: "Flutter provides a comprehensive set of pre-designed widgets for common UI components like buttons, text fields, cards, and more.",
      why: "Pre-built UI components save development time and ensure consistency with platform design guidelines.",
      how: "Use Material or Cupertino widgets for platform-specific designs. Customize appearance using properties and themes.",
      example: `import 'package:flutter/material.dart';

class BasicUIComponents extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Basic UI Components'),
      ),
      body: Padding(
        padding: EdgeInsets.all(16.0),
        child: Column(
          children: [
            // Text
            Text(
              'Hello Flutter!',
              style: TextStyle(
                fontSize: 24,
                fontWeight: FontWeight.bold,
              ),
            ),
            
            SizedBox(height: 20),
            
            // TextField
            TextField(
              decoration: InputDecoration(
                labelText: 'Enter your name',
                border: OutlineInputBorder(),
              ),
            ),
            
            SizedBox(height: 20),
            
            // Elevated Button
            ElevatedButton(
              onPressed: () {
                print('Button pressed!');
              },
              child: Text('Click Me'),
            ),
            
            SizedBox(height: 20),
            
            // Outline Button
            OutlinedButton(
              onPressed: () {
                // Handle button press
              },
              child: Text('Outline Button'),
            ),
            
            SizedBox(height: 20),
            
            // Card
            Card(
              elevation: 4,
              child: Padding(
                padding: EdgeInsets.all(16.0),
                child: Column(
                  children: [
                    Text('Card Title'),
                    Text('Card content goes here'),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}`
    },
    {
      id: "navigation",
      title: "Navigation and Routing",
      what: "Flutter provides mechanisms to navigate between different screens (routes) in your application.",
      why: "Navigation is essential for creating multi-screen applications with logical flow between different views.",
      how: "Use Navigator.push() and Navigator.pop() for basic navigation. Define named routes in MaterialApp for more complex navigation.",
      example: `import 'package:flutter/material.dart';

// First screen
class FirstScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('First Screen'),
      ),
      body: Center(
        child: ElevatedButton(
          onPressed: () {
            // Navigate to second screen
            Navigator.push(
              context,
              MaterialPageRoute(
                builder: (context) => SecondScreen(),
              ),
            );
          },
          child: Text('Go to Second Screen'),
        ),
      ),
    );
  }
}

// Second screen
class SecondScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Second Screen'),
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('This is the second screen'),
            ElevatedButton(
              onPressed: () {
                // Go back to first screen
                Navigator.pop(context);
              },
              child: Text('Go Back'),
            ),
          ],
        ),
      ),
    );
  }
}

// Named routes in MaterialApp
class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Navigation Demo',
      initialRoute: '/',
      routes: {
        '/': (context) => FirstScreen(),
        '/second': (context) => SecondScreen(),
      },
    );
  }
}

// Navigate using named routes
ElevatedButton(
  onPressed: () {
    Navigator.pushNamed(context, '/second');
  },
  child: Text('Go to Second Screen'),
)`
    },
    {
      id: "state-management",
      title: "State Management",
      what: "State management in Flutter involves managing data that changes over time and affects the UI.",
      why: "Proper state management is crucial for building responsive and predictable applications.",
      how: "Use setState() for local state, and packages like Provider, Riverpod, or Bloc for application-wide state management.",
      example: `import 'package:flutter/material.dart';

// 1. Local state with setState
class Counter extends StatefulWidget {
  @override
  _CounterState createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int _count = 0;

  void _increment() {
    setState(() {
      _count++;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text('Count: $_count'),
        ElevatedButton(
          onPressed: _increment,
          child: Text('Increment'),
        ),
      ],
    );
  }
}

// 2. State management with Provider
// pubspec.yaml
// dependencies:
//   provider: ^6.0.0

import 'package:provider/provider.dart';

// State model
class CounterModel extends ChangeNotifier {
  int _count = 0;
  int get count => _count;

  void increment() {
    _count++;
    notifyListeners();
  }

  void decrement() {
    _count--;
    notifyListeners();
  }
}

// Provider setup in main
class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (context) => CounterModel(),
      child: MaterialApp(
        title: 'Provider Demo',
        home: HomeScreen(),
      ),
    );
  }
}

// Consuming the provider
class HomeScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Provider Demo')),
      body: Center(
        child: Consumer<CounterModel>(
          builder: (context, counter, child) {
            return Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text('Count: \${counter.count}'),
                ElevatedButton(
                  onPressed: counter.increment,
                  child: Text('Increment'),
                ),
                ElevatedButton(
                  onPressed: counter.decrement,
                  child: Text('Decrement'),
                ),
              ],
            );
          },
        ),
      ),
    );
  }
}

// 3. Global state access
class AnotherScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    // Access provider without rebuilding on changes
    final counter = Provider.of<CounterModel>(context, listen: false);
    
    return Scaffold(
      appBar: AppBar(title: Text('Another Screen')),
      body: Center(
        child: ElevatedButton(
          onPressed: () {
            counter.increment();
            // Navigate back to see updated count
            Navigator.pop(context);
          },
          child: Text('Increment and Go Back'),
        ),
      ),
    );
  }
}`
    },
    {
      id: "forms",
      title: "Forms and Validation",
      what: "Forms in Flutter allow users to input data, which can then be validated and processed.",
      why: "Forms are essential for collecting user input and enabling interactions with your application.",
      how: "Use Form and TextFormField widgets with validation functions to create and validate forms.",
      example: `import 'package:flutter/material.dart';

class FormExample extends StatefulWidget {
  @override
  _FormExampleState createState() => _FormExampleState();
}

class _FormExampleState extends State<FormExample> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();

  @override
  void dispose() {
    _nameController.dispose();
    _emailController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  // Validation functions
  String? _validateName(String? value) {
    if (value == null || value.isEmpty) {
      return 'Name is required';
    }
    if (value.length < 2) {
      return 'Name must be at least 2 characters';
    }
    return null;
  }

  String? _validateEmail(String? value) {
    if (value == null || value.isEmpty) {
      return 'Email is required';
    }
    if (!RegExp(r'^[^@]+@[^@]+\.[^@]+').hasMatch(value)) {
      return 'Please enter a valid email';
    }
    return null;
  }

  String? _validatePassword(String? value) {
    if (value == null || value.isEmpty) {
      return 'Password is required';
    }
    if (value.length < 6) {
      return 'Password must be at least 6 characters';
    }
    return null;
  }

  void _submitForm() {
    if (_formKey.currentState!.validate()) {
      // Form is valid, process the data
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Processing Data')),
      );
      
      // Access form data
      print('Name: \${_nameController.text}');
      print('Email: \${_emailController.text}');
      print('Password: \${_passwordController.text}');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Form Example')),
      body: Padding(
        padding: EdgeInsets.all(16.0),
        child: Form(
          key: _formKey,
          child: Column(
            children: [
              // Name field
              TextFormField(
                controller: _nameController,
                decoration: InputDecoration(
                  labelText: 'Name',
                  border: OutlineInputBorder(),
                ),
                validator: _validateName,
              ),
              SizedBox(height: 16),

              // Email field
              TextFormField(
                controller: _emailController,
                decoration: InputDecoration(
                  labelText: 'Email',
                  border: OutlineInputBorder(),
                ),
                keyboardType: TextInputType.emailAddress,
                validator: _validateEmail,
              ),
              SizedBox(height: 16),

              // Password field
              TextFormField(
                controller: _passwordController,
                decoration: InputDecoration(
                  labelText: 'Password',
                  border: OutlineInputBorder(),
                ),
                obscureText: true,
                validator: _validatePassword,
              ),
              SizedBox(height: 24),

              // Submit button
              ElevatedButton(
                onPressed: _submitForm,
                child: Text('Submit'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

// Advanced form with custom validation
class AdvancedForm extends StatefulWidget {
  @override
  _AdvancedFormState createState() => _AdvancedFormState();
}

class _AdvancedFormState extends State<AdvancedForm> {
  final _formKey = GlobalKey<FormState>();
  String? _selectedGender;
  bool _acceptTerms = false;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Advanced Form')),
      body: Padding(
        padding: EdgeInsets.all(16.0),
        child: Form(
          key: _formKey,
          child: Column(
            children: [
              // Dropdown field
              DropdownButtonFormField<String>(
                decoration: InputDecoration(
                  labelText: 'Gender',
                  border: OutlineInputBorder(),
                ),
                value: _selectedGender,
                items: ['Male', 'Female', 'Other']
                    .map((gender) => DropdownMenuItem(
                          value: gender,
                          child: Text(gender),
                        ))
                    .toList(),
                onChanged: (value) {
                  setState(() {
                    _selectedGender = value;
                  });
                },
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return 'Please select a gender';
                  }
                  return null;
                },
              ),
              SizedBox(height: 16),

              // Checkbox field
              FormField<bool>(
                builder: (FormFieldState<bool> state) {
                  return Column(
                    children: [
                      CheckboxListTile(
                        title: Text('I accept the terms and conditions'),
                        value: _acceptTerms,
                        onChanged: (value) {
                          setState(() {
                            _acceptTerms = value!;
                            state.didChange(value);
                          });
                        },
                        controlAffinity: ListTileControlAffinity.leading,
                      ),
                      if (state.hasError)
                        Text(
                          state.errorText!,
                          style: TextStyle(color: Colors.red, fontSize: 12),
                        ),
                    ],
                  );
                },
                validator: (value) {
                  if (!_acceptTerms) {
                    return 'You must accept the terms and conditions';
                  }
                  return null;
                },
              ),
              SizedBox(height: 24),

              // Submit button
              ElevatedButton(
                onPressed: () {
                  if (_formKey.currentState!.validate()) {
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(content: Text('Form Submitted Successfully')),
                    );
                  }
                },
                child: Text('Submit'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}`
    },
    {
      id: "networking",
      title: "Networking and APIs",
      what: "Networking in Flutter allows you to communicate with web services and APIs to fetch or send data.",
      why: "Most mobile applications need to communicate with backend services to provide dynamic content and functionality.",
      how: "Use the http package to make HTTP requests. Handle responses and errors appropriately.",
      example: `import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

// 1. Simple GET request
class UserListScreen extends StatefulWidget {
  @override
  _UserListScreenState createState() => _UserListScreenState();
}

class _UserListScreenState extends State<UserListScreen> {
  List<dynamic> _users = [];
  bool _isLoading = true;
  String _errorMessage = '';

  @override
  void initState() {
    super.initState();
    _fetchUsers();
  }

  Future<void> _fetchUsers() async {
    try {
      final response = await http.get(
        Uri.parse('https://jsonplaceholder.typicode.com/users'),
      );

      if (response.statusCode == 200) {
        setState(() {
          _users = json.decode(response.body);
          _isLoading = false;
        });
      } else {
        setState(() {
          _errorMessage = 'Failed to load users';
          _isLoading = false;
        });
      }
    } catch (error) {
      setState(() {
        _errorMessage = 'Error: \$error';
        _isLoading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) {
      return Scaffold(
        appBar: AppBar(title: Text('Users')),
        body: Center(child: CircularProgressIndicator()),
      );
    }

    if (_errorMessage.isNotEmpty) {
      return Scaffold(
        appBar: AppBar(title: Text('Users')),
        body: Center(child: Text(_errorMessage)),
      );
    }

    return Scaffold(
      appBar: AppBar(title: Text('Users')),
      body: ListView.builder(
        itemCount: _users.length,
        itemBuilder: (context, index) {
          final user = _users[index];
          return ListTile(
            title: Text(user['name']),
            subtitle: Text(user['email']),
          );
        },
      ),
    );
  }
}

// 2. POST request with error handling
class CreateUserScreen extends StatefulWidget {
  @override
  _CreateUserScreenState createState() => _CreateUserScreenState();
}

class _CreateUserScreenState extends State<CreateUserScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _emailController = TextEditingController();
  bool _isLoading = false;

  Future<void> _createUser() async {
    if (_formKey.currentState!.validate()) {
      setState(() {
        _isLoading = true;
      });

      try {
        final response = await http.post(
          Uri.parse('https://jsonplaceholder.typicode.com/users'),
          headers: <String, String>{
            'Content-Type': 'application/json; charset=UTF-8',
          },
          body: jsonEncode(<String, String>{
            'name': _nameController.text,
            'email': _emailController.text,
          }),
        );

        if (response.statusCode == 201) {
          // User created successfully
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text('User created successfully')),
          );
          
          // Clear form
          _nameController.clear();
          _emailController.clear();
        } else {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text('Failed to create user')),
          );
        }
      } catch (error) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Error: \$error')),
        );
      } finally {
        setState(() {
          _isLoading = false;
        });
      }
    }
  }

  @override
  void dispose() {
    _nameController.dispose();
    _emailController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Create User')),
      body: Padding(
        padding: EdgeInsets.all(16.0),
        child: Form(
          key: _formKey,
          child: Column(
            children: [
              TextFormField(
                controller: _nameController,
                decoration: InputDecoration(labelText: 'Name'),
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return 'Please enter a name';
                  }
                  return null;
                },
              ),
              TextFormField(
                controller: _emailController,
                decoration: InputDecoration(labelText: 'Email'),
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return 'Please enter an email';
                  }
                  if (!RegExp(r'^[^@]+@[^@]+\.[^@]+').hasMatch(value)) {
                    return 'Please enter a valid email';
                  }
                  return null;
                },
              ),
              SizedBox(height: 24),
              ElevatedButton(
                onPressed: _isLoading ? null : _createUser,
                child: _isLoading
                    ? CircularProgressIndicator()
                    : Text('Create User'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

// 3. Using a service class for API calls
class ApiService {
  static const String _baseUrl = 'https://jsonplaceholder.typicode.com';

  // GET request
  static Future<List<dynamic>> fetchUsers() async {
    final response = await http.get(Uri.parse('\$_baseUrl/users'));
    
    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to load users');
    }
  }

  // POST request
  static Future<dynamic> createUser(Map<String, dynamic> userData) async {
    final response = await http.post(
      Uri.parse('\$_baseUrl/users'),
      headers: <String, String>{
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: jsonEncode(userData),
    );

    if (response.statusCode == 201) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to create user');
    }
  }

  // PUT request
  static Future<dynamic> updateUser(int id, Map<String, dynamic> userData) async {
    final response = await http.put(
      Uri.parse('\$_baseUrl/users/\$id'),
      headers: <String, String>{
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: jsonEncode(userData),
    );

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to update user');
    }
  }

  // DELETE request
  static Future<void> deleteUser(int id) async {
    final response = await http.delete(Uri.parse('\$_baseUrl/users/\$id'));

    if (response.statusCode != 200) {
      throw Exception('Failed to delete user');
    }
  }
}

// Using the service class
class UserServiceScreen extends StatefulWidget {
  @override
  _UserServiceScreenState createState() => _UserServiceScreenState();
}

class _UserServiceScreenState extends State<UserServiceScreen> {
  List<dynamic> _users = [];
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    _loadUsers();
  }

  Future<void> _loadUsers() async {
    try {
      final users = await ApiService.fetchUsers();
      setState(() {
        _users = users;
        _isLoading = false;
      });
    } catch (error) {
      setState(() {
        _isLoading = false;
      });
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Error loading users: \$error')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) {
      return Scaffold(
        appBar: AppBar(title: Text('Users (Service)')),
        body: Center(child: CircularProgressIndicator()),
      );
    }

    return Scaffold(
      appBar: AppBar(title: Text('Users (Service)')),
      body: ListView.builder(
        itemCount: _users.length,
        itemBuilder: (context, index) {
          final user = _users[index];
          return ListTile(
            title: Text(user['name']),
            subtitle: Text(user['email']),
          );
        },
      ),
    );
  }
}`
    },
    {
      id: "animations",
      title: "Animations",
      what: "Animations in Flutter allow you to create smooth transitions and interactive UI elements.",
      why: "Animations enhance user experience by providing visual feedback and making the interface more engaging.",
      how: "Use the AnimationController, Tween, and AnimatedBuilder widgets, or simpler widgets like AnimatedContainer and FadeTransition.",
      example: `import 'package:flutter/material.dart';

// 1. Implicit animations with AnimatedContainer
class AnimatedContainerExample extends StatefulWidget {
  @override
  _AnimatedContainerExampleState createState() =>
      _AnimatedContainerExampleState();
}

class _AnimatedContainerExampleState extends State<AnimatedContainerExample> {
  bool _isLarge = false;
  bool _isRed = false;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('AnimatedContainer')),
      body: Center(
        child: GestureDetector(
          onTap: () {
            setState(() {
              _isLarge = !_isLarge;
              _isRed = !_isRed;
            });
          },
          child: AnimatedContainer(
            duration: Duration(seconds: 1),
            width: _isLarge ? 200.0 : 100.0,
            height: _isLarge ? 200.0 : 100.0,
            color: _isRed ? Colors.red : Colors.blue,
            curve: Curves.easeInOut,
            child: Center(
              child: Text(
                'Tap me!',
                style: TextStyle(color: Colors.white, fontSize: 20),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

// 2. Explicit animations with AnimationController
class ExplicitAnimationExample extends StatefulWidget {
  @override
  _ExplicitAnimationExampleState createState() =>
      _ExplicitAnimationExampleState();
}

class _ExplicitAnimationExampleState extends State<ExplicitAnimationExample>
    with TickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _animation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      duration: Duration(seconds: 2),
      vsync: this,
    );

    _animation = Tween<double>(begin: 0, end: 300).animate(_controller);
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Explicit Animation')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            AnimatedBuilder(
              animation: _animation,
              builder: (context, child) {
                return Container(
                  width: _animation.value,
                  height: _animation.value,
                  color: Colors.blue,
                  child: Center(
                    child: Text(
                      'Animated!',
                      style: TextStyle(color: Colors.white),
                    ),
                  ),
                );
              },
            ),
            SizedBox(height: 20),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                ElevatedButton(
                  onPressed: () {
                    _controller.forward();
                  },
                  child: Text('Forward'),
                ),
                SizedBox(width: 10),
                ElevatedButton(
                  onPressed: () {
                    _controller.reverse();
                  },
                  child: Text('Reverse'),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

// 3. Hero animation for shared element transitions
class HeroAnimationExample extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Hero Animation')),
      body: GestureDetector(
        onTap: () {
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (context) => DetailScreen(),
            ),
          );
        },
        child: Hero(
          tag: 'flutter-logo',
          child: Image.asset(
            'assets/images/flutter_logo.png',
            width: 100,
            height: 100,
          ),
        ),
      ),
    );
  }
}

class DetailScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Detail Screen')),
      body: Center(
        child: Hero(
          tag: 'flutter-logo',
          child: Image.asset(
            'assets/images/flutter_logo.png',
            width: 300,
            height: 300,
          ),
        ),
      ),
    );
  }
}

// 4. Staggered animations
class StaggeredAnimationExample extends StatefulWidget {
  @override
  _StaggeredAnimationExampleState createState() =>
      _StaggeredAnimationExampleState();
}

class _StaggeredAnimationExampleState extends State<StaggeredAnimationExample>
    with TickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _opacity;
  late Animation<double> _size;
  late Animation<EdgeInsets> _padding;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      duration: Duration(milliseconds: 2000),
      vsync: this,
    );

    _opacity = Tween<double>(begin: 0.0, end: 1.0).animate(
      CurvedAnimation(
        parent: _controller,
        curve: Interval(0.0, 0.5, curve: Curves.easeInOut),
      ),
    );

    _size = Tween<double>(begin: 0.0, end: 200.0).animate(
      CurvedAnimation(
        parent: _controller,
        curve: Interval(0.25, 0.75, curve: Curves.easeInOut),
      ),
    );

    _padding = EdgeInsetsTween(
      begin: EdgeInsets.all(0.0),
      end: EdgeInsets.all(20.0),
    ).animate(
      CurvedAnimation(
        parent: _controller,
        curve: Interval(0.5, 1.0, curve: Curves.easeInOut),
      ),
    );
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Staggered Animation')),
      body: Center(
        child: AnimatedBuilder(
          animation: _controller,
          builder: (context, child) {
            return Opacity(
              opacity: _opacity.value,
              child: Container(
                padding: _padding.value,
                child: Container(
                  width: _size.value,
                  height: _size.value,
                  color: Colors.blue,
                  child: Center(
                    child: Text(
                      'Staggered!',
                      style: TextStyle(color: Colors.white, fontSize: 20),
                    ),
                  ),
                ),
              ),
            );
          },
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {
          if (_controller.isCompleted) {
            _controller.reverse();
          } else {
            _controller.forward();
          }
        },
        child: Icon(Icons.play_arrow),
      ),
    );
  }
}`
    },
    {
      id: "persistence",
      title: "Data Persistence",
      what: "Data persistence allows you to store data locally on the device so it persists between app sessions.",
      why: "Local data storage is essential for offline functionality, caching, and maintaining user preferences.",
      how: "Use shared_preferences for simple key-value storage, or SQLite for more complex relational data.",
      example: `import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart';

// 1. Using shared_preferences for simple data
class SharedPreferencesExample extends StatefulWidget {
  @override
  _SharedPreferencesExampleState createState() =>
      _SharedPreferencesExampleState();
}

class _SharedPreferencesExampleState extends State<SharedPreferencesExample> {
  int _counter = 0;

  @override
  void initState() {
    super.initState();
    _loadCounter();
  }

  Future<void> _loadCounter() async {
    final prefs = await SharedPreferences.getInstance();
    setState(() {
      _counter = prefs.getInt('counter') ?? 0;
    });
  }

  Future<void> _incrementCounter() async {
    final prefs = await SharedPreferences.getInstance();
    setState(() {
      _counter++;
    });
    await prefs.setInt('counter', _counter);
  }

  Future<void> _resetCounter() async {
    final prefs = await SharedPreferences.getInstance();
    setState(() {
      _counter = 0;
    });
    await prefs.setInt('counter', 0);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Shared Preferences')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('Counter Value:'),
            Text(
              '$_counter',
              style: Theme.of(context).textTheme.headline4,
            ),
          ],
        ),
      ),
      floatingActionButton: Column(
        mainAxisAlignment: MainAxisAlignment.end,
        children: [
          FloatingActionButton(
            onPressed: _resetCounter,
            tooltip: 'Reset',
            child: Icon(Icons.refresh),
          ),
          SizedBox(height: 10),
          FloatingActionButton(
            onPressed: _incrementCounter,
            tooltip: 'Increment',
            child: Icon(Icons.add),
          ),
        ],
      ),
    );
  }
}

// 2. Using SQLite for structured data
class Todo {
  final int? id;
  final String title;
  final bool isCompleted;

  Todo({this.id, required this.title, this.isCompleted = false});

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'title': title,
      'isCompleted': isCompleted ? 1 : 0,
    };
  }

  factory Todo.fromMap(Map<String, dynamic> map) {
    return Todo(
      id: map['id'],
      title: map['title'],
      isCompleted: map['isCompleted'] == 1,
    );
  }
}

class DatabaseHelper {
  static final DatabaseHelper instance = DatabaseHelper._init();
  static Database? _db;

  DatabaseHelper._init();

  Future<Database> get database async {
    if (_db != null) return _db!;
    _db = await _initDB();
    return _db!;
  }

  Future<Database> _initDB() async {
    final dbPath = await getDatabasesPath();
    final path = join(dbPath, 'todos.db');

    return await openDatabase(
      path,
      version: 1,
      onCreate: _createDB,
    );
  }

  Future<void> _createDB(Database db, int version) async {
    await db.execute('''
      CREATE TABLE todos(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        isCompleted INTEGER NOT NULL
      )
    ''');
  }

  Future<int> insertTodo(Todo todo) async {
    final db = await database;
    return await db.insert('todos', todo.toMap());
  }

  Future<List<Todo>> getTodos() async {
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query('todos');

    return List.generate(maps.length, (i) {
      return Todo.fromMap(maps[i]);
    });
  }

  Future<int> updateTodo(Todo todo) async {
    final db = await database;
    return await db.update(
      'todos',
      todo.toMap(),
      where: 'id = ?',
      whereArgs: [todo.id],
    );
  }

  Future<int> deleteTodo(int id) async {
    final db = await database;
    return await db.delete(
      'todos',
      where: 'id = ?',
      whereArgs: [id],
    );
  }
}

class TodoListScreen extends StatefulWidget {
  @override
  _TodoListScreenState createState() => _TodoListScreenState();
}

class _TodoListScreenState extends State<TodoListScreen> {
  final TextEditingController _controller = TextEditingController();
  List<Todo> _todos = [];

  @override
  void initState() {
    super.initState();
    _refreshTodos();
  }

  Future<void> _refreshTodos() async {
    final data = await DatabaseHelper.instance.getTodos();
    setState(() {
      _todos = data;
    });
  }

  Future<void> _addTodo() async {
    if (_controller.text.isNotEmpty) {
      final todo = Todo(title: _controller.text);
      await DatabaseHelper.instance.insertTodo(todo);
      _controller.clear();
      _refreshTodos();
    }
  }

  Future<void> _toggleTodoStatus(Todo todo) async {
    final updatedTodo = Todo(
      id: todo.id,
      title: todo.title,
      isCompleted: !todo.isCompleted,
    );
    await DatabaseHelper.instance.updateTodo(updatedTodo);
    _refreshTodos();
  }

  Future<void> _deleteTodo(int id) async {
    await DatabaseHelper.instance.deleteTodo(id);
    _refreshTodos();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('SQLite Todos')),
      body: Column(
        children: [
          Padding(
            padding: EdgeInsets.all(16.0),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _controller,
                    decoration: InputDecoration(
                      labelText: 'Add a new todo',
                      border: OutlineInputBorder(),
                    ),
                  ),
                ),
                SizedBox(width: 10),
                ElevatedButton(
                  onPressed: _addTodo,
                  child: Text('Add'),
                ),
              ],
            ),
          ),
          Expanded(
            child: ListView.builder(
              itemCount: _todos.length,
              itemBuilder: (context, index) {
                final todo = _todos[index];
                return ListTile(
                  leading: Checkbox(
                    value: todo.isCompleted,
                    onChanged: (value) => _toggleTodoStatus(todo),
                  ),
                  title: Text(
                    todo.title,
                    style: TextStyle(
                      decoration: todo.isCompleted
                          ? TextDecoration.lineThrough
                          : null,
                    ),
                  ),
                  trailing: IconButton(
                    icon: Icon(Icons.delete),
                    onPressed: () => _deleteTodo(todo.id!),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}`
    },
    {
      id: "testing",
      title: "Testing Flutter Apps",
      what: "Testing ensures your Flutter applications work correctly and continue to function as you make changes.",
      why: "Testing helps catch bugs early, ensures code quality, and makes refactoring safer.",
      how: "Use widget tests for UI components, unit tests for business logic, and integration tests for end-to-end testing.",
      example: `// pubspec.yaml
// dev_dependencies:
//   flutter_test:
//     sdk: flutter
//   integration_test:
//     sdk: flutter
//   test: ^1.16.0

// 1. Unit tests
// test/calculator_test.dart
import 'package:test/test.dart';

class Calculator {
  int add(int a, int b) => a + b;
  int subtract(int a, int b) => a - b;
  int multiply(int a, int b) => a * b;
  double divide(int a, int b) {
    if (b == 0) throw Exception('Division by zero');
    return a / b;
  }
}

void main() {
  group('Calculator', () {
    late Calculator calculator;

    setUp(() {
      calculator = Calculator();
    });

    test('add two numbers', () {
      expect(calculator.add(2, 3), 5);
    });

    test('subtract two numbers', () {
      expect(calculator.subtract(5, 3), 2);
    });

    test('multiply two numbers', () {
      expect(calculator.multiply(3, 4), 12);
    });

    test('divide two numbers', () {
      expect(calculator.divide(10, 2), 5);
    });

    test('divide by zero throws exception', () {
      expect(() => calculator.divide(10, 0), throwsException);
    });
  });
}

// 2. Widget tests
// test/widget_test.dart
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('Counter increments smoke test', (WidgetTester tester) async {
    // Build our app and trigger a frame.
    await tester.pumpWidget(MyApp());

    // Verify that our counter starts at 0.
    expect(find.text('0'), findsOneWidget);
    expect(find.text('1'), findsNothing);

    // Tap the '+' icon and trigger a frame.
    await tester.tap(find.byIcon(Icons.add));
    await tester.pump();

    // Verify that our counter has incremented.
    expect(find.text('0'), findsNothing);
    expect(find.text('1'), findsOneWidget);
  });

  testWidgets('Text field test', (WidgetTester tester) async {
    final TextEditingController controller = TextEditingController();

    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: TextField(
            controller: controller,
            decoration: InputDecoration(labelText: 'Test Field'),
          ),
        ),
      ),
    );

    // Enter text in the text field
    await tester.enterText(find.byType(TextField), 'Hello World');

    // Verify the text was entered
    expect(controller.text, 'Hello World');
  });
}

// 3. Integration tests
// integration_test/app_test.dart
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';
import 'package:my_app/main.dart' as app;

void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();

  group('end-to-end test', () {
    testWidgets('tap on the floating action button, verify counter',
        (WidgetTester tester) async {
      app.main();
      await tester.pumpAndSettle();

      // Verify the counter starts at 0.
      expect(find.text('0'), findsOneWidget);

      // Finds the floating action button to tap on.
      final Finder fab = find.byTooltip('Increment');

      // Emulate a tap on the floating action button.
      await tester.tap(fab);

      // Trigger a frame.
      await tester.pumpAndSettle();

      // Verify the counter increments by 1.
      expect(find.text('1'), findsOneWidget);
    });
  });
}

// 4. Testing with mocks
// test/service_test.dart
import 'package:test/test.dart';
import 'package:mockito/mockito.dart';
import 'package:mockito/annotations.dart';
import 'package:http/http.dart' as http;

// Generate mocks with build_runner
// flutter pub run build_runner build

class HttpService {
  final http.Client client;

  HttpService(this.client);

  Future<String> fetchData() async {
    final response = await client.get(Uri.parse('https://api.example.com/data'));
    if (response.statusCode == 200) {
      return response.body;
    } else {
      throw Exception('Failed to load data');
    }
  }
}

// Mock class
class MockHttpClient extends Mock implements http.Client {}

@GenerateMocks([MockHttpClient])
void main() {
  group('HttpService', () {
    late HttpService service;
    late MockHttpClient mockClient;

    setUp(() {
      mockClient = MockHttpClient();
      service = HttpService(mockClient);
    });

    test('returns data when http call completes successfully', () async {
      // Arrange
      final response = http.Response('{"data": "test"}', 200);
      when(mockClient.get(Uri.parse('https://api.example.com/data')))
          .thenAnswer((_) async => response);

      // Act
      final result = await service.fetchData();

      // Assert
      expect(result, '{"data": "test"}');
      verify(mockClient.get(Uri.parse('https://api.example.com/data'))).called(1);
    });

    test('throws exception when http call fails', () async {
      // Arrange
      final response = http.Response('Not Found', 404);
      when(mockClient.get(Uri.parse('https://api.example.com/data')))
          .thenAnswer((_) async => response);

      // Act & Assert
      expect(service.fetchData(), throwsException);
    });
  });
}`
    },
    {
      id: "performance",
      title: "Performance Optimization",
      what: "Performance optimization techniques help improve the speed and responsiveness of Flutter applications.",
      why: "Optimized applications provide better user experiences, consume less battery, and use system resources more efficiently.",
      how: "Use techniques like lazy loading, caching, and optimizing widget rebuilds to improve performance.",
      example: `import 'package:flutter/material.dart';

// 1. Using const widgets to prevent unnecessary rebuilds
class OptimizedWidget extends StatelessWidget {
  const OptimizedWidget({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Optimized App'), // const widget
      ),
      body: const ListView.builder(
        itemCount: 1000,
        itemBuilder: (context, index) {
          return const ListTile(
            title: Text('Item'), // const widget
          );
        },
      ),
    );
  }
}

// 2. Using ListView.builder for lazy loading
class LazyLoadingList extends StatelessWidget {
  final List<String> items = List.generate(10000, (index) => 'Item \$index');

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Lazy Loading')),
      body: ListView.builder(
        itemCount: items.length,
        itemBuilder: (context, index) {
          return ListTile(
            title: Text(items[index]),
          );
        },
      ),
    );
  }
}

// 3. Using FutureBuilder with proper error handling
class FutureBuilderExample extends StatelessWidget {
  Future<List<String>> _fetchData() async {
    // Simulate network delay
    await Future.delayed(Duration(seconds: 2));
    
    // Simulate possible error
    if (DateTime.now().millisecond % 2 == 0) {
      throw Exception('Network error');
    }
    
    return List.generate(20, (index) => 'Item \$index');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('FutureBuilder')),
      body: FutureBuilder<List<String>>(
        future: _fetchData(),
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return Center(child: CircularProgressIndicator());
          } else if (snapshot.hasError) {
            return Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text('Error: \${snapshot.error}'),
                  ElevatedButton(
                    onPressed: () {
                      // Refresh by rebuilding the widget
                      (context as Element).markNeedsBuild();
                    },
                    child: Text('Retry'),
                  ),
                ],
              ),
            );
          } else if (snapshot.hasData) {
            return ListView.builder(
              itemCount: snapshot.data!.length,
              itemBuilder: (context, index) {
                return ListTile(
                  title: Text(snapshot.data![index]),
                );
              },
            );
          } else {
            return Center(child: Text('No data'));
          }
        },
      ),
    );
  }
}

// 4. Memory optimization with image caching
class ImageOptimizationExample extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Image Optimization')),
      body: ListView.builder(
        itemCount: 50,
        itemBuilder: (context, index) {
          return Card(
            child: Column(
              children: [
                // Using cacheWidth and cacheHeight to reduce memory usage
                Image.network(
                  'https://picsum.photos/300/200?random=\$index',
                  width: 300,
                  height: 200,
                  fit: BoxFit.cover,
                  // Cache the image at the specified size
                  cacheWidth: 300,
                  cacheHeight: 200,
                ),
                Padding(
                  padding: EdgeInsets.all(8.0),
                  child: Text('Image \$index'),
                ),
              ],
            ),
          );
        },
      ),
    );
  }
}

// 5. Using keys properly to optimize widget rebuilds
class KeyOptimizationExample extends StatefulWidget {
  @override
  _KeyOptimizationExampleState createState() => _KeyOptimizationExampleState();
}

class _KeyOptimizationExampleState extends State<KeyOptimizationExample> {
  List<Item> items = [
    Item(id: 1, name: 'Item 1'),
    Item(id: 2, name: 'Item 2'),
    Item(id: 3, name: 'Item 3'),
  ];

  void _addItem() {
    setState(() {
      items.add(Item(id: items.length + 1, name: 'Item \${items.length + 1}'));
    });
  }

  void _removeItem(int id) {
    setState(() {
      items.removeWhere((item) => item.id == id);
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Key Optimization')),
      body: ListView(
        children: items
            .map((item) => ItemWidget(
                  key: ValueKey(item.id), // Using ValueKey for proper identification
                  item: item,
                  onRemove: () => _removeItem(item.id),
                ))
            .toList(),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _addItem,
        child: Icon(Icons.add),
      ),
    );
  }
}

class Item {
  final int id;
  final String name;

  Item({required this.id, required this.name});
}

class ItemWidget extends StatelessWidget {
  final Item item;
  final VoidCallback onRemove;

  const ItemWidget({
    Key? key,
    required this.item,
    required this.onRemove,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Card(
      child: ListTile(
        title: Text(item.name),
        trailing: IconButton(
          icon: Icon(Icons.delete),
          onPressed: onRemove,
        ),
      ),
    );
  }
}

// 6. Profiling and debugging performance
// Run: flutter pub run devtools
// Or use Flutter DevTools in your IDE

// Add performance monitoring in debug mode
class PerformanceMonitoringExample extends StatefulWidget {
  @override
  _PerformanceMonitoringExampleState createState() =>
      _PerformanceMonitoringExampleState();
}

class _PerformanceMonitoringExampleState
    extends State<PerformanceMonitoringExample> {
  int _counter = 0;

  void _incrementCounter() {
    setState(() {
      _counter++;
    });

    // In debug mode, you can add performance markers
    if (!kReleaseMode) {
      debugProfileBuildsEnabled = true;
      debugPrint('Counter incremented to \$_counter');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Performance Monitoring')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('You have pushed the button this many times:'),
            Text(
              '$_counter',
              style: Theme.of(context).textTheme.headline4,
            ),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _incrementCounter,
        tooltip: 'Increment',
        child: Icon(Icons.add),
      ),
    );
  }
}`
    },
    {
      id: "architecture",
      title: "App Architecture",
      what: "App architecture defines how your Flutter application is structured and organized.",
      why: "Good architecture makes your code more maintainable, scalable, and easier to understand.",
      how: "Organize your code into folders for models, views, controllers, services, and utilities. Use a consistent pattern throughout your app.",
      example: `// Project structure example:
// lib/
//   models/              # Data models
//   views/               # UI screens
//   controllers/         # Business logic
//   services/            # API services
//   widgets/             # Reusable widgets
//   utils/               # Utility functions
//   constants/           # App constants
//   main.dart            # Entry point

// 1. Model (lib/models/user.dart)
class User {
  final int id;
  final String name;
  final String email;
  final String avatar;

  User({
    required this.id,
    required this.name,
    required this.email,
    required this.avatar,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'],
      name: json['name'],
      email: json['email'],
      avatar: json['avatar'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'email': email,
      'avatar': avatar,
    };
  }
}

// 2. Service (lib/services/user_service.dart)
import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/user.dart';

class UserService {
  static const String _baseUrl = 'https://api.example.com';

  Future<List<User>> fetchUsers() async {
    final response = await http.get(Uri.parse('\$_baseUrl/users'));
    
    if (response.statusCode == 200) {
      final List<dynamic> data = json.decode(response.body);
      return data.map((json) => User.fromJson(json)).toList();
    } else {
      throw Exception('Failed to load users');
    }
  }

  Future<User> fetchUser(int id) async {
    final response = await http.get(Uri.parse('\$_baseUrl/users/\$id'));
    
    if (response.statusCode == 200) {
      return User.fromJson(json.decode(response.body));
    } else {
      throw Exception('Failed to load user');
    }
  }

  Future<User> createUser(User user) async {
    final response = await http.post(
      Uri.parse('\$_baseUrl/users'),
      headers: <String, String>{
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: jsonEncode(user.toJson()),
    );

    if (response.statusCode == 201) {
      return User.fromJson(json.decode(response.body));
    } else {
      throw Exception('Failed to create user');
    }
  }
}

// 3. Controller (lib/controllers/user_controller.dart)
import 'package:flutter/foundation.dart';
import '../models/user.dart';
import '../services/user_service.dart';

class UserController extends ChangeNotifier {
  final UserService _userService = UserService();
  List<User> _users = [];
  bool _isLoading = false;
  String _errorMessage = '';

  List<User> get users => _users;
  bool get isLoading => _isLoading;
  String get errorMessage => _errorMessage;

  Future<void> loadUsers() async {
    _isLoading = true;
    _errorMessage = '';
    notifyListeners();

    try {
      _users = await _userService.fetchUsers();
    } catch (error) {
      _errorMessage = error.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> addUser(User user) async {
    try {
      final newUser = await _userService.createUser(user);
      _users.add(newUser);
      notifyListeners();
    } catch (error) {
      _errorMessage = error.toString();
      notifyListeners();
    }
  }
}

// 4. View (lib/views/user_list_screen.dart)
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../controllers/user_controller.dart';
import '../models/user.dart';

class UserListScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (context) => UserController()..loadUsers(),
      child: Scaffold(
        appBar: AppBar(title: Text('Users')),
        body: Consumer<UserController>(
          builder: (context, controller, child) {
            if (controller.isLoading) {
              return Center(child: CircularProgressIndicator());
            }

            if (controller.errorMessage.isNotEmpty) {
              return Center(child: Text(controller.errorMessage));
            }

            return ListView.builder(
              itemCount: controller.users.length,
              itemBuilder: (context, index) {
                final user = controller.users[index];
                return UserListItem(user: user);
              },
            );
          },
        ),
      ),
    );
  }
}

// 5. Reusable Widget (lib/widgets/user_list_item.dart)
import 'package:flutter/material.dart';
import '../models/user.dart';

class UserListItem extends StatelessWidget {
  final User user;

  const UserListItem({Key? key, required this.user}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return ListTile(
      leading: CircleAvatar(
        backgroundImage: NetworkImage(user.avatar),
      ),
      title: Text(user.name),
      subtitle: Text(user.email),
      onTap: () {
        // Navigate to user detail screen
      },
    );
  }
}

// 6. Constants (lib/constants/app_constants.dart)
class AppConstants {
  static const String appName = 'My Flutter App';
  static const String apiBaseUrl = 'https://api.example.com';
  
  // Colors
  static const Color primaryColor = Color(0xFF3498db);
  static const Color secondaryColor = Color(0xFF2c3e50);
  
  // Text styles
  static const TextStyle headlineStyle = TextStyle(
    fontSize: 24,
    fontWeight: FontWeight.bold,
  );
}

// 7. Utilities (lib/utils/validation_utils.dart)
class ValidationUtils {
  static bool isValidEmail(String email) {
    return RegExp(r'^[^@]+@[^@]+\.[^@]+').hasMatch(email);
  }

  static bool isValidPassword(String password) {
    return password.length >= 6;
  }

  static String? validateEmail(String? value) {
    if (value == null || value.isEmpty) {
      return 'Email is required';
    }
    if (!isValidEmail(value)) {
      return 'Please enter a valid email';
    }
    return null;
  }

  static String? validatePassword(String? value) {
    if (value == null || value.isEmpty) {
      return 'Password is required';
    }
    if (!isValidPassword(value)) {
      return 'Password must be at least 6 characters';
    }
    return null;
  }
}

// 8. Main entry point (lib/main.dart)
import 'package:flutter/material.dart';
import 'views/user_list_screen.dart';
import 'constants/app_constants.dart';

void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: AppConstants.appName,
      theme: ThemeData(
        primaryColor: AppConstants.primaryColor,
        visualDensity: VisualDensity.adaptivePlatformDensity,
      ),
      home: UserListScreen(),
    );
  }
}`
    },
    {
      id: "publishing",
      title: "Publishing to App Stores",
      what: "Publishing involves preparing and submitting your Flutter app to the Apple App Store and Google Play Store.",
      why: "Publishing makes your app available to users worldwide and allows you to monetize your work.",
      how: "Follow platform-specific guidelines for app store optimization, testing, and submission.",
      example: `// 1. Preparing for release

// pubspec.yaml
name: my_flutter_app
description: A new Flutter project.
publish_to: 'none'
version: 1.0.0+1  // Increment this for each release

environment:
  sdk: ">=2.12.0 <3.0.0"

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.2

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_launcher_icons: ^0.9.2

# Generate app icons
flutter_icons:
  android: true
  ios: true
  image_path: "assets/icon/icon.png"

// 2. Building for Android release
// Generate keystore (run once)
// keytool -genkey -v -keystore ~/upload-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias upload

// android/key.properties
// storePassword=***
// keyPassword=***
// keyAlias=upload
// storeFile=../../../../../upload-keystore.jks

// android/app/build.gradle
// android {
//     signingConfigs {
//         release {
//             keyAlias keystoreProperties['keyAlias']
//             keyPassword keystoreProperties['keyPassword']
//             storeFile keystoreProperties['storeFile'] ? file(keystoreProperties['storeFile']) : null
//             storePassword keystoreProperties['storePassword']
//         }
//     }
//     buildTypes {
//         release {
//             signingConfig signingConfigs.release
//         }
//     }
// }

// Build release APK
// flutter build apk

// Build release app bundle (preferred for Play Store)
// flutter build appbundle

// 3. Building for iOS release
// Update version and build numbers in Xcode
// Open ios/Runner.xcworkspace in Xcode
// Update Bundle Identifier, Version, and Build in Runner target settings

// Build for iOS
// flutter build ios

// Archive and upload using Xcode
// Product > Archive
// Then use Organizer to upload to App Store

// 4. App store metadata preparation

// Android (Google Play Console)
/*
App name: My Awesome App
Short description: A brief description of your app
Full description: A detailed description of your app's features and benefits
Screenshots: High-quality screenshots showing key features
Graphics: Feature graphic, promo graphic
Categorization: Category, tags
Contact details: Email, website
Privacy policy: URL to privacy policy
*/

// iOS (App Store Connect)
/*
App name: My Awesome App
Subtitle: Brief tagline
Description: Detailed app description
Keywords: relevant, keywords, for, search
Screenshots: iPhone, iPad screenshots
App icon: 1024x1024 PNG
Promotional text: Optional promotional text
Support URL: URL to support page
Marketing URL: URL to marketing page
Privacy Policy URL: URL to privacy policy
*/

// 5. Version management
// lib/constants/version.dart
class AppVersion {
  static const String version = '1.0.0';
  static const int buildNumber = 1;
  
  static String get versionString => '\$version+\$buildNumber';
}

// 6. Release checklist
/*
[] Update version number in pubspec.yaml
[] Test on multiple devices and screen sizes
[] Run performance profiling
[] Check for memory leaks
[] Verify all features work correctly
[] Ensure app meets store guidelines
[] Prepare app store metadata
[] Create release notes
[] Test installation from store
[] Monitor crash reports after release
*/

// 7. Continuous deployment setup
// GitHub Actions workflow (.github/workflows/release.yml)
/*
name: Release

on:
  push:
    tags:
      - 'v*'

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Flutter
      uses: subosito/flutter-action@v1
      with:
        flutter-version: '2.5.0'
    
    - name: Install dependencies
      run: flutter pub get
    
    - name: Build APK
      run: flutter build apk --release
    
    - name: Create Release
      uses: actions/create-release@v1
      env:
        GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
      with:
        tag_name: \${{ github.ref }}
        release_name: Release \${{ github.ref }}
        draft: false
        prerelease: false
    
    - name: Upload APK
      uses: actions/upload-release-asset@v1
      env:
        GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
      with:
        upload_url: \${{ steps.create_release.outputs.upload_url }}
        asset_path: build/app/outputs/flutter-apk/app-release.apk
        asset_name: app-release.apk
        asset_content_type: application/vnd.android.package-archive
*/
    },
    {
      id: "plugins",
      title: "Creating Custom Plugins",
      what: "Custom plugins allow you to access platform-specific APIs and functionality that aren't available through Flutter's core plugins.",
      why: "Custom plugins are necessary when you need to use device features or APIs that Flutter doesn't provide out of the box.",
      how: "Create platform channels to communicate between Dart and native code (Java/Kotlin for Android, Objective-C/Swift for iOS).",
      example: `// 1. Platform channel setup in Dart
// lib/battery_plugin.dart
/*
import 'package:flutter/services.dart';

class Battery {
  static const MethodChannel _channel = MethodChannel('com.example/battery');

  static Future<int> get batteryLevel async {
    final int result = await _channel.invokeMethod('getBatteryLevel');
    return result;
  }
}

// 2. Android implementation (android/app/src/main/java/com/example/MainActivity.java)
/*
package com.example.myapp;

import androidx.annotation.NonNull;

import io.flutter.embedding.android.FlutterActivity;
import io.flutter.embedding.engine.FlutterEngine;
import io.flutter.plugin.common.MethodChannel;

public class MainActivity extends FlutterActivity {
    private static final String CHANNEL = "com.example/battery";

    @Override
    public void configureFlutterEngine(@NonNull FlutterEngine flutterEngine) {
        super.configureFlutterEngine(flutterEngine);
        new MethodChannel(flutterEngine.getDartExecutor().getBinaryMessenger(), CHANNEL)
                .setMethodCallHandler(
                        (call, result) -> {
                            if (call.method.equals("getBatteryLevel")) {
                                int batteryLevel = getBatteryLevel();
                                if (batteryLevel != -1) {
                                    result.success(batteryLevel);
                                } else {
                                    result.error("UNAVAILABLE", "Battery level not available.", null);
                                }
                            } else {
                                result.notImplemented();
                            }
                        }
                );
    }

    private int getBatteryLevel() {
        int batteryLevel = -1;
        // Android battery level implementation
        // ... actual implementation would go here
        return batteryLevel;
    }
}
*/

// 3. iOS implementation (ios/Runner/AppDelegate.swift)
/*
import UIKit
import Flutter

@UIApplicationMain
@objc class AppDelegate: FlutterAppDelegate {
  override func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
  ) -> Bool {
    let controller : FlutterViewController = window?.rootViewController as! FlutterViewController
    let batteryChannel = FlutterMethodChannel(name: "com.example/battery",
                                              binaryMessenger: controller.binaryMessenger)
    batteryChannel.setMethodCallHandler({
      (call: FlutterMethodCall, result: @escaping FlutterResult) -> Void in
      if call.method == "getBatteryLevel" {
        let batteryLevel = self.getBatteryLevel()
        if batteryLevel != -1 {
          result(batteryLevel)
        } else {
          result(FlutterError(code: "UNAVAILABLE",
                              message: "Battery level not available",
                              details: nil))
        }
      } else {
        result(FlutterMethodNotImplemented)
      }
    })

    GeneratedPluginRegistrant.register(with: self)
    return super.application(application, didFinishLaunchingWithOptions: launchOptions)
  }

  private func getBatteryLevel() -> Int {
    let device = UIDevice.current
    device.isBatteryMonitoringEnabled = true
    let batteryLevel = device.batteryLevel
    device.isBatteryMonitoringEnabled = false
    return Int(batteryLevel * 100)
  }
}
*/

// 4. Using the custom plugin
// lib/main.dart
/*
import 'package:flutter/material.dart';

void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Custom Plugin Demo',
      home: BatteryDemo(),
    );
  }
}

class BatteryDemo extends StatefulWidget {
  @override
  _BatteryDemoState createState() => _BatteryDemoState();
}

class _BatteryDemoState extends State<BatteryDemo> {
  int _batteryLevel = 0;

  Future<void> _getBatteryLevel() async {
    try {
      final int result = await Battery.batteryLevel;
      setState(() {
        _batteryLevel = result;
      });
    } catch (e) {
      print("Failed to get battery level: $e");
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Battery Plugin Demo')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('Battery Level: $_batteryLevel%'),
            SizedBox(height: 20),
            ElevatedButton(
              onPressed: _getBatteryLevel,
              child: Text('Get Battery Level'),
            ),
          ],
        ),
      ),
    );
  }
}

// 5. Package structure for publishing
/*
my_flutter_plugin/
├── lib/
│   └── my_flutter_plugin.dart
├── android/
│   ├── src/main/
│   │   └── java/com/example/my_flutter_plugin/
│   │       └── MyFlutterPlugin.java
│   └── build.gradle
├── ios/
│   ├── Classes/
│   │   └── MyFlutterPlugin.swift
│   └── my_flutter_plugin.podspec
├── pubspec.yaml
└── README.md
*/

// 6. pubspec.yaml for plugin
/*
name: my_flutter_plugin
description: A new Flutter plugin.
version: 0.0.1
homepage:

environment:
  sdk: ">=2.12.0 <3.0.0"
  flutter: ">=1.20.0"

dependencies:
  flutter:
    sdk: flutter

flutter:
  plugin:
    platforms:
      android:
        package: com.example.my_flutter_plugin
        pluginClass: MyFlutterPlugin
      ios:
        pluginClass: MyFlutterPlugin
*/
    },
    {
      id: "advanced-ui",
      title: "Advanced UI Patterns",
      what: "Advanced UI patterns are sophisticated techniques for creating complex and engaging user interfaces in Flutter.",
      why: "Advanced UI patterns help create more polished and professional applications with better user experiences.",
      how: "Implement custom painters, gesture detectors, and complex layouts to create unique and interactive UIs.",
      example: `import 'package:flutter/material.dart';
import 'dart:math';

// 1. Custom painter for drawing custom shapes
class CustomPainterExample extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Custom Painter')),
      body: Center(
        child: CustomPaint(
          size: Size(200, 200),
          painter: StarPainter(),
        ),
      ),
    );
  }
}

class StarPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final Paint paint = Paint()
      ..color = Colors.yellow
      ..style = PaintingStyle.fill;

    final Path path = Path();
    final double centerX = size.width / 2;
    final double centerY = size.height / 2;
    final double radius = min(size.width, size.height) / 2;

    // Draw a 5-pointed star
    path.moveTo(
      centerX + radius * cos(-pi / 2),
      centerY + radius * sin(-pi / 2),
    );

    for (int i = 1; i <= 5; i++) {
      final double angle = -pi / 2 + 2 * pi * i / 5;
      path.lineTo(
        centerX + radius * cos(angle),
        centerY + radius * sin(angle),
      );
    }

    path.close();
    canvas.drawPath(path, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

// 2. Advanced gesture detection
class GestureExample extends StatefulWidget {
  @override
  _GestureExampleState createState() => _GestureExampleState();
}

class _GestureExampleState extends State<GestureExample> {
  Offset _position = Offset(100, 100);
  double _scale = 1.0;
  double _rotation = 0.0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Advanced Gestures')),
      body: GestureDetector(
        onPanUpdate: (details) {
          setState(() {
            _position += details.delta;
          });
        },
        onScaleUpdate: (details) {
          setState(() {
            _scale = details.scale;
            _rotation = details.rotation;
          });
        },
        child: Stack(
          children: [
            Transform(
              transform: Matrix4.identity()
                ..translate(_position.dx, _position.dy)
                ..scale(_scale)
                ..rotateZ(_rotation),
              child: Container(
                width: 100,
                height: 100,
                color: Colors.blue,
                child: Center(
                  child: Text(
                    'Drag Me!',
                    style: TextStyle(color: Colors.white),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// 3. Complex layout with CustomScrollView
class ComplexLayoutExample extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Complex Layout')),
      body: CustomScrollView(
        slivers: [
          // Sliver app bar that collapses
          SliverAppBar(
            expandedHeight: 200.0,
            floating: false,
            pinned: true,
            flexibleSpace: FlexibleSpaceBar(
              title: Text('Sliver App Bar'),
              background: Image.network(
                'https://picsum.photos/400/300',
                fit: BoxFit.cover,
              ),
            ),
          ),
          
          // Sliver grid
          SliverGrid(
            gridDelegate: SliverGridDelegateWithMaxCrossAxisExtent(
              maxCrossAxisExtent: 200.0,
              mainAxisSpacing: 10.0,
              crossAxisSpacing: 10.0,
              childAspectRatio: 1.0,
            ),
            delegate: SliverChildBuilderDelegate(
              (BuildContext context, int index) {
                return Container(
                  alignment: Alignment.center,
                  color: Colors.teal[100 * (index % 9)],
                  child: Text('Grid Item \$index'),
                );
              },
              childCount: 20,
            ),
          ),
          
          // Sliver list
          SliverList(
            delegate: SliverChildBuilderDelegate(
              (BuildContext context, int index) {
                return ListTile(
                  title: Text('List Item \$index'),
                  subtitle: Text('Subtitle for item \$index'),
                );
              },
              childCount: 10,
            ),
          ),
        ],
      ),
    );
  }
}

// 4. Animated list for dynamic content
class AnimatedListExample extends StatefulWidget {
  @override
  _AnimatedListExampleState createState() => _AnimatedListExampleState();
}

class _AnimatedListExampleState extends State<AnimatedListExample> {
  final List<String> _items = [];
  final GlobalKey<AnimatedListState> _listKey = GlobalKey<AnimatedListState>();

  void _addItem() {
    final int index = _items.length;
    _items.insert(index, 'Item \${DateTime.now().millisecondsSinceEpoch}');
    _listKey.currentState!.insertItem(index);
  }

  void _removeItem(int index) {
    final String removedItem = _items.removeAt(index);
    _listKey.currentState!.removeItem(
      index,
      (context, animation) {
        return _buildItem(removedItem, animation);
      },
    );
  }

  Widget _buildItem(String item, Animation<double> animation) {
    return SlideTransition(
      position: animation.drive(
        Tween(
          begin: Offset(1, 0),
          end: Offset(0, 0),
        ),
      ),
      child: ListTile(
        title: Text(item),
        trailing: IconButton(
          icon: Icon(Icons.delete),
          onPressed: () {
            final index = _items.indexOf(item);
            if (index != -1) {
              _removeItem(index);
            }
          },
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Animated List')),
      body: AnimatedList(
        key: _listKey,
        itemBuilder: (context, index, animation) {
          return _buildItem(_items[index], animation);
        },
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _addItem,
        child: Icon(Icons.add),
      ),
    );
  }
}

// 5. Bottom sheet with complex content
class BottomSheetExample extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Bottom Sheet')),
      body: Center(
        child: ElevatedButton(
          onPressed: () {
            showModalBottomSheet(
              context: context,
              isScrollControlled: true,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
              ),
              builder: (context) {
                return DraggableScrollableSheet(
                  initialChildSize: 0.5,
                  minChildSize: 0.2,
                  maxChildSize: 0.9,
                  builder: (context, scrollController) {
                    return Container(
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
                      ),
                      child: ListView(
                        controller: scrollController,
                        children: [
                          Container(
                            height: 4,
                            width: 40,
                            margin: EdgeInsets.symmetric(vertical: 10),
                            decoration: BoxDecoration(
                              color: Colors.grey[300],
                              borderRadius: BorderRadius.circular(2),
                            ),
                          ),
                          ListTile(
                            title: Text('Option 1'),
                            onTap: () => Navigator.pop(context),
                          ),
                          ListTile(
                            title: Text('Option 2'),
                            onTap: () => Navigator.pop(context),
                          ),
                          ListTile(
                            title: Text('Option 3'),
                            onTap: () => Navigator.pop(context),
                          ),
                          // Add more content as needed
                        ],
                      ),
                    );
                  },
                );
              },
            );
          },
          child: Text('Show Bottom Sheet'),
        ),
      ),
    );
  }
}`
    }
  ],
  learningPaths: [
    {
      id: "beginner",
      title: "Beginner",
      description: "Start building beautiful apps with Flutter",
      topics: [
        { id: "widgets", title: "Core Widgets" },
        { id: "layout", title: "Layout Widgets" },
        { id: "assets", title: "Working with Assets" },
        { id: "basic-ui", title: "Basic UI Components" }
      ]
    },
    {
      id: "intermediate",
      title: "Intermediate",
      description: "Enhance your Flutter applications",
      topics: [
        { id: "navigation", title: "Navigation and Routing" },
        { id: "state-management", title: "State Management" },
        { id: "forms", title: "Forms and Validation" },
        { id: "networking", title: "Networking and APIs" }
      ]
    },
    {
      id: "advanced",
      title: "Advanced",
      description: "Master advanced Flutter features",
      topics: [
        { id: "animations", title: "Animations" },
        { id: "persistence", title: "Data Persistence" },
        { id: "testing", title: "Testing Flutter Apps" },
        { id: "performance", title: "Performance Optimization" }
      ]
    },
    {
      id: "expert",
      title: "Expert",
      description: "Deep dive into advanced concepts and real-world applications",
      topics: [
        { id: "architecture", title: "App Architecture" },
        { id: "publishing", title: "Publishing to App Stores" },
        { id: "plugins", title: "Creating Custom Plugins" },
        { id: "advanced-ui", title: "Advanced UI Patterns" }
      ]
    }
  ]
};