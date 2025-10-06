export const pythonTutorialData = {
  name: "Python",
  icon: "fab fa-python",
  color: "python",
  concepts: [
    {
      id: "installation",
      title: "Installation & Setup",
      what: "Python is an interpreted, high-level programming language. The Python installer includes pip, Python's package manager.",
      why: "Python needs to be installed on your system to run Python scripts. pip allows you to install and manage third-party packages.",
      how: "Download Python from the official website (python.org). During installation, make sure to check 'Add Python to PATH'. Verify installation by running <code>python --version</code> and <code>pip --version</code> in your terminal.",
      example: `# Check if Python is installed
python --version

# Check if pip is installed
pip --version

# Create a new Python project
cd my-python-project
echo "print('Hello, World!')" > main.py

# Run your Python script
python main.py`
    },
    {
      id: "variables",
      title: "Variables",
      what: "Variables in Python are used to store data values. Unlike some languages, Python doesn't require explicit declaration of variable types.",
      why: "Variables make code more readable and allow you to work with data dynamically throughout your program.",
      how: "Simply assign a value to a variable name using the <code>=</code> operator. Variable names should be descriptive and follow snake_case convention.",
      example: `# Variable assignment
name = "Alice"
age = 30
is_student = True

print(f"Name: {name}")
print(f"Age: {age}")
print(f"Is Student: {is_student}")`
    },
    {
      id: "control-flow",
      title: "Control Flow (if/else, loops)",
      what: "Control flow statements allow you to control the order in which statements are executed in your code. This includes conditional statements (if/else) and loops (for, while).",
      why: "Control flow is essential for creating programs that can make decisions and repeat actions, making your code dynamic and responsive to different conditions.",
      how: "Use if/else statements to execute code conditionally, and loops (for, while, do/while) to repeat code blocks. You can also use break and continue statements to control loop execution.",
      example: `# If/else statements
age = 18
if age >= 18:
    print("You are an adult")
else:
    print("You are a minor")

# For loop
for i in range(5):
    print(f"Count: {i}")

# While loop
count = 0
while count < 3:
    print(f"While count: {count}")
    count += 1

# Break and continue
for i in range(10):
    if i == 3:
        continue  # Skip iteration when i is 3
    if i == 7:
        break     # Exit loop when i is 7
    print(i)`
    },
    {
      id: "functions-basics",
      title: "Function Basics",
      what: "Functions are reusable blocks of code that perform specific tasks. They help organize code and avoid repetition.",
      why: "Functions promote code reusability, modularity, and maintainability. They allow you to break down complex problems into smaller, manageable pieces.",
      how: "Define functions using the <code>def</code> keyword. Functions can take parameters and return values. Use docstrings to document your functions.",
      example: `# Function definition
def greet(name):
    """Greet a person by name."""
    return f"Hello, {name}!"

# Function with multiple parameters
def add(a, b):
    """Add two numbers together."""
    return a + b

# Function with default parameter
def greet_with_title(name, title="Mr./Ms."):
    """Greet a person with an optional title."""
    return f"Hello, {title} {name}!"

# Calling functions
print(greet("Bob"))
print("5 + 3 =", add(5, 3))
print(greet_with_title("Alice", "Dr."))`
    },
    {
      id: "strings",
      title: "String Manipulation",
      what: "Strings in Python are sequences of characters. Python provides many built-in methods for manipulating strings.",
      why: "String manipulation is essential for working with text data, processing user input, and generating output.",
      how: "Use string methods like split(), join(), replace(), upper(), lower(), and f-strings for formatting. Access characters using indexing and slicing.",
      example: `# String basics
message = "Hello, World!"
print(message[0])        # First character: 'H'
print(message[7:12])     # Slice: 'World'

# String methods
text = "  Python Programming  "
print(text.strip())      # Remove whitespace: 'Python Programming'
print(text.upper())      # Uppercase: '  PYTHON PROGRAMMING  '
print(text.lower())      # Lowercase: '  python programming  '
print(text.replace("Python", "Java"))  # Replace: '  Java Programming  '

# String formatting
name = "Alice"
age = 30
print(f"My name is {name} and I am {age} years old")

# Splitting and joining
words = "apple,banana,orange".split(",")
print(words)  # ['apple', 'banana', 'orange']
fruits = "-".join(words)
print(fruits)  # apple-banana-orange`
    },
    {
      id: "lists",
      title: "Lists and List Comprehensions",
      what: "Lists are ordered collections of items that can be of different types. List comprehensions provide a concise way to create lists.",
      why: "Lists are fundamental data structures for storing and manipulating collections of data. List comprehensions make code more readable and efficient.",
      how: "Create lists using square brackets []. Access elements by index. Use list methods like append(), remove(), and sort(). Use list comprehensions for creating new lists.",
      example: `# Creating and accessing lists
fruits = ["apple", "banana", "orange"]
numbers = [1, 2, 3, 4, 5]

print(fruits[0])    # First element: 'apple'
print(len(fruits))  # Length: 3

# Modifying lists
fruits.append("grape")      # Add to end
fruits.insert(1, "mango")   # Insert at position 1
fruits.remove("banana")     # Remove by value
print(fruits)  # ['apple', 'mango', 'orange', 'grape']

# List comprehensions
squares = [x**2 for x in range(5)]
print(squares)  # [0, 1, 4, 9, 16]

# Filtering with list comprehensions
evens = [x for x in range(10) if x % 2 == 0]
print(evens)  # [0, 2, 4, 6, 8]`
    },
    {
      id: "dictionaries",
      title: "Dictionaries and Sets",
      what: "Dictionaries are key-value pairs, and sets are unordered collections of unique elements. Both are powerful data structures for specific use cases.",
      why: "Dictionaries provide fast lookup by key, making them ideal for mapping relationships. Sets are useful for membership testing and eliminating duplicates.",
      how: "Create dictionaries with curly braces {} and key-value pairs. Create sets with set() or curly braces. Use dictionary methods like keys(), values(), and items().",
      example: `# Dictionaries
person = {
    "name": "Alice",
    "age": 30,
    "city": "New York"
}

print(person["name"])        # Access by key: 'Alice'
person["email"] = "alice@example.com"  # Add new key-value pair
print(person.keys())         # All keys
print(person.values())       # All values

# Sets
fruits = {"apple", "banana", "orange"}
colors = {"red", "green", "blue", "apple"}  # Note: 'apple' appears in both

print(fruits & colors)  # Intersection: {'apple'}
print(fruits | colors)  # Union: {'apple', 'banana', 'orange', 'red', 'green', 'blue'}
print(fruits - colors)  # Difference: {'banana', 'orange'}`
    },
    {
      id: "file-handling",
      title: "File Handling",
      what: "File handling allows you to read from and write to files on your computer's file system.",
      why: "Working with files is essential for data persistence, configuration management, and processing external data.",
      how: "Use the <code>open()</code> function with different modes ('r' for read, 'w' for write, 'a' for append). Always close files or use context managers (with statement).",
      example: `# Writing to a file
with open("example.txt", "w") as file:
    file.write("Hello, World!\\n")
    file.write("This is a second line.\\n")

# Reading from a file
with open("example.txt", "r") as file:
    content = file.read()
    print(content)

# Reading line by line
with open("example.txt", "r") as file:
    for line in file:
        print(f"Line: {line.strip()}")

# Appending to a file
with open("example.txt", "a") as file:
    file.write("This line is appended.\\n")`
    },
    {
      id: "exception-handling",
      title: "Exception Handling",
      what: "Exception handling allows you to gracefully handle errors and unexpected situations in your code.",
      why: "Proper exception handling prevents your program from crashing and provides a better user experience by handling errors appropriately.",
      how: "Use try/except blocks to catch exceptions. You can catch specific exceptions or use a general except clause. Use finally blocks for cleanup code.",
      example: `# Basic exception handling
try:
    result = 10 / 0
except ZeroDivisionError:
    print("Cannot divide by zero!")

# Handling multiple exceptions
try:
    value = int(input("Enter a number: "))
    result = 10 / value
except ValueError:
    print("Please enter a valid number!")
except ZeroDivisionError:
    print("Cannot divide by zero!")

# Using else and finally
try:
    file = open("example.txt", "r")
except FileNotFoundError:
    print("File not found!")
else:
    print("File opened successfully!")
    file.close()
finally:
    print("Cleanup code always runs.")`
    },
    {
      id: "oop",
      title: "Object-Oriented Programming",
      what: "Object-oriented programming (OOP) is a programming paradigm based on the concept of objects, which can contain data and code.",
      why: "OOP helps organize code into reusable, modular components, making it easier to maintain and extend.",
      how: "Use classes to define blueprints for objects. Create instances of classes (objects) with specific attributes and methods.",
      example: `# Define a class
class Person:
    # Class attribute
    species = "Homo sapiens"
    
    # Constructor
    def __init__(self, name, age):
        # Instance attributes
        self.name = name
        self.age = age
    
    # Instance method
    def introduce(self):
        return f"Hi, I'm {self.name} and I'm {self.age} years old."
    
    # Class method
    @classmethod
    def get_species(cls):
        return cls.species
    
    # Static method
    @staticmethod
    def is_adult(age):
        return age >= 18

# Create instances
person1 = Person("Alice", 30)
person2 = Person("Bob", 25)

print(person1.introduce())
print(person2.introduce())
print(Person.get_species())
print(Person.is_adult(20))

# Inheritance
class Student(Person):
    def __init__(self, name, age, student_id):
        super().__init__(name, age)
        self.student_id = student_id
    
    def introduce(self):
        return f"Hi, I'm {self.name}, {self.age} years old, and my student ID is {self.student_id}."

student = Student("Charlie", 20, "S12345")
print(student.introduce())`
    },
    {
      id: "modules",
      title: "Modules and Packages",
      what: "Modules are Python files containing functions, classes, and variables. Packages are collections of modules organized in directories.",
      why: "Modules and packages help organize code into logical units and enable code reuse across different projects.",
      how: "Create .py files for modules. Use import statements to use code from other modules. Organize related modules into packages with __init__.py files.",
      example: `# math_utils.py (module)
def add(a, b):
    return a + b

def multiply(a, b):
    return a * b

class Calculator:
    def __init__(self):
        self.history = []
    
    def add(self, a, b):
        result = a + b
        self.history.append(f"{a} + {b} = {result}")
        return result
    
    def get_history(self):
        return self.history

# main.py (using the module)
import math_utils
from math_utils import add
from math_utils import Calculator

# Using imported functions
print(add(5, 3))
print(math_utils.multiply(4, 7))

# Using imported class
calc = Calculator()
print(calc.add(10, 20))
print(calc.get_history())

# Creating a package structure:
# mypackage/
#   __init__.py
#   module1.py
#   module2.py
#   subpackage/
#     __init__.py
#     module3.py

# __init__.py in mypackage
# from .module1 import *
# from .module2 import specific_function

# Using the package
# import mypackage
# from mypackage import module1
# from mypackage.subpackage import module3`
    },
    {
      id: "decorators",
      title: "Decorators",
      what: "Decorators are functions that modify the behavior of other functions or classes without permanently modifying them.",
      why: "Decorators provide a clean, readable way to add functionality to existing code such as logging, authentication, or timing.",
      how: "Use the @ symbol followed by the decorator name above a function definition. Create custom decorators by defining functions that take functions as arguments.",
      example: `# Basic decorator
def my_decorator(func):
    def wrapper():
        print("Something is happening before the function is called.")
        func()
        print("Something is happening after the function is called.")
    return wrapper

@my_decorator
def say_hello():
    print("Hello!")

say_hello()

# Decorator with arguments
def repeat(times):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")

# Common built-in decorators
class MyClass:
    def __init__(self):
        self._value = 0
    
    @property
    def value(self):
        return self._value
    
    @value.setter
    def value(self, val):
        if val < 0:
            raise ValueError("Value cannot be negative")
        self._value = val
    
    @staticmethod
    def utility_function(x, y):
        return x + y
    
    @classmethod
    def from_value(cls, val):
        instance = cls()
        instance.value = val
        return instance

obj = MyClass()
obj.value = 10
print(obj.value)
print(MyClass.utility_function(5, 3))
obj2 = MyClass.from_value(20)
print(obj2.value)`
    },
    {
      id: "generators",
      title: "Generators and Iterators",
      what: "Generators are a type of iterable, like lists or tuples. Unlike lists, they don't allow indexing but can still be iterated through with for loops.",
      why: "Generators are memory efficient because they generate values on-the-fly rather than storing them in memory all at once.",
      how: "Create generators using functions with yield statements or generator expressions. Use them when working with large datasets or infinite sequences.",
      example: `# Generator function
def countdown(n):
    while n > 0:
        yield n
        n -= 1

# Using the generator
for num in countdown(5):
    print(num)

# Generator expression
squares = (x**2 for x in range(10))
print(next(squares))  # 0
print(next(squares))  # 1

# Converting to list
squares_list = list(x**2 for x in range(5))
print(squares_list)  # [0, 1, 4, 9, 16]

# Memory efficient processing of large datasets
def read_large_file(file_path):
    with open(file_path, 'r') as file:
        for line in file:
            yield line.strip()

# Custom iterator class
class EvenNumbers:
    def __init__(self, max_value):
        self.max_value = max_value
        self.current = 0
    
    def __iter__(self):
        return self
    
    def __next__(self):
        if self.current <= self.max_value:
            result = self.current
            self.current += 2
            return result
        else:
            raise StopIteration

# Using the custom iterator
for num in EvenNumbers(10):
    print(num)`
    },
    {
      id: "context-managers",
      title: "Context Managers",
      what: "Context managers provide a way to allocate and release resources precisely when you want to. The most widely used example is the with statement.",
      why: "Context managers ensure that resources like files, network connections, or locks are properly acquired and released, even if an error occurs.",
      how: "Use the with statement to automatically handle resource management. Create custom context managers using classes with __enter__ and __exit__ methods or the contextlib module.",
      example: `# Built-in context manager for files
with open('example.txt', 'w') as file:
    file.write('Hello, World!')
# File is automatically closed even if an error occurs

# Custom context manager using class
class DatabaseConnection:
    def __init__(self, host):
        self.host = host
        self.connected = False
    
    def __enter__(self):
        print(f"Connecting to {self.host}")
        self.connected = True
        return self
    
    def __exit__(self, exc_type, exc_value, traceback):
        print(f"Disconnecting from {self.host}")
        self.connected = False
        # Return False to propagate exceptions
        return False
    
    def query(self, sql):
        if not self.connected:
            raise Exception("Not connected to database")
        return f"Result of: {sql}"

# Using custom context manager
with DatabaseConnection('localhost') as db:
    result = db.query('SELECT * FROM users')
    print(result)

# Custom context manager using contextlib
from contextlib import contextmanager

@contextmanager
def timer():
    import time
    start = time.time()
    yield
    end = time.time()
    print(f"Execution time: {end - start:.2f} seconds")

# Using contextlib context manager
with timer():
    sum(range(1000000))`
    },
    {
      id: "metaclasses",
      title: "Metaclasses",
      what: "Metaclasses are classes whose instances are classes. They allow you to modify class creation and behavior.",
      why: "Metaclasses provide a way to automatically alter classes at creation time, useful for implementing design patterns, APIs, or frameworks.",
      how: "Define metaclasses by inheriting from type. Use them by setting the __metaclass__ attribute or using the metaclass keyword in class definitions.",
      example: `# Simple metaclass example
class SingletonMeta(type):
    _instances = {}
    
    def __call__(cls, *args, **kwargs):
        if cls not in cls._instances:
            cls._instances[cls] = super().__call__(*args, **kwargs)
        return cls._instances[cls]

class Database(metaclass=SingletonMeta):
    def __init__(self):
        self.connection = "Connected to database"
    
    def query(self, sql):
        return f"Executing: {sql}"

# Both instances will be the same
db1 = Database()
db2 = Database()
print(db1 is db2)  # True

# Attribute validation metaclass
class ValidatedMeta(type):
    def __new__(cls, name, bases, attrs):
        # Add validation to all attributes ending with '_validated'
        for key, value in list(attrs.items()):
            if key.endswith('_validated') and isinstance(value, str):
                if len(value) < 3:
                    raise ValueError(f"{key} must be at least 3 characters long")
        return super().__new__(cls, name, bases, attrs)

class User(metaclass=ValidatedMeta):
    name_validated = "Alice"  # This will pass validation
    # short_validated = "AB"  # This would raise ValueError

# Class registration metaclass
class RegistryMeta(type):
    registry = {}
    
    def __new__(cls, name, bases, attrs):
        new_class = super().__new__(cls, name, bases, attrs)
        if name != 'Base':  # Don't register the base class
            cls.registry[name] = new_class
        return new_class

class Base(metaclass=RegistryMeta):
    pass

class User(Base):
    pass

class Product(Base):
    pass

print(RegistryMeta.registry)  # Shows registered classes`
    },
    {
      id: "concurrency",
      title: "Concurrency (Threading, Multiprocessing)",
      what: "Concurrency allows multiple tasks to be executed simultaneously, improving program performance and responsiveness.",
      why: "Concurrency is essential for creating responsive applications, performing parallel computations, and efficiently using system resources.",
      how: "Use the threading module for I/O-bound tasks or the multiprocessing module for CPU-bound tasks to achieve concurrent execution.",
      example: `import threading
import time
from multiprocessing import Process, Pool

# Threading example (I/O-bound tasks)
def worker(name, duration):
    print(f"Worker {name} starting")
    time.sleep(duration)
    print(f"Worker {name} finished")

# Sequential execution
start = time.time()
worker("A", 2)
worker("B", 2)
print(f"Sequential time: {time.time() - start:.2f}s")

# Concurrent execution with threads
start = time.time()
thread1 = threading.Thread(target=worker, args=("A", 2))
thread2 = threading.Thread(target=worker, args=("B", 2))
thread1.start()
thread2.start()
thread1.join()
thread2.join()
print(f"Threaded time: {time.time() - start:.2f}s")

# Thread synchronization
lock = threading.Lock()
shared_counter = 0

def increment_counter():
    global shared_counter
    for _ in range(100000):
        with lock:  # Acquire lock
            shared_counter += 1

threads = [threading.Thread(target=increment_counter) for _ in range(5)]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()
print(f"Shared counter: {shared_counter}")

# Multiprocessing example (CPU-bound tasks)
def cpu_bound_task(n):
    total = sum(i * i for i in range(n))
    return total

# Sequential execution
start = time.time()
results = [cpu_bound_task(1000000) for _ in range(4)]
print(f"Sequential results: {results}")
print(f"Sequential time: {time.time() - start:.2f}s")

# Parallel execution with multiprocessing
start = time.time()
with Pool(processes=4) as pool:
    results = pool.map(cpu_bound_task, [1000000] * 4)
print(f"Multiprocessing results: {results}")
print(f"Multiprocessing time: {time.time() - start:.2f}s")

# Producer-consumer pattern with queue
from queue import Queue

def producer(q, items):
    for item in items:
        q.put(item)
        print(f"Produced: {item}")
    q.put(None)  # Sentinel value

def consumer(q):
    while True:
        item = q.get()
        if item is None:
            q.put(None)  # Re-add sentinel for other consumers
            break
        print(f"Consumed: {item}")
        q.task_done()

q = Queue()
producer_thread = threading.Thread(target=producer, args=(q, range(5)))
consumer_thread = threading.Thread(target=consumer, args=(q,))
consumer_thread.daemon = True

producer_thread.start()
consumer_thread.start()
producer_thread.join()`
    },
    {
      id: "web-frameworks",
      title: "Web Frameworks (Flask, Django)",
      what: "Web frameworks provide tools and libraries to simplify web application development, handling routing, templates, databases, and more.",
      why: "Web frameworks accelerate development by providing pre-built solutions for common web tasks and promoting best practices.",
      how: "Choose a framework based on project requirements. Flask is lightweight and flexible, while Django provides a full-featured, batteries-included approach.",
      example: `# Flask example
from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

# Route with dynamic parameter
@app.route('/user/<username>')
def show_user(username):
    return f'User: \${username}'

# Route with HTTP methods
@app.route('/api/users', methods=['GET', 'POST'])
def users():
    if request.method == 'POST':
        # Handle POST request
        data = request.get_json()
        return jsonify({'message': 'User created', 'data': data}), 201
    else:
        # Handle GET request
        return jsonify({'users': ['Alice', 'Bob', 'Charlie']})

# Template rendering
@app.route('/')
def index():
    return render_template('index.html', title='Home', users=['Alice', 'Bob'])

# Error handling
@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Not found'}), 404

# Middleware
@app.before_request
def before_request():
    print('Before request')

# Run the application
# if __name__ == '__main__':
#     app.run(debug=True)

# Django example (views.py)
# from django.shortcuts import render
# from django.http import JsonResponse
# from django.views.decorators.csrf import csrf_exempt
# import json

# def index(request):
#     context = {'title': 'Home', 'users': ['Alice', 'Bob', 'Charlie']}
#     return render(request, 'index.html', context)

# @csrf_exempt
# def api_users(request):
#     if request.method == 'POST':
#         data = json.loads(request.body)
#         return JsonResponse({'message': 'User created', 'data': data})
#     else:
#         return JsonResponse({'users': ['Alice', 'Bob', 'Charlie']})

# Django models example (models.py)
# from django.db import models

# class User(models.Model):
#     name = models.CharField(max_length=100)
#     email = models.EmailField()
#     created_at = models.DateTimeField(auto_now_add=True)
#     
#     def __str__(self):
#         return self.name

# Django URL routing (urls.py)
# from django.urls import path
# from . import views

# urlpatterns = [
#     path('', views.index, name='index'),
#     path('api/users/', views.api_users, name='api_users'),
#     path('user/<str:username>/', views.show_user, name='show_user'),
# ]`
    }
  ],
  learningPaths: [
    {
      id: "beginner",
      title: "Beginner",
      description: "Start your Python journey with the basics",
      topics: [
        { id: "variables", title: "Variables and Data Types" },
        { id: "control-flow", title: "Control Flow (if/else, loops)" },
        { id: "functions-basics", title: "Function Basics" },
        { id: "strings", title: "String Manipulation" }
      ]
    },
    {
      id: "intermediate",
      title: "Intermediate",
      description: "Build on your foundation with core Python concepts",
      topics: [
        { id: "lists", title: "Lists and List Comprehensions" },
        { id: "dictionaries", title: "Dictionaries and Sets" },
        { id: "file-handling", title: "File Handling" },
        { id: "exception-handling", title: "Exception Handling" }
      ]
    },
    {
      id: "advanced",
      title: "Advanced",
      description: "Master advanced Python features and concepts",
      topics: [
        { id: "oop", title: "Object-Oriented Programming" },
        { id: "modules", title: "Modules and Packages" },
        { id: "decorators", title: "Decorators" },
        { id: "generators", title: "Generators and Iterators" }
      ]
    },
    {
      id: "expert",
      title: "Expert",
      description: "Deep dive into advanced concepts and real-world applications",
      topics: [
        { id: "context-managers", title: "Context Managers" },
        { id: "metaclasses", title: "Metaclasses" },
        { id: "concurrency", title: "Concurrency (Threading, Multiprocessing)" },
        { id: "web-frameworks", title: "Web Frameworks (Flask, Django)" }
      ]
    }
  ]
};