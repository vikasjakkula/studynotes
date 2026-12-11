# OOP using JAVA — Unit-wise Question Bank with Answers

> All 200 questions from *OOP Using Java unit wise questions.docx*. Short answers: 3–4 points. Long answers: 12–14 points with diagram and program.

## Unit 1 — Object-Oriented Programming and Java Fundamentals

### Unit 1 — Short Answers

**S1. Define Object-Oriented Programming. Explain any two advantages of OOP.**

1. **Object-Oriented Programming (OOP)** is a programming paradigm in which a program is written using **objects** that combine data (variables) and code (methods).
2. **Reusability:** through inheritance, existing classes are reused in new classes, which removes redundant code and saves development time.
3. **Security (data hiding):** private data of an object cannot be accessed directly by other parts of the program.

**S2. Differentiate between procedural programming and object-oriented programming.**

| Basis | Procedural programming | Object-oriented programming |
|---|---|---|
| Meaning | Program is divided into **functions** | Program is divided into **objects** |
| Approach | Top-down | Bottom-up |
| Data security | Less, data moves freely between functions | More, data is hidden using `private` |
| Examples | C, Pascal | Java, C++ |

**S3. List the four fundamental principles of OOP.**

1. **Encapsulation:** combining data and methods into a single unit called a class.
2. **Inheritance:** acquiring the properties and behaviour of one class into another class using `extends`.
3. **Polymorphism:** one method name having many forms, by overloading and overriding.
4. **Abstraction:** hiding the internal details and showing only the essential features.

**S4. What are the important features or buzzwords of Java?**

1. **Buzzwords** are the list of key features of Java given by the Java team.
2. **Language features:** simple, object-oriented, secure and robust.
3. **Portability features:** platform independent (architecture-neutral), portable and interpreted.
4. **Other features:** multithreaded, distributed, dynamic and high performance.

**S5. What is bytecode? Explain the role of bytecode in Java platform independence.**

1. **Bytecode** is the intermediate code stored in a `.class` file, produced by the Java compiler (`javac`) from the source code.
2. **Not machine code:** it does not belong to any particular processor or operating system; it is executed by the JVM.
3. **Role:** every operating system has its own JVM, which converts the same bytecode into that machine's native code.
4. **Result:** a program compiled once runs on any platform, i.e. "**Write Once, Run Anywhere**".

**S6. Differentiate between Java applets and Java applications.**

| Basis | Applet | Application |
|---|---|---|
| Meaning | Small program embedded in a web page | Standalone program |
| main() | Not required; uses `init()`, `start()`, `paint()` | Required; execution starts from `main()` |
| Runs in | Browser or appletviewer | JVM using the `java` command |
| Security | Restricted, cannot access local files | Full access to system resources |

**S7. What are primitive and non-primitive data types in Java? Give examples.**

1. **Data type** specifies the type of value stored in a variable and the memory it needs.
2. **Primitive types** are built-in and store the actual value; there are 8: `byte, short, int, long, float, double, char, boolean`.
3. **Non-primitive types** are reference types that store the address of an object; their default value is `null`. Examples: String, array, class, interface.

```java
// syntax
int marks = 90;              // primitive
char grade = 'A';            // primitive
String name = "Ravi";        // non-primitive
int[] a = {10, 20, 30};      // non-primitive
```

**S8. Differentiate between implicit type conversion and explicit type casting.**

| Basis | Implicit conversion | Explicit casting |
|---|---|---|
| Done by | Compiler, automatically | Programmer, using `(type)` |
| Direction | Smaller to larger (**widening**) | Larger to smaller (**narrowing**) |
| Data loss | Generally no loss | Data may be lost |
| Example | `int x = 5; double d = x;` | `double d = 5.7; int x = (int) d;` |

**S9. What is the difference between break and continue statements?**

| Basis | break | continue |
|---|---|---|
| Purpose | Terminates the loop or switch | Skips only the current iteration |
| Control goes to | First statement after the loop | Next iteration of the loop |
| Used in | Loops and switch | Loops only |
| Example for i = 1 to 5 | `if(i==3) break;` prints 1 2 | `if(i==3) continue;` prints 1 2 4 5 |

**S10. Define class and object with a suitable Java example.**

1. **Class** is a template or blueprint that describes the state (variables) and behaviour (methods) of its objects.
2. **Object** is an instance of a class, created using the `new` keyword.
3. **Example:** Student is a class; `s1` is an object of it.

```java
class Student {
    int rollNo = 101;
    public static void main(String[] args) {
        Student s1 = new Student();        // object
        System.out.println(s1.rollNo);     // prints 101
    }
}
```

**S11. What is a constructor? How is it different from a method?**

1. **Constructor** is a special member that has the same name as the class and initializes an object when it is created.
2. **Return type:** a constructor has no return type, not even `void`; a method must have a return type.
3. **Calling:** a constructor is called automatically by `new`; a method is called explicitly by its name.
4. **Purpose:** a constructor initializes the object; a method performs a task and can have any name.

**S12. Explain constructor overloading with an example.**

1. **Constructor overloading** means having more than one constructor in the same class with different parameter lists.
2. **Selection:** the compiler selects the constructor by the number, type and order of the arguments.
3. **Use:** objects can be initialized in different ways.

```java
// syntax
class Box {
    int side;
    Box() { side = 1; }            // no-argument
    Box(int s) { side = s; }       // parameterized
}
// Box b1 = new Box();   Box b2 = new Box(5);
```

**S13. What is the purpose of the this keyword in Java?**

1. **this** is a reference variable that refers to the **current object**.
2. **Variable:** `this.name = name;` differentiates an instance variable from a parameter of the same name.
3. **Method and constructor:** `this.show()` invokes a current-class method and `this()` calls another constructor of the same class.
4. **Object:** `this` can be passed as an argument or returned from a method.

**S14. What is garbage collection? How does Java manage unused objects?**

1. **Garbage collection** is the process of automatically reclaiming the heap memory of unreferenced (unused) objects.
2. **Management:** it is done by the **Garbage Collector**, a daemon thread of the JVM, so the programmer need not free memory.
3. **Eligibility:** an object becomes garbage when its reference is made `null`, reassigned to another object, or it is an anonymous object.
4. **Request:** `System.gc()` only requests collection; `finalize()` may be called before an object is destroyed (⚠ deprecated since Java 9).

**S15. Differentiate between static and instance variables.**

| Basis | Static variable | Instance variable |
|---|---|---|
| Declaration | With `static` keyword | Without `static` |
| Copies | One copy shared by all objects | Separate copy for each object |
| Memory allotted | When the class is loaded | When an object is created |
| Access | `Student.college` (class name) | `s1.rollNo` (object name) |

**S16. What is the purpose of the final keyword in Java?**

1. **final** is a keyword used to restrict change; it can be applied to variables, methods and classes.
2. **final variable:** becomes a constant; its value cannot be changed. Example: `final double PI = 3.14;`
3. **final method:** cannot be overridden in the child class.
4. **final class:** cannot be inherited. Example: the `String` class.

**S17. What are access modifiers? List the access modifiers available in Java.**

1. **Access modifiers** are keywords that set the visibility of classes, variables, methods and constructors.
2. **private:** accessible only within the same class; **default** (no keyword): accessible within the same package.
3. **protected:** accessible within the same package and in child classes of other packages.
4. **public:** accessible from everywhere.

**S18. Differentiate between method overloading and method overriding.**

| Basis | Method overloading | Method overriding |
|---|---|---|
| Meaning | Same name, **different** parameters | Same name, **same** parameters |
| Where | Usually within the same class | In parent and child classes |
| Binding | Compile time (static) | Run time (dynamic) |
| Inheritance | Not necessary | Necessary |

**S19. What is the purpose of the super keyword in inheritance?**

1. **super** is a reference variable that refers to the immediate parent-class object.
2. **Variable:** `super.x` accesses the parent variable when the child has a variable of the same name.
3. **Method:** `super.show()` calls the overridden method of the parent class.
4. **Constructor:** `super()` calls the parent constructor and must be the first statement in the child constructor.

**S20. Define dynamic method dispatch. What is the role of abstract classes and abstract methods?**

1. **Dynamic method dispatch** is the mechanism by which a call to an overridden method is resolved at **run time** based on the actual object, not the reference type.
2. **Example:** `Shape s = new Circle(); s.area();` calls the `area()` of Circle.
3. **Abstract class:** declared with `abstract`; it cannot be instantiated and acts as a common parent whose reference can point to any child object.
4. **Abstract method:** has no body, so every concrete child class is forced to override it, which gives run-time polymorphism.

### Unit 1 — Long Answers

**L1. Explain the principles of Object-Oriented Programming in detail. Discuss encapsulation, inheritance, polymorphism and abstraction with suitable Java examples.**

<img src="images/oopj/u1_oop_pillars.png" alt="Four principles of OOP" width="380">

*Fig: Four principles of OOP*

1. **Definition:** Object-Oriented Programming (OOP) is a programming paradigm in which programs are written using objects. An object contains data (variables) and code (methods).
2. **Need:** In procedural programming data is not secure and code reuse is difficult. OOP solves this by keeping data and methods together.
3. **Class and object:** A class is a blueprint and an object is an instance of a class. All four principles are built on classes and objects.
4. **Encapsulation:** It is the process of combining data and methods into a single unit (class). Example: a Student class with its data and methods.
5. **Data hiding:** Variables are declared `private` and accessed through `public` getter and setter methods. Outside code cannot change the data directly.
6. **Inheritance:** It is the process by which one class acquires the properties and behaviour of another class using `extends`. Example: `class Car extends Vehicle`.
7. **Parent and child:** The class giving features is the parent (super) class and the class receiving them is the child (sub) class. Inheritance gives code reusability.
8. **Polymorphism:** It means "many forms", i.e. the same method name with different implementations. Example: a person is a student in college and a son at home.
9. **Types of polymorphism:** Compile-time polymorphism is achieved by method overloading. Run-time polymorphism is achieved by method overriding.
10. **Abstraction:** It is hiding internal details and showing only essential features. Example: we drive a car without knowing how the engine works.
11. **Achieving abstraction:** Java uses abstract classes and interfaces. The parent declares the method and the child class gives the body.
12. **Advantages:** OOP gives reusability, data security, easy maintenance, modularity and easy mapping to real-world problems.
13. **Conclusion:** Encapsulation protects data, inheritance reuses code, polymorphism gives flexibility and abstraction reduces complexity.

**Program:**

```java
abstract class Shape {                  // abstraction
    private String name;                // encapsulation
    void setName(String n) { name = n; }
    String getName() { return name; }
    abstract int area();
}
class Rectangle extends Shape {         // inheritance
    int area() { return 5 * 4; }
}
class Square extends Shape {
    int area() { return 4 * 4; }        // polymorphism
}
public class OopDemo {
    public static void main(String[] args) {
        Shape s = new Rectangle();
        s.setName("Rectangle");
        System.out.println(s.getName() + " area = " + s.area());
        s = new Square();
        s.setName("Square");
        System.out.println(s.getName() + " area = " + s.area());
    }
}
```

**Output:**

```text
Rectangle area = 20
Square area = 16
```

**L2. Explain the major benefits and features of Java. Discuss platform independence, security, robustness, object orientation, multithreading and portability.**

1. **Definition:** Java is a high-level, object-oriented programming language developed by James Gosling and his team at Sun Microsystems (released in 1995). Its key features are called Java **buzzwords**.
2. **Simple:** Java syntax is based on C and C++. Complicated features such as pointers, operator overloading and structures are removed.
3. **Platform independence:** The compiler converts source code into bytecode, which runs on any system having a JVM. This is "Write Once, Run Anywhere".
4. **Portability:** Sizes of data types are the same on all machines (`int` is always 4 bytes). So the same program gives the same result on any computer.
5. **Object orientation:** Every Java program is written inside classes and supports all four OOP principles. ⚠ It is not 100% pure OOP because primitive types are not objects.
6. **Security:** Java has no pointers, so memory cannot be accessed directly. The bytecode verifier checks the code before execution.
7. **Robustness:** Java is strong because of strict type checking, exception handling and garbage collection. So programs do not crash easily.
8. **Multithreading:** A program can do many tasks at the same time using threads. Example: a media player plays audio and video together.
9. **Interpreted:** The JVM reads the bytecode and interprets it into machine code of the native machine.
10. **High performance:** The **JIT (Just-In-Time) compiler** converts frequently used bytecode into native code, which increases the speed.
11. **Distributed:** Java supports TCP/IP, sockets and RMI (Remote Method Invocation). So programs can work across a network.
12. **Dynamic:** Classes are loaded at run time only when needed. Memory is allocated and freed dynamically.
13. **Benefits:** Java has a rich library (API), automatic memory management, reusable code and low maintenance cost.
14. **Conclusion:** Due to these features Java is used for web, desktop, mobile (Android) and enterprise applications.

**L3. Explain the Java execution process with a neat representation of the roles of the Java compiler, bytecode, JVM, JRE and JDK.**

<img src="images/oopj/u1_execution.png" alt="Compilation and execution of a Java program" width="380">

*Fig: Compilation and execution of a Java program*



<img src="images/oopj/u1_jdk_jre_jvm.png" alt="JDK, JRE and JVM" width="380">

*Fig: JDK, JRE and JVM*

1. **Definition:** Java execution is a two-stage process: the source code is first **compiled** to bytecode and then **interpreted** by the JVM.
2. **Step 1, writing:** The program is written in a text editor and saved with the `.java` extension. Example: `Simple.java`.
3. **Step 2, compiling:** The command `javac Simple.java` runs the Java compiler. It creates the file `Simple.class`.
4. **Java compiler (javac):** It checks syntax errors and converts the source code into bytecode. It is a part of the JDK.
5. **Bytecode:** It is the intermediate, platform-independent code in the `.class` file. It is understood by the JVM, not directly by the processor.
6. **Step 3, running:** The command `java Simple` starts the JVM, which executes the bytecode beginning from `main()`.
7. **Class loader:** This part of the JVM loads the `.class` files into memory.
8. **Bytecode verifier:** It checks the bytecode for illegal or unsafe code, which gives security.
9. **Interpreter and JIT:** The interpreter converts bytecode to machine code one instruction at a time. The JIT compiler converts frequently used code at once to increase speed.
10. **JVM (Java Virtual Machine):** It is an abstract machine that executes bytecode and manages memory and garbage collection. JVM is different for each operating system.
11. **JRE (Java Runtime Environment):** It provides the environment to run Java programs. **JRE = JVM + library classes**.
12. **JDK (Java Development Kit):** It is the complete kit to develop and run programs. **JDK = JRE + development tools** (javac, java, javadoc, jdb).
13. **Platform independence:** Bytecode is the same everywhere but the JVM is platform dependent. So the same `.class` file runs on Windows, Linux and Mac.
14. **Conclusion:** JDK is for developing, JRE is for running and JVM is for executing the bytecode.

**Program:**

```java
class Simple {
    public static void main(String[] args) {
        System.out.println("Hello Java");
    }
}
```

**Output:**

```text
javac Simple.java
java Simple
Hello Java
```

**L4. Differentiate between Java applets and Java applications. Explain the structure and execution of a simple Java application and a simple applet.**

1. **Application:** A Java application is a standalone program that has a `main()` method and runs directly on the JVM.
2. **Applet:** An applet is a small Java program embedded in a web page. It runs inside a browser or the appletviewer tool on the client side.
3. **Structure of application:** It contains a class with `public static void main(String[] args)`. Execution always starts from `main()`.
4. **main() keywords:** `public` means accessible to the JVM, `static` means called without an object and `void` means it returns nothing. `String[] args` stores command-line arguments.
5. **Execution of application:** Save as `Hello.java`, compile with `javac Hello.java` and run with `java Hello`.
6. **Structure of applet:** The class must be `public` and extend `Applet`. It imports the `java.applet` and `java.awt` packages.
7. **Applet life cycle:** An applet has no `main()`. It uses the `init()`, `start()`, `paint()`, `stop()` and `destroy()` methods.
8. **Displaying output:** An application prints using `System.out.println()`. An applet draws using `g.drawString()` in the `paint(Graphics g)` method.
9. **Execution of applet:** Compile the file, write the `<applet>` tag in a comment or HTML file, and run it with `appletviewer`.
10. **Advantages:** An applet gives quick response as it works at the client side and is secure. An application has full access to files and network.
11. **Limitation:** An applet needs a Java plug-in and has security restrictions. ⚠ Applets are deprecated since Java 9 and modern browsers do not support them.
12. **Conclusion:** Applications are used for general standalone software, while applets were used for dynamic content in web pages.

| Basis | Applet | Application |
|---|---|---|
| Meaning | Small program in a web page | Standalone program |
| main() | Not required | Required |
| Runs in | Browser or appletviewer | JVM using `java` command |
| Parent class | Must extend `Applet` | Need not extend any class |
| Starts from | `init()` | `main()` |
| File access | Cannot access local files | Can access local files |
| Output | `g.drawString()` | `System.out.println()` |

