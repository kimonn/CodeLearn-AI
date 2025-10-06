export const phpTutorialData = {
  name: "PHP",
  icon: "fab fa-php",
  color: "php",
  concepts: [
    {
      id: "installation",
      title: "Installation & Setup",
      what: "PHP can be installed directly on your system or through a complete development environment like XAMPP, WAMP, or MAMP that includes Apache, MySQL, and PHP.",
      why: "A local development environment is necessary to run PHP scripts. Complete packages simplify setup by providing all required components.",
      how: "Download and install a complete package like XAMPP (Windows/Mac/Linux) or install PHP directly. Place your PHP files in the web server's document root directory.",
      example: `# If installing PHP directly
# Check if PHP is installed
php --version

# Create a simple PHP file
echo "<?php echo 'Hello, World!'; ?>" > index.php

# Run PHP built-in server (PHP 5.4+)
php -S localhost:8000

# Your application will be available at http://localhost:8000

# With XAMPP:
# 1. Download and install XAMPP
# 2. Place your PHP files in the htdocs folder
# 3. Start Apache from the XAMPP control panel
# 4. Access via http://localhost/your-folder-name`
    },
    {
      id: "syntax",
      title: "Basic Syntax",
      what: "PHP code is embedded within HTML using <code><?php ?></code> tags. PHP files typically have a <code>.php</code> extension.",
      why: "This allows you to mix PHP logic with HTML markup, making it ideal for server-side web development.",
      how: "Start with <code><?php</code> and end with <code>?></code>. Each statement ends with a semicolon.",
      example: `<!DOCTYPE html>
<html>
<body>

<h1>My First PHP Page</h1>

<?php
// Variables
$name = "Alice";
$age = 30;

// Output
echo "<p>Hello, $name!</p>";
echo "<p>You are $age years old.</p>";

// Conditional
if ($age >= 18) {
    echo "<p>You are an adult.</p>";
} else {
    echo "<p>You are a minor.</p>";
}
?>

</body>
</html>`
    },
    {
      id: "variables",
      title: "Variables and Data Types",
      what: "PHP variables start with a dollar sign ($). PHP is loosely typed, meaning you don't need to declare variable types explicitly.",
      why: "Variables are essential for storing and manipulating data throughout your PHP scripts.",
      how: "Declare variables with a $ prefix. PHP supports strings, integers, floats, booleans, arrays, objects, and NULL.",
      example: `<?php
// Variable declaration
$name = "Alice";           // String
$age = 30;                // Integer
$height = 5.8;            // Float
$isStudent = true;        // Boolean
$grades = array(95, 87, 92); // Array

// Variable variables
$variableName = "name";
echo $$variableName;      // Outputs: Alice

// Variable interpolation
echo "Hello, $name!";     // Outputs: Hello, Alice!
echo 'Hello, $name!';     // Outputs: Hello, $name!

// Constants
define("PI", 3.14159);
const SITE_NAME = "My Website";
echo PI;                  // Outputs: 3.14159

// Superglobals
echo $_SERVER['PHP_SELF'];
echo $_GET['id'];
echo $_POST['username'];

// Type casting
$number = "123";
$integer = (int)$number;  // Cast to integer
?>`
    },
    {
      id: "control-flow",
      title: "Control Flow (if/else, loops)",
      what: "Control flow statements allow you to control the order in which statements are executed in your code based on conditions.",
      why: "Control flow is essential for creating programs that can make decisions and repeat actions based on different conditions.",
      how: "Use if/else statements for conditional execution. Use loops (for, while, foreach) to repeat code blocks.",
      example: `<?php
// If/else statements
$age = 18;
if ($age >= 18) {
    echo "You are an adult";
} elseif ($age >= 13) {
    echo "You are a teenager";
} else {
    echo "You are a child";
}

// Switch statement
$day = "Monday";
switch ($day) {
    case "Monday":
        echo "Start of the week";
        break;
    case "Friday":
        echo "End of the work week";
        break;
    default:
        echo "Mid-week day";
}

// For loop
for ($i = 0; $i < 5; $i++) {
    echo "Count: $i<br>";
}

// While loop
$count = 0;
while ($count < 3) {
    echo "While count: $count<br>";
    $count++;
}

// Foreach loop (for arrays)
$fruits = array("apple", "banana", "orange");
foreach ($fruits as $fruit) {
    echo "Fruit: $fruit<br>";
}

// Foreach with key and value
$person = array("name" => "Alice", "age" => 30);
foreach ($person as $key => $value) {
    echo "$key: $value<br>";
}
?>`
    },
    {
      id: "functions",
      title: "Function Basics",
      what: "Functions are reusable blocks of code that perform specific tasks. They help organize code and avoid repetition.",
      why: "Functions promote code reusability, modularity, and maintainability by breaking down complex problems into smaller pieces.",
      how: "Define functions using the function keyword. Functions can take parameters and return values.",
      example: `<?php
// Function definition
function greet($name) {
    return "Hello, $name!";
}

// Function with multiple parameters
function add($a, $b) {
    return $a + $b;
}

// Function with default parameter
function greetWithTitle($name, $title = "Mr./Ms.") {
    return "Hello, $title $name!";
}

// Function with variable arguments
function sum(...$numbers) {
    $total = 0;
    foreach ($numbers as $number) {
        $total += $number;
    }
    return $total;
}

// Calling functions
echo greet("Bob");
echo "<br>";
echo "5 + 3 = " . add(5, 3);
echo "<br>";
echo greetWithTitle("Alice", "Dr.");
echo "<br>";
echo "Sum: " . sum(1, 2, 3, 4, 5);

// Anonymous functions (closures)
$multiply = function($a, $b) {
    return $a * $b;
};
echo "<br>Multiplication: " . $multiply(4, 5);

// Arrow functions (PHP 7.4+)
$square = fn($x) => $x * $x;
echo "<br>Square: " . $square(5);
?>`
    },
    {
      id: "arrays",
      title: "Arrays and Array Functions",
      what: "Arrays are ordered maps that can store multiple values in a single variable. PHP provides many built-in functions to manipulate arrays.",
      why: "Arrays are essential for storing and manipulating collections of data efficiently.",
      how: "Create arrays using array() or []. Use array functions like array_push(), array_pop(), array_merge(), etc.",
      example: `<?php
// Creating arrays
$fruits = array("apple", "banana", "orange");
$numbers = [1, 2, 3, 4, 5];
$person = [
    "name" => "Alice",
    "age" => 30,
    "city" => "New York"
];

// Accessing elements
echo $fruits[0];              // apple
echo $person["name"];         // Alice

// Adding elements
$fruits[] = "grape";          // Add to end
array_push($fruits, "mango"); // Add to end
$fruits[10] = "kiwi";         // Add at specific index

// Removing elements
$last = array_pop($fruits);   // Remove from end
$first = array_shift($fruits); // Remove from beginning

// Array functions
$reversed = array_reverse($numbers);
$sorted = sort($fruits);      // Sort in place
$sliced = array_slice($numbers, 1, 3); // Get elements 1-3

// Associative array functions
$keys = array_keys($person);
$values = array_values($person);
$hasKey = array_key_exists("name", $person);

// Multidimensional arrays
$students = [
    ["name" => "Alice", "grade" => 95],
    ["name" => "Bob", "grade" => 87]
];
echo $students[0]["name"];    // Alice

// Array iteration
foreach ($fruits as $index => $fruit) {
    echo "Index $index: $fruit<br>";
}
?>`
    },
    {
      id: "forms",
      title: "Working with Forms",
      what: "PHP can process data submitted through HTML forms using the $_GET and $_POST superglobals.",
      why: "Form processing is essential for creating interactive web applications that accept user input.",
      how: "Create HTML forms with method='post' or method='get'. Access form data using $_POST or $_GET in PHP.",
      example: `<!-- HTML Form -->
<form method="post" action="process.php">
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" required>
    
    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required>
    
    <label for="age">Age:</label>
    <input type="number" id="age" name="age">
    
    <input type="submit" value="Submit">
</form>

<?php
// process.php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Sanitize input data
    $name = htmlspecialchars($_POST["name"]);
    $email = filter_var($_POST["email"], FILTER_SANITIZE_EMAIL);
    $age = (int)$_POST["age"];
    
    // Validate data
    if (empty($name)) {
        echo "Name is required";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo "Invalid email format";
    } else {
        // Process the data
        echo "Name: $name<br>";
        echo "Email: $email<br>";
        echo "Age: $age<br>";
    }
}

// Working with file uploads
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_FILES["upload"])) {
    $targetDir = "uploads/";
    $targetFile = $targetDir . basename($_FILES["upload"]["name"]);
    $uploadOk = 1;
    $imageFileType = strtolower(pathinfo($targetFile, PATHINFO_EXTENSION));
    
    // Check if image file is actual image
    $check = getimagesize($_FILES["upload"]["tmp_name"]);
    if ($check !== false) {
        echo "File is an image - " . $check["mime"] . ".";
        $uploadOk = 1;
    } else {
        echo "File is not an image.";
        $uploadOk = 0;
    }
    
    // Check file size (5MB limit)
    if ($_FILES["upload"]["size"] > 5000000) {
        echo "Sorry, your file is too large.";
        $uploadOk = 0;
    }
    
    // Allow certain file formats
    if ($imageFileType != "jpg" && $imageFileType != "png" && $imageFileType != "jpeg") {
        echo "Sorry, only JPG, JPEG, PNG files are allowed.";
        $uploadOk = 0;
    }
    
    // Check if $uploadOk is set to 0 by an error
    if ($uploadOk == 0) {
        echo "Sorry, your file was not uploaded.";
    } else {
        if (move_uploaded_file($_FILES["upload"]["tmp_name"], $targetFile)) {
            echo "The file ". htmlspecialchars(basename($_FILES["upload"]["name"])) . " has been uploaded.";
        } else {
            echo "Sorry, there was an error uploading your file.";
        }
    }
}
?>`
    },
    {
      id: "sessions",
      title: "Sessions and Cookies",
      what: "Sessions and cookies are used to store information about a user across multiple page requests.",
      why: "They are essential for maintaining user state, implementing login systems, and personalizing user experiences.",
      how: "Use $_SESSION superglobal for sessions and setcookie() function for cookies. Start sessions with session_start().",
      example: `<?php
// Sessions
session_start();

// Setting session variables
$_SESSION["username"] = "Alice";
$_SESSION["favcolor"] = "green";

// Accessing session variables
echo "Favorite color is " . $_SESSION["favcolor"] . ".<br>";
echo "Username is " . $_SESSION["username"] . ".<br>";

// Modifying session variable
$_SESSION["favcolor"] = "blue";
echo "Favorite color is now " . $_SESSION["favcolor"] . ".<br>";

// Removing session variables
unset($_SESSION["favcolor"]);

// Destroying all session variables
// session_destroy();

// Cookies
// Setting a cookie
setcookie("user", "Alice", time() + (86400 * 30), "/"); // 86400 = 1 day

// Checking if cookie is set
if(isset($_COOKIE["user"])) {
    echo "Welcome " . $_COOKIE["user"] . "!";
} else {
    echo "Welcome guest!";
}

// Deleting a cookie
setcookie("user", "", time() - 3600, "/");

// Cookie with more options
setcookie("preferences", "dark_mode", time() + (86400 * 30), "/", "example.com", true, true);
// Parameters: name, value, expire, path, domain, secure, httponly
?>`
    },
    {
      id: "file-handling",
      title: "File Handling",
      what: "PHP provides functions to read from and write to files on the server.",
      why: "File handling is essential for storing data, reading configuration files, and processing user uploads.",
      how: "Use functions like fopen(), fread(), fwrite(), fclose(), file_get_contents(), and file_put_contents().",
      example: `<?php
// Reading a file
$filename = "example.txt";

// Method 1: Using file_get_contents
$content = file_get_contents($filename);
echo $content;

// Method 2: Using fopen and fread
$file = fopen($filename, "r");
$content = fread($file, filesize($filename));
fclose($file);
echo $content;

// Writing to a file
$data = "Hello, World!\nThis is a new line.";

// Method 1: Using file_put_contents
file_put_contents($filename, $data);

// Method 2: Using fopen and fwrite
$file = fopen($filename, "w");
fwrite($file, $data);
fclose($file);

// Appending to a file
$additionalData = "This line will be appended.";
file_put_contents($filename, $additionalData, FILE_APPEND);

// Checking if file exists
if (file_exists($filename)) {
    echo "File exists";
} else {
    echo "File does not exist";
}

// Getting file information
if (file_exists($filename)) {
    echo "File size: " . filesize($filename) . " bytes<br>";
    echo "File modified: " . date("F d Y H:i:s.", filemtime($filename));
}

// Reading file line by line
$file = fopen($filename, "r");
if ($file) {
    while (($line = fgets($file)) !== false) {
        echo $line . "<br>";
    }
    fclose($file);
}

// Reading all lines into an array
$lines = file($filename, FILE_IGNORE_NEW_LINES);
foreach ($lines as $line) {
    echo $line . "<br>";
}
?>`
    },
    {
      id: "databases",
      title: "Database Integration (MySQL)",
      what: "PHP can connect to and interact with databases like MySQL to store and retrieve data.",
      why: "Databases are essential for storing persistent data that needs to be shared across users and sessions.",
      how: "Use MySQLi or PDO extensions to connect to MySQL databases. Prepare statements to prevent SQL injection.",
      example: `<?php
// Database connection using MySQLi
$servername = "localhost";
$username = "username";
$password = "password";
$dbname = "myDB";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Create table
$sql = "CREATE TABLE Users (
    id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    firstname VARCHAR(30) NOT NULL,
    lastname VARCHAR(30) NOT NULL,
    email VARCHAR(50),
    reg_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)";

if ($conn->query($sql) === TRUE) {
    echo "Table Users created successfully";
} else {
    echo "Error creating table: " . $conn->error;
}

// Insert data
$sql = "INSERT INTO Users (firstname, lastname, email)
VALUES ('John', 'Doe', 'john@example.com')";

if ($conn->query($sql) === TRUE) {
    echo "New record created successfully";
} else {
    echo "Error: " . $sql . "<br>" . $conn->error;
}

// Insert multiple records
$sql = "INSERT INTO Users (firstname, lastname, email)
VALUES ('Mary', 'Moe', 'mary@example.com'),
       ('Julie', 'Dooley', 'julie@example.com')";

if ($conn->multi_query($sql)) {
    echo "New records created successfully";
}

// Select data
$sql = "SELECT id, firstname, lastname FROM Users";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    // Output data of each row
    while($row = $result->fetch_assoc()) {
        echo "id: " . $row["id"]. " - Name: " . $row["firstname"]. " " . $row["lastname"]. "<br>";
    }
} else {
    echo "0 results";
}

// Prepared statements to prevent SQL injection
$stmt = $conn->prepare("INSERT INTO Users (firstname, lastname, email) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $firstname, $lastname, $email);

// Set parameters and execute
$firstname = "Alice";
$lastname = "Smith";
$email = "alice@example.com";
$stmt->execute();

echo "New records created successfully";

$stmt->close();
$conn->close();

// Using PDO (PHP Data Objects)
try {
    $pdo = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    // Set the PDO error mode to exception
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Prepare and execute
    $stmt = $pdo->prepare("SELECT id, firstname, lastname FROM Users WHERE id = :id");
    $stmt->bindParam(':id', $id);
    $id = 1;
    $stmt->execute();
    
    // Set the resulting array to associative
    $result = $stmt->setFetchMode(PDO::FETCH_ASSOC);
    foreach(new RecursiveArrayIterator($stmt->fetchAll()) as $k=>$v) {
        print_r($v);
    }
} catch(PDOException $e) {
    echo "Error: " . $e->getMessage();
}

$pdo = null;
?>`
    },
    {
      id: "oop",
      title: "Object-Oriented Programming",
      what: "Object-oriented programming (OOP) in PHP allows you to create classes and objects to organize your code.",
      why: "OOP helps organize code into reusable, modular components, making it easier to maintain and extend.",
      how: "Define classes with properties and methods. Create objects from classes. Use inheritance, encapsulation, and polymorphism.",
      example: `<?php
// Basic class definition
class Person {
    // Properties
    public $name;
    public $age;
    private $ssn;
    
    // Constructor
    public function __construct($name, $age, $ssn) {
        $this->name = $name;
        $this->age = $age;
        $this->ssn = $ssn;
    }
    
    // Methods
    public function introduce() {
        return "Hi, I'm {$this->name} and I'm {$this->age} years old.";
    }
    
    // Getter for private property
    public function getSSN() {
        return $this->ssn;
    }
    
    // Setter for private property
    public function setSSN($ssn) {
        $this->ssn = $ssn;
    }
}

// Creating objects
$person1 = new Person("Alice", 30, "123-45-6789");
$person2 = new Person("Bob", 25, "987-65-4321");

// Using objects
echo $person1->introduce() . "<br>";
echo "SSN: " . $person1->getSSN() . "<br>";

// Inheritance
class Employee extends Person {
    public $jobTitle;
    
    public function __construct($name, $age, $ssn, $jobTitle) {
        parent::__construct($name, $age, $ssn);
        $this->jobTitle = $jobTitle;
    }
    
    // Method overriding
    public function introduce() {
        return "Hi, I'm {$this->name}, I'm {$this->age} years old, and I work as a {$this->jobTitle}.";
    }
    
    // Additional method
    public function getJobTitle() {
        return $this->jobTitle;
    }
}

$employee = new Employee("Charlie", 35, "456-78-9123", "Developer");
echo $employee->introduce() . "<br>";

// Static properties and methods
class MathUtils {
    public static $pi = 3.14159;
    
    public static function circleArea($radius) {
        return self::$pi * $radius * $radius;
    }
}

echo "PI: " . MathUtils::$pi . "<br>";
echo "Circle area: " . MathUtils::circleArea(5) . "<br>";

// Abstract classes
abstract class Animal {
    abstract public function makeSound();
    
    public function sleep() {
        return "Zzzzz";
    }
}

class Dog extends Animal {
    public function makeSound() {
        return "Woof!";
    }
}

$dog = new Dog();
echo $dog->makeSound() . "<br>";
echo $dog->sleep() . "<br>";

// Interfaces
interface Shape {
    public function area();
}

class Rectangle implements Shape {
    private $width;
    private $height;
    
    public function __construct($width, $height) {
        $this->width = $width;
        $this->height = $height;
    }
    
    public function area() {
        return $this->width * $this->height;
    }
}

$rectangle = new Rectangle(5, 10);
echo "Rectangle area: " . $rectangle->area() . "<br>";

// Traits
trait MessageTrait {
    public function sayHello() {
        return "Hello from trait!";
    }
}

class MyClass {
    use MessageTrait;
}

$obj = new MyClass();
echo $obj->sayHello() . "<br>";
?>`
    },
    {
      id: "security",
      title: "Security Best Practices",
      what: "Security best practices help protect your PHP applications from common vulnerabilities and attacks.",
      why: "Security is crucial for protecting user data, maintaining application integrity, and preventing unauthorized access.",
      how: "Implement input validation, use prepared statements, sanitize output, and follow security guidelines.",
      example: `<?php
// 1. Input validation and sanitization
function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

function sanitizeString($string) {
    return htmlspecialchars(strip_tags(trim($string)), ENT_QUOTES, 'UTF-8');
}

// Validate and sanitize user input
if ($_POST['email']) {
    $email = sanitizeString($_POST['email']);
    if (!validateEmail($email)) {
        die("Invalid email format");
    }
}

// 2. SQL injection prevention with prepared statements
$pdo = new PDO("mysql:host=localhost;dbname=mydb", $username, $password);
$stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email AND password = :password");
$stmt->bindParam(':email', $email);
$stmt->bindParam(':password', $password);
$stmt->execute();

// 3. Cross-site scripting (XSS) prevention
$userInput = "<script>alert('XSS')</script>";
$safeOutput = htmlspecialchars($userInput, ENT_QUOTES, 'UTF-8');
echo $safeOutput; // Outputs: &lt;script&gt;alert(&#039;XSS&#039;)&lt;/script&gt;

// 4. Cross-site request forgery (CSRF) protection
session_start();

// Generate CSRF token
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

// Validate CSRF token
if ($_POST['csrf_token'] !== $_SESSION['csrf_token']) {
    die('CSRF token mismatch');
}

// 5. Password hashing
$password = "user_password";

// Hash password
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// Verify password
if (password_verify($password, $hashedPassword)) {
    echo "Password is valid!";
} else {
    echo "Invalid password!";
}

// 6. File upload security
$allowedTypes = ['jpg', 'jpeg', 'png', 'gif'];
$maxSize = 5 * 1024 * 1024; // 5MB

if (isset($_FILES['upload'])) {
    $fileName = $_FILES['upload']['name'];
    $fileSize = $_FILES['upload']['size'];
    $fileType = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
    
    // Check file type
    if (!in_array($fileType, $allowedTypes)) {
        die("Invalid file type");
    }
    
    // Check file size
    if ($fileSize > $maxSize) {
        die("File too large");
    }
    
    // Check if file is actual image
    $check = getimagesize($_FILES['upload']['tmp_name']);
    if ($check === false) {
        die("File is not an image");
    }
    
    // Move uploaded file to secure directory outside web root
    $uploadDir = "/var/www/uploads/";
    $newFileName = uniqid() . "." . $fileType;
    move_uploaded_file($_FILES['upload']['tmp_name'], $uploadDir . $newFileName);
}

// 7. Secure session configuration
ini_set('session.cookie_httponly', 1);
ini_set('session.cookie_secure', 1);
ini_set('session.use_strict_mode', 1);
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'domain' => 'example.com',
    'secure' => true,
    'httponly' => true,
    'samesite' => 'Strict'
]);
session_start();

// 8. Error reporting configuration
// In production, disable error display
ini_set('display_errors', 0);
ini_set('log_errors', 1);
error_reporting(E_ALL);

// 9. Secure headers
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');
header('Strict-Transport-Security: max-age=31536000; includeSubDomains');
?>`
    },
    {
      id: "composer",
      title: "Dependency Management with Composer",
      what: "Composer is a dependency manager for PHP that allows you to declare and manage project dependencies.",
      why: "Composer simplifies dependency management, autoloading, and package installation, making it easier to use third-party libraries.",
      how: "Create a composer.json file to declare dependencies. Use composer install to install them and composer require to add new ones.",
      example: `// composer.json
{
    "name": "your-vendor/your-project",
    "description": "A sample PHP project",
    "type": "project",
    "require": {
        "monolog/monolog": "^2.0",
        "vlucas/phpdotenv": "^5.0"
    },
    "require-dev": {
        "phpunit/phpunit": "^9.0"
    },
    "autoload": {
        "psr-4": {
            "App\\\\": "src/"
        }
    },
    "autoload-dev": {
        "psr-4": {
            "Tests\\\\": "tests/"
        }
    },
    "scripts": {
        "test": "phpunit"
    },
    "config": {
        "optimize-autoloader": true,
        "preferred-install": "dist",
        "sort-packages": true
    },
    "minimum-stability": "stable",
    "prefer-stable": true
}

// Installing dependencies
// Run in terminal:
// composer install

// Adding a new dependency
// composer require guzzlehttp/guzzle

// Updating dependencies
// composer update

// Autoloading example
// src/Models/User.php
<?php

namespace App\\Models;

class User {
    private $name;
    private $email;
    
    public function __construct($name, $email) {
        $this->name = $name;
        $this->email = $email;
    }
    
    public function getName() {
        return $this->name;
    }
    
    public function getEmail() {
        return $this->email;
    }
}

// index.php
<?php

require_once 'vendor/autoload.php';

use App\\Models\\User;
use Monolog\\Logger;
use Monolog\\Handler\\StreamHandler;

// Create a user
$user = new User("Alice", "alice@example.com");
echo $user->getName();

// Use Monolog
$log = new Logger('name');
$log->pushHandler(new StreamHandler('app.log', Logger::WARNING));
$log->warning('This is a warning message');

// Environment variables with vlucas/phpdotenv
$dotenv = Dotenv\\Dotenv::createImmutable(__DIR__);
$dotenv->load();

echo $_ENV['DATABASE_URL'];
echo getenv('API_KEY');

// composer.lock (automatically generated)
// This file locks the versions of dependencies to ensure consistent installations

// .gitignore
/vendor/
.env
*.log`
    },
    {
      id: "mvc",
      title: "MVC Architecture",
      what: "Model-View-Controller (MVC) is a design pattern that separates an application into three main components: Model, View, and Controller.",
      why: "MVC promotes organized code structure, separation of concerns, and easier maintenance and testing.",
      how: "Organize your code into models (data logic), views (presentation), and controllers (application logic).",
      example: `// Project structure example:
// app/
//   Controllers/
//     UserController.php
//   Models/
//     User.php
//   Views/
//     users/
//       index.php
//       show.php
//   Core/
//     Controller.php
//     Model.php
//     View.php
// public/
//   index.php
//   css/
//   js/

// Core/Model.php
<?php

namespace App\\Core;

class Model {
    protected $db;
    
    public function __construct() {
        $this->db = new \\PDO("mysql:host=localhost;dbname=myapp", "username", "password");
    }
}

// Core/View.php
<?php

namespace App\\Core;

class View {
    public static function render($view, $data = []) {
        extract($data);
        require_once "../app/Views/$view.php";
    }
}

// Core/Controller.php
<?php

namespace App\\Core;

class Controller {
    protected function model($model) {
        require_once "../app/Models/$model.php";
        return new $model();
    }
    
    protected function view($view, $data = []) {
        View::render($view, $data);
    }
}

// Models/User.php
<?php

namespace App\\Models;

use App\\Core\\Model;

class User extends Model {
    public function getAll() {
        $stmt = $this->db->query("SELECT * FROM users");
        return $stmt->fetchAll(\\PDO::FETCH_ASSOC);
    }
    
    public function getById($id) {
        $stmt = $this->db->prepare("SELECT * FROM users WHERE id = :id");
        $stmt->execute(['id' => $id]);
        return $stmt->fetch(\\PDO::FETCH_ASSOC);
    }
    
    public function create($data) {
        $stmt = $this->db->prepare("INSERT INTO users (name, email) VALUES (:name, :email)");
        return $stmt->execute($data);
    }
}

// Controllers/UserController.php
<?php

namespace App\\Controllers;

use App\\Core\\Controller;
use App\\Models\\User;

class UserController extends Controller {
    public function index() {
        $userModel = $this->model('User');
        $users = $userModel->getAll();
        $this->view('users/index', ['users' => $users]);
    }
    
    public function show($id) {
        $userModel = $this->model('User');
        $user = $userModel->getById($id);
        $this->view('users/show', ['user' => $user]);
    }
    
    public function create() {
        if ($_SERVER['REQUEST_METHOD'] == 'POST') {
            $userModel = $this->model('User');
            $userModel->create([
                'name' => $_POST['name'],
                'email' => $_POST['email']
            ]);
            header('Location: /users');
        } else {
            $this->view('users/create');
        }
    }
}

// Views/users/index.php
<!DOCTYPE html>
<html>
<head>
    <title>Users</title>
</head>
<body>
    <h1>Users</h1>
    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($users as $user): ?>
            <tr>
                <td><?php echo $user['id']; ?></td>
                <td><?php echo $user['name']; ?></td>
                <td><?php echo $user['email']; ?></td>
            </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</body>
</html>

// public/index.php (Front controller)
<?php

require_once '../vendor/autoload.php';

// Simple router
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

switch ($uri) {
    case '/':
        echo "Welcome to our MVC app!";
        break;
    case '/users':
        if ($method == 'GET') {
            $controller = new App\\Controllers\\UserController();
            $controller->index();
        }
        break;
    case '/users/create':
        $controller = new App\\Controllers\\UserController();
        $controller->create();
        break;
    default:
        http_response_code(404);
        echo "Page not found";
        break;
}`
    },
    {
      id: "frameworks",
      title: "Popular Frameworks (Laravel, Symfony)",
      what: "PHP frameworks provide structured approaches to building web applications with pre-built components and tools.",
      why: "Frameworks accelerate development by providing conventions, security features, and solutions to common problems.",
      how: "Choose a framework based on your project requirements. Laravel is great for rapid development, Symfony for complex applications.",
      example: `// Laravel example

// Routes (routes/web.php)
<?php

use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\UserController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/users', [UserController::class, 'index']);
Route::get('/users/{id}', [UserController::class, 'show']);
Route::post('/users', [UserController::class, 'store']);

// Controller (app/Http/Controllers/UserController.php)
<?php

namespace App\\Http\\Controllers;

use Illuminate\\Http\\Request;
use App\\Models\\User;

class UserController extends Controller {
    public function index() {
        $users = User::all();
        return view('users.index', compact('users'));
    }
    
    public function show($id) {
        $user = User::findOrFail($id);
        return view('users.show', compact('user'));
    }
    
    public function store(Request $request) {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users'
        ]);
        
        $user = User::create($request->all());
        return redirect()->route('users.show', $user->id);
    }
}

// Model (app/Models/User.php)
<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;

class User extends Model {
    use HasFactory;
    
    protected $fillable = ['name', 'email'];
}

// View (resources/views/users/index.blade.php)
@extends('layouts.app')

@section('content')
<div class="container">
    <h1>Users</h1>
    <table class="table">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
            </tr>
        </thead>
        <tbody>
            @foreach($users as $user)
            <tr>
                <td>{{ $user->id }}</td>
                <td>{{ $user->name }}</td>
                <td>{{ $user->email }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
</div>
@endsection

// Symfony example

// Controller (src/Controller/UserController.php)
<?php

namespace App\\Controller;

use Symfony\\Bundle\\FrameworkBundle\\Controller\\AbstractController;
use Symfony\\Component\\HttpFoundation\\Response;
use Symfony\\Component\\Routing\\Annotation\\Route;
use Doctrine\\ORM\\EntityManagerInterface;
use App\\Entity\\User;

class UserController extends AbstractController {
    #[Route('/users', name: 'user_index')]
    public function index(EntityManagerInterface $entityManager): Response {
        $users = $entityManager->getRepository(User::class)->findAll();
        
        return $this->render('user/index.html.twig', [
            'users' => $users,
        ]);
    }
    
    #[Route('/users/{id}', name: 'user_show')]
    public function show(User $user): Response {
        return $this->render('user/show.html.twig', [
            'user' => $user,
        ]);
    }
}

// Entity (src/Entity/User.php)
<?php

namespace App\\Entity;

use App\\Repository\\UserRepository;
use Doctrine\\ORM\\Mapping as ORM;

#[ORM\\Entity(repositoryClass: UserRepository::class)]
class User {
    #[ORM\\Id]
    #[ORM\\GeneratedValue]
    #[ORM\\Column(type: 'integer')]
    private $id;

    #[ORM\\Column(type: 'string', length: 255)]
    private $name;

    #[ORM\\Column(type: 'string', length: 255)]
    private $email;

    public function getId(): ?int {
        return $this->id;
    }

    public function getName(): ?string {
        return $this->name;
    }

    public function setName(string $name): self {
        $this->name = $name;
        return $this;
    }

    public function getEmail(): ?string {
        return $this->email;
    }

    public function setEmail(string $email): self {
        $this->email = $email;
        return $this;
    }
}

// Template (templates/user/index.html.twig)
{% extends 'base.html.twig' %}

{% block title %}Users{% endblock %}

{% block body %}
<div class="container">
    <h1>Users</h1>
    <table class="table">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
            </tr>
        </thead>
        <tbody>
            {% for user in users %}
            <tr>
                <td>{{ user.id }}</td>
                <td>{{ user.name }}</td>
                <td>{{ user.email }}</td>
            </tr>
            {% endfor %}
        </tbody>
    </table>
</div>
{% endblock %}`
    },
    {
      id: "rest-apis",
      title: "Building REST APIs",
      what: "REST APIs allow your PHP application to communicate with other applications through HTTP requests.",
      why: "REST APIs enable integration with frontend frameworks, mobile apps, and third-party services.",
      how: "Create endpoints that respond to HTTP methods (GET, POST, PUT, DELETE) and return JSON data.",
      example: `<?php
// Simple REST API example

// Set content type to JSON
header('Content-Type: application/json');

// Handle CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database connection
$pdo = new PDO("mysql:host=localhost;dbname=api_db", "username", "password");
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// Router
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];
$path = explode('/', trim($uri, '/'));

// API endpoints
if ($path[0] == 'api' && isset($path[1]) && $path[1] == 'users') {
    switch ($method) {
        case 'GET':
            if (isset($path[2])) {
                // GET /api/users/{id}
                getUser($pdo, $path[2]);
            } else {
                // GET /api/users
                getAllUsers($pdo);
            }
            break;
        case 'POST':
            // POST /api/users
            createUser($pdo);
            break;
        case 'PUT':
            if (isset($path[2])) {
                // PUT /api/users/{id}
                updateUser($pdo, $path[2]);
            } else {
                http_response_code(400);
                echo json_encode(['error' => 'User ID required']);
            }
            break;
        case 'DELETE':
            if (isset($path[2])) {
                // DELETE /api/users/{id}
                deleteUser($pdo, $path[2]);
            } else {
                http_response_code(400);
                echo json_encode(['error' => 'User ID required']);
            }
            break;
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
    }
} else {
    http_response_code(404);
    echo json_encode(['error' => 'Endpoint not found']);
}

// API functions
function getAllUsers($pdo) {
    try {
        $stmt = $pdo->query("SELECT * FROM users");
        $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($users);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database error']);
    }
}

function getUser($pdo, $id) {
    try {
        $stmt = $pdo->prepare("SELECT * FROM users WHERE id = :id");
        $stmt->execute(['id' => $id]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($user) {
            echo json_encode($user);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'User not found']);
        }
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database error']);
    }
}

function createUser($pdo) {
    try {
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$input || !isset($input['name']) || !isset($input['email'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Name and email required']);
            return;
        }
        
        $stmt = $pdo->prepare("INSERT INTO users (name, email) VALUES (:name, :email)");
        $stmt->execute([
            'name' => $input['name'],
            'email' => $input['email']
        ]);
        
        $userId = $pdo->lastInsertId();
        http_response_code(201);
        echo json_encode(['id' => $userId, 'message' => 'User created']);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database error']);
    }
}

function updateUser($pdo, $id) {
    try {
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$input) {
            http_response_code(400);
            echo json_encode(['error' => 'Invalid input']);
            return;
        }
        
        // Check if user exists
        $stmt = $pdo->prepare("SELECT * FROM users WHERE id = :id");
        $stmt->execute(['id' => $id]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$user) {
            http_response_code(404);
            echo json_encode(['error' => 'User not found']);
            return;
        }
        
        // Update user
        $fields = [];
        $params = ['id' => $id];
        
        if (isset($input['name'])) {
            $fields[] = "name = :name";
            $params['name'] = $input['name'];
        }
        
        if (isset($input['email'])) {
            $fields[] = "email = :email";
            $params['email'] = $input['email'];
        }
        
        if (empty($fields)) {
            http_response_code(400);
            echo json_encode(['error' => 'No fields to update']);
            return;
        }
        
        $sql = "UPDATE users SET " . implode(', ', $fields) . " WHERE id = :id";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        
        echo json_encode(['message' => 'User updated']);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database error']);
    }
}

function deleteUser($pdo, $id) {
    try {
        // Check if user exists
        $stmt = $pdo->prepare("SELECT * FROM users WHERE id = :id");
        $stmt->execute(['id' => $id]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$user) {
            http_response_code(404);
            echo json_encode(['error' => 'User not found']);
            return;
        }
        
        // Delete user
        $stmt = $pdo->prepare("DELETE FROM users WHERE id = :id");
        $stmt->execute(['id' => $id]);
        
        echo json_encode(['message' => 'User deleted']);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database error']);
    }
}
?>`
    },
    {
      id: "caching",
      title: "Caching Strategies",
      what: "Caching stores frequently accessed data in memory or files to reduce database queries and improve performance.",
      why: "Caching significantly improves application performance and reduces server load, especially for data that doesn't change frequently.",
      how: "Use file-based caching, memory-based caching (Redis, Memcached), or opcode caching (OPcache) depending on your needs.",
      example: `<?php
// 1. File-based caching
class FileCache {
    private $cacheDir;
    
    public function __construct($cacheDir = 'cache/') {
        $this->cacheDir = $cacheDir;
        if (!is_dir($cacheDir)) {
            mkdir($cacheDir, 0755, true);
        }
    }
    
    public function get($key) {
        $file = $this->cacheDir . md5($key) . '.cache';
        
        if (file_exists($file)) {
            $data = unserialize(file_get_contents($file));
            if ($data['expires'] > time()) {
                return $data['value'];
            } else {
                unlink($file); // Remove expired cache
            }
        }
        
        return null;
    }
    
    public function set($key, $value, $ttl = 3600) {
        $file = $this->cacheDir . md5($key) . '.cache';
        $data = [
            'value' => $value,
            'expires' => time() + $ttl
        ];
        
        file_put_contents($file, serialize($data));
    }
    
    public function delete($key) {
        $file = $this->cacheDir . md5($key) . '.cache';
        if (file_exists($file)) {
            unlink($file);
        }
    }
}

// Usage
$cache = new FileCache();

// Try to get data from cache
$data = $cache->get('expensive_query');

if ($data === null) {
    // Data not in cache, fetch from database
    $data = fetchDataFromDatabase(); // Your database function
    
    // Store in cache for 1 hour
    $cache->set('expensive_query', $data, 3600);
}

echo json_encode($data);

// 2. In-memory caching with APCu (if available)
class ApcuCache {
    public function get($key) {
        if (function_exists('apcu_fetch')) {
            return apcu_fetch($key);
        }
        return null;
    }
    
    public function set($key, $value, $ttl = 3600) {
        if (function_exists('apcu_store')) {
            return apcu_store($key, $value, $ttl);
        }
        return false;
    }
    
    public function delete($key) {
        if (function_exists('apcu_delete')) {
            return apcu_delete($key);
        }
        return false;
    }
}

// 3. Redis caching (requires phpredis extension)
class RedisCache {
    private $redis;
    
    public function __construct($host = '127.0.0.1', $port = 6379) {
        if (class_exists('Redis')) {
            $this->redis = new Redis();
            $this->redis->connect($host, $port);
        }
    }
    
    public function get($key) {
        if ($this->redis) {
            $value = $this->redis->get($key);
            return $value !== false ? json_decode($value, true) : null;
        }
        return null;
    }
    
    public function set($key, $value, $ttl = 3600) {
        if ($this->redis) {
            return $this->redis->setex($key, $ttl, json_encode($value));
        }
        return false;
    }
    
    public function delete($key) {
        if ($this->redis) {
            return $this->redis->del($key);
        }
        return false;
    }
}

// 4. Database query caching
class CachedDatabase {
    private $pdo;
    private $cache;
    
    public function __construct($pdo, $cache) {
        $this->pdo = $pdo;
        $this->cache = $cache;
    }
    
    public function cachedQuery($sql, $params = [], $cacheKey = null, $ttl = 3600) {
        if ($cacheKey) {
            $cachedResult = $this->cache->get($cacheKey);
            if ($cachedResult !== null) {
                return $cachedResult;
            }
        }
        
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        $result = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        if ($cacheKey) {
            $this->cache->set($cacheKey, $result, $ttl);
        }
        
        return $result;
    }
}

// Usage
$pdo = new PDO("mysql:host=localhost;dbname=mydb", "username", "password");
$cache = new FileCache();
$cachedDb = new CachedDatabase($pdo, $cache);

// This query result will be cached
$users = $cachedDb->cachedQuery(
    "SELECT * FROM users WHERE active = 1", 
    [], 
    'active_users', 
    1800 // Cache for 30 minutes
);

// 5. HTTP caching headers
function setHttpCacheHeaders($maxAge = 3600) {
    // Set cache control headers
    header('Cache-Control: public, max-age=' . $maxAge);
    header('Expires: ' . gmdate('D, d M Y H:i:s', time() + $maxAge) . ' GMT');
    
    // Set last modified
    $lastModified = gmdate('D, d M Y H:i:s', time()) . ' GMT';
    header('Last-Modified: ' . $lastModified);
    
    // Handle If-Modified-Since
    if (isset($_SERVER['HTTP_IF_MODIFIED_SINCE'])) {
        if (strtotime($_SERVER['HTTP_IF_MODIFIED_SINCE']) >= time() - $maxAge) {
            http_response_code(304); // Not Modified
            exit();
        }
    }
}

// Use for static content
setHttpCacheHeaders(86400); // Cache for 24 hours

// 6. OPcache configuration (in php.ini)
/*
; Enable OPcache
opcache.enable=1

; Memory limit for OPcache
opcache.memory_consumption=128

; Maximum number of files that can be stored in cache
opcache.max_accelerated_files=4000

; Validate timestamps (disable in production for better performance)
opcache.validate_timestamps=0

; How often to check for updated scripts (in production, you might want to disable this)
opcache.revalidate_freq=60

; Save comments in cache
opcache.save_comments=1

; Enable fast shutdown
opcache.fast_shutdown=1
*/
?>`
    }
  ],
  learningPaths: [
    {
      id: "beginner",
      title: "Beginner",
      description: "Start your PHP journey with the basics",
      topics: [
        { id: "syntax", title: "Basic Syntax" },
        { id: "variables", title: "Variables and Data Types" },
        { id: "control-flow", title: "Control Flow (if/else, loops)" },
        { id: "functions", title: "Function Basics" }
      ]
    },
    {
      id: "intermediate",
      title: "Intermediate",
      description: "Build on your foundation with core PHP concepts",
      topics: [
        { id: "arrays", title: "Arrays and Array Functions" },
        { id: "forms", title: "Working with Forms" },
        { id: "sessions", title: "Sessions and Cookies" },
        { id: "file-handling", title: "File Handling" }
      ]
    },
    {
      id: "advanced",
      title: "Advanced",
      description: "Master advanced PHP features and concepts",
      topics: [
        { id: "oop", title: "Object-Oriented Programming" },
        { id: "databases", title: "Database Integration (MySQL)" },
        { id: "security", title: "Security Best Practices" },
        { id: "composer", title: "Dependency Management with Composer" }
      ]
    },
    {
      id: "expert",
      title: "Expert",
      description: "Deep dive into advanced concepts and real-world applications",
      topics: [
        { id: "mvc", title: "MVC Architecture" },
        { id: "frameworks", title: "Popular Frameworks (Laravel, Symfony)" },
        { id: "rest-apis", title: "Building REST APIs" },
        { id: "caching", title: "Caching Strategies" }
      ]
    }
  ]
};