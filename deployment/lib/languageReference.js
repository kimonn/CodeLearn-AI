// lib/languageReference.js
export const languageReferences = {
  javascript: {
    name: "JavaScript",
    commonStatements: [
      {
        id: "variables",
        title: "Variable Declarations",
        description: "Declare variables using let, const, or var keywords",
        syntax: "let variableName = value;\nconst constantName = value;\nvar oldVariable = value;",
        example: "let name = 'John';\nconst age = 25;\nvar isStudent = true;",
        useCase: "Use let for variables that may change, const for constants, and avoid var in modern JavaScript"
      },
      {
        id: "functions",
        title: "Function Declarations",
        description: "Define reusable blocks of code",
        syntax: "function functionName(parameters) {\n  // code block\n}\n\nconst arrowFunction = (parameters) => {\n  // code block\n}",
        example: "function greet(name) {\n  return 'Hello, ' + name;\n}\n\nconst add = (a, b) => a + b;",
        useCase: "Use function declarations for named functions and arrow functions for concise expressions"
      },
      {
        id: "conditionals",
        title: "Conditional Statements",
        description: "Execute different code blocks based on conditions",
        syntax: "if (condition) {\n  // code block\n} else if (anotherCondition) {\n  // code block\n} else {\n  // code block\n}\n\ncondition ? valueIfTrue : valueIfFalse;",
        example: "if (age >= 18) {\n  console.log('Adult');\n} else {\n  console.log('Minor');\n}\n\nconst status = age >= 18 ? 'Adult' : 'Minor';",
        useCase: "Use if/else for complex conditions and ternary operator for simple assignments"
      },
      {
        id: "loops",
        title: "Loop Statements",
        description: "Repeat code blocks multiple times",
        syntax: "for (initialization; condition; increment) {\n  // code block\n}\n\nwhile (condition) {\n  // code block\n}\n\nfor (const item of array) {\n  // code block\n}",
        example: "for (let i = 0; i < 5; i++) {\n  console.log(i);\n}\n\nwhile (count < 10) {\n  count++;\n}\n\nfor (const color of ['red', 'green', 'blue']) {\n  console.log(color);\n}",
        useCase: "Use for loops for known iterations, while for unknown iterations, and for...of for array iteration"
      }
    ]
  },
  python: {
    name: "Python",
    commonStatements: [
      {
        id: "variables",
        title: "Variable Assignments",
        description: "Assign values to variables without explicit type declaration",
        syntax: "variable_name = value\nCONSTANT_NAME = value  # convention for constants",
        example: "name = 'John'\nage = 25\nPI = 3.14159",
        useCase: "Use descriptive variable names following snake_case convention"
      },
      {
        id: "functions",
        title: "Function Definitions",
        description: "Define reusable code blocks with the def keyword",
        syntax: "def function_name(parameters):\n    # code block\n    return value",
        example: "def greet(name):\n    return f'Hello, {name}'\n\ndef add(a, b):\n    return a + b",
        useCase: "Always use def to create functions, with descriptive names and docstrings for documentation"
      },
      {
        id: "conditionals",
        title: "Conditional Statements",
        description: "Execute code based on boolean conditions",
        syntax: "if condition:\n    # code block\nelif another_condition:\n    # code block\nelse:\n    # code block",
        example: "if age >= 18:\n    print('Adult')\nelif age >= 13:\n    print('Teenager')\nelse:\n    print('Child')",
        useCase: "Use colons and indentation for code blocks, no parentheses needed around conditions"
      },
      {
        id: "loops",
        title: "Loop Statements",
        description: "Repeat code execution",
        syntax: "for item in iterable:\n    # code block\n\nwhile condition:\n    # code block",
        example: "for i in range(5):\n    print(i)\n\nwhile count < 10:\n    count += 1",
        useCase: "Use for loops for iteration over sequences, while loops for condition-based repetition"
      }
    ]
  },
  java: {
    name: "Java",
    commonStatements: [
      {
        id: "variables",
        title: "Variable Declarations",
        description: "Declare variables with explicit types in a statically-typed language",
        syntax: "DataType variableName = value;\nfinal DataType CONSTANT_NAME = value;  // for constants",
        example: "String name = \"John\";\nint age = 25;\nfinal double PI = 3.14159;",
        useCase: "Always specify the data type when declaring variables, use final for constants"
      },
      {
        id: "functions",
        title: "Method Declarations",
        description: "Define methods within classes with access modifiers",
        syntax: "accessModifier returnType methodName(parameters) {\n    // code block\n    return value;\n}",
        example: "public String greet(String name) {\n    return \"Hello, \" + name;\n}\n\npublic int add(int a, int b) {\n    return a + b;\n}",
        useCase: "Methods must be inside classes, specify access modifiers (public, private, etc.)"
      },
      {
        id: "conditionals",
        title: "Conditional Statements",
        description: "Control program flow based on conditions",
        syntax: "if (condition) {\n    // code block\n} else if (anotherCondition) {\n    // code block\n} else {\n    // code block\n}",
        example: "if (age >= 18) {\n    System.out.println(\"Adult\");\n} else if (age >= 13) {\n    System.out.println(\"Teenager\");\n} else {\n    System.out.println(\"Child\");\n}",
        useCase: "Conditions must be in parentheses, use curly braces for code blocks"
      },
      {
        id: "loops",
        title: "Loop Statements",
        description: "Repeat code execution with different loop types",
        syntax: "for (initialization; condition; increment) {\n    // code block\n}\n\nwhile (condition) {\n    // code block\n}\n\nfor (DataType item : array) {\n    // code block\n}",
        example: "for (int i = 0; i < 5; i++) {\n    System.out.println(i);\n}\n\nwhile (count < 10) {\n    count++;\n}\n\nfor (String color : colors) {\n    System.out.println(color);\n}",
        useCase: "Use traditional for loops for counting, while for condition-based loops, and enhanced for for array iteration"
      }
    ]
  },
  nextjs: {
    name: "Next.js",
    commonStatements: [
      {
        id: "components",
        title: "Component Definitions",
        description: "Create React components for UI elements",
        syntax: "export default function ComponentName() {\n  return (\n    // JSX code\n  );\n}",
        example: "export default function Header() {\n  return (\n    <header>\n      <h1>My App</h1>\n    </header>\n  );\n}",
        useCase: "Use functional components with export default for page and component definitions"
      },
      {
        id: "routing",
        title: "Routing Conventions",
        description: "Define routes through file system structure",
        syntax: "// File: pages/routeName.js\nexport default function RouteComponent() {\n  return <div>Route Content</div>;\n}",
        example: "// File: pages/about.js\nexport default function About() {\n  return <div>About Page</div>;\n}\n\n// Dynamic route: pages/posts/[id].js",
        useCase: "Each file in pages directory becomes a route, use square brackets for dynamic routes"
      },
      {
        id: "dataFetching",
        title: "Data Fetching Methods",
        description: "Fetch data for pre-rendering pages",
        syntax: "export async function getStaticProps() {\n  // fetch data\n  return {\n    props: {\n      // data\n    }\n  };\n}",
        example: "export async function getStaticProps() {\n  const res = await fetch('https://api.example.com/data');\n  const data = await res.json();\n  \n  return {\n    props: {\n      data\n    }\n  };\n}",
        useCase: "Use getStaticProps for static generation, getServerSideProps for server-side rendering"
      }
    ]
  },
  react: {
    name: "React",
    commonStatements: [
      {
        id: "components",
        title: "Component Creation",
        description: "Create reusable UI components",
        syntax: "function ComponentName(props) {\n  return <JSX />;\n}\n\nconst ComponentName = (props) => {\n  return <JSX />;\n}",
        example: "function Button({ text, onClick }) {\n  return <button onClick={onClick}>{text}</button>;\n}\n\nconst Header = () => {\n  return <h1>Welcome to React</h1>;\n}",
        useCase: "Use functional components with props for reusable UI elements"
      },
      {
        id: "hooks",
        title: "React Hooks",
        description: "Use hooks to add state and other React features to functional components",
        syntax: "const [state, setState] = useState(initialValue);\n\nuseEffect(() => {\n  // side effects\n}, [dependencies]);",
        example: "const [count, setCount] = useState(0);\n\nuseEffect(() => {\n  document.title = `Count: ${count}`;\n}, [count]);",
        useCase: "Use useState for state management, useEffect for side effects like data fetching"
      },
      {
        id: "jsx",
        title: "JSX Syntax",
        description: "Write HTML-like syntax in JavaScript",
        syntax: "const element = <h1>Hello, World!</h1>;\n\nconst element = <div className=\"container\">Content</div>;",
        example: "const greeting = <div>\n  <h1>Hello, {name}!</h1>\n  <p>Welcome to React</p>\n</div>;",
        useCase: "Use className instead of class, use curly braces for JavaScript expressions"
      }
    ]
  },
  "react-native": {
    name: "React Native",
    commonStatements: [
      {
        id: "components",
        title: "Core Components",
        description: "Use React Native specific components instead of HTML elements",
        syntax: "import { View, Text, StyleSheet } from 'react-native';\n\n<View>\n  <Text>Content</Text>\n</View>",
        example: "import React from 'react';\nimport { View, Text, StyleSheet } from 'react-native';\n\nconst App = () => {\n  return (\n    <View style={styles.container}>\n      <Text style={styles.title}>Hello React Native</Text>\n    </View>\n  );\n};",
        useCase: "Use View as container, Text for text content, and StyleSheet for styling"
      },
      {
        id: "styling",
        title: "Styling with StyleSheet",
        description: "Create styles using StyleSheet.create method",
        syntax: "const styles = StyleSheet.create({\n  styleName: {\n    property: value\n  }\n});",
        example: "const styles = StyleSheet.create({\n  container: {\n    flex: 1,\n    justifyContent: 'center',\n    alignItems: 'center',\n    backgroundColor: '#f0f0f0'\n  },\n  title: {\n    fontSize: 20,\n    fontWeight: 'bold'\n  }\n});",
        useCase: "StyleSheet provides better performance than inline styles"
      }
    ]
  },
  php: {
    name: "PHP",
    commonStatements: [
      {
        id: "basics",
        title: "Basic Syntax",
        description: "PHP code is embedded within HTML using <?php ?> tags",
        syntax: "<?php\n// PHP code\n?>",
        example: "<?php\n$name = 'John';\n$age = 25;\necho \"Hello, $name!\";\n?>",
        useCase: "Each PHP statement ends with a semicolon, variables start with $"
      },
      {
        id: "functions",
        title: "Function Definitions",
        description: "Define reusable code blocks with the function keyword",
        syntax: "function functionName($parameters) {\n    // code block\n    return $value;\n}",
        example: "function greet($name) {\n    return \"Hello, \" . $name;\n}\n\necho greet('John');",
        useCase: "Function parameters start with $, use return to send back values"
      },
      {
        id: "arrays",
        title: "Array Handling",
        description: "Create and manipulate arrays in PHP",
        syntax: "$array = array(values);\n$array = [values];\nforeach ($array as $value) {\n    // code block\n}",
        example: "$colors = ['red', 'green', 'blue'];\nforeach ($colors as $color) {\n    echo $color . \"\\n\";\n}",
        useCase: "Use square brackets for arrays, foreach for iteration"
      }
    ]
  },
  flutter: {
    name: "Flutter",
    commonStatements: [
      {
        id: "widgets",
        title: "Widget Structure",
        description: "Everything in Flutter is a widget, either StatelessWidget or StatefulWidget",
        syntax: "class MyWidget extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) {\n    return WidgetTree;\n  }\n}",
        example: "class MyApp extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) {\n    return MaterialApp(\n      title: 'My App',\n      home: Scaffold(\n        appBar: AppBar(title: Text('Home')),\n        body: Center(child: Text('Hello')),\n      ),\n    );\n  }\n}",
        useCase: "Use StatelessWidget for static UI, StatefulWidget for interactive UI"
      },
      {
        id: "layout",
        title: "Layout Widgets",
        description: "Use layout widgets to arrange UI elements",
        syntax: "Row(children: [...])\nColumn(children: [...])\nContainer(child: Widget)\nCenter(child: Widget)",
        example: "Column(\n  children: [\n    Row(\n      mainAxisAlignment: MainAxisAlignment.spaceEvenly,\n      children: [\n        Icon(Icons.star),\n        Icon(Icons.star),\n        Icon(Icons.star),\n      ],\n    ),\n    Container(\n      padding: EdgeInsets.all(20),\n      child: Text('Content'),\n    ),\n  ],\n)",
        useCase: "Use Row for horizontal layout, Column for vertical layout, Container for styling"
      }
    ]
  },
  arduino: {
    name: "Arduino",
    commonStatements: [
      {
        id: "structure",
        title: "Program Structure",
        description: "Arduino programs consist of setup() and loop() functions",
        syntax: "void setup() {\n  // initialization code (runs once)\n}\n\nvoid loop() {\n  // main code (runs repeatedly)\n}",
        example: "void setup() {\n  Serial.begin(9600);\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(1000);\n  digitalWrite(13, LOW);\n  delay(1000);\n}",
        useCase: "setup() for initialization like pin modes, loop() for continuous execution"
      },
      {
        id: "io",
        title: "Input/Output Functions",
        description: "Control digital and analog pins",
        syntax: "pinMode(pin, mode);\ndigitalWrite(pin, value);\ndigitalRead(pin);\nanalogWrite(pin, value);  // PWM\nanalogRead(pin);  // returns 0-1023",
        example: "pinMode(13, OUTPUT);\ndigitalWrite(13, HIGH);\nint buttonState = digitalRead(2);\nanalogWrite(9, 128);  // 50% brightness\nint sensorValue = analogRead(A0);",
        useCase: "Use pinMode to set pin modes, digitalWrite/digitalRead for digital pins, analogWrite/analogRead for analog"
      }
    ]
  }
};

export const getLanguageReference = (language) => {
  return languageReferences[language] || languageReferences.javascript;
};