**Program 1: Application**

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello from Application");
    }
}
```

**Output:**

```text
Hello from Application
```

**Program 2: Applet**

```java
import java.applet.Applet;
import java.awt.Graphics;
/* <applet code="HelloApplet" width=300 height=100></applet> */
public class HelloApplet extends Applet {
    public void paint(Graphics g) {
        g.drawString("Hello from Applet", 50, 50);
    }
}
```

**Output:**

```text
javac HelloApplet.java
appletviewer HelloApplet.java
A 300 x 100 applet window opens showing: Hello from Applet
```

**L5. Explain Java data types, variables, operators and expressions with suitable examples. Discuss arithmetic, relational, logical, assignment and conditional operators.**

<img src="images/oopj/u1_data_types.png" alt="Data types in Java" width="380">

*Fig: Data types in Java*

1. **Data type:** It specifies the type of value a variable can store and the memory it needs. Java has primitive and non-primitive types.
2. **Primitive types:** There are 8 built-in types: `byte` (1 byte), `short` (2), `int` (4), `long` (8), `float` (4), `double` (8), `char` (2) and `boolean` (true/false).
3. **Non-primitive types:** These are reference types such as String, array, class and interface. They store the address of an object and default to `null`.
4. **Variable:** It is a named memory location used to store a value. Syntax: `dataType variableName = value;` Example: `int age = 18;`
5. **Types of variables:** **Local** (inside a method), **instance** (inside a class, one copy per object) and **static** (one copy per class). A `final` variable is a constant.
6. **Operator:** It is a symbol that performs an operation on operands. In `a + b`, `+` is the operator and `a`, `b` are operands.
7. **Arithmetic operators:** `+ - * / %` and `++ --` perform mathematical operations. Example: `10 % 3` gives 1.
8. **Relational operators:** `< > <= >= == !=` compare two values and return true or false. Example: `10 > 3` is true.
9. **Logical operators:** `&&` (AND), `||` (OR) and `!` (NOT) combine conditions. `&&` is true only if both conditions are true.
10. **Assignment operators:** `=` stores the right-side value in the left variable. Short forms are `+= -= *= /= %=`; `a += 5` means `a = a + 5`.
11. **Conditional operator:** `?:` is also called the **ternary operator** because it has three operands. Syntax: `condition ? value1 : value2`
12. **Expression:** It is a combination of operators and operands that gives a single value. Example: `a + b * 2`.
13. **Precedence:** It decides the order of evaluation; `* / %` are done before `+ -`. So `2 + 3 * 4` is 14.

**Program:**

```java
public class OperatorsDemo {
    public static void main(String[] args) {
        int a = 10, b = 3;
        System.out.println("Sum = " + (a + b));          // arithmetic
        System.out.println("Remainder = " + (a % b));
        System.out.println("a > b : " + (a > b));        // relational
        System.out.println("AND : " + (a > 5 && b > 5)); // logical
        System.out.println("OR : " + (a > 5 || b > 5));
        a += 5;                                          // assignment
        System.out.println("a = " + a);
        int max = (a > b) ? a : b;                       // conditional
        System.out.println("Max = " + max);
        System.out.println("Expression = " + (a + b * 2));
    }
}
```

**Output:**

```text
Sum = 13
Remainder = 1
a > b : true
AND : false
OR : true
a = 15
Max = 15
Expression = 21
```

**L6. Explain decision-making and looping statements in Java. Write suitable examples for if, if-else, nested if, switch, for, while and do-while.**

<img src="images/oopj/u1_loops.png" alt="Flowcharts of while, do-while and for" width="380">

*Fig: Flowcharts of while, do-while and for*

1. **Definition:** Control statements change the normal sequential flow of a program. They are of two main types: **decision-making** (selection) and **looping** (iteration).
2. **Need:** They are needed to choose between statements based on a condition, or to repeat statements many times.
3. **if statement:** It executes a block only when the condition is true. Syntax: `if(condition) { statements; }`
4. **if-else statement:** It executes the first block if the condition is true, otherwise the else block. Example: checking even or odd.
5. **Nested if:** An `if` written inside another `if` is called nested if. The inner condition is checked only when the outer one is true.
6. **if-else-if ladder:** It tests many conditions one after another. The first true block is executed. Example: assigning grades.
7. **switch statement:** It selects one option from many by comparing a value with each `case`. Syntax: `switch(x) { case 1: ...; break; default: ...; }`
8. **break and default:** `break` ends the case, otherwise control falls through to the next case. `default` runs when no case matches.
9. **for loop:** It is used when the number of iterations is known. Syntax: `for(initialization; condition; update) { }`
10. **while loop:** It is an **entry-controlled** loop, so the condition is checked first. The body may run zero times.
11. **do-while loop:** It is an **exit-controlled** loop, so the condition is checked after the body. The body runs at least once.
12. **for-each loop:** It visits every element of an array or collection. Syntax: `for(int x : arr) { }`
13. **Conclusion:** Selection statements take decisions, and loops avoid writing the same code again. A wrong condition may cause an infinite loop.

**Program:**

```java
public class ControlDemo {
    public static void main(String[] args) {
        int n = 12, day = 2;
        if (n > 0)                              // if
            System.out.println("Positive");
        if (n % 2 == 0)                         // if-else
            System.out.println("Even");
        else
            System.out.println("Odd");
        if (n > 10) {                           // nested if
            if (n < 20)
                System.out.println("Between 10 and 20");
        }
        switch (day) {                          // switch
            case 1: System.out.println("Monday"); break;
            case 2: System.out.println("Tuesday"); break;
            default: System.out.println("Other day");
        }
        for (int i = 1; i <= 3; i++)            // for
            System.out.println("i = " + i);
        int j = 2;
        while (j > 0) {                         // while
            System.out.println("j = " + j);
            j--;
        }
        int k = 10;
        do {                                    // do-while
            System.out.println("k = " + k);
            k++;
        } while (k < 5);
    }
}
```

**Output:**

```text
Positive
Even
Between 10 and 20
Tuesday
i = 1
i = 2
i = 3
j = 2
j = 1
k = 10
```

**L7. Explain type conversion and type casting in Java. Discuss widening and narrowing conversions with suitable programs.**

<img src="images/oopj/u1_widening.png" alt="Widening and narrowing" width="380">

*Fig: Widening and narrowing*

1. **Definition:** Converting a value from one data type to another is called type conversion. It is of two types: **widening** (implicit) and **narrowing** (explicit).
2. **Need:** It is needed when values of different types are used in one expression or assigned to each other. Example: `int` + `double`.
3. **Widening conversion:** The compiler automatically converts a smaller type to a larger type. It is also called implicit conversion.
4. **Widening order:** `byte → short → int → long → float → double`. Also `char → int`.
5. **Conditions for widening:** The two types must be compatible and the destination must be larger than the source.
6. **Example of widening:** `int x = 30; float y = x;` gives y = 30.0. No cast operator is needed.
7. **Narrowing conversion (type casting):** The programmer converts a larger type to a smaller type using the cast operator `( )`. It is also called explicit conversion.
8. **Syntax of casting:** `targetType variable = (targetType) value;` Example: `int a = (int) 9.78;` gives 9.
9. **Data loss:** Casting a decimal to an integer cuts the fraction part. If an integer is out of range, it wraps around: `(byte) 130` gives -126.
10. **Error without cast:** `int a = 9.78;` gives a compile-time error "possible lossy conversion from double to int".
11. **Type promotion:** In an expression `byte`, `short` and `char` are promoted to `int`. If one operand is `double`, the result becomes `double`.
12. **Incompatible type:** `boolean` cannot be converted to any other primitive type, even by casting.
13. **Conclusion:** Widening is automatic and safe, whereas narrowing is manual and may lose data.

**Program 1: Widening**

```java
public class Widening {
    public static void main(String[] args) {
        int i = 100;
        long l = i;          // int to long
        double d = l;        // long to double
        int c = 'A';         // char to int
        System.out.println("int = " + i);
        System.out.println("long = " + l);
        System.out.println("double = " + d);
        System.out.println("char A = " + c);
    }
}
```

**Output:**

```text
int = 100
long = 100
double = 100.0
char A = 65
```

**Program 2: Narrowing**

```java
public class Narrowing {
    public static void main(String[] args) {
        double d = 130.78;
        int i = (int) d;         // fraction lost
        byte b = (byte) i;       // out of range
        char c = (char) 66;
        System.out.println("double = " + d);
        System.out.println("int = " + i);
        System.out.println("byte = " + b);
        System.out.println("char = " + c);
    }
}
```

**Output:**

```text
double = 130.78
int = 130
byte = -126
char = B
```

**L8. Define classes and objects. Explain how to create classes, declare instance variables, define methods, create objects and invoke methods with a suitable Java program.**

<img src="images/oopj/u1_class_object.png" alt="Class and its objects" width="380">

*Fig: Class and its objects*

1. **Class:** A class is a template or blueprint that describes the state and behaviour of its objects. It is a user-defined data type.
2. **Object:** An object is an instance of a class. It has **state** (variables), **behaviour** (methods) and **identity**.
3. **Example:** Dog is a class; its state is name, breed and colour, and its behaviour is barking and eating.
4. **Creating a class:** Use the `class` keyword. Syntax: `class ClassName { variables; methods; }`
5. **Instance variables:** They are declared inside the class but outside any method. Each object gets its own copy. Example: `int rollNo;`
6. **Default values:** Uninitialized instance variables get default values: 0 for int, 0.0 for double, false for boolean and null for objects.
7. **Defining methods:** A method is a block of statements that performs a task when called. Syntax: `returnType methodName(parameters) { body }`
8. **Creating an object:** Objects are created with the `new` keyword. Syntax: `ClassName obj = new ClassName();`
9. **Three steps:** **Declaration** (`Student s1`), **instantiation** (`new` allots memory in the heap) and **initialization** (the constructor is called).
10. **Accessing variables:** The dot operator is used: `objectName.variable`. Example: `s1.rollNo = 101;`
11. **Invoking methods:** Use `objectName.methodName(arguments)`. Example: `s1.display();`
12. **Memory:** Objects are stored in the **heap**, and a local reference variable is stored in the **stack**. Instance variables take no memory until an object is created.
13. **Conclusion:** One class can create many objects. This gives encapsulation and code reusability.

**Program:**

```java
class Student {
    int rollNo;                  // instance variables
    String name;
    void setData(int r, String n) {
        rollNo = r;
        name = n;
    }
    void display() {
        System.out.println(rollNo + " " + name);
    }
}
public class StudentDemo {
    public static void main(String[] args) {
        Student s1 = new Student();      // creating objects
        Student s2 = new Student();
        s1.setData(101, "Ravi");         // invoking methods
        s2.setData(102, "Sita");
        s1.display();
        s2.display();
    }
}
```

**Output:**

```text
101 Ravi
102 Sita
```

**L9. Explain constructors in Java. Discuss default constructors, parameterized constructors and constructor overloading with suitable programs.**

1. **Definition:** A constructor is a special member of a class that initializes an object when it is created. It has the same name as the class.
2. **Need:** It gives initial values to instance variables at the time of object creation. There is no need to call a separate method.
3. **Rules:** The name must be the same as the class name. It has no return type (not even `void`), and it cannot be `static`, `final` or `abstract`.
4. **Calling:** It is called automatically by the `new` keyword, once for each object. Example: `Student s = new Student();`
5. **Default constructor:** If no constructor is written, the compiler provides a constructor without parameters. Instance variables then get default values (0, null).
6. **No-argument constructor:** It is written by the programmer without parameters. It gives the same fixed values to all objects.
7. **Important rule:** Once we write any constructor, the compiler does not provide the default constructor.
8. **Parameterized constructor:** It accepts one or more parameters. Different objects can be given different values.
9. **Constructor overloading:** Writing more than one constructor in a class with different parameter lists is called constructor overloading.
10. **Selection:** The compiler selects the constructor by the number, type and order of the arguments.
11. **Constructor chaining:** `this()` calls another constructor of the same class and `super()` calls the parent constructor. It must be the first statement.
12. **Advantages:** Objects are initialized automatically and in many ways, so the code is shorter and safer.
13. **Conclusion:** Constructors are not inherited and cannot be overridden, but they can be overloaded.

**Program 1: Default constructor (given by the compiler)**

```java
class Box {
    int length;
    String colour;
}
public class DefaultDemo {
    public static void main(String[] args) {
        Box b = new Box();       // default constructor
        System.out.println(b.length + " " + b.colour);
    }
}
```

**Output:**

```text
0 null
```

**Program 2: Parameterized constructors and overloading**

```java
class Student {
    int id;
    String name;
    int age;
    Student() {                              // no-argument
        id = 0;
        name = "Unknown";
    }
    Student(int i, String n) {               // two parameters
        id = i;
        name = n;
    }
    Student(int i, String n, int a) {        // three parameters
        id = i;
        name = n;
        age = a;
    }
    void display() {
        System.out.println(id + " " + name + " " + age);
    }
}
public class ConstructorDemo {
    public static void main(String[] args) {
        Student s1 = new Student();
        Student s2 = new Student(111, "Karan");
        Student s3 = new Student(222, "Aryan", 25);
        s1.display();
        s2.display();
        s3.display();
    }
}
```

**Output:**

```text
0 Unknown 0
111 Karan 0
222 Aryan 25
```

**L10. Explain method overloading in Java. Develop a program to demonstrate method overloading using different numbers and types of arguments.**

1. **Definition:** When a class has two or more methods with the same name but different parameters, it is called **method overloading**.
2. **Need:** The same operation may be needed on different data. Example: adding two ints, three ints or two doubles can all be named `add()`.
3. **Polymorphism:** Overloading is **compile-time polymorphism**. It is also called static binding, early binding or ad hoc polymorphism.
4. **Way 1, number of arguments:** `add(int a, int b)` and `add(int a, int b, int c)`.
5. **Way 2, type of arguments:** `add(int a, int b)` and `add(double a, double b)`.
6. **Way 3, order of arguments:** `show(int a, String b)` and `show(String a, int b)`.
7. **Return type rule:** Changing only the return type is **not** overloading. It gives a compile-time error.
8. **Working:** The compiler compares the arguments of the call with the parameter lists. It then binds the call to the matching method.
9. **Type promotion:** If an exact match is not found, a smaller type is promoted to a larger one. Example: `add(5, 2.5)` calls `add(double, double)`.
10. **Constructors and main:** Constructors can also be overloaded. `main()` can be overloaded, but the JVM calls only `main(String[] args)`.
11. **Advantages:** It increases readability, and the programmer need not remember different names. Example: `println()` is overloaded for all data types.
12. **Difference from overriding:** Overloading needs different parameters and usually one class. Overriding needs the same parameters in parent and child classes.
13. **Conclusion:** Overloading performs similar tasks with one method name, decided at compile time.

**Program:**

```java
class Calculator {
    int add(int a, int b) {
        return a + b;
    }
    int add(int a, int b, int c) {           // different number
        return a + b + c;
    }
    double add(double a, double b) {         // different type
        return a + b;
    }
    String add(String a, String b) {
        return a + b;
    }
}
public class OverloadDemo {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        System.out.println(c.add(10, 20));
        System.out.println(c.add(10, 20, 30));
        System.out.println(c.add(2.5, 3.5));
        System.out.println(c.add("Hello ", "Java"));
    }
}
```

**Output:**

```text
30
60
6.0
Hello Java
```

**L11. Explain access control in Java. Discuss private, default, protected and public access modifiers with suitable examples.**

<img src="images/oopj/u1_access.png" alt="Access modifiers" width="380">

*Fig: Access modifiers*

1. **Definition:** Access control is the process of restricting the visibility of classes, variables, methods and constructors. It is done using **access modifiers** (access specifiers).
2. **Need:** It protects data from unauthorized access, so it supports encapsulation and data hiding.
3. **Types:** Java has four access levels: **private, default, protected** and **public**.
4. **private:** A private member is accessible only inside the same class. Example: `private int balance;`
5. **Accessing private data:** Private variables are used outside the class through public getter and setter methods.
6. **default:** If no modifier is written, the member is default (package-private). It is accessible only within the same package.
7. **protected:** A protected member is accessible in the same package and also in child classes of other packages. It is mainly used in inheritance.
8. **public:** A public member is accessible from everywhere: same class, same package and other packages. Example: `main()` is public.
9. **Rule for classes:** A top-level class can be only `public` or default. Only nested classes can be private or protected.
10. **Order:** From most restrictive to least restrictive: `private < default < protected < public`.
11. **Overriding rule:** While overriding, the visibility cannot be reduced. Example: a protected method can be made public but not private.
12. **Advantages:** It gives security, data hiding and controlled access to the class members.
13. **Conclusion:** Make variables private and the required methods public for a secure design.

| Modifier | Accessible in | Not accessible in |
|---|---|---|
| private | Same class | Any other class |
| default | Same package | Other packages |
| protected | Same package and child classes | Non-child classes of other packages |
| public | Everywhere | None |

**Program:**

```java
class Account {
    private double balance = 5000;       // private
    String holder = "Ravi";              // default
    protected String branch = "Uppal";   // protected
    public String bank = "SBI";          // public
    public double getBalance() {         // access to private data
        return balance;
    }
}
class SavingsAccount extends Account {
    void show() {
        System.out.println("Branch: " + branch);
    }
}
public class AccessDemo {
    public static void main(String[] args) {
        SavingsAccount a = new SavingsAccount();
        System.out.println("Bank: " + a.bank);
        System.out.println("Holder: " + a.holder);
        a.show();
        // System.out.println(a.balance);   error: private
        System.out.println("Balance: " + a.getBalance());
    }
}
```

**Output:**

```text
Bank: SBI
Holder: Ravi
Branch: Uppal
Balance: 5000.0
```

**L12. Explain the uses of the this keyword in Java. Demonstrate how it is used to refer to current-class variables, invoke current-class methods and call constructors.**

1. **Definition:** `this` is a keyword in Java. It is a reference variable that refers to the **current object**, i.e. the object whose method or constructor is running.
2. **Need:** When a parameter and an instance variable have the same name, the parameter hides the instance variable. `this` removes this confusion.
3. **Problem without this:** In `Student(int id) { id = id; }` the parameter is assigned to itself. So the instance variable remains 0.
4. **Use 1, current-class variable:** `this.id = id;` assigns the parameter to the instance variable.
5. **Use 2, current-class method:** `this.display();` calls a method of the same class. If `this` is not written, the compiler adds it automatically.
6. **Use 3, current-class constructor:** `this()` or `this(arguments)` calls another constructor of the same class.
7. **Constructor chaining:** Calling one constructor from another is constructor chaining. It avoids writing the initialization code again.
8. **Rule:** The call `this()` must be the **first statement** in the constructor. So `this()` and `super()` cannot be used together.
9. **Use 4, method argument:** `this` can be passed to a method, e.g. `m(this);`. It is mainly used in event handling.
10. **Use 5, constructor argument:** `new B(this);` passes the current object to another class.
11. **Use 6, return value:** `return this;` returns the current object. It allows method chaining such as `obj.a().b()`.
12. **Limitation:** `this` cannot be used in a static method or static block because these do not belong to any object.
13. **Conclusion:** `this` refers to the current object and is used for its variables, methods and constructors.

**Program:**

```java
class Student {
    int id;
    String name, course;
    Student(int id, String name) {
        this.id = id;                    // current-class variable
        this.name = name;
    }
    Student(int id, String name, String course) {
        this(id, name);                  // current-class constructor
        this.course = course;
    }
    void display() {
        System.out.println(id + " " + name + " " + course);
    }
    void show() {
        System.out.println("Student details:");
        this.display();                  // current-class method
    }
}
public class ThisDemo {
    public static void main(String[] args) {
        Student s1 = new Student(111, "Ankit");
        Student s2 = new Student(112, "Sumit", "Java");
        s1.show();
        s2.show();
    }
}
```

**Output:**

```text
Student details:
111 Ankit null
Student details:
112 Sumit Java
```

**L13. Explain static variables, static methods and static blocks in Java. Develop a program demonstrating their execution and usage.**

<img src="images/oopj/u1_static.png" alt="Static variable shared by all objects" width="380">

*Fig: Static variable shared by all objects*

1. **Definition:** `static` is a keyword used mainly for memory management. A static member belongs to the **class** and not to any object.
2. **Where used:** It can be applied to variables, methods, blocks and nested classes.
3. **Static variable:** A variable declared with `static` is also called a class variable. Only **one copy** is made and it is shared by all objects.
4. **Memory:** It gets memory only once, in the class area, when the class is loaded. So it saves memory.
5. **Example of use:** It is used for properties common to all objects. Example: college name of all students.
6. **Static method:** A method declared with `static` is called using the class name without creating an object. Syntax: `ClassName.method();`
7. **Restrictions:** A static method can directly access only static members. It cannot use `this` or `super`.
8. **main() is static:** The JVM can call `main()` without creating an object of the class.
9. **Static block:** A block written as `static { }` is used to initialize static variables.
10. **Execution of block:** It runs automatically only **once** when the class is loaded, before `main()`. Many static blocks run in the order written.
11. **Order of execution:** Static variables and static blocks first, then `main()`, then constructors when objects are created.
12. **Advantages:** It saves memory, shares common data and allows calling methods without an object. Example: `Math.sqrt(25)`.
13. **Conclusion:** Use static for data and methods common to the whole class, and non-static for object-specific data.

**Program:**

```java
public class Student {
    int rollNo;                          // instance variable
    static String college;               // static variables
    static int count = 0;
    static {                             // static block
        college = "NGIT";
        System.out.println("Static block executed");
    }
    Student(int r) {
        rollNo = r;
        count++;
    }
    static void showCount() {            // static method
        System.out.println("Total students = " + count);
    }
    void display() {
        System.out.println(rollNo + " " + college);
    }
    public static void main(String[] args) {
        System.out.println("Main started");
        Student s1 = new Student(101);
        Student s2 = new Student(102);
        s1.display();
        s2.display();
        Student.showCount();             // called by class name
    }
}
```

**Output:**

```text
Static block executed
Main started
101 NGIT
102 NGIT
Total students = 2
```

**L14. Explain the final keyword in Java. Discuss final variables, final methods and final classes with suitable examples.**

1. **Definition:** `final` is a keyword used to restrict change. It can be applied to **variables, methods and classes**.
2. **Need:** It is used to create constants, to prevent overriding and to prevent inheritance.
3. **Final variable:** A variable declared with `final` becomes a **constant**. It can be assigned only once. Example: `final int MAX = 100;`
4. **Error on change:** `MAX = 200;` gives the error "cannot assign a value to final variable MAX".
5. **Blank final variable:** A final variable not initialized at declaration is called a blank final variable. It must be initialized in the constructor.
6. **Static final variable:** `static final double PI = 3.14;` is a class-level constant. Constants are written in capital letters by convention.
7. **Final reference:** A final reference cannot point to another object, but the data of its object can be changed.
8. **Final method:** A method declared with `final` is inherited but **cannot be overridden** by the child class. It can be overloaded.
9. **Use of final method:** It is used when the working of a method must not be changed. Example: `final void verifyPin()`.
10. **Final class:** A class declared with `final` **cannot be extended**. Example: `String`, `Integer` and `Math` are final classes.
11. **Not with constructor or abstract:** A constructor cannot be final. A class or method cannot be both `abstract` and `final`.
12. **Advantages:** It gives security, fixed values and protection from accidental changes.
13. **Conclusion:** final variable means constant, final method means no overriding and final class means no inheritance.

**Program:**

```java
class Circle {
    final int PI = 3;                    // final variable
    final int radius;                    // blank final variable
    Circle(int r) {
        radius = r;
    }
    final void area() {                  // final method
        System.out.println("Area = " + PI * radius * radius);
    }
}
final class ColourCircle extends Circle {    // final class
    ColourCircle(int r) {
        super(r);
    }
    // void area() { }      error: area() is final
    void colour() {
        System.out.println("Colour is red");
    }
}
// class Ring extends ColourCircle { }   error: class is final
public class FinalDemo {
    public static void main(String[] args) {
        ColourCircle c = new ColourCircle(10);
        // c.radius = 20;   error: radius is final
        c.area();
        c.colour();
    }
}
```

**Output:**

```text
Area = 300
Colour is red
```

**L15. Explain nested classes and inner classes in Java. Discuss their types and demonstrate how to create and access inner-class objects.**

<img src="images/oopj/u1_inner_classes.png" alt="Nested and inner classes" width="380">

*Fig: Nested and inner classes*

1. **Definition:** A class defined inside another class is called a **nested class**. The class containing it is called the outer class.
2. **Need:** It groups classes that are used in only one place. It increases encapsulation and makes the code readable.
3. **Types:** Nested classes are of two kinds: **static nested class** and **inner class** (non-static nested class).
4. **Types of inner class:** Inner classes are **member** inner class, **local** inner class and **anonymous** inner class.
5. **Access:** An inner class can access all members of the outer class, even the private members.
6. **Member inner class:** It is a non-static class written inside the outer class but outside any method. Its object cannot exist without an outer object.
7. **Creating inner object:** `Outer o = new Outer();` and then `Outer.Inner i = o.new Inner();`
8. **Static nested class:** It is declared with `static` and can directly access only the static members of the outer class. Object: `Outer.Nested n = new Outer.Nested();`
9. **Local inner class:** It is defined inside a method. Its object can be created only inside that method.
10. **Anonymous inner class:** It is a class **without a name**, defined and instantiated at the same time. It is used once to override a method of a class or interface, mainly in event handling.
11. **Modifiers:** A nested class can be private, protected, public or default, but a top-level class can be only public or default.
12. **Class files:** The compiler creates a separate `.class` file for each nested class, with the outer and inner names joined by a dollar sign.
13. **Conclusion:** Nested classes give better encapsulation and logical grouping, but too many of them make the code complex.

**Program:**

```java
abstract class Greeting {
    abstract void sayHello();
}
class Outer {
    private int x = 10;
    static int y = 20;
    class Inner {                              // member inner class
        void show() {
            System.out.println("Inner: x = " + x);
        }
    }
    static class Nested {                      // static nested class
        void show() {
            System.out.println("Static nested: y = " + y);
        }
    }
    void method() {
        class Local {                          // local inner class
            void show() {
                System.out.println("Local: x + y = " + (x + y));
            }
        }
        Local l = new Local();
        l.show();
    }
}
public class InnerDemo {
    public static void main(String[] args) {
        Outer o = new Outer();
        Outer.Inner i = o.new Inner();
        i.show();
        Outer.Nested n = new Outer.Nested();
        n.show();
        o.method();
        Greeting g = new Greeting() {          // anonymous inner class
            void sayHello() {
                System.out.println("Anonymous: Hello");
            }
        };
        g.sayHello();
    }
}
```

**Output:**

```text
Inner: x = 10
Static nested: y = 20
Local: x + y = 30
Anonymous: Hello
```

**L16. Explain the String class in Java. Discuss commonly used String methods with suitable examples.**

<img src="images/oopj/u1_string_pool.png" alt="String pool and heap" width="380">

*Fig: String pool and heap*

1. **Definition:** A string is a sequence of characters enclosed in double quotes. In Java a string is an object of the built-in class **String** in the `java.lang` package.
2. **Features:** String is a `final` class. It implements the Serializable, Comparable and CharSequence interfaces.
3. **Immutable:** Once created, a String object cannot be changed. ⚠ Any modification creates a **new** String object.
4. **Creating by literal:** `String s1 = "Java";` The object is stored in the **string constant pool**. Same literals share one object.
5. **Creating by new:** `String s2 = new String("Java");` A new object is always created in the heap.
6. **length() and charAt():** `length()` returns the number of characters. `charAt(i)` returns the character at index i, and the index starts from 0.
7. **toUpperCase(), toLowerCase() and trim():** They change the case of letters and remove spaces at both ends.
8. **concat() and replace():** `concat(s)` or `+` joins two strings. `replace(old, new)` replaces characters.
9. **substring():** `substring(begin, end)` returns a part of the string from `begin` to `end - 1`. Example: `"Hello".substring(1, 3)` gives "el".
10. **indexOf() and contains():** `indexOf()` gives the position of a character or string (-1 if not found). `contains()` returns true or false.
11. **Comparison:** `equals()` compares contents, `equalsIgnoreCase()` ignores case and `compareTo()` compares in dictionary order. `==` compares only references.
12. **split():** `split(" ")` divides a string into an array of strings using a separator.
13. **StringBuffer:** As String is immutable, `StringBuffer` or `StringBuilder` is used when many changes are needed.
14. **Conclusion:** The String class has rich methods for handling text, and immutability makes it secure and memory efficient.

**Program:**

```java
public class StringDemo {
    public static void main(String[] args) {
        String s = "Hello Java";
        String t = "Hello Java";
        String u = new String("Hello Java");
        System.out.println("Length: " + s.length());
        System.out.println("charAt(1): " + s.charAt(1));
        System.out.println("Upper: " + s.toUpperCase());
        System.out.println("Substring: " + s.substring(0, 5));
        System.out.println("indexOf J: " + s.indexOf('J'));
        System.out.println("Replace: " + s.replace('l', 'p'));
        System.out.println("Concat: " + s.concat(" World"));
        System.out.println("s == t: " + (s == t));
        System.out.println("s == u: " + (s == u));
        System.out.println("s.equals(u): " + s.equals(u));
        System.out.println("compareTo: " + "apple".compareTo("banana"));
    }
}
```

**Output:**

```text
Length: 10
charAt(1): e
Upper: HELLO JAVA
Substring: Hello
indexOf J: 6
Replace: Heppo Java
Concat: Hello Java World
s == t: true
s == u: false
s.equals(u): true
compareTo: -1
```

**L17. Explain command-line arguments in Java. Develop a program to accept two numbers through command-line arguments and display their sum.**

1. **Definition:** Command-line arguments are the values given after the program name on the command line when the program is executed.
2. **Need:** They give input to a program at run time without changing the code or using Scanner.
3. **Syntax:** `java ClassName arg1 arg2 ...` Example: `java SumDemo 10 20`.
4. **Storage:** The arguments are stored in the String array of `main(String[] args)`. The JVM passes this array to `main()`.
5. **Index:** The first argument is `args[0]`, the second is `args[1]`, and so on. The program name is not stored in the array.
6. **Count:** `args.length` gives the number of arguments. If nothing is passed, the length is 0 (not null).
7. **Separation:** Arguments are separated by spaces. A value with spaces is given in double quotes, e.g. `"Hello Java"`.
8. **Type:** All arguments are stored as **Strings**, even numbers. So `args[0] + args[1]` gives "1020" and not 30.
9. **Conversion:** Wrapper-class methods convert them: `Integer.parseInt(args[0])` for int and `Double.parseDouble(args[0])` for double.
10. **Missing argument:** Using `args[0]` when no argument is passed throws **ArrayIndexOutOfBoundsException**. So check `args.length` first.
11. **Invalid number:** `Integer.parseInt("abc")` throws **NumberFormatException**.
12. **Advantages:** Simple and fast input, useful for testing and for passing file names and settings.
13. **Conclusion:** Command-line arguments make a program flexible, as it runs with different inputs without recompiling.

**Program:**

```java
public class SumDemo {
    public static void main(String[] args) {
        if (args.length < 2) {
            System.out.println("Please enter two numbers");
            return;
        }
        int a = Integer.parseInt(args[0]);
        int b = Integer.parseInt(args[1]);
        int sum = a + b;
        System.out.println("First number = " + a);
        System.out.println("Second number = " + b);
        System.out.println("Sum = " + sum);
    }
}
```

**Output:**

```text
java SumDemo 10 20
First number = 10
Second number = 20
Sum = 30
```

**L18. Explain inheritance in Java and discuss its different types. Demonstrate single, multilevel and hierarchical inheritance with suitable programs.**

<img src="images/oopj/u1_inheritance_types.png" alt="Types of inheritance" width="380">

*Fig: Types of inheritance*

1. **Definition:** Inheritance is the process of acquiring the properties and behaviour of one class into another class.
2. **Need:** Common code is written once in the parent class and reused in all child classes. This is **code reusability**.
3. **Parent class:** The class that gives features is called the parent, base or super class.
4. **Child class:** The class that receives features is called the child, derived or sub class. The parent never gets features from the child.
5. **Syntax:** `class Child extends Parent { }` It represents an **IS-A** relationship (Dog is an Animal).
6. **Single inheritance:** One child class is derived from one parent class. `A → B`
7. **Multilevel inheritance:** A child is derived from a class that is itself derived from another class. `A → B → C`
8. **Hierarchical inheritance:** Two or more child classes are derived from one parent class. `A → B` and `A → C`
9. **Multiple inheritance:** One child has two or more parents. Java does **not** support it with classes because of ambiguity (diamond problem); it is achieved using interfaces.
10. **Hybrid inheritance:** It is a combination of two or more types. If it includes multiple inheritance, it is possible only through interfaces.
11. **Not inherited:** Private members are not directly accessible in the child, constructors are not inherited, and a final class cannot be extended.
12. **Advantages:** Code reusability, less code, easy extension, and it supports method overriding (run-time polymorphism).
13. **Limitation:** Parent and child are tightly coupled, so a change in the parent affects all child classes.

**Program:**

```java
class Animal {
    void eat() {
        System.out.println("Animal eats");
    }
}
class Dog extends Animal {           // single
    void bark() {
        System.out.println("Dog barks");
    }
}
class Puppy extends Dog {            // multilevel
    void weep() {
        System.out.println("Puppy weeps");
    }
}
class Cat extends Animal {           // hierarchical (Dog and Cat)
    void meow() {
        System.out.println("Cat meows");
    }
}
public class InheritanceDemo {
    public static void main(String[] args) {
        System.out.println("Single:");
        Dog d = new Dog();
        d.eat();
        d.bark();
        System.out.println("Multilevel:");
        Puppy p = new Puppy();
        p.eat();
        p.bark();
        p.weep();
        System.out.println("Hierarchical:");
        Cat c = new Cat();
        c.eat();
        c.meow();
    }
}
```

**Output:**

```text
Single:
Animal eats
Dog barks
Multilevel:
Animal eats
Dog barks
Puppy weeps
Hierarchical:
Animal eats
Cat meows
```

**L19. Explain the use of super and final in inheritance. Develop a program demonstrating constructor invocation, method invocation and variable access using super.**

<img src="images/oopj/u1_super.png" alt="this and super" width="380">

*Fig: this and super*



<img src="images/oopj/u1_constructor_chain.png" alt="Constructor chaining with this( )" width="380">

*Fig: Constructor chaining with this( )*

1. **Definition of super:** `super` is a reference variable that refers to the immediate **parent-class object**. It is used inside the child class.
2. **Need:** When parent and child have members of the same name, the child's member hides the parent's. `super` is used to reach the parent's member.
3. **super with variable:** `super.x` accesses the parent-class variable when the child has a variable of the same name.
4. **super with method:** `super.display()` calls the parent-class method that is overridden in the child class.
5. **super with constructor:** `super()` or `super(arguments)` calls the parent-class constructor.
6. **Rule:** `super()` must be the **first statement** in the child constructor.
7. **Implicit call:** If we do not write it, the compiler adds `super()` automatically. A parameterized parent constructor must be called explicitly.
8. **Order of constructors:** The parent constructor is always executed before the child constructor.
9. **Limitation of super:** It cannot be used in static methods and cannot access private members of the parent.
10. **final in inheritance:** `final` is used to stop a class or method from being changed by a child class.
11. **final method:** It is inherited but cannot be overridden. Example: `final void rules()`.
12. **final class:** It cannot be extended by any class. If `final class A { }`, then `class B extends A` is an error.
13. **Conclusion:** `super` gives access to the parent's members, while `final` protects the parent from overriding and inheritance.

**Program:**

```java
class Person {
    String name = "Person name";
    Person(String college) {
        System.out.println("Parent constructor: " + college);
    }
    void display() {
        System.out.println("Parent display method");
    }
    final void rules() {                     // cannot be overridden
        System.out.println("Final method of parent");
    }
}
final class Student extends Person {         // cannot be extended
    String name = "Student name";
    Student() {
        super("NGIT");                       // parent constructor
        System.out.println("Child constructor");
    }
    void display() {
        super.display();                     // parent method
        System.out.println("Child display method");
        System.out.println(super.name);      // parent variable
        System.out.println(name);            // child variable
    }
}
public class SuperDemo {
    public static void main(String[] args) {
        Student s = new Student();
        s.display();
        s.rules();
    }
}
```

**Output:**

```text
Parent constructor: NGIT
Child constructor
Parent display method
Child display method
Person name
Student name
Final method of parent
```

**L20. Explain polymorphism in Java. Discuss method overriding, dynamic binding, abstract classes and abstract methods with suitable programs.**

<img src="images/oopj/u1_dynamic_dispatch.png" alt="Dynamic method dispatch" width="380">

*Fig: Dynamic method dispatch*



<img src="images/oopj/u1_abstract.png" alt="Abstract class and its subclasses" width="380">

*Fig: Abstract class and its subclasses*

1. **Definition:** Polymorphism means "many forms" (poly = many, morph = form). It is the ability of one method to behave in different ways.
2. **Types:** **Compile-time** polymorphism is achieved by method overloading. **Run-time** polymorphism is achieved by method overriding.
3. **Method overriding:** Redefining a parent-class method in the child class with the same name, same parameters and same return type is called method overriding.
4. **Need:** The child class can give its own implementation of an inherited method. Example: `sound()` is different for Dog and Cat.
5. **Rules:** There must be inheritance and the visibility cannot be reduced. Static, final and private methods and constructors cannot be overridden.
6. **Binding:** Connecting a method call to the method body is called binding. Static binding happens at compile time and dynamic binding at run time.
7. **Dynamic binding:** It is also called late binding or **dynamic method dispatch**. The JVM decides which overridden method to call based on the object.
8. **Upcasting:** A parent reference can refer to a child object: `Animal a = new Dog();`. Then `a.sound()` calls the Dog version.
9. **Abstract class:** A class declared with `abstract` is an abstract class. It can have both abstract and non-abstract methods, variables and constructors.
10. **No object:** An abstract class cannot be instantiated, but its reference can be created to point to child objects.
11. **Abstract method:** It is a method without a body, e.g. `abstract void area();`. A class having an abstract method must be declared abstract.
12. **Rule for child:** The child class must override all abstract methods, otherwise it must also be declared abstract.
13. **Advantages:** One reference works for many child classes, so the code is flexible. New classes can be added without changing old code.
14. **Conclusion:** Overriding with dynamic binding gives run-time polymorphism, and abstract classes force child classes to override.

**Program 1: Method overriding and dynamic binding**

```java
class Animal {
    void sound() {
        System.out.println("Animal makes sound");
    }
}
class Dog extends Animal {
    void sound() {
        System.out.println("Dog barks");
    }
}
class Cat extends Animal {
    void sound() {
        System.out.println("Cat meows");
    }
}
public class OverrideDemo {
    public static void main(String[] args) {
        Animal a = new Animal();
        a.sound();
        a = new Dog();           // parent reference, child object
        a.sound();
        a = new Cat();
        a.sound();
    }
}
```

**Output:**

```text
Animal makes sound
Dog barks
Cat meows
```

**Program 2: Abstract class and abstract method**

```java
abstract class Shape {
    abstract void area();            // abstract method
    void show() {                    // non-abstract method
        System.out.println("This is a shape");
    }
}
class Rectangle extends Shape {
    void area() {
        System.out.println("Rectangle area = " + (10 * 5));
    }
}
class Square extends Shape {
    void area() {
        System.out.println("Square area = " + (4 * 4));
    }
}
public class AbstractDemo {
    public static void main(String[] args) {
        Shape s = new Rectangle();
        s.show();
        s.area();
        s = new Square();
        s.area();
    }
}
```

**Output:**

```text
This is a shape
Rectangle area = 50
Square area = 16
```

## Unit 2 — Interfaces, Packages, Exception Handling and Multithreading

### Unit 2 — Short Answers

**S1. What is an interface in Java? How is it different from a class?**

1. An **interface** is a blueprint of a class that contains abstract methods and constants; it tells *what* to do, not *how*.
2. **Members:** its methods are public abstract by default and its variables are public static final by default.
3. **Object:** a class can be instantiated and has constructors; an interface has no constructor and cannot be instantiated.
4. **Inheritance:** a class extends only one class, but it can implement many interfaces, so interfaces give multiple inheritance.

**S2. How do you define and implement an interface in Java?**

1. An **interface is defined** using the keyword `interface`, with method declarations that have no body.
2. A class **implements** it using the keyword `implements`.
3. The class must give a body to all the methods and declare them `public`; otherwise the class must be abstract.

```java
interface Shape {
    double area();
}
class Square implements Shape {
    public double area() { return 5 * 5; }
}
```

**S3. Explain how one interface can extend another interface.**

1. **Extending an interface** means one interface inherits the methods and constants of another interface using the keyword `extends`.
2. An interface can extend **more than one** interface, separated by commas.
3. The class that implements the child interface must define the methods of **both** parent and child.

```java
interface A { void methodA(); }
interface B extends A { void methodB(); }
class C implements B {
    public void methodA() { System.out.println("Method A"); }
    public void methodB() { System.out.println("Method B"); }
}
```

**S4. What are the advantages of using interfaces in Java?**

1. An **interface** gives **abstraction**: it shows what a class can do and hides how it is done.
2. It supports **multiple inheritance**, because one class can implement many interfaces.
3. It gives **loose coupling**, because code depends on the interface and not on a particular class.
4. It sets a **common standard** for unrelated classes, for example Comparable and Runnable.

**S5. What is a package? Mention its advantages.**

1. A **package** is a container (folder) of related classes, interfaces and sub-packages.
2. It **avoids name conflicts**, for example java.util.Date and java.sql.Date.
3. It gives **access protection**, because default members are visible only inside the package.
4. It gives **better organisation and reusability**, because classes are grouped and can be imported in many programs.

**S6. Differentiate between built-in packages and user-defined packages.**

| Point | Built-in package | User-defined package |
|---|---|---|
| Meaning | Already available in the Java API | Created by the programmer |
| Creation | No need to create | Created with the `package` keyword |
| Compilation | Already compiled in the JDK | Compiled with `javac -d . File.java` |
| Examples | java.lang, java.util, java.io | mypack, college.student |

**S7. Explain the purpose of the import statement in Java.**

1. The **import statement** makes the classes of another package available in our program by their short names.
2. It is written **after** the package statement and **before** the class definition.
3. `import java.util.Scanner;` imports one class, and `import java.util.*;` imports all classes of the package but not its sub-packages.
4. The package **java.lang** is imported automatically.

**S8. What is exception handling? Why is it required?**

1. **Exception handling** is the mechanism to handle run-time errors so that the normal flow of the program is maintained.
2. An **exception** is an abnormal event during execution, such as division by zero; if it is not handled, the program stops abruptly.
3. It is **required** to continue the remaining code, show a meaningful message and close resources such as files.
4. Java uses **five keywords**: try, catch, finally, throw and throws.

**S9. Differentiate between checked and unchecked exceptions.**

| Point | Checked exception | Unchecked exception |
|---|---|---|
| Checking | Checked by the compiler | Not checked by the compiler |
| Handling | Must use try-catch or throws | Handling is optional |
| Class | Subclass of Exception, except RuntimeException | Subclass of RuntimeException |
| Example | IOException, SQLException | ArithmeticException, NullPointerException |

**S10. Differentiate between throw and throws.**

| Point | throw | throws |
|---|---|---|
| Use | Explicitly throws an exception | Declares the exceptions of a method |
| Place | Inside the method body | In the method heading |
| Followed by | An exception object | Exception class names |
| Count | Only one at a time | Many, separated by commas |

**S11. What is the purpose of the finally block?**

1. The **finally block** holds code that is always executed after try-catch, whether an exception occurs or not.
2. It is used for **clean-up work**, such as closing files and database connections.
3. A try block must be followed by **at least one** catch block or a finally block.
4. It is **skipped** only when `System.exit()` is called or the JVM crashes.

**S12. What is a user-defined exception? Give an example.**

1. A **user-defined exception** is an exception class created by the programmer for the errors of an application.
2. It is made by **extending Exception** (checked) or RuntimeException (unchecked).
3. Its constructor passes the message to the parent by `super(msg)`, and the object is thrown with `throw`.

```java
class InvalidAgeException extends Exception {
    InvalidAgeException(String msg) { super(msg); }
}
// use: if (age < 18) throw new InvalidAgeException("Not eligible");
```

**S13. What is exception rethrowing?**

1. **Rethrowing** means catching an exception and throwing the same exception again from the catch block.
2. It is used to do some work first, such as **logging**, and let the calling method also handle the exception.
3. It is done by writing `throw e;` inside the catch block.

```java
// syntax
catch (ArithmeticException e) {
    System.out.println("Logged");
    throw e;          // goes to the calling method
}
```

**S14. Define a thread. Explain the Java thread model.**

1. A **thread** is a lightweight sub-process, the smallest unit of execution inside a process.
2. The **Java thread model** lets many threads of one program run at the same time, sharing the same memory.
3. A thread passes through the **states** New, Runnable, Running, Blocked/Waiting and Terminated.
4. The **thread scheduler** of the JVM selects which runnable thread gets the CPU.

**S15. What is the main thread in Java?**

1. The **main thread** is the thread that starts first when a Java program begins; it runs the main() method.
2. It is created **automatically** by the JVM with the name "main" and priority 5.
3. All **child threads** are created from it.
4. We get its **reference** inside main() by `Thread.currentThread()`.

**S16. List the different ways of creating a thread in Java.**

1. A **thread can be created** in two ways: by extending the Thread class or by implementing the Runnable interface.
2. **Extending Thread:** write a class that extends Thread, override run(), create its object and call start().
3. **Implementing Runnable:** write a class that implements Runnable, define run(), pass its object to a Thread object and call start().
4. Runnable is **preferred**, because the class can still extend another class.

**S17. What is the purpose of isAlive() and join() methods?**

1. **isAlive()** tests a thread: it returns true if the thread has started and has not yet finished, else false.
2. **join()** makes the calling thread wait until the thread on which it is called finishes.
3. **Purpose:** they help to make sure that the main thread ends after its child threads.
4. **Example:** `t.join();` makes main wait for t, and after it `t.isAlive()` returns false.

**S18. What are thread priorities? Explain the priority range in Java.**

1. A **thread priority** is a number that tells the scheduler how important a thread is.
2. The **range** is 1 to 10: MIN_PRIORITY = 1, NORM_PRIORITY = 5 (default) and MAX_PRIORITY = 10.
3. `setPriority(int)` sets and `getPriority()` returns the priority; a value outside 1-10 gives IllegalArgumentException.
4. It is only a **hint**; the actual order depends on the operating system.

**S19. What is synchronization? Why is it required in multithreading?**

1. **Synchronization** is the mechanism that allows only one thread at a time to access a shared resource.
2. It is **required** because two threads changing the same data together give wrong results; this is a race condition.
3. It is done with the `synchronized` keyword on a **method or block**.
4. The thread must get the **lock (monitor)** of the object; other threads wait until it is released.

**S20. Define inter-thread communication and deadlock.**

1. **Inter-thread communication** is the way in which synchronized threads cooperate by signalling each other.
2. It uses **wait(), notify() and notifyAll()** of the Object class inside synchronized code.
3. **Deadlock** is a situation where two or more threads are blocked forever, each waiting for a lock held by the other.
4. **Example:** T1 holds lock A and wants B, while T2 holds lock B and wants A.

### Unit 2 — Long Answers

**L1. Explain interfaces in Java. Discuss interface declaration, implementation and the advantages of interfaces with suitable programs.**

<img src="images/oopj/u2_interface_multiple.png" alt="Multiple inheritance using interfaces" width="380">

*Fig: Multiple inheritance using interfaces*

1. **Definition:** An interface is a blueprint of a class that contains abstract methods and constants. It specifies what a class must do, but not how to do it.
2. **Need:** Interfaces are needed for abstraction, multiple inheritance and loose coupling. A class can extend only one class but can implement many interfaces.
3. **Declaration:** It is declared with the keyword `interface`: `interface Name { constants; method declarations; }`.
4. **Methods:** All methods without a body are public and abstract by default. So we need not write these keywords.
5. **Variables:** All variables are public, static and final by default. They are constants and must be given a value.
6. **Implementation:** A class uses an interface with the keyword `implements` and gives the body of its methods.
7. **Public rule:** The implementing methods must be declared public. Otherwise there is a compile-time error.
8. **Partial implementation:** If a class does not define all the methods, it must be declared abstract.
9. **No object:** An interface has no constructor and cannot be instantiated. But an interface reference can point to an object of the implementing class.
10. **Java 8 additions:** An interface can also have default and static methods with a body.
11. **Advantage, abstraction:** It hides the implementation and gives a common standard to unrelated classes, e.g. Runnable.
12. **Advantage, flexibility:** It gives multiple inheritance, loose coupling and run-time polymorphism. New classes can be added without changing old code.
13. **Limitation:** Adding a new abstract method to an interface breaks all the classes that implement it.
14. **Conclusion:** Thus an interface is a contract which every implementing class must follow.

**Program 1 (declaring and implementing an interface):**

```java
interface Shape {
    double PI = 3.14;          // constant
    double area();             // abstract method
}
class Circle implements Shape {
    double r;
    Circle(double r) { this.r = r; }
    public double area() { return PI * r * r; }
}
class Rectangle implements Shape {
    double l, b;
    Rectangle(double l, double b) { this.l = l; this.b = b; }
    public double area() { return l * b; }
}
class InterfaceDemo {
    public static void main(String[] args) {
        Shape s;               // interface reference
        s = new Circle(2);
        System.out.println("Circle area = " + s.area());
        s = new Rectangle(4, 5);
        System.out.println("Rectangle area = " + s.area());
    }
}
```

**Output:**

```text
Circle area = 12.56
Rectangle area = 20.0
```

**Program 2 (one class implementing two interfaces):**

```java
interface Printable { void print(); }
interface Showable { void show(); }
class Document implements Printable, Showable {
    public void print() { System.out.println("Printing document"); }
    public void show() { System.out.println("Showing document"); }
}
class DocumentDemo {
    public static void main(String[] args) {
        Document d = new Document();
        d.print();
        d.show();
    }
}
```

**Output:**

```text
Printing document
Showing document
```

**L2. Explain how interfaces can extend other interfaces. Develop a Java program demonstrating multiple interface inheritance.**

<img src="images/oopj/u2_interface_extends.png" alt="One interface extending another" width="380">

*Fig: One interface extending another*

1. **Definition:** Extending an interface means one interface inherits the methods and constants of another interface. The keyword used is `extends`.
2. **Need:** It adds new methods without changing the old interface. So the classes already using the old interface do not break.
3. **Syntax:** `interface Child extends Parent { new methods }`.
4. **Multiple parents:** An interface can extend many interfaces, separated by commas: `interface Z extends X, Y`. A class cannot extend many classes.
5. **Multiple inheritance:** Getting features from more than one parent is multiple inheritance. Java does not support it with classes, but supports it with interfaces.
6. **Two ways:** It is done by a class implementing many interfaces, or by an interface extending many interfaces.
7. **Implementation rule:** The class that implements the child interface must define all the methods of the parent and child interfaces. Otherwise it must be abstract.
8. **Keywords:** Class to class uses `extends`, class to interface uses `implements`, and interface to interface uses `extends`.
9. **No implements:** An interface can never implement another interface, and it can never extend a class.
10. **Diamond problem:** If both parents declare the same abstract method, the class defines it only once. So there is no ambiguity.
11. **Default methods:** If both parents have the same default method, the class must override it. Otherwise there is a compile-time error.
12. **Reference:** A parent interface reference can hold the object of the class, but it can call only the methods of that parent.
13. **Advantage:** Big interfaces are built from small ones, so the code is reusable. Example: `List extends Collection` in java.util.
14. **Conclusion:** Thus extending interfaces gives multiple inheritance in Java safely.

**Program:**

```java
interface Student {
    void showMarks();
}
interface Sports {
    void showScore();
}
interface Result extends Student, Sports {   // extends two interfaces
    void showTotal();
}
class Report implements Result {
    int marks = 85, score = 10;
    public void showMarks() { System.out.println("Marks = " + marks); }
    public void showScore() { System.out.println("Sports score = " + score); }
    public void showTotal() { System.out.println("Total = " + (marks + score)); }
}
class ExtendDemo {
    public static void main(String[] args) {
        Report r = new Report();
        r.showMarks();
        r.showScore();
        r.showTotal();
    }
}
```

**Output:**

```text
Marks = 85
Sports score = 10
Total = 95
```

**L3. Explain packages in Java. Discuss how to define, create, access and import user-defined packages with suitable examples.**

<img src="images/oopj/u2_package_tree.png" alt="Package folder structure" width="380">

*Fig: Package folder structure*

1. **Definition:** A package is a container of related classes, interfaces and sub-packages. It works like a folder in the file system.
2. **Need:** Packages avoid name conflicts, e.g. java.util.Date and java.sql.Date. They also keep big programs organised.
3. **Built-in packages:** These are already available in Java, e.g. java.lang, java.util, java.io, java.awt and java.sql.
4. **User-defined packages:** These are created by the programmer with the keyword `package`.
5. **Defining:** Write `package packname;` as the first statement of the file. Only one package statement is allowed in a file.
6. **Creating:** Declare the class and its methods public, so that other packages can use them. Save the file with the class name.
7. **Compiling:** Use `javac -d . Calculator.java`. Here `-d` creates the package folder and the dot means the current directory.
8. **Access by importing one class:** `import mypack.Calculator;` imports only that class.
9. **Access by importing all classes:** `import mypack.*;` imports all the classes of the package, but not its sub-packages.
10. **Access by fully qualified name:** Write `mypack.Calculator c = new mypack.Calculator();` without any import.
11. **Sub-package:** A package inside a package, e.g. `package college.cse;` creates the folder college/cse. ⚠ It is imported by `import college.cse.*;` (not `import college.cse;`).
12. **CLASSPATH:** It is an environment variable that tells the compiler and JVM where to find packages, e.g. `set CLASSPATH=.;C:\myclasses`.
13. **Advantages:** Packages give reusability, access protection and easy searching of classes.
14. **Conclusion:** Thus a package groups related classes so that they can be safely reused in many programs.

**Program:**

File 1: `Calculator.java` (in the current folder)

```java
// File: Calculator.java
package mypack;

public class Calculator {
    public int add(int a, int b) { return a + b; }
    public int mul(int a, int b) { return a * b; }
}
```

File 2: `UsePack.java` (in the current folder)

```java
// File: UsePack.java
import mypack.Calculator;

class UsePack {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        System.out.println("Sum = " + c.add(10, 20));
        System.out.println("Product = " + c.mul(4, 5));
    }
}
```

**Commands:**

```text
javac -d . Calculator.java     (creates mypack/Calculator.class)
javac UsePack.java
java UsePack
```

**Output:**

```text
Sum = 30
Product = 20
```

**L4. Develop a Java application using two user-defined packages. Explain how classes and methods from one package can be accessed in another package.**

<img src="images/oopj/u2_package_tree.png" alt="Package folder structure" width="380">

*Fig: Package folder structure*

1. **Definition:** A package is a folder of related classes and interfaces. A program can use the classes of many packages together.
2. **Aim of the program:** Package `student` stores the details of a student and package `exam` calculates the result. The class `Main` uses both.
3. **Package statement:** Each file begins with its own package statement, e.g. `package student;`.
4. **Public class:** A class must be public to be used in another package. A default class is visible only in its own package.
5. **Public methods:** The methods and constructors must also be public to be called from another package.
6. **Import:** The class of another package is brought in by `import student.Student;` or `import student.*;`.
7. **Full name:** Without import, we can write the full name `student.Student s`. It is used when two packages have the same class name.
8. **Inheritance across packages:** In this program, class Result of package exam extends class Student of package student.
9. **Private and default members:** A private member is visible only in its class. A default member is visible only in its package.
10. **Protected member:** The member `marks` is protected, so the subclass Result can use it even though it is in another package.
11. **Compilation order:** Compile Student first, then Result, and then Main, using `javac -d .` for the packaged classes.
12. **Execution:** `java Main` runs the program. The JVM finds the classes in the folders student and exam.
13. **Advantage:** The work is divided into modules which can be reused and changed separately.
14. **Conclusion:** Thus public classes are used across packages by import, and protected members by inheritance.

**Program:**

File 1: `Student.java`

```java
// File: Student.java
package student;

public class Student {
    private String name;
    protected int marks;

    public Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }
    public void display() {
        System.out.println("Name : " + name);
        System.out.println("Marks : " + marks);
    }
}
```

File 2: `Result.java`

```java
// File: Result.java
package exam;

import student.Student;

public class Result extends Student {
    public Result(String name, int marks) {
        super(name, marks);
    }
    public String getResult() {
        if (marks >= 40)          // protected member of other package
            return "Pass";
        return "Fail";
    }
}
```

File 3: `Main.java`

```java
// File: Main.java
import exam.Result;

class Main {
    public static void main(String[] args) {
        Result r = new Result("Ravi", 78);
        r.display();
        System.out.println("Result : " + r.getResult());
    }
}
```

**Commands:**

```text
javac -d . Student.java        (creates student/Student.class)
javac -d . Result.java         (creates exam/Result.class)
javac Main.java
java Main
```

**Output:**

```text
Name : Ravi
Marks : 78
Result : Pass
```

**L5. Explain exception handling in Java. Discuss the exception hierarchy and classification of exceptions with suitable examples.**

<img src="images/oopj/u2_exception_hierarchy.png" alt="Exception hierarchy" width="380">

*Fig: Exception hierarchy*

1. **Definition:** An exception is an abnormal event that occurs during execution and disturbs the normal flow of the program. Exception handling is the mechanism to handle it.
2. **Need:** Without handling, the program stops abruptly and the remaining statements are not executed.
3. **Keywords:** Java uses five keywords: try, catch, finally, throw and throws.
4. **Throwable:** All exceptions are classes. Throwable of java.lang is the root class, and it has two subclasses, Error and Exception.
5. **Error:** It is a serious problem of the JVM or system, e.g. OutOfMemoryError and StackOverflowError. It is normally not handled.
6. **Exception:** It is a problem that the program can handle, e.g. ArithmeticException and IOException.
7. **Classification:** Exceptions are classified into checked and unchecked exceptions. They may be built-in or user-defined.
8. **Checked exceptions:** These are checked by the compiler. They must be handled by try-catch or declared with throws, e.g. IOException, SQLException, ClassNotFoundException.
9. **Unchecked exceptions:** These are not checked by the compiler and occur at run time. They are subclasses of RuntimeException, e.g. NullPointerException.
10. **Working:** When an error occurs in try, an exception object is created and a matching catch block is searched. If none is found, the default handler prints the error and stops the program.
11. **Benefit, normal flow:** The program continues with the statements after try-catch.
12. **Other benefits:** It separates error code from normal code, passes errors to the caller and groups similar errors.
13. **Application:** It is used in file handling, database access, networking and input checking.
14. **Conclusion:** Thus exception handling makes Java programs robust.

**Program:**

```java
import java.io.*;

