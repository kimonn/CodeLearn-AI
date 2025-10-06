export const arduinoTutorialData = {
  name: "Arduino",
  icon: "fas fa-microchip",
  color: "arduino",
  concepts: [
    {
      id: "installation",
      title: "Installation & Setup",
      what: "Arduino development requires the Arduino IDE, which provides a code editor, compiler, and tools for uploading code to Arduino boards.",
      why: "The Arduino IDE simplifies the process of writing, compiling, and uploading code to Arduino boards. It also includes libraries and examples to help you get started.",
      how: "Download and install the Arduino IDE from the official Arduino website. Connect your Arduino board to your computer via USB and select the correct board and port in the IDE.",
      example: `# 1. Download Arduino IDE from https://www.arduino.cc/en/software
# 2. Install the IDE following the installation wizard
# 3. Connect your Arduino board to your computer via USB cable
# 4. Open Arduino IDE
# 5. Go to Tools > Board and select your Arduino model
# 6. Go to Tools > Port and select the port your Arduino is connected to

# Create your first Arduino sketch
void setup() {
  // Initialize digital pin LED_BUILTIN as an output
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);  // Turn the LED on
  delay(1000);                      // Wait for a second
  digitalWrite(LED_BUILTIN, LOW);   // Turn the LED off
  delay(1000);                      // Wait for a second
}

# 7. Click the Upload button to compile and upload your code
# 8. The LED on your Arduino board should start blinking`
    },
    {
      id: "basics",
      title: "Arduino Basics",
      what: "Arduino programming uses a simplified version of C/C++. Programs are called sketches and consist of at least two functions: setup() and loop().",
      why: "The setup() function runs once when the Arduino starts and is used for initialization. The loop() function runs repeatedly and contains the main program logic.",
      how: "Write code in the Arduino IDE using the setup() and loop() structure. Use built-in functions like pinMode(), digitalWrite(), and delay() to control hardware.",
      example: `// Define pin numbers
const int ledPin = 13;      // Built-in LED
const int buttonPin = 2;    // Button connected to pin 2

// Variables to store the state
int buttonState = 0;

void setup() {
  // Initialize the LED pin as an output
  pinMode(ledPin, OUTPUT);
  // Initialize the button pin as an input
  pinMode(buttonPin, INPUT);
  // Initialize serial communication
  Serial.begin(9600);
}

void loop() {
  // Read the state of the button
  buttonState = digitalRead(buttonPin);
  
  // Check if the button is pressed
  if (buttonState == HIGH) {
    // Turn LED on
    digitalWrite(ledPin, HIGH);
    // Print message to serial monitor
    Serial.println("Button pressed, LED on");
  } else {
    // Turn LED off
    digitalWrite(ledPin, LOW);
    // Print message to serial monitor
    Serial.println("Button not pressed, LED off");
  }
  
  // Small delay to debounce the button
  delay(50);
}`
    },
    {
      id: "pinouts",
      title: "Arduino Pinout Diagrams",
      what: "Understanding the pinout of your Arduino board is crucial for connecting components like LEDs, sensors, and motors. Each pin has specific functions and capabilities.",
      why: "Knowing which pins support PWM, which are analog inputs, and which have special functions (like serial communication) helps you design circuits correctly and avoid damage to your board.",
      how: "Refer to the pinout diagrams for your specific Arduino model. Pay attention to voltage levels, current limits, and special function pins.",
      example: `// Arduino Uno Pinout Information:
// - Digital pins 0-13 (pins 3, 5, 6, 9, 10, 11 support PWM)
// - Analog pins A0-A5
// - Power pins: 5V, 3.3V, GND
// - Special pins: 0 (RX), 1 (TX) for serial communication

// Arduino Nano Pinout Information:
// - Digital pins D0-D13 (pins 3, 5, 6, 9, 10, 11 support PWM)
// - Analog pins A0-A7
// - Power pins: 5V, 3.3V, GND
// - Special pins: D0 (RX), D1 (TX) for serial communication

// Example: Using PWM on pin 9
int ledPin = 9;
int brightness = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  analogWrite(ledPin, brightness);
  brightness = brightness + 5;
  if (brightness > 255) {
    brightness = 0;
  }
  delay(30);
}`
    },
    {
      id: "digital-io",
      title: "Digital Input/Output",
      what: "Digital pins can be configured as inputs or outputs. Digital inputs read HIGH (5V) or LOW (0V) signals, while digital outputs can be set to HIGH or LOW.",
      why: "Digital I/O is fundamental for controlling LEDs, reading button states, and interfacing with digital sensors and actuators.",
      how: "Use pinMode() to set pin mode, digitalWrite() to set output, and digitalRead() to read input. Use built-in LED_BUILTIN for the onboard LED.",
      example: `// Digital Output - Blinking LED
int ledPin = 13;  // Built-in LED

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  digitalWrite(ledPin, HIGH);   // Turn LED on
  delay(1000);                  // Wait for 1 second
  digitalWrite(ledPin, LOW);    // Turn LED off
  delay(1000);                  // Wait for 1 second
}

// Digital Input - Reading a button
int buttonPin = 2;
int ledPin = 13;
int buttonState = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
  pinMode(buttonPin, INPUT);
  Serial.begin(9600);
}

void loop() {
  buttonState = digitalRead(buttonPin);
  
  if (buttonState == HIGH) {
    digitalWrite(ledPin, HIGH);
    Serial.println("Button Pressed");
  } else {
    digitalWrite(ledPin, LOW);
    Serial.println("Button Released");
  }
  
  delay(100);  // Small delay for stability
}

// Internal Pull-up Resistor
int buttonPin = 2;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);  // Enable internal pull-up resistor
  Serial.begin(9600);
}

void loop() {
  int buttonState = digitalRead(buttonPin);
  
  // With pull-up, button is HIGH when not pressed, LOW when pressed
  if (buttonState == LOW) {
    Serial.println("Button Pressed");
  }
  
  delay(100);
}`
    },
    {
      id: "serial-comm",
      title: "Serial Communication",
      what: "Serial communication allows your Arduino to send and receive data with your computer through the USB connection.",
      why: "Serial communication is essential for debugging, sending sensor data to your computer, and receiving commands from your computer.",
      how: "Use Serial.begin() to initialize serial communication, Serial.print() or Serial.println() to send data, and Serial.read() to receive data.",
      example: `void setup() {
  Serial.begin(9600);  // Initialize serial communication at 9600 bits per second
  Serial.println("Arduino Serial Communication Demo");
}

void loop() {
  // Send sensor data
  int sensorValue = analogRead(A0);
  Serial.print("Sensor Value: ");
  Serial.println(sensorValue);
  
  // Check for incoming serial data
  if (Serial.available() > 0) {
    // Read the incoming byte
    char receivedChar = Serial.read();
    
    // Echo the received character
    Serial.print("Received: ");
    Serial.println(receivedChar);
    
    // Control LED based on received character
    if (receivedChar == '1') {
      digitalWrite(LED_BUILTIN, HIGH);
      Serial.println("LED turned ON");
    } else if (receivedChar == '0') {
      digitalWrite(LED_BUILTIN, LOW);
      Serial.println("LED turned OFF");
    }
  }
  
  delay(1000);  // Wait for 1 second
}

// Sending formatted data
void loop() {
  int temperature = 25;
  int humidity = 60;
  
  Serial.print("Temperature: ");
  Serial.print(temperature);
  Serial.print("C, Humidity: ");
  Serial.print(humidity);
  Serial.println("%");
  
  delay(2000);
}`
    },
    {
      id: "basic-circuits",
      title: "Basic Circuits",
      what: "Understanding basic electronic circuits is essential for connecting components to your Arduino safely and effectively.",
      why: "Proper circuit design prevents damage to your Arduino and components while ensuring reliable operation.",
      how: "Learn about voltage, current, resistance, and Ohm's law. Use resistors for current limiting and pull-up/pull-down resistors for digital inputs.",
      example: `// LED with Current Limiting Resistor
// Connect LED anode to pin 13 through a 220Ω resistor
// Connect LED cathode to GND

int ledPin = 13;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  digitalWrite(ledPin, HIGH);
  delay(1000);
  digitalWrite(ledPin, LOW);
  delay(1000);
}

// Button with Pull-down Resistor
// Connect one side of button to 5V
// Connect other side to pin 2 and through 10kΩ resistor to GND

int buttonPin = 2;
int ledPin = 13;

void setup() {
  pinMode(buttonPin, INPUT);
  pinMode(ledPin, OUTPUT);
}

void loop() {
  int buttonState = digitalRead(buttonPin);
  
  if (buttonState == HIGH) {
    digitalWrite(ledPin, HIGH);
  } else {
    digitalWrite(ledPin, LOW);
  }
}

// Potentiometer (Variable Resistor)
// Connect middle pin to A0, side pins to 5V and GND

void setup() {
  Serial.begin(9600);
}

void loop() {
  int potValue = analogRead(A0);  // Read value (0-1023)
  Serial.print("Potentiometer Value: ");
  Serial.println(potValue);
  
  // Map value to delay time (100ms to 1000ms)
  int delayTime = map(potValue, 0, 1023, 100, 1000);
  delay(delayTime);
}`
    },
    {
      id: "analog-io",
      title: "Analog Input/Output",
      what: "Analog inputs read variable voltage levels (0-5V) and convert them to digital values (0-1023). PWM outputs simulate analog voltages by rapidly switching between HIGH and LOW.",
      why: "Analog I/O is essential for reading sensors like temperature sensors, light sensors, and potentiometers, and for controlling devices like LEDs with variable brightness or motors with variable speed.",
      how: "Use analogRead() for analog inputs and analogWrite() for PWM outputs. Note that analogWrite() only works on specific pins.",
      example: `// Analog Input - Reading a Potentiometer
void setup() {
  Serial.begin(9600);
}

void loop() {
  int sensorValue = analogRead(A0);  // Read analog value (0-1023)
  Serial.println(sensorValue);
  delay(100);
}

// PWM Output - Fading LED
int ledPin = 9;    // PWM pin
int brightness = 0;
int fadeAmount = 5;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  analogWrite(ledPin, brightness);  // Set LED brightness (0-255)
  
  // Change brightness for next time through the loop
  brightness = brightness + fadeAmount;
  
  // Reverse the direction of the fading at the ends of the fade
  if (brightness <= 0 || brightness >= 255) {
    fadeAmount = -fadeAmount;
  }
  
  delay(30);
}

// Controlling Servo with Potentiometer
#include <Servo.h>

Servo myservo;  // Create servo object
int potPin = A0;  // Potentiometer connected to A0
int servoPin = 9; // Servo connected to pin 9

void setup() {
  myservo.attach(servoPin);
}

void loop() {
  int potValue = analogRead(potPin);         // Read potentiometer
  int angle = map(potValue, 0, 1023, 0, 180); // Map to servo angle
  myservo.write(angle);                      // Set servo position
  delay(15);
}`
    },
    {
      id: "sensors",
      title: "Working with Sensors",
      what: "Sensors allow your Arduino to interact with the physical world by measuring temperature, light, motion, and other environmental factors.",
      why: "Sensors are essential for creating responsive projects that can react to changes in their environment.",
      how: "Connect sensors to analog or digital pins according to their specifications. Use appropriate libraries for complex sensors.",
      example: `// Temperature Sensor (TMP36)
void setup() {
  Serial.begin(9600);
}

void loop() {
  int sensorValue = analogRead(A0);
  // Convert analog reading to voltage
  float voltage = sensorValue * (5.0 / 1023.0);
  // Convert voltage to temperature in Celsius
  float temperature = (voltage - 0.5) * 100;
  
  Serial.print("Temperature: ");
  Serial.print(temperature);
  Serial.println(" °C");
  
  delay(1000);
}

// Ultrasonic Distance Sensor (HC-SR04)
const int trigPin = 9;
const int echoPin = 10;

void setup() {
  Serial.begin(9600);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
}

void loop() {
  // Clear the trigPin
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  
  // Set the trigPin on HIGH state for 10 micro seconds
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  
  // Read the echoPin, returns the sound wave travel time in microseconds
  long duration = pulseIn(echoPin, HIGH);
  
  // Calculate the distance
  int distance = duration * 0.034 / 2;
  
  Serial.print("Distance: ");
  Serial.print(distance);
  Serial.println(" cm");
  
  delay(1000);
}

// DHT11 Temperature and Humidity Sensor
#include "DHT.h"

#define DHTPIN 2     // Digital pin connected to the DHT sensor
#define DHTTYPE DHT11   // DHT 11

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  // Reading temperature or humidity takes about 250 milliseconds!
  float humidity = dht.readHumidity();
  float temperature = dht.readTemperature(); // Celsius
  
  // Check if any reads failed and exit early (to try again).
  if (isnan(humidity) || isnan(temperature)) {
    Serial.println("Failed to read from DHT sensor!");
    return;
  }

  Serial.print("Humidity: ");
  Serial.print(humidity);
  Serial.print(" %\t");
  Serial.print("Temperature: ");
  Serial.print(temperature);
  Serial.println(" °C");
  
  delay(2000);
}`
    },
    {
      id: "motors",
      title: "Controlling Motors",
      what: "Motors allow your Arduino projects to create motion, from simple DC motors to precise stepper motors and servo motors.",
      why: "Motor control is essential for robotics, automated systems, and mechanical projects.",
      how: "Use motor driver circuits for DC motors, servo libraries for servo motors, and stepper motor drivers for precise control.",
      example: `// DC Motor with L298N Driver
const int motorPin1 = 3;  // IN1 on L298N
const int motorPin2 = 4;  // IN2 on L298N
const int enablePin = 5;  // ENA on L298N

void setup() {
  pinMode(motorPin1, OUTPUT);
  pinMode(motorPin2, OUTPUT);
  pinMode(enablePin, OUTPUT);
}

void loop() {
  // Rotate motor clockwise
  digitalWrite(motorPin1, HIGH);
  digitalWrite(motorPin2, LOW);
  analogWrite(enablePin, 200);  // Speed (0-255)
  delay(2000);
  
  // Stop motor
  digitalWrite(motorPin1, LOW);
  digitalWrite(motorPin2, LOW);
  delay(1000);
  
  // Rotate motor counter-clockwise
  digitalWrite(motorPin1, LOW);
  digitalWrite(motorPin2, HIGH);
  analogWrite(enablePin, 200);
  delay(2000);
  
  // Stop motor
  digitalWrite(motorPin1, LOW);
  digitalWrite(motorPin2, LOW);
  delay(1000);
}

// Servo Motor
#include <Servo.h>

Servo myservo;  // Create servo object
int pos = 0;    // Variable to store the servo position

void setup() {
  myservo.attach(9);  // Attaches the servo on pin 9
}

void loop() {
  // Sweep servo from 0 to 180 degrees
  for (pos = 0; pos <= 180; pos += 1) {
    myservo.write(pos);
    delay(15);
  }
  
  // Sweep servo from 180 to 0 degrees
  for (pos = 180; pos >= 0; pos -= 1) {
    myservo.write(pos);
    delay(15);
  }
}

// Stepper Motor with ULN2003 Driver
#include <Stepper.h>

const int stepsPerRevolution = 2048;  // Change this to fit your motor
Stepper myStepper(stepsPerRevolution, 8, 10, 9, 11);

void setup() {
  myStepper.setSpeed(15);  // RPM
  Serial.begin(9600);
}

void loop() {
  Serial.println("Clockwise");
  myStepper.step(stepsPerRevolution);
  delay(500);
  
  Serial.println("Counterclockwise");
  myStepper.step(-stepsPerRevolution);
  delay(500);
}`
    },
    {
      id: "libraries",
      title: "Using Libraries",
      what: "Libraries are collections of code that provide pre-written functions for specific tasks, making it easier to work with complex components.",
      why: "Libraries save development time and reduce errors by providing tested, optimized code for common tasks.",
      how: "Install libraries through the Arduino IDE Library Manager or manually. Include them with #include statements and follow their documentation.",
      example: `// Installing Libraries
// 1. Go to Sketch > Include Library > Manage Libraries
// 2. Search for the library you need
// 3. Click Install

// Using the LiquidCrystal library for LCD displays
#include <LiquidCrystal.h>

// Initialize the library with the interface pins
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

void setup() {
  // Set up the LCD's number of columns and rows
  lcd.begin(16, 2);
  // Print a message to the LCD
  lcd.print("Hello, World!");
}

void loop() {
  // Set the cursor to column 0, line 1
  lcd.setCursor(0, 1);
  // Print the number of seconds since reset
  lcd.print(millis() / 1000);
}

// Using the Wire library for I2C communication
#include <Wire.h>

void setup() {
  Wire.begin();        // Join I2C bus (address optional for master)
  Serial.begin(9600);  // Start serial for output
}

void loop() {
  Wire.requestFrom(8, 6);    // Request 6 bytes from slave device #8

  while (Wire.available()) { // Slave may send less than requested
    char c = Wire.read(); // Read a byte as character
    Serial.print(c);         // Print the character
  }

  delay(500);
}

// Creating your own simple library
// MyLibrary.h
/*
#ifndef MyLibrary_h
#define MyLibrary_h

#include "Arduino.h"

class MyLibrary {
  public:
    MyLibrary(int pin);
    void blink(int times, int delayTime);
  private:
    int _pin;
};

#endif
*/

// MyLibrary.cpp
/*
#include "Arduino.h"
#include "MyLibrary.h"

MyLibrary::MyLibrary(int pin) {
  _pin = pin;
  pinMode(_pin, OUTPUT);
}

void MyLibrary::blink(int times, int delayTime) {
  for (int i = 0; i < times; i++) {
    digitalWrite(_pin, HIGH);
    delay(delayTime);
    digitalWrite(_pin, LOW);
    delay(delayTime);
  }
}
*/

// Using your custom library
/*
#include "MyLibrary.h"

MyLibrary led(13);

void setup() {
  // Blink LED 5 times with 500ms delay
  led.blink(5, 500);
}

void loop() {
  // Do nothing
}
*/`
    },
    {
      id: "interrupts",
      title: "Interrupts",
      what: "Interrupts allow your Arduino to respond immediately to specific events, regardless of what code is currently running.",
      why: "Interrupts are essential for time-critical applications where you need to respond immediately to events like button presses or sensor triggers.",
      how: "Use attachInterrupt() to set up interrupts on specific pins. Write interrupt service routines (ISRs) to handle the events.",
      example: `// External Interrupt - Button Press Counter
volatile int buttonCount = 0;  // Volatile because it's modified in ISR

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);  // Button connected to pin 2
  // Attach interrupt to pin 2 (interrupt 0), trigger on falling edge
  attachInterrupt(digitalPinToInterrupt(2), countButton, FALLING);
}

void loop() {
  // Print count every second
  Serial.println(buttonCount);
  delay(1000);
}

// Interrupt Service Routine
void countButton() {
  buttonCount++;  // Increment button count
}

// Timer Interrupt using built-in timers
// This example uses Timer1 on Arduino Uno
volatile bool timerFlag = false;

void setup() {
  Serial.begin(9600);
  
  // Set up Timer1
  noInterrupts();           // Disable all interrupts
  TCCR1A = 0;
  TCCR1B = 0;
  TCNT1  = 0;

  // Set compare match register for 1Hz increments
  OCR1A = 15624;            // = (16*10^6) / (1*1024) - 1 (must be <65536)
  TCCR1B |= (1 << WGM12);   // Turn on CTC mode
  TCCR1B |= (1 << CS12) | (1 << CS10);  // Set CS12 and CS10 bits for 1024 prescaler
  TIMSK1 |= (1 << OCIE1A);  // Enable timer compare interrupt
  interrupts();             // Enable all interrupts
}

void loop() {
  if (timerFlag) {
    Serial.println("Timer interrupt occurred!");
    timerFlag = false;
  }
}

// Timer Compare Interrupt Service Routine
ISR(TIMER1_COMPA_vect) {
  timerFlag = true;
}

// Pin Change Interrupt
volatile bool pinChanged = false;

void setup() {
  Serial.begin(9600);
  pinMode(3, INPUT_PULLUP);
  
  // Enable pin change interrupt for PCINT19 (digital pin 3)
  PCICR |= (1 << PCIE2);    // Enable PCINT[23:16]
  PCMSK2 |= (1 << PCINT19); // Enable PCINT19 (pin 3)
}

void loop() {
  if (pinChanged) {
    Serial.println("Pin 3 changed!");
    pinChanged = false;
  }
}

// Pin Change Interrupt Service Routine
ISR(PCINT2_vect) {
  if (digitalRead(3) == LOW) {
    pinChanged = true;
  }
}`
    },
    {
      id: "timers",
      title: "Timers",
      what: "Timers are hardware features in the Arduino microcontroller that can be used for precise timing, PWM generation, and creating interrupts.",
      why: "Timers provide more accurate timing than delay() functions and allow for non-blocking timing operations.",
      how: "Use built-in timer functions or directly configure timer registers for advanced timing control.",
      example: `// Using millis() for non-blocking delays
unsigned long previousMillis = 0;
const long interval = 1000;  // Interval at which to blink (milliseconds)
int ledState = LOW;

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  unsigned long currentMillis = millis();

  if (currentMillis - previousMillis >= interval) {
    previousMillis = currentMillis;

    if (ledState == LOW) {
      ledState = HIGH;
    } else {
      ledState = LOW;
    }

    digitalWrite(LED_BUILTIN, ledState);
  }
  
  // Other code can run here without being blocked
}

// Using micros() for precise timing
unsigned long startTime;

void setup() {
  Serial.begin(9600);
  startTime = micros();
}

void loop() {
  unsigned long currentTime = micros();
  unsigned long elapsedTime = currentTime - startTime;
  
  if (elapsedTime >= 1000000) {  // 1 second
    Serial.println("One second has passed");
    startTime = currentTime;  // Reset timer
  }
}

// Direct Timer Configuration (Advanced)
void setup() {
  // Set up Timer2 for fast PWM on pin 3
  TCCR2A = _BV(COM2B1) | _BV(WGM21) | _BV(WGM20);
  TCCR2B = _BV(CS22);  // Prescaler of 64
  OCR2B = 128;         // 50% duty cycle
}

void loop() {
  // PWM signal on pin 3 automatically generated by timer
}

// Timer-based Tone Generation
void setup() {
  pinMode(8, OUTPUT);
}

void loop() {
  // Play a tone for 1 second
  tone(8, 440, 1000);  // 440Hz for 1000ms
  delay(2000);         // Wait 2 seconds
  
  // Play another tone
  tone(8, 880, 500);   // 880Hz for 500ms
  delay(1000);         // Wait 1 second
  
  // Stop the tone
  noTone(8);
  delay(2000);         // Wait 2 seconds
}`
    },
    {
      id: "memory",
      title: "Memory Management",
      what: "Understanding how Arduino uses different types of memory (Flash, SRAM, EEPROM) is crucial for creating efficient programs.",
      why: "Proper memory management prevents your program from crashing due to memory overflow and optimizes performance.",
      how: "Use appropriate data types, store constants in Flash memory, and use EEPROM for persistent data storage.",
      example: `// Understanding Memory Types

// Flash Memory - Stores your program
// SRAM - Stores variables and runtime data
// EEPROM - Stores persistent data that survives power loss

void setup() {
  Serial.begin(9600);
  
  // Check available memory
  Serial.print("Free RAM: ");
  Serial.println(freeMemory());
}

void loop() {
  // Your code here
}

// Function to check free SRAM
int freeMemory() {
  extern int __heap_start, *__brkval;
  int v;
  return (int) &v - (__brkval == 0 ? (int) &__heap_start : (int) __brkval);
}

// Storing constants in Flash memory with PROGMEM
#include <avr/pgmspace.h>

// Store string in Flash memory
const char message[] PROGMEM = "Hello, World!";

void setup() {
  Serial.begin(9600);
  
  // Read string from Flash memory
  char buffer[20];
  strcpy_P(buffer, message);
  Serial.println(buffer);
}

void loop() {
  // Your code here
}

// Storing arrays in Flash memory
const int numbers[] PROGMEM = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
const byte arraySize = sizeof(numbers) / sizeof(numbers[0]);

void setup() {
  Serial.begin(9600);
  
  // Read array elements from Flash memory
  for (int i = 0; i < arraySize; i++) {
    Serial.println(pgm_read_word(&numbers[i]));
  }
}

void loop() {
  // Your code here
}

// Using EEPROM for persistent storage
#include <EEPROM.h>

int address = 0;
int value = 0;

void setup() {
  Serial.begin(9600);
  
  // Read value from EEPROM
  value = EEPROM.read(address);
  Serial.print("Stored value: ");
  Serial.println(value);
  
  // Increment value and store it back
  value++;
  EEPROM.write(address, value);
  Serial.print("New value: ");
  Serial.println(value);
}

void loop() {
  // Your code here
}

// Efficient data types to save memory
void setup() {
  // Use appropriate data types
  byte smallNumber = 100;        // 0-255, uses 1 byte
  int mediumNumber = 1000;       // -32,768 to 32,767, uses 2 bytes
  long bigNumber = 100000L;      // -2,147,483,648 to 2,147,483,647, uses 4 bytes
  
  // Use boolean for true/false values
  bool isOn = true;              // Uses 1 byte
  
  // Use bit manipulation for multiple boolean values
  byte flags = 0;                // Can store 8 boolean values in 1 byte
  bitSet(flags, 0);              // Set bit 0
  bitClear(flags, 0);            // Clear bit 0
  bool flag0 = bitRead(flags, 0); // Read bit 0
}

void loop() {
  // Your code here
}`
    },
    {
      id: "communication",
      title: "Advanced Communication Protocols",
      what: "Advanced communication protocols like SPI, I2C, and UART allow your Arduino to interface with complex sensors, displays, and other microcontrollers.",
      why: "These protocols enable complex projects with multiple components and provide more efficient communication than simple digital I/O.",
      how: "Use built-in libraries like SPI and Wire for I2C, or implement custom protocols for specific needs.",
      example: `// I2C Communication (Wire library)
#include <Wire.h>

// I2C Master - Reading from I2C sensor
void setup() {
  Wire.begin();        // Join I2C bus as master
  Serial.begin(9600);  // Start serial for output
}

void loop() {
  Wire.requestFrom(8, 6);    // Request 6 bytes from slave device #8

  while (Wire.available()) { // Slave may send less than requested
    char c = Wire.read();    // Read a byte as character
    Serial.print(c);         // Print the character
  }

  delay(500);
}

// I2C Slave - Responding to I2C requests
#include <Wire.h>

void setup() {
  Wire.begin(8);                // Join I2C bus with address #8
  Wire.onRequest(requestEvent); // Register event
}

void loop() {
  delay(100);
}

// Function that executes whenever data is requested by master
void requestEvent() {
  Wire.write("hello "); // Respond with message
}

// SPI Communication
#include <SPI.h>

// SPI Master
const int slaveSelectPin = 10;

void setup() {
  Serial.begin(9600);
  pinMode(slaveSelectPin, OUTPUT);
  SPI.begin();
}

void loop() {
  // Send value to slave
  digitalWrite(slaveSelectPin, LOW);
  SPI.transfer(42);
  digitalWrite(slaveSelectPin, HIGH);
  
  delay(1000);
}

// SPI Slave
volatile byte receivedData = 0;

void setup() {
  Serial.begin(9600);
  pinMode(MISO, OUTPUT);
  SPCR |= _BV(SPE);
  SPI.attachInterrupt();
}

void loop() {
  if (receivedData > 0) {
    Serial.println(receivedData);
    receivedData = 0;
  }
}

ISR(SPI_STC_vect) {
  receivedData = SPDR;
}

// UART Communication with SoftwareSerial
#include <SoftwareSerial.h>

SoftwareSerial mySerial(10, 11); // RX, TX

void setup() {
  Serial.begin(9600);
  mySerial.begin(4800);
}

void loop() {
  if (mySerial.available()) {
    Serial.write(mySerial.read());
  }
  if (Serial.available()) {
    mySerial.write(Serial.read());
  }
}

// OneWire Communication (for DS18B20 temperature sensor)
#include <OneWire.h>
#include <DallasTemperature.h>

#define ONE_WIRE_BUS 2

OneWire oneWire(ONE_WIRE_BUS);
DallasTemperature sensors(&oneWire);

void setup() {
  Serial.begin(9600);
  sensors.begin();
}

void loop() {
  sensors.requestTemperatures();
  float temperatureC = sensors.getTempCByIndex(0);
  
  Serial.print("Temperature: ");
  Serial.print(temperatureC);
  Serial.println(" °C");
  
  delay(1000);
}`
    },
    {
      id: "wireless",
      title: "Wireless Communication (WiFi, Bluetooth)",
      what: "Wireless communication allows your Arduino projects to connect to the internet or communicate with other devices without physical connections.",
      why: "Wireless connectivity enables IoT applications, remote control, and data transmission without cables.",
      how: "Use WiFi modules like ESP8266 or ESP32, or Bluetooth modules like HC-05 for wireless communication.",
      example: `// WiFi Communication with ESP8266
#include <ESP8266WiFi.h>

const char* ssid = "your_wifi_network";
const char* password = "your_wifi_password";

void setup() {
  Serial.begin(115200);
  delay(10);
  
  // Connect to WiFi network
  Serial.println();
  Serial.print("Connecting to ");
  Serial.println(ssid);
  
  WiFi.begin(ssid, password);
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  Serial.println("");
  Serial.println("WiFi connected");
  Serial.println("IP address: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  // Your code here
}

// Web Server with ESP8266
#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>

const char* ssid = "your_wifi_network";
const char* password = "your_wifi_password";

ESP8266WebServer server(80);

void handleRoot() {
  String html = "<html><body><h1>Hello from ESP8266!</h1></body></html>";
  server.send(200, "text/html", html);
}

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(1000);
    Serial.print(".");
  }
  
  Serial.println("");
  Serial.print("Connected to ");
  Serial.println(ssid);
  Serial.print("IP address: ");
  Serial.println(WiFi.localIP());
  
  server.on("/", handleRoot);
  server.begin();
  Serial.println("HTTP server started");
}

void loop() {
  server.handleClient();
}

// Bluetooth Communication with HC-05
#include <SoftwareSerial.h>

SoftwareSerial BTSerial(10, 11); // RX, TX

void setup() {
  Serial.begin(9600);
  BTSerial.begin(9600);
  Serial.println("Bluetooth Ready");
}

void loop() {
  // Read from Bluetooth module and send to Serial Monitor
  if (BTSerial.available()) {
    Serial.write(BTSerial.read());
  }
  
  // Read from Serial Monitor and send to Bluetooth module
  if (Serial.available()) {
    BTSerial.write(Serial.read());
  }
}

// MQTT with ESP32
#include <WiFi.h>
#include <PubSubClient.h>

const char* ssid = "your_wifi_network";
const char* password = "your_wifi_password";
const char* mqtt_server = "broker.hivemq.com";

WiFiClient espClient;
PubSubClient client(espClient);

void setup() {
  Serial.begin(115200);
  setup_wifi();
  client.setServer(mqtt_server, 1883);
  client.setCallback(callback);
}

void setup_wifi() {
  delay(10);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("WiFi connected");
}

void callback(char* topic, byte* payload, unsigned int length) {
  Serial.print("Message arrived [");
  Serial.print(topic);
  Serial.print("] ");
  for (int i = 0; i < length; i++) {
    Serial.print((char)payload[i]);
  }
  Serial.println();
}

void reconnect() {
  while (!client.connected()) {
    Serial.print("Attempting MQTT connection...");
    if (client.connect("ESP32Client")) {
      Serial.println("connected");
      client.publish("outTopic", "hello world");
      client.subscribe("inTopic");
    } else {
      Serial.print("failed, rc=");
      Serial.print(client.state());
      Serial.println(" try again in 5 seconds");
      delay(5000);
    }
  }
}

void loop() {
  if (!client.connected()) {
    reconnect();
  }
  client.loop();
}`
    },
    {
      id: "iot",
      title: "IoT Integration",
      what: "IoT (Internet of Things) integration connects your Arduino projects to the internet, enabling remote monitoring and control.",
      why: "IoT connectivity allows for remote data collection, cloud storage, and integration with web services and mobile apps.",
      how: "Use IoT platforms like Blynk, ThingSpeak, or AWS IoT to connect your Arduino to the internet and create web-based interfaces.",
      example: `// ThingSpeak Data Upload
#include <ESP8266WiFi.h>

const char* ssid = "your_wifi_network";
const char* password = "your_wifi_password";
const char* server = "api.thingspeak.com";
const char* apiKey = "YOUR_API_KEY";

WiFiClient client;

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("WiFi connected");
}

void loop() {
  // Read sensor data
  float temperature = 25.0;  // Replace with actual sensor reading
  float humidity = 60.0;     // Replace with actual sensor reading
  
  // Upload to ThingSpeak
  if (client.connect(server, 80)) {
    String postStr = apiKey;
    postStr += "&field1=";
    postStr += String(temperature);
    postStr += "&field2=";
    postStr += String(humidity);
    postStr += "\r\n\r\n";
    
    client.print("POST /update HTTP/1.1\n");
    client.print("Host: api.thingspeak.com\n");
    client.print("Connection: close\n");
    client.print("X-THINGSPEAKAPIKEY: " + apiKey + "\n");
    client.print("Content-Type: application/x-www-form-urlencoded\n");
    client.print("Content-Length: ");
    client.print(postStr.length());
    client.print("\n\n");
    client.print(postStr);
  }
  client.stop();
  
  Serial.println("Data uploaded");
  delay(20000);  // ThingSpeak allows updates every 15 seconds
}

// Blynk IoT Platform
#define BLYNK_PRINT Serial
#include <ESP8266WiFi.h>
#include <BlynkSimpleEsp8266.h>

char auth[] = "YourAuthToken";
char ssid[] = "your_wifi_network";
char pass[] = "your_wifi_password";

// Virtual pin for LED
WidgetLED led1(V1);

// Virtual pin for button
BlynkVirtualWrite(V2)
void buttonPressed(int value) {
  if (value == 1) {
    digitalWrite(LED_BUILTIN, HIGH);
  } else {
    digitalWrite(LED_BUILTIN, LOW);
  }
}

void setup() {
  Serial.begin(9600);
  Blynk.begin(auth, ssid, pass);
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  Blynk.run();
  
  // Send sensor data to Blynk app
  float temperature = 25.0;  // Replace with actual sensor reading
  Blynk.virtualWrite(V0, temperature);
  
  delay(1000);
}

// AWS IoT Core
#include <AWS_IOT.h>
#include <WiFi.h>

AWS_IOT awsIot;
WiFiClientSecure wifiClient;

const char* ssid = "your_wifi_network";
const char* password = "your_wifi_password";
const char* host = "your-aws-endpoint.amazonaws.com";
const char* client_id = "your-client-id";

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  Serial.println("WiFi connected");
  
  if (awsIot.connect(host, client_id) == 0) {
    Serial.println("Connected to AWS IoT");
  } else {
    Serial.println("AWS IoT connection failed");
  }
}

void loop() {
  // Publish sensor data
  char payload[50];
  sprintf(payload, "{\\"temperature\\": 25.0, \\"humidity\\": 60.0}");
  
  if (awsIot.publish("sensor/data", payload) == 0) {
    Serial.println("Message published");
  } else {
    Serial.println("Publish failed");
  }
  
  delay(5000);
}`
    },
    {
      id: "advanced-projects",
      title: "Advanced Project Development",
      what: "Advanced projects combine multiple concepts and components to create sophisticated Arduino applications.",
      why: "Complex projects demonstrate mastery of Arduino programming and enable creation of practical, real-world solutions.",
      how: "Plan your project architecture, modularize your code, and use best practices for reliability and maintainability.",
      example: `// Weather Station Project
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>
#include <ESP8266WiFi.h>

// Hardware components
LiquidCrystal_I2C lcd(0x27, 16, 2);
#define DHTPIN 2
#define DHTTYPE DHT22
DHT dht(DHTPIN, DHTTYPE);

// WiFi credentials
const char* ssid = "your_wifi_network";
const char* password = "your_wifi_password";

// ThingSpeak settings
const char* server = "api.thingspeak.com";
const char* apiKey = "YOUR_API_KEY";

void setup() {
  Serial.begin(115200);
  lcd.init();
  lcd.backlight();
  dht.begin();
  
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("WiFi connected");
}

void loop() {
  // Read sensors
  float humidity = dht.readHumidity();
  float temperature = dht.readTemperature();
  int lightLevel = analogRead(A0);
  
  // Check for sensor errors
  if (isnan(humidity) || isnan(temperature)) {
    Serial.println("Failed to read from DHT sensor!");
    return;
  }
  
  // Display on LCD
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Temp: ");
  lcd.print(temperature);
  lcd.print("C");
  
  lcd.setCursor(0, 1);
  lcd.print("Hum: ");
  lcd.print(humidity);
  lcd.print("%");
  
  // Upload to ThingSpeak
  uploadToThingSpeak(temperature, humidity, lightLevel);
  
  // Serial output for debugging
  Serial.print("Temperature: ");
  Serial.print(temperature);
  Serial.print(" °C, Humidity: ");
  Serial.print(humidity);
  Serial.print(" %, Light: ");
  Serial.println(lightLevel);
  
  delay(30000);  // Update every 30 seconds
}

void uploadToThingSpeak(float temp, float hum, int light) {
  WiFiClient client;
  if (client.connect(server, 80)) {
    String postStr = apiKey;
    postStr += "&field1=";
    postStr += String(temp);
    postStr += "&field2=";
    postStr += String(hum);
    postStr += "&field3=";
    postStr += String(light);
    postStr += "\r\n\r\n";
    
    client.print("POST /update HTTP/1.1\n");
    client.print("Host: api.thingspeak.com\n");
    client.print("Connection: close\n");
    client.print("X-THINGSPEAKAPIKEY: " + apiKey + "\n");
    client.print("Content-Type: application/x-www-form-urlencoded\n");
    client.print("Content-Length: ");
    client.print(postStr.length());
    client.print("\n\n");
    client.print(postStr);
  }
  client.stop();
}

// Home Automation System
#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>

const char* ssid = "your_wifi_network";
const char* password = "your_wifi_password";

ESP8266WebServer server(80);

// Relay pins for controlling appliances
const int relay1 = 5;  // D1
const int relay2 = 4;  // D2
const int relay3 = 0;  // D3
const int relay4 = 2;  // D4

void setup() {
  Serial.begin(115200);
  
  // Initialize relay pins
  pinMode(relay1, OUTPUT);
  pinMode(relay2, OUTPUT);
  pinMode(relay3, OUTPUT);
  pinMode(relay4, OUTPUT);
  
  // Turn off all relays
  digitalWrite(relay1, HIGH);
  digitalWrite(relay2, HIGH);
  digitalWrite(relay3, HIGH);
  digitalWrite(relay4, HIGH);
  
  // Connect to WiFi
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  // Set up web server routes
  server.on("/", handleRoot);
  server.on("/relay1/on", handleRelay1On);
  server.on("/relay1/off", handleRelay1Off);
  server.on("/relay2/on", handleRelay2On);
  server.on("/relay2/off", handleRelay2Off);
  // Add more routes for other relays
  
  server.begin();
  Serial.println("HTTP server started");
}

void loop() {
  server.handleClient();
}

void handleRoot() {
  String html = "<html><body>";
  html += "<h1>Home Automation</h1>";
  html += "<p><a href='/relay1/on'>Turn Relay 1 ON</a></p>";
  html += "<p><a href='/relay1/off'>Turn Relay 1 OFF</a></p>";
  html += "<p><a href='/relay2/on'>Turn Relay 2 ON</a></p>";
  html += "<p><a href='/relay2/off'>Turn Relay 2 OFF</a></p>";
  html += "</body></html>";
  server.send(200, "text/html", html);
}

void handleRelay1On() {
  digitalWrite(relay1, LOW);
  server.send(200, "text/plain", "Relay 1 ON");
}

void handleRelay1Off() {
  digitalWrite(relay1, HIGH);
  server.send(200, "text/plain", "Relay 1 OFF");
}

void handleRelay2On() {
  digitalWrite(relay2, LOW);
  server.send(200, "text/plain", "Relay 2 ON");
}

void handleRelay2Off() {
  digitalWrite(relay2, HIGH);
  server.send(200, "text/plain", "Relay 2 OFF");
}

// Robot Car Project
#include <AFMotor.h>

// Motor shield setup
AF_DCMotor motor1(1, MOTOR12_64KHZ);
AF_DCMotor motor2(2, MOTOR12_64KHZ);
AF_DCMotor motor3(3, MOTOR12_64KHZ);
AF_DCMotor motor4(4, MOTOR12_64KHZ);

// Ultrasonic sensor
const int trigPin = 9;
const int echoPin = 10;

void setup() {
  Serial.begin(9600);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
}

void loop() {
  long distance = getDistance();
  
  if (distance > 20 || distance == 0) {
    // Move forward if no obstacle
    moveForward();
  } else {
    // Stop and turn if obstacle detected
    stopMotors();
    delay(500);
    turnRight();
    delay(500);
  }
  
  delay(100);
}

long getDistance() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  
  long duration = pulseIn(echoPin, HIGH);
  long distance = duration * 0.034 / 2;
  return distance;
}

void moveForward() {
  motor1.setSpeed(200);
  motor2.setSpeed(200);
  motor3.setSpeed(200);
  motor4.setSpeed(200);
  
  motor1.run(FORWARD);
  motor2.run(FORWARD);
  motor3.run(FORWARD);
  motor4.run(FORWARD);
}

void stopMotors() {
  motor1.run(RELEASE);
  motor2.run(RELEASE);
  motor3.run(RELEASE);
  motor4.run(RELEASE);
}

void turnRight() {
  motor1.setSpeed(200);
  motor2.setSpeed(200);
  motor3.setSpeed(200);
  motor4.setSpeed(200);
  
  motor1.run(FORWARD);
  motor2.run(FORWARD);
  motor3.run(BACKWARD);
  motor4.run(BACKWARD);
}`
    },
    {
      id: "optimization",
      title: "Power Optimization",
      what: "Power optimization techniques help extend battery life in portable Arduino projects.",
      why: "Battery-powered projects require efficient power usage to operate for extended periods without recharging.",
      how: "Use sleep modes, reduce clock speeds, disable unused peripherals, and optimize code for minimal power consumption.",
      example: `// Sleep Modes for Power Saving
#include <avr/sleep.h>
#include <avr/power.h>

// Pin for wake-up interrupt
const int wakeUpPin = 2;

void setup() {
  Serial.begin(9600);
  pinMode(wakeUpPin, INPUT_PULLUP);
  
  // Set up interrupt for wake-up
  attachInterrupt(digitalPinToInterrupt(wakeUpPin), wakeUp, LOW);
}

void loop() {
  Serial.println("Going to sleep...");
  delay(1000);
  
  // Enter power-down sleep mode
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
  sleep_enable();
  sleep_mode();
  
  // Wake up here
  sleep_disable();
  Serial.println("Woke up!");
  delay(2000);
}

void wakeUp() {
  // This function will be called when interrupt occurs
  // The device will automatically wake up and continue from sleep_mode()
}

// Reducing Power Consumption
void setup() {
  // Disable ADC to save power
  ADCSRA = 0;
  
  // Disable Brown-out detection
  MCUCR = bit(BODS) | bit(BODSE);
  MCUCR = bit(BODS);
  
  // Disable unused peripherals
  PRR = bit(PRTWI) | bit(PRTIM2) | bit(PRTIM0) | bit(PRSPI);
  
  // Set all pins as inputs with pull-up resistors to prevent floating inputs
  for (int i = 0; i < 20; i++) {
    pinMode(i, INPUT_PULLUP);
  }
}

void loop() {
  // Your low-power code here
  // Use millis() instead of delay() for non-blocking timing
}

// Using Watchdog Timer for Periodic Wake-up
#include <avr/wdt.h>

volatile bool watchdogFlag = false;

void setup() {
  Serial.begin(9600);
  
  // Set up watchdog timer for 8-second intervals
  setupWatchdog(WDTO_8S);
}

void loop() {
  if (watchdogFlag) {
    Serial.println("Watchdog wake-up!");
    watchdogFlag = false;
    
    // Do your periodic task here
    
    // Go back to sleep
    Serial.println("Going back to sleep...");
    delay(100);
    enterSleep();
  }
}

void setupWatchdog(int timerPrescaler) {
  if (timerPrescaler > 9) timerPrescaler = 9;
  byte bb = timerPrescaler & 7;
  if (timerPrescaler > 7) bb |= (1 << 5);
  bb |= _BV(WDIE);
  
  MCUSR &= ~_BV(WDRF);
  WDTCSR |= _BV(WDCE) | _BV(WDE);
  WDTCSR = bb;
}

void enterSleep() {
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
  sleep_enable();
  sleep_mode();
  sleep_disable();
}

ISR(WDT_vect) {
  watchdogFlag = true;
}

// Battery Level Monitoring
void setup() {
  Serial.begin(9600);
}

void loop() {
  // Read battery voltage (assuming voltage divider to A0)
  int sensorValue = analogRead(A0);
  float voltage = sensorValue * (5.0 / 1023.0) * 2;  // Adjust multiplier based on voltage divider
  
  Serial.print("Battery Voltage: ");
  Serial.print(voltage);
  Serial.println(" V");
  
  // Check battery level
  if (voltage < 3.0) {
    Serial.println("Low battery! Entering deep sleep...");
    // Enter deep sleep mode or shut down non-essential components
  }
  
  delay(5000);
}

// Efficient Coding Practices for Power Saving
void setup() {
  // Initialize only necessary pins
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  // Turn on LED only when needed
  digitalWrite(LED_BUILTIN, HIGH);
  delay(100);
  digitalWrite(LED_BUILTIN, LOW);
  
  // Use millis() for non-blocking delays
  unsigned long startTime = millis();
  while (millis() - startTime < 5000) {
    // Do other tasks or sleep
  }
  
  // Or use delay() for simple cases
  delay(5000);
}`
    }
  ],
  learningPaths: [
    {
      id: "beginner",
      title: "Beginner",
      description: "Start building electronic projects with Arduino",
      topics: [
        { id: "basics", title: "Arduino Basics" },
        { id: "digital-io", title: "Digital Input/Output" },
        { id: "serial-comm", title: "Serial Communication" },
        { id: "basic-circuits", title: "Basic Circuits" }
      ]
    },
    {
      id: "intermediate",
      title: "Intermediate",
      description: "Enhance your Arduino projects",
      topics: [
        { id: "analog-io", title: "Analog Input/Output" },
        { id: "sensors", title: "Working with Sensors" },
        { id: "motors", title: "Controlling Motors" },
        { id: "libraries", title: "Using Libraries" }
      ]
    },
    {
      id: "advanced",
      title: "Advanced",
      description: "Master advanced Arduino features",
      topics: [
        { id: "interrupts", title: "Interrupts" },
        { id: "timers", title: "Timers" },
        { id: "memory", title: "Memory Management" },
        { id: "communication", title: "Advanced Communication Protocols" }
      ]
    },
    {
      id: "expert",
      title: "Expert",
      description: "Deep dive into advanced concepts and IoT applications",
      topics: [
        { id: "wireless", title: "Wireless Communication (WiFi, Bluetooth)" },
        { id: "iot", title: "IoT Integration" },
        { id: "advanced-projects", title: "Advanced Project Development" },
        { id: "optimization", title: "Power Optimization" }
      ]
    }
  ]
};