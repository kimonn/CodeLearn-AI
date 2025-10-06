export const javaTutorialData = {
  name: "Java",
  icon: "fab fa-java",
  color: "java",
  concepts: [
    {
      id: "installation",
      title: "Installation & Setup",
      what: "Java requires the Java Development Kit (JDK) which includes the Java Runtime Environment (JRE) and development tools like the Java compiler (javac).",
      why: "The JDK is necessary to compile and run Java applications. It provides the tools, executables, and libraries needed for Java development.",
      how: "Download and install the JDK from Oracle's website or use OpenJDK. Set the JAVA_HOME environment variable and add Java to your PATH. Verify installation by running <code>java --version</code> and <code>javac --version</code>.",
      example: `# Check if Java is installed
java --version

# Check if Java compiler is installed
javac --version

# Create a simple Java application
mkdir my-java-project
cd my-java-project
echo "public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}" > HelloWorld.java

# Compile the Java file
javac HelloWorld.java

# Run the compiled Java program
java HelloWorld`
    },
    {
      id: "variables",
      title: "Variables",
      what: "In Java, variables must be declared with a specific data type before they can be used. Java is a statically-typed language.",
      why: "Type safety helps catch errors at compile-time and makes code more predictable and maintainable.",
      how: "Declare variables with their type followed by the variable name: <code>int age = 25;</code>. Common types include <code>int</code>, <code>double</code>, <code>boolean</code>, and <code>String</code>.",
      example: `// Variable declarations
String name = "Alice";
int age = 30;
boolean isStudent = true;
double gpa = 3.8;

System.out.println("Name: " + name);
System.out.println("Age: " + age);
System.out.println("Is Student: " + isStudent);
System.out.println("GPA: " + gpa);`
    },
    {
      id: "control-flow",
      title: "Control Flow (if/else, loops)",
      what: "Control flow statements allow you to control the order in which statements are executed in your code. This includes conditional statements (if/else) and loops (for, while).",
      why: "Control flow is essential for creating programs that can make decisions and repeat actions, making your code dynamic and responsive to different conditions.",
      how: "Use if/else statements to execute code conditionally, and loops (for, while, do/while) to repeat code blocks. You can also use break and continue statements to control loop execution.",
      example: `public class ControlFlowExample {
    public static void main(String[] args) {
        // If/else statements
        int age = 18;
        if (age >= 18) {
            System.out.println("You are an adult");
        } else {
            System.out.println("You are a minor");
        }

        // For loop
        for (int i = 0; i < 5; i++) {
            System.out.println("Count: " + i);
        }

        // While loop
        int count = 0;
        while (count < 3) {
            System.out.println("While count: " + count);
            count++;
        }

        // Break and continue
        for (int i = 0; i < 10; i++) {
            if (i == 3) {
                continue;  // Skip iteration when i is 3
            }
            if (i == 7) {
                break;     // Exit loop when i is 7
            }
            System.out.println(i);
        }
    }
}`
    },
    {
      id: "methods",
      title: "Methods and Parameters",
      what: "Methods are blocks of code that perform specific tasks and can be reused throughout your program. They can take parameters and return values.",
      why: "Methods promote code reusability, modularity, and maintainability. They allow you to break down complex problems into smaller, manageable pieces.",
      how: "Define methods with an access modifier, return type, method name, and parameters in parentheses. Use return statements to return values.",
      example: `public class MethodExample {
    // Method with no parameters and no return value
    public static void greet() {
        System.out.println("Hello, World!");
    }

    // Method with parameters and return value
    public static int add(int a, int b) {
        return a + b;
    }

    // Method with multiple parameters
    public static String createFullName(String firstName, String lastName) {
        return firstName + " " + lastName;
    }

    public static void main(String[] args) {
        greet();
        System.out.println("5 + 3 = " + add(5, 3));
        System.out.println("Full name: " + createFullName("John", "Doe"));
    }
}`
    },
    {
      id: "arrays-basics",
      title: "Arrays Basics",
      what: "Arrays are objects that store multiple values of the same type in a single variable. They have a fixed size once created.",
      why: "Arrays are essential for storing and manipulating collections of data of the same type efficiently.",
      how: "Declare arrays with the type followed by square brackets. Initialize arrays with the new keyword or using array literals. Access elements by index.",
      example: `public class ArrayExample {
    public static void main(String[] args) {
        // Creating arrays
        int[] numbers = new int[5];  // Array of 5 integers
        String[] names = {"Alice", "Bob", "Charlie"};  // Array with initial values

        // Accessing and modifying elements
        numbers[0] = 10;
        numbers[1] = 20;
        System.out.println("First number: " + numbers[0]);
        System.out.println("Second name: " + names[1]);

        // Array length
        System.out.println("Numbers array length: " + numbers.length);
        System.out.println("Names array length: " + names.length);

        // Looping through arrays
        System.out.println("All numbers:");
        for (int i = 0; i < numbers.length; i++) {
            System.out.println(numbers[i]);
        }

        System.out.println("All names:");
        for (String name : names) {  // Enhanced for loop
            System.out.println(name);
        }
    }
}`
    },
    {
      id: "oop",
      title: "Object-Oriented Programming",
      what: "Object-oriented programming (OOP) is a programming paradigm based on the concept of objects, which can contain data and code.",
      why: "OOP helps organize code into reusable, modular components, making it easier to maintain and extend.",
      how: "Use classes to define blueprints for objects. Create instances of classes (objects) with specific attributes and methods.",
      example: `// Define a class
public class Person {
    // Class attributes
    private String name;
    private int age;
    
    // Constructor
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    // Getter methods
    public String getName() {
        return name;
    }
    
    public int getAge() {
        return age;
    }
    
    // Setter methods
    public void setName(String name) {
        this.name = name;
    }
    
    public void setAge(int age) {
        if (age >= 0) {
            this.age = age;
        }
    }
    
    // Instance method
    public void introduce() {
        System.out.println("Hi, I'm " + name + " and I'm " + age + " years old.");
    }
    
    // Static method
    public static boolean isAdult(int age) {
        return age >= 18;
    }
}

// Inheritance
class Student extends Person {
    private String studentId;
    
    public Student(String name, int age, String studentId) {
        super(name, age);  // Call parent constructor
        this.studentId = studentId;
    }
    
    public String getStudentId() {
        return studentId;
    }
    
    // Method overriding
    @Override
    public void introduce() {
        System.out.println("Hi, I'm " + getName() + ", " + getAge() + " years old, and my student ID is " + studentId + ".");
    }
}

// Using the classes
public class Main {
    public static void main(String[] args) {
        Person person = new Person("Alice", 30);
        Student student = new Student("Bob", 20, "S12345");
        
        person.introduce();
        student.introduce();
        
        System.out.println("Is 20 adult? " + Person.isAdult(20));
    }
}`
    },
    {
      id: "collections",
      title: "Collections Framework",
      what: "The Collections Framework provides a unified architecture for storing and manipulating groups of objects.",
      why: "Collections provide efficient implementations of common data structures like lists, sets, and maps, saving development time and ensuring performance.",
      how: "Use List, Set, and Map interfaces with implementations like ArrayList, HashSet, and HashMap. Choose the appropriate collection based on your needs.",
      example: `import java.util.*;

public class CollectionsExample {
    public static void main(String[] args) {
        // ArrayList - ordered, allows duplicates
        List<String> names = new ArrayList<>();
        names.add("Alice");
        names.add("Bob");
        names.add("Alice");  // Duplicates allowed
        System.out.println("ArrayList: " + names);
        
        // HashSet - unordered, no duplicates
        Set<String> uniqueNames = new HashSet<>();
        uniqueNames.add("Alice");
        uniqueNames.add("Bob");
        uniqueNames.add("Alice");  // Duplicate ignored
        System.out.println("HashSet: " + uniqueNames);
        
        // HashMap - key-value pairs
        Map<String, Integer> ages = new HashMap<>();
        ages.put("Alice", 30);
        ages.put("Bob", 25);
        ages.put("Charlie", 35);
        System.out.println("HashMap: " + ages);
        
        // Iterating through collections
        for (String name : names) {
            System.out.println("Name: " + name);
        }
        
        // Using streams (Java 8+)
        names.stream()
             .filter(name -> name.startsWith("A"))
             .forEach(System.out::println);
    }
}`
    },
    {
      id: "exception-handling",
      title: "Exception Handling",
      what: "Exception handling allows you to gracefully handle errors and unexpected situations in your code using try-catch blocks.",
      why: "Proper exception handling prevents your program from crashing and provides a better user experience by handling errors appropriately.",
      how: "Use try-catch-finally blocks to catch exceptions. Create custom exceptions by extending Exception or RuntimeException classes.",
      example: `import java.io.*;

// Custom exception
class InvalidAgeException extends Exception {
    public InvalidAgeException(String message) {
        super(message);
    }
}

public class ExceptionHandlingExample {
    public static void validateAge(int age) throws InvalidAgeException {
        if (age < 0) {
            throw new InvalidAgeException("Age cannot be negative");
        }
        if (age > 150) {
            throw new InvalidAgeException("Age seems unrealistic");
        }
    }
    
    public static void main(String[] args) {
        // Handling built-in exceptions
        try {
            int result = 10 / 0;
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero: " + e.getMessage());
        }
        
        // Handling multiple exceptions
        try {
            String str = null;
            int length = str.length();  // NullPointerException
        } catch (NullPointerException e) {
            System.out.println("Null pointer exception: " + e.getMessage());
        } catch (Exception e) {
            System.out.println("General exception: " + e.getMessage());
        }
        
        // Handling custom exceptions
        try {
            validateAge(-5);
        } catch (InvalidAgeException e) {
            System.out.println("Invalid age: " + e.getMessage());
        }
        
        // Try-with-resources (Java 7+)
        try (FileReader file = new FileReader("example.txt")) {
            // Use file
            System.out.println("File opened successfully");
        } catch (FileNotFoundException e) {
            System.out.println("File not found: " + e.getMessage());
        } catch (IOException e) {
            System.out.println("IO Exception: " + e.getMessage());
        }
        
        // Finally block
        try {
            int[] numbers = {1, 2, 3};
            System.out.println(numbers[5]);  // ArrayIndexOutOfBoundsException
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Array index out of bounds: " + e.getMessage());
        } finally {
            System.out.println("This block always executes");
        }
    }
}`
    },
    {
      id: "interfaces",
      title: "Interfaces and Abstract Classes",
      what: "Interfaces define contracts that classes must implement, while abstract classes provide partial implementations that can be extended.",
      why: "Interfaces and abstract classes enable polymorphism and help create flexible, maintainable code through abstraction.",
      how: "Use interfaces to define what a class can do, and abstract classes to share common code among related classes.",
      example: `// Interface
interface Animal {
    void makeSound();  // Abstract method
    void move();       // Abstract method
    
    // Default method (Java 8+)
    default void sleep() {
        System.out.println("The animal is sleeping");
    }
    
    // Static method (Java 8+)
    static void info() {
        System.out.println("This is an animal interface");
    }
}

// Abstract class
abstract class Mammal implements Animal {
    protected String name;
    
    public Mammal(String name) {
        this.name = name;
    }
    
    // Concrete method
    public void move() {
        System.out.println(name + " is walking on four legs");
    }
    
    // Abstract method to be implemented by subclasses
    public abstract void makeSound();
}

// Concrete classes
class Dog extends Mammal {
    public Dog(String name) {
        super(name);
    }
    
    public void makeSound() {
        System.out.println(name + " says Woof!");
    }
}

class Cat extends Mammal {
    public Cat(String name) {
        super(name);
    }
    
    public void makeSound() {
        System.out.println(name + " says Meow!");
    }
    
    // Override inherited method
    public void move() {
        System.out.println(name + " is walking gracefully");
    }
}

// Using interfaces and abstract classes
public class InterfaceExample {
    public static void main(String[] args) {
        Dog dog = new Dog("Buddy");
        Cat cat = new Cat("Whiskers");
        
        // Polymorphism
        Animal[] animals = {dog, cat};
        
        for (Animal animal : animals) {
            animal.makeSound();
            animal.move();
            animal.sleep();
        }
        
        // Calling static method
        Animal.info();
    }
}`
    },
    {
      id: "generics",
      title: "Generics",
      what: "Generics enable types (classes and interfaces) to be parameters when defining classes, interfaces, and methods.",
      why: "Generics provide compile-time type safety, eliminate casting, and enable developers to implement generic algorithms.",
      how: "Use angle brackets <> to specify type parameters. Create generic classes, interfaces, and methods to work with different types safely.",
      example: `import java.util.*;

// Generic class
class Box<T> {
    private T content;
    
    public void setContent(T content) {
        this.content = content;
    }
    
    public T getContent() {
        return content;
    }
}

// Generic method
class Utilities {
    public static <T> void swap(T[] array, int i, int j) {
        T temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    
    public static <T extends Comparable<T>> T findMax(T[] array) {
        if (array.length == 0) return null;
        
        T max = array[0];
        for (int i = 1; i < array.length; i++) {
            if (array[i].compareTo(max) > 0) {
                max = array[i];
            }
        }
        return max;
    }
}

// Bounded generics
class NumberBox<T extends Number> {
    private T number;
    
    public NumberBox(T number) {
        this.number = number;
    }
    
    public double getDoubleValue() {
        return number.doubleValue();
    }
}

public class GenericsExample {
    public static void main(String[] args) {
        // Using generic class
        Box<String> stringBox = new Box<>();
        stringBox.setContent("Hello");
        System.out.println("String box content: " + stringBox.getContent());
        
        Box<Integer> intBox = new Box<>();
        intBox.setContent(42);
        System.out.println("Integer box content: " + intBox.getContent());
        
        // Using generic methods
        String[] names = {"Alice", "Bob", "Charlie"};
        System.out.println("Before swap: " + Arrays.toString(names));
        Utilities.swap(names, 0, 2);
        System.out.println("After swap: " + Arrays.toString(names));
        
        Integer[] numbers = {5, 2, 8, 1, 9};
        Integer max = Utilities.findMax(numbers);
        System.out.println("Max number: " + max);
        
        // Using bounded generics
        NumberBox<Integer> intNumberBox = new NumberBox<>(42);
        NumberBox<Double> doubleNumberBox = new NumberBox<>(3.14);
        System.out.println("Integer as double: " + intNumberBox.getDoubleValue());
        System.out.println("Double as double: " + doubleNumberBox.getDoubleValue());
    }
}`
    },
    {
      id: "threads",
      title: "Multithreading",
      what: "Multithreading allows concurrent execution of two or more parts of a program for maximum utilization of CPU.",
      why: "Multithreading improves application performance by executing multiple tasks simultaneously, especially on multi-core systems.",
      how: "Create threads by extending Thread class or implementing Runnable interface. Use synchronized keyword for thread safety.",
      example: `// Creating threads by implementing Runnable
class Counter implements Runnable {
    private int count = 0;
    private final int id;
    
    public Counter(int id) {
        this.id = id;
    }
    
    @Override
    public void run() {
        for (int i = 0; i < 5; i++) {
            synchronized(this) {
                count++;
                System.out.println("Thread " + id + ": Count = " + count);
            }
            try {
                Thread.sleep(100);  // Sleep for 100ms
            } catch (InterruptedException e) {
                System.out.println("Thread " + id + " interrupted");
            }
        }
    }
}

// Creating threads by extending Thread
class SimpleThread extends Thread {
    private final String name;
    
    public SimpleThread(String name) {
        this.name = name;
    }
    
    @Override
    public void run() {
        for (int i = 0; i < 3; i++) {
            System.out.println(name + " is running - iteration " + (i+1));
            try {
                Thread.sleep(500);
            } catch (InterruptedException e) {
                System.out.println(name + " was interrupted");
            }
        }
        System.out.println(name + " finished");
    }
}

public class ThreadingExample {
    public static void main(String[] args) {
        // Creating and starting threads
        SimpleThread thread1 = new SimpleThread("Thread-1");
        SimpleThread thread2 = new SimpleThread("Thread-2");
        
        thread1.start();
        thread2.start();
        
        // Using Runnable
        Thread thread3 = new Thread(new Counter(3));
        Thread thread4 = new Thread(new Counter(4));
        
        thread3.start();
        thread4.start();
        
        // Wait for threads to complete
        try {
            thread1.join();
            thread2.join();
            thread3.join();
            thread4.join();
        } catch (InterruptedException e) {
            System.out.println("Main thread interrupted");
        }
        
        System.out.println("All threads completed");
        
        // Using ExecutorService (Java 5+)
        java.util.concurrent.ExecutorService executor = 
            java.util.concurrent.Executors.newFixedThreadPool(2);
        
        for (int i = 1; i <= 3; i++) {
            final int taskId = i;
            executor.submit(() -> {
                System.out.println("Task " + taskId + " is running on thread " + 
                                 Thread.currentThread().getName());
                try {
                    Thread.sleep(1000);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
                System.out.println("Task " + taskId + " completed");
            });
        }
        
        executor.shutdown();
        try {
            if (!executor.awaitTermination(5, java.util.concurrent.TimeUnit.SECONDS)) {
                executor.shutdownNow();
            }
        } catch (InterruptedException e) {
            executor.shutdownNow();
        }
    }
}`
    },
    {
      id: "lambda",
      title: "Lambda Expressions",
      what: "Lambda expressions provide a clear and concise way to represent one method interface using an expression.",
      why: "Lambdas enable functional programming patterns, reduce boilerplate code, and make code more readable and maintainable.",
      how: "Use the -> operator to separate parameters from the body. Lambdas can be used with functional interfaces (interfaces with a single abstract method).",
      example: `import java.util.*;
import java.util.stream.*;

public class LambdaExample {
    public static void main(String[] args) {
        // Simple lambda expressions
        // Runnable as lambda
        Runnable task = () -> System.out.println("Hello from lambda!");
        task.run();
        
        // Comparator as lambda
        List<String> names = Arrays.asList("Alice", "Bob", "Charlie", "David");
        Collections.sort(names, (a, b) -> a.compareTo(b));
        System.out.println("Sorted names: " + names);
        
        // Using with streams
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        
        // Filter even numbers
        List<Integer> evenNumbers = numbers.stream()
            .filter(n -> n % 2 == 0)
            .collect(Collectors.toList());
        System.out.println("Even numbers: " + evenNumbers);
        
        // Map to squares
        List<Integer> squares = numbers.stream()
            .map(n -> n * n)
            .collect(Collectors.toList());
        System.out.println("Squares: " + squares);
        
        // Reduce to sum
        int sum = numbers.stream()
            .reduce(0, (a, b) -> a + b);
        System.out.println("Sum: " + sum);
        
        // Method references
        names.forEach(System.out::println);  // Method reference
        
        // Complex example with custom functional interface
        interface MathOperation {
            int operate(int a, b);
        }
        
        MathOperation addition = (a, b) -> a + b;
        MathOperation subtraction = (a, b) -> a - b;
        MathOperation multiplication = (a, b) -> a * b;
        
        System.out.println("5 + 3 = " + addition.operate(5, 3));
        System.out.println("5 - 3 = " + subtraction.operate(5, 3));
        System.out.println("5 * 3 = " + multiplication.operate(5, 3));
        
        // Using with optional
        Optional<String> optional = Optional.of("Hello");
        optional.ifPresent(System.out::println);  // Method reference
        
        Optional<String> empty = Optional.empty();
        String result = empty.orElseGet(() -> "Default value");
        System.out.println("Result: " + result);
    }
}`
    },
    {
      id: "streams",
      title: "Streams API",
      what: "The Streams API provides a functional approach to processing sequences of elements, supporting operations like filter, map, and reduce.",
      why: "Streams simplify collection processing, enable parallel execution, and provide a declarative way to express complex data transformations.",
      how: "Create streams from collections, arrays, or I/O channels. Chain intermediate operations (filter, map) and terminal operations (collect, forEach).",
      example: `import java.util.*;
import java.util.stream.*;

public class StreamsExample {
    static class Person {
        private String name;
        private int age;
        private String department;
        
        public Person(String name, int age, String department) {
            this.name = name;
            this.age = age;
            this.department = department;
        }
        
        // Getters
        public String getName() { return name; }
        public int getAge() { return age; }
        public String getDepartment() { return department; }
        
        @Override
        public String toString() {
            return name + " (" + age + ", " + department + ")";
        }
    }
    
    public static void main(String[] args) {
        List<Person> people = Arrays.asList(
            new Person("Alice", 30, "Engineering"),
            new Person("Bob", 25, "Marketing"),
            new Person("Charlie", 35, "Engineering"),
            new Person("David", 28, "Sales"),
            new Person("Eve", 32, "Marketing")
        );
        
        // Filter and collect
        List<Person> engineers = people.stream()
            .filter(p -> p.getDepartment().equals("Engineering"))
            .collect(Collectors.toList());
        System.out.println("Engineers: " + engineers);
        
        // Map to names
        List<String> names = people.stream()
            .map(Person::getName)
            .collect(Collectors.toList());
        System.out.println("Names: " + names);
        
        // Find average age
        double averageAge = people.stream()
            .mapToInt(Person::getAge)
            .average()
            .orElse(0.0);
        System.out.println("Average age: " + averageAge);
        
        // Group by department
        Map<String, List<Person>> byDepartment = people.stream()
            .collect(Collectors.groupingBy(Person::getDepartment));
        System.out.println("By department: " + byDepartment);
        
        // Count people in each department
        Map<String, Long> countByDepartment = people.stream()
            .collect(Collectors.groupingBy(
                Person::getDepartment, 
                Collectors.counting()
            ));
        System.out.println("Count by department: " + countByDepartment);
        
        // Parallel streams for large datasets
        List<Integer> largeList = IntStream.range(1, 1000000)
            .boxed()
            .collect(Collectors.toList());
        
        // Sequential processing
        long start = System.currentTimeMillis();
        long sum1 = largeList.stream()
            .mapToLong(x -> x * x)
            .sum();
        long end = System.currentTimeMillis();
        System.out.println("Sequential sum: " + sum1 + " (" + (end - start) + "ms)");
        
        // Parallel processing
        start = System.currentTimeMillis();
        long sum2 = largeList.parallelStream()
            .mapToLong(x -> x * x)
            .sum();
        end = System.currentTimeMillis();
        System.out.println("Parallel sum: " + sum2 + " (" + (end - start) + "ms)");
        
        // FlatMap example
        List<List<String>> listOfLists = Arrays.asList(
            Arrays.asList("a", "b"),
            Arrays.asList("c", "d", "e"),
            Arrays.asList("f")
        );
        
        List<String> flattened = listOfLists.stream()
            .flatMap(Collection::stream)
            .collect(Collectors.toList());
        System.out.println("Flattened: " + flattened);
    }
}`
    },
    {
      id: "jvm",
      title: "JVM Internals",
      what: "The Java Virtual Machine (JVM) is an abstract computing machine that enables a computer to run Java programs.",
      why: "Understanding JVM internals helps optimize performance, troubleshoot memory issues, and write more efficient Java code.",
      how: "Learn about memory areas (heap, stack, method area), garbage collection, class loading, and JIT compilation.",
      example: `// This example demonstrates JVM concepts through code patterns
public class JVMExample {
    // Class variables stored in method area
    private static final String CONSTANT = "This is a constant";
    private static int classCounter = 0;
    
    // Instance variables stored in heap
    private String instanceData;
    private int[] largeArray;
    
    public JVMExample(String data) {
        this.instanceData = data;
        this.classCounter++;
        
        // Large array allocated in heap
        this.largeArray = new int[1000000];
    }
    
    // Method stored in method area
    // Local variables stored in stack
    public void processData(String input) {
        // Local variables on stack
        int localCounter = 0;
        String localString = input + "_processed";
        
        // Object created in heap, reference stored on stack
        StringBuilder sb = new StringBuilder();
        sb.append(localString).append("_" + localCounter);
        
        System.out.println(sb.toString());
        
        // Method calls create stack frames
        helperMethod(localCounter);
    }
    
    private void helperMethod(int value) {
        // This method creates its own stack frame
        System.out.println("Helper method called with value: " + value);
        
        // Demonstrating string pool
        String s1 = "Hello";  // String literal - goes to string pool
        String s2 = "Hello";  // Same reference as s1
        String s3 = new String("Hello");  // New object in heap
        
        System.out.println("s1 == s2: " + (s1 == s2));  // true
        System.out.println("s1 == s3: " + (s1 == s3));  // false
        System.out.println("s1.equals(s3): " + s1.equals(s3));  // true
    }
    
    // Demonstrating garbage collection
    public void createGarbage() {
        // These objects are eligible for garbage collection
        // after the method ends
        String temp1 = new String("Temporary 1");
        String temp2 = new String("Temporary 2");
        
        // Explicitly removing references
        temp1 = null;
        temp2 = null;
        
        // Suggesting garbage collection (not guaranteed)
        System.gc();
    }
    
    public static void main(String[] args) {
        // Creating objects in heap
        JVMExample obj1 = new JVMExample("Data1");
        JVMExample obj2 = new JVMExample("Data2");
        
        obj1.processData("Input1");
        obj2.processData("Input2");
        
        // Demonstrating memory usage monitoring
        Runtime runtime = Runtime.getRuntime();
        long maxMemory = runtime.maxMemory();
        long totalMemory = runtime.totalMemory();
        long freeMemory = runtime.freeMemory();
        long usedMemory = totalMemory - freeMemory;
        
        System.out.println("Max memory: " + maxMemory / (1024 * 1024) + " MB");
        System.out.println("Total memory: " + totalMemory / (1024 * 1024) + " MB");
        System.out.println("Free memory: " + freeMemory / (1024 * 1024) + " MB");
        System.out.println("Used memory: " + usedMemory / (1024 * 1024) + " MB");
        
        // Demonstrating class loading
        System.out.println("Class loader: " + JVMExample.class.getClassLoader());
        System.out.println("Class path: " + System.getProperty("java.class.path"));
    }
}`
    },
    {
      id: "design-patterns",
      title: "Design Patterns",
      what: "Design patterns are typical solutions to common problems in software design. Each pattern is like a blueprint you can customize to solve a recurring design problem.",
      why: "Design patterns provide proven solutions to common problems, making code more maintainable, readable, and efficient.",
      how: "Apply appropriate patterns based on your problem domain. Common Java patterns include Singleton, Factory, Observer, and Decorator.",
      example: `import java.util.*;

// Singleton Pattern
class Logger {
    private static Logger instance;
    
    private Logger() {}
    
    public static synchronized Logger getInstance() {
        if (instance == null) {
            instance = new Logger();
        }
        return instance;
    }
    
    public void log(String message) {
        System.out.println("[LOG] " + new Date() + ": " + message);
    }
}

// Factory Pattern
abstract class Animal {
    public abstract void makeSound();
}

class Dog extends Animal {
    public void makeSound() {
        System.out.println("Woof!");
    }
}

class Cat extends Animal {
    public void makeSound() {
        System.out.println("Meow!");
    }
}

class AnimalFactory {
    public static Animal createAnimal(String type) {
        switch (type.toLowerCase()) {
            case "dog": return new Dog();
            case "cat": return new Cat();
            default: throw new IllegalArgumentException("Unknown animal type");
        }
    }
}

// Observer Pattern
interface Observer {
    void update(String message);
}

interface Subject {
    void addObserver(Observer observer);
    void removeObserver(Observer observer);
    void notifyObservers(String message);
}

class NewsAgency implements Subject {
    private List<Observer> observers = new ArrayList<>();
    private String news;
    
    public void setNews(String news) {
        this.news = news;
        notifyObservers(news);
    }
    
    public void addObserver(Observer observer) {
        observers.add(observer);
    }
    
    public void removeObserver(Observer observer) {
        observers.remove(observer);
    }
    
    public void notifyObservers(String message) {
        for (Observer observer : observers) {
            observer.update(message);
        }
    }
}

class NewsChannel implements Observer {
    private String name;
    
    public NewsChannel(String name) {
        this.name = name;
    }
    
    public void update(String message) {
        System.out.println(name + " received news: " + message);
    }
}

// Decorator Pattern
interface Coffee {
    double getCost();
    String getDescription();
}

class SimpleCoffee implements Coffee {
    public double getCost() {
        return 2.0;
    }
    
    public String getDescription() {
        return "Simple coffee";
    }
}

abstract class CoffeeDecorator implements Coffee {
    protected Coffee coffee;
    
    public CoffeeDecorator(Coffee coffee) {
        this.coffee = coffee;
    }
}

class MilkDecorator extends CoffeeDecorator {
    public MilkDecorator(Coffee coffee) {
        super(coffee);
    }
    
    public double getCost() {
        return coffee.getCost() + 0.5;
    }
    
    public String getDescription() {
        return coffee.getDescription() + ", milk";
    }
}

class SugarDecorator extends CoffeeDecorator {
    public SugarDecorator(Coffee coffee) {
        super(coffee);
    }
    
    public double getCost() {
        return coffee.getCost() + 0.2;
    }
    
    public String getDescription() {
        return coffee.getDescription() + ", sugar";
    }
}

public class DesignPatternsExample {
    public static void main(String[] args) {
        // Singleton
        Logger logger1 = Logger.getInstance();
        Logger logger2 = Logger.getInstance();
        System.out.println("Same logger instances: " + (logger1 == logger2));
        logger1.log("Application started");
        
        // Factory
        Animal dog = AnimalFactory.createAnimal("dog");
        Animal cat = AnimalFactory.createAnimal("cat");
        dog.makeSound();
        cat.makeSound();
        
        // Observer
        NewsAgency agency = new NewsAgency();
        NewsChannel channel1 = new NewsChannel("Channel 1");
        NewsChannel channel2 = new NewsChannel("Channel 2");
        
        agency.addObserver(channel1);
        agency.addObserver(channel2);
        
        agency.setNews("Breaking news: Java 17 released!");
        
        // Decorator
        Coffee coffee = new SimpleCoffee();
        System.out.println(coffee.getDescription() + " - $" + coffee.getCost());
        
        coffee = new MilkDecorator(coffee);
        System.out.println(coffee.getDescription() + " - $" + coffee.getCost());
        
        coffee = new SugarDecorator(coffee);
        System.out.println(coffee.getDescription() + " - $" + coffee.getCost());
    }
}`
    },
    {
      id: "performance",
      title: "Performance Tuning",
      what: "Performance tuning involves identifying and eliminating bottlenecks to improve application speed, responsiveness, and resource utilization.",
      why: "Well-optimized code provides a better user experience with faster load times and smoother interactions, especially on lower-end devices.",
      how: "Use profiling tools, optimize algorithms, minimize object creation, use appropriate data structures, and leverage JVM tuning options.",
      example: `import java.util.*;

public class PerformanceExample {
    // Bad: Inefficient string concatenation in a loop
    public static String badStringConcatenation(List<String> items) {
        String result = "";
        for (String item : items) {
            result += item + ", ";  // Creates new String objects each time
        }
        return result;
    }
    
    // Good: Using StringBuilder
    public static String goodStringConcatenation(List<String> items) {
        StringBuilder sb = new StringBuilder();
        for (String item : items) {
            sb.append(item).append(", "));
        }
        return sb.toString();
    }
    
    // Bad: Unnecessary object creation
    public static boolean badObjectCreation(String str) {
        return str.equals(new String("expected"));  // Creates new object
    }
    
    // Good: Using string literal
    public static boolean goodObjectCreation(String str) {
        return "expected".equals(str);  // No new object, null-safe
    }
    
    // Bad: Inefficient collection operations
    public static List<Integer> badCollectionOperation(List<Integer> numbers) {
        List<Integer> result = new ArrayList<>();
        for (int i = 0; i < numbers.size(); i++) {
            if (numbers.get(i) % 2 == 0) {  // get() is O(n) for LinkedList
                result.add(numbers.get(i) * 2);
            }
        }
        return result;
    }
    
    // Good: Using enhanced for loop and streams
    public static List<Integer> goodCollectionOperation(List<Integer> numbers) {
        return numbers.stream()
            .filter(n -> n % 2 == 0)
            .map(n -> n * 2)
            .collect(Collectors.toList());
    }
    
    // Demonstrating caching
    private static final Map<Integer, Long> fibonacciCache = new HashMap<>();
    
    // Bad: Recursive without caching
    public static long badFibonacci(int n) {
        if (n <= 1) return n;
        return badFibonacci(n - 1) + badFibonacci(n - 2);  // Exponential time
    }
    
    // Good: Recursive with caching
    public static long goodFibonacci(int n) {
        if (n <= 1) return n;
        
        if (fibonacciCache.containsKey(n)) {
            return fibonacciCache.get(n);
        }
        
        long result = goodFibonacci(n - 1) + goodFibonacci(n - 2);
        fibonacciCache.put(n, result);
        return result;
    }
    
    // Demonstrating object pooling
    static class ObjectPool<T> {
        private final Queue<T> pool = new LinkedList<>();
        private final java.util.function.Supplier<T> factory;
        
        public ObjectPool(java.util.function.Supplier<T> factory) {
            this.factory = factory;
        }
        
        public T acquire() {
            T object = pool.poll();
            return object != null ? object : factory.get();
        }
        
        public void release(T object) {
            // Reset object state if needed
            pool.offer(object);
        }
    }
    
    static class ExpensiveObject {
        private String data;
        
        public ExpensiveObject() {
            // Simulate expensive initialization
            this.data = "Expensive data " + System.nanoTime();
        }
        
        public String getData() {
            return data;
        }
    }
    
    public static void main(String[] args) {
        List<String> items = Arrays.asList("item1", "item2", "item3", "item4", "item5");
        
        // String concatenation comparison
        long start = System.nanoTime();
        String badResult = badStringConcatenation(items);
        long badTime = System.nanoTime() - start;
        
        start = System.nanoTime();
        String goodResult = goodStringConcatenation(items);
        long goodTime = System.nanoTime() - start;
        
        System.out.println("Bad concatenation time: " + badTime + " ns");
        System.out.println("Good concatenation time: " + goodTime + " ns");
        
        // Fibonacci comparison
        int n = 40;
        start = System.currentTimeMillis();
        long badFib = badFibonacci(n);
        long badFibTime = System.currentTimeMillis() - start;
        
        start = System.currentTimeMillis();
        long goodFib = goodFibonacci(n);
        long goodFibTime = System.currentTimeMillis() - start;
        
        System.out.println("Bad Fibonacci (" + n + "): " + badFib + " in " + badFibTime + " ms");
        System.out.println("Good Fibonacci (" + n + "): " + goodFib + " in " + goodFibTime + " ms");
        
        // Object pooling example
        ObjectPool<ExpensiveObject> pool = new ObjectPool<>(ExpensiveObject::new);
        
        ExpensiveObject obj1 = pool.acquire();
        System.out.println("Acquired object: " + obj1.getData());
        
        pool.release(obj1);
        
        ExpensiveObject obj2 = pool.acquire();
        System.out.println("Acquired object: " + obj2.getData());
        System.out.println("Same object? " + (obj1 == obj2));
        
        // JVM tuning options example (these would be set as JVM arguments)
        System.out.println("Available processors: " + Runtime.getRuntime().availableProcessors());
        System.out.println("Max memory: " + Runtime.getRuntime().maxMemory() / (1024 * 1024) + " MB");
    }
}`
    },
    {
      id: "frameworks",
      title: "Popular Frameworks (Spring, Hibernate)",
      what: "Frameworks like Spring and Hibernate provide pre-built solutions for common development tasks, reducing boilerplate code and promoting best practices.",
      why: "Frameworks accelerate development by providing proven solutions, handling complex tasks automatically, and promoting standardized approaches.",
      how: "Spring provides dependency injection and aspect-oriented programming, while Hibernate provides object-relational mapping for database operations.",
      example: `// Note: This is a simplified example showing concepts.
// In a real application, you would need proper project setup with dependencies.

// Spring Framework example (simplified concepts)

// Component annotation marks class for Spring's component scanning
// @Component
class UserService {
    // @Autowired  // Spring will inject this dependency
    private UserRepository userRepository;
    
    // Constructor injection (preferred)
    // public UserService(UserRepository userRepository) {
    //     this.userRepository = userRepository;
    // }
    
    public void createUser(String name, String email) {
        System.out.println("Creating user: " + name + " (" + email + ")");
        // userRepository.save(new User(name, email));
    }
}

// @Repository
class UserRepository {
    public void save(Object user) {
        System.out.println("Saving user to database");
    }
}

// @Service
class EmailService {
    public void sendWelcomeEmail(String email) {
        System.out.println("Sending welcome email to: " + email);
    }
}

// @Controller
class UserController {
    // @Autowired
    private UserService userService;
    
    // @Autowired
    private EmailService emailService;
    
    // @PostMapping("/users")
    public void createUser(String name, String email) {
        userService.createUser(name, email);
        emailService.sendWelcomeEmail(email);
    }
}

// Hibernate/JPA example (simplified concepts)

// Entity annotation marks class as database entity
// @Entity
// @Table(name = "users")
class User {
    // @Id
    // @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    // @Column(nullable = false)
    private String name;
    
    // @Column(unique = true, nullable = false)
    private String email;
    
    // Constructors
    public User() {}
    
    public User(String name, String email) {
        this.name = name;
        this.email = email;
    }
    
    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}

// @Repository
class UserHibernateRepository {
    // @PersistenceContext
    // private EntityManager entityManager;
    
    public void save(User user) {
        System.out.println("Hibernate: Saving user to database - " + user.getName());
        // entityManager.persist(user);
    }
    
    // @Query("SELECT u FROM User u WHERE u.email = :email")
    // public User findByEmail(@Param("email") String email) {
    public User findByEmail(String email) {
        System.out.println("Hibernate: Finding user by email - " + email);
        return new User("John Doe", email);  // Mock implementation
    }
}

public class FrameworksExample {
    public static void main(String[] args) {
        // Simulating Spring's dependency injection
        UserRepository userRepository = new UserRepository();
        UserService userService = new UserService();  // In real Spring, dependencies would be injected
        EmailService emailService = new EmailService();
        UserController userController = new UserController();
        
        // Simulating controller action
        userController.createUser("Alice Smith", "alice@example.com");
        
        // Simulating Hibernate operations
        UserHibernateRepository hibernateRepo = new UserHibernateRepository();
        User user = new User("Bob Johnson", "bob@example.com");
        hibernateRepo.save(user);
        User foundUser = hibernateRepo.findByEmail("bob@example.com");
        System.out.println("Found user: " + foundUser.getName());
        
        System.out.println("
Framework Concepts Demonstrated:");
        System.out.println("1. Dependency Injection (Spring)");
        System.out.println("2. Component Scanning (Spring)");
        System.out.println("3. ORM (Hibernate/JPA)");
        System.out.println("4. Annotations for Configuration");
    }
}`
    }
  ],
  learningPaths: [
    {
      id: "beginner",
      title: "Beginner",
      description: "Start your Java journey with the fundamentals",
      topics: [
        { id: "variables", title: "Variables and Data Types" },
        { id: "control-flow", title: "Control Flow (if/else, loops)" },
        { id: "methods", title: "Methods and Parameters" },
        { id: "arrays-basics", title: "Arrays Basics" }
      ]
    },
    {
      id: "intermediate",
      title: "Intermediate",
      description: "Build on your foundation with core Java concepts",
      topics: [
        { id: "oop", title: "Object-Oriented Programming" },
        { id: "collections", title: "Collections Framework" },
        { id: "exception-handling", title: "Exception Handling" },
        { id: "interfaces", title: "Interfaces and Abstract Classes" }
      ]
    },
    {
      id: "advanced",
      title: "Advanced",
      description: "Master advanced Java features and concepts",
      topics: [
        { id: "generics", title: "Generics" },
        { id: "threads", title: "Multithreading" },
        { id: "lambda", title: "Lambda Expressions" },
        { id: "streams", title: "Streams API" }
      ]
    },
    {
      id: "expert",
      title: "Expert",
      description: "Deep dive into advanced concepts and best practices",
      topics: [
        { id: "jvm", title: "JVM Internals" },
        { id: "design-patterns", title: "Design Patterns" },
        { id: "performance", title: "Performance Tuning" },
        { id: "frameworks", title: "Popular Frameworks (Spring, Hibernate)" }
      ]
    }
  ]
};