class ExceptionDemo {
    public static void main(String[] args) {
        try {                                  // unchecked exception
            int a = 10, b = 0;
            System.out.println(a / b);
        } catch (ArithmeticException e) {
            System.out.println("Unchecked : " + e.getMessage());
        }
        try {                                  // checked exception
            FileReader fr = new FileReader("abc.txt");
        } catch (FileNotFoundException e) {
            System.out.println("Checked : File not found");
        }
        System.out.println("Program continues normally");
    }
}
```

**Output:**

```text
Unchecked : / by zero
Checked : File not found
Program continues normally
```

**L6. Differentiate between checked and unchecked exceptions. Explain built-in exceptions with suitable Java programs.**

<img src="images/oopj/u2_exception_hierarchy.png" alt="Exception hierarchy" width="380">

*Fig: Exception hierarchy*

1. **Definition:** An exception is an abnormal event during execution that disturbs the normal flow. It is either checked or unchecked.
2. **Checked exception:** It is checked by the compiler at compile time. The program does not compile unless it is handled or declared.
3. **Handling checked:** It must be handled with try-catch or declared with `throws`. It is due to outside conditions like files, network or database.
4. **Unchecked exception:** It is not checked by the compiler. It occurs at run time because of programming mistakes.
5. **Handling unchecked:** Handling is optional. It can be avoided by correct code, e.g. checking that the divisor is not zero.
6. **Class:** Checked exceptions are subclasses of Exception except RuntimeException. Unchecked ones are subclasses of RuntimeException (and Error).
7. **Built-in exceptions:** These are ready-made exception classes given by Java, mostly in java.lang. They are thrown automatically when an error occurs.
8. **ArithmeticException:** Occurs when an integer is divided by zero, e.g. `10 / 0`.
9. **NullPointerException:** Occurs when a method is called on a null reference, e.g. `String s = null; s.length();`.
10. **ArrayIndexOutOfBoundsException:** Occurs when the array index is negative or not less than the array length.
11. **NumberFormatException:** Occurs when a wrong string is converted to a number, e.g. `Integer.parseInt("12a")`.
12. **Built-in checked exceptions:** IOException (input/output failure), FileNotFoundException (file missing), ClassNotFoundException (class missing), InterruptedException (sleeping thread disturbed) and SQLException (database error).
13. **Advantage:** Their ready-made names and messages tell the exact error, so debugging is easy.
14. **Conclusion:** Thus checked exceptions force the programmer to handle them, while unchecked exceptions show errors in logic.

| Point | Checked exception | Unchecked exception |
|---|---|---|
| Checked at | Compile time | Not checked; seen at run time |
| Handling | Compulsory | Optional |
| Parent class | Exception | RuntimeException |
| Cause | Outside conditions | Programming mistakes |
| throws needed | Yes, if not caught | No |
| If not handled | Compile-time error | Program stops at run time |
| Examples | IOException, SQLException | ArithmeticException, NullPointerException |

**Program 1 (unchecked built-in exceptions):**

```java
class UncheckedDemo {
    public static void main(String[] args) {
        try {
            int a = 10 / 0;
        } catch (ArithmeticException e) {
            System.out.println("Arithmetic : " + e.getMessage());
        }
        try {
            int n = Integer.parseInt("12a");
        } catch (NumberFormatException e) {
            System.out.println("Number format : " + e.getMessage());
        }
        try {
            String s = null;
            System.out.println(s.length());
        } catch (NullPointerException e) {
            System.out.println("Null pointer exception");
        }
        try {
            int[] arr = new int[3];
            arr[5] = 10;
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Array : " + e.getMessage());
        }
    }
}
```

**Output:**

```text
Arithmetic : / by zero
Number format : For input string: "12a"
Null pointer exception
Array : Index 5 out of bounds for length 3
```

**Program 2 (checked built-in exceptions):**

```java
import java.io.*;

class CheckedDemo {
    public static void main(String[] args) {
        try {
            FileReader fr = new FileReader("abc.txt");
        } catch (FileNotFoundException e) {
            System.out.println("File not found");
        }
        try {
            Class.forName("Sample");
        } catch (ClassNotFoundException e) {
            System.out.println("Class not found : " + e.getMessage());
        }
    }
}
```

**Output:**

```text
File not found
Class not found : Sample
```

**L7. Explain the working of try, catch and finally blocks. Develop a program to demonstrate multiple catch blocks and nested try blocks.**

<img src="images/oopj/u2_try_flow.png" alt="Flow of try, catch and finally" width="380">

*Fig: Flow of try, catch and finally*

1. **Definition:** try, catch and finally are the blocks used to handle exceptions. try holds risky code, catch handles the error and finally does the clean-up.
2. **Need:** They keep the normal flow of the program even when a run-time error occurs.
3. **Syntax:** `try { } catch (ExceptionType e) { } finally { }`.
4. **try block:** It encloses statements that may throw an exception. It must be followed by at least one catch or a finally block.
5. **catch block:** It receives the exception object and handles it. It runs only if its type matches the exception.
6. **finally block:** It is always executed, whether an exception occurs or not. It is skipped only by `System.exit()` or a JVM crash.
7. **No exception:** All statements of try run, catch is skipped, and then finally runs.
8. **Exception occurs:** The remaining try statements are skipped, the matching catch runs, and then finally runs. Control does not return to try.
9. **Exception not matched:** finally runs first, and then the exception goes to the calling method.
10. **Multiple catch:** One try can have many catch blocks for different exceptions. Only the first matching catch is executed.
11. **Order of catch:** Subclass exceptions must come before the superclass. Writing `catch(Exception e)` first gives a compile-time error.
12. **Nested try:** A try block inside another try block is nested try. If the inner catch does not match, the exception goes to the outer catch.
13. **Message methods:** `getMessage()` gives the message, `toString()` gives name and message, and `printStackTrace()` gives the line numbers also.
14. **Conclusion:** Thus the three blocks together handle the error and release resources safely.

**Program:**

```java
class TryCatchDemo {
    static void test(int n) {
        try {                                   // outer try
            int[] arr = new int[3];
            try {                               // inner (nested) try
                System.out.println("Result = " + 10 / n);
            } catch (ArithmeticException e) {
                System.out.println("Inner catch : " + e.getMessage());
            }
            arr[n] = 50;
            System.out.println("Value stored");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Outer catch : Wrong array index");
        } catch (Exception e) {
            System.out.println("Some other exception");
        } finally {
            System.out.println("Finally executed");
        }
    }
    public static void main(String[] args) {
        test(0);
        test(5);
        test(2);
    }
}
```

**Output:**

```text
Inner catch : / by zero
Value stored
Finally executed
Result = 2
Outer catch : Wrong array index
Finally executed
Result = 5
Value stored
Finally executed
```

**L8. Explain the use of throw and throws keywords. Develop a Java program demonstrating both keywords.**

<img src="images/oopj/u2_throw_throws.png" alt="throw and throws" width="380">

*Fig: throw and throws*

1. **Definition of throw:** `throw` is a keyword used to explicitly throw an exception object from a method or block.
2. **Definition of throws:** `throws` is a keyword used in the method heading to declare the exceptions that the method may throw.
3. **Need of throw:** The JVM finds only system errors. We use throw for our own rules, e.g. age below 18 is not allowed.
4. **Need of throws:** It warns the caller and the compiler that the method may give a checked exception.
5. **Syntax of throw:** `throw new ExceptionClass("message");`.
6. **Syntax of throws:** `returnType method() throws Exception1, Exception2 { }`.
7. **Working of throw:** The statements after throw are not executed. The JVM searches for a matching catch block.
8. **Working of throws:** It does not throw anything by itself. It only passes the duty of handling to the calling method.
9. **What can be thrown:** Only objects of Throwable or its subclasses can be thrown. Only one object is thrown at a time.
10. **Checked exceptions:** If a method throws a checked exception and does not catch it, throws is compulsory.
11. **Unchecked exceptions:** For unchecked exceptions, throws is optional.
12. **Used together:** throw creates the error inside the method, throws declares it, and try-catch in the caller handles it.
13. **Advantage:** The method only reports the error, and the caller decides how to handle it. So the code is clean.
14. **Conclusion:** Thus throw raises an exception and throws declares it.

| Point | throw | throws |
|---|---|---|
| Purpose | Throws an exception | Declares exceptions |
| Place | Inside the method body | In the method heading |
| Followed by | Object of exception | Class names |
| Number | One at a time | Many, with commas |
| Used for | Checked and unchecked | Mainly checked |
| Example | `throw new IOException();` | `void m() throws IOException` |

**Program:**

```java
class ThrowDemo {
    static void checkAge(int age) throws Exception {     // throws
        if (age < 18)
            throw new Exception("Not eligible to vote"); // throw
        System.out.println("Age " + age + " : Eligible to vote");
    }
    public static void main(String[] args) {
        try {
            checkAge(20);
            checkAge(15);
        } catch (Exception e) {
            System.out.println("Caught : " + e.getMessage());
        }
        System.out.println("End of program");
    }
}
```

**Output:**

```text
Age 20 : Eligible to vote
Caught : Not eligible to vote
End of program
```

**L9. Explain user-defined exceptions in Java. Develop a program to validate student age or examination marks using a custom exception.**

1. **Definition:** A user-defined (custom) exception is an exception class created by the programmer for the errors of his own application.
2. **Need:** Built-in exceptions cannot describe errors like invalid age, invalid marks or low balance. The JVM does not treat these as errors.
3. **Checked type:** If the class extends `Exception`, it becomes a checked exception. It must be handled or declared.
4. **Unchecked type:** If the class extends `RuntimeException`, it becomes unchecked and its handling is optional.
5. **Step 1, create the class:** `class InvalidAgeException extends Exception { }`. The name usually ends with the word Exception.
6. **Step 2, write the constructor:** It takes a message and passes it to the parent using `super(msg)`.
7. **Step 3, throw it:** Check the condition and write `throw new InvalidAgeException("message");`.
8. **Step 4, declare it:** Write `throws InvalidAgeException` in the method heading, because it is checked.
9. **Step 5, handle it:** Call the method inside try and catch the custom exception.
10. **Inherited methods:** The class gets getMessage(), toString() and printStackTrace() from Throwable.
11. **Extra data:** We can add our own variables and methods, e.g. an error code.
12. **Advantages:** It gives meaningful names and messages. All the checking rules are kept separate from the main logic.
13. **Applications:** It is used in banking (InsufficientBalanceException), voting (InvalidAgeException) and examinations (InvalidMarksException).
14. **Conclusion:** Thus user-defined exceptions let us handle application errors just like built-in exceptions.

**Program (validating student age and marks):**

```java
class InvalidAgeException extends Exception {
    InvalidAgeException(String msg) { super(msg); }
}
class InvalidMarksException extends Exception {
    InvalidMarksException(String msg) { super(msg); }
}
class StudentDemo {
    static void validate(int age, int marks)
            throws InvalidAgeException, InvalidMarksException {
        if (age < 17)
            throw new InvalidAgeException("Age " + age + " is below 17");
        if (marks < 0 || marks > 100)
            throw new InvalidMarksException("Marks " + marks + " not in 0-100");
        System.out.println("Valid student : " + age + ", " + marks);
    }
    static void check(int age, int marks) {
        try {
            validate(age, marks);
        } catch (InvalidAgeException e) {
            System.out.println("Age error : " + e.getMessage());
        } catch (InvalidMarksException e) {
            System.out.println("Marks error : " + e.getMessage());
        }
    }
    public static void main(String[] args) {
        check(19, 85);
        check(15, 70);
        check(20, 120);
    }
}
```

**Output:**

```text
Valid student : 19, 85
Age error : Age 15 is below 17
Marks error : Marks 120 not in 0-100
```

**L10. Explain exception rethrowing in Java. Develop a program to demonstrate how an exception caught in one method can be thrown again.**

<img src="images/oopj/u2_rethrow.png" alt="Rethrowing an exception" width="380">

*Fig: Rethrowing an exception*

1. **Definition:** Rethrowing means catching an exception in a catch block and throwing the same exception again, so that the calling method can also handle it.
2. **Need:** Sometimes a method can handle the error only partly. The remaining handling is left to the higher method.
3. **Syntax:** `catch (ExceptionType e) { /* some work */ throw e; }`.
4. **Step 1:** An exception occurs in the try block of the called method.
5. **Step 2:** The catch block of that method catches it and does some work, e.g. logging or clean-up.
6. **Step 3:** `throw e;` sends the same exception object out of the method. No statement can be written after it in that block.
7. **Step 4:** The catch block of the calling method (e.g. main) catches it again and finishes the handling.
8. **Not the same try:** The rethrown exception is never caught by another catch of the same try. It goes to the outer try or the calling method.
9. **Checked exception:** If a checked exception is rethrown, the method must declare it with `throws`.
10. **Unchecked exception:** For an unchecked exception like ArithmeticException, throws is not needed.
11. **finally block:** If the method has a finally block, it is executed before the exception goes to the caller.
12. **Exception chaining:** We can throw a new exception with the old one as its cause: `throw new RuntimeException("Failed", e);`.
13. **Advantage:** An error is recorded where it occurs and handled where it is best understood. If nobody catches it finally, the program stops.
14. **Conclusion:** Thus rethrowing lets more than one method take part in handling the same exception.

**Program:**

```java
class RethrowDemo {
    static void divide(int a, int b) {
        try {
            System.out.println("Result = " + a / b);
        } catch (ArithmeticException e) {
            System.out.println("Caught in divide() : error logged");
            throw e;                       // rethrowing
        } finally {
            System.out.println("finally of divide()");
        }
    }
    public static void main(String[] args) {
        try {
            divide(10, 2);
            divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Caught again in main() : " + e.getMessage());
        }
        System.out.println("Program ends normally");
    }
}
```

**Output:**

```text
Result = 5
finally of divide()
Caught in divide() : error logged
finally of divide()
Caught again in main() : / by zero
Program ends normally
```

**L11. Explain the Java thread model and thread life cycle. Discuss the different states of a thread with a suitable program.**

<img src="images/oopj/u2_thread_life_cycle.png" alt="Life cycle of a thread" width="380">

*Fig: Life cycle of a thread*

1. **Definition:** A thread is a lightweight sub-process, the smallest unit of execution. The thread model describes how Java runs many threads of a program at the same time.
2. **Need:** In a single-threaded program, if one task waits, the whole program waits. With threads, the other tasks continue.
3. **Shared memory:** Threads of one process share the same heap memory, but each thread has its own stack. So switching between threads is fast.
4. **Scheduler:** The thread scheduler of the JVM decides which thread gets the CPU, using priority and time slices.
5. **Life cycle:** From creation to end a thread passes through different states. This is called the thread life cycle.
6. **New:** The thread object is created by `new Thread()`, but start() is not yet called.
7. **Runnable:** After start() is called, the thread is ready and waits for the CPU.
8. **Running:** The scheduler gives the CPU to the thread and its run() method executes. ⚠ In the enum Thread.State, running is also counted as RUNNABLE.
9. **Blocked:** The thread waits to get the lock of a synchronized method or block held by another thread.
10. **Waiting:** The thread waits without time limit by wait() or join(), until it is notified or the other thread ends.
11. **Timed waiting:** The thread waits for a fixed time, e.g. `sleep(1000)` or `join(1000)`. Then it becomes runnable again.
12. **Terminated (dead):** run() has finished. A dead thread cannot be restarted; calling start() again gives IllegalThreadStateException.
13. **Advantages:** Multithreading gives better CPU use, fast response and resource sharing. `getState()` tells the present state of a thread.
14. **Conclusion:** Thus a thread moves through New, Runnable, Running, Blocked/Waiting and finally Terminated.

**Program:**

```java
class MyThread extends Thread {
    public void run() {
        System.out.println("In run() : " + getState());
        try {
            Thread.sleep(1000);
        } catch (InterruptedException e) { }
    }
}
class LifeCycleDemo {
    public static void main(String[] args) throws InterruptedException {
        MyThread t = new MyThread();
        System.out.println("After new : " + t.getState());
        t.start();
        Thread.sleep(300);              // now t is sleeping
        System.out.println("During sleep : " + t.getState());
        t.join();                       // wait for t to finish
        System.out.println("After run() : " + t.getState());
    }
}
```

**Output:**

```text
After new : NEW
In run() : RUNNABLE
During sleep : TIMED_WAITING
After run() : TERMINATED
```

**L12. Explain the main thread in Java. Develop a program to display the main thread name, priority and other relevant details.**

1. **Definition:** The main thread is the thread that begins running first when a Java program starts. It executes the main() method.
2. **Creation:** It is created automatically by the JVM. The programmer does not create it.
3. **Need:** All other threads (child threads) are created and started from the main thread.
4. **Last to finish:** It is usually made the last thread to finish, because it performs the shut-down actions. join() is used to make sure of this.
5. **Getting reference:** `Thread t = Thread.currentThread();` gives the reference of the running thread.
6. **Name:** Its default name is "main". It is read by getName() and changed by setName().
7. **Priority:** Its default priority is 5 (NORM_PRIORITY). It is read by getPriority() and changed by setPriority().
8. **Thread group:** It belongs to the thread group "main", got by `getThreadGroup().getName()`.
9. **Printing the thread:** Printing the thread object shows its ID, name, priority and group, e.g. `Thread[#1,main,5,main]`. In older versions the ID is not shown.
10. **State:** While main() runs, getState() gives RUNNABLE and isAlive() gives true. It is not a daemon thread.
11. **Pausing:** `Thread.sleep(ms)` pauses the main thread. It throws the checked exception InterruptedException.
12. **Uncaught exception:** If an exception is not caught in main, the message `Exception in thread "main"` is printed and the main thread ends.
13. **Child threads continue:** Even if the main thread ends, the program runs until all child (non-daemon) threads finish.
14. **Conclusion:** Thus the main thread is the starting point and parent of all the threads of a program.

**Program:**

```java
class MainThreadDemo {
    public static void main(String[] args) throws InterruptedException {
        Thread t = Thread.currentThread();
        System.out.println("Thread : " + t);
        System.out.println("Name : " + t.getName());
        System.out.println("Priority : " + t.getPriority());
        System.out.println("Group : " + t.getThreadGroup().getName());
        System.out.println("State : " + t.getState());
        System.out.println("Alive : " + t.isAlive());
        System.out.println("Daemon : " + t.isDaemon());
        t.setName("MyMainThread");
        t.setPriority(8);
        System.out.println("New name : " + t.getName());
        System.out.println("New priority : " + t.getPriority());
        for (int i = 1; i <= 3; i++) {
            System.out.println(i);
            Thread.sleep(500);
        }
    }
}
```

**Output:**

```text
Thread : Thread[#1,main,5,main]
Name : main
Priority : 5
Group : main
State : RUNNABLE
Alive : true
Daemon : false
New name : MyMainThread
New priority : 8
1
2
3
```

**L13. Explain the two ways of creating threads in Java. Develop programs using the Thread class and Runnable interface.**

<img src="images/oopj/u2_thread_creation.png" alt="Two ways to create a thread" width="380">

*Fig: Two ways to create a thread*

1. **Definition:** A thread is a lightweight sub-process that runs a part of the program. Creating a thread means giving a task to a separate path of execution.
2. **Two ways:** A thread is created by extending the Thread class or by implementing the Runnable interface. Both are in java.lang.
3. **run() method:** It contains the task of the thread. We must write it in both ways.
4. **start() method:** It creates a new thread, and the JVM calls run() in it. Calling run() directly works like a normal method and creates no thread.
5. **Way 1, Thread class:** Write a class that `extends Thread` and override run().
6. **Starting way 1:** Create the object and call start(): `MyThread t = new MyThread(); t.start();`.
7. **Way 2, Runnable interface:** Write a class that `implements Runnable` and define run(). Runnable has only this one method.
8. **Starting way 2:** Pass the Runnable object to a Thread object: `Thread t = new Thread(new MyTask()); t.start();`.
9. **Limitation of way 1:** The class cannot extend any other class, because Java allows only single inheritance of classes.
10. **Advantage of way 2:** The class can still extend another class, and one Runnable object can be shared by many threads.
11. **Rule:** start() must be called only once for a thread. A second call gives IllegalThreadStateException.
12. **Order of output:** The order is decided by the thread scheduler, so the output may change on every run.
13. **Conclusion:** Thus both ways create threads, but Runnable is preferred because it is more flexible.

| Point | Thread class | Runnable interface |
|---|---|---|
| Keyword | extends Thread | implements Runnable |
| Other class | Cannot extend another | Can extend another |
| Object sharing | Separate object for each thread | One object for many threads |
| Starting | `t.start()` directly | Needs a Thread object |
| Thread methods | Called directly, getName() | Through Thread.currentThread() |
| Flexibility | Less | More, preferred |

**Program 1 (extending Thread class):**

```java
class MyThread extends Thread {
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println("Child thread : " + i);
            try { Thread.sleep(500); } catch (InterruptedException e) { }
        }
    }
}
class ThreadDemo1 {
    public static void main(String[] args) {
        MyThread t = new MyThread();
        t.start();
        for (int i = 1; i <= 3; i++) {
            System.out.println("Main thread : " + i);
            try { Thread.sleep(500); } catch (InterruptedException e) { }
        }
    }
}
```

**Output:**

```text
Main thread : 1
Child thread : 1
Main thread : 2
Child thread : 2
Main thread : 3
Child thread : 3
(order may vary)
```

**Program 2 (implementing Runnable interface):**

```java
class MyTask implements Runnable {
    public void run() {
        for (int i = 1; i <= 3; i++)
            System.out.println(Thread.currentThread().getName() + " : " + i);
    }
}
class ThreadDemo2 {
    public static void main(String[] args) {
        MyTask task = new MyTask();
        Thread t = new Thread(task, "Worker");
        t.start();
    }
}
```

**Output:**

```text
Worker : 1
Worker : 2
Worker : 3
```

**L14. Develop a Java program to create multiple threads that perform different tasks simultaneously. Explain the execution of the threads.**

<img src="images/oopj/u2_thread_creation.png" alt="Two ways to create a thread" width="380">

*Fig: Two ways to create a thread*

1. **Definition:** Multithreading is the ability of a program to run two or more threads at the same time. Each thread can do a different task.
2. **Need:** One task need not wait for another. Example: a word processor checks spelling while we type.
3. **Different tasks:** To do different tasks, write a separate thread class with its own run() method for each task.
4. **Aim of the program:** Thread 1 prints even numbers, Thread 2 prints the squares of numbers and Thread 3 prints letters.
5. **Creation:** In main(), one object of each thread class is created. At this point the threads are in the New state.
6. **Starting:** start() is called on each thread. Now there are four threads: main and three child threads.
7. **Scheduling:** The thread scheduler gives the CPU to each thread for a short time, in turn. So all threads appear to run together.
8. **sleep():** After each print a thread sleeps for 500 ms. During this time the CPU goes to the other threads.
9. **Mixed output:** The lines of the three threads come mixed. The order may change on every run.
10. **join():** The main thread calls join() on each child, so it waits until all of them finish.
11. **End:** When run() finishes, the thread becomes Terminated. At last main prints its message.
12. **Advantages:** It gives better CPU use, quick response and less memory, because threads share the same memory.
13. **Limitation:** Threads sharing the same data may give wrong results, so synchronization is needed.
14. **Conclusion:** Thus multiple threads do different tasks concurrently in one program.

**Program:**

```java
class EvenThread extends Thread {
    public void run() {
        for (int i = 2; i <= 6; i += 2) {
            System.out.println("Even : " + i);
            try { Thread.sleep(500); } catch (InterruptedException e) { }
        }
    }
}
class SquareThread extends Thread {
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println("Square : " + i * i);
            try { Thread.sleep(500); } catch (InterruptedException e) { }
        }
    }
}
class LetterThread extends Thread {
    public void run() {
        for (char ch = 'A'; ch <= 'C'; ch++) {
            System.out.println("Letter : " + ch);
            try { Thread.sleep(500); } catch (InterruptedException e) { }
        }
    }
}
class MultiTaskDemo {
    public static void main(String[] args) throws InterruptedException {
        EvenThread t1 = new EvenThread();
        SquareThread t2 = new SquareThread();
        LetterThread t3 = new LetterThread();
        t1.start();
        t2.start();
        t3.start();
        t1.join();
        t2.join();
        t3.join();
        System.out.println("All threads completed");
    }
}
```

**Output:**

```text
Letter : A
Square : 1
Even : 2
Even : 4
Square : 4
Letter : B
Even : 6
Letter : C
Square : 9
All threads completed
(order may vary)
```

**L15. Explain the isAlive() and join() methods. Develop a Java program demonstrating how one thread can wait for another thread to complete.**

<img src="images/oopj/u2_join.png" alt="start(), join() and isAlive()" width="380">

*Fig: start(), join() and isAlive()*

1. **Definition:** isAlive() and join() are methods of the Thread class, used to know whether a thread has finished and to wait for it.
2. **Need:** The main thread may finish before its child threads. Using sleep() to wait is not reliable, because we cannot know the exact time.
3. **isAlive():** It returns true if the thread has started and has not yet finished. Otherwise it returns false.
4. **Syntax of isAlive():** `final boolean isAlive()`.
5. **Before and after:** It gives false before start() and also after run() is completed.
6. **join():** It makes the calling thread wait until the thread on which it is called finishes.
7. **Syntax of join():** `final void join() throws InterruptedException`.
8. **join with time:** `join(long ms)` waits only for the given time at most.
9. **Working:** If main calls `t1.join()`, main goes to the waiting state. When t1 ends, main becomes runnable again.
10. **Exception:** join() throws the checked exception InterruptedException, so use try-catch or throws.
11. **Other threads:** join() stops only the calling thread. The other threads continue to run.
12. **Difference:** isAlive() only checks and returns at once, but join() actually waits. So join() is used more often.
13. **Application:** Main waits for the threads that calculate parts of a sum, and then prints the total.
14. **Conclusion:** Thus join() gives a fixed order of finishing, and isAlive() confirms it.

**Program:**

```java
class SumThread extends Thread {
    int sum = 0;
    public void run() {
        for (int i = 1; i <= 5; i++) {
            sum = sum + i;
            System.out.println("Adding " + i);
            try { Thread.sleep(200); } catch (InterruptedException e) { }
        }
    }
}
class JoinDemo {
    public static void main(String[] args) throws InterruptedException {
        SumThread t = new SumThread();
        System.out.println("Before start, alive : " + t.isAlive());
        t.start();
        System.out.println("After start, alive : " + t.isAlive());
        t.join();                  // main waits for t
        System.out.println("After join, alive : " + t.isAlive());
        System.out.println("Sum = " + t.sum);
    }
}
```

**Output:**

```text
Before start, alive : false
After start, alive : true
Adding 1
Adding 2
Adding 3
Adding 4
Adding 5
After join, alive : false
Sum = 15
```

Without `t.join()`, main may print an incomplete sum.

**L16. Explain thread priorities in Java. Develop a program to create multiple threads with different priorities and display their execution details.**

<img src="images/oopj/u2_priority.png" alt="Thread priorities" width="380">

*Fig: Thread priorities*

1. **Definition:** Thread priority is an integer that tells the thread scheduler how important a thread is compared to others.
2. **Need:** When many threads are ready, an important thread should get the CPU first.
3. **Range:** The priority is from 1 (lowest) to 10 (highest).
4. **MIN_PRIORITY:** `Thread.MIN_PRIORITY` is a constant with value 1. It is for background work.
5. **NORM_PRIORITY:** `Thread.NORM_PRIORITY` has value 5. It is the default priority of the main thread.
6. **MAX_PRIORITY:** `Thread.MAX_PRIORITY` has value 10. It is for urgent work.
7. **setPriority():** `final void setPriority(int p)` sets the priority. It is better to call it before start().
8. **getPriority():** `final int getPriority()` returns the priority of the thread.
9. **Wrong value:** A value outside 1 to 10 gives IllegalArgumentException.
10. **Inheritance:** A new thread gets the priority of the thread that created it. So child threads of main have priority 5.
11. **Working:** The scheduler usually prefers the higher-priority thread. Threads of equal priority share the CPU time.
12. **Limitation:** Priority is only a hint to the scheduler. The actual order depends on the operating system and the number of CPU cores.
13. **Caution:** For a fixed order use join() or synchronization, not priority. Low-priority threads may suffer starvation.
14. **Conclusion:** Thus priorities help the scheduler to give more CPU time to important threads.

**Program:**

```java
class MyThread extends Thread {
    MyThread(String name) { super(name); }
    public void run() {
        System.out.println(getName() + " started, priority = " + getPriority());
        for (int i = 1; i <= 2; i++)
            System.out.println(getName() + " : " + i);
    }
}
class PriorityDemo {
    public static void main(String[] args) {
        System.out.println("Main priority = " + Thread.currentThread().getPriority());
        MyThread low = new MyThread("Low");
        MyThread normal = new MyThread("Normal");
        MyThread high = new MyThread("High");
        low.setPriority(Thread.MIN_PRIORITY);     // 1
        normal.setPriority(Thread.NORM_PRIORITY); // 5
        high.setPriority(Thread.MAX_PRIORITY);    // 10
        low.start();
        normal.start();
        high.start();
    }
}
```

**Output:**

```text
Main priority = 5
Normal started, priority = 5
High started, priority = 10
Low started, priority = 1
Normal : 1
Normal : 2
High : 1
Low : 1
High : 2
Low : 2
(order may vary)
```

**L17. Explain synchronization in Java. Discuss the need for synchronization and develop a program to demonstrate synchronized methods.**

<img src="images/oopj/u2_synchronization.png" alt="Synchronization" width="380">

*Fig: Synchronization*

1. **Definition:** Synchronization is the mechanism that allows only one thread at a time to access a shared resource.
2. **Need:** When two or more threads change the same data together, the result may be wrong. This is called a race condition.
3. **Example of need:** A bus has 1 seat left. Two threads check it at the same time, and both book the same seat.
4. **Critical section:** The part of code that uses the shared resource is called the critical section. It must be synchronized.
5. **Monitor (lock):** Every object has one lock, called the monitor. A thread must get the lock before entering synchronized code.
6. **Working:** The first thread takes the lock and the other threads are blocked. When it comes out, the lock is released and another thread enters.
7. **Synchronized method:** Write the keyword before the return type: `synchronized void book() { }`. It locks the current object.
8. **Synchronized block:** `synchronized (this) { }` locks only a few statements. It is faster than locking the whole method.
9. **Static synchronization:** A static synchronized method locks the class and not one object.
10. **Same object rule:** Synchronization works only when all the threads use the same object. Different objects have different locks.
11. **Advantages:** It prevents the race condition, keeps the data correct and gives thread safety.
12. **Limitations:** Threads have to wait, so the program becomes slower. Wrong use may cause deadlock.
13. **Application:** It is used in bank accounts, ticket booking and printers.
14. **Conclusion:** Thus synchronization protects shared data in a multithreaded program.

**Program:**

```java
class Bus {
    int seats = 1;
    synchronized void book(String name) {      // synchronized method
        System.out.println(name + " is trying to book");
        if (seats > 0) {
            try { Thread.sleep(500); } catch (InterruptedException e) { }
            seats--;
            System.out.println("Seat booked for " + name);
        } else {
            System.out.println("Sorry " + name + ", no seats");
        }
    }
}
class Passenger extends Thread {
    Bus bus;
    Passenger(Bus bus, String name) {
        super(name);
        this.bus = bus;
    }
    public void run() { bus.book(getName()); }
}
class SyncDemo {
    public static void main(String[] args) {
        Bus bus = new Bus();                   // one shared object
        Passenger p1 = new Passenger(bus, "Ravi");
        Passenger p2 = new Passenger(bus, "Sita");
        p1.start();
        p2.start();
    }
}
```

**Output:**

```text
Ravi is trying to book
Seat booked for Ravi
Sita is trying to book
Sorry Sita, no seats
```

Sita may get the seat first in some runs. Without `synchronized`, both passengers may get the same seat.

**L18. Explain inter-thread communication in Java. Discuss the purpose of wait(), notify() and notifyAll() with a suitable Producer–Consumer program.**

<img src="images/oopj/u2_producer_consumer.png" alt="Producer–consumer problem" width="380">

*Fig: Producer–consumer problem*

1. **Definition:** Inter-thread communication is the mechanism by which synchronized threads cooperate. One thread waits, and another thread informs it to continue.
2. **Need:** It avoids polling, i.e. checking a condition again and again in a loop, which wastes CPU time.
3. **Methods:** It uses wait(), notify() and notifyAll(). They belong to the Object class, because every object has a lock.
4. **wait():** The current thread releases the lock and waits until another thread calls notify() or notifyAll() on the same object.
5. **notify():** It wakes up one thread that is waiting on the same object.
6. **notifyAll():** It wakes up all the threads waiting on that object. They then compete for the lock and run one by one.
7. **Rule:** These methods must be called inside a synchronized method or block. Otherwise IllegalMonitorStateException occurs.
8. **Producer–Consumer problem:** The producer makes an item and the consumer uses it. Both share one slot.
9. **Producer rule:** The producer must wait if the slot is full. Otherwise the old item would be lost.
10. **Consumer rule:** The consumer must wait if the slot is empty. Otherwise the same item would be taken twice.
11. **Flag:** The variable `full` tells the state of the slot. After put it is true and after get it is false, and then notify() is called.
12. **while loop:** The condition is checked with while and not if, because it must be tested again after waking up.
13. **Difference from sleep():** wait() releases the lock and is woken by notify(). sleep() does not release the lock and wakes after the time.
14. **Conclusion:** Thus wait and notify make threads work in proper turn without wasting CPU time.

**Program:**

```java
class Item {
    int n;
    boolean full = false;

    synchronized void put(int n) {
        while (full) {
            try { wait(); } catch (InterruptedException e) { }
        }
        this.n = n;
        full = true;
        System.out.println("Produced : " + n);
        notify();
    }
    synchronized void get() {
        while (!full) {
            try { wait(); } catch (InterruptedException e) { }
        }
        System.out.println("Consumed : " + n);
        full = false;
        notify();
    }
}
class Producer extends Thread {
    Item item;
    Producer(Item item) { this.item = item; }
    public void run() {
        for (int i = 1; i <= 4; i++) item.put(i);
    }
}
class Consumer extends Thread {
    Item item;
    Consumer(Item item) { this.item = item; }
    public void run() {
        for (int i = 1; i <= 4; i++) item.get();
    }
}
class ProducerConsumerDemo {
    public static void main(String[] args) {
        Item item = new Item();          // shared object
        Producer p = new Producer(item);
        Consumer c = new Consumer(item);
        p.start();
        c.start();
    }
}
```

**Output:**

```text
Produced : 1
Consumed : 1
Produced : 2
Consumed : 2
Produced : 3
Consumed : 3
Produced : 4
Consumed : 4
```

**L19. What is deadlock in Java? Explain the conditions responsible for deadlock and develop a program to demonstrate a deadlock situation.**

<img src="images/oopj/u2_deadlock.png" alt="Deadlock" width="380">

*Fig: Deadlock*

1. **Definition:** Deadlock is a situation where two or more threads are blocked forever, each waiting for a lock held by the other.
2. **Cause:** It occurs when threads take more than one lock in different order, i.e. by nested synchronized blocks.
3. **Example:** Thread T1 holds lock A and wants B. Thread T2 holds lock B and wants A, so both wait forever.
4. **Real-life example:** One child has the pen and wants the book, and another has the book and wants the pen. Neither gives up.
5. **Condition 1, mutual exclusion:** A resource can be held by only one thread at a time.
6. **Condition 2, hold and wait:** A thread holds one lock and waits for another lock.
7. **Condition 3, no pre-emption:** A lock cannot be taken away from a thread by force. The thread itself must release it.
8. **Condition 4, circular wait:** T1 waits for T2 and T2 waits for T1, forming a circle.
9. **All four together:** A deadlock occurs only when all four conditions hold. Breaking any one of them prevents it.
10. **Effect:** The program hangs without any error message, and Java does not remove the deadlock by itself.
11. **Prevention by lock ordering:** All the threads must take locks in the same order, e.g. always A first and then B.
12. **Other prevention:** Avoid nested locks, use a timeout with `tryLock(time)`, and release locks quickly.
13. **Program logic:** Each thread takes its first lock and sleeps for 100 ms. In this time the other thread takes its own lock, and deadlock occurs.
14. **Conclusion:** Thus deadlock is due to wrong use of locks, and it must be avoided by careful design.

**Program:**

```java
class FirstThread extends Thread {
    public void run() {
        synchronized (DeadlockDemo.pen) {
            System.out.println("Thread 1 locked pen");
            try { Thread.sleep(100); } catch (InterruptedException e) { }
            System.out.println("Thread 1 waiting for book");
            synchronized (DeadlockDemo.book) {
                System.out.println("Thread 1 locked book");
            }
        }
    }
}
class SecondThread extends Thread {
    public void run() {
        synchronized (DeadlockDemo.book) {
            System.out.println("Thread 2 locked book");
            try { Thread.sleep(100); } catch (InterruptedException e) { }
            System.out.println("Thread 2 waiting for pen");
            synchronized (DeadlockDemo.pen) {
                System.out.println("Thread 2 locked pen");
            }
        }
    }
}
class DeadlockDemo {
    static String pen = "Pen";
    static String book = "Book";
    public static void main(String[] args) {
        new FirstThread().start();
        new SecondThread().start();
    }
}
```

**Output:**

```text
Thread 1 locked pen
Thread 2 locked book
Thread 1 waiting for book
Thread 2 waiting for pen
(program hangs here - deadlock)
```

To remove the deadlock, both threads must lock `pen` first and then `book`.

**L20. Develop a Java application demonstrating multithreading, synchronization and inter-thread communication using a real-time banking or ticket reservation scenario.**

<img src="images/oopj/u2_synchronization.png" alt="Synchronization" width="380">

*Fig: Synchronization*

1. **Definition:** Multithreading runs many tasks together, synchronization protects shared data, and inter-thread communication makes threads cooperate.
2. **Scenario:** In a bank, a customer withdraws money and another person deposits money in the same account at the same time.
3. **Need:** Without control the balance may become wrong. Also, the withdrawal should wait if the balance is low.
4. **Class Account:** It is the shared object. It has the balance and the methods deposit() and withdraw().
5. **Class Customer:** It is a thread whose run() method calls withdraw().
6. **Class Depositor:** It is a thread that sleeps for one second and then calls deposit().
7. **Multithreading used:** Three threads run: main, Customer and Depositor.
8. **Synchronization used:** Both methods are synchronized, so only one thread can change the balance at a time. This avoids the race condition.
9. **wait() used:** If the amount is more than the balance, withdraw() calls wait(). The thread releases the lock, so deposit can enter.
10. **notifyAll() used:** After adding the money, deposit() calls notifyAll() to wake up the waiting customer.
11. **while loop:** The customer checks the balance again after waking up. If the money is still not enough, it waits again.
12. **join() used:** The main thread waits for both threads and then prints the final balance.
13. **Advantage and limitation:** The balance is always correct and no CPU time is wasted in waiting. But if no deposit comes, the customer waits forever.
14. **Conclusion:** Thus the three concepts together make a safe real-time banking application.

**Program:**

```java
class Account {
    int balance = 1000;

    synchronized void withdraw(int amt) {
        System.out.println("Withdraw request : " + amt);
        while (amt > balance) {
            System.out.println("Low balance, waiting for deposit...");
            try { wait(); } catch (InterruptedException e) { }
        }
        balance = balance - amt;
        System.out.println("Withdrawn : " + amt);
    }
    synchronized void deposit(int amt) {
        balance = balance + amt;
        System.out.println("Deposited : " + amt);
        notifyAll();                  // wake up waiting customer
    }
}
class Customer extends Thread {
    Account acc;
    Customer(Account acc) { this.acc = acc; }
    public void run() { acc.withdraw(3000); }
}
class Depositor extends Thread {
    Account acc;
    Depositor(Account acc) { this.acc = acc; }
    public void run() {
        try { Thread.sleep(1000); } catch (InterruptedException e) { }
        acc.deposit(5000);
    }
}
class BankDemo {
    public static void main(String[] args) throws InterruptedException {
        Account acc = new Account();
        Customer c = new Customer(acc);
        Depositor d = new Depositor(acc);
        c.start();
        d.start();
        c.join();
        d.join();
        System.out.println("Final balance : " + acc.balance);
    }
}
```

**Output:**

```text
Withdraw request : 3000
Low balance, waiting for deposit...
Deposited : 5000
Withdrawn : 3000
Final balance : 3000
```

## Unit 3 — Collections Framework, Utility Classes and Java I/O

### Unit 3 — Short Answers

**S1. What is the Java Collection Framework? Mention its advantages.**

1. **Java Collection Framework (JCF)** is a set of interfaces, classes and algorithms in the `java.util` package used to store and manipulate a group of objects.
2. **Parts:** interfaces (List, Set, Map), classes (ArrayList, HashSet, HashMap) and algorithms (sort, search).
3. **Less work, more speed:** ready-made data structures reduce coding effort and are well tested and fast.
4. **Other advantages:** size grows dynamically, code is reusable, and all classes follow one common set of methods.

**S2. Differentiate between the Collection interface and the Collections utility class.**

| Point | Collection | Collections |
|---|---|---|
| Meaning | Root **interface** of List, Set and Queue | Utility **class** with helper methods |
| Use | Represents a group of objects | Operates on collections |
| Methods | `add()`, `remove()`, `size()` (instance) | `sort()`, `reverse()`, `max()` (mostly static) |
| Example | `Collection<String> c = new ArrayList<>();` | `Collections.sort(list);` |

**S3. Differentiate between ArrayList and LinkedList.**

| Point | ArrayList | LinkedList |
|---|---|---|
| Structure | Dynamic (growable) array | Doubly linked list of nodes |
| Access by index | Fast, O(1) | Slow, O(n) |
| Insert/delete in middle | Slow, elements are shifted | Fast once the node is reached, only links change |
| Memory / interfaces | Less memory; implements List | More memory; implements List and Deque |

**S4. What is the difference between List and Set interfaces?**

| Point | List | Set |
|---|---|---|
| Duplicates | Allowed | Not allowed |
| Order | Keeps insertion order | No fixed order (TreeSet is sorted) |
| Index access | Yes, `get(index)` | No index |
| Classes | ArrayList, LinkedList, Vector | HashSet, LinkedHashSet, TreeSet |

**S5. Explain the purpose of HashSet and TreeSet.**

1. **HashSet** stores **unique** elements using a hash table; it keeps no order and allows one null.
2. **TreeSet** stores **unique** elements in **sorted (ascending)** order using a red-black tree; null is not allowed.
3. **Purpose:** use HashSet for fast searching, O(1), and TreeSet when sorted data is needed, O(log n).

```java
// syntax
Set<Integer> h = new HashSet<>();   // unique, no order
Set<Integer> t = new TreeSet<>();   // unique, sorted
```

**S6. What is the purpose of the Iterator interface? List its commonly used methods.**

1. **Iterator** is an interface in `java.util` used to access the elements of a collection **one by one** in the forward direction.
2. **boolean hasNext()** returns true if more elements are present.
3. **E next()** returns the next element and moves the cursor forward.
4. **void remove()** deletes the last element returned by `next()`.

**S7. Differentiate between Iterator and Enumeration.**

| Point | Iterator | Enumeration |
|---|---|---|
| Works with | All collection classes | Legacy classes (Vector, Hashtable) |
| Methods | `hasNext()`, `next()`, `remove()` | `hasMoreElements()`, `nextElement()` |
| Removal | Can remove elements | Read only |
| Nature | Fail-fast, since JDK 1.2 | Not fail-fast, since JDK 1.0 |

**S8. What is the Map interface? How are keys and values stored in a Map?**

1. **Map** is an interface in `java.util` that stores data as **key-value pairs**.
2. **Storage:** each pair is one `Map.Entry` object; `put(key, value)` stores it and `get(key)` returns the value.
3. **Rule:** keys must be unique, values may repeat; a new value for an old key **replaces** the old value.
4. **Classes:** HashMap (no order), LinkedHashMap (insertion order), TreeMap (sorted by key).

**S9. Differentiate between HashMap and Hashtable.**

| Point | HashMap | Hashtable |
|---|---|---|
| Synchronized | No (not thread-safe) | Yes (thread-safe) |
| Null | One null key, many null values | No null key or value |
| Speed | Fast | Slow |
| Origin | JDK 1.2, extends AbstractMap | Legacy (JDK 1.0), extends Dictionary |

**S10. What is the purpose of Vector and Stack classes?**

1. **Vector** is a legacy class that works as a **growable array**; its methods are **synchronized**, so it is thread-safe.
2. **Vector methods:** `addElement()`, `elementAt()`, `removeElement()`, `capacity()`.
3. **Stack** is a subclass of Vector that stores elements in **LIFO** (Last In First Out) order.
4. **Stack methods:** `push()`, `pop()`, `peek()`, `empty()`, `search()`.

**S11. What is the Dictionary class? How is it related to Hashtable?**

1. **Dictionary** is an **abstract legacy class** in `java.util` that stores key-value pairs, like a Map.
2. **Methods:** `put()`, `get()`, `remove()`, `size()`, `isEmpty()`, `keys()`, `elements()`.
3. **Relation:** **Hashtable extends Dictionary** and gives the code for all its abstract methods, e.g. `Dictionary<Integer, String> d = new Hashtable<>();`

**S12. Explain the use of the StringTokenizer class.**

1. **StringTokenizer** is a class in `java.util` that breaks a string into small parts called **tokens**.
2. **Delimiter:** it is the character that separates tokens; the default is white space (space, tab, newline).
3. **Methods:** `hasMoreTokens()`, `nextToken()`, `countTokens()`.

```java
// syntax
StringTokenizer st = new StringTokenizer("10,20,30", ",");
while (st.hasMoreTokens())
    System.out.println(st.nextToken());   // 10 20 30
```

**S13. Differentiate between Date and Calendar classes.**

| Point | Date | Calendar |
|---|---|---|
| Type | Concrete class | Abstract class |
| Creation | `new Date()` | `Calendar.getInstance()` |
| Fields | Getters like `getYear()` are deprecated | `get(Calendar.YEAR)` |
| Date arithmetic | Not supported | `add()`, `set()`, `roll()` |

**S14. What is GregorianCalendar? Mention any two methods.**

1. **GregorianCalendar** is a concrete subclass of the abstract class **Calendar** that implements the normal (Gregorian) calendar used in the world.
2. **isLeapYear(int year)** returns true if the given year is a leap year.
3. **add(int field, int amount)** adds or subtracts days, months or years; other methods are `get()` and `set()`.

**S15. What is the purpose of the Scanner class?**

1. **Scanner** is a class in `java.util` used to **read input** from the keyboard, a file or a string.
2. **Working:** it breaks the input into tokens and converts them to the required data type.
3. **Methods:** `nextInt()`, `nextDouble()`, `next()` (one word), `nextLine()` (full line).

```java
// syntax
Scanner sc = new Scanner(System.in);
int age = sc.nextInt();
```

**S16. What is Java I/O? Explain the purpose of the File class.**

1. **Java I/O** is the process of reading input and writing output using **streams**; its classes are in the `java.io` package.
2. **Stream** is a sequence of data flowing from a source to a destination.
3. **File class** represents the **name and path** of a file or folder; it does not read or write the contents.
4. **Purpose of File:** to create, check, rename, delete and get properties, using `createNewFile()`, `exists()`, `renameTo()`, `delete()`, `length()`.

**S17. Differentiate between byte streams and character streams.**

| Point | Byte stream | Character stream |
|---|---|---|
| Unit of data | 1 byte (8 bits) | 1 character (16-bit Unicode) |
| Base classes | InputStream, OutputStream | Reader, Writer |
| Used for | Images, audio, video, all files | Text files |
| Example | FileInputStream | FileReader |

**S18. What are InputStream and OutputStream?**

1. **InputStream** is the abstract base class of all classes that **read bytes** from a source.
2. **OutputStream** is the abstract base class of all classes that **write bytes** to a destination.
3. **Methods:** InputStream has `read()`, `available()`, `close()`; OutputStream has `write()`, `flush()`, `close()`.
4. **Subclasses:** FileInputStream, BufferedInputStream and FileOutputStream, BufferedOutputStream.

**S19. Differentiate between FileReader and FileInputStream.**

| Point | FileReader | FileInputStream |
|---|---|---|
| Stream type | Character stream | Byte stream |
| Parent | InputStreamReader (a Reader) | InputStream |
| `read()` returns | One character | One byte |
| Used for | Text files | Binary files (images, audio) |

**S20. What is serialization? Why is the Serializable interface used?**

1. **Serialization** is the process of converting an object into a **byte stream** so that it can be saved in a file or sent over a network.
2. **Serializable** is a **marker interface** (no methods) in `java.io`; it tells the JVM that the objects of the class may be serialized.
3. **If not implemented**, `writeObject()` throws `NotSerializableException`.

```java
// syntax
class Student implements Serializable { int rollNo; String name; }
```

### Unit 3 — Long Answers

**L1. Explain the architecture of the Java Collection Framework. Discuss its important interfaces and commonly used implementation classes with a suitable diagram.**

<img src="images/oopj/u3_collection_hierarchy.png" alt="Collection framework hierarchy" width="380">

*Fig: Collection framework hierarchy*



<img src="images/oopj/u3_map_hierarchy.png" alt="Map hierarchy" width="380">

*Fig: Map hierarchy*

1. **Definition:** The Java Collection Framework is an **architecture** of interfaces, classes and algorithms in `java.util` to store and manipulate a group of objects.
2. **Need:** An array has fixed size and no ready-made methods. Collections grow automatically and provide methods to add, remove, search and sort.
3. **Three parts:** **Interfaces** say what can be done, **classes** are the actual data structures, and **algorithms** are static methods like `Collections.sort()`.
4. **Iterable:** It is the topmost interface. It gives the `iterator()` method, so every collection works with the for-each loop.
5. **Collection:** It is the **root interface** of List, Set and Queue. It declares common methods `add()`, `remove()`, `size()`, `contains()`.
6. **List:** An **ordered** collection that allows duplicates and index access. Classes: ArrayList (growable array), LinkedList (doubly linked), Vector and Stack (legacy).
7. **Set:** A collection of **unique** elements. Classes: HashSet (no order) and LinkedHashSet (insertion order).
8. **SortedSet:** It extends Set and keeps elements in ascending order. NavigableSet extends it, and the class is **TreeSet**.
9. **Queue and Deque:** Queue works in **FIFO** order (PriorityQueue, LinkedList). Deque allows insertion and deletion at both ends (ArrayDeque).
10. **Map:** It stores **key-value pairs** with unique keys. Map is part of the framework but does **not extend Collection**.
11. **Map classes:** HashMap (no order), LinkedHashMap (insertion order), TreeMap (sorted keys) and Hashtable (legacy, synchronized).
12. **Cursors:** Elements are read using Iterator, ListIterator, for-each or Enumeration (legacy classes).
13. **Advantages:** Less coding, high speed, dynamic size, reusable code and type safety through generics.
14. **Conclusion:** The programmer selects List, Set, Queue or Map according to the need, and the same method names work in all classes.

| Interface | Main classes | Special feature |
|---|---|---|
| List | ArrayList, LinkedList, Vector | Order, duplicates, index |
| Set | HashSet, LinkedHashSet | Unique elements |
| SortedSet | TreeSet | Unique and sorted |
| Queue | PriorityQueue, ArrayDeque | Priority / both ends |
| Map | HashMap, TreeMap, Hashtable | Key-value pairs |

**L2. Explain the Collection interface and its commonly used methods. Develop a Java program demonstrating add(), remove(), contains(), size() and clear().**

<img src="images/oopj/u3_collection_hierarchy.png" alt="Collection framework hierarchy" width="380">

*Fig: Collection framework hierarchy*

1. **Definition:** `Collection` is the **root interface** of the collection hierarchy in `java.util`. It represents a group of objects called elements.
2. **Declaration:** `public interface Collection<E> extends Iterable<E>`. Here E is the type of the elements.
3. **Sub-interfaces:** **List**, **Set** and **Queue** extend Collection. There is no direct class for it, so we write `Collection<String> c = new ArrayList<>();`.
4. **Need:** It gives common methods to all collections, so one program can work with a list, set or queue.
5. **add(E e):** Inserts an element and returns true if the collection is changed.
6. **addAll(Collection c):** Inserts all the elements of another collection.
7. **remove(Object o):** Deletes one matching element and returns true if it was found. `removeAll(c)` deletes all elements found in c.
8. **retainAll(Collection c):** Keeps only the common elements (intersection).
9. **contains(Object o):** Returns true if the element is present. It is used for searching.
10. **size() and isEmpty():** `size()` gives the number of elements and `isEmpty()` checks for zero elements.
11. **clear():** Removes all the elements, so the size becomes 0.
12. **iterator() and toArray():** `iterator()` is used for traversal and `toArray()` converts the collection into an array.
13. **Advantage:** We can change `ArrayList` to `HashSet` in one line and the remaining code stays the same.
14. **Conclusion:** Collection is the base of the framework (Map is separate). It should not be confused with the utility class `Collections`.

**Program:**

```java
import java.util.*;

public class CollectionDemo {
    public static void main(String[] args) {
        Collection<String> c = new ArrayList<>();
        c.add("Java");
        c.add("Python");
        c.add("C");
        System.out.println("Elements: " + c);
        System.out.println("Size: " + c.size());
        System.out.println("Contains Java? " + c.contains("Java"));
        c.remove("C");
        System.out.println("After remove: " + c);
        c.clear();
        System.out.println("After clear: " + c);
        System.out.println("Is empty? " + c.isEmpty());
    }
}
```

**Output:**

```text
Elements: [Java, Python, C]
Size: 3
Contains Java? true
After remove: [Java, Python]
After clear: []
Is empty? true
```

**L3. Explain the List interface. Develop a Java program using ArrayList to perform insertion, deletion, searching, updating and traversal operations.**

1. **Definition:** List is an interface that extends Collection. It is an **ordered** collection of elements which may contain **duplicates**.
2. **Declaration:** `public interface List<E> extends Collection<E>` in the package `java.util`.
3. **Index based:** Every element has a position starting from 0, so we can insert, read, update or delete at any index.
4. **Order and null:** Elements stay in **insertion order** and null values are allowed.
5. **Implementing classes:** **ArrayList**, **LinkedList**, **Vector** and **Stack**.
6. **ArrayList:** It is a **dynamic array**. Its default capacity is 10 and it grows by about 50% when full.
7. **Insertion:** `add(e)` adds at the end and `add(index, e)` adds at the given position.
8. **Deletion:** `remove(index)` or `remove(object)` deletes one element and `clear()` deletes all.
9. **Searching:** `contains(o)` gives true or false, `indexOf(o)` gives the first position and -1 if not found.
10. **Updating:** `set(index, e)` replaces the element and `get(index)` reads it.
11. **Traversal:** Using a for loop with `get()`, for-each loop, **Iterator**, or **ListIterator** (forward and backward).
12. **Advantages of ArrayList:** Dynamic size and fast random access, O(1).
13. **Limitation:** Insertion and deletion in the middle is slow because elements are shifted, and it is not synchronized.
14. **Conclusion:** List is used when order and duplicates matter, e.g. a list of student names or marks.

**Program:**

```java
import java.util.*;

public class ArrayListDemo {
    public static void main(String[] args) {
        ArrayList<String> list = new ArrayList<>();
        // insertion
        list.add("Ravi");
        list.add("Anu");
        list.add("Kiran");
        list.add(1, "Sita");
        System.out.println("List: " + list);
        // searching
        System.out.println("Anu found? " + list.contains("Anu"));
        System.out.println("Index of Anu: " + list.indexOf("Anu"));
        // updating
        list.set(0, "Ramu");
        System.out.println("After update: " + list);
        // deletion
        list.remove("Kiran");
        System.out.println("After delete: " + list);
        // traversal
        Iterator<String> itr = list.iterator();
        while (itr.hasNext())
            System.out.println(itr.next());
    }
}
```

**Output:**

```text
List: [Ravi, Sita, Anu, Kiran]
Anu found? true
Index of Anu: 2
After update: [Ramu, Sita, Anu, Kiran]
After delete: [Ramu, Sita, Anu]
Ramu
Sita
Anu
```

**L4. Explain the LinkedList class. Develop a Java program to demonstrate insertion and deletion of elements at the beginning, end and specified positions.**

<img src="images/oopj/u3_arraylist_linkedlist.png" alt="ArrayList and LinkedList" width="380">

*Fig: ArrayList and LinkedList*

1. **Definition:** LinkedList is a class in `java.util` that stores elements as a sequence of linked **nodes**. Java's LinkedList is a **doubly linked list**.
2. **Node:** Each node has three parts: the address of the previous node, the **data**, and the address of the next node.
3. **Declaration:** It extends `AbstractSequentialList` and implements **List** and **Deque**, so it works as a list, queue, deque or stack.
4. **Syntax:** `LinkedList<String> list = new LinkedList<>();`
5. **Features:** Keeps insertion order, allows duplicates and null, and is **not synchronized**.
6. **Insert at beginning:** `addFirst(e)` makes the new node the first node.
7. **Insert at end:** `addLast(e)` or `add(e)` adds after the last node.
8. **Insert at position:** `add(index, e)` joins the new node at the given index by changing only links.
9. **Delete at beginning and end:** `removeFirst()` and `removeLast()` delete and return the element. They throw `NoSuchElementException` if the list is empty.
10. **Delete at position:** `remove(index)` deletes by position and `remove(object)` deletes by value.
11. **Other methods:** `getFirst()`, `getLast()`, `peek()`, `poll()`, `size()`, `contains()`.
12. **Advantage:** Insertion and deletion at the ends is fast, O(1), since no shifting of elements is needed.
13. **Limitation:** Access by index is slow, O(n), because nodes are visited one by one. Extra memory is needed for links.
14. **Conclusion:** LinkedList is preferred when there are many insertions and deletions, e.g. queues and music playlists.

**Program:**

```java
import java.util.*;

public class LinkedListDemo {
    public static void main(String[] args) {
        LinkedList<String> list = new LinkedList<>();
        list.add("Ram");
        list.add("Raj");
        System.out.println("List: " + list);

        list.addFirst("Anu");        // beginning
        list.addLast("Sita");        // end
        list.add(2, "Kiran");        // position 2
        System.out.println("After insertion: " + list);

        list.removeFirst();          // beginning
        System.out.println("After removeFirst: " + list);
        list.removeLast();           // end
        System.out.println("After removeLast: " + list);
        list.remove(1);              // position 1
        System.out.println("After remove(1): " + list);
    }
}
```

**Output:**

```text
List: [Ram, Raj]
After insertion: [Anu, Ram, Kiran, Raj, Sita]
After removeFirst: [Ram, Kiran, Raj, Sita]
After removeLast: [Ram, Kiran, Raj]
After remove(1): [Ram, Raj]
```

**L5. Explain the Set interface. Differentiate between HashSet and TreeSet with suitable Java programs demonstrating duplicate handling and sorting.**

<img src="images/oopj/u3_hashset_treeset.png" alt="HashSet, LinkedHashSet and TreeSet" width="380">

*Fig: HashSet, LinkedHashSet and TreeSet*

1. **Definition:** Set is an interface that extends Collection and stores only **unique** elements. Duplicates are not allowed.
2. **Declaration:** `public interface Set<E> extends Collection<E>`. It adds no new operations and has **no index**.
3. **Duplicate handling:** `add()` returns **false** for a duplicate and the set is not changed.
4. **Implementing classes:** **HashSet**, **LinkedHashSet** (insertion order) and **TreeSet** (sorted order).
5. **HashSet:** It uses **hashing**. The `hashCode()` of the element decides the bucket where it is stored.
6. **HashSet features:** No fixed order, one null allowed, not synchronized. `add`, `remove`, `contains` take O(1) time.
7. **TreeSet:** It implements SortedSet (NavigableSet) and uses a **red-black tree** to keep elements in **ascending order**.
8. **TreeSet features:** Elements must be comparable, and operations take O(log n) time. ⚠ Null is **not** allowed in TreeSet (NullPointerException).
9. **Extra TreeSet methods:** `first()`, `last()`, `higher()`, `lower()`, `headSet()`, `tailSet()`.
10. **Set operations:** `addAll()` gives union, `retainAll()` gives intersection and `removeAll()` gives difference.
11. **Advantage:** Duplicates are removed automatically without writing any checking code.
12. **Applications:** HashSet is used for unique roll numbers or email ids, and TreeSet for a sorted merit list or dictionary words.
13. **Conclusion:** Use HashSet for speed and TreeSet when sorted unique data is needed.

| Point | HashSet | TreeSet |
|---|---|---|
| Structure | Hash table | Red-black tree |
| Order | No order | Ascending order |
| Null | One null allowed | Not allowed |
| Speed | O(1), faster | O(log n), slower |
| Interface | Set | NavigableSet (SortedSet) |
| Comparison by | `equals()` and `hashCode()` | `compareTo()` or Comparator |
| Extra methods | None | `first()`, `last()`, `higher()` |

**Program 1 (HashSet, duplicate handling):**

```java
import java.util.*;

public class HashSetDemo {
    public static void main(String[] args) {
        HashSet<String> hs = new HashSet<>();
        System.out.println(hs.add("Java"));
        hs.add("Python");
        hs.add("C");
        System.out.println(hs.add("Java"));   // duplicate
        System.out.println("HashSet: " + hs);
        System.out.println("Size: " + hs.size());
    }
}
```

**Output:**

```text
true
false
HashSet: [Java, C, Python]
Size: 3
```

**Program 2 (TreeSet, sorting):**

```java
import java.util.*;

public class TreeSetDemo {
    public static void main(String[] args) {
        TreeSet<Integer> ts = new TreeSet<>();
        ts.add(88);
        ts.add(7);
        ts.add(101);
        ts.add(7);       // duplicate ignored
        ts.add(3);
        System.out.println("TreeSet: " + ts);
        System.out.println("First: " + ts.first());
        System.out.println("Last: " + ts.last());
    }
}
```

**Output:**

```text
TreeSet: [3, 7, 88, 101]
First: 3
Last: 101
```

**L6. Explain the Iterator interface. Develop a Java program to traverse a collection and remove selected elements using Iterator.**

<img src="images/oopj/u3_iterator.png" alt="Iterator and ListIterator" width="380">

*Fig: Iterator and ListIterator*

1. **Definition:** Iterator is an interface in `java.util` used to traverse the elements of a collection **one by one**.
2. **Universal cursor:** It works with all Collection classes (List, Set, Queue), so it is called the universal Java cursor. It was added in JDK 1.2.
3. **Need:** A Set has no index, so a normal for loop with `get()` cannot be used. Iterator works in the same way for every collection.
4. **Getting an iterator:** Call `iterator()` on the collection: `Iterator<String> itr = list.iterator();`.
5. **hasNext():** `boolean hasNext()` returns true if more elements are present.
6. **next():** `E next()` returns the next element and moves the cursor. It throws `NoSuchElementException` if no element is left.
7. **remove():** `void remove()` deletes the last element returned by `next()`. It can be called **only once** after each `next()`.
8. **forEachRemaining():** Added in Java 8, it performs an action on each remaining element.
9. **Working:** The cursor starts **before** the first element. Each `next()` call crosses one element, until `hasNext()` becomes false.
10. **Safe removal:** If we call `list.remove()` inside a for-each loop, `ConcurrentModificationException` may occur. So `itr.remove()` must be used.
11. **ListIterator:** It is the sub-interface for lists only. It moves in both directions and can also add and update elements.
12. **Advantages:** Same code for all collections, supports read and remove, and method names are short.
13. **Limitations:** It moves only forward, and it cannot add or replace elements.
14. **Conclusion:** Iterator is the standard and safe way to traverse a collection and delete from it at the same time.

**Program:** (remove marks below 40)

```java
import java.util.*;

public class IteratorDemo {
    public static void main(String[] args) {
        ArrayList<Integer> marks = new ArrayList<>();
        marks.add(75);
        marks.add(35);
        marks.add(90);
        marks.add(28);
        System.out.println("Before: " + marks);

        Iterator<Integer> itr = marks.iterator();
        while (itr.hasNext()) {
            int m = itr.next();
            System.out.println("Mark: " + m);
            if (m < 40)
                itr.remove();
        }
        System.out.println("After: " + marks);
    }
}
```

**Output:**

```text
Before: [75, 35, 90, 28]
Mark: 75
Mark: 35
Mark: 90
Mark: 28
After: [75, 90]
```

**L7. Explain the Map interface. Develop a Java program using HashMap to store student roll numbers and names and perform insertion, searching, updating and deletion.**

<img src="images/oopj/u3_map_hierarchy.png" alt="Map hierarchy" width="380">

*Fig: Map hierarchy*



<img src="images/oopj/u3_hashmap.png" alt="Working of HashMap" width="380">

*Fig: Working of HashMap*

1. **Definition:** Map is an interface in `java.util` that stores data as **key-value pairs**. Each key maps to at most one value.
2. **Not a Collection:** Map belongs to the framework but does **not extend** the Collection interface.
3. **Key rule:** Keys are **unique** and values may repeat. Putting an existing key **replaces** its old value.
4. **Entry:** Each pair is an object of `Map.Entry`, which has `getKey()` and `getValue()`.
5. **Need:** A value is found directly from its key, e.g. roll number to name, or word to meaning.
6. **Implementing classes:** **HashMap** (no order), **LinkedHashMap** (insertion order) and **TreeMap** (sorted by key).
7. **HashMap:** It uses a hash table. It allows one null key and many null values, and is not synchronized.
8. **Working:** `hashCode()` of the key decides the bucket and `equals()` finds the exact key inside it.
9. **Insertion:** `put(key, value)` adds a pair, `putAll(map)` adds all pairs, `putIfAbsent()` adds only if the key is missing.
10. **Searching:** `get(key)` returns the value or null. `containsKey()` and `containsValue()` return true or false.
11. **Updating and deletion:** `replace(key, value)` or `put()` changes the value. `remove(key)` deletes the pair.
12. **Traversal:** Use `keySet()` for keys, `values()` for values and **`entrySet()`** for both.
13. **Advantage and limitation:** Insertion and search are very fast, O(1), but the order is not guaranteed.
14. **Conclusion:** Map is the best choice for lookup tables such as student records, dictionaries and phone books.

**Program:**

```java
import java.util.*;

public class StudentMap {
    public static void main(String[] args) {
        Map<Integer, String> map = new HashMap<>();
        // insertion
        map.put(101, "Ravi");
        map.put(102, "Anu");
        map.put(103, "Kiran");
        System.out.println("Students: " + map);
        // searching
        if (map.containsKey(102))
            System.out.println("Roll 102: " + map.get(102));
        // updating
        map.replace(103, "Karthik");
        System.out.println("After update: " + map);
        // deletion
        map.remove(101);
        System.out.println("After deletion:");
        for (Map.Entry<Integer, String> e : map.entrySet())
            System.out.println(e.getKey() + " -> " + e.getValue());
    }
}
```

**Output:**

```text
Students: {101=Ravi, 102=Anu, 103=Kiran}
Roll 102: Anu
After update: {101=Ravi, 102=Anu, 103=Karthik}
After deletion:
102 -> Anu
103 -> Karthik
```

**L8. Explain the Vector and Stack classes. Develop Java programs demonstrating commonly used methods of both classes.**

<img src="images/oopj/u3_stack.png" alt="Stack operations" width="380">

*Fig: Stack operations*

1. **Definition of Vector:** Vector is a legacy class in `java.util` that works as a **growable array** of objects accessed by index.
2. **Declaration:** `class Vector<E> extends AbstractList<E> implements List<E>`.
3. **Synchronized:** All its methods are synchronized, so Vector is **thread-safe** but slower than ArrayList.
4. **Capacity:** The default capacity is **10** and it **doubles** when full.
5. **Constructors:** `Vector()`, `Vector(int size)`, `Vector(int size, int increment)` and `Vector(Collection c)`.
6. **Adding and reading:** `addElement(e)`, `insertElementAt(e, i)`, `elementAt(i)`, `firstElement()`, `lastElement()`.
7. **Removing and size:** `removeElement(e)`, `removeElementAt(i)`, `removeAllElements()`, `size()`, `capacity()`.
8. **Traversal of Vector:** Using for loop, Iterator or `elements()`, which returns an **Enumeration**.
9. **Definition of Stack:** Stack is a **subclass of Vector** that follows **LIFO** (Last In First Out) order.
10. **push() and pop():** `push(e)` inserts on the top. `pop()` removes and returns the top element.
11. **peek(), empty() and search():** `peek()` reads the top without removing, `empty()` checks for no elements, and `search(e)` gives the position from the top (top = 1) or -1.
12. **EmptyStackException:** It is thrown when `pop()` or `peek()` is called on an empty stack.
13. **Applications:** Vector is used in multithreaded programs. Stack is used in undo, the browser back button and expression evaluation.
14. **Conclusion:** Both are legacy synchronized classes. In new programs ArrayList and ArrayDeque are preferred for speed.

**Program 1 (Vector):**

```java
import java.util.*;

public class VectorDemo {
    public static void main(String[] args) {
        Vector<Integer> v = new Vector<>(3, 2);
        v.addElement(10);
        v.addElement(20);
        v.addElement(30);
        v.addElement(40);
        v.insertElementAt(15, 1);
        System.out.println("Vector: " + v);
        System.out.println("Size: " + v.size());
        System.out.println("Capacity: " + v.capacity());
        System.out.println("Element at 2: " + v.elementAt(2));
        v.removeElementAt(0);
        System.out.println("First: " + v.firstElement());
        System.out.println("Last: " + v.lastElement());
    }
}
```

**Output:**

```text
Vector: [10, 15, 20, 30, 40]
Size: 5
Capacity: 5
Element at 2: 20
First: 15
Last: 40
```

**Program 2 (Stack):**

```java
import java.util.*;

public class StackDemo {
    public static void main(String[] args) {
        Stack<String> s = new Stack<>();
        s.push("A");
        s.push("B");
        s.push("C");
        System.out.println("Stack: " + s);
        System.out.println("Top: " + s.peek());
        System.out.println("Popped: " + s.pop());
        System.out.println("After pop: " + s);
        System.out.println("Position of A: " + s.search("A"));
        System.out.println("Is empty? " + s.empty());
    }
}
```

**Output:**

```text
Stack: [A, B, C]
Top: C
Popped: C
After pop: [A, B]
Position of A: 2
Is empty? false
```

**L9. Explain Hashtable and Dictionary classes. Discuss their features and demonstrate key-value storage and retrieval using a suitable Java program.**

<img src="images/oopj/u3_hashtable.png" alt="Hashtable and Enumeration" width="380">

*Fig: Hashtable and Enumeration*

1. **Definition of Dictionary:** Dictionary is an **abstract legacy class** in `java.util` that stores **key-value pairs** like a Map.
2. **Declaration:** `public abstract class Dictionary<K,V> extends Object`. Being abstract, its object cannot be created.
3. **Methods of Dictionary:** `put(k, v)`, `get(k)`, `remove(k)`, `size()`, `isEmpty()`, `keys()` and `elements()`.
4. **Definition of Hashtable:** Hashtable is a class that **extends Dictionary** and implements **Map**. It stores pairs in a hash table.
5. **Declaration of Hashtable:** `class Hashtable<K,V> extends Dictionary<K,V> implements Map<K,V>, Cloneable, Serializable`.
6. **Working:** The `hashCode()` of the key gives the **bucket index** where the pair is stored. Two keys in one bucket (collision) are kept as a linked list (chaining).
7. **Capacity:** The default capacity is **11** and the load factor is 0.75. When it gets full, `rehash()` increases the size.
8. **Synchronized:** All methods are synchronized, so Hashtable is **thread-safe**.
9. **No null:** Neither key nor value can be null, otherwise `NullPointerException` occurs.
10. **Unique keys, no order:** Keys are unique, and the pairs are not kept in any fixed order.
11. **Other methods:** `containsKey(k)`, `contains(value)`, `clear()`, `clone()`.
12. **Traversal:** `keys()` returns an **Enumeration** of keys and `elements()` returns an Enumeration of values.
13. **Advantages and limitation:** Fast storage and retrieval with thread safety, but slower than HashMap due to synchronization.
14. **Conclusion:** Dictionary gives the rules and Hashtable is its implementation. Today HashMap is used in place of both.

**Program:**

```java
import java.util.*;

public class HashtableDemo {
    public static void main(String[] args) {
        Dictionary<Integer, String> d = new Hashtable<>();
        d.put(1, "Apple");
        d.put(2, "Mango");
        d.put(3, "Banana");
        System.out.println("Value of key 2: " + d.get(2));
        System.out.println("Size: " + d.size());

        Enumeration<Integer> e = d.keys();
        while (e.hasMoreElements()) {
            int key = e.nextElement();
            System.out.println(key + " = " + d.get(key));
        }
        System.out.println("Removed: " + d.remove(1));
        System.out.println("After remove: " + d);
    }
}
```

**Output:**

```text
Value of key 2: Mango
Size: 3
3 = Banana
2 = Mango
1 = Apple
Removed: Apple
After remove: {3=Banana, 2=Mango}
```

**L10. Explain the Enumeration interface. Develop a Java program to traverse elements of a Vector using Enumeration.**

1. **Definition:** Enumeration is a **legacy interface** in `java.util` used to read the elements of legacy collections **one by one**.
2. **Declaration:** `public interface Enumeration<E>`. It is available from JDK 1.0, before the Collection Framework.
3. **Classes using it:** **Vector, Stack, Hashtable, Dictionary, Properties**. StringTokenizer also implements it.
4. **hasMoreElements():** `boolean hasMoreElements()` returns true if more elements are present.
5. **nextElement():** `E nextElement()` returns the next element. It throws `NoSuchElementException` if there are none.
6. **Getting an object:** It is an interface, so we call `v.elements()` for a Vector, and `h.keys()` or `h.elements()` for a Hashtable.
7. **Syntax:** `Enumeration<String> e = v.elements();`
8. **Working:** The loop checks `hasMoreElements()` and reads with `nextElement()` until it returns false.
9. **Read only:** It has no remove method, so elements cannot be deleted while traversing.
10. **Not fail-fast:** It does not throw `ConcurrentModificationException` when the Vector is changed during traversal.
11. **Comparison with Iterator:** Iterator works with all collections, has short method names and supports `remove()`.
12. **Advantage:** It is simple and fast, and is needed to work with old (legacy) Java code.
13. **Limitations:** Works only with legacy classes, only forward, and method names are long.
14. **Conclusion:** Enumeration is the old cursor of Java. In new programs it is replaced by Iterator.

**Program:**

```java
import java.util.*;

public class EnumerationDemo {
    public static void main(String[] args) {
        Vector<String> v = new Vector<>();
        v.add("CSE");
        v.add("ECE");
        v.add("EEE");
        v.add("IT");

        Enumeration<String> e = v.elements();
        System.out.println("Elements of Vector:");
        while (e.hasMoreElements()) {
            System.out.println(e.nextElement());
        }
    }
}
```

**Output:**

```text
Elements of Vector:
CSE
ECE
EEE
IT
```

**L11. Explain the StringTokenizer class. Develop a Java program to split a sentence into tokens using different delimiters.**

<img src="images/oopj/u3_tokenizer.png" alt="StringTokenizer" width="380">

*Fig: StringTokenizer*

1. **Definition:** StringTokenizer is a class in `java.util` that breaks a string into small parts. Each part is called a **token**.
2. **Delimiter:** It is the character which separates the tokens, such as space, comma or colon. Delimiters are **not returned** by default.
3. **Declaration:** `public class StringTokenizer implements Enumeration<Object>`.
4. **Constructor 1:** `StringTokenizer(String str)` uses the default delimiters: space, tab, newline, carriage return and form feed.
5. **Constructor 2:** `StringTokenizer(String str, String delim)` uses the given delimiters. **Each character** in delim is a separate delimiter.
6. **Constructor 3:** `StringTokenizer(String str, String delim, boolean flag)`. If flag is **true**, the delimiters are also returned as tokens.
7. **hasMoreTokens():** Returns true if more tokens are available.
8. **nextToken():** Returns the next token. `nextToken(delim)` changes the delimiter while reading.
9. **countTokens():** Returns the number of tokens remaining.
10. **Enumeration methods:** `hasMoreElements()` and `nextElement()` also work. `nextElement()` returns an Object.
11. **Working:** It keeps the current position in the string, skips delimiters, and returns the characters up to the next delimiter.
12. **Applications:** Counting words, reading comma separated data and splitting dates like 15-08-2025.
13. **Limitation:** It is a legacy class with no regular expression support and it skips empty tokens. `split()` of String is preferred now.
14. **Conclusion:** StringTokenizer is a simple way to split a sentence into words.

**Program:**

```java
import java.util.*;

public class TokenizerDemo {
    public static void main(String[] args) {
        // default delimiter (space)
        StringTokenizer st1 = new StringTokenizer("Java is easy");
        System.out.println("Count: " + st1.countTokens());
        while (st1.hasMoreTokens())
            System.out.println(st1.nextToken());

        // many delimiters: comma, colon, dash
        StringTokenizer st2 = new StringTokenizer("Ravi,CSE:85-Pass", ",:-");
        while (st2.hasMoreTokens())
            System.out.print(st2.nextToken() + " ");
        System.out.println();

        // delimiters also returned as tokens
        StringTokenizer st3 = new StringTokenizer("10+20", "+", true);
        while (st3.hasMoreTokens())
            System.out.print("[" + st3.nextToken() + "]");
    }
}
```

**Output:**

```text
Count: 3
Java
is
easy
Ravi CSE 85 Pass 
[10][+][20]
```

**L12. Explain the Date and Calendar classes in Java. Develop a program to display the current date and time and retrieve individual date and time fields.**

<img src="images/oopj/u3_calendar.png" alt="Calendar and GregorianCalendar" width="380">

*Fig: Calendar and GregorianCalendar*

1. **Definition of Date:** Date is a class in `java.util` that represents a specific **instant of time** in milliseconds, counted from **1 January 1970, 00:00:00 GMT** (epoch).
2. **Constructors:** `Date()` gives the current date and time. `Date(long ms)` gives the date for the given milliseconds.
3. **Methods of Date:** `getTime()`, `setTime(ms)`, `before(d)`, `after(d)`, `compareTo(d)`, `equals(d)`, `toString()`.
4. **Limitation of Date:** Methods like `getYear()` and `getMonth()` are **deprecated**, so Calendar is used to read the fields.
5. **Formatting:** `SimpleDateFormat` of `java.text` prints a Date in the required pattern, e.g. `dd/MM/yyyy HH:mm:ss`.
6. **Pattern letters:** d = day, M = month, y = year, H = hour (0-23), h = hour (1-12), **m = minute**, s = second, a = AM/PM.
7. **Definition of Calendar:** Calendar is an **abstract class** in `java.util` with fields and methods to work with parts of a date.
8. **Creation:** Its object is created by `Calendar c = Calendar.getInstance();`, which holds the current date and time.
9. **get(field):** Reads one field, such as `Calendar.YEAR`, `MONTH`, `DATE`, `HOUR`, `MINUTE`, `SECOND`, `DAY_OF_WEEK`.
10. **Month and day values:** **MONTH starts from 0** (January = 0), so add 1 to display. DAY_OF_WEEK starts with Sunday = 1.
11. **set() and add():** `set(field, value)` changes a field and `add(field, n)` adds or subtracts time.
12. **Conversion:** `c.getTime()` converts Calendar to Date and `c.setTime(d)` converts Date to Calendar.
13. **Applications:** Showing date and time, bill dates, age calculation and log files.
14. **Conclusion:** Date stores a moment of time, while Calendar reads and changes its individual fields.

**Program:**

```java
import java.util.*;
import java.text.*;

public class DateCalendarDemo {
    public static void main(String[] args) {
        Date d = new Date();
        System.out.println("Date: " + d);
        SimpleDateFormat sf = new SimpleDateFormat("dd/MM/yyyy HH:mm:ss");
        System.out.println("Formatted: " + sf.format(d));

        Calendar c = Calendar.getInstance();
        System.out.println("Day: " + c.get(Calendar.DATE));
        System.out.println("Month: " + (c.get(Calendar.MONTH) + 1));
        System.out.println("Year: " + c.get(Calendar.YEAR));
        System.out.println("Hour: " + c.get(Calendar.HOUR_OF_DAY));
        System.out.println("Minute: " + c.get(Calendar.MINUTE));
        System.out.println("Second: " + c.get(Calendar.SECOND));
    }
}
```

**Output:** (shows the current date and time)

```text
Date: Fri Dec 11 19:05:21 IST 2026
Formatted: 11/12/2026 19:05:21
Day: 11
Month: 12
Year: 2026
Hour: 19
Minute: 5
Second: 21
```

**L13. Explain the GregorianCalendar class. Develop a Java program to display the current date, day, month and year and perform date modifications.**

<img src="images/oopj/u3_calendar.png" alt="Calendar and GregorianCalendar" width="380">

*Fig: Calendar and GregorianCalendar*

1. **Definition:** GregorianCalendar is a **concrete subclass of Calendar** in `java.util`. It implements the Gregorian calendar, the normal calendar used in the world.
2. **Declaration:** `public class GregorianCalendar extends Calendar`.
3. **Need:** Calendar is abstract, so its object cannot be created with `new`. GregorianCalendar objects can be created directly.
4. **Eras:** It has two eras, **BC** and **AD**, as constants of the class.
5. **Constructor 1:** `GregorianCalendar()` holds the current date and time.
6. **Constructor 2:** `GregorianCalendar(int year, int month, int day)` sets the given date. Hours, minutes and seconds may also be given.
7. **get(field):** Reads a field such as `Calendar.YEAR`, `MONTH`, `DATE`, `DAY_OF_WEEK`.
8. **Month from 0:** January is **0** and December is 11, so 1 is added while displaying. DAY_OF_WEEK of Sunday is 1.
9. **set(field, value):** Changes one field, e.g. `g.set(Calendar.YEAR, 2030)`.
10. **add(field, amount):** Adds or subtracts time and adjusts the other fields also. 31 January + 1 day becomes 1 February.
11. **roll(field, amount):** Changes only that field **without changing** the larger fields.
12. **isLeapYear(year):** Returns true for a leap year. This is the special method of GregorianCalendar.
13. **Applications:** Due dates, age calculation, calendars and exam schedules.
14. **Conclusion:** GregorianCalendar is the ready-to-use form of Calendar for displaying and modifying dates.

**Program:**

```java
import java.util.*;

public class GregorianDemo {
    static void show(GregorianCalendar g) {
        System.out.println(g.get(Calendar.DATE) + "/"
            + (g.get(Calendar.MONTH) + 1) + "/" + g.get(Calendar.YEAR));
    }
    public static void main(String[] args) {
        GregorianCalendar g = new GregorianCalendar();
        System.out.print("Current date: ");
        show(g);
        System.out.println("Day of week: " + g.get(Calendar.DAY_OF_WEEK));
        System.out.println("Day: " + g.get(Calendar.DATE));
        System.out.println("Month: " + (g.get(Calendar.MONTH) + 1));
        System.out.println("Year: " + g.get(Calendar.YEAR));
        System.out.println("Leap year? "
            + g.isLeapYear(g.get(Calendar.YEAR)));

        g.add(Calendar.DATE, 10);
        System.out.print("After adding 10 days: ");
        show(g);
        g.add(Calendar.MONTH, -2);
        System.out.print("After subtracting 2 months: ");
        show(g);
        g.set(Calendar.YEAR, 2030);
        System.out.print("After setting year 2030: ");
        show(g);
    }
}
```

**Output:** (depends on the current date)

```text
Current date: 11/12/2026
Day of week: 6
Day: 11
Month: 12
Year: 2026
Leap year? false
After adding 10 days: 21/12/2026
After subtracting 2 months: 21/10/2026
After setting year 2030: 21/10/2030
```

**L14. Explain the Scanner class. Develop a Java program to accept different types of input from the user and process the values.**

1. **Definition:** Scanner is a class in `java.util` used to **read input** of different types from the keyboard, a file or a string. It was added in JDK 1.5.
2. **Declaration:** `public final class Scanner implements Iterator<String>, Closeable`.
3. **Need:** `System.in` reads only bytes. Scanner converts the input directly into int, double, String and so on.
4. **Keyboard input:** `Scanner sc = new Scanner(System.in);`
5. **File and string input:** `new Scanner(new File("a.txt"))` reads a file and `new Scanner("10 20")` reads a string.
6. **Working:** Scanner breaks the input into **tokens** separated by white space, and methods like `nextInt()` read one token at a time.
7. **Number methods:** `nextInt()`, `nextLong()`, `nextFloat()`, `nextDouble()`, and `nextBoolean()` for true/false.
8. **String methods:** `next()` reads **one word** and `nextLine()` reads the **whole line**. For a character use `next().charAt(0)`.
9. **Checking methods:** `hasNext()`, `hasNextInt()`, `hasNextLine()` check the input before reading.
10. **Newline problem:** After `nextInt()`, the Enter key remains unread. So an extra `nextLine()` is needed before reading a line.
11. **Exceptions:** `InputMismatchException` for wrong type of input and `NoSuchElementException` when there is no input.
12. **Delimiter and closing:** `useDelimiter(",")` changes the separator and `close()` releases the resource.
13. **Advantage and limitation:** Very easy to use for all types, but slower than BufferedReader for large input.
14. **Conclusion:** Scanner is the simplest class to take user input in Java programs.

**Program:**

```java
import java.util.*;

public class ScannerDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter full name: ");
        String name = sc.nextLine();
        System.out.print("Enter section: ");
        char section = sc.next().charAt(0);
        System.out.print("Enter marks in 2 subjects: ");
        int m1 = sc.nextInt();
        int m2 = sc.nextInt();
        System.out.print("Enter fee: ");
        double fee = sc.nextDouble();

        double avg = (m1 + m2) / 2.0;
        System.out.println("Name: " + name + ", Section: " + section);
        System.out.println("Average: " + avg);
        System.out.println("Result: " + (avg >= 40 ? "Pass" : "Fail"));
        System.out.println("Fee with 10% discount: " + (fee - fee / 10));
        sc.close();
    }
}
```

**Output:**

```text
Enter full name: Ravi Kumar
Enter section: A
Enter marks in 2 subjects: 80 75
Enter fee: 50000
Name: Ravi Kumar, Section: A
Average: 77.5
Result: Pass
Fee with 10% discount: 45000.0
```

**L15. Explain Java I/O architecture. Discuss Java I/O classes and interfaces with a suitable classification.**

<img src="images/oopj/u3_io_hierarchy.png" alt="java.io stream hierarchy" width="380">

*Fig: java.io stream hierarchy*

1. **Definition:** Java I/O (Input/Output) is used to **read data** from a source and **write data** to a destination. Its classes are in the `java.io` package.
2. **Stream:** A stream is a **sequence of data** flowing between the program and a device such as keyboard, file, network or screen.
3. **Architecture:** Source → **Input stream** → Java program → **Output stream** → Destination.
4. **Need:** Variables are lost when the program ends, so data is stored permanently in files. The same methods work for every device.
5. **Standard streams:** `System.in` (keyboard input), `System.out` (screen output) and `System.err` (error output).
6. **Classification:** By direction, streams are **input** or **output**. By data, they are **byte streams** or **character streams**.
7. **Byte streams:** They handle 8-bit bytes. Base classes are **InputStream** and **OutputStream**, used for images, audio and all binary files.
8. **Byte classes:** FileInputStream, BufferedInputStream, DataInputStream, ObjectInputStream and the matching output classes, plus PrintStream.
9. **Character streams:** They handle 16-bit Unicode characters. Base classes are **Reader** and **Writer**, used for text files.
10. **Character classes:** FileReader, BufferedReader, InputStreamReader, FileWriter, BufferedWriter, PrintWriter.
11. **File classes:** `File` handles the name and properties of a file, and `RandomAccessFile` reads or writes at any position.
12. **Interfaces:** **Serializable** (marker), **Closeable** (close), **Flushable** (flush), **DataInput/DataOutput**, **ObjectInput/ObjectOutput**, **FilenameFilter**.
13. **Exceptions:** I/O methods throw **checked** exceptions `IOException` and `FileNotFoundException`, so try-catch or throws is a must.
14. **Conclusion:** Programs open a stream, read or write, and close it. Buffered classes make this faster.

| Category | Input classes | Output classes |
|---|---|---|
| Byte, base | InputStream | OutputStream |
| Byte, file | FileInputStream | FileOutputStream |
| Byte, buffered | BufferedInputStream | BufferedOutputStream |
| Byte, primitive data | DataInputStream | DataOutputStream |
| Byte, object | ObjectInputStream | ObjectOutputStream |
| Char, base | Reader | Writer |
| Char, file | FileReader | FileWriter |
| Char, buffered | BufferedReader | BufferedWriter |

**L16. Explain the File class in Java. Develop a program to create a file, check its existence, display file properties, rename the file and delete it.**

<img src="images/oopj/u3_file.png" alt="File class methods" width="380">

*Fig: File class methods*

1. **Definition:** File is a class in `java.io` that represents the **name and path** of a file or directory.
2. **Important point:** File does **not read or write** the data in the file. Streams are used for that.
3. **Object and file:** `new File("a.txt")` only creates an object. The real file on disk is made by `createNewFile()`.
4. **Constructors:** `File(String path)`, `File(String parent, String child)` and `File(File parent, String child)`.
5. **Creating:** `createNewFile()` makes a new file and returns **false** if it already exists. `mkdir()` makes a folder and `mkdirs()` makes nested folders.
6. **Checking:** `exists()`, `isFile()` and `isDirectory()` return true or false.
7. **Name and path:** `getName()`, `getPath()`, `getAbsolutePath()`, `getParent()`.
8. **Properties:** `length()` gives the size in **bytes**. `lastModified()` gives the last changed time in milliseconds.
9. **Permissions:** `canRead()`, `canWrite()`, `canExecute()` and `setReadOnly()`.
10. **Renaming:** `renameTo(File newName)` returns true if the file is renamed.
11. **Deleting:** `delete()` removes a file or an **empty** folder and returns true on success.
12. **Listing:** `list()` and `listFiles()` give the contents of a folder.
13. **Exception:** `createNewFile()` throws the checked exception `IOException`, so it must be handled.
14. **Conclusion:** File is used for file management, such as checking if a file exists before opening a stream.

**Program:**

```java
import java.io.*;

public class FileDemo {
    public static void main(String[] args) throws IOException {
        File f = new File("student.txt");
        if (f.createNewFile())
            System.out.println("File created");
        else
            System.out.println("File already exists");

        if (f.exists()) {
            System.out.println("Name: " + f.getName());
            System.out.println("Path: " + f.getPath());
            System.out.println("Size: " + f.length() + " bytes");
            System.out.println("Can read: " + f.canRead());
            System.out.println("Can write: " + f.canWrite());
            System.out.println("Is file: " + f.isFile());
        }
        File f2 = new File("marks.txt");
        if (f.renameTo(f2))
            System.out.println("Renamed to " + f2.getName());
        if (f2.delete())
            System.out.println("File deleted");
    }
}
```

**Output:**

```text
File created
Name: student.txt
Path: student.txt
Size: 0 bytes
Can read: true
Can write: true
Is file: true
Renamed to marks.txt
File deleted
```

**L17. Explain byte stream classes in Java. Develop programs using FileInputStream and FileOutputStream to read and write data.**

<img src="images/oopj/u3_io_hierarchy.png" alt="java.io stream hierarchy" width="380">

*Fig: java.io stream hierarchy*

1. **Definition:** Byte streams read and write data **one byte (8 bits)** at a time. They are in the `java.io` package.
2. **Need:** Images, audio, video and class files are made of raw bytes. Byte streams copy them without any change.
3. **Base classes:** **InputStream** (reading) and **OutputStream** (writing) are the two abstract base classes.
4. **Methods of InputStream:** `read()` returns one byte as int and **-1 at the end of file**. `read(byte[])`, `available()`, `skip()` and `close()` are others.
5. **Methods of OutputStream:** `write(int)`, `write(byte[])`, `flush()` and `close()`.
6. **FileInputStream:** Reads bytes from a file. It throws `FileNotFoundException` if the file does not exist.
7. **FileOutputStream:** Writes bytes to a file. It **creates** the file if it is absent and **overwrites** if present.
8. **Append mode:** `new FileOutputStream("a.txt", true)` adds data at the end of the file.
9. **Buffered streams:** BufferedInputStream and BufferedOutputStream use a buffer, so they are faster.
10. **Data and Object streams:** DataInputStream/DataOutputStream handle primitive types. ObjectInputStream/ObjectOutputStream handle objects.
11. **Steps:** Open the stream, read or write in a loop until -1, and then **close** the stream.
12. **Exception:** The read and write methods throw `IOException` (checked), so use try-catch or throws.
13. **Limitation:** They are not suitable for Unicode text, because one character may need more than one byte.
14. **Conclusion:** Byte streams are the basic streams of Java and can handle any type of file.

**Program 1 (writing with FileOutputStream):**

```java
import java.io.*;

public class ByteWrite {
    public static void main(String[] args) throws IOException {
        FileOutputStream fout = new FileOutputStream("data.txt");
        String s = "Welcome to Java";
        byte[] b = s.getBytes();     // string to bytes
        fout.write(b);
        fout.close();
        System.out.println("Data written to file");
    }
}
```

**Output:**

```text
Data written to file
```

**Program 2 (reading with FileInputStream):**

```java
import java.io.*;

public class ByteRead {
    public static void main(String[] args) throws IOException {
        FileInputStream fin = new FileInputStream("data.txt");
        int i;
        while ((i = fin.read()) != -1) {
            System.out.print((char) i);
        }
        fin.close();
    }
}
```

**Output:**

```text
Welcome to Java
```

**L18. Explain character stream classes in Java. Develop programs using FileReader and FileWriter to read and write text files.**

<img src="images/oopj/u3_io_hierarchy.png" alt="java.io stream hierarchy" width="380">

*Fig: java.io stream hierarchy*

1. **Definition:** Character streams read and write data **one character (16-bit Unicode)** at a time. They are in the `java.io` package.
2. **Need:** Byte streams cannot handle all Unicode letters such as Telugu or Hindi properly. Character streams convert bytes to characters automatically.
3. **Base classes:** **Reader** (reading) and **Writer** (writing) are the two abstract base classes.
4. **Methods of Reader:** `read()` returns one character as int and **-1 at the end of file**. `read(char[])`, `ready()` and `close()` are others.
5. **Methods of Writer:** `write(int)`, `write(String)`, `append()`, `flush()` and `close()`.
6. **FileReader:** Reads characters from a text file: `new FileReader("a.txt")`. It throws `FileNotFoundException` if the file is absent.
7. **FileWriter:** Writes characters to a text file. It creates the file if absent and **overwrites** if present.
8. **Append mode:** `new FileWriter("a.txt", true)` adds text at the end of the file.
9. **Buffered classes:** **BufferedReader** gives `readLine()` to read a full line. **BufferedWriter** gives `newLine()`.
10. **Bridge classes:** **InputStreamReader** and **OutputStreamWriter** convert byte streams to character streams.
11. **PrintWriter:** Gives `print()` and `println()` to write text easily.
12. **Closing:** FileWriter data goes to the file only after `flush()` or `close()`, so the stream must be closed.
13. **Limitation:** They are only for text. Using them on an image spoils the file.
14. **Conclusion:** Character streams are the best choice for text files, as they support all languages.

**Program 1 (writing with FileWriter):**

```java
import java.io.*;

public class CharWrite {
    public static void main(String[] args) throws IOException {
        FileWriter fw = new FileWriter("notes.txt");
        fw.write("Java is simple.\n");
        fw.write("Java is secure.\n");
        fw.close();
        System.out.println("Text written to file");
    }
}
```

**Output:**

```text
Text written to file
```

**Program 2 (reading with FileReader):**

```java
import java.io.*;

public class CharRead {
    public static void main(String[] args) throws IOException {
        FileReader fr = new FileReader("notes.txt");
        int ch;
        while ((ch = fr.read()) != -1) {
            System.out.print((char) ch);
        }
        fr.close();
    }
}
```

**Output:**

```text
Java is simple.
Java is secure.
```

**L19. Differentiate between byte streams and character streams. Explain commonly used input and output stream classes with suitable examples.**

<img src="images/oopj/u3_byte_char.png" alt="Byte stream and character stream" width="380">

*Fig: Byte stream and character stream*

1. **Definition:** A **byte stream** transfers data as 8-bit bytes. A **character stream** transfers data as 16-bit Unicode characters.
2. **Base classes:** Byte streams come from **InputStream/OutputStream**. Character streams come from **Reader/Writer**.
3. **Usage:** Byte streams are used for binary files (image, audio, video). Character streams are used for text files.
4. **Conversion:** Byte streams move data without change, while character streams convert between bytes and characters using a character set.
5. **FileInputStream and FileOutputStream:** Read and write the **bytes** of a file, e.g. copying a photo.
6. **BufferedInputStream and BufferedOutputStream:** Use a memory buffer to reduce disk access, so they are faster.
7. **DataInputStream and DataOutputStream:** Read and write primitive types with `readInt()`, `writeInt()`, `readDouble()`.
8. **ObjectInputStream and ObjectOutputStream:** Read and write whole **objects** (serialization).
9. **FileReader and FileWriter:** Read and write the **characters** of a text file.
10. **BufferedReader and BufferedWriter:** Give `readLine()` and `newLine()` for fast line-by-line work.
11. **InputStreamReader and OutputStreamWriter:** Act as a **bridge** between byte and character streams, e.g. for keyboard input.
12. **PrintWriter:** Writes formatted text with `println()`. `System.out` is a PrintStream, which is a byte stream.
13. **Common points:** In both, `read()` returns **-1** at the end, `IOException` must be handled and the stream must be closed.
14. **Conclusion:** Choose character streams for text and byte streams for everything else.

| Point | Byte stream | Character stream |
|---|---|---|
| Data unit | 8-bit byte | 16-bit character |
| Base classes | InputStream, OutputStream | Reader, Writer |
| Class names end in | Stream | Reader or Writer |
| Used for | Images, audio, video | Text files |
| Unicode | No conversion | Converts automatically |
| Read full line | Not available directly | `readLine()` in BufferedReader |
| Example | FileInputStream | FileReader |

**Program:** (byte stream writes the file, character stream reads it)

```java
import java.io.*;

public class StreamDemo {
    public static void main(String[] args) throws IOException {
        // byte stream
        FileOutputStream fout = new FileOutputStream("test.txt");
        fout.write("Hello Java\nHello OU".getBytes());
        fout.close();

        FileInputStream fin = new FileInputStream("test.txt");
        System.out.println("First byte: " + fin.read());
        fin.close();

        // character stream
        BufferedReader br = new BufferedReader(new FileReader("test.txt"));
        String line;
        while ((line = br.readLine()) != null)
            System.out.println("Line: " + line);
        br.close();
    }
}
```

**Output:**

```text
First byte: 72
Line: Hello Java
Line: Hello OU
```

**L20. Explain serialization and deserialization in Java. Develop a program to serialize an object into a file and retrieve the object using deserialization.**

<img src="images/oopj/u3_serialization.png" alt="Serialization and deserialization" width="380">

*Fig: Serialization and deserialization*

1. **Definition:** **Serialization** is the process of converting the state of an object into a **byte stream**.
2. **Deserialization:** It is the reverse process of getting the **object back** from the byte stream.
3. **Need:** Objects are lost when the program ends. Serialization stores them permanently in a file or sends them over a network.
4. **Serializable interface:** The class must implement `java.io.Serializable`. It is a **marker interface** with no methods.
5. **If not implemented:** `writeObject()` throws `NotSerializableException`.
6. **ObjectOutputStream:** Its method **`writeObject(obj)`** converts the object to bytes and writes it.
7. **ObjectInputStream:** Its method **`readObject()`** reads the bytes and returns an `Object`, so **type casting** is needed.
8. **Steps to serialize:** Create a FileOutputStream, wrap it in an ObjectOutputStream, call `writeObject()`, then close.
9. **Steps to deserialize:** Create a FileInputStream, wrap it in an ObjectInputStream, call `readObject()` with a cast, then close.
10. **transient keyword:** A **transient** variable is not saved, e.g. a password. After reading, it gets its default value (null or 0).
11. **static variables:** They belong to the class, so they are also **not serialized**.
12. **serialVersionUID:** It is a version number of the class. If it does not match while reading, `InvalidClassException` occurs.
13. **Exceptions:** `IOException`, and `ClassNotFoundException` in `readObject()`, must be handled.
14. **Conclusion:** Serialization is used in saving game state, HTTP sessions and Remote Method Invocation (RMI).

**Program:**

```java
import java.io.*;

class Student implements Serializable {
    int rollNo;
    String name;
    transient String password;

    Student(int r, String n, String p) {
        rollNo = r;
        name = n;
        password = p;
    }
}

public class SerializeDemo {
    public static void main(String[] args) throws Exception {
        Student s1 = new Student(101, "Ravi", "abc123");
        // serialization
        ObjectOutputStream out = new ObjectOutputStream(
                new FileOutputStream("student.ser"));
        out.writeObject(s1);
        out.close();
        System.out.println("Object saved");

        // deserialization
        ObjectInputStream in = new ObjectInputStream(
                new FileInputStream("student.ser"));
        Student s2 = (Student) in.readObject();
        in.close();
        System.out.println("Roll No: " + s2.rollNo);
        System.out.println("Name: " + s2.name);
        System.out.println("Password: " + s2.password);
    }
}
```

**Output:**

```text
Object saved
Roll No: 101
Name: Ravi
Password: null
```

## Unit 4 — AWT, Event Handling and JDBC

### Unit 4 — Short Answers

**S1. What is AWT? List any four commonly used AWT components.**

1. **AWT (Abstract Window Toolkit)** is a Java class library, in package `java.awt`, used to develop GUI applications.
2. AWT components are **heavyweight and platform dependent**, because each one uses a native component of the operating system.
3. **Four common components:** Label, Button, TextField and Checkbox.

**S2. Explain the AWT class hierarchy.**

1. The AWT class hierarchy is the inheritance tree of GUI classes, starting from `Object` and then `Component`.
2. **Component** has controls such as Button, Label, TextField, Checkbox, Choice and List, and also **Container**, as subclasses.
3. **Container** has two main subclasses: **Panel** (parent of Applet) and **Window**.
4. **Window** has two subclasses: **Frame** (window with title bar) and **Dialog** (pop-up window).

**S3. What is the purpose of the Component class in AWT?**

1. `Component` is the **abstract superclass** of all AWT GUI elements; it represents an object displayed on the screen that interacts with the user.
2. It provides **common properties** such as size, position, colour, font and visibility.
3. It provides **common methods** such as `setSize()`, `setVisible()`, `setBackground()`, `repaint()` and `paint()`.
4. It provides **event registration methods** such as `addMouseListener()` and `addKeyListener()`.

**S4. What is MVC architecture? Explain its three components.**

1. **MVC (Model-View-Controller)** is a design pattern that divides an application into three separate parts: data, display and user interaction.
2. **Model** stores the data, state and business logic, for example whether a checkbox is checked.
3. **View** displays the model's data on the screen, for example drawing the checkbox with a tick.
4. **Controller** receives user input such as a click and updates the model, after which the view is refreshed.

**S5. What is an applet? List the basic features of an applet.**

1. An **applet** is a small Java program embedded in an HTML page that runs inside a browser or the appletviewer.
2. It extends `java.applet.Applet` and has **no main() method**; the browser calls its life cycle methods.
3. It is **event driven** and shows output using `paint(Graphics g)`.
4. It runs in a **sandbox**, so it cannot access files of the client machine.

**S6. Explain the life cycle methods of an applet.**

1. **init()** is called once when the applet is first loaded, to initialise it.
2. **start()** is called after init() and each time the user returns to the page; **paint()** then draws the output.
3. **stop()** is called when the user leaves the page, to pause the applet.
4. **destroy()** is called once when the applet is removed from memory, to release resources.

**S7. What is the purpose of the init() and start() methods in an applet?**

1. **init()** is the first method called; it initialises variables, creates components and sets colours.
2. **start()** is called after init() to start or resume the applet's work, such as threads and animation.
3. init() runs **only once**, but start() runs **every time** the user returns to the applet page.

**S8. What is the Delegation Event Model in Java?**

1. The **Delegation Event Model** is the event handling mechanism (from Java 1.1) in which a **source** generates an event and sends it to one or more registered **listeners**.
2. Its three parts are the **event source, event object and event listener**.
3. The listener must be registered using `addTypeListener()`, for example `b.addActionListener(this);`.
4. **Advantage:** event-processing logic is separated from user interface logic.

**S9. What is an event source? Give two examples.**

1. An **event source** is an object that generates an event when its state changes; usually it is a GUI component.
2. It registers listeners using methods of the form `addTypeListener(TypeListener el)`.
3. **Examples:** a Button generates ActionEvent and a Checkbox generates ItemEvent.

**S10. What is an event listener? Give two examples.**

1. An **event listener** is an object that is notified when an event occurs and then processes that event.
2. It must be **registered** with a source and must **implement** the methods of a listener interface.
3. **Examples:** ActionListener (button click) and MouseListener (mouse actions).

**S11. Differentiate between ActionEvent and MouseEvent.**

| ActionEvent | MouseEvent |
|---|---|
| Generated when a button is pressed, a list item is double-clicked or a menu item is selected | Generated when the mouse is clicked, pressed, released, entered, exited, moved or dragged |
| Handled by ActionListener | Handled by MouseListener and MouseMotionListener |
| One method: `actionPerformed()` | Seven methods: five in MouseListener and two in MouseMotionListener |
| Important method: `getActionCommand()` | Important methods: `getX()`, `getY()` |

**S12. What is the purpose of the ActionListener interface?**

1. **ActionListener** is an interface in `java.awt.event` used to receive and process action events.
2. It is used with **Button, MenuItem, List and TextField** (Enter key).
3. It has only one method: `void actionPerformed(ActionEvent ae)`.

```java
// syntax
b.addActionListener(this);
public void actionPerformed(ActionEvent ae) {
    tf.setText("Button clicked");
}
```

**S13. List any four event listener interfaces available in Java.**

1. **ActionListener** handles button clicks using `actionPerformed()`.
2. **ItemListener** handles checkbox and choice selection using `itemStateChanged()`.
3. **KeyListener** handles keyboard input using `keyPressed()`, `keyReleased()` and `keyTyped()`.
4. **WindowListener** handles window events using methods such as `windowClosing()`.

**S14. What are mouse events? Mention the methods of MouseListener.**

1. **Mouse events** are objects of class `MouseEvent`, generated when the user clicks, presses, releases or moves the mouse on a component.
2. **MouseListener has five methods:** `mouseClicked()`, `mousePressed()`, `mouseReleased()`, `mouseEntered()` and `mouseExited()`.
3. Each method takes a `MouseEvent` argument, and `getX()`, `getY()` give the mouse position.

**S15. What are keyboard events? Differentiate between KeyPressed and KeyReleased.**

1. **Keyboard events** are objects of class `KeyEvent`, generated when the user presses, releases or types a key.
2. They are handled by **KeyListener**, which has `keyPressed()`, `keyReleased()` and `keyTyped()`.
3. The two events differ as follows:

| KeyPressed | KeyReleased |
|---|---|
| Occurs when a key is pushed down | Occurs when the key is let go |
| Calls `keyPressed(KeyEvent ke)` | Calls `keyReleased(KeyEvent ke)` |
| Repeats while the key is held down | Occurs once per key |
| Constant: `KEY_PRESSED` | Constant: `KEY_RELEASED` |

**S16. What is an adapter class? Why is it used in event handling?**

1. An **adapter class** is a class that provides an empty implementation of all methods of a listener interface.
2. It is used so that we **override only the required methods** instead of writing all of them, which makes code short.
3. **Examples:** MouseAdapter, KeyAdapter and WindowAdapter.

```java
// syntax
f.addWindowListener(new WindowAdapter() {
    public void windowClosing(WindowEvent we) {
        System.exit(0);
    }
});
```

**S17. What is JDBC? Mention its advantages.**

1. **JDBC (Java Database Connectivity)** is a standard Java API, in package `java.sql`, used to connect Java programs to databases and execute SQL.
2. **Platform independent:** the same program runs on Windows, Linux and macOS.
3. **Database independent:** MySQL, Oracle and others can be used by changing only the driver and URL.
4. It supports **all SQL operations**, transactions and stored procedures.

**S18. List the different types of JDBC drivers.**

1. **Type 1:** JDBC-ODBC bridge driver.
2. **Type 2:** Native-API driver (partly Java).
3. **Type 3:** Network Protocol driver (pure Java, uses middleware).
4. **Type 4:** Thin driver (pure Java, talks directly to the database); it is the fastest and most used.

**S19. What are the main components of JDBC architecture?**

1. JDBC architecture is the layered structure through which a Java application reaches a database; its layers are the **JDBC API** and the **JDBC Driver API**.
2. **DriverManager** manages the drivers, and **Driver** communicates with the database.
3. **Connection** represents a session, and **Statement** sends SQL to the database.
4. **ResultSet** holds the rows returned, and **SQLException** reports database errors.

**S20. What are CRUD operations? Explain their significance in database applications.**

1. **CRUD** stands for **Create, Read, Update and Delete**, the four basic operations on database records.
2. They are done with the SQL commands **INSERT, SELECT, UPDATE and DELETE**.
3. In JDBC, `executeQuery()` is used for Read and `executeUpdate()` for the other three.
4. **Significance:** every database application, such as banking or student records, stores and maintains its data using these operations.

### Unit 4 — Long Answers

**L1. Explain the AWT class hierarchy in Java with a neat diagram. Discuss the roles of Component, Container, Window, Frame, Panel and commonly used AWT controls.**

<img src="images/oopj/awt_hierarchy.png" alt="AWT class hierarchy" width="380">

*Fig: AWT class hierarchy*

1. **Definition:** AWT (Abstract Window Toolkit) is a Java class library, in package `java.awt`, used to develop GUI applications.
2. **Need:** Console programs only read and print text. AWT gives windows, buttons and text boxes so that the user can interact easily.
3. **Hierarchy:** `Object` is the root and `Component` is its subclass. `Component` has the controls and `Container` as subclasses; `Container` has `Panel` and `Window`.
4. **Component:** It is the abstract superclass of all GUI elements displayed on the screen. It gives common methods like `setSize()`, `setVisible()`, `setBackground()` and `repaint()`.
5. **Container:** It is a subclass of Component that can hold other components. It has `add()`, `remove()` and `setLayout()`, and positions its components using a layout manager.
6. **Window:** It is a top-level container without border, title bar or menu bar. We normally use its subclasses Frame and Dialog.
7. **Frame:** It is a subclass of Window having title bar, border, menu bar and resizing facility. It is hidden by default, so `setVisible(true)` must be called.
8. **Panel:** It is a subclass of Container without title bar, menu bar or border. It groups components inside a Frame, and it is the superclass of Applet.
9. **Dialog:** It is a subclass of Window used as a pop-up window to show messages or take input.
10. **Text controls:** `Label` displays fixed text, `TextField` accepts one line of text and `TextArea` accepts many lines.
11. **Selection controls:** `Button` performs an action, `Checkbox` is an on/off option, `Choice` is a drop-down list and `List` shows many items.
12. **Layout managers:** A container arranges its controls automatically. Frame uses BorderLayout by default and Panel uses FlowLayout.
13. **Limitation:** AWT components are heavyweight and platform dependent, so their look changes with the operating system; Swing overcomes this.
14. **Conclusion:** Thus every AWT screen is built by adding controls to a Panel or Frame, all derived from Component.

**Program:**

```java
import java.awt.*;

public class AwtDemo {
    public static void main(String[] args) {
        Frame f = new Frame("AWT Demo");
        Panel p = new Panel();
        p.add(new Label("Name:"));
        p.add(new TextField(15));
        p.add(new Checkbox("Java"));
        p.add(new Button("Submit"));
        f.add(p);
        f.setSize(400, 150);
        f.setVisible(true);
    }
}
```

**Output:**

```text
A window titled "AWT Demo" opens with a label, text field, checkbox and Submit button.
```

**L2. Explain MVC architecture in Java. Discuss the Model, View and Controller components with a suitable real-time application example.**

<img src="images/oopj/mvc_architecture.png" alt="MVC architecture" width="380">

*Fig: MVC architecture*

1. **Definition:** MVC (Model-View-Controller) is a design pattern that divides an application into three parts: Model (data), View (display) and Controller (user input).
2. **Need:** If data, screen and input code are mixed in one class, a small change disturbs everything. MVC keeps them separate.
3. **Model:** It stores the data, state and business logic. It does not know how the data is displayed.
4. **View:** It decides how the data looks on the screen. It reads data from the model and shows it to the user.
5. **Controller:** It decides how the application reacts to user input such as a click or key press. It updates the model and then refreshes the view.
6. **Working:** The user gives input to the controller, the controller updates the model, and the view displays the changed model to the user.
7. **GUI example:** In a checkbox, the model stores checked or unchecked, the view draws the tick mark, and the controller handles the mouse click.
8. **Real-time example:** In a student result system, the Model is the student's marks in the database, the View is the result page, and the Controller is the servlet that accepts the roll number.
9. **Web mapping:** In Java web applications, a Java class or JDBC code is the Model, JSP or HTML is the View and a Servlet is the Controller.
10. **Swing and MVC:** Swing uses a modified form called Model-Delegate, where View and Controller are combined into one UI delegate.
11. **Multiple views:** The same model can be shown in many ways, for example the same marks as a table and as a chart.
12. **Advantages:** It gives easy maintenance, reusable code, easier testing, and team members can work on different parts in parallel.
13. **Limitation:** It needs more classes, so it is complex for very small programs.
14. **Conclusion:** Thus MVC separates data, display and control, which makes large applications easy to build and modify.

**Program:**

```java
class Student {                              // Model
    String name;
    int marks;
}

class StudentView {                          // View
    void show(String name, int marks) {
        System.out.println("Name: " + name + ", Marks: " + marks);
    }
}

class StudentController {                    // Controller
    Student s;
    StudentView v;
    StudentController(Student s, StudentView v) {
        this.s = s;
        this.v = v;
    }
    void setMarks(int m) { s.marks = m; }
    void updateView() { v.show(s.name, s.marks); }
}

public class MvcDemo {
    public static void main(String[] args) {
        Student s = new Student();
        s.name = "Ravi";
        s.marks = 75;
        StudentController c = new StudentController(s, new StudentView());
        c.updateView();
        c.setMarks(90);
        c.updateView();
    }
}
```

**Output:**

```text
Name: Ravi, Marks: 75
Name: Ravi, Marks: 90
```

**L3. Explain the concept of applets in Java. Discuss applet basics, architecture, skeleton and the life cycle methods with a suitable program.**

<img src="images/oopj/u4_applet_life_cycle.png" alt="Applet life cycle" width="380">

*Fig: Applet life cycle*

1. **Definition:** An applet is a small Java program embedded in an HTML page that runs inside a Java-enabled browser or the appletviewer tool.
2. **Basics:** An applet extends `java.applet.Applet` and has no `main()` method. The browser creates its object and calls its methods.
3. **Hierarchy:** Object → Component → Container → Panel → Applet. So an applet is a kind of Panel and can hold AWT controls.
4. **Types:** A local applet is stored on the same computer, and a remote applet is downloaded from a server through the Internet.
5. **Architecture:** An applet is a window-based, event-driven program. It waits until an event occurs, handles it, and quickly returns control to the AWT.
6. **User interaction:** The user starts the interaction by a mouse click or key press, and this reaches the applet as an event. Long tasks need a separate thread.
7. **Skeleton:** The basic structure of an applet has `init()`, `start()`, `stop()` and `destroy()` from the Applet class, and `paint()` from the Component class.
8. **init():** It is called once when the applet is loaded. It initialises variables, components and colours.
9. **start():** It is called after `init()` and each time the user returns to the page. It starts or resumes threads.
10. **paint(Graphics g):** It is called after `start()` and whenever the applet must be redrawn. It draws output using `g.drawString()`.
11. **stop():** It is called when the user leaves the page, to pause threads and animation.
12. **destroy():** It is called once when the applet is removed from memory, to release resources.
13. **Security:** Applets run in a sandbox; they cannot read or write client files and can connect only to their own server.
14. **Conclusion:** Thus the browser controls an applet through its life cycle methods. Applets are now deprecated (Java 9) and not run by modern browsers.

**Program:**

```java
import java.applet.Applet;
import java.awt.*;
/* <applet code="AppletSkel" width=300 height=150></applet> */

public class AppletSkel extends Applet {
    String msg = "";

    public void init() {
        setBackground(Color.yellow);
        msg = "init() ";
    }
    public void start() {
        msg = msg + "start() ";
    }
    public void paint(Graphics g) {
        g.drawString(msg + "paint()", 20, 40);
    }
    public void stop() {
        System.out.println("stop() called");
    }
    public void destroy() {
        System.out.println("destroy() called");
    }
}
```

**Output:**

```text
The yellow applet window shows:  init() start() paint()
On closing it, the console shows:
stop() called
destroy() called
```

**L4. Develop a simple Java applet program to display a message. Explain the applet structure and the purpose of its life cycle methods.**

<img src="images/oopj/u4_applet_life_cycle.png" alt="Applet life cycle" width="380">

*Fig: Applet life cycle*

1. **Definition:** An applet is a small Java program embedded in an HTML page and run by a browser or appletviewer.
2. **Import statements:** `java.applet.Applet` is imported for the Applet class and `java.awt.*` for the Graphics and Color classes.
3. **Class declaration:** The class must be public and must extend Applet, e.g. `public class HelloApplet extends Applet`.
4. **No main():** An applet has no `main()` method; the browser creates the object and calls the life cycle methods.
5. **Applet tag:** The HTML tag `<applet code="HelloApplet" width=300 height=150>` tells the browser which class to load and its size.
6. **init():** Called once when the applet is loaded; it sets initial values, components and colours.
7. **start():** Called after `init()` and every time the user returns to the page; it starts or resumes the work.
8. **paint(Graphics g):** Called whenever output must be drawn; `g.drawString(msg, x, y)` displays the message at position (x, y).
9. **stop():** Called when the user leaves the page; it pauses threads and animations.
10. **destroy():** Called once before the applet is removed from memory; it frees resources.
11. **Order:** At the beginning the order is `init()`, `start()`, `paint()`, and at the end it is `stop()`, `destroy()`.
12. **Compile and run:** Save as `HelloApplet.java`, compile with `javac HelloApplet.java` and run with `appletviewer HelloApplet.java` (JDK 8).
13. **Security:** The applet runs in a sandbox, so it cannot harm the client machine.
14. **Conclusion:** Thus an applet only overrides the methods it needs; even `paint()` alone is enough to display a message.

**Program:**

```java
import java.applet.Applet;
import java.awt.*;
/*
<applet code="HelloApplet" width=300 height=150>
</applet>
*/
public class HelloApplet extends Applet {
    String msg;

    public void init() {
        msg = "Welcome to Java Applets";
        setBackground(Color.cyan);
    }

    public void paint(Graphics g) {
        g.drawString(msg, 50, 70);
    }
}
```

**Output:**

```text
An applet window with cyan background shows:  Welcome to Java Applets
```

**L5. Explain the Delegation Event Model in Java. Discuss event sources, event objects and event listeners with a suitable example.**

<img src="images/oopj/u4_delegation.png" alt="Delegation event model" width="380">

*Fig: Delegation event model*

1. **Definition:** The Delegation Event Model is the Java event handling mechanism (from version 1.1) in which a source generates an event and sends it to one or more registered listeners.
2. **Need:** A GUI program must react to clicks and key presses. Here the component delegates the event processing to a separate piece of code.
3. **Event object:** An event is an object that describes a state change in a source, such as pressing a button or typing a character.
4. **Event classes:** `java.util.EventObject` is the superclass of all events and `java.awt.AWTEvent` is its subclass. `getSource()` returns the object that generated the event.
5. **Event source:** A source is the object, usually a GUI component, that generates the event. For example, Button generates ActionEvent and Checkbox generates ItemEvent.
6. **Registration:** The source registers a listener by `addTypeListener(TypeListener el)`, e.g. `b.addActionListener(this)`.
7. **Unregistration:** A listener is removed by `removeTypeListener(TypeListener el)`, after which it receives no more events.
8. **Event listener:** A listener is an object that is notified when an event occurs. It must implement a listener interface such as ActionListener or MouseListener.
9. **Two requirements:** A listener must be registered with a source, and it must implement the methods that process the event.
10. **Working:** The user clicks the button, the source creates an ActionEvent object, sends it to the registered listener, and `actionPerformed()` runs.
11. **Steps:** Import `java.awt.event.*`, implement the listener interface, register the listener with the source, and write code in the listener method.
12. **Multicasting:** One source can send the event to many listeners, and one listener can listen to many sources.
13. **Advantages:** Application logic is separated from user interface logic, and only the interested listeners are notified, so it is efficient.
14. **Conclusion:** Thus source, event object and listener together handle all events in AWT and Swing.

**Program:**

```java
import java.awt.*;
import java.awt.event.*;

public class DelegationDemo extends Frame implements ActionListener {
    Button b;
    Label l;

    DelegationDemo() {
        setLayout(new FlowLayout());
        b = new Button("Click Me");             // source
        l = new Label("No event yet             ");
        add(b);
        add(l);
        b.addActionListener(this);              // registration
        setSize(300, 150);
        setVisible(true);
    }

    public void actionPerformed(ActionEvent ae) {   // listener method
        l.setText("You pressed: " + ae.getActionCommand());
    }

    public static void main(String[] args) {
        new DelegationDemo();
    }
}
```

**Output:**

```text
A window opens with a button. On clicking it the label shows:  You pressed: Click Me
```

**L6. Explain different event classes in Java. Discuss ActionEvent, ItemEvent, MouseEvent, KeyEvent and WindowEvent with suitable examples.**

<img src="images/oopj/u4_event_classes.png" alt="Event class hierarchy" width="380">

*Fig: Event class hierarchy*

1. **Definition:** An event class is a class whose object describes a state change in a source. Most of them are in package `java.awt.event`.
2. **Root class:** `java.util.EventObject` is the superclass of all events. Its methods are `getSource()` and `toString()`.
3. **AWTEvent:** It is a subclass of EventObject in `java.awt` and superclass of all AWT events. Its `getID()` method gives the type of event.
4. **ActionEvent:** It is generated when a button is pressed, a list item is double-clicked or a menu item is selected. `getActionCommand()` returns the button's label.
5. **ItemEvent:** It is generated when a Checkbox, Choice or List item is selected or deselected. `getItem()` gives the item and `getStateChange()` gives SELECTED or DESELECTED.
6. **MouseEvent:** It is generated when the mouse is clicked, pressed, released, moved, dragged, or enters or exits a component. `getX()` and `getY()` give the mouse position.
7. **KeyEvent:** It is generated when a key is pressed, released or typed. `getKeyChar()` gives the character and `getKeyCode()` gives the key code such as `VK_A`.
8. **WindowEvent:** It is generated when a window is opened, closing, closed, activated, deactivated, iconified or deiconified.
9. **TextEvent:** It is generated when the text of a TextField or TextArea changes.
10. **FocusEvent and AdjustmentEvent:** FocusEvent occurs when a component gains or loses keyboard focus; AdjustmentEvent occurs when a scroll bar is moved.
11. **Component events:** ComponentEvent occurs when a component is moved, resized, shown or hidden. ContainerEvent occurs when a component is added or removed.
12. **Listeners:** Each event class has a listener interface, e.g. ActionEvent has ActionListener and `addActionListener()` registers it.
13. **Use:** The event object is passed to the listener method, so the program knows which source caused the event.
14. **Conclusion:** Thus event classes carry complete information about user actions from the source to the listener.

| Event class | Generated by | Listener interface |
|---|---|---|
| ActionEvent | Button, MenuItem | ActionListener |
| ItemEvent | Checkbox, Choice | ItemListener |
| MouseEvent | Mouse on a component | MouseListener, MouseMotionListener |
| KeyEvent | Keyboard | KeyListener |
| WindowEvent | Frame, Window | WindowListener |

**Program:**

```java
import java.awt.*;
import java.awt.event.*;

public class EventDemo extends Frame implements ActionListener, ItemListener {
    Button b = new Button("OK");
    Checkbox c = new Checkbox("Java");
    Label l = new Label("Result will come here");

    EventDemo() {
        setLayout(new FlowLayout());
        add(b);
        add(c);
        add(l);
        b.addActionListener(this);
        c.addItemListener(this);
        addMouseListener(new MouseAdapter() {
            public void mouseClicked(MouseEvent me) {
                l.setText("Mouse at " + me.getX() + ", " + me.getY());
            }
        });
        b.addKeyListener(new KeyAdapter() {
            public void keyPressed(KeyEvent ke) {
                l.setText("Key: " + ke.getKeyChar());
            }
        });
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent we) {
                System.exit(0);
            }
        });
        setSize(350, 200);
        setVisible(true);
    }
    public void actionPerformed(ActionEvent ae) {
        l.setText("Action: " + ae.getActionCommand());
    }
    public void itemStateChanged(ItemEvent ie) {
        l.setText("Java: " + c.getState());
    }
    public static void main(String[] args) {
        new EventDemo();
    }
}
```

**Output:**

```text
Clicking OK shows "Action: OK", ticking the box shows "Java: true",
clicking the empty area shows the mouse position, pressing a key on the
button shows that key, and the close button ends the program.
```

**L7. Explain event listener interfaces in Java. Discuss ActionListener, ItemListener, MouseListener, MouseMotionListener and KeyListener with their important methods.**

<img src="images/oopj/u4_delegation.png" alt="Delegation event model" width="380">

*Fig: Delegation event model*

1. **Definition:** An event listener interface declares the methods that receive and process one type of event. They are in package `java.awt.event`.
2. **Need:** Java must know which method to call when an event occurs. The interface fixes these method names.
3. **Root:** All listener interfaces extend `java.util.EventListener`.
4. **Rule:** The class must implement all the methods of the interface, else it must be declared abstract or a compile error occurs.
5. **Registration:** The listener is registered with the source using `addTypeListener()`, e.g. `b.addActionListener(this)`.
6. **ActionListener:** It handles ActionEvent of Button, MenuItem and TextField. It has one method, `actionPerformed(ActionEvent ae)`.
7. **ItemListener:** It handles ItemEvent of Checkbox, Choice and List. It has one method, `itemStateChanged(ItemEvent ie)`.
8. **MouseListener:** It has five methods: `mouseClicked()`, `mousePressed()`, `mouseReleased()`, `mouseEntered()` and `mouseExited()`.
9. **MouseMotionListener:** It has two methods: `mouseMoved()` for moving and `mouseDragged()` for moving with the button held down.
10. **KeyListener:** It has three methods: `keyPressed()`, `keyReleased()` and `keyTyped()`, each taking a KeyEvent.
11. **Other listeners:** WindowListener has seven methods such as `windowClosing()`, TextListener has `textValueChanged()`, and FocusListener has `focusGained()` and `focusLost()`.
12. **Multiple listeners:** One class can implement many interfaces, e.g. `implements ActionListener, ItemListener`.
13. **Limitation:** All methods must be written even if only one is needed; adapter classes such as MouseAdapter solve this.
14. **Conclusion:** Thus listener interfaces connect event sources with the event handling code.

| Interface | Methods | Registered by |
|---|---|---|
| ActionListener | 1: actionPerformed | addActionListener() |
| ItemListener | 1: itemStateChanged | addItemListener() |
| MouseListener | 5: clicked, pressed, released, entered, exited | addMouseListener() |
| MouseMotionListener | 2: mouseMoved, mouseDragged | addMouseMotionListener() |
| KeyListener | 3: keyPressed, keyReleased, keyTyped | addKeyListener() |

**Program:**

```java
import java.awt.*;
import java.awt.event.*;

public class ListenerDemo extends Frame implements ActionListener, ItemListener {
    Button b = new Button("Submit");
    Choice c = new Choice();
    Label l = new Label("Select a branch     ");

    ListenerDemo() {
        setLayout(new FlowLayout());
        c.add("CSE");
        c.add("ECE");
        add(c);
        add(b);
        add(l);
        b.addActionListener(this);
        c.addItemListener(this);
        setSize(300, 150);
        setVisible(true);
    }
    public void actionPerformed(ActionEvent ae) {
        l.setText("Submitted " + c.getSelectedItem());
    }
    public void itemStateChanged(ItemEvent ie) {
        l.setText("Selected " + c.getSelectedItem());
    }
    public static void main(String[] args) {
        new ListenerDemo();
    }
}
```

**Output:**

```text
Choosing ECE shows "Selected ECE"; clicking the button shows "Submitted ECE".
```

**L8. Develop an AWT application containing Label, TextField and Button components. Handle the button-click event using ActionListener and display the entered information.**

<img src="images/oopj/u4_delegation.png" alt="Delegation event model" width="380">

*Fig: Delegation event model*

1. **Aim:** To develop an AWT window that reads a name from a TextField and displays it when a Button is clicked.
2. **Frame:** The class extends `Frame`, a top-level window with title bar and border, which holds all the components.
3. **Label:** `Label` displays fixed text. One label shows "Enter name" and another shows the result using `setText()`.
4. **TextField:** `new TextField(15)` creates a one-line input box of 15 columns. `getText()` reads the entered text.
5. **Button:** `new Button("Show")` creates a push button. Pressing it generates an ActionEvent.
6. **Layout:** `setLayout(new FlowLayout())` places the components from left to right in a row.
7. **Adding components:** The `add()` method of Container adds each component to the frame.
8. **ActionListener:** The class implements ActionListener, which has only one method, `actionPerformed(ActionEvent ae)`.
9. **Registration:** `b.addActionListener(this)` registers the frame object as the listener of the button.
10. **Event handling:** On clicking, `actionPerformed()` runs, reads the text with `getText()` and displays it on the label.
11. **Window closing:** A WindowAdapter with `windowClosing()` calls `System.exit(0)`, since an AWT frame does not close by itself.
12. **Visibility:** `setSize()` fixes the window size and `setVisible(true)` shows it, because a frame is hidden by default.
13. **Application:** The same idea is used in login screens, search boxes and data entry forms.
14. **Conclusion:** Thus the Label, TextField and Button work together using the Delegation Event Model.

**Program:**

```java
import java.awt.*;
import java.awt.event.*;

public class NameForm extends Frame implements ActionListener {
    Label l1, l2;
    TextField tf;
    Button b;

    NameForm() {
        setTitle("Name Form");
        setLayout(new FlowLayout());
        l1 = new Label("Enter name:");
        tf = new TextField(15);
        b = new Button("Show");
        l2 = new Label("                              ");
        add(l1);
        add(tf);
        add(b);
        add(l2);
        b.addActionListener(this);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent we) {
                System.exit(0);
            }
        });
        setSize(350, 150);
        setVisible(true);
    }

    public void actionPerformed(ActionEvent ae) {
        l2.setText("Welcome " + tf.getText());
    }

    public static void main(String[] args) {
        new NameForm();
    }
}
```

**Output:**

```text
On entering Ravi and clicking Show, the label displays:  Welcome Ravi
```

**L9. Explain mouse event handling in Java. Develop a program to handle mouse-click, mouse-enter, mouse-exit, mouse-press and mouse-release events.**

<img src="images/oopj/u4_mouse.png" alt="Mouse event handling" width="380">

*Fig: Mouse event handling*

1. **Definition:** Mouse event handling is the process of responding to mouse actions on a component, such as click, press, release, enter and exit.
2. **Event class:** A mouse action creates an object of class `MouseEvent`, which is in package `java.awt.event`.
3. **Two listeners:** `MouseListener` handles clicks and entry/exit, and `MouseMotionListener` handles movement and dragging.
4. **mouseClicked():** It is called when the mouse button is pressed and released at the same point.
5. **mousePressed():** It is called when the mouse button is pushed down.
6. **mouseReleased():** It is called when the pressed mouse button is let go.
7. **mouseEntered():** It is called when the mouse pointer enters the area of the component.
8. **mouseExited():** It is called when the mouse pointer leaves the area of the component.
9. **Order of events:** For a single click the order is `mousePressed()`, `mouseReleased()` and then `mouseClicked()`.
10. **Motion methods:** `mouseMoved()` and `mouseDragged()` belong to MouseMotionListener, registered by `addMouseMotionListener()`.
11. **Useful methods:** `getX()` and `getY()` give the pointer position, `getClickCount()` gives the number of clicks and `getButton()` tells which button was used.
12. **Steps:** Implement MouseListener, call `addMouseListener(this)`, and write all five methods.
13. **Application:** Mouse events are used in drawing programs, games and drag-and-drop screens.
14. **Conclusion:** Thus MouseListener lets a program react to every mouse action; MouseAdapter can be used when only some methods are needed.

**Program:**

```java
import java.awt.*;
import java.awt.event.*;

public class MouseDemo extends Frame implements MouseListener {
    Label l;

    MouseDemo() {
        l = new Label("Move or click the mouse here", Label.CENTER);
        add(l);
        l.addMouseListener(this);
        setSize(300, 200);
        setVisible(true);
    }
    public void mouseClicked(MouseEvent me) {
        l.setText("Clicked at " + me.getX() + ", " + me.getY());
    }
    public void mouseEntered(MouseEvent me) {
        l.setText("Mouse Entered");
    }
    public void mouseExited(MouseEvent me) {
        l.setText("Mouse Exited");
    }
    public void mousePressed(MouseEvent me) {
        l.setText("Mouse Pressed");
    }
    public void mouseReleased(MouseEvent me) {
        l.setText("Mouse Released");
    }
    public static void main(String[] args) {
        new MouseDemo();
    }
}
```

**Output:**

```text
The window text changes with each action, for example "Mouse Entered",
"Mouse Pressed", "Clicked at 120, 85" and "Mouse Exited".
```

**L10. Explain keyboard event handling in Java. Develop a Java application to detect and display key-pressed, key-released and key-typed events.**

<img src="images/oopj/u4_delegation.png" alt="Delegation event model" width="380">

*Fig: Delegation event model*

1. **Definition:** Keyboard event handling is the process of responding when the user presses, releases or types a key.
2. **Event class:** Each key action creates an object of class `KeyEvent`, in package `java.awt.event`. It is a subclass of InputEvent.
3. **Listener:** Keyboard events are received by the `KeyListener` interface, which has three methods.
4. **keyPressed():** It is called when any key is pushed down, including Shift, Ctrl and arrow keys. It repeats while the key is held.
5. **keyTyped():** It is called only when a character is generated. So pressing Shift alone does not call it.
6. **keyReleased():** It is called when the pressed key is let go.
7. **Order of events:** For a character key the order is `keyPressed()`, `keyTyped()` and then `keyReleased()`.
8. **getKeyChar():** It returns the character of the key, for example `a`.
9. **getKeyCode():** It returns an integer code of the key, such as `KeyEvent.VK_A` or `KeyEvent.VK_ENTER`. It is used in keyPressed() and keyReleased().
10. **Constants:** KeyEvent defines `KEY_PRESSED`, `KEY_RELEASED` and `KEY_TYPED`, and key codes `VK_0` to `VK_9` and `VK_A` to `VK_Z`.
11. **Registration:** The component is registered by `addKeyListener(this)`.
12. **Focus:** Only the component having keyboard focus receives key events; `requestFocus()` gives it the focus.
13. **Application:** It is used in games, shortcut keys and input checking, for example allowing only digits.
14. **Conclusion:** Thus KeyListener lets a Java program detect every key action; KeyAdapter is used when only one method is needed.

**Program:**

```java
import java.awt.*;
import java.awt.event.*;

public class KeyDemo extends Frame implements KeyListener {
    TextField tf = new TextField(20);
    Label l1 = new Label("Pressed :              ");
    Label l2 = new Label("Typed :                ");
    Label l3 = new Label("Released :             ");

    KeyDemo() {
        setLayout(new FlowLayout());
        add(tf);
        add(l1);
        add(l2);
        add(l3);
        tf.addKeyListener(this);
        setSize(220, 220);
        setVisible(true);
    }
    public void keyPressed(KeyEvent ke) {
        l1.setText("Pressed : " + ke.getKeyCode());
    }
    public void keyTyped(KeyEvent ke) {
        l2.setText("Typed : " + ke.getKeyChar());
    }
    public void keyReleased(KeyEvent ke) {
        l3.setText("Released : " + ke.getKeyCode());
    }
    public static void main(String[] args) {
        new KeyDemo();
    }
}
```

**Output:**

```text
On pressing the key a in the text field, the labels show:
Pressed : 65
Typed : a
Released : 65
```

**L11. What are adapter classes in Java? Explain MouseAdapter, KeyAdapter and WindowAdapter with suitable programs. Discuss why adapter classes are useful.**

<img src="images/oopj/u4_listener_adapter.png" alt="Listener and adapter" width="380">

*Fig: Listener and adapter*

1. **Definition:** An adapter class is a class that provides an empty implementation of all the methods of an event listener interface.
2. **Need:** A class implementing MouseListener must write all five methods even if only one is needed. An adapter class avoids this.
3. **Package:** The adapter classes are abstract classes in package `java.awt.event`.
4. **Working:** We extend the adapter class and override only the required methods. The remaining empty methods are inherited.
5. **MouseAdapter:** It implements MouseListener (and also MouseMotionListener). For a click we override only `mouseClicked()`.
6. **KeyAdapter:** It implements KeyListener having three methods. For a key press we override only `keyPressed()`.
7. **WindowAdapter:** It implements WindowListener having seven methods. To close a frame we override only `windowClosing()`.
8. **Other adapters:** FocusAdapter, ComponentAdapter, ContainerAdapter and MouseMotionAdapter.
9. **No adapter:** ActionListener and ItemListener have no adapter because they have only one method.
10. **Inner class use:** If the class already extends Frame or Applet it cannot extend an adapter also. So the adapter is written as an inner or anonymous inner class.
11. **Why useful:** The code becomes shorter and easier to read, and no empty methods need to be written.
12. **Limitation:** If the method name is misspelt, for example `mouseclicked()`, there is no error but the event is not handled. Using `@Override` detects this.
13. **Application:** WindowAdapter is used in almost every AWT program to close the window.
14. **Conclusion:** Thus adapter classes simplify event handling when only some of the events are needed.

**Program 1: MouseAdapter and WindowAdapter**

```java
import java.awt.*;
import java.awt.event.*;

public class MouseAdapterDemo extends Frame {
    MouseAdapterDemo() {
        Label l = new Label("Click here");
        add(l);
        l.addMouseListener(new MouseAdapter() {
            public void mouseClicked(MouseEvent me) {
                l.setText("Clicked at " + me.getX() + ", " + me.getY());
            }
        });
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent we) {
                System.exit(0);
            }
        });
        setSize(300, 150);
        setVisible(true);
    }
    public static void main(String[] args) {
        new MouseAdapterDemo();
    }
}
```

**Output:**

```text
On clicking, the label shows the position, e.g. "Clicked at 70, 60".
The close button of the window ends the program.
```

**Program 2: KeyAdapter**

```java
import java.awt.*;
import java.awt.event.*;

public class KeyAdapterDemo extends Frame {
    KeyAdapterDemo() {
        TextField tf = new TextField(15);
        Label l = new Label("Type a key      ");
        setLayout(new FlowLayout());
        add(tf);
        add(l);
        tf.addKeyListener(new KeyAdapter() {
            public void keyPressed(KeyEvent ke) {
                l.setText("Key: " + ke.getKeyChar());
            }
        });
        setSize(300, 150);
        setVisible(true);
    }
    public static void main(String[] args) {
        new KeyAdapterDemo();
    }
}
```

**Output:**

```text
On pressing b in the text field, the label shows:  Key: b
```

**L12. Develop an AWT application for a student registration form using Label, TextField, Checkbox, Choice and Button components. Implement appropriate event handling.**

<img src="images/oopj/u4_student_form.png" alt="Student form" width="380">

*Fig: Student form*

1. **Aim:** To develop an AWT form that takes student details and displays them when the Register button is clicked.
2. **Frame:** The class extends Frame, which is the main window that holds all the components.
3. **Label:** Labels display fixed text such as Name, Gender and Branch, and a last label displays the result.
4. **TextField:** It accepts the student's name. The text is read using `getText()`.
5. **Checkbox:** It is an on/off option; here it is used for gender and hobbies. `getState()` returns true if it is selected.
6. **CheckboxGroup:** It makes the Male and Female checkboxes work like radio buttons, so only one can be selected.
7. **Choice:** It is a drop-down list for the branch. Items are added by `add()` and read by `getSelectedItem()`.
8. **Button:** The Register button generates an ActionEvent when it is clicked.
9. **Layout:** FlowLayout places the components one after another from left to right; `null` layout with `setBounds()` can also be used.
10. **Listener:** The class implements ActionListener and registers it by `b.addActionListener(this)`.
11. **Event handling:** `actionPerformed()` reads all the components, forms one string and shows it in the result label.
12. **Validation:** If the name is empty, the message "Please enter name" is shown instead of registering.
13. **Window closing:** WindowAdapter's `windowClosing()` method ends the program.
14. **Conclusion:** Thus a complete form is built with AWT controls and the Delegation Event Model; with JDBC the same data can be saved in a database.

**Program:**

```java
import java.awt.*;
import java.awt.event.*;

public class StudentForm extends Frame implements ActionListener {
    TextField tf = new TextField(20);
    CheckboxGroup cg = new CheckboxGroup();
    Checkbox male = new Checkbox("Male", cg, true);
    Checkbox female = new Checkbox("Female", cg, false);
    Checkbox sports = new Checkbox("Sports");
    Choice branch = new Choice();
    Button b = new Button("Register");
    Label result = new Label("                                                  ");

    StudentForm() {
        setTitle("Student Registration");
        setLayout(new FlowLayout());
        branch.add("CSE");
        branch.add("ECE");
        branch.add("IT");
        add(new Label("Name:"));
        add(tf);
        add(new Label("Gender:"));
        add(male);
        add(female);
        add(sports);
        add(new Label("Branch:"));
        add(branch);
        add(b);
        add(result);
        b.addActionListener(this);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent we) {
                System.exit(0);
            }
        });
        setSize(320, 250);
        setVisible(true);
    }

    public void actionPerformed(ActionEvent ae) {
        if (tf.getText().equals("")) {
            result.setText("Please enter name");
            return;
        }
        String s = tf.getText() + ", " + cg.getSelectedCheckbox().getLabel();
        s = s + ", " + branch.getSelectedItem();
        if (sports.getState())
            s = s + ", Sports";
        result.setText("Registered: " + s);
    }

    public static void main(String[] args) {
        new StudentForm();
    }
}
```

**Output:**

```text
After filling the form and clicking Register, the label shows:
Registered: Ravi, Male, CSE, Sports
```

**L13. Explain JDBC architecture with a neat diagram. Discuss the roles of JDBC API, JDBC DriverManager, JDBC drivers and database connectivity.**

<img src="images/oopj/jdbc_architecture.png" alt="JDBC architecture" width="380">

*Fig: JDBC architecture*

1. **Definition:** JDBC (Java Database Connectivity) is a standard Java API, in package `java.sql`, used to connect Java applications to databases and execute SQL.
2. **Need:** The older ODBC API used drivers written in C, which are platform dependent and unsecured. JDBC uses drivers written in Java.
3. **Two layers:** JDBC architecture has the JDBC API (application to JDBC manager) and the JDBC Driver API (JDBC manager to driver).
4. **Java application:** It is the top layer. The user's program calls JDBC methods and never talks to the database directly.
5. **JDBC API:** It is the set of classes and interfaces such as Connection, Statement, PreparedStatement and ResultSet used by the programmer.
6. **DriverManager:** It is a class that keeps a list of available drivers. `getConnection(url, user, password)` chooses the suitable driver and returns a Connection.
7. **JDBC driver:** It is the software that converts JDBC calls into the database's own protocol. There are four types: Type 1, 2, 3 and 4.
8. **Connection:** It represents a session with the database. It creates statements and manages transactions.
9. **Statement and ResultSet:** Statement sends SQL to the database, and ResultSet holds the rows returned by a SELECT query.
10. **Database connectivity:** The program loads the driver, gets the connection, creates a statement, executes SQL, reads the result and closes the connection.
11. **Two-tier model:** The Java application talks directly to the database, as in a client-server system.
12. **Three-tier model:** The client sends requests to a middle tier (application server), which talks to the database. It is more secure and is used in web applications.
13. **Advantages:** It is platform independent and database independent; only the driver and URL change for another database.
14. **Conclusion:** Thus the request flows from application to JDBC API, DriverManager, driver and database, and the result returns on the same path.

**Example:**

```java
// syntax
Class.forName("com.mysql.cj.jdbc.Driver");                  // driver
Connection con = DriverManager.getConnection(
    "jdbc:mysql://localhost:3306/college", "root", "password");
Statement st = con.createStatement();                       // JDBC API
ResultSet rs = st.executeQuery("select * from student");
con.close();
```

**L14. Explain the different types of JDBC drivers. Discuss their architecture, working and advantages and disadvantages.**

<img src="images/oopj/jdbc_type1_odbc_bridge.png" alt="Type 1 – JDBC-ODBC bridge driver" width="380">

*Fig: Type 1 – JDBC-ODBC bridge driver*



<img src="images/oopj/jdbc_type2_native_api.png" alt="Type 2 – Native API driver" width="380">

*Fig: Type 2 – Native API driver*



<img src="images/oopj/jdbc_type3_network_protocol.png" alt="Type 3 – Network protocol driver" width="380">

*Fig: Type 3 – Network protocol driver*



<img src="images/oopj/jdbc_type4_thin.png" alt="Type 4 – Thin driver" width="380">

*Fig: Type 4 – Thin driver*

1. **Definition:** A JDBC driver is the software that converts JDBC method calls into calls the database understands. There are four types.
2. **Need:** Every database has its own protocol, so a driver is needed between the Java application and the database.
3. **Type 1 (JDBC-ODBC bridge):** It converts JDBC calls into ODBC function calls. Path: Application → JDBC-ODBC bridge → ODBC driver → Database.
4. **Type 1 advantages:** It is easy to use and can connect to any database that has an ODBC driver.
5. **Type 1 disadvantages:** It is the slowest, and the ODBC driver must be installed on each client. It was removed in Java 8.
6. **Type 2 (Native-API):** It converts JDBC calls into calls of the database's native client library written in C/C++. It is partly Java.
7. **Type 2 advantage and disadvantage:** It is faster than Type 1, but the vendor's client library must be installed on each client and it is platform dependent.
8. **Type 3 (Network Protocol):** It is pure Java. It sends JDBC calls to a middleware server, which converts them into the database protocol.
9. **Type 3 advantages:** No client library is needed, and the server can do load balancing, logging and auditing for many databases.
10. **Type 3 disadvantages:** An extra middle server is needed, and database-specific coding in the middle tier makes maintenance costly.
11. **Type 4 (Thin driver):** It is pure Java and converts JDBC calls directly into the database's own network protocol.
12. **Type 4 advantages:** It has the best performance, is platform independent, and needs no extra software on the client.
13. **Type 4 disadvantage:** It is database dependent, so each database needs a different driver. Example: MySQL Connector/J.
14. **Conclusion:** Type 4 is used in most applications, while Type 3 suits systems with many databases.

| Driver type | Written in | Main feature |
|---|---|---|
| Type 1: JDBC-ODBC bridge | Java + ODBC | Slowest, needs ODBC driver |
| Type 2: Native-API | Partly Java | Needs vendor client library |
| Type 3: Network Protocol | Pure Java | Needs middleware server |
| Type 4: Thin | Pure Java | Fastest, direct to database |

**L15. Explain the steps involved in connecting a Java application to a database using JDBC. Develop a simple program to establish a connection with MySQL.**

<img src="images/oopj/u4_jdbc_steps.png" alt="Steps to connect using JDBC" width="380">

*Fig: Steps to connect using JDBC*

1. **Definition:** JDBC is a Java API, in package `java.sql`, by which a Java application connects to a database and executes SQL.
2. **Requirement:** MySQL must be running, the database must exist, and the MySQL Connector/J jar must be in the classpath.
3. **Import package:** Write `import java.sql.*;` to use the JDBC classes and interfaces.
4. **Step 1, load the driver:** `Class.forName("com.mysql.cj.jdbc.Driver");` loads and registers the driver. It throws ClassNotFoundException.
5. **Step 2, create connection:** `DriverManager.getConnection(url, user, password)` returns a Connection object.
6. **URL format:** In `jdbc:mysql://localhost:3306/college`, `jdbc` is the protocol, `mysql` the sub-protocol, `localhost` the host, 3306 the port and `college` the database.
7. **Step 3, create statement:** `con.createStatement()` or `con.prepareStatement(sql)` creates the object which carries SQL.
8. **Step 4, execute SQL:** `executeQuery()` is used for SELECT, `executeUpdate()` for INSERT, UPDATE and DELETE, and `execute()` for any SQL.
9. **Step 5, process result:** `while (rs.next())` reads the ResultSet row by row with `getInt()` and `getString()`.
10. **Step 6, close:** `con.close()` closes the connection and frees resources.
11. **Exceptions:** Database errors give `SQLException`, so the code is written inside try-catch.
12. **Automatic loading:** From JDBC 4.0 the driver is loaded automatically, so `Class.forName()` is optional but is still written.
13. **Conclusion:** Thus the same six steps connect Java to any database; only the driver name and URL change.

**Program:**

```java
import java.sql.*;

public class ConnectDemo {
    public static void main(String[] args) {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            String url = "jdbc:mysql://localhost:3306/college";
            Connection con = DriverManager.getConnection(url, "root", "password");
            System.out.println("Connected to MySQL successfully");
            con.close();
        } catch (ClassNotFoundException e) {
            System.out.println("Driver not found");
        } catch (SQLException e) {
            System.out.println("Connection failed: " + e.getMessage());
        }
    }
}
```

**Output:**

```text
Connected to MySQL successfully
```

**L16. Explain JDBC statement interfaces. Differentiate between Statement, PreparedStatement and CallableStatement with suitable examples.**

<img src="images/oopj/u4_jdbc_steps.png" alt="Steps to connect using JDBC" width="380">

*Fig: Steps to connect using JDBC*

1. **Definition:** JDBC statement interfaces, in package `java.sql`, are used to send SQL commands from Java to the database and get the results.
2. **Types:** There are three: Statement, PreparedStatement and CallableStatement. All are created by the Connection object.
3. **Hierarchy:** PreparedStatement extends Statement, and CallableStatement extends PreparedStatement.
4. **Statement:** It is used for simple SQL without parameters. It is created by `con.createStatement()`.
5. **Statement drawback:** The SQL is compiled each time it runs, so it is slow. Joining user input to the SQL string allows SQL injection.
6. **PreparedStatement:** It is used for precompiled SQL with `?` parameters. It is created by `con.prepareStatement(sql)`.
7. **Setting values:** Each `?` is filled by a setter method with its position starting from 1, e.g. `ps.setInt(1, 101)` and `ps.setString(2, "Ravi")`.
8. **PreparedStatement advantages:** It is faster when the same query runs many times, and it prevents SQL injection.
9. **CallableStatement:** It is used to call stored procedures and functions of the database. It is created by `con.prepareCall("{call procName(?)}")`.
10. **Parameters:** CallableStatement supports IN, OUT and INOUT parameters. OUT parameters need `registerOutParameter()`.
11. **executeQuery():** It executes SELECT and returns a ResultSet.
12. **executeUpdate():** It executes INSERT, UPDATE and DELETE and returns the number of rows affected.
13. **execute():** It executes any SQL and returns true if the result is a ResultSet, else false. ⚠ It does not mean success or failure.
14. **Conclusion:** Thus Statement is for fixed SQL, PreparedStatement for SQL with values and CallableStatement for stored procedures.

| Statement | PreparedStatement | CallableStatement |
|---|---|---|
| For simple SQL | For SQL with parameters | For stored procedures |
| `createStatement()` | `prepareStatement(sql)` | `prepareCall(sql)` |
| Compiled every time | Compiled only once | Procedure is stored in the database |
| No parameters | IN parameters using `?` | IN, OUT and INOUT parameters |
| Slow for repeated use | Faster for repeated use | Fast for complex logic |
| SQL injection possible | Prevents SQL injection | Prevents it when `?` is used |
| Parent interface | Extends Statement | Extends PreparedStatement |

**Program:**

```java
import java.sql.*;

public class StatementDemo {
    public static void main(String[] args) throws Exception {
        Class.forName("com.mysql.cj.jdbc.Driver");
        Connection con = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/college", "root", "password");

        Statement st = con.createStatement();
        st.executeUpdate("insert into student values(1, 'Ravi')");

        PreparedStatement ps = con.prepareStatement(
            "insert into student values(?, ?)");
        ps.setInt(1, 2);
        ps.setString(2, "Sita");
        ps.executeUpdate();

        // procedure getStudents() does: select * from student
        CallableStatement cs = con.prepareCall("{call getStudents()}");
        ResultSet rs = cs.executeQuery();
        while (rs.next())
            System.out.println(rs.getInt(1) + " " + rs.getString(2));
        con.close();
    }
}
```

**Output:**

```text
1 Ravi
2 Sita
```

**L17. Develop a JDBC application to perform CRUD operations on a student database. Include insertion, retrieval, updating and deletion of student records.**

<img src="images/oopj/u4_crud.png" alt="CRUD operations" width="380">

*Fig: CRUD operations*

1. **Definition:** CRUD stands for Create, Read, Update and Delete, the four basic operations on database records.
2. **Need:** Every application such as college, bank or library has to add, view, change and remove its data.
3. **Table used:** `create table student(id int primary key, name varchar(30), marks int);` in database `college`.
4. **Connection:** The driver is loaded by `Class.forName()` and the connection is made by `DriverManager.getConnection()`.
5. **Create:** A new record is added with `insert into student values(?, ?, ?)`. It uses `executeUpdate()`.
6. **Read:** Records are retrieved with `select * from student`. It uses `executeQuery()`, which returns a ResultSet.
7. **Update:** A record is changed with `update student set marks=? where id=?`. It uses `executeUpdate()`.
8. **Delete:** A record is removed with `delete from student where id=?`. It uses `executeUpdate()`.
9. **PreparedStatement:** The `?` values are set by `setInt()` and `setString()`. It is faster and prevents SQL injection.
10. **Return value:** `executeUpdate()` returns the number of rows affected, so 0 means that no record was found.
11. **WHERE clause:** It must be given in UPDATE and DELETE, otherwise all the rows are changed or removed.
12. **Exception handling:** Errors such as a duplicate id throw SQLException, which is handled by try-catch.
13. **Closing:** `con.close()` is called at the end to release the connection.
14. **Conclusion:** Thus using four SQL commands and two JDBC methods, a Java program can fully manage student records.

**Program:**

```java
import java.sql.*;

public class StudentCrud {
    static void show(Connection con) throws SQLException {
        PreparedStatement ps = con.prepareStatement("select * from student");
        ResultSet rs = ps.executeQuery();
        while (rs.next())
            System.out.println(rs.getInt(1) + " " + rs.getString(2)
                + " " + rs.getInt(3));
    }

    public static void main(String[] args) {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/college", "root", "password");

            // insert
            PreparedStatement ps = con.prepareStatement(
                "insert into student values(?, ?, ?)");
            ps.setInt(1, 101);
            ps.setString(2, "Ravi");
            ps.setInt(3, 75);
            ps.executeUpdate();
            System.out.println("Inserted");
            show(con);

            // update
            ps = con.prepareStatement("update student set marks=? where id=?");
            ps.setInt(1, 90);
            ps.setInt(2, 101);
            ps.executeUpdate();
            System.out.println("Updated");
            show(con);

            // delete
            ps = con.prepareStatement("delete from student where id=?");
            ps.setInt(1, 101);
            int n = ps.executeUpdate();
            System.out.println(n + " row deleted");
            con.close();
        } catch (Exception e) {
            System.out.println(e);
        }
    }
}
```

**Output:**

```text
Inserted
101 Ravi 75
Updated
101 Ravi 90
1 row deleted
```

**L18. Explain the use of ResultSet in JDBC. Develop a program to retrieve and display employee records from a database using ResultSet.**

<img src="images/oopj/u4_resultset.png" alt="ResultSet cursor" width="380">

*Fig: ResultSet cursor*

1. **Definition:** ResultSet is an interface in `java.sql` that holds the table of rows returned by a SELECT query.
2. **Need:** A query may return many rows. ResultSet lets the program read them one row at a time.
3. **Creation:** It is returned by `executeQuery()`, e.g. `ResultSet rs = st.executeQuery("select * from employee");`.
4. **Cursor:** ResultSet keeps a cursor that points to the current row. At the beginning it is before the first row.
5. **next():** It moves the cursor to the next row and returns false when there are no more rows. So it is used as `while (rs.next())`.
6. **Getter methods:** `getInt()`, `getString()` and `getDouble()` read the column values of the current row.
7. **Column access:** A column can be read by its number starting from 1, as in `rs.getInt(1)`, or by its name, as in `rs.getString("name")`.
8. **Scroll types:** TYPE_FORWARD_ONLY (default) moves only forward. TYPE_SCROLL_INSENSITIVE and TYPE_SCROLL_SENSITIVE move in both directions.
9. **Concurrency types:** CONCUR_READ_ONLY (default) only reads the data, and CONCUR_UPDATABLE can also change it using `updateRow()`.
10. **Scroll methods:** `previous()`, `first()`, `last()` and `absolute(n)` work only on a scrollable ResultSet.
11. **Metadata:** `rs.getMetaData()` returns ResultSetMetaData, which gives the number and names of the columns.
12. **Closing:** A ResultSet is closed by `rs.close()`, or automatically when its Statement is closed.
13. **Application:** It is used in reports, mark lists and salary statements.
14. **Conclusion:** Thus ResultSet is the link through which the data of the database reaches the Java program.

**Program:**

```java
import java.sql.*;

public class EmployeeDisplay {
    public static void main(String[] args) {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/college", "root", "password");
            PreparedStatement ps = con.prepareStatement(
                "select id, name, salary from employee");
            ResultSet rs = ps.executeQuery();
            System.out.println("ID  Name  Salary");
            while (rs.next()) {
                int id = rs.getInt("id");
                String name = rs.getString("name");
                double salary = rs.getDouble("salary");
                System.out.println(id + "  " + name + "  " + salary);
            }
            con.close();
        } catch (Exception e) {
            System.out.println(e);
        }
    }
}
```

**Output:**

```text
ID  Name  Salary
1  Ravi  25000.0
2  Sita  30000.0
```

**L19. Explain the JDBC architecture and the process of connecting Java applications to non-conventional databases. Discuss the role of suitable database drivers and connectivity mechanisms.**

<img src="images/oopj/jdbc_overview.png" alt="JDBC overview" width="380">

*Fig: JDBC overview*



<img src="images/oopj/u4_nosql.png" alt="Java with a NoSQL database" width="380">

*Fig: Java with a NoSQL database*

1. **Definition:** JDBC is a standard Java API for connecting Java programs to databases. Non-conventional databases are data sources other than client-server relational databases like MySQL and Oracle.
2. **JDBC architecture:** It has two layers: the JDBC API (application to DriverManager) and the JDBC Driver API (DriverManager to driver).
3. **Request flow:** Java application → JDBC API → DriverManager → JDBC driver → data source. The result returns on the same path.
4. **Need:** Much data is kept in Excel sheets, CSV files, mobile databases and NoSQL stores, and Java programs must read these also.
5. **Types:** They are spreadsheets and text files (Excel, CSV), desktop databases (MS Access), embedded databases (SQLite, Derby) and NoSQL databases (MongoDB, Cassandra).
6. **Role of driver:** The driver hides the difference of each data source. It converts JDBC calls into reading a file or calling that database.
7. **Embedded database:** SQLite keeps the whole database in one file without a server. URL: `jdbc:sqlite:college.db`.
8. **MS Access:** The UCanAccess driver is used, with URL `jdbc:ucanaccess://C:/db/college.accdb`.
9. **CSV and Excel:** With the CsvJdbc driver each `.csv` file acts as a table. Excel was earlier connected through the JDBC-ODBC bridge and a DSN, which Java 8 removed.
10. **NoSQL database:** MongoDB stores JSON-like documents and not tables, so it uses its own Java driver (MongoClient), or a third-party JDBC wrapper.
11. **Process:** Add the driver jar to the classpath, load the driver, get the connection using its URL, execute the query, read the ResultSet and close.
12. **Advantage:** JDBC is independent of the data source, so the same Connection, Statement and ResultSet code is reused.
13. **Limitation:** Some drivers support only part of SQL, and transactions may not be supported in files.
14. **Conclusion:** Thus by choosing a suitable driver and URL, Java can connect to almost any data source.

| Data source | Driver | Connection URL |
|---|---|---|
| SQLite | SQLite JDBC | `jdbc:sqlite:college.db` |
| MS Access | UCanAccess | `jdbc:ucanaccess://C:/db/college.accdb` |
| CSV files | CsvJdbc | `jdbc:relique:csv:C:/data` |
| Apache Derby | Embedded driver | `jdbc:derby:collegeDB;create=true` |
| MongoDB | MongoDB Java driver | `mongodb://localhost:27017` (not JDBC) |

**Program (SQLite):**

```java
import java.sql.*;

public class SqliteDemo {
    public static void main(String[] args) throws Exception {
        Class.forName("org.sqlite.JDBC");
        Connection con = DriverManager.getConnection("jdbc:sqlite:college.db");
        Statement st = con.createStatement();
        st.executeUpdate("create table emp(id integer, name text)");
        st.executeUpdate("insert into emp values(1, 'Ravi')");
        ResultSet rs = st.executeQuery("select * from emp");
        while (rs.next())
            System.out.println(rs.getInt(1) + " " + rs.getString(2));
        con.close();
    }
}
```

**Output:**

```text
1 Ravi
```

**L20. Develop a Java JDBC application for a banking system to deposit and withdraw money. Explain how database transactions, commit and rollback can be used to maintain data consistency.**

<img src="images/oopj/u4_transaction.png" alt="Transaction – commit and rollback" width="380">

*Fig: Transaction – commit and rollback*

1. **Definition:** A transaction is a sequence of database operations performed as a single unit of work; either all succeed or none.
2. **Need:** In a bank, if the balance is changed but the history entry fails, the data becomes wrong. A transaction prevents this.
3. **Atomicity:** All the operations of a transaction are done, or none of them is done.
4. **Consistency:** The database moves from one correct state to another correct state.
5. **Isolation:** One transaction is not disturbed by other transactions running at the same time.
6. **Durability:** Once committed, the changes remain even after a power failure.
7. **Auto-commit:** By default JDBC saves each SQL statement immediately. `con.setAutoCommit(false)` starts manual transaction control.
8. **commit():** `con.commit()` saves all the changes permanently.
9. **rollback():** `con.rollback()` cancels all the changes made after the last commit. It is written in the catch block.
10. **Deposit:** The balance is increased by `update account set balance=balance+? where accno=?`.
11. **Withdraw:** The update has the extra condition `balance>=?`. If 0 rows change, the balance is not enough, so an exception is thrown.
12. **Transaction in program:** Each deposit or withdrawal updates the `account` table and inserts a row in the `history` table; both are committed together.
13. **Savepoint:** `con.setSavepoint()` marks a point in the transaction, and `con.rollback(sp)` cancels only the work after that point.
14. **Conclusion:** Thus commit and rollback keep the bank data consistent even if an error occurs in the middle.

**Tables used:**

```sql
create table account(accno int primary key, balance double);
create table history(accno int, type varchar(10), amount double);
insert into account values(101, 5000);
```

**Program:**

```java
import java.sql.*;

public class BankApp {
    static Connection con;

    static void transact(int accNo, double amt, String type) throws SQLException {
        try {
            con.setAutoCommit(false);
            String sql = "update account set balance=balance+? where accno=?";
            if (type.equals("Withdraw"))
                sql = "update account set balance=balance-? where accno=? and balance>=?";
            PreparedStatement ps = con.prepareStatement(sql);
            ps.setDouble(1, amt);
            ps.setInt(2, accNo);
            if (type.equals("Withdraw"))
                ps.setDouble(3, amt);
            if (ps.executeUpdate() == 0)
                throw new SQLException("Invalid account or low balance");

            ps = con.prepareStatement("insert into history values(?, ?, ?)");
            ps.setInt(1, accNo);
            ps.setString(2, type);
            ps.setDouble(3, amt);
            ps.executeUpdate();

            con.commit();
            System.out.println(type + " of " + amt + " done");
        } catch (SQLException e) {
            con.rollback();
            System.out.println(type + " rolled back: " + e.getMessage());
        }
    }

    public static void main(String[] args) throws Exception {
        Class.forName("com.mysql.cj.jdbc.Driver");
        con = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/college", "root", "password");
        transact(101, 2000, "Deposit");
        transact(101, 3000, "Withdraw");
        transact(101, 9000, "Withdraw");
        PreparedStatement ps = con.prepareStatement(
            "select balance from account where accno=101");
        ResultSet rs = ps.executeQuery();
        if (rs.next())
            System.out.println("Balance = " + rs.getDouble(1));
        con.close();
    }
}
```

**Output:**

```text
Deposit of 2000.0 done
Withdraw of 3000.0 done
Withdraw rolled back: Invalid account or low balance
Balance = 4000.0
```

## Unit 5 — Swing and Servlets

### Unit 5 — Short Answers

**S1. What is Java Swing? Mention any four features of Swing.**

1. **Swing** is a package of JFC (Java Foundation Classes), `javax.swing`, used to develop GUI applications in pure Java.
2. It is **lightweight** and **platform independent**, because it does not depend on operating system components.
3. It supports **pluggable look and feel**, so the appearance can be changed without changing the program logic.
4. It gives **rich components** such as JTable, JTabbedPane and JTree, with icons and tool tips, and follows the **model-delegate (MVC)** architecture.

**S2. Differentiate between AWT and Swing.**

| Point | AWT | Swing |
|---|---|---|
| Package | `java.awt` | `javax.swing` |
| Weight | Heavyweight, uses OS components | Lightweight, pure Java |
| Look and feel | Depends on the OS | Same on every OS and pluggable |
| Icons and tool tips | Not supported | Supported |

**S3. What is the purpose of JLabel in Swing?**

1. **JLabel** is a Swing component used to display a short text, an image, or both in a window.
2. It is **read-only**, so the user cannot edit it, but the program can change it using `setText()` and `setIcon()`.
3. It is mainly used to **name other components** (such as "Name:" before a text field) and to show results.
4. **Constructors:** `JLabel(String s)`, `JLabel(Icon i)`, `JLabel(String s, Icon i, int align)`.

**S4. What is ImageIcon? How is it used in a Swing application?**

1. **ImageIcon** is a class in `javax.swing` that implements the **Icon** interface and loads an image from a GIF, JPEG or PNG file.
2. An object is created by giving the **file name** to its constructor.
3. The object is then passed to a **JLabel or JButton**, which displays the image.

```java
// syntax
ImageIcon icon = new ImageIcon("java.png");
JLabel l = new JLabel("Java", icon, JLabel.CENTER);
frame.add(l);
```

**S5. What is JTextField? Mention any two commonly used methods.**

1. **JTextField** is a Swing component that allows the user to enter and edit **one line of text**; its parent class is JTextComponent.
2. `getText()` returns the text typed by the user as a String.
3. `setText(String s)` puts the given text into the field.
4. Pressing **Enter** in the field generates an ActionEvent.

**S6. Differentiate between JButton and JToggleButton.**

| Point | JButton | JToggleButton |
|---|---|---|
| Meaning | Simple push button | Two-state button (ON/OFF) |
| After clicking | Comes back at once | Stays pressed till the next click |
| Event used | ActionEvent | ActionEvent and ItemEvent |
| Use | Submit, OK, Cancel | Bold ON/OFF; parent of JCheckBox, JRadioButton |

**S7. What is JTabbedPane? Mention its use in GUI applications.**

1. **JTabbedPane** is a Swing container that holds many panels as **tabs**, and only the selected tab is visible at a time.
2. A tab is added using `addTab(String title, Component c)`.
3. **Use:** it groups related forms in one window and saves space, for example Personal, Academic and Contact tabs of a student form.

**S8. What is JScrollPane? Why is it required?**

1. **JScrollPane** is a lightweight container that gives a **scrollable view** of another component.
2. It is **required** because JTextArea, JList and JTable do not have scroll bars of their own.
3. Scroll bars **appear automatically** when the content is larger than the visible area (viewport).
4. **Example:** `JScrollPane sp = new JScrollPane(textArea);`

**S9. What is JList? How can elements be added to a JList?**

1. **JList** is a Swing component that displays a list of items and allows the user to select **one or more** items.
2. Elements are added by passing an **array or Vector** to the constructor.
3. Elements can also be added later through a **DefaultListModel** using `addElement()`.

```java
// syntax
String c[] = {"Java", "Python"};
JList<String> list1 = new JList<>(c);
DefaultListModel<String> m = new DefaultListModel<>();
m.addElement("C++");
JList<String> list2 = new JList<>(m);
```

**S10. What is JComboBox? How is it different from JList?**

1. **JComboBox** is a Swing component that combines a text field and a **drop-down list**, from which the user selects one item.
2. **Display:** JComboBox shows one item at a time, whereas JList shows many items together.
3. **Selection:** JComboBox allows only one selection, whereas JList allows multiple selection.
4. **Editing:** JComboBox can be made editable using `setEditable(true)`; JList cannot be edited.

**S11. What is a servlet in Java?**

1. A **servlet** is a Java program that runs on the web server, inside a web container, and creates **dynamic web pages**.
2. It receives a **client request**, processes it and sends back a **response**.
3. It has **no main() method**; the web container (such as Tomcat) manages its life cycle.
4. It is faster than CGI because each request runs in a **separate thread**, not a separate process.

**S12. List the important stages of the servlet life cycle.**

1. **Loading and instantiation:** the container loads the servlet class and creates only one object of it.
2. **Initialization:** `init()` is called once.
3. **Request handling:** `service()` is called for every request, and it calls doGet() or doPost().
4. **Destruction:** `destroy()` is called once before the servlet is removed.

**S13. What is the role of the init() method in a servlet?**

1. **init()** is the life cycle method that **initializes** the servlet.
2. The container calls it **only once**, after creating the servlet object and before the first request is served.
3. It is used for **one-time work** such as opening a database connection or reading initialization parameters.
4. **Signature:** `public void init(ServletConfig config) throws ServletException`.

**S14. Differentiate between doGet() and doPost() methods.**

| Point | doGet() | doPost() |
|---|---|---|
| Handles | HTTP GET request | HTTP POST request |
| Data sent in | URL (query string) | Request body |
| Security and size | Visible, limited data | Not shown in URL, large data |
| Use | Reading or searching data | Login and form submission |

**S15. What is Apache Tomcat? Why is it used in servlet development?**

1. **Apache Tomcat** is an open-source **web server and servlet container** used to run servlets and JSP.
2. It **loads servlets** and manages their life cycle by calling init(), service() and destroy().
3. It **receives HTTP requests** (default port 8080), maps the URL to a servlet using web.xml and sends back the response.
4. It also provides **servlet-api.jar**, which is needed to compile servlets.

**S16. What is the Servlet API? Mention its important packages.**

1. The **Servlet API** is the set of classes and interfaces used to write servlets.
2. **javax.servlet** contains the basic, protocol-independent types, such as Servlet, GenericServlet, ServletRequest and ServletResponse.
3. **javax.servlet.http** contains the HTTP types, such as HttpServlet, HttpServletRequest, HttpServletResponse, HttpSession and Cookie.

**S17. What is the purpose of the javax.servlet package?**

1. **javax.servlet** is the package that contains the basic classes and interfaces needed by **every servlet**, for any protocol.
2. Its **Servlet** interface declares the life cycle methods init(), service() and destroy().
3. **ServletRequest** reads client data and **ServletResponse** sends the output.
4. It also has **ServletConfig, ServletContext, RequestDispatcher, GenericServlet** and ServletException.

**S18. What is the purpose of the javax.servlet.http package?**

1. **javax.servlet.http** is the package that contains classes and interfaces for servlets that use the **HTTP protocol**.
2. **HttpServlet** gives doGet() and doPost() to handle GET and POST requests.
3. **HttpServletRequest and HttpServletResponse** represent the HTTP request and response.
4. **HttpSession and Cookie** are used for session tracking.

**S19. How can request parameters be retrieved in a servlet?**

1. **Request parameters** are the values sent by the client through an HTML form or the URL, and they are read from the **request object**.
2. `getParameter(String name)` returns a **single value** as a String, or null if it is not present.
3. `getParameterValues(String name)` returns **all values** of one name (such as check boxes) as a String array.
4. `getParameterNames()` returns the **names of all parameters** as an Enumeration.

```java
// syntax
String name = request.getParameter("uname");
int age = Integer.parseInt(request.getParameter("age"));
```

**S20. Differentiate between HttpServletRequest and HttpServletResponse.**

| Point | HttpServletRequest | HttpServletResponse |
|---|---|---|
| Meaning | Data sent by client to servlet | Data sent by servlet to client |
| Direction | Browser to server | Server to browser |
| Parent | ServletRequest | ServletResponse |
| Methods | getParameter(), getSession() | setContentType(), getWriter() |

### Unit 5 — Long Answers

**L1. Explain the features and architecture of Java Swing. Differentiate between AWT and Swing with suitable examples.**

<img src="images/oopj/swing_hierarchy.png" alt="Swing class hierarchy" width="380">

*Fig: Swing class hierarchy*



<img src="images/oopj/swing_model_delegate.png" alt="Swing model-delegate architecture" width="380">

*Fig: Swing model-delegate architecture*

1. **Definition:** Swing is a package of JFC (Java Foundation Classes), `javax.swing`, used to create GUI applications completely in Java.
2. **Need:** AWT components depend on native operating system code, so they are heavy and look different on each OS. Swing was developed to remove this problem.
3. **Lightweight:** Swing components are drawn by Java itself, so they use less memory and processor time.
4. **Platform independent:** The same program looks and works the same on Windows, Linux and Mac.
5. **Pluggable look and feel:** The style of components can be changed at run time using `UIManager.setLookAndFeel()`.
6. **Rich components:** Swing gives JTable, JTree, JTabbedPane and JScrollPane, and supports icons, tool tips and borders.
7. **Class hierarchy:** Swing extends AWT. JComponent is the base class of all Swing components except top-level containers, and it is a subclass of `java.awt.Container`.
8. **Containers:** JFrame, JDialog, JWindow and JApplet are top-level (heavyweight) containers; JPanel is a lightweight container.
9. **MVC architecture:** Model stores the data (state) of a component, View shows it on the screen, and Controller handles the user input.
10. **Model-delegate architecture:** Swing joins View and Controller into one object called the **UI delegate**. So each component has a model and a UI delegate.
11. **Example of architecture:** In a JCheckBox, ButtonModel stores checked or unchecked, while ButtonUI (the UI delegate) draws the box and reacts to the click.
12. **Event handling:** Swing uses the same delegation event model as AWT, that is source, event object and listener.
13. **Limitation:** Swing is not thread-safe, so components must be updated only from the event dispatch thread.
14. **Conclusion:** Swing does not replace AWT but extends it; it is preferred for desktop GUI because it is light, portable and attractive.

**Difference between AWT and Swing:**

| Point | AWT | Swing |
|---|---|---|
| Package | `java.awt` | `javax.swing` |
| Weight | Heavyweight | Lightweight |
| Written in | Uses native OS code | Pure Java |
| Look and feel | Depends on OS | Same everywhere, pluggable |
| Components | Few: Button, Label | Many: JButton, JTable, JTree |
| Icons, tool tips | Not supported | Supported |
| Architecture | Does not follow MVC | Model-delegate (MVC) |
| Closing window | WindowListener needed | setDefaultCloseOperation() |

**Program (AWT example):**

```java
import java.awt.*;

public class AwtDemo {
    public static void main(String args[]) {
        Frame f = new Frame("AWT");
        f.setLayout(new FlowLayout());
        f.add(new Label("Hello AWT"));
        f.add(new Button("OK"));
        f.setSize(250, 150);
        f.setVisible(true);
    }
}
```

**Program (Swing example):**

```java
import javax.swing.*;
import java.awt.*;

public class SwingDemo {
    public static void main(String args[]) {
        JFrame f = new JFrame("Swing");
        f.setLayout(new FlowLayout());
        f.add(new JLabel("Hello Swing"));
        JButton b = new JButton("OK");
        b.setToolTipText("Click here");   // not possible in AWT
        f.add(b);
        f.setSize(250, 150);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        f.setVisible(true);
    }
}
```

**Output:**

```text
Two small windows open, each with a label and an OK button.
The Swing button shows a tool tip and its window closes with X.
```

**L2. Explain JLabel and ImageIcon in Swing. Develop a Java program to display text and an image in a JFrame.**

1. **Definition of JLabel:** JLabel is a Swing component used to display text, an image, or both. It is a subclass of JComponent.
2. **Need:** It gives names to input fields, shows messages or results, and displays pictures such as logos.
3. **Read-only:** The user cannot edit a label, and it does not generate action events. Only the program can change it.
4. **Constructors of JLabel:** `JLabel()`, `JLabel(String s)`, `JLabel(Icon i)` and `JLabel(String s, Icon i, int align)`.
5. **Alignment:** The align value can be LEFT, RIGHT, CENTER, LEADING or TRAILING of SwingConstants.
6. **Text methods:** `getText()` returns the text of the label and `setText(String s)` changes it.
7. **Icon methods:** `getIcon()` returns the image of the label and `setIcon(Icon i)` sets it.
8. **Text position:** `setHorizontalTextPosition()` and `setVerticalTextPosition()` place the text to the side, above or below the image.
9. **Definition of ImageIcon:** ImageIcon is a class of `javax.swing` that implements the Icon interface and loads a picture from a file.
10. **Formats:** It supports GIF, JPEG and PNG images. Example: `new ImageIcon("java.png")`.
11. **ImageIcon methods:** `getIconWidth()` and `getIconHeight()` give the size in pixels, and `getImage()` returns the Image object.
12. **Using both:** First create the ImageIcon, then pass it to the JLabel, then add the label to the JFrame.
13. **Limitation:** If the file path is wrong, no exception is thrown; the image is simply not shown.
14. **Application:** Used for logos, photos in student forms, toolbar icons and picture buttons, as JButton also accepts an ImageIcon.

**Program:**

```java
import javax.swing.*;
import java.awt.*;

public class LabelImageDemo {
    public static void main(String args[]) {
        JFrame f = new JFrame("JLabel and ImageIcon");
        f.setLayout(new FlowLayout());

        JLabel text = new JLabel("Welcome to Java Swing");
        ImageIcon icon = new ImageIcon("java.png");
        JLabel image = new JLabel("Java Logo", icon, JLabel.CENTER);
        image.setHorizontalTextPosition(JLabel.CENTER);
        image.setVerticalTextPosition(JLabel.BOTTOM);

        f.add(text);
        f.add(image);
        f.setSize(400, 300);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        f.setVisible(true);
    }
}
```

**Output:**

```text
A window shows "Welcome to Java Swing" and the picture java.png
with the text "Java Logo" below it.
(Keep java.png in the folder where the program runs.)
```

**L3. Explain JTextField and Swing buttons. Develop a Swing application that accepts a student's name and roll number and displays the entered details when a button is clicked.**

<img src="images/oopj/u5_name_form.png" alt="Name form using Swing" width="380">

*Fig: Name form using Swing*

1. **Definition of JTextField:** JTextField is a Swing component used to enter and edit a single line of text. It extends JTextComponent.
2. **Constructors:** `JTextField()`, `JTextField(int cols)`, `JTextField(String s)` and `JTextField(String s, int cols)`, where cols is the width.
3. **Methods:** `getText()` reads the text, `setText()` writes the text, and `setEditable(false)` makes the field read-only.
4. **Event of JTextField:** Pressing the Enter key generates an ActionEvent, handled by ActionListener.
5. **Related classes:** JPasswordField hides the characters typed and JTextArea accepts many lines.
6. **Definition of Swing buttons:** Buttons are components that the user clicks to do some action. All of them extend AbstractButton.
7. **JButton:** A simple push button with a text, an icon or both. A click generates an ActionEvent.
8. **JToggleButton:** A two-state button that stays pressed until it is clicked again; `isSelected()` gives its state.
9. **JCheckBox:** A box that can be ticked or cleared; many check boxes can be selected together.
10. **JRadioButton:** Used to select only one option from a group; the buttons are added to a ButtonGroup.
11. **Common methods:** `getText()`, `setText()`, `setIcon()`, `setEnabled()`, `addActionListener()` and `getActionCommand()`.
12. **Event handling steps:** Implement ActionListener, register with `addActionListener(this)`, and write the code in `actionPerformed()`.
13. **Working of the program:** When Display is clicked, `getText()` reads both fields and `setText()` shows the details in a label.
14. **Application:** Text fields and buttons are the base of login, registration and search forms.

**Program:**

```java
import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

public class NameRollForm extends JFrame implements ActionListener {
    JTextField name = new JTextField(15);
    JTextField roll = new JTextField(15);
    JButton display = new JButton("Display");
    JLabel result = new JLabel();

    NameRollForm() {
        setLayout(new FlowLayout());
        add(new JLabel("Name:"));
        add(name);
        add(new JLabel("Roll No:"));
        add(roll);
        add(display);
        add(result);
        display.addActionListener(this);
        setSize(300, 200);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setVisible(true);
    }

    public void actionPerformed(ActionEvent e) {
        result.setText("Name: " + name.getText()
                + ", Roll No: " + roll.getText());
    }

    public static void main(String args[]) {
        new NameRollForm();
    }
}
```

**Output:**

```text
Enter Name = Ravi, Roll No = 101 and click Display.
The label shows:  Name: Ravi, Roll No: 101
```

**L4. Explain the different Swing button components. Develop a program demonstrating JButton, JRadioButton, JCheckBox and ButtonGroup.**

1. **Definition:** Swing buttons are components which the user clicks to perform an action or to select an option.
2. **Base class:** All Swing buttons are subclasses of the abstract class **AbstractButton**, which extends JComponent.
3. **Hierarchy:** JButton and JToggleButton extend AbstractButton; JCheckBox and JRadioButton extend JToggleButton.
4. **JButton:** A push button that comes back after the click. Constructors: `JButton(String s)`, `JButton(Icon i)`, `JButton(String s, Icon i)`.
5. **JToggleButton:** A two-state button that stays pressed on the first click and is released on the second click.
6. **JCheckBox:** A two-state box used for multiple selection, such as hobbies or skills. Example: `new JCheckBox("Java", true)` is already ticked.
7. **JRadioButton:** A round button used to select only one option, such as gender. Example: `new JRadioButton("Male")`.
8. **ButtonGroup:** A class that makes radio buttons mutually exclusive. When one is selected, the previous one is deselected automatically.
9. **Using ButtonGroup:** Create `ButtonGroup bg = new ButtonGroup();` and call `bg.add(rb)` for each radio button. It is not a visible component, so it is not added to the frame.
10. **Events:** Every button generates an ActionEvent; toggle button, check box and radio button also generate an ItemEvent.
11. **Listeners:** ActionListener has `actionPerformed()` and ItemListener has `itemStateChanged()`.
12. **Common methods:** `getText()`, `setText()`, `isSelected()`, `setSelected(boolean)`, `setIcon()` and `getActionCommand()`.
13. **Limitation:** Without a ButtonGroup, all the radio buttons can be selected at the same time, which is wrong for single choice.
14. **Application:** Used in registration forms, online quizzes, settings windows and calculators.

**Program:**

```java
import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

public class ButtonDemo extends JFrame implements ActionListener {
    JRadioButton male = new JRadioButton("Male", true);
    JRadioButton female = new JRadioButton("Female");
    JCheckBox java = new JCheckBox("Java");
    JCheckBox python = new JCheckBox("Python");
    JButton submit = new JButton("Submit");
    JLabel result = new JLabel();

    ButtonDemo() {
        setLayout(new FlowLayout());
        ButtonGroup bg = new ButtonGroup();
        bg.add(male);
        bg.add(female);
        add(male);
        add(female);
        add(java);
        add(python);
        add(submit);
        add(result);
        submit.addActionListener(this);
        setSize(300, 200);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setVisible(true);
    }

    public void actionPerformed(ActionEvent e) {
        String s = male.isSelected() ? "Male" : "Female";
        if (java.isSelected())
            s = s + " Java";
        if (python.isSelected())
            s = s + " Python";
        result.setText("Selected: " + s);
    }

    public static void main(String args[]) {
        new ButtonDemo();
    }
}
```

**Output:**

```text
Select Female, tick Java and Python, click Submit.
The label shows:  Selected: Female Java Python
Only one of Male/Female can be selected because of ButtonGroup.
```

**L5. Explain JTabbedPane in Swing. Develop a student information application with separate tabs for personal details, academic details and contact information.**

<img src="images/oopj/u5_tabs.png" alt="JTabbedPane" width="380">

*Fig: JTabbedPane*

1. **Definition:** JTabbedPane is a Swing container that arranges many components as tabs. Only the component of the selected tab is visible at a time.
2. **Need:** A large form does not fit in one window. Tabs divide it into small related parts and save screen space.
3. **Class hierarchy:** JTabbedPane extends JComponent and belongs to the package `javax.swing`.
4. **Constructors:** `JTabbedPane()`, `JTabbedPane(int placement)` and `JTabbedPane(int placement, int scrollPolicy)`.
5. **Tab placement:** Tabs can be placed at TOP (default), BOTTOM, LEFT or RIGHT. Example: `new JTabbedPane(JTabbedPane.BOTTOM)`.
6. **Adding a tab:** `addTab(String title, Component c)` adds a new tab; another form also accepts an icon and a tool tip.
7. **Index methods:** `getSelectedIndex()` returns the number of the open tab (starts from 0) and `setSelectedIndex(int i)` opens a tab.
8. **Other methods:** `getTabCount()`, `getTitleAt(int i)`, `setTitleAt(int i, String s)` and `removeTabAt(int i)`.
9. **Event:** Changing the tab generates a ChangeEvent, which is handled by `stateChanged()` of ChangeListener in `javax.swing.event`.
10. **Steps:** Create the JTabbedPane, create a JPanel for each tab, add components to the panels, call addTab(), and add the tabbed pane to the frame.
11. **Content of a tab:** One tab holds only one component, so a JPanel is used to keep many components in a tab.
12. **Advantages:** The window looks neat, related data stays together, and the user can move between forms with one click.
13. **Limitation:** Data of only one tab is seen at a time, and too many tabs confuse the user.
14. **Application:** Used in web browsers, settings windows, editors and student or employee information systems.

**Program:**

```java
import javax.swing.*;
import java.awt.*;

public class StudentTabs {
    public static void main(String args[]) {
        JFrame f = new JFrame("Student Information");

        JPanel personal = new JPanel(new GridLayout(2, 2));
        personal.add(new JLabel("Name:"));
        personal.add(new JTextField());
        personal.add(new JLabel("Date of Birth:"));
        personal.add(new JTextField());

        JPanel academic = new JPanel(new GridLayout(2, 2));
        academic.add(new JLabel("Branch:"));
        academic.add(new JTextField());
        academic.add(new JLabel("CGPA:"));
        academic.add(new JTextField());

        JPanel contact = new JPanel(new GridLayout(2, 2));
        contact.add(new JLabel("Phone:"));
        contact.add(new JTextField());
        contact.add(new JLabel("Email:"));
        contact.add(new JTextField());

        JTabbedPane tabs = new JTabbedPane();
        tabs.addTab("Personal", personal);
        tabs.addTab("Academic", academic);
        tabs.addTab("Contact", contact);

        f.add(tabs);
        f.setSize(350, 180);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        f.setVisible(true);
    }
}
```

**Output:**

```text
A window with three tabs: Personal, Academic, Contact.
Personal shows Name and Date of Birth; clicking Academic shows
Branch and CGPA; clicking Contact shows Phone and Email.
```

**L6. Explain JScrollPane in Swing. Develop a program to display a large amount of text inside a JTextArea with scrolling support.**

1. **Definition:** JScrollPane is a lightweight Swing container that provides a scrollable view of another component.
2. **Need:** When the content is bigger than the window, some part is hidden. JScrollPane lets the user scroll and see all of it.
3. **Package and parent:** It is in `javax.swing` and extends JComponent.
4. **Components used with it:** JTextArea, JList, JTable, JTree and a JLabel with a big image, because these do not scroll on their own.
5. **Constructors:** `JScrollPane()`, `JScrollPane(Component c)` and `JScrollPane(Component c, int vPolicy, int hPolicy)`.
6. **Viewport:** The component is placed inside a JViewport, which is the visible window over the large content.
7. **Scroll bars:** It has a vertical and a horizontal JScrollBar, and may also have row and column headers.
8. **AS_NEEDED policy:** `VERTICAL_SCROLLBAR_AS_NEEDED` shows the bar only when required; this is the default.
9. **ALWAYS and NEVER policy:** `VERTICAL_SCROLLBAR_ALWAYS` shows the bar all the time and `VERTICAL_SCROLLBAR_NEVER` hides it. The same three exist for HORIZONTAL.
10. **Steps:** Create the component, create the JScrollPane by passing that component, and add the **scroll pane** (not the component) to the frame.
11. **Automatic working:** No event handling code is needed, as JScrollPane moves the view by itself when the bar is dragged.
12. **JTextArea:** A multi-line text component. `append()` adds text, and `setLineWrap(true)` moves long lines to the next line.
13. **Common mistake:** Adding both the text area and the scroll pane to the frame removes the scrolling, because a component can have only one parent.
14. **Application:** Used in text editors, chat windows, long lists and large data tables.

**Program:**

```java
import javax.swing.*;

public class ScrollDemo {
    public static void main(String args[]) {
        JFrame f = new JFrame("JScrollPane Demo");
        JTextArea area = new JTextArea();
        for (int i = 1; i <= 100; i++) {
            area.append("Line " + i + " : Java Swing provides JScrollPane.\n");
        }
        JScrollPane sp = new JScrollPane(area,
                JScrollPane.VERTICAL_SCROLLBAR_ALWAYS,
                JScrollPane.HORIZONTAL_SCROLLBAR_AS_NEEDED);
        f.add(sp);
        f.setSize(350, 200);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        f.setVisible(true);
    }
}
```

**Output:**

```text
A window shows only a few of the 100 lines, with a vertical
scroll bar. Dragging the bar shows the remaining lines.
```

**L7. Explain JList in Swing. Develop a program to display a list of courses and allow the user to select one or more courses.**

<img src="images/oopj/u5_jlist_jcombo.png" alt="JList and JComboBox" width="380">

*Fig: JList and JComboBox*

1. **Definition:** JList is a Swing component that displays a list of items and allows the user to select one or more of them.
2. **Need:** It is used when many choices must be visible together and the user may select more than one.
3. **Package and parent:** It is in `javax.swing`, extends JComponent, and is generic as `JList<E>`.
4. **Constructors:** `JList()`, `JList(E[] items)`, `JList(Vector v)` and `JList(ListModel model)`.
5. **Adding items:** Items are given as an array, or added at run time with `addElement()` of DefaultListModel.
6. **SINGLE_SELECTION:** Only one item can be selected at a time.
7. **SINGLE_INTERVAL_SELECTION:** Many items can be selected, but they must be next to each other (Shift + click).
8. **MULTIPLE_INTERVAL_SELECTION:** Any items can be selected using Ctrl + click; this is the default mode.
9. **Setting the mode:** `list.setSelectionMode(ListSelectionModel.SINGLE_SELECTION);`
10. **Reading one item:** `getSelectedValue()` returns the selected item and `getSelectedIndex()` returns its index (-1 if nothing is selected).
11. **Reading many items:** `getSelectedValuesList()` returns all selected items as a List and `getSelectedIndices()` returns their indexes. ⚠ The old `getSelectedValues()` is deprecated.
12. **Event:** Selecting an item generates a ListSelectionEvent, handled by `valueChanged()` of ListSelectionListener in `javax.swing.event`.
13. **Scrolling:** JList has no scroll bar, so it is put in a JScrollPane; `setVisibleRowCount(n)` fixes the number of visible rows.
14. **Application:** Used to select courses, files, skills or email contacts. JComboBox is better when space is small and only one choice is needed.

**Program:**

```java
import javax.swing.*;
import javax.swing.event.*;
import java.awt.*;

public class CourseList extends JFrame implements ListSelectionListener {
    JList<String> list;
    JLabel result = new JLabel("Select courses (use Ctrl key)");

    CourseList() {
        String courses[] = {"Java", "Python", "DBMS", "Data Structures", "Networks"};
        setLayout(new FlowLayout());
        list = new JList<>(courses);
        list.setVisibleRowCount(4);
        list.setSelectionMode(ListSelectionModel.MULTIPLE_INTERVAL_SELECTION);
        list.addListSelectionListener(this);
        add(new JScrollPane(list));
        add(result);
        setSize(350, 200);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setVisible(true);
    }

    public void valueChanged(ListSelectionEvent e) {
        result.setText("Selected: " + list.getSelectedValuesList());
    }

    public static void main(String args[]) {
        new CourseList();
    }
}
```

**Output:**

```text
Click Java, then Ctrl + click DBMS.
The label shows:  Selected: [Java, DBMS]
```

**L8. Explain JComboBox in Swing. Develop a program to display a list of branches and show the selected branch when the user changes the selection.**

<img src="images/oopj/u5_jlist_jcombo.png" alt="JList and JComboBox" width="380">

*Fig: JList and JComboBox*

1. **Definition:** JComboBox is a Swing component that combines a text field and a drop-down list, from which the user selects one item.
2. **Need:** It saves space, because only one item is shown until the user opens the list. It also avoids typing mistakes.
3. **Package and parent:** It is in `javax.swing`, extends JComponent, and is generic as `JComboBox<E>`.
4. **Constructors:** `JComboBox()`, `JComboBox(E[] items)` and `JComboBox(Vector v)`.
5. **Adding items:** `addItem(Object obj)` adds an item at the end and `insertItemAt(obj, index)` adds at a position.
6. **Removing items:** `removeItem(obj)`, `removeItemAt(index)` and `removeAllItems()`.
7. **Reading the selection:** `getSelectedItem()` returns the selected item and `getSelectedIndex()` returns its index.
8. **Setting the selection:** `setSelectedItem(obj)` or `setSelectedIndex(index)` selects an item from the program.
9. **Editable combo box:** By default it is read-only; `setEditable(true)` allows the user to type a new value.
10. **ItemEvent:** Changing the selection generates an ItemEvent, handled by `itemStateChanged()` of ItemListener.
11. **ActionEvent:** Selecting an item also generates an ActionEvent, handled by `actionPerformed()`.
12. **State of the event:** One change gives two ItemEvents, DESELECTED for the old item and SELECTED for the new one; `e.getStateChange()` tells which.
13. **Limitation:** Only one item can be selected; JList must be used for multiple selection.
14. **Application:** Used to select branch, state, date or payment mode in forms.

**Program:**

```java
import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

public class BranchCombo extends JFrame implements ItemListener {
    JComboBox<String> box;
    JLabel result = new JLabel("Select your branch");

    BranchCombo() {
        String branches[] = {"CSE", "IT", "ECE", "EEE", "CIVIL", "MECH"};
        setLayout(new FlowLayout());
        box = new JComboBox<>(branches);
        box.addItemListener(this);
        add(new JLabel("Branch:"));
        add(box);
        add(result);
        setSize(350, 150);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setVisible(true);
    }

    public void itemStateChanged(ItemEvent e) {
        result.setText("Selected branch: " + box.getSelectedItem());
    }

    public static void main(String args[]) {
        new BranchCombo();
    }
}
```

**Output:**

```text
Open the drop-down list and choose ECE.
The label shows:  Selected branch: ECE
```

**L9. Develop a complete Swing-based student registration form using JLabel, JTextField, JRadioButton, JCheckBox, JComboBox and JButton. Implement appropriate event handling and validation.**

<img src="images/oopj/u5_student_form.png" alt="Student registration form" width="380">

*Fig: Student registration form*

1. **Definition:** A registration form is a GUI window that collects the details of a student, checks them and displays a message.
2. **JFrame:** The class extends JFrame, so the object itself is the window that holds all the components.
3. **JLabel:** Labels show the field names Name, Roll No and Branch.
4. **JTextField:** Two text fields accept the name and the roll number; `getText()` reads them.
5. **JRadioButton:** Male and Female are radio buttons kept in a **ButtonGroup**, so only one gender can be selected.
6. **JComboBox:** The branch is selected from a drop-down list; `getSelectedItem()` returns it.
7. **JCheckBox:** Java and Python are check boxes, so the student can tick both; `isSelected()` tells the state.
8. **JButton:** The Register button submits the form and generates an ActionEvent.
9. **Layout:** GridLayout(6, 2) arranges the components in six rows and two columns.
10. **Event handling:** The class implements ActionListener and registers with `addActionListener(this)`; the click calls `actionPerformed()`.
11. **Empty field validation:** If the name is empty or no gender is selected, an error message is shown using JOptionPane.
12. **Number validation:** `matches("[0-9]+")` checks that the roll number has only digits.
13. **Result:** If all the data is correct, the details are joined in one String and shown in a message box.
14. **Conclusion:** The form shows components, layout, event handling and validation together. It can be extended with JDBC to save the data in a database.

**Program:**

```java
import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

public class RegistrationForm extends JFrame implements ActionListener {
    JTextField name = new JTextField();
    JTextField roll = new JTextField();
    JRadioButton male = new JRadioButton("Male");
    JRadioButton female = new JRadioButton("Female");
    String list[] = {"CSE", "IT", "ECE", "EEE"};
    JComboBox<String> branch = new JComboBox<>(list);
    JCheckBox java = new JCheckBox("Java");
    JCheckBox python = new JCheckBox("Python");
    JButton register = new JButton("Register");

    RegistrationForm() {
        setLayout(new GridLayout(6, 2));
        ButtonGroup bg = new ButtonGroup();
        bg.add(male);
        bg.add(female);
        add(new JLabel("Name:"));
        add(name);
        add(new JLabel("Roll No:"));
        add(roll);
        add(male);
        add(female);
        add(new JLabel("Branch:"));
        add(branch);
        add(java);
        add(python);
        add(register);
        register.addActionListener(this);
        setSize(350, 250);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setVisible(true);
    }

    public void actionPerformed(ActionEvent e) {
        String msg;
        if (name.getText().isEmpty())
            msg = "Enter the name";
        else if (!roll.getText().matches("[0-9]+"))
            msg = "Roll number must be digits";
        else if (!male.isSelected() && !female.isSelected())
            msg = "Select the gender";
        else {
            msg = "Registered: " + name.getText() + ", " + roll.getText();
            msg = msg + (male.isSelected() ? ", Male, " : ", Female, ");
            msg = msg + branch.getSelectedItem();
            if (java.isSelected()) msg = msg + ", Java";
            if (python.isSelected()) msg = msg + ", Python";
        }
        JOptionPane.showMessageDialog(this, msg);
    }

    public static void main(String args[]) {
        new RegistrationForm();
    }
}
```

**Output:**

```text
Name left empty  -> message box: Enter the name
Roll No = abc    -> message box: Roll number must be digits
Name = Ravi, Roll No = 101, Male, CSE, Java ticked ->
message box: Registered: Ravi, 101, Male, CSE, Java
```

**L10. Develop a Swing-based simple calculator using JTextField, JButton and JLabel. Implement addition, subtraction, multiplication and division through button-click events.**

<img src="images/oopj/u5_calculator.png" alt="Calculator using Swing" width="380">

*Fig: Calculator using Swing*

1. **Definition:** A Swing calculator is a GUI application that reads two numbers from text fields and shows the result of the operation selected by a button.
2. **JFrame:** The class extends JFrame and acts as the calculator window.
3. **JTextField:** Two text fields accept the first and the second number.
4. **JButton:** Four buttons `+`, `-`, `*` and `/` select the operation.
5. **JLabel:** Labels name the fields, and one label displays the result or the error message.
6. **Layout:** GridLayout(5, 2) arranges the components in five rows and two columns.
7. **Listener:** The class implements ActionListener, and each button is registered using `addActionListener(this)`.
8. **Event flow:** When a button is clicked, an ActionEvent object is created and `actionPerformed()` is called.
9. **Finding the button:** `e.getActionCommand()` returns the text of the clicked button, so one method handles all four buttons.
10. **Conversion:** `getText()` returns a String, so `Double.parseDouble()` converts it into a number.
11. **Calculation:** A switch statement performs addition, subtraction, multiplication or division.
12. **Divide by zero:** For double values no exception occurs, so the program checks for zero itself before dividing.
13. **Input validation:** If the user types letters, NumberFormatException occurs; the catch block shows "Enter valid numbers".
14. **Conclusion:** The program shows the delegation event model, in which the buttons are sources and the frame is the listener.

**Program:**

```java
import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

public class Calculator extends JFrame implements ActionListener {
    JTextField t1 = new JTextField();
    JTextField t2 = new JTextField();
    JLabel result = new JLabel("0");

    Calculator() {
        setLayout(new GridLayout(5, 2));
        add(new JLabel("First number:"));
        add(t1);
        add(new JLabel("Second number:"));
        add(t2);
        String ops[] = {"+", "-", "*", "/"};
        for (String op : ops) {
            JButton b = new JButton(op);
            b.addActionListener(this);
            add(b);
        }
        add(new JLabel("Result:"));
        add(result);
        setSize(300, 220);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setVisible(true);
    }

    public void actionPerformed(ActionEvent e) {
        try {
            double a = Double.parseDouble(t1.getText());
            double b = Double.parseDouble(t2.getText());
            double r = 0;
            switch (e.getActionCommand()) {
                case "+": r = a + b; break;
                case "-": r = a - b; break;
                case "*": r = a * b; break;
                case "/":
                    if (b == 0) {
                        result.setText("Cannot divide by zero");
                        return;
                    }
                    r = a / b;
            }
            result.setText("" + r);
        } catch (NumberFormatException ex) {
            result.setText("Enter valid numbers");
        }
    }

    public static void main(String args[]) {
        new Calculator();
    }
}
```

**Output:**

```text
First number = 20, Second number = 5
Click +  -> Result: 25.0      Click -  -> Result: 15.0
Click *  -> Result: 100.0     Click /  -> Result: 4.0
Second number = 0, click /  -> Cannot divide by zero
```

**L11. Explain the servlet architecture. Discuss how a servlet receives client requests, processes them and generates responses.**

<img src="images/oopj/u5_servlet_architecture.png" alt="Servlet architecture" width="380">

*Fig: Servlet architecture*



<img src="images/oopj/servlet_threads.png" alt="Servlet – one thread per request" width="380">

*Fig: Servlet – one thread per request*

1. **Definition:** A servlet is a Java program that runs inside a web container on the server. Servlet architecture shows how the client, web server, container and servlet work together.
2. **Need:** Static HTML pages cannot change. Servlets create dynamic pages from user input, and they are faster than CGI programs.
3. **Client:** The web browser sends an HTTP request by a URL, a link or an HTML form, and displays the response.
4. **Web server:** It receives the HTTP request. Static files are sent directly, but servlet requests are given to the web container.
5. **Web container:** Also called servlet container (example: Tomcat). It loads servlets, manages their life cycle and creates threads.
6. **Servlet and database:** The servlet has the program logic and can use JDBC to get data from a database.
7. **Receiving the request:** The container finds the correct servlet using `web.xml` and creates two objects, HttpServletRequest and HttpServletResponse.
8. **Thread creation:** The container creates or takes one thread for the request and calls the `service()` method with both objects.
9. **Choosing the method:** `service()` checks the HTTP method. It calls `doGet()` for GET and `doPost()` for POST.
10. **Processing:** The servlet reads the data using `request.getParameter()`, then does calculation, validation or database work.
11. **Generating the response:** It calls `response.setContentType("text/html")`, gets a PrintWriter by `response.getWriter()` and writes HTML.
12. **Sending back:** The container sends the response to the web server, which sends it to the browser. Then the thread ends and the two objects are garbage collected.
13. **Advantages:** One object serves many requests using threads, so it is fast; it is also portable, secure and robust.
14. **Conclusion:** Servlet architecture follows the request-response model, in which the container does the common work and the programmer writes only the logic.

**Request-response flow:**

```text
Browser --request--> Web Server --> Web Container --> service()
                                                        |
                                                 doGet() / doPost()
                                                        |
Browser <--response-- Web Server <-- Web Container <-- HTML
```

**L12. Explain the servlet life cycle in detail. Discuss the roles of init(), service() and destroy() methods with a suitable diagram.**

<img src="images/oopj/servlet_life_cycle.png" alt="Servlet life cycle" width="380">

*Fig: Servlet life cycle*

1. **Definition:** The servlet life cycle is the set of stages from loading the servlet to destroying it. It is fully controlled by the web container.
2. **Life cycle methods:** `init()`, `service()` and `destroy()` are declared in the `javax.servlet.Servlet` interface.
3. **Stage 1, loading:** The container loads the servlet class when the first request comes, or at server start if `load-on-startup` is given in web.xml.
4. **Stage 2, instantiation:** The container creates **only one object** of the servlet.
5. **Stage 3, init():** The container calls init() once, just after creating the object. Signature: `public void init(ServletConfig config) throws ServletException`.
6. **Role of init():** It does one-time work such as opening a database connection, reading init parameters or opening files.
7. **Stage 4, service():** It is called for **every request**. Signature: `public void service(ServletRequest req, ServletResponse res) throws ServletException, IOException`.
8. **Role of service():** In HttpServlet, it finds the type of the HTTP request and calls doGet(), doPost(), doPut() or doDelete().
9. **Threads:** Each request runs service() in a separate thread on the same object, so many users are served together.
10. **Stage 5, destroy():** It is called once when the server is stopped or the application is removed. Signature: `public void destroy()`.
11. **Role of destroy():** It does cleanup such as closing the database connection and saving data. After it, the object is garbage collected.
12. **States:** New (object created), Ready (after init, waiting for or serving requests) and Destroyed (after destroy).
13. **Rule:** init() and destroy() run once, but service() runs many times. If init() throws ServletException, the servlet does not serve any request.
14. **Conclusion:** One object with many threads makes the servlet faster than CGI, which creates a new process for each request.

**Program:**

```java
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class LifeCycleServlet extends HttpServlet {
    int count;

    public void init() throws ServletException {
        count = 0;
        System.out.println("init called");
    }

    public void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        count++;
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        out.println("<h2>Request number: " + count + "</h2>");
    }

    public void destroy() {
        System.out.println("destroy called");
    }
}
```

**Output:**

```text
Browser, first visit  : Request number: 1
Browser, after refresh: Request number: 2
Tomcat console: init called      (only once)
                destroy called   (when Tomcat is stopped)
```

**L13. Explain the steps involved in developing and executing a simple servlet using Apache Tomcat. Discuss the deployment process and required configuration.**

<img src="images/oopj/tomcat_directory_structure.png" alt="Tomcat directory structure" width="380">

*Fig: Tomcat directory structure*



<img src="images/oopj/web_xml.png" alt="web.xml and servlet mapping" width="380">

*Fig: web.xml and servlet mapping*

1. **Definition:** Apache Tomcat is an open-source web server and servlet container, used to run servlets and JSP pages.
2. **Need:** A servlet has no main() method, so it cannot run alone; a container like Tomcat must load it and call its methods.
3. **Install:** Install the JDK and Tomcat. Set the environment variable **JAVA_HOME** to the JDK folder.
4. **Step 1, directory structure:** Create the folder `First` inside Tomcat's `webapps`, then `WEB-INF` inside it, then `classes` inside WEB-INF.
5. **Place of files:** HTML and images go directly in `First`, web.xml goes in `WEB-INF`, and .class files go in `WEB-INF/classes`.
6. **Step 2, create the servlet:** Write a class that extends HttpServlet and overrides doGet() or doPost(). Save it as `HelloServlet.java`.
7. **Step 3, compile:** Compile with servlet-api.jar, which is in Tomcat's lib folder: `javac -cp C:\tomcat\lib\servlet-api.jar HelloServlet.java`.
8. **Copy the class:** Put `HelloServlet.class` in the `WEB-INF/classes` folder.
9. **Step 4, deployment descriptor:** Write `web.xml`, which tells the container which URL belongs to which servlet class.
10. **Tags of web.xml:** `<servlet>` gives the servlet name and class; `<servlet-mapping>` gives the same name and its URL pattern.
11. **Annotation:** From Servlet 3.0, `@WebServlet("/hello")` written above the class can be used in place of web.xml.
12. **Step 5, start the server:** Run `startup.bat` from Tomcat's `bin` folder. Tomcat deploys all the applications kept in webapps.
13. **Step 6, run:** Open the browser and type `http://localhost:8080/First/hello`, where 8080 is the default port of Tomcat.
14. **Note:** ⚠ Tomcat 10 and above use the package name `jakarta.servlet`, so Tomcat 9 or lower is needed for `javax.servlet`.

**Program (HelloServlet.java):**

```java
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class HelloServlet extends HttpServlet {
    public void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        out.println("<html><body>");
        out.println("<h1>Hello from Servlet</h1>");
        out.println("</body></html>");
    }
}
```

**Configuration (web.xml):**

```xml
<web-app>
    <servlet>
        <servlet-name>hello</servlet-name>
        <servlet-class>HelloServlet</servlet-class>
    </servlet>
    <servlet-mapping>
        <servlet-name>hello</servlet-name>
        <url-pattern>/hello</url-pattern>
    </servlet-mapping>
</web-app>
```

**Output:**

```text
URL: http://localhost:8080/First/hello
The browser shows the heading:  Hello from Servlet
```

**L14. Explain the Servlet API and its important interfaces and classes. Discuss the roles of Servlet, GenericServlet, HttpServlet, ServletRequest and ServletResponse.**

<img src="images/oopj/u5_servlet_api.png" alt="Servlet API hierarchy" width="380">

*Fig: Servlet API hierarchy*

1. **Definition:** The Servlet API is a collection of interfaces and classes used to develop servlets. It is the link between our servlet and the web container.
2. **Packages:** It has two packages: `javax.servlet` for any protocol and `javax.servlet.http` for the HTTP protocol only.
3. **Hierarchy:** Servlet (interface) is implemented by GenericServlet (abstract class), which is extended by HttpServlet (abstract class), which is extended by our class.
4. **Servlet interface:** It is the root of the API; every servlet implements it directly or indirectly.
5. **Methods of Servlet:** It has five methods: `init()`, `service()`, `destroy()`, `getServletConfig()` and `getServletInfo()`.
6. **GenericServlet class:** A protocol-independent abstract class that implements Servlet and ServletConfig. Only its abstract method `service()` must be overridden.
7. **HttpServlet class:** Extends GenericServlet for HTTP. It already defines service(), which calls `doGet()`, `doPost()`, `doPut()` or `doDelete()`.
8. **Use of HttpServlet:** Our class should override doGet() or doPost() and should not override service().
9. **ServletRequest interface:** It carries the data sent by the client. Methods: `getParameter()`, `getParameterValues()`, `getParameterNames()`, `getRemoteAddr()`.
10. **ServletResponse interface:** It is used to send the output to the client. Methods: `setContentType()`, `getWriter()`, `getOutputStream()`.
11. **ServletConfig and ServletContext:** ServletConfig holds the init parameters of one servlet; ServletContext holds data shared by all servlets of the application.
12. **Other HTTP types:** HttpServletRequest, HttpServletResponse, HttpSession and Cookie are used for HTTP data and session tracking.
13. **Ways to create a servlet:** Implement Servlet, extend GenericServlet, or extend HttpServlet (most common).
14. **Conclusion:** The API hides the low-level network work, so the programmer only reads the request and writes the response.

**Roles at a glance:**

| Type | Kind | Role |
|---|---|---|
| Servlet | Interface | Declares life cycle methods |
| GenericServlet | Abstract class | Servlet for any protocol |
| HttpServlet | Abstract class | Servlet for HTTP |
| ServletRequest | Interface | Reads client data |
| ServletResponse | Interface | Sends output to client |

**Program (using GenericServlet):**

```java
import java.io.*;
import javax.servlet.*;

public class DateServlet extends GenericServlet {
    public void service(ServletRequest request, ServletResponse response)
            throws ServletException, IOException {
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        String name = request.getParameter("name");
        out.println("<h2>Hello " + name + "</h2>");
        out.println("<p>Date: " + new java.util.Date() + "</p>");
    }
}
```

**Output:**

```text
URL: http://localhost:8080/First/date?name=Ravi
The browser shows:  Hello Ravi
                    Date: (current date and time)
```

**L15. Explain the javax.servlet package and its important interfaces and classes. Discuss their role in servlet application development.**

<img src="images/oopj/u5_servlet_api.png" alt="Servlet API hierarchy" width="380">

*Fig: Servlet API hierarchy*

1. **Definition:** `javax.servlet` is the core package of the Servlet API. It has the basic interfaces and classes needed to write any servlet.
2. **Need:** It gives a fixed agreement between the servlet and the container, so the same servlet can run on any server. It does not depend on any protocol.
3. **Servlet interface:** Declares the life cycle methods `init()`, `service()` and `destroy()`, which the container calls.
4. **ServletRequest interface:** Represents the client request. `getParameter(name)` reads the form data.
5. **ServletResponse interface:** Represents the reply. `setContentType()` sets the type of output and `getWriter()` gives a PrintWriter.
6. **ServletConfig interface:** Gives one servlet its own initialization data from web.xml using `getInitParameter(name)`.
7. **ServletContext interface:** There is one object per web application, and all servlets share data with `setAttribute()` and `getAttribute()`.
8. **RequestDispatcher interface:** Sends the request to another servlet or page using `forward(req, res)`, or adds its output using `include(req, res)`.
9. **Filter and listener interfaces:** Filter checks the request before it reaches the servlet; ServletContextListener is informed when the application starts or stops.
10. **GenericServlet class:** An abstract class that implements Servlet and ServletConfig; we only override `service()`.
11. **Stream classes:** ServletInputStream reads binary data from the request, and ServletOutputStream writes binary data such as images.
12. **Exception classes:** ServletException shows a servlet problem, and UnavailableException shows that the servlet is not available.
13. **Role in development:** Import the package, extend GenericServlet (or HttpServlet built on it), read by ServletRequest and reply by ServletResponse.
14. **Conclusion:** It is the base package; `javax.servlet.http` extends it with HTTP features such as sessions and cookies.

**Important members:**

| Interface | Class | Purpose |
|---|---|---|
| Servlet | GenericServlet | Write a servlet |
| ServletRequest | ServletInputStream | Read data |
| ServletResponse | ServletOutputStream | Send data |
| ServletContextListener | ServletContextEvent | Application start, stop |
| ServletConfig | ServletException | Set up, report error |

**Example (using ServletConfig and ServletContext):**

```java
import java.io.*;
import javax.servlet.*;

public class ConfigServlet extends GenericServlet {
    public void service(ServletRequest request, ServletResponse response)
            throws ServletException, IOException {
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        ServletConfig config = getServletConfig();
        ServletContext context = getServletContext();
        out.println("Teacher: " + config.getInitParameter("teacher"));
        out.println("<br>Server: " + context.getServerInfo());
    }
}
```

**Output:**

```text
(web.xml has init-param teacher = Archana)
Teacher: Archana
Server: Apache Tomcat/9.0 (version installed)
```

**L16. Explain the javax.servlet.http package. Discuss HttpServlet, HttpServletRequest and HttpServletResponse with suitable examples.**

<img src="images/oopj/u5_servlet_api.png" alt="Servlet API hierarchy" width="380">

*Fig: Servlet API hierarchy*

1. **Definition:** `javax.servlet.http` is the package of the Servlet API that contains interfaces and classes for servlets that use the HTTP protocol.
2. **Need:** Web applications work on HTTP. This package adds GET and POST handling, headers, cookies and sessions to the basic `javax.servlet` package.
3. **Interfaces:** HttpServletRequest, HttpServletResponse and HttpSession.
4. **Classes:** HttpServlet and Cookie are the main classes.
5. **HttpServlet:** An abstract class that extends GenericServlet. Our servlet class extends it.
6. **Methods of HttpServlet:** `doGet()`, `doPost()`, `doPut()`, `doDelete()`; its `service()` method calls the correct one for each request.
7. **HttpServletRequest:** An interface that extends ServletRequest. Its object holds all the data sent by the browser.
8. **Methods of HttpServletRequest:** `getParameter()` reads form data, `getMethod()` gives GET or POST, and `getHeader()`, `getCookies()`, `getSession()` read other details.
9. **HttpServletResponse:** An interface that extends ServletResponse. Its object is used to send the output to the browser.
10. **Methods of HttpServletResponse:** `setContentType()`, `getWriter()`, `sendRedirect(url)`, `addCookie(c)` and `sendError(code)`.
11. **HttpSession:** Stores user data on the server between requests, using `setAttribute()` and `getAttribute()`.
12. **Cookie:** A small name-value text stored on the client computer, created by `new Cookie("user", "Ravi")`.
13. **Working:** The container creates the request and response objects for each request and passes them to doGet() or doPost().
14. **Conclusion:** Almost all real servlets use this package, because the web uses HTTP.

**Program:**

```java
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class InfoServlet extends HttpServlet {
    public void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        String name = request.getParameter("name");
        HttpSession session = request.getSession();
        session.setAttribute("user", name);
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        out.println("<h2>Welcome " + name + "</h2>");
        out.println("<p>Method: " + request.getMethod() + "</p>");
        out.println("<p>Session user: " + session.getAttribute("user") + "</p>");
    }
}
```

**Output:**

```text
URL: http://localhost:8080/First/info?name=Ravi
The browser shows:  Welcome Ravi
                    Method: GET
                    Session user: Ravi
```

**L17. Develop a simple servlet to accept a student's name and roll number from an HTML form and display the submitted details in the browser.**

<img src="images/oopj/servlet_flow_1.png" alt="Working of a servlet – step 1" width="380">

*Fig: Working of a servlet – step 1*

1. **Definition:** A form-handling servlet is a servlet that reads the data entered in an HTML form and sends back a dynamic web page.
2. **Parts of the application:** It has three files: `student.html` (form), `StudentServlet.java` (logic) and `web.xml` (URL mapping).
3. **HTML form:** The `<form>` tag has two text boxes, named `sname` and `roll`, and a submit button.
4. **action attribute:** `action="student"` gives the URL of the servlet to which the data is sent.
5. **method attribute:** `method="post"` sends the data in the request body, so it is not shown in the URL.
6. **Servlet class:** StudentServlet extends HttpServlet and overrides `doPost()`, because the form uses POST.
7. **Reading data:** `request.getParameter("sname")` returns the value of the text box; the name must be the same as in the HTML form.
8. **Response type:** `response.setContentType("text/html")` tells the browser that the output is an HTML page.
9. **Writing output:** `response.getWriter()` returns a PrintWriter, and `out.println()` sends the HTML tags and data to the browser.
10. **web.xml:** It maps the URL pattern `/student` to the class StudentServlet.
11. **Folder structure:** Keep student.html in `webapps/First`, web.xml in `WEB-INF` and the class file in `WEB-INF/classes`.
12. **Execution:** Start Tomcat and open `http://localhost:8080/First/student.html`; fill in the form and click Submit.
13. **Exceptions:** doPost() must declare ServletException and IOException, because getWriter() can throw IOException.
14. **Application:** The same method is used for login, registration and feedback pages.

**Form (student.html):**

```html
<html>
<body>
<form action="student" method="post">
    Name: <input type="text" name="sname"><br>
    Roll No: <input type="text" name="roll"><br>
    <input type="submit" value="Submit">
</form>
</body>
</html>
```

**Program (StudentServlet.java):**

```java
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class StudentServlet extends HttpServlet {
    public void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        String name = request.getParameter("sname");
        String roll = request.getParameter("roll");
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        out.println("<html><body>");
        out.println("<h2>Student Details</h2>");
        out.println("<p>Name: " + name + "</p>");
        out.println("<p>Roll No: " + roll + "</p>");
        out.println("</body></html>");
    }
}
```

**web.xml:**

```xml
<web-app>
    <servlet>
        <servlet-name>student</servlet-name>
        <servlet-class>StudentServlet</servlet-class>
    </servlet>
    <servlet-mapping>
        <servlet-name>student</servlet-name>
        <url-pattern>/student</url-pattern>
    </servlet-mapping>
</web-app>
```

**Output:**

```text
Enter Name = Ravi, Roll No = 101 and click Submit.
The browser shows:  Student Details
                    Name: Ravi
                    Roll No: 101
```

**L18. Explain how servlet parameters are read using getParameter(). Develop a servlet to accept username and password from an HTML form and display an appropriate response.**

<img src="images/oopj/servlet_flow_1.png" alt="Working of a servlet – step 1" width="380">

*Fig: Working of a servlet – step 1*

1. **Definition:** Servlet parameters are name-value pairs sent by the client to the servlet, through an HTML form or the query string of the URL.
2. **getParameter():** A method of ServletRequest that returns the value of one parameter. Syntax: `String v = request.getParameter("name");`
3. **Argument:** The argument must match the `name` attribute of the HTML input. It is case-sensitive.
4. **Return value:** It always returns a String. It returns **null** if no such parameter exists, and an empty string if the box is left empty.
5. **Number conversion:** Numbers must be converted, for example `int age = Integer.parseInt(request.getParameter("age"));`
6. **getParameterValues():** Returns a String array, used when one name has many values, such as check boxes.
7. **getParameterNames():** Returns an Enumeration with the names of all the parameters in the request.
8. **GET and POST:** getParameter() works in the same way in both doGet() and doPost().
9. **POST for login:** The login form uses `method="post"`, so that the password is not seen in the address bar.
10. **Password box:** `<input type="password">` hides the characters typed on the screen.
11. **Working of the program:** The servlet reads both parameters and compares them with the correct values using `equals()`.
12. **Null safety:** `"admin".equals(user)` is written in this order, so no NullPointerException occurs if user is null.
13. **Response:** If both match, a welcome message is displayed; otherwise "Invalid username or password" is displayed.
14. **Improvement:** In a real application, the values are checked with a database using JDBC, and HTTPS is used for security.

**Form (login.html):**

```html
<html>
<body>
<form action="login" method="post">
    Username: <input type="text" name="user"><br>
    Password: <input type="password" name="pass"><br>
    <input type="submit" value="Login">
</form>
</body>
</html>
```

**Program (LoginServlet.java):**

```java
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class LoginServlet extends HttpServlet {
    public void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        String user = request.getParameter("user");
        String pass = request.getParameter("pass");
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        if ("admin".equals(user) && "java123".equals(pass))
            out.println("<h2>Welcome " + user + "</h2>");
        else
            out.println("<h2>Invalid username or password</h2>");
    }
}
```

**web.xml:**

```xml
<web-app>
    <servlet>
        <servlet-name>login</servlet-name>
        <servlet-class>LoginServlet</servlet-class>
    </servlet>
    <servlet-mapping>
        <servlet-name>login</servlet-name>
        <url-pattern>/login</url-pattern>
    </servlet-mapping>
</web-app>
```

**Output:**

```text
Username = admin, Password = java123  ->  Welcome admin
Username = ravi,  Password = 1234     ->  Invalid username or password
```

**L19. Differentiate between HTTP GET and POST requests. Develop a servlet application demonstrating the handling of both doGet() and doPost() methods.**

<img src="images/oopj/u5_get_post.png" alt="GET and POST" width="380">

*Fig: GET and POST*

1. **Definition:** GET and POST are HTTP request methods, which tell the server how the client is sending its data.
2. **GET request:** It is mainly used to **get data** from the server. It is the default method of a browser.
3. **Data in GET:** Data is added to the URL after `?` as a query string. Example: `greet?name=Ravi&age=19`.
4. **Limits of GET:** Data is visible in the address bar, and its length is limited by the browser and server.
5. **Use of GET:** It can be bookmarked and cached, so it is used for searching and reading pages.
6. **POST request:** It is mainly used to **send data** to the server, to store or change something.
7. **Data in POST:** Data is sent inside the request body, so it is not seen in the URL and has no fixed limit in HTTP.
8. **Use of POST:** It cannot be bookmarked; it is used for login, registration, payment and file upload.
9. **doGet() method:** The service() method of HttpServlet calls doGet() for a GET request.
10. **doPost() method:** The service() method calls doPost() for a POST request.
11. **Same parameters:** Both take HttpServletRequest and HttpServletResponse, and both throw ServletException and IOException.
12. **Error 405:** If the form uses POST and the servlet has only doGet(), the server gives error 405 (Method Not Allowed).
13. **Idempotent:** Repeating GET does not change the server data, but repeating POST may store the same data twice.
14. **Security note:** POST only hides the data from the URL and does not encrypt it; HTTPS is needed for real security.

**Difference between GET and POST:**

| Point | GET | POST |
|---|---|---|
| Purpose | Get data from server | Send data to server |
| Data sent in | URL (query string) | Request body |
| Visibility | Visible in address bar | Not visible in URL |
| Data size | Limited | Large |
| Bookmark | Possible | Not possible |
| Caching | Can be cached | Not cached normally |
| Servlet method | doGet() | doPost() |
| Use | Search | Login, upload |

**Form (greet.html):**

```html
<html>
<body>
<form action="greet" method="get">
    Name: <input type="text" name="name">
    <input type="submit" value="Send by GET">
</form>
<form action="greet" method="post">
    Name: <input type="text" name="name">
    <input type="submit" value="Send by POST">
</form>
</body>
</html>
```

**Program (GreetServlet.java):**

```java
import java.io.*;
import javax.servlet.*;
import javax.servlet.annotation.*;
import javax.servlet.http.*;

@WebServlet("/greet")      // no web.xml needed
public class GreetServlet extends HttpServlet {
    public void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        String name = request.getParameter("name");
        out.println("<h2>GET request: Hello " + name + "</h2>");
    }

    public void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        String name = request.getParameter("name");
        out.println("<h2>POST request: Hello " + name + "</h2>");
    }
}
```

**Output:**

```text
Type Ravi and click Send by GET:
  URL  : http://localhost:8080/First/greet?name=Ravi
  Page : GET request: Hello Ravi
Type Ravi and click Send by POST:
  URL  : http://localhost:8080/First/greet
  Page : POST request: Hello Ravi
```

**L20. Develop a complete servlet-based application to calculate an employee's salary. Accept employee details through an HTML form, retrieve request parameters, calculate the gross salary and send the result through an HTTP response.**

<img src="images/oopj/u5_salary.png" alt="Employee salary output" width="380">

*Fig: Employee salary output*

1. **Definition:** This is a web application in which an HTML form accepts employee details, and a servlet calculates the gross salary and returns it as a web page.
2. **Input:** Employee name, employee ID and basic salary are entered in the form.
3. **Formulas:** HRA = 20% of basic, DA = 50% of basic, and Gross salary = Basic + HRA + DA. (Percentages are assumed.)
4. **Files:** The application has `salary.html` (form), `SalaryServlet.java` (logic) and `web.xml` (mapping).
5. **HTML form:** The form uses `action="salary"` and `method="post"`. The `name` attributes are ename, eid and basic.
6. **Servlet class:** SalaryServlet extends HttpServlet and overrides `doPost()` to handle the POST request.
7. **Retrieving parameters:** `request.getParameter("ename")` returns the value typed in the form as a String.
8. **Conversion:** The basic salary is converted from String to number using `Double.parseDouble()`.
9. **Calculation:** The servlet calculates HRA, DA and gross salary and keeps them in double variables.
10. **Response:** `setContentType("text/html")` sets the output type, and PrintWriter sends the result as HTML to the browser.
11. **Mapping:** web.xml connects the URL pattern `/salary` with the class SalaryServlet.
12. **Deployment:** Keep salary.html in `webapps/First`, web.xml in `WEB-INF` and SalaryServlet.class in `WEB-INF/classes`; then start Tomcat.
13. **Validation:** If the basic salary is not a number, NumberFormatException is caught and an error message is shown.
14. **Conclusion:** The application shows the complete request, process and response cycle; it can be extended with JDBC to store the salary.

**Form (salary.html):**

```html
<html>
<body>
<h2>Employee Salary</h2>
<form action="salary" method="post">
    Name: <input type="text" name="ename"><br>
    Emp ID: <input type="text" name="eid"><br>
    Basic Salary: <input type="text" name="basic"><br>
    <input type="submit" value="Calculate">
</form>
</body>
</html>
```

**Program (SalaryServlet.java):**

```java
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class SalaryServlet extends HttpServlet {
    public void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        String name = request.getParameter("ename");
        String id = request.getParameter("eid");
        try {
            double basic = Double.parseDouble(request.getParameter("basic"));
            double hra = basic * 20 / 100;
            double da = basic * 50 / 100;
            double gross = basic + hra + da;
            out.println("<h2>Salary Details</h2>");
            out.println("<p>Name: " + name + "</p>");
            out.println("<p>Emp ID: " + id + "</p>");
            out.println("<p>Basic: " + basic + "</p>");
            out.println("<p>HRA: " + hra + "</p>");
            out.println("<p>DA: " + da + "</p>");
            out.println("<h3>Gross Salary: " + gross + "</h3>");
        } catch (NumberFormatException e) {
            out.println("<h3>Enter a valid basic salary</h3>");
        }
    }
}
```

**web.xml:**

```xml
<web-app>
    <servlet>
        <servlet-name>salary</servlet-name>
        <servlet-class>SalaryServlet</servlet-class>
    </servlet>
    <servlet-mapping>
        <servlet-name>salary</servlet-name>
        <url-pattern>/salary</url-pattern>
    </servlet-mapping>
</web-app>
```

**Output:**

```text
Input : Name = Ravi, Emp ID = E101, Basic Salary = 20000
Page  : Salary Details
        Name: Ravi
        Emp ID: E101
        Basic: 20000.0
        HRA: 4000.0
        DA: 10000.0
        Gross Salary: 34000.0
```
