# OOP using Java

## Unit 1 - OOP Concepts, Java Basics, Inheritance, Polymorphism

### OOP principles (imp)

<img src="images/oopj/u1_oop_pillars.png" alt="Four principles of OOP" width="380">

*Fig: Four principles of OOP*

**Def:** **OOP** (Object Oriented Programming) is a programming paradigm in which every program follows the concept of object. It is a way of writing programs based on objects.

1. **Encapsulation:** process of combining data and code into a single unit (class). Data = variables, code = methods. Variables are made `private` and accessed by public methods (data hiding). Ex: a capsule.
2. **Inheritance:** process of acquiring the properties and behaviours of one class into another class, using `extends`. Giver = parent / base / super class. Receiver = child / derived / sub class. Base class never receives anything from the derived class.
3. **Polymorphism:** process of defining the same method with different implementation (poly = many, morph = forms). Done by **method overloading** (same name, different parameters) and **method overriding** (same name, same parameters).
4. **Abstraction:** hiding the internal details and showing only essential functionality. Ex: we drive a car without knowing how the brake system works.

**Object:** real world entity which has state (data) and behaviour (methods). Ex: student, car.

**Class:** blueprint from which objects are created.

**Message passing:** objects communicate by calling each other's methods.

**Q. Differentiate procedure oriented and object oriented programming.**

| POP | OOP |
|---|---|
| Program divided into functions | Program divided into objects |
| Top-down approach | Bottom-up approach |
| Data moves freely, less secure | Data is hidden, more secure |
| No access specifiers | private, public, protected |
| No inheritance, no overloading | Has inheritance, overloading, overriding |
| Ex: C, Pascal, FORTRAN | Ex: Java, C++, Python |

### Benefits of OOP

**Definition:** Object oriented programming (OOP) is a programming method that organises a program around objects (data and the methods that work on it). Its benefits over procedure oriented programming are given below.

1. **Reusability:** inheritance removes redundant code, so development time is saved and productivity is high.
2. **Data security:** data hiding helps to build secure programs.
3. **Modularity:** program is broken into bit-sized problems (one object at a time), so easy to test and to partition the work.
4. Easily upgraded from small to large systems; less maintenance cost, better quality.
5. Multiple objects can co-exist without interference.
6. Objects of the problem domain map directly to objects in the program.
7. Message passing makes the interface with external systems simple.
8. Data-centered design captures more details of the model.

### Java buzzwords

Java was developed by **James Gosling** and team at **Sun Microsystems** in 1991 (first name Oak), released in 1995.

**Def:** The list of key features of Java given by the Java team is called **Java buzzwords** (11).

1. **Simple:** syntax like C, OOP like C++. Pointers, operator overloading, structures, unions are removed.
2. **Secure:** no pointers; applet cannot access other parts of the computer, so no virus.
3. **Portable:** runs on any computer or OS; size of data types is fixed (int is always 4 bytes).
4. **Object-oriented:** everything is in classes and objects; primitives become objects using wrapper classes.
5. **Robust:** strong memory management (garbage collector), strictly typed, exception handling.
6. **Architecture-neutral (platform independent):** because of JVM. "Write once, run anywhere, any time, forever".
7. **Multi-threaded:** does multiple operations simultaneously.
8. **Interpreted:** compiled to bytecode, which the JVM interprets to machine code.
9. **High performance:** JIT (Just In Time) compiler.
10. **Distributed:** supports TCP/IP and RMI (Remote Method Invocation: calling methods across a network).
11. **Dynamic:** classes are loaded at run time; memory is allocated and freed dynamically.

Note: Java is not 100% pure OOP because primitive data types are not objects.

### Bytecode and execution of a Java program (imp)

<img src="images/oopj/u1_execution.png" alt="Compilation and execution of a Java program" width="380">

*Fig: Compilation and execution of a Java program*

<img src="images/oopj/u1_jdk_jre_jvm.png" alt="JDK, JRE and JVM" width="380">

*Fig: JDK, JRE and JVM*

**Def:** **Bytecode** is the intermediate code produced by the Java compiler (`javac`). It is stored in the `.class` file and executed by the JVM.

**Steps:**

1. Create the source code: `Simple.java`
2. Compile: `javac Simple.java` gives `Simple.class` (bytecode)
3. Run: `java Simple`

- Every OS has its own JVM, so the same bytecode runs anywhere. ∴ Java is **platform independent** (but JVM is platform dependent).
- **JVM** (Java Virtual Machine): executes bytecode. Parts: class loader, bytecode verifier, interpreter / JIT.
- **JRE** (Java Runtime Environment) = JVM + library classes. Needed to run programs.
- **JDK** (Java Development Kit) = JRE + tools (javac, java, javadoc, appletviewer). Needed to develop programs.

```java
class Simple {
    public static void main(String args[]) {
        System.out.println("Hello Java");
    }
}
```

**Q. Explain `public static void main(String args[])`.**

- `public`: JVM can call it from outside the class.
- `static`: JVM calls it without creating an object (saves memory).
- `void`: returns nothing.
- `main`: starting point of the program.
- `String args[]`: stores command-line arguments.
- `System.out.println()`: System is a class, out is an object of PrintStream, println() prints and goes to next line.

### Applet and application program

**Applet:** special program embedded in a web page to generate dynamic content. Runs inside the browser at client side.

**Application:** stand-alone program which starts from `main()`.

| Applet | Application |
|---|---|
| No main(); uses init(), start(), paint(), stop(), destroy() | Starts from main() |
| Runs in browser / appletviewer | Runs by `java` command |
| Extends Applet class | Any class |
| Restricted (sandbox), no file access | Full access to system |

- Advantages of applet: less response time (client side), secured, runs on many platforms (Linux, Windows, Mac OS).
- Drawback: plugin is required at the client browser.

```java
import java.applet.Applet;
import java.awt.Graphics;
/* <applet code="HelloApplet" width=300 height=100></applet> */
public class HelloApplet extends Applet {
    public void paint(Graphics g) {
        g.drawString("Hello from Applet", 50, 50);
    }
}
// javac HelloApplet.java   then   appletviewer HelloApplet.java
```

### Tokens

**Def:** The smallest individual units of a program are called **tokens**.

**Types of tokens:**

1. **Keywords:** reserved words with fixed meaning: class, int, if, while (50 keywords).
2. **Identifiers:** names given to classes, variables and methods: sum, Student.
3. **Literals:** constant values: 10, 3.5, 'A', "Hello", true.
4. **Operators:** symbols that do operations: +, ==, &&, =.
5. **Separators:** ( ) { } [ ] ; , .
6. **Comments** are not tokens; the compiler ignores them.

**Identifier rules:** letters, digits, underscore and dollar sign allowed; must not start with a digit; cannot be a keyword; case sensitive.

### Data types, variables, arrays

<img src="images/oopj/u1_data_types.png" alt="Data types in Java" width="380">

*Fig: Data types in Java*

**Data type:** category of data stored in a variable.

- **Primitive:** built-in; tells the type of value and memory size.
- **Non-primitive:** reference or user-created types; default value `null`. Ex: String, Array, Class, Interface, List, Queue, Stack.

| Type | Size | Range | Default |
|---|---|---|---|
| byte | 1 byte | -128 to 127 | 0 |
| short | 2 bytes | -32768 to 32767 | 0 |
| int | 4 bytes | about -2.1 to 2.1 billion | 0 |
| long | 8 bytes | very large (100L) | 0L |
| float | 4 bytes | 6-7 decimal digits (3.5f) | 0.0f |
| double | 8 bytes | about 15 decimal digits | 0.0 |
| char | 2 bytes | 0 to 65535 (Unicode) | '\u0000' |
| boolean | 1 bit | true / false | false |

char is 2 bytes because Java uses Unicode.

**Variable:** named memory location used to store a data value.

| Variable | Declared | Copies | Default value |
|---|---|---|---|
| Local | inside a method / block | created at each call | no, must be initialised |
| Instance | inside class, outside methods | one per object | yes |
| Static (class) | with `static` | one per class | yes |
| Final | with `final` | constant, assigned only once | - |

**Array:** collection of similar data values with a single name, accessed by index (0 to size-1). Arrays are objects created using `new`.

- One dimensional: `int a[] = new int[5];` or `int list[] = {10, 20, 30};`
- Multi dimensional (arrays of arrays): `int m[][] = new int[3][3];`
- Jagged array: rows of different length, `int j[][] = new int[3][];`
- Wrong index gives ArrayIndexOutOfBoundsException.

**Q. Write a program to find the sum and largest element of an array.**

```java
class ArrayDemo {
    public static void main(String[] args) {
        int[] a = {12, 45, 7, 89, 23};
        int sum = 0, max = a[0];
        for (int x : a) {
            sum = sum + x;
            if (x > max) max = x;
        }
        System.out.println("Sum = " + sum);
        System.out.println("Largest = " + max);

        int[][] m = { {1, 2, 3}, {4, 5, 6} };     // two dimensional
        for (int i = 0; i < 2; i++) {
            for (int j = 0; j < 3; j++)
                System.out.print(m[i][j] + " ");
            System.out.println();
        }
    }
}
```

```text
Sum = 176
Largest = 89
1 2 3
4 5 6
```

### Operators and expressions (imp)

**Operator:** symbol used to perform arithmetic and logical operations.

**Operand:** value on which the operator works.

**Expression:** collection of operators and operands that represents a specific value.

| Type | Operators | Example |
|---|---|---|
| Arithmetic | + - * / % | 7 / 2 = 3, 7 % 3 = 1 |
| Relational | < > <= >= == != | 5 > 3 is true |
| Logical | && (and), ! (not), or | (a > 0 && b > 0) |
| Assignment | = += -= *= /= | a += 5 is a = a + 5 |
| Unary | ++ -- | a++, --b |
| Bitwise | & ^ ~ << >> and or | see below |
| Conditional | ? : | max = (a > b) ? a : b; |

**Bitwise example:** A = 25 (11001), B = 20 (10100)

```text
A & B = 16  (10000)      A | B = 29  (11101)
A ^ B = 13  (01101)      ~A    = -26
A << 2 = 100             A >> 2 = 6
```

**Pre and post increment:**

```java
// fragment
int a = 5;
int b = a++;     // b = 5, then a = 6
int c = ++a;     // a = 7, then c = 7
```

**Precedence:** decides which operator is evaluated first. `10 + 4 * 2 = 18`. Order: ( ) , ++ -- ! , * / % , + - , < > , == != , && , or , ?: , =

**Associativity:** order when precedence is equal. Left to right; assignment is right to left (`a = b = 5`).

### Control statements

<img src="images/oopj/u1_loops.png" alt="Flowcharts of while, do-while and for" width="380">

*Fig: Flowcharts of while, do-while and for*

**Def:** Statements which change the normal sequential flow of the program.

1. **Selection:** if, if-else, nested if, if-else-if, switch
2. **Iterative (loops):** while, do-while, for, for-each
3. **Jump:** break, continue, return

| while | do-while |
|---|---|
| Entry control loop | Exit control loop |
| Condition checked first | Condition checked last |
| May run 0 times | Runs at least once |
| `while(cond) { }` | `do { } while(cond);` |

| break | continue |
|---|---|
| Ends the loop or switch | Skips only the current iteration |
| Control goes out of the loop | Control goes to next iteration |
| Used in loops and switch | Used only in loops |

- **for:** used when number of iterations is known. `for(init; condition; update)`
- **for-each (enhanced for):** from Java 5, visits every element of array / collection, cannot skip any element. `for(int x : a)`

```java
class ControlDemo {
    public static void main(String[] args) {
        int marks = 78;
        if (marks >= 90)      System.out.println("Grade A");
        else if (marks >= 75) System.out.println("Grade B");
        else                  System.out.println("Grade C");

        int day = 2;
        switch (day) {
            case 1: System.out.println("Monday"); break;
            case 2: System.out.println("Tuesday"); break;
            default: System.out.println("Invalid day");
        }
        for (int n = 1; n <= 10; n++) {
            if (n == 5) continue;      // skip 5
            if (n == 8) break;         // stop at 8
            System.out.print(n + " ");
        }
    }
}
```

```text
Grade B
Tuesday
1 2 3 4 6 7
```

Without `break`, switch control falls to the next case (fall through).

### Type casting and type conversion (imp)

<img src="images/oopj/u1_widening.png" alt="Widening and narrowing" width="380">

*Fig: Widening and narrowing*

**Definition:** Changing a value of one data type into another data type is called type conversion (automatic, widening) or type casting (explicit, by the programmer, narrowing).

| Type casting | Type conversion |
|---|---|
| Done by the programmer using casting operator ( ) | Done automatically by the compiler |
| During program design | At compile time |
| Destination may be smaller: **narrowing** | Destination cannot be smaller: **widening** |
| Compatible and incompatible types | Only compatible types |
| Data may be lost | No data loss |
| `int i = (int) 9.7;` gives 9 | `int x = 30; float y = x;` gives 30.0 |

> byte → short → int → long → float → double

- Syntax: `destination_datatype = (target_datatype) variable;`
- `byte b = (byte) 300;` gives 44 (300 % 256). `char c = (char) 65;` gives A.
- **Type promotion:** byte, short, char are promoted to int in an expression. `byte z = x + y;` is an error.

### Classes and objects (imp)

<img src="images/oopj/u1_class_object.png" alt="Class and its objects" width="380">

*Fig: Class and its objects*

**Class:** template / blueprint that describes the behaviour and state of its objects.

**Object:** instance of a class, has states and behaviours. Ex: Dog: colour, name, breed (states); barking, wagging tail, eating (behaviours).

**3 steps to create an object:** `Student s1 = new Student();`

1. Declaration: `Student s1`
2. Instantiation: `new`
3. Initialization: constructor call `Student()`

```java
class Student {
    int rollNo;
    String name;
    void display() {
        System.out.println(rollNo + " " + name);
    }
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.rollNo = 101;
        s1.name = "Ravi";
        s1.display();              // 101 Ravi
    }
}
```

**Method:** block of statements under a name that executes only when it is called. Advantage: code re-usability.

- Syntax: `accessModifier returnType methodName(parameters) { }`
- Java uses **call by value** only.
- **Variable arguments:** method which accepts any number of arguments of same type. `void sum(int... a)`

### Constructors (imp)

<img src="images/oopj/u1_constructor_chain.png" alt="Constructor chaining with this( )" width="380">

*Fig: Constructor chaining with this( )*

**Def:** A **constructor** initializes an object when it is created. Same name as class, no return type.

**Rules:**

1. Name must be same as the class name.
2. No return type, not even void.
3. Called automatically by `new`.
4. It can be overloaded. It cannot be static, final or abstract.

**Types:**

1. **Default / no-argument:** if we don't write any, the compiler gives one (sets members to zero / null).
2. **Parameterized:** takes values.
3. **Copy constructor:** copies another object of the same class (we have to write it).

**Constructor overloading:** more than one constructor with different parameter lists.

```java
class Box {
    double w, h, d;
    Box() { w = h = d = 1; }                        // no-argument
    Box(double w, double h, double d) {             // parameterized
        this.w = w; this.h = h; this.d = d;
    }
    Box(Box b) { this(b.w, b.h, b.d); }             // copy, calls the above one
    double volume() { return w * h * d; }

    public static void main(String[] args) {
        Box b1 = new Box();
        Box b2 = new Box(2, 3, 4);
        Box b3 = new Box(b2);
        System.out.println(b1.volume() + " " + b2.volume() + " " + b3.volume());
    }
}
```

```text
1.0 24.0 24.0
```

| Constructor | Method |
|---|---|
| Same name as class | Any name |
| No return type | Must have a return type or void |
| Called automatically with new | Called by us |
| Initializes the object | Performs a task |
| Not inherited | Inherited |

- **Constructor chaining:** one constructor calling another by `this()` (same class) or `super()` (parent). Must be the first statement.
- **Instance initializer block** `{ }`: runs for every object, before the constructor body.
- Order: static block, then instance block, then constructor.

### Access control (imp)

<img src="images/oopj/u1_access.png" alt="Access modifiers" width="380">

*Fig: Access modifiers*

**Def:** **Access specifiers (modifiers)** restrict the scope or accessibility of a class, constructor, variable, method. There are four: private, default, protected, public.

| Modifier | Same class | Same package | Child in other package | Other package |
|---|---|---|---|---|
| private | Yes | No | No | No |
| default | Yes | Yes | No | No |
| protected | Yes | Yes | Yes | No |
| public | Yes | Yes | Yes | Yes |

- A class cannot be private unless it is an inner class.
- private data + public methods = encapsulation.

```java
class Person {
    private String name;                          // hidden
    public void setName(String n) { name = n; }
    public String getName() { return name; }
}
// p.name = "Ravi";      error, name is private
// p.setName("Ravi");    correct
```

### this keyword (imp)

**Def:** **this** is a reference variable that refers to the current object.

**6 uses:**

1. Refer current class instance variable.
2. Invoke current class method.
3. `this()` invokes current class constructor (must be first statement).
4. Pass as argument in a method call.
5. Pass as argument in a constructor call.
6. Return the current class object.

```java
class Student {
    int rollno;
    String name, course;
    float fee;
    Student(int rollno, String name, String course) {
        this.rollno = rollno;          // instance variable = parameter
        this.name = name;
        this.course = course;
    }
    Student(int rollno, String name, String course, float fee) {
        this(rollno, name, course);    // reusing constructor
        this.fee = fee;
    }
    void display() { System.out.println(rollno + " " + name + " " + course + " " + fee); }
    public static void main(String args[]) {
        new Student(111, "ankit", "java").display();
        new Student(112, "sumit", "java", 6000f).display();
    }
}
```

```text
111 ankit java 0.0
112 sumit java 6000.0
```

Without `this` (`rollno = rollno;`) the output is `0 null 0.0`.

### Garbage collection (imp)

<img src="images/oopj/u1_gc.png" alt="Garbage collection" width="380">

*Fig: Garbage collection*

**Def:** Garbage means unreferenced objects. **Garbage collection** is the process of reclaiming the runtime unused memory automatically. (C uses free(), C++ uses delete.)

**Ways to make an object unreferenced:**

1. By nulling: `e = null;`
2. By assigning to another: `e1 = e2;`
3. Anonymous object: `new Employee();`

- Advantages: memory efficient, done automatically by the **garbage collector** (a daemon thread of JVM).
- `gc()`: in System and Runtime classes, requests the JVM to run the collector.
- `finalize()`: method of Object class, called before the object is collected, for cleanup (deprecated now).

```java
public class TestGarbage1 {
    public void finalize() { System.out.println("object is garbage collected"); }
    public static void main(String args[]) {
        TestGarbage1 s1 = new TestGarbage1();
        s1 = null;
        System.gc();
    }
}
```

### Method overloading (imp)

**Def:** When a class has two or more methods with the same name but different parameters, it is **method overloading**. It is compile-time (ad hoc) polymorphism. It makes the program readable.

1. Methods have the **same name** in the same class.
2. Parameters must differ in **number, type or order**.
3. Changing only the return type is not overloading (error).
4. The compiler decides which method to call by the arguments, so it is **static binding**.
5. Constructors can also be overloaded.
6. Ex: `println()` is overloaded for int, double, String.

```java
class ExampleOverloading {
    static int min(int a, int b)          { return (a < b) ? a : b; }
    static double min(double a, double b) { return (a < b) ? a : b; }
    public static void main(String[] args) {
        System.out.println(min(11, 6));
        System.out.println(min(7.3, 9.4));
    }
}
```

**Output:**

```text
6
7.3
```

### static keyword (imp)

<img src="images/oopj/u1_static.png" alt="Static variable shared by all objects" width="380">

*Fig: Static variable shared by all objects*

**Def:** **static** is used for memory management. Static members belong to the class, not to objects. Used with variable, method, block, nested class.

1. **Static variable:** common property of all objects (college name). Gets memory only once, at class loading.
2. **Static method:** called without object (class name). Cannot use non-static members directly; cannot use `this` and `super`.
3. **Static block:** used to initialize static data; runs once at class loading, before main().

```java
class Counter {
    static int count = 0;
    static { System.out.println("static block"); }
    Counter() { count++; }
    static void show() { System.out.println("Objects = " + count); }
    public static void main(String args[]) {
        new Counter(); new Counter(); new Counter();
        Counter.show();
    }
}
```

```text
static block
Objects = 3
```

| Static variable | Instance variable |
|---|---|
| One copy for the class | One copy for each object |
| Memory when class is loaded | Memory when object is created |
| `Student.college` | `s1.rollNo` |

**Q. Can we execute a program without main()?** No. Till JDK 1.6 it was possible by a static block; from JDK 1.7 it is not.

### final keyword (imp)

**Definition:** `final` is a non-access modifier used to restrict a variable, method or class: the value, the method or the class cannot be changed later.

- **final variable:** constant, value cannot change. `final double PI = 3.14;`
- **final method:** cannot be overridden.
- **final class:** cannot be inherited. Ex: String, Math.
- **Blank final variable:** final variable not initialised at declaration; must be initialised in the constructor.

| final | finally | finalize |
|---|---|---|
| keyword | block | method |
| stops change / overriding / inheritance | always runs after try-catch | called before garbage collection |

### Nested and inner classes

<img src="images/oopj/u1_inner_classes.png" alt="Nested and inner classes" width="380">

*Fig: Nested and inner classes*

**Def:** A class defined within another class is a **nested class**. It groups classes used in one place, increases encapsulation, gives readable and maintainable code. It can access private members of the outer class.

**Types:** static nested class, and inner class (non-static). Special inner classes: **local** (inside a method) and **anonymous** (no name).

| Inner class | Static nested class |
|---|---|
| Needs outer object | No outer object needed |
| `outer.new Inner()` | `new Outer.Nested()` |
| Uses static and non-static members of outer | Uses only static members directly |
| Cannot have main() (older Java) | Can have main() |

```java
class Outer {
    static int x = 10;
    private int y = 20;
    static class Nested {
        void show() { System.out.println("x = " + x); }
    }
    class Inner {
        void show() { System.out.println("y = " + y); }
    }
    public static void main(String[] args) {
        Outer.Nested n = new Outer.Nested();
        n.show();                                  // x = 10
        Outer o = new Outer();
        Outer.Inner in = o.new Inner();
        in.show();                                 // y = 20
        Runnable r = new Runnable() {              // anonymous inner class
            public void run() { System.out.println("no name class"); }
        };
        r.run();
    }
}
```

### String class

<img src="images/oopj/u1_string_pool.png" alt="String pool and heap" width="380">

*Fig: String pool and heap*

**Def:** A **string** is a sequence of characters surrounded by double quotes. It is an object of class `String` (java.lang), which implements Serializable, Comparable, CharSequence. String objects are **immutable** (cannot be changed).

**Two ways:** literal `String s = "Java";` and constructor `new String("Java")`.

Let s = "Hello Java"

| Method | Use | Result |
|---|---|---|
| s.length() | number of characters | 10 |
| s.charAt(1) | character at index | e |
| s.substring(0, 5) | part of string | Hello |
| s.indexOf("Java") | first position | 6 |
| s.toUpperCase() | capitals | HELLO JAVA |
| s.equals("hello java") | compare content | false |
| s.equalsIgnoreCase("hello java") | ignore case | true |
| "A".compareTo("B") | 0 if equal | -1 |
| "Hi".concat("!") | join | Hi! |
| " hi ".trim() | remove end spaces | hi |
| s.replace('a', 'o') | replace | Hello Jovo |
| "a,b".split(",") | break into array | a b |

**== and equals():** `==` compares references, `equals()` compares content.

```java
// fragment
String a = "Java", b = "Java";
String c = new String("Java");
System.out.println(a == b);        // true  (same pool object)
System.out.println(a == c);        // false (different objects)
System.out.println(a.equals(c));   // true  (same content)
```

| String | StringBuffer | StringBuilder |
|---|---|---|
| Immutable | Mutable | Mutable |
| Thread-safe | Thread-safe (synchronized) | Not thread-safe |
| Slow for many changes | Slower than builder | Fastest |

Note: a String is never modified; a new String object is created.

### Command-line arguments

**Def:** Information that directly follows the program's name on the command line when it is executed. Stored as strings in the String array passed to `main()`.

1. They are passed when the program is run: `java Sum 10 20`.
2. They are stored in `String args[]` of `main()`: args[0] = "10", args[1] = "20".
3. `args.length` gives the number of arguments.
4. They are strings, so numbers are converted using `Integer.parseInt()`.
5. If an argument is missing, `ArrayIndexOutOfBoundsException` occurs.

```java
class Sum {
    public static void main(String args[]) {
        int a = Integer.parseInt(args[0]);
        int b = Integer.parseInt(args[1]);
        System.out.println("Sum = " + (a + b));
    }
}
```

Compile with `javac Sum.java` and run with `java Sum 10 20`.

**Output:**

```text
Sum = 30
```

### Inheritance (imp)

<img src="images/oopj/u1_inheritance_types.png" alt="Types of inheritance" width="380">

*Fig: Types of inheritance*

**Def:** **Inheritance** is the process of acquiring the properties of one class to another class, using `extends`. Advantage: code re-usability. It is an IS-A relationship (Dog IS-A Animal).

**5 types:**

1. **Single (simple):** one child from one parent.
2. **Multi-level:** child from an already derived class (A, B, C).
3. **Hierarchical:** two or more children from one parent.
4. **Multiple:** one child from many parents. Not supported in Java with classes.
5. **Hybrid:** mix of two or more types.

**Q. Why is multiple inheritance not supported in Java?** Because of ambiguity (diamond problem): if both parents have the same method, the compiler cannot decide which one to call. It is achieved by interfaces.

```java
class Animal {
    void eat() { System.out.println("eating"); }
}
class Dog extends Animal {                  // single
    void bark() { System.out.println("barking"); }
}
class Puppy extends Dog {                   // multi-level
    void weep() { System.out.println("weeping"); }
}
class Cat extends Animal {                  // hierarchical (Dog and Cat)
    void meow() { System.out.println("meowing"); }
}
class InheritDemo {
    public static void main(String[] args) {
        Puppy p = new Puppy();
        p.eat(); p.bark(); p.weep();
        new Cat().meow();
    }
}
```

```text
eating
barking
weeping
meowing
```

**Member access rules:**

| Parent member | In child class |
|---|---|
| private | Not accessible |
| default | Only if same package |
| protected | Accessible in any package |
| public | Accessible everywhere |

Constructors are not inherited, but the parent constructor runs first (parent to child order).

### super keyword (imp)

<img src="images/oopj/u1_super.png" alt="this and super" width="380">

*Fig: this and super*

**Def:** **super** refers to the immediate parent class object.

1. `super.variable`: parent data member (when names are same).
2. `super.method()`: parent method.
3. `super()`: parent constructor, must be first statement. Default constructor is called automatically, parameterized one must be called by `super(...)`.

```java
class Person {
    String name = "Person";
    Person(String n) { System.out.println("Person : " + n); }
    void show() { System.out.println("Person show()"); }
}
class Student extends Person {
    String name = "Student";
    Student() { super("Ravi"); }          // parent constructor
    void show() {
        super.show();                     // parent method
        System.out.println(super.name);   // parent variable
        System.out.println(name);
    }
    public static void main(String[] args) { new Student().show(); }
}
```

```text
Person : Ravi
Person show()
Person
Student
```

| this | super |
|---|---|
| Current class object | Parent class object |
| this() calls current class constructor | super() calls parent constructor |
| Cannot be used in static context | Cannot be used in static context |

### Polymorphism, method overriding, dynamic binding (imp)

<img src="images/oopj/u1_dynamic_dispatch.png" alt="Dynamic method dispatch" width="380">

*Fig: Dynamic method dispatch*

**Definition:** Polymorphism means "many forms": the same method name behaves differently for different objects. Compile-time polymorphism is overloading; run-time polymorphism is overriding.

**Method overriding:** re-defining in the child class a method already defined in the parent class.

**Dynamic binding / dynamic method dispatch:** call to an overridden method is decided at run time, based on the object, not the reference type. Also called **late binding**, run-time or pure polymorphism.

**Upcasting:** parent reference pointing to child object. `Shape s = new Circle();`

```java
class Shape {
    void draw() { System.out.println("Drawing shape"); }
}
class Circle extends Shape {
    void draw() { System.out.println("Drawing circle"); }
}
class Rectangle extends Shape {
    void draw() { System.out.println("Drawing rectangle"); }
}
class DispatchDemo {
    public static void main(String[] args) {
        Shape s = new Circle();       // parent reference, child object
        s.draw();
        s = new Rectangle();
        s.draw();
    }
}
```

```text
Drawing circle
Drawing rectangle
```

| Overloading | Overriding |
|---|---|
| Same class, parameters differ | Parent and child, parameters same |
| Ad hoc / compile-time polymorphism | Pure / run-time polymorphism |
| Early (static) binding | Late (dynamic) binding |
| Inheritance not needed | Inheritance needed |
| Return type can differ | Return type same |
| static methods can be overloaded | static methods cannot be overridden |

**10 rules for overriding:**

1. Static methods cannot be overridden.
2. Final methods cannot be overridden.
3. Private methods cannot be overridden.
4. Constructors cannot be overridden.
5. Abstract method must be overridden.
6. Use `super` to call the overridden method of the parent.
7. Return type must be same (or a child type, called covariant).
8. Visibility can increase but not decrease.
9. If parent method throws no exception, child can throw only unchecked exceptions.
10. If parent method throws an exception, child can throw the same, a subclass exception, or none.

### Abstract classes and methods (imp)

<img src="images/oopj/u1_abstract.png" alt="Abstract class and its subclasses" width="380">

*Fig: Abstract class and its subclasses*

**Abstract class:** class created using the `abstract` keyword.

**Abstract method:** method without body. `abstract double area();`

**8 rules:**

1. Must be created with `abstract` keyword.
2. Can be created without any abstract method.
3. May have abstract and non-abstract methods.
4. May have final methods (cannot be overridden).
5. May have static methods, but an abstract method cannot be static.
6. May have a constructor (runs when child object is created).
7. Child must override every abstract method, otherwise child is also abstract.
8. **Cannot be instantiated but can be referenced.** `Shape obj = new Rectangle();`

```java
abstract class Shape {
    abstract void printArea();                       // no body
    void info() { System.out.println("I am a shape"); }
}
class Rectangle extends Shape {
    int l = 4, b = 5;
    void printArea() { System.out.println("Rectangle area = " + (l * b)); }
}
class Circle extends Shape {
    double r = 2;
    void printArea() { System.out.println("Circle area = " + (3.14 * r * r)); }
}
class AbstractDemo {
    public static void main(String[] args) {
        Shape obj = new Rectangle();    // base reference
        obj.info();
        obj.printArea();
        obj = new Circle();
        obj.printArea();
    }
}
```

```text
I am a shape
Rectangle area = 20
Circle area = 12.56
```

### 2 mark questions

1. **What is bytecode?** Intermediate code produced by `javac`, stored in .class file, executed by the JVM.
2. **Why is main static?** JVM calls it without creating an object.
3. **Type casting and type conversion?** Casting: by programmer, narrowing, needs cast operator. Conversion: by compiler, automatic, widening.
4. **Uses of this?** Current instance variable, current method, this() constructor, pass as argument, return current object.
5. **What is pure polymorphism?** Method overriding; binding at run time (late binding).
6. **What is garbage?** Unreferenced objects; removed by the garbage collector.
7. **Full forms:** JVM Java Virtual Machine, JRE Java Runtime Environment, JDK Java Development Kit, JIT Just In Time, WORA Write Once Run Anywhere, RMI Remote Method Invocation.
8. **How many primitive types?** 8: byte, short, int, long, float, double, char, boolean.
9. **What is a wrapper class?** Class which converts a primitive into an object. Ex: Integer, Character, Float.
10. **What is constructor chaining?** Calling one constructor from another by this() or super().
11. **Why is String immutable?** Its value cannot be changed; any change creates a new object. Strings in the pool can be shared safely.
12. **What is encapsulation?** Combining data and methods into a single unit, class.
13. **What is early and late binding?** Early: method call decided at compile time (overloading). Late: at run time (overriding).
14. **What is an abstract class?** Class declared with abstract, cannot be instantiated, may have abstract methods.

## Unit 2 - Interfaces, Packages, Exception Handling, Multithreading

### Interfaces (imp)

<img src="images/oopj/u2_interface_multiple.png" alt="Multiple inheritance using interfaces" width="380">

*Fig: Multiple inheritance using interfaces*

**Def:** An **interface** is a specification of method prototypes. It contains zero or more abstract methods. Once it is written, any third party vendor can implement it.

**Syntax:**

```java
// syntax
interface InterfaceName {
    type CONSTANT = value;            // public static final
    returnType method(parameters);    // public abstract
}
class A extends B implements I1, I2 { }
```

**Points:**

1. All methods are `public abstract` by default.
2. All variables are `public static final` by default (constants).
3. We cannot create an object to an interface, but we can create a reference variable.
4. The class must implement **all** the methods as `public`. If any one is not implemented, the class must be abstract (**partial implementation**).
5. An interface cannot implement another interface, but can extend another interface.
6. A class can implement many interfaces, so **multiple inheritance** is possible.
7. No constructors in an interface.
8. From Java 8, it can have `default` and `static` methods with body.

**Advantages:** full abstraction, multiple inheritance, common standard for unrelated classes, loose coupling.

**Q. Write a program to implement an interface.**

```java
interface Shape {
    double pi = 3.14;
    void area();
}
class Circle implements Shape {
    double r;
    Circle(double radius) { r = radius; }
    public void area() { System.out.println("Area of circle : " + pi * r * r); }
}
class Rectangle implements Shape {
    double l, b;
    Rectangle(double length, double breadth) { l = length; b = breadth; }
    public void area() { System.out.println("Area of rectangle : " + l * b); }
}
class InterfaceDemo {
    public static void main(String args[]) {
        Shape s = new Circle(10);         // interface reference
        s.area();
        s = new Rectangle(12, 20);
        s.area();
    }
}
```

```text
Area of circle : 314.0
Area of rectangle : 240.0
```

**Multiple inheritance:**

```java
interface Printable { void print(); }
interface Showable { void show(); }
class Document implements Printable, Showable {
    public void print() { System.out.println("Printing document"); }
    public void show()  { System.out.println("Showing document"); }
    public static void main(String[] args) {
        Document d = new Document();
        d.print();
        d.show();
    }
}
```

**Q. Differentiate class and interface.**

| Class | Interface |
|---|---|
| Keyword `class` | Keyword `interface` |
| Instance variables and methods with body | Abstract methods and final constants |
| Inherited with `extends` | Inherited with `implements` |
| Variables can have any access specifier | Variables are public static final |
| Multiple inheritance not possible | Multiple inheritance possible |
| May or may not be abstract | Fully abstract |

**Q. Differentiate abstract class and interface.**

| Abstract class | Interface |
|---|---|
| Keyword `abstract`, used by `extends` | Keyword `interface`, used by `implements` |
| Abstract and normal methods | Only abstract methods (default, static from Java 8) |
| Any type of variables | Only public static final |
| Can have constructors | No constructors |
| Class extends only one | Class implements many |
| 0 to 100% abstraction | 100% abstraction |
| Used when some features are common to all objects | Used when all features have different implementation |

### Extending interfaces

<img src="images/oopj/u2_interface_extends.png" alt="One interface extending another" width="380">

*Fig: One interface extending another*

**Def:** One interface can inherit another by `extends`. The class must implement all the methods in the interface inheritance chain, otherwise compile-time error.

```java
interface A { void meth1(); void meth2(); }
interface B extends A { void meth3(); }
class MyClass implements B {
    public void meth1() { System.out.println("Implement meth1()."); }
    public void meth2() { System.out.println("Implement meth2()."); }
    public void meth3() { System.out.println("Implement meth3()."); }
}
class IFExtend {
    public static void main(String args[]) {
        MyClass ob = new MyClass();
        ob.meth1(); ob.meth2(); ob.meth3();
    }
}
```

| From | To | Keyword |
|---|---|---|
| class | class | extends (only one) |
| class | interface | implements (many) |
| interface | interface | extends (many) |
| interface | class | not possible |

- **Nested (member) interface:** interface declared inside a class or another interface. Can be public, private or protected. Used as `A.NestedIF nif = new B();`
- **Variables in interfaces:** interface with only variables gives **shared constants** to many classes (like #define in C). Ex: `interface SharedConstants { int NO = 0; int YES = 1; }`
- **Applying interfaces:** `interface IntStack { void push(int item); int pop(); }` can be implemented by a fixed stack and a growable stack.

### Packages (imp)

<img src="images/oopj/u2_package_tree.png" alt="Package folder structure" width="380">

*Fig: Package folder structure*

**Def:** A **package** is a container of classes and interfaces. It represents a directory that contains a related group of classes and interfaces. Ex: in `import java.io.*;` java is a directory, io is a sub directory, * means all classes.

**Advantages:**

1. Arranges related classes and interfaces into a group.
2. Hides classes in a separate sub directory, so no accidental deletion.
3. Classes of one package are isolated from another, so same names are allowed (Date in java.util and java.sql).
4. Group of packages is a **library**: re-usability.

**Types:**

1. **Built-in packages:**

| Package | Contains |
|---|---|
| java.lang | String, Math, System, Thread, wrapper classes (imported automatically) |
| java.util | Scanner, Stack, Vector, ArrayList, Date |
| java.io | streams, File |
| java.awt | GUI (Button, Frame); java.awt.event for events |
| javax.swing | extended package of awt (JFrame, JButton) |
| java.net | client-server programming, sockets |
| java.applet | Applet class |
| java.text | DateFormat, NumberFormat |
| java.sql | database connection (JDBC) |

2. **User-defined packages:** created by the programmer.

**Q. Write a program to create a package and use it.**

**Step 1:** create, first statement must be `package`.

```java
package pack;
public class Addition {
    private double d1, d2;
    public Addition(double a, double b) { d1 = a; d2 = b; }
    public void sum() { System.out.println("Sum is : " + (d1 + d2)); }
}
```

**Step 2:** compile `javac -d . Addition.java` (-d creates the package directory, . means current directory)

**Step 3:** import and use

```java
import pack.Addition;
class Use {
    public static void main(String args[]) {
        Addition obj = new Addition(10, 20);
        obj.sum();                         // Sum is : 30.0
    }
}
```

**3 ways of accessing a package:**

1. Import a single class: `import pack.Addition;`
2. Import entire package: `import pack.*;`
3. Fully qualified name: `pack.Addition obj = new pack.Addition(10, 20);`

- **Sub package:** `package pack1.pack2;`
- Order in a file: package statement, import statements, class.
- **CLASSPATH:** environment variable that tells the Java compiler where to look for class files. `set classpath=e:\sub;.;%CLASSPATH%` ( . = current directory, %CLASSPATH% = keep the old path)

**Access protection:**

- private: within the class only (**class scope**)
- default: within the package only (**package scope**)
- protected: package + subclasses in other packages
- public: anywhere (**global scope**)

### Exception handling

<img src="images/oopj/u2_exception_hierarchy.png" alt="Exception hierarchy" width="380">

*Fig: Exception hierarchy*

**Def:** An **exception** is an abnormal condition that occurs during the execution of a program and disturbs the normal flow. It is an object of class Throwable's child.

**Exception handling:** mechanism to handle run-time errors so that the normal flow of the program is maintained.

**Benefits:**

1. Maintains normal flow, program does not terminate suddenly.
2. Separates error-handling code from regular code.
3. Propagates errors up the call stack.
4. Groups error types (class hierarchy).
5. Gives meaningful error messages.

| Error | Exception |
|---|---|
| Serious system problem | Problem in program or input |
| Cannot be handled | Can be handled |
| OutOfMemoryError, StackOverflowError | ArithmeticException, IOException |

**Q. Differentiate checked and unchecked exceptions.**

| Checked | Unchecked |
|---|---|
| Checked at compile time | Occur at run time |
| Must be caught or declared by `throws` | Handling is optional |
| Children of Exception (not RuntimeException) | Children of RuntimeException |
| Due to file, network, database | Due to programming mistakes |
| IOException, SQLException, ClassNotFoundException, InterruptedException | ArithmeticException, NullPointerException, ArrayIndexOutOfBoundsException |

### try, catch, throw, throws, finally

<img src="images/oopj/u2_try_flow.png" alt="Flow of try, catch and finally" width="380">

*Fig: Flow of try, catch and finally*

**Definition:** Exception handling is the mechanism to handle run-time errors so that the normal flow of the program continues. Java uses five keywords for it.

**5 keywords:**

- **try:** contains the code where exception may occur.
- **catch:** handles the exception. After catch, execution continues after the try-catch block.
- **finally:** always executes, for cleanup (closing files, connections). Not executed only if System.exit() is called.
- **throw:** throws an exception object explicitly.
- **throws:** declares the exceptions in method signature.

**Q. Write a program with multiple catch, nested try and finally.**

```java
class TryDemo {
    public static void main(String[] args) {
        try {
            try {                                   // nested try
                int c = 10 / 0;
            } catch (ArithmeticException e) {
                System.out.println("Inner : " + e.getMessage());
            }
            int[] a = new int[2];
            a[3] = 5;
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Outer : index error");
        } catch (Exception e) {                     // general one at last
            System.out.println("Some other exception");
        } finally {
            System.out.println("finally block");
        }
        System.out.println("End");
    }
}
```

```text
Inner : / by zero
Outer : index error
finally block
End
```

- In multiple catch, subclass first and `Exception` last, otherwise error (unreachable).
- `e.getMessage()` message only, `e.toString()` name + message, `e.printStackTrace()` name + message + line numbers.
- **try-with-resources:** `try (FileReader fr = new FileReader("a.txt")) { }` closes the file automatically.

**throw and throws:**

<img src="images/oopj/u2_throw_throws.png" alt="throw and throws" width="380">

*Fig: throw and throws*

| throw | throws |
|---|---|
| Throws an exception explicitly | Declares exceptions |
| Inside the method | In method signature |
| Followed by an object | Followed by class names |
| One exception at a time | Many, with commas |
| `throw new IOException("error");` | `void m() throws IOException, SQLException` |

```java
import java.io.*;
class ThrowDemo {
    static void check(int age) throws IOException {     // declares
        if (age < 18)
            throw new IOException("Not eligible");      // throws
        System.out.println("Eligible");
    }
    public static void main(String[] args) {
        try {
            check(20);
            check(15);
        } catch (IOException e) {
            System.out.println("Caught : " + e.getMessage());
        }
    }
}
```

```text
Eligible
Caught : Not eligible
```

### Rethrowing an exception

<img src="images/oopj/u2_rethrow.png" alt="Rethrowing an exception" width="380">

*Fig: Rethrowing an exception*

**Def:** Catching an exception and throwing the same exception again (`throw e;`), so that the calling method also can handle it.

1. The exception is caught in a catch block of the called method.
2. Some work is done there (like printing a message).
3. The same object is thrown again by `throw e;`.
4. The calling method (main) catches it in its own try-catch.
5. Use: when both methods must know about the error.

```java
class RethrowDemo {
    static void divide(int a, int b) {
        try {
            System.out.println(a / b);
        } catch (ArithmeticException e) {
            System.out.println("Caught in divide()");
            throw e;                                  // rethrow
        }
    }
    public static void main(String[] args) {
        try {
            divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Caught again in main()");
        }
    }
}
```

```text
Caught in divide()
Caught again in main()
```

### Built-in exceptions

**Definition:** Built-in exceptions are the exception classes already defined in the Java library (mostly in java.lang); they are thrown automatically by the JVM when the error occurs.

| Exception | When it occurs |
|---|---|
| ArithmeticException | divide by zero |
| NullPointerException | using a null reference |
| ArrayIndexOutOfBoundsException | wrong array index |
| NumberFormatException | `Integer.parseInt("abc")` |
| ClassCastException | wrong object casting |
| NegativeArraySizeException | array with negative size |
| IOException (checked) | input/output fails |
| FileNotFoundException (checked) | file not present |
| ClassNotFoundException (checked) | class not found |
| InterruptedException (checked) | sleeping thread is interrupted |
| SQLException (checked) | database error |

### Own exception subclasses (user-defined exception)

**Def:** Exception class created by the programmer by extending `Exception` (checked) or `RuntimeException` (unchecked).

**Steps:**

1. Create a class that extends Exception.
2. Constructor passes the message by `super(message)`.
3. Throw it using `throw` when the wrong condition happens.
4. Declare it using `throws` in the method header (for checked exceptions).
5. Handle it using try-catch.
6. Printing the object shows the class name and the message.

```java
class InvalidAgeException extends Exception {
    InvalidAgeException(String msg) { super(msg); }
}
class Vote {
    static void check(int age) throws InvalidAgeException {
        if (age < 18) throw new InvalidAgeException("Not eligible");
        System.out.println("Eligible");
    }
    public static void main(String[] a) {
        try { check(15); }
        catch (InvalidAgeException e) { System.out.println(e); }
    }
}
```

```text
InvalidAgeException: Not eligible
```

### Multithreading and thread model

<img src="images/oopj/u2_thread_life_cycle.png" alt="Life cycle of a thread" width="380">

*Fig: Life cycle of a thread*

**Process:** program in execution, has its own memory.

**Thread:** lightweight sub-process, smallest unit of execution in a process.

**Multithreading:** executing multiple threads within a single process. Threads share the heap, each has its own stack.

**Multiprocessing:** executing multiple processes at the same time, each has separate memory. Ex: Eclipse, browser, music player.

**Context switching:** saving the state of current thread and loading another thread's state, so that the CPU can switch between them.

| Process | Thread |
|---|---|
| Heavyweight | Lightweight |
| Separate memory | Shared memory of the process |
| Creation is slow | Creation is fast |
| Context switch is costly | Context switch is cheap |

**Why is a thread lightweight?** It shares the process memory; it needs only its own stack and registers; so creation, termination and switching are fast.

**Advantages of multithreading:** better CPU use, program stays responsive, less memory, fast on multi-core.

**Life cycle of a thread (imp):**

1. **New:** thread object created, start() not called.
2. **Runnable:** after start(), ready to run or running.
3. **Blocked:** waiting to get a lock.
4. **Waiting:** waits without time limit: wait(), join(). **Timed waiting:** for some time: sleep(t), join(t).
5. **Terminated (dead):** run() is completed. Cannot be started again.

**Methods of Thread class:**

| Method | Use |
|---|---|
| start() | starts the thread, JVM calls run() |
| run() | code of the thread |
| sleep(ms) | pauses the thread (static) |
| join() | waits for the thread to finish |
| isAlive() | true if still running |
| getName(), setName() | name of the thread |
| getPriority(), setPriority() | priority 1 to 10 |
| currentThread() | reference to running thread (static) |
| yield() | gives chance to other threads |

### Main thread

**Def:** The thread which begins running when a Java program starts is called the **main thread**.

1. It is created **automatically by the JVM**.
2. All child threads are created from it.
3. Its default name is **main** and priority is **5**.
4. It is often the last thread to finish, because it does the shut down work.
5. Its reference is got by `Thread.currentThread()`.
6. Its name can be changed by `setName()` and read by `getName()`.

```java
class MainThreadDemo {
    public static void main(String[] args) {
        Thread t = Thread.currentThread();
        System.out.println("Current thread : " + t.getName());
        t.setName("MyMainThread");
        System.out.println("After rename : " + t.getName());
        System.out.println("Priority : " + t.getPriority());
    }
}
```

```text
Current thread : main
After rename : MyMainThread
Priority : 5
```

### Creating threads (imp)

<img src="images/oopj/u2_thread_creation.png" alt="Two ways to create a thread" width="380">

*Fig: Two ways to create a thread*

**Definition:** A thread is created by giving the task in a `run()` method and starting it with `start()`. Java gives two ways to create a thread.

**Two ways:** extend the **Thread** class, or implement the **Runnable** interface.

1. Create a class that extends Thread (or implements Runnable).
2. Override `run()` with the task.
3. Create an object (for Runnable pass it to `new Thread(obj)`).
4. Call `start()`.

```java
class MyThread extends Thread {
    public void run() {
        for (int i = 1; i <= 5; i++) System.out.println("Child: " + i);
    }
}
class MyRun implements Runnable {
    public void run() { System.out.println("Runnable thread"); }
}
public class Main {
    public static void main(String[] args) {
        MyThread t1 = new MyThread();
        t1.start();
        Thread t2 = new Thread(new MyRun());
        t2.start();
        for (int i = 1; i <= 5; i++) System.out.println("Main: " + i);
    }
}
```

Output: lines of Main, Child and Runnable come in any order.

| Extending Thread | Implementing Runnable |
|---|---|
| Cannot extend any other class | Can extend another class |
| Each thread has separate object | Same object shared by many threads |
| `t.start()` | `new Thread(obj).start()` |
| Less flexible | Preferred way |

| start() | run() |
|---|---|
| Creates a new thread | No new thread, runs as a normal method |
| Calls run() internally | Contains the task |
| Second call gives IllegalThreadStateException | Can be called many times |

### Multiple threads

**Definition:** A program can create more than one child thread; all of them run at the same time (concurrently) along with the main thread.

**Q. Write a program to create multiple threads.**

```java
class NewThread implements Runnable {
    String name;
    NewThread(String name) {
        this.name = name;
        new Thread(this, name).start();
    }
    public void run() {
        try {
            for (int i = 3; i > 0; i--) {
                System.out.println(name + " : " + i);
                Thread.sleep(1000);
            }
        } catch (InterruptedException e) { }
        System.out.println(name + " exiting");
    }
}
class MultiThreadDemo {
    public static void main(String[] args) {
        new NewThread("One");
        new NewThread("Two");
        new NewThread("Three");
    }
}
```

Output: One : 3, Two : 3, Three : 3, One : 2, ... (order may change).

### isAlive() and join()

<img src="images/oopj/u2_join.png" alt="start(), join() and isAlive()" width="380">

*Fig: start(), join() and isAlive()*

**Def:** isAlive() and join() are methods of the Thread class used to know whether a thread has finished.

1. **isAlive():** returns true if the thread is started and not yet finished; else false.
2. Syntax: `final boolean isAlive()`.
3. **join():** the calling thread waits until that thread terminates.
4. Syntax: `final void join() throws InterruptedException`.
5. `join(long ms)` waits at most the given milliseconds.
6. Use: main thread uses join() so that it finishes **last**.

```java
class Worker extends Thread {
    public void run() {
        for (int i = 1; i <= 3; i++) System.out.println(getName() + " : " + i);
    }
}
class JoinDemo {
    public static void main(String[] args) throws InterruptedException {
        Worker t1 = new Worker();
        t1.setName("T1");
        t1.start();
        t1.join();
        System.out.println("T1 alive? " + t1.isAlive());
        System.out.println("Main finished last");
    }
}
```

```text
T1 : 1
T1 : 2
T1 : 3
T1 alive? false
Main finished last
```

### Thread priorities

<img src="images/oopj/u2_priority.png" alt="Thread priorities" width="380">

*Fig: Thread priorities*

**Def:** Thread priority is an integer from 1 to 10 that tells the scheduler how important a thread is compared with others.

1. Higher priority thread gets the CPU first, but it depends on the OS.
2. `Thread.MIN_PRIORITY` = 1
3. `Thread.NORM_PRIORITY` = 5 (default)
4. `Thread.MAX_PRIORITY` = 10
5. `setPriority(int)` sets and `getPriority()` returns the priority.
6. A new thread gets the priority of its parent thread.
7. A value outside 1 to 10 gives `IllegalArgumentException`.

```java
class PriorityDemo extends Thread {
    public void run() { System.out.println(getName() + " priority = " + getPriority()); }
    public static void main(String[] args) {
        PriorityDemo low = new PriorityDemo();
        PriorityDemo high = new PriorityDemo();
        low.setName("Low");   high.setName("High");
        low.setPriority(Thread.MIN_PRIORITY);
        high.setPriority(Thread.MAX_PRIORITY);
        low.start();
        high.start();
    }
}
```

Output: High priority = 10, Low priority = 1 (order may change).

### Synchronization (imp)

<img src="images/oopj/u2_synchronization.png" alt="Synchronization" width="380">

*Fig: Synchronization*

**Race condition:** when two or more threads change the same shared data at the same time, the result may be wrong. Ex: two persons withdrawing from the same account.

**Synchronization:** allows only one thread at a time to use a shared resource. Every object has one **lock (monitor)**; the thread which enters gets the lock, others wait.

**Critical section:** part of code that uses the shared resource.

1. Synchronized method: `synchronized void m() { }`
2. Synchronized block: `synchronized(obj) { }` (only part of the method)
3. Static synchronization: locks the class.

```java
class Account {
    int balance = 1000;
    synchronized void withdraw(String name, int amt) {
        if (balance >= amt) {
            balance = balance - amt;
            System.out.println(name + " took " + amt + ", balance = " + balance);
        } else
            System.out.println(name + " : insufficient balance");
    }
}
class SyncDemo {
    public static void main(String[] args) {
        Account acc = new Account();
        new Thread(() -> acc.withdraw("Ravi", 800)).start();
        new Thread(() -> acc.withdraw("Sita", 800)).start();
    }
}
```

```text
Ravi took 800, balance = 200
Sita : insufficient balance
```

### Inter-thread communication, producer-consumer (imp)

<img src="images/oopj/u2_producer_consumer.png" alt="Producer-consumer problem" width="380">

*Fig: Producer-consumer problem*

**Def:** Synchronized threads communicate with each other using wait(), notify(), notifyAll() (methods of **Object** class), instead of polling.

- **wait():** releases the lock and waits until another thread calls notify.
- **notify():** wakes up one waiting thread.
- **notifyAll():** wakes up all waiting threads; they must get the lock again.
- Must be called inside synchronized method / block, otherwise IllegalMonitorStateException.

**Producer-consumer:** one thread produces log messages, another consumes them through one shared String.

- message == null: slot is empty, producer writes, consumer waits.
- message != null: slot is full, consumer reads and clears, producer waits.

```java
class SharedMessage {
    String message = null;                              // null = empty
    synchronized void produce(String log) throws InterruptedException {
        while (message != null) wait();                 // full, producer waits
        message = log;
        System.out.println("Produced: " + log);
        notifyAll();
    }
    synchronized void consume() throws InterruptedException {
        while (message == null) wait();                 // empty, consumer waits
        System.out.println("Consumed: " + message);
        message = null;                                 // slot cleared
        notifyAll();
    }
}
class Producer extends Thread {
    SharedMessage shared;
    Producer(SharedMessage s) { shared = s; }
    public void run() {
        try {
            for (int i = 1; i <= 3; i++) shared.produce("Log-" + i);
        } catch (InterruptedException e) { }
    }
}
class Consumer extends Thread {
    SharedMessage shared;
    Consumer(SharedMessage s) { shared = s; }
    public void run() {
        try {
            for (int i = 1; i <= 3; i++) shared.consume();
        } catch (InterruptedException e) { }
    }
}
public class PC {
    public static void main(String[] args) {
        SharedMessage shared = new SharedMessage();     // one shared object
        new Producer(shared).start();
        new Consumer(shared).start();
    }
}
```

```text
Produced: Log-1
Consumed: Log-1
Produced: Log-2
Consumed: Log-2
Produced: Log-3
Consumed: Log-3
```

- **Why while, not if?** Condition must be checked again after waking, because another thread may have changed it (or spurious wakeup).
- **Why coordinate?** A fast producer may overwrite Log-1 with Log-2 before it is read, so the message is lost.

| wait() | sleep() |
|---|---|
| Method of Object class | Static method of Thread class |
| Releases the lock | Does not release the lock |
| Only inside synchronized | Can be called anywhere |
| Wakes by notify() / notifyAll() | Wakes after the time is over |

### Deadlock (imp)

<img src="images/oopj/u2_deadlock.png" alt="Deadlock" width="380">

*Fig: Deadlock*

**Def:** Situation where two or more threads are blocked forever, each waiting for a lock held by the other.

**Conditions (4):**

1. **Mutual exclusion:** only one thread can hold a resource.
2. **Hold and wait:** holds one lock and waits for another.
3. **No pre-emption:** lock cannot be taken by force.
4. **Circular wait:** T1 waits for T2, T2 waits for T1.

**To avoid deadlock:**

1. Take the locks in the **same order** in all threads.
2. Avoid nested locks (lock inside lock).
3. Lock only what is needed, for the shortest time.
4. Use timeout (`tryLock`) so a thread gives up waiting.
5. Use `join()` carefully.

```java
class DeadlockDemo {
    public static void main(String[] args) {
        Object lockA = new Object(), lockB = new Object();
        Thread t1 = new Thread(() -> {
            synchronized (lockA) {
                System.out.println("T1 locked A");
                try { Thread.sleep(100); } catch (InterruptedException e) { }
                synchronized (lockB) { System.out.println("T1 locked B"); }
            }
        });
        Thread t2 = new Thread(() -> {
            synchronized (lockB) {
                System.out.println("T2 locked B");
                try { Thread.sleep(100); } catch (InterruptedException e) { }
                synchronized (lockA) { System.out.println("T2 locked A"); }
            }
        });
        t1.start();
        t2.start();
    }
}
```

Output: T1 locked A, T2 locked B, then the program hangs (deadlock).

### 2 mark questions

1. **Interface variables are?** `public static final`.
2. **throw and throws?** throw raises an exception object; throws declares exceptions in the method signature.
3. **What is finally?** Block which always executes, used for cleanup.
4. **start() and run()?** start() creates a new thread; run() executes in the same thread.
5. **wait() and sleep()?** wait() releases the lock and needs notify; sleep() keeps the lock and wakes after time.
6. **What is deadlock?** Threads blocked forever, waiting for each other's locks.
7. **What is a package?** Container of related classes and interfaces, represents a directory.
8. **What is CLASSPATH?** Environment variable that tells the compiler where to find class files.
9. **What is rethrowing?** Catching an exception and throwing it again to the caller.
10. **Range of thread priority?** 1 to 10; MIN 1, NORM 5, MAX 10.
11. **What is a race condition?** Two threads change the same data at the same time and the result is wrong.
12. **What is a monitor?** Lock of an object; only one thread can hold it at a time.
13. **What is partial implementation?** Class which does not implement all the interface methods; must be abstract.
14. **Root class of all exceptions?** `java.lang.Throwable`.
15. **What is multitasking?** Doing many tasks at the same time. Process-based (multiprocessing) and thread-based (multithreading).

## Unit 3 - Collections, Legacy Classes, Utility Classes, Java I/O

### Overview of the Java Collections Framework

<img src="images/oopj/u3_collection_hierarchy.png" alt="Collection framework hierarchy" width="380">

*Fig: Collection framework hierarchy*

**Def:** A Java collection framework provides an architecture to store and manipulate a group of objects (package `java.util`). It includes Interfaces, Classes and Algorithm, and gives developers prepackaged data structures as well as algorithms to manipulate data.

- A **collection** is an object that holds a group of objects (elements); unlike arrays, collections are dynamic (grow/shrink automatically).
- **Interfaces:** abstract data types; they allow collections to be manipulated independently from the details of their representation and form a hierarchy (Collection, List, Set, Queue, Map).
- **Classes:** the implementation of the collection interfaces, i.e. data structures that are used again and again (ArrayList, LinkedList, HashSet, TreeSet, HashMap, TreeMap).
- **Algorithm:** methods used to perform operations such as searching and sorting on objects that implement collection interfaces, static methods of `Collections`: `sort()`, `binarySearch()`, `reverse()`, `max()`, `min()`.
- **Hierarchy:** `Iterable` → `Collection` → `List` / `Set` / `Queue`; `Set` → `SortedSet` → `TreeSet`. `Map` is a separate hierarchy (it does not extend Collection).
- **Generics** (`ArrayList<String>`) give type safety: wrong type is a compile-time error and no casting is needed.
- Collections store **objects only**; primitives are stored via autoboxing (`int` → `Integer`).
- **Benefits:** **less programming effort**, high performance (efficient data structures), interoperability, reusability.

| Array | Collection |
|---|---|
| Fixed size | Size grows and shrinks |
| Stores primitives and objects | Stores only objects |
| Elements of one type only | Can store any type (generics fix one type) |
| No ready-made methods | Many methods like `add()`, `remove()`, `sort()` |

**Q. Difference between Collection and Collections?**
Collection is an **interface** (root of List, Set, Queue). Collections is a **class** with static helper methods.

| Method of Collections class | Use |
|---|---|
| `sort(list)` | sorts in ascending order |
| `reverse(list)` | reverses the order |
| `shuffle(list)` | mixes the elements randomly |
| `max(c)`, `min(c)` | largest and smallest element |
| `frequency(c, x)` | how many times x comes |
| `binarySearch(list, key)` | index of key in a sorted list |
| `synchronizedList(list)` | gives a thread-safe list |

### Collection Interfaces - Collection, List, Set

**Def:** Collection is the root interface of the framework. A List is an ordered Collection of elements which may contain duplicates; it is an interface that extends the Collection interface. A Set stores unique elements and does not provide index-based operations.

- **Collection methods:** `add(obj)`, `addAll(c)`, `remove(obj)`, `removeAll(c)`, `size()`, `isEmpty()`, `contains(obj)`, `clear()`, `iterator()`, `toArray()`.
- **List** adds index-based methods: `get(i)`, `set(i, obj)`, `add(i, obj)`, `remove(int i)`, `indexOf(obj)`, `listIterator()`. Implemented by ArrayList, LinkedList, Vector.
- **Set** adds no new methods but does not allow duplicates, `add()` returns `false` if the element already exists. Implemented by HashSet, LinkedHashSet, TreeSet.
- A Set has no `get(index)` / `set(index, value)`; to "update" a value, remove the old one and add the new one.
- **SortedSet** (TreeSet) keeps elements in sorted order: `first()`, `last()`, `headSet()`, `tailSet()`.

| Feature | List | Set |
|---|---|---|
| Duplicates | Allowed | Not allowed |
| Order | Insertion order kept | HashSet: none; TreeSet: sorted |
| Index access | Yes: `get(i)` | No |
| Classes | ArrayList, LinkedList, Vector | HashSet, LinkedHashSet, TreeSet |

### ArrayList and LinkedList

<img src="images/oopj/u3_arraylist_linkedlist.png" alt="ArrayList and LinkedList" width="380">

*Fig: ArrayList and LinkedList*

**Def:** ArrayList is the implementation of List interface where the elements can be dynamically added or removed from the list; the size of the list is increased dynamically if elements are added more than the initial size. LinkedList is a sequence of links which contains items; each link contains a connection to another link (Java uses a doubly linked list).

- **ArrayList:** default capacity 10, grows by about 50% when full; fast random access `get(i)` in O(1); insert/delete in the middle is slow (elements shift).
- **LinkedList:** each node stores data + previous + next references; fast insert/delete (only links change); `get(i)` is slow O(n) (must traverse).
- LinkedList extra methods: `addFirst()`, `addLast()`, `getFirst()`, `getLast()`, `removeFirst()`, `removeLast()`: so it can work as a **stack or queue**.
- Both **allow duplicates and null**, keep insertion order, and are not synchronized.

| Basis | ArrayList | LinkedList |
|---|---|---|
| Internal structure | Dynamic array | Doubly linked list |
| Access `get(i)` | Fast, O(1) | Slow, O(n) |
| Insert/delete in middle | Slow (shifting) | Fast (relinking) |
| Memory | Less (data only) | More (data + 2 links) |
| Best for | Frequent reading | Frequent add/remove |

**Program: ArrayList and LinkedList**

```java
import java.util.*;
public class ListDemo {
    public static void main(String[] args) {
        ArrayList<String> al = new ArrayList<String>();
        al.add("Ravi");
        al.add("Anu");
        al.add("Ravi");                 // duplicates allowed
        al.add(1, "Kiran");             // insert at index 1
        System.out.println("ArrayList: " + al + " get(2) = " + al.get(2));
        LinkedList<Integer> ll = new LinkedList<Integer>();
        ll.add(20);
        ll.addFirst(10);
        ll.addLast(30);
        ll.removeFirst();
        System.out.println("LinkedList: " + ll + " size = " + ll.size());
    }
}
```

**Output:** `ArrayList: [Ravi, Kiran, Anu, Ravi] get(2) = Anu` and `LinkedList: [20, 30] size = 2`

**Common ArrayList operations**

```java
// fragment
list.add("Anu");            // add at end
list.set(0, "Sita");        // replace element at index 0
list.remove("Ravi");        // remove by value
list.contains("Anu");       // true or false
list.indexOf("Anu");        // position, -1 if not found
Collections.sort(list);     // sort
```

### HashSet, LinkedHashSet and TreeSet

<img src="images/oopj/u3_hashset_treeset.png" alt="HashSet, LinkedHashSet and TreeSet" width="380">

*Fig: HashSet, LinkedHashSet and TreeSet*

**Def:** A Set stores unique elements and does not provide index-based operations. HashSet uses hashing, LinkedHashSet keeps insertion order, and TreeSet keeps elements in sorted order.

- **HashSet:** inherits AbstractSet and implements Set; implicitly uses a hashtable (an instance of HashMap) and hashing: converting the content into a unique value called the hash code, used for indexing. Does not allow duplicate values, can contain null, doesn't follow insertion order, non-synchronized (thread-unsafe), implements Cloneable and Serializable; O(1) add/remove/contains.
- HashSet constructors: `HashSet()`, `HashSet(int capacity)`, `HashSet(int capacity, float loadFactor)`, `HashSet(Collection c)`.
- **LinkedHashSet:** HashSet + linked list; maintains insertion order (predictable output).
- **TreeSet:** similar to HashSet except that it sorts the elements in ascending order; not synchronized; backed by a Red-Black tree, O(log n); sorted by natural ordering or a Comparator. Descending: `new TreeSet<>(Collections.reverseOrder())`.
- Note: TreeSet does not allow null (NullPointerException). HashSet allows one null.
- **Operations:** add with `add()`, `addAll()`; remove with `remove(value)`, `removeAll()`, `removeIf()`, `clear()`; loop with for-each, `iterator()`, `forEach()`.
- **Common mistakes:** calling `get(index)` on a Set; expecting HashSet to be sorted; `Collections.sort(set)` (works only on **List**); removing from a Set inside an enhanced-for loop (use `Iterator.remove()`).

| Basis | HashSet | LinkedHashSet | TreeSet |
|---|---|---|---|
| Order | Not guaranteed | Insertion order | Sorted order |
| Data structure | Hash table | Hash table + linked list | Red-Black tree |
| null | One null allowed | One null allowed | Not allowed |
| Speed | O(1): fastest | O(1) | O(log n) |

**Program: Set implementations**

```java
import java.util.*;
public class SetDemo {
    public static void main(String[] args) {
        Set<Integer> hs = new HashSet<Integer>();
        Set<Integer> lhs = new LinkedHashSet<Integer>();
        Set<Integer> ts = new TreeSet<Integer>();
        int[] data = {40, 10, 30, 10, 20};
        for (int n : data) {
            hs.add(n);
            lhs.add(n);
            ts.add(n);
        }
        System.out.println("HashSet      : " + hs);
        System.out.println("LinkedHashSet: " + lhs);
        System.out.println("TreeSet      : " + ts);
        System.out.println("add(10) again? " + ts.add(10));
    }
}
```

**Output:** `HashSet: [20, 40, 10, 30]` (any order), `LinkedHashSet: [40, 10, 30, 20]`, `TreeSet: [10, 20, 30, 40]`, `add(10) again? false`

**Extra methods of TreeSet** for `[10, 20, 30, 40]`

| Method | Meaning | Result |
|---|---|---|
| `first()`, `last()` | smallest, largest | 10, 40 |
| `headSet(30)` | elements less than 30 | [10, 20] |
| `tailSet(30)` | elements 30 and above | [30, 40] |
| `floor(25)` | largest element up to 25 | 20 |
| `ceiling(25)` | smallest element from 25 | 30 |
| `descendingSet()` | reverse order | [40, 30, 20, 10] |

### Accessing a Collection via Iterator (Iterator, ListIterator)

<img src="images/oopj/u3_iterator.png" alt="Iterator and ListIterator" width="380">

*Fig: Iterator and ListIterator*

**Def:** Iterator is an interface in java.util, a Java Cursor used to iterate a collection of objects; it is used to traverse a collection object's elements one by one (obtained by `iterator()`). ListIterator is a sub-interface for Lists that traverses in both directions.

- Available **since Java 1.2**; applicable for all Collection classes, so it is known as the Universal Java Cursor; supports both READ and REMOVE operations; method names are simpler than Enumeration's.
- **Iterator methods:** `boolean hasNext()`: returns true if the iteration has more elements; `E next()`: returns the element and moves the cursor to the next element; `void remove()`: removes the last element returned by the iterator; `forEachRemaining(action)` (added in Java SE 8).
- **Steps:** (1) get iterator `Iterator<String> it = list.iterator();` (2) loop `while (it.hasNext())` (3) read `it.next()`.
- **ListIterator** (only for List, via `listIterator()`): `hasNext()`, `next()`, `hasPrevious()`, `previous()`, `nextIndex()`, `previousIndex()`, `add()`, `set()`, `remove()`.
- **For-each loop** also uses an Iterator internally, but cannot remove safely, removing from the collection inside it throws ConcurrentModificationException; use `it.remove()`.
- **Enumeration** is the legacy (Java 1.0) cursor: `hasMoreElements()`, `nextElement()` (read-only).

| Basis | Enumeration | Iterator | ListIterator |
|---|---|---|---|
| Introduced | JDK 1.0 (legacy) | JDK 1.2 | JDK 1.2 |
| Applies to | Vector, Hashtable | All collections | List only |
| Direction | Forward | Forward | Forward + backward |
| Remove | No | Yes | Yes (also add, set) |
| Methods | `hasMoreElements()`, `nextElement()` | `hasNext()`, `next()`, `remove()` | + `hasPrevious()`, `previous()` |

**Program: Iterator and ListIterator**

```java
import java.util.*;
public class IteratorDemo {
    public static void main(String[] args) {
        ArrayList<String> ar = new ArrayList<String>();
        ar.add("ab"); ar.add("bc"); ar.add("cd"); ar.add("de");
        Iterator<String> it = ar.iterator();
        while (it.hasNext()) {
            String s = it.next();
            if (s.equals("cd")) it.remove();   // safe removal
        }
        System.out.println("After remove: " + ar);
        ListIterator<String> litr = ar.listIterator();
        while (litr.hasNext())                  // forward
            System.out.print(litr.next() + " ");
        while (litr.hasPrevious())              // backward
            System.out.print(litr.previous() + " ");
    }
}
```

**Output:** `After remove: [ab, bc, de]` then `ab bc de de bc ab`

**Fail-fast:** the iterator throws ConcurrentModificationException if the collection is changed by any other way while looping. Iterators of ArrayList and HashMap are fail-fast.

### Working with Maps - HashMap, LinkedHashMap, TreeMap, Map.Entry

<img src="images/oopj/u3_map_hierarchy.png" alt="Map hierarchy" width="380">

*Fig: Map hierarchy*

<img src="images/oopj/u3_hashmap.png" alt="Working of HashMap" width="380">

*Fig: Working of HashMap*

**Def:** A Map is an object that maps keys to values, i.e. a collection of attribute-value pairs. A Map cannot contain duplicate keys and each key can map to at most one value (values may repeat); a new value for an existing key replaces its old value. A Map is not a true collection (does not extend Collection).

- **HashMap:** uses a hash table; allows null values and one null key; roughly equivalent to Hashtable but not synchronized and permits nulls; does not guarantee order, use when order does not matter.
- **LinkedHashMap:** uses a hash table and a linked list; order is predictable, insertion order by default; allows nulls.
- **TreeMap:** uses a red-black tree; sorted according to the natural ordering of its keys, or by a Comparator given at creation; does not allow nulls (null key); sorts by keys, not values.
- **Basic operations:** association (`put`), lookup (`get`), checking (`containsKey`, `containsValue`), modification (`remove`, `replace`), cardinality (`size`, `isEmpty`); bulk operations: `clear()`, `putAll()`.
- **Adding:** `put(key, value)` (returns previous value or null), `putAll(map)`, `putIfAbsent()`. **Removing:** `remove(key)`, `remove(key, value)`, `clear()`. Updating: `put()` overwrites, `replace(key, v)`, `replace(key, old, new)`. Query: `get(key)`, `containsKey()`, `containsValue()`, `size()`.
- **Iterating using Collection views** (a Map has no direct iterator): `keySet()`: Set view of keys; `values()`: Collection of values; `entrySet()`: Set of `Map.Entry` (both, recommended).
- **Map.Entry<K, V>:** an inner interface representing one key-value pair; methods `getKey()`, `getValue()`, `setValue()`.
- Removing while iterating → use `entrySet().iterator()` and `itr.remove()`, not `map.remove()` in a for-each loop.

**Program: HashMap, TreeMap and Map.Entry**

```java
import java.util.*;
public class MapDemo {
    public static void main(String[] args) {
        Map<String, Integer> marks = new HashMap<String, Integer>();
        marks.put("Ravi", 85);
        marks.put("Anu", 92);
        marks.put("Kiran", 78);
        marks.put("Ravi", 90);              // same key: value replaced
        marks.putIfAbsent("Anu", 70);       // unchanged
        marks.remove("Kiran");
        Map<String, Integer> sorted = new TreeMap<String, Integer>(marks);
        for (Map.Entry<String, Integer> e : sorted.entrySet()) {
            System.out.println(e.getKey() + " -> " + e.getValue());
        }
        System.out.println("Contains Anu? " + marks.containsKey("Anu"));
    }
}
```

**Output:** `Anu -> 92`, `Ravi -> 90`, `Contains Anu? true`

**Q. Write a program to count how many times each word comes in a line.**

```java
import java.util.*;
public class WordCount {
    public static void main(String[] args) {
        String line = "java is easy and java is fast";
        TreeMap<String, Integer> map = new TreeMap<String, Integer>();
        for (String w : line.split(" ")) {
            if (map.containsKey(w))
                map.put(w, map.get(w) + 1);
            else
                map.put(w, 1);
        }
        for (Map.Entry<String, Integer> e : map.entrySet())
            System.out.println(e.getKey() + " = " + e.getValue());
    }
}
```

**Output:**

```text
and = 1
easy = 1
fast = 1
is = 2
java = 2
```

### Legacy Classes - Vector and Stack

<img src="images/oopj/u3_stack.png" alt="Stack operations" width="380">

*Fig: Stack operations*

**Def:** Legacy classes are the collection classes of JDK 1.0/1.1 (before the Collections Framework): Vector, Stack, Hashtable, Dictionary, Properties and the Enumeration interface. They were re-engineered in Java 1.2 to fit the framework and are synchronized.

- **Vector:** similar to arrays, where elements can be accessed via an index; a growable array; Vector is synchronized; it contains many legacy methods that are not part of the collections framework; syntax `Vector object = new Vector(size, increment);`: doubles its capacity when full (if no increment given). Methods: `addElement()`, `elementAt()`, `removeElement()`, `firstElement()`, `lastElement()`, `capacity()`, `elements()` (returns Enumeration).
- **Stack:** subclass of Vector; LIFO (Last In First Out). Methods: `push()`, `pop()`, `peek()`, `empty()`, `search()` (1-based position from top).
- `pop()`/`peek()` on an empty stack throws **EmptyStackException**.

| Basis | ArrayList | Vector |
|---|---|---|
| Introduced | JDK 1.2 (framework) | JDK 1.0 (legacy) |
| Synchronized | No | Yes (thread-safe) |
| Speed | Faster | Slower (locking) |
| Growth | +50% | Doubles (100%) |
| Traversal | Iterator | Iterator + Enumeration |

**Program: Vector, Enumeration and Stack**

```java
import java.util.*;
public class LegacyDemo {
    public static void main(String[] args) {
        Vector<String> vec = new Vector<String>(2);
        vec.addElement("Mon");
        vec.addElement("Tue");
        vec.addElement("Wed");
        System.out.println("Size = " + vec.size() + ", Capacity = " + vec.capacity());
        Enumeration<String> en = vec.elements();
        while (en.hasMoreElements())
            System.out.print(en.nextElement() + " ");
        System.out.println();
        Stack<Integer> st = new Stack<Integer>();
        st.push(10); st.push(20); st.push(30);
        System.out.println("pop = " + st.pop() + ", peek = " + st.peek());
        System.out.println("Stack = " + st + ", search(10) = " + st.search(10));
    }
}
```

**Output:** `Size = 3, Capacity = 4`, `Mon Tue Wed`, `pop = 30, peek = 20`, `Stack = [10, 20], search(10) = 2`

### Dictionary, Hashtable and the Enumeration Interface

<img src="images/oopj/u3_hashtable.png" alt="Hashtable and Enumeration" width="380">

*Fig: Hashtable and Enumeration*

**Def:** Dictionary is an abstract class representing a key/value storage repository that operates like Map, a value stored in it is retrieved by using its key. Hashtable implements a hash table, which maps keys to values; any non-null object can be used as a key or as a value; it is similar to HashMap except it is synchronized. Enumeration is a legacy interface used to traverse elements of Vector/Hashtable one at a time.

- **Dictionary** methods (all abstract): `put(k, v)`, `get(k)`, `remove(k)`, `size()`, `isEmpty()`, `keys()`, `elements()` (both return Enumeration). Now obsolete, replaced by the Map interface.
- **Hashtable:** extends Dictionary and implements Map; synchronized; no null key or null value (NullPointerException); order not guaranteed. Methods: `clear()`, `clone()`, `contains(value)`, `containsKey()`, `containsValue()`, `isEmpty()`, `keys()`, `elements()`, `put()`, `get()`, `remove()`, `rehash()` (increases size and rehashes all keys), `size()`, `toString()`.
- **Enumeration** methods: `hasMoreElements()` and `nextElement()`: read-only, forward-only; obtained from `vector.elements()`, `hashtable.keys()`.

| Basis | HashMap | Hashtable |
|---|---|---|
| Introduced | JDK 1.2 | JDK 1.0 (legacy) |
| Synchronized | No | Yes |
| null key/value | One null key, null values | Not allowed |
| Speed | Faster | Slower |
| Superclass | AbstractMap | Dictionary |
| Traversal | Iterator | Enumeration + Iterator |

**Program: Hashtable, Enumeration and Dictionary**

```java
import java.util.*;
public class HashtableExample {
    public static void main(String[] args) {
        Hashtable<String, String> ht = new Hashtable<String, String>();
        ht.put("Key1", "Chaitanya");
        ht.put("Key2", "Ajeet");
        ht.put("Key3", "Peter");
        Enumeration<String> names = ht.keys();
        while (names.hasMoreElements()) {
            String key = names.nextElement();
            System.out.println("Key: " + key + " & Value: " + ht.get(key));
        }
        Dictionary<String, String> d = new Hashtable<String, String>();
        d.put("Apple", "A fruit");
        System.out.println("Apple: " + d.get("Apple") + ", Dog: " + d.get("Dog"));
    }
}
```

**Output:** `Key: Key3 & Value: Peter` ... (order not fixed) and `Apple: A fruit, Dog: null`

### StringTokenizer and Scanner

<img src="images/oopj/u3_tokenizer.png" alt="StringTokenizer" width="380">

*Fig: StringTokenizer*

**Def:** StringTokenizer class is used for creating tokens in Java; it allows an application to break or split a string into small parts, each split part is called a Token. The Scanner class of `java.util` is used to read input data from different sources like input streams, users, files, etc.

- **StringTokenizer constructors:** `StringTokenizer(String str)`: default delimiters newline, space, tab, carriage return and form feed; `StringTokenizer(String str, String delim)`: delim is the set of delimiters; `StringTokenizer(String str, String delim, boolean flag)`: flag true returns delimiters also as tokens.
- Methods: `hasMoreTokens()`, `nextToken()`, `countTokens()`. It is a legacy class; `String.split()` is the modern alternative.
- **Scanner:** `Scanner sc = new Scanner(System.in);` methods `nextInt()`, `nextDouble()`, `next()` (one word), `nextLine()` (whole line), `hasNextInt()`, `close()`.
- Scanner breaks input into tokens using **whitespace** by default (`useDelimiter()` changes it).
- **Pitfall:** `nextLine()` after `nextInt()` reads the leftover newline, add an extra `nextLine()`.

**Program: read a line of integers, print each and the sum**

```java
import java.util.*;
public class TokenScanner {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter integers: ");
        String line = sc.nextLine();               // e.g. 5 6 7
        StringTokenizer st = new StringTokenizer(line);
        System.out.println("Tokens = " + st.countTokens());
        int sum = 0;
        while (st.hasMoreTokens()) {
            int num = Integer.parseInt(st.nextToken());
            System.out.println(num);
            sum = sum + num;
        }
        System.out.println("Sum = " + sum);
        sc.close();
    }
}
```

Output (input `5 6 7`): `Tokens = 3`, then `5`, `6`, `7`, `Sum = 18`

**Ex:** tokenizer with our own delimiter

```java
// fragment
StringTokenizer st = new StringTokenizer("12/08/2026", "/");
while (st.hasMoreTokens())
    System.out.print(st.nextToken() + " ");   // 12 08 2026
```

### Date, Calendar and GregorianCalendar

<img src="images/oopj/u3_calendar.png" alt="Calendar and GregorianCalendar" width="380">

*Fig: Calendar and GregorianCalendar*

**Def:** Date represents a specific instant of time (millisecond precision); Calendar is an abstract class to convert a Date into fields (YEAR, MONTH, DAY ...); GregorianCalendar is the concrete subclass of Calendar implementing the normal Gregorian calendar.

- **Date:** `new Date()` = current date and time; `getTime()` = milliseconds since **1 Jan 1970 (epoch)**; `before()`, `after()`, `compareTo()`. Most other Date methods are deprecated.
- **Calendar:** cannot use `new` (abstract) → `Calendar.getInstance()`; `get(Calendar.YEAR)`, `set(field, value)`, `add(field, amount)`, `getTime()` (returns Date).
- **Formatting steps:** (1) specify the pattern in `SimpleDateFormat` (e.g. `"dd/MM/yyyy HH:mm:ss"`), (2) create a **Date** object (or `Calendar.getInstance()`), (3) call `format()` of DateFormat passing the date (`cal.getTime()`); time zone via `setTimeZone(TimeZone.getTimeZone("GMT"))`.
- Constants: YEAR, MONTH, DATE, HOUR, MINUTE, SECOND, DAY_OF_WEEK; **MONTH starts at 0** (January = 0).
- **GregorianCalendar:** `new GregorianCalendar(year, month, day)`; constants **AD / BC**; extra method `isLeapYear(int year)`.

**Program: Date, Calendar, GregorianCalendar**

```java
import java.util.*;
public class DateDemo {
    public static void main(String[] args) {
        Date d = new Date();
        System.out.println("Date: " + d);
        Calendar c = Calendar.getInstance();
        System.out.println("Year: " + c.get(Calendar.YEAR)
            + " Month: " + (c.get(Calendar.MONTH) + 1)   // MONTH starts at 0
            + " Day: " + c.get(Calendar.DATE));
        c.add(Calendar.DATE, 10);
        System.out.println("After 10 days: " + c.getTime());
        GregorianCalendar g = new GregorianCalendar(2024, Calendar.FEBRUARY, 29);
        int y = g.get(Calendar.YEAR);
        System.out.println(y + " leap year? " + g.isLeapYear(y));
    }
}
```

**Output:** `Date: Thu Dec 03 18:19:47 IST 2026`, `Year: 2026 Month: 12 Day: 3`, `After 10 days: Sun Dec 13 ...`, `2024 leap year? true`

| Date | Calendar |
|---|---|
| Normal class, `new Date()` | Abstract class, `Calendar.getInstance()` |
| Holds one instant of time | Gives year, month, day separately |
| Most methods are deprecated | Used in place of them |
| No date arithmetic | `add()` and `set()` do arithmetic |

`c.getActualMaximum(Calendar.DATE)` gives the number of days in that month.

```java
import java.text.SimpleDateFormat;
import java.util.Date;
public class FormatDemo {
    public static void main(String[] args) {
        SimpleDateFormat f = new SimpleDateFormat("dd/MM/yyyy hh:mm a");
        System.out.println(f.format(new Date()));
    }
}
```

**Output:** `11/12/2026 10:30 am` (current date and time)

### Java I/O - Exploring java.io, Streams, I/O Classes and Interfaces

<img src="images/oopj/u3_io_hierarchy.png" alt="java.io stream hierarchy" width="380">

*Fig: java.io stream hierarchy*

**Def:** java.io, *io* stands for input and output; this package contains streams. A stream represents flow of data from one place to another place, it can be defined as a sequence of data. The InputStream is used to read data from a source and the OutputStream is used for writing data to a destination.

- The direction is always relative to the Java program (read = input, write = output).
- **Two types of streams:** **byte streams** (8-bit bytes, top classes InputStream / OutputStream) and character streams (16-bit Unicode, top classes Reader / Writer). All four are abstract classes.
- **Standard streams:** **System.in**: standard input stream (keyboard); System.out, standard output stream (computer screen); System.err, standard error stream (computer screen). Console input via `InputStreamReader cin = new InputStreamReader(System.in);`.
- **Important java.io classes:** File, FileInputStream, FileOutputStream, BufferedInputStream, DataInputStream, ObjectInputStream, PrintStream, FileReader, FileWriter, BufferedReader, BufferedWriter, InputStreamReader, PrintWriter.
- **Important java.io interfaces:** **Serializable**, Externalizable, Closeable, Flushable, DataInput, DataOutput, FileFilter, FilenameFilter.
- Most I/O methods throw the checked **IOException** → use try-catch or try-with-resources (closes the stream automatically).

| Abstract class | Key methods |
|---|---|
| InputStream | `read()`, `read(byte[])`, `available()`, `close()` |
| OutputStream | `write(int)`, `write(byte[])`, `flush()`, `close()` |
| Reader | `read()`, `read(char[])`, `close()` |
| Writer | `write(int / String)`, `flush()`, `close()` |

### The File Class

<img src="images/oopj/u3_file.png" alt="File class methods" width="380">

*Fig: File class methods*

**Def:** The File class (`java.io`) is an abstract representation of a file or directory path name. It deals with file properties and navigation, not with reading/writing contents.

- Constructors: `File(String path)`, `File(String dir, String name)`, `File(File dir, String name)`.
- Information: `exists()`, `getName()`, `getPath()`, `getAbsolutePath()`, `canRead()`, `canWrite()`, `isFile()`, `isDirectory()`, `length()` (size in bytes), `lastModified()`.
- Operations: `createNewFile()`, `delete()`, `renameTo()`; directories: `mkdir()`, `mkdirs()` (with parents), `list()` (names of contents), `listFiles()`.
- Creating a File object does not create a file on disk, `createNewFile()` does.

**Program: display file information**

```java
import java.io.*;
public class FileInfo {
    public static void main(String[] args) throws IOException {
        File f = new File("sample.txt");
        f.createNewFile();                         // creates if absent
        System.out.println("Name     : " + f.getName());
        System.out.println("Exists   : " + f.exists());
        System.out.println("Readable : " + f.canRead());
        System.out.println("Writable : " + f.canWrite());
        System.out.println("Is file  : " + f.isFile());
        System.out.println("Length   : " + f.length() + " bytes");
        File dir = new File("notes");
        dir.mkdir();
        System.out.println("Is dir   : " + dir.isDirectory());
    }
}
```

**Output:** `Name : sample.txt`, `Exists : true`, `Readable : true`, `Writable : true`, `Is file : true`, `Length : 0 bytes`, `Is dir : true`

**Q. How to rename and delete a file?**
`f.renameTo(new File("new.txt"))` renames and `f.delete()` deletes. Both return true if done.

### Byte Streams

<img src="images/oopj/u3_byte_char.png" alt="Byte stream and character stream" width="380">

*Fig: Byte stream and character stream*

**Def:** Java byte streams are used to perform input and output of 8-bit bytes. Though there are many classes related to byte streams, the most frequently used classes are FileInputStream and FileOutputStream (e.g. to copy an input file into an output file). All descend from InputStream and OutputStream.

- Used for **binary data**: images, PDFs, audio, `.class` files, any file (all files are stored as bytes).
- **FileOutputStream(name)** creates/overwrites a file; FileOutputStream(name, true) opens in append mode.
- **`read()`** returns the byte as an int (0-255), or -1 at end of file (int so it can hold both 256 byte values and -1).
- Buffered copy: `read(buffer)` returns `bytesRead`; write with `write(buffer, 0, bytesRead)` so stale bytes are not written.
- Other byte streams: **ByteArrayInputStream/OutputStream**, BufferedInputStream/OutputStream, DataInputStream/DataOutputStream (read/write primitives), PrintStream, ObjectInputStream/ObjectOutputStream.

**Program: write bytes, then copy input.txt to output.txt**

```java
import java.io.*;
public class ByteCopy {
    public static void main(String[] args) {
        try (FileOutputStream out = new FileOutputStream("input.txt")) {
            out.write("ABC".getBytes());           // write bytes
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
        try (FileInputStream in = new FileInputStream("input.txt");
             FileOutputStream out = new FileOutputStream("output.txt")) {
            int b;
            while ((b = in.read()) != -1) {        // -1 = end of file
                System.out.print(b + " ");
                out.write(b);
            }
            System.out.println("\nFile copied");
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
    }
}
```

**Output:** `65 66 67` then `File copied`

**Data streams:** DataOutputStream and DataInputStream write and read primitive values. Read in the same order as you wrote.

```java
import java.io.*;
public class DataDemo {
    public static void main(String[] args) throws IOException {
        DataOutputStream out = new DataOutputStream(new FileOutputStream("data.bin"));
        out.writeInt(25);
        out.writeDouble(98.5);
        out.close();
        DataInputStream in = new DataInputStream(new FileInputStream("data.bin"));
        System.out.println(in.readInt() + " " + in.readDouble());
        in.close();
    }
}
```

**Output:** `25 98.5`

### Character Streams

**Def:** Java character streams are used to perform input and output for 16-bit Unicode. The most frequently used classes are FileReader and FileWriter; internally FileReader uses FileInputStream and FileWriter uses FileOutputStream, but the major difference is that FileReader reads two bytes at a time and FileWriter writes two bytes at a time. All descend from Reader and Writer.

- Used for **text**: notes, logs, CSV files; they encode/decode characters, so they handle Unicode (internationalisation) correctly.
- Using Readers/Writers to copy binary files (images, PDFs) can corrupt them.
- **BufferedReader:** `readLine()` returns one line as a String, `null` at end of file; BufferedWriter: `newLine()`; buffering reduces disk access.
- **Bridge classes:** **InputStreamReader** (bytes → characters, e.g. `new BufferedReader(new InputStreamReader(System.in))`), OutputStreamWriter (characters → bytes).
- Others: **CharArrayReader/Writer**, StringReader/Writer, PrintWriter. Always close/flush a writer or buffered data may be lost.

| Basis | Byte stream | Character stream |
|---|---|---|
| Unit of data | 8-bit byte | 16-bit Unicode char |
| Base classes | InputStream, OutputStream | Reader, Writer |
| File classes | FileInputStream, FileOutputStream | FileReader, FileWriter |
| Used for | Binary: images, audio, PDF | Text files |
| Buffered class | BufferedInputStream | BufferedReader (`readLine()`) |
| Introduced | JDK 1.0 | JDK 1.1 |

**Program: BufferedWriter / BufferedReader**

```java
import java.io.*;
public class CharStreamDemo {
    public static void main(String[] args) {
        try (BufferedWriter bw = new BufferedWriter(new FileWriter("reminder.txt"))) {
            bw.write("Exam on Monday");
            bw.newLine();
            bw.write("Revise Java");
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
        try (BufferedReader br = new BufferedReader(new FileReader("reminder.txt"))) {
            String line;
            while ((line = br.readLine()) != null) {   // null = end of file
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
    }
}
```

**Output:** `Exam on Monday` then `Revise Java`

**Q. How to append to a file?**
Give `true` as the second argument: `new FileWriter("a.txt", true)`. Without it the old data is erased.

**Ex:** reading from the keyboard

```java
import java.io.*;
public class ReadName {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        System.out.print("Enter name: ");
        String name = br.readLine();
        PrintWriter pw = new PrintWriter(new FileWriter("names.txt", true));
        pw.println(name);               // adds the name at the end of file
        pw.close();
        System.out.println("Hello " + name);
    }
}
```

**Output:** `Enter name: Vikas` then `Hello Vikas`

| FileInputStream | FileReader |
|---|---|
| Byte stream | Character stream |
| Reads 1 byte at a time | Reads 1 character at a time |
| For images, audio, any file | Only for text files |

### Serialization

<img src="images/oopj/u3_serialization.png" alt="Serialization and deserialization" width="380">

*Fig: Serialization and deserialization*

**Def:** Serialization is converting an object's state into a byte stream so it can be saved to a file or sent over a network; deserialization reconstructs the object from the byte stream.

- The class must implement `java.io.Serializable`: a **marker interface** (no methods); otherwise NotSerializableException.
- Serialization: **ObjectOutputStream** → `writeObject(Object obj)`; deserialization: ObjectInputStream → `readObject()` (returns Object → cast; throws ClassNotFoundException).
- **`transient`** fields are not saved, after deserialization they get default values (null, 0, false). `static` fields are also not serialized (they belong to the class).
- **serialVersionUID:** version number used to check that the sender's and receiver's class versions match.
- Uses: saving object state (persistence), sending objects over a network (RMI), deep copy.

**Program: Serialization and deserialization**

```java
import java.io.*;
class Student implements Serializable {
    int id;
    String name;
    transient String password;                 // not saved
    Student(int id, String name, String password) {
        this.id = id; this.name = name; this.password = password;
    }
}
public class SerializableDemo {
    public static void main(String[] args) throws Exception {
        Student s1 = new Student(101, "Ravi", "abc123");
        ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("student.ser"));
        oos.writeObject(s1);                       // serialization
        oos.close();
        ObjectInputStream ois = new ObjectInputStream(new FileInputStream("student.ser"));
        Student s2 = (Student) ois.readObject();   // deserialization
        ois.close();
        System.out.println(s2.id + " " + s2.name + " " + s2.password);
    }
}
```

**Output:** `101 Ravi null` (password is `transient`, so it is not saved)

| Serialization | Deserialization |
|---|---|
| Object to bytes | Bytes to object |
| ObjectOutputStream | ObjectInputStream |
| `writeObject()` | `readObject()` |
| Saves the state | Gets the state back |

| Serializable | Externalizable |
|---|---|
| Marker interface, no methods | `writeExternal()` and `readExternal()` |
| JVM saves all the fields | We write code to save fields |
| Slower | Faster |

**serialVersionUID** is a version number of the class. If it is different while reading, InvalidClassException comes.

`static` fields are also not saved, because they belong to the class.

### Queue, Comparator and other utility classes

**Definition:** Utility classes are ready-made classes of java.util (Queue, PriorityQueue, ArrayDeque, Comparator, Collections, Arrays) that make storing and processing groups of objects easy.

- **PriorityQueue:** queue in which objects are processed based on their priority (not FIFO); default natural ordering, or a Comparator; unbounded, default initial capacity 11; no NULL; head = least element; `poll()` returns the head; not thread-safe; O(log n) add/poll.
- **ArrayDeque:** implements Queue and Deque; `add()`, `addFirst()`, `addLast()`, `getFirst()`, `getLast()`, `peek()`, `peekFirst()`, `peekLast()`, `remove()`, `removeFirst()`, `removeLast()`.
- **Queue interface:** linear Collection that follows FIFO (First In First Out).
- **For-each alternative:** `for (String s : list)` traverses without an explicit Iterator (cannot remove).
- **Comparator:** interface used to sort an array or list of objects based on custom order by implementing `compare()`; used with `Collections.sort(list, comparator)` and `Arrays.sort(array, comparator)`; `comparing()`, `thenComparing()`, `reversed()`.
- **Collection algorithms:** sort() (optimized merge sort, fast and stable) and binarySearch() (List must be sorted first) in the `Collections` and `Arrays` classes.
- **Properties:** subclass of Hashtable representing a persistent set of properties, saved to / loaded from a stream; key and value are Strings; `setProperty()`, `getProperty()`, `store()`, `load()`. Used for configuration (.properties) files.
- **BitSet:** special type of array which holds bit values (0 = false/unset, 1 = true/set); grows automatically; `BitSet()`, `BitSet(int size)`; `set()`, `clear()`, `and()`, `or()`, `xor()`.
- **Random:** `java.util.Random` pseudorandom-number generator (`nextInt(n)`); `Math.random()` returns a double ≥ 0.0 and < 1.0; range formula `(Math.random() * ((max - min) + 1)) + min`. Note: Math class is in `java.lang`, not `java.util`.
- **Formatter:** utility class that works like C/C++ `printf` to format output to a String or file; `format()` with specifiers %d, %f, %s, %c, %x, %o, %b, %t, %n.

### 2 mark questions
- **Q. List vs Set?** List ordered with duplicates and index access; Set has no duplicates.
- **Q. Iterator vs Enumeration?** Iterator can remove and works on all collections; Enumeration is legacy and read-only.
- **Q. ArrayList vs Vector?** Vector is synchronized, legacy, doubles capacity.
- **Q. HashMap vs Hashtable?** Hashtable synchronized, no null key/value.
- **Q. Map.Entry?** Inner interface for one key-value pair: `getKey()`, `getValue()`.
- **Q. Marker interface?** Interface with no methods, e.g. `Serializable`.
- **Q. transient?** Field skipped in serialization; gets default value on read.
- **Q. Stream?** Sequential flow of data from source to destination.
- **Q. Collection vs Collections?** Collection is an interface; Collections is a utility class with static methods like `sort()`.
- **Q. What is fail-fast?** Iterator throws ConcurrentModificationException if the collection is changed while looping.
- **Q. Comparable vs Comparator?** Comparable has `compareTo()` inside the class (one natural order). Comparator has `compare()` in a separate class (many orders).
- **Q. Array vs ArrayList?** Array has fixed size and stores primitives; ArrayList grows and stores only objects.
- **Q. Token and delimiter?** Token is one part of a split string; delimiter is the character that separates tokens.
- **Q. Why buffered streams?** They read a block at once, so disk access is less and the program is fast.
- **Q. mkdir() vs mkdirs()?** `mkdir()` makes one folder; `mkdirs()` makes parent folders also.
- **Q. Name the standard streams.** `System.in`, `System.out`, `System.err`.
- **Q. Why is Calendar made with getInstance()?** It is an abstract class, so `new` is not allowed.

## Unit 4 - AWT, MVC, Applets, Event Handling, JDBC

### AWT and the AWT Class Hierarchy

<img src="images/oopj/awt_hierarchy.png" alt="AWT class hierarchy" width="380">

*Fig: AWT class hierarchy*

**Def:** AWT (Abstract Window Toolkit) represents a class library to develop applications using GUI. The `java.awt` package consists of classes and interfaces to develop GUIs (TextField, Label, TextArea, Checkbox, Choice, List ...).

- AWT components are **platform-dependent**: they are displayed according to the view of the operating system.
- AWT is **heavyweight**: its components use the resources of the OS (native peers).
- **Component:** represents an object which is displayed pictorially on the screen and interacts with the user (Ex. Button, TextField, TextArea). `Component` is the abstract super class of all AWT controls.
- **Container:** a subclass of Component; it has methods that allow other components to be nested in it. A container is responsible for laying out (positioning) the components it contains, using layout managers. Subclasses: Window, Panel (Frame, Dialog via Window).
- **Panel:** subclass of Container and super class of Applet. When screen output is redirected to an applet, it is drawn on the surface of the Panel object; a Panel is a window that does not contain a title bar, menu bar or border.
- **Window:** represents a rectangular area on the screen without any borders or title bar; the Window class creates a top-level window.
- **Frame:** a subclass of Window and it has title bar, menu bar, border and resizing corners; the usual container for AWT applications.
- **Canvas:** blank rectangular area on which the application can draw and trap input events.

Useful methods of Component class:

| Method | Purpose |
|---|---|
| `add(Component c)` | inserts a component into this container |
| `setSize(int w, int h)` | sets width and height |
| `setLayout(LayoutManager m)` | sets the layout manager |
| `setVisible(boolean b)` | shows/hides the component (default `false`) |
| `setBounds(x, y, w, h)` | sets position and size (used with `setLayout(null)`) |

Two ways to create a Frame:
1. **By extending Frame class (inheritance):** `class First extends Frame { ... }`
2. By creating an object of Frame class (association), `Frame f = new Frame();`

| CUI | GUI |
|---|---|
| Works with typed commands | Works with windows, buttons, menus |
| Keyboard only | Keyboard and mouse |
| Hard to remember commands | Easy for the user |
| Ex: command prompt | Ex: calculator window |

### AWT Controls and Layout Managers

**Def:** AWT controls are the UI elements (Label, Button, TextField ...) added to a container with `add()`. A layout manager arranges components automatically inside a container instead of `setBounds()`.

- Every UI has 3 aspects: **UI elements** (what the user sees), Layouts (how elements are organised), Behaviour (events when the user interacts).
- **Label:** single line of read-only text; Button: labelled push button; TextField: single-line editable text (`setEchoChar('*')` for passwords); TextArea: multi-line text, e.g. `new TextArea(5, 30)`.
- **Checkbox:** on/off state; CheckboxGroup: groups checkboxes so only one is selected (radio buttons): `new Checkbox("Male", cg, false)`.
- **Choice:** pop-up (drop-down) menu of choices; List: scrolling list, `new List(4, true)` allows multiple selection; Scrollbar, Canvas, Dialog, FileDialog.
- **Layout managers** (set by `setLayout()`): FlowLayout: left to right, wraps to next line (LEFT/CENTER/RIGHT, hgap, vgap); BorderLayout: 5 regions NORTH, SOUTH, EAST, WEST, CENTER; GridLayout(rows, cols): equal-sized cells; CardLayout: one card visible at a time (`next()`, `show()`); GridBagLayout: flexible grid using GridBagConstraints.
- **Defaults:** Frame → **BorderLayout**, Panel/Applet → FlowLayout. `setLayout(null)` + `setBounds()` = manual (absolute) positioning.

| Layout | How it places components |
|---|---|
| FlowLayout | left to right, then next line |
| BorderLayout | North, South, East, West, Center |
| GridLayout | rows and columns of equal size |
| CardLayout | one card at a time |
| GridBagLayout | grid with cells of different size |
| BoxLayout (Swing) | one row or one column |

**Q. Write an AWT program for a student form.**

<img src="images/oopj/u4_student_form.png" alt="Student form" width="380">

*Fig: Student form*

```java
import java.awt.*;
import java.awt.event.*;
public class StudentForm extends Frame implements ActionListener {
    TextField name = new TextField(20);
    Checkbox java = new Checkbox("Java");
    Choice branch = new Choice();
    Button submit = new Button("Submit");
    Label result = new Label("                              ");
    StudentForm() {
        setLayout(new FlowLayout());
        branch.add("CSE");
        branch.add("ECE");
        add(new Label("Name"));
        add(name);
        add(new Label("Branch"));
        add(branch);
        add(java);
        add(submit);
        add(result);
        submit.addActionListener(this);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) { dispose(); }
        });
        setTitle("Student Form");
        setSize(300, 250);
        setVisible(true);
    }
    public void actionPerformed(ActionEvent e) {
        result.setText(name.getText() + ", " + branch.getSelectedItem()
                + ", Java: " + java.getState());
    }
    public static void main(String[] args) {
        new StudentForm();
    }
}
```

**Output:** after Submit the label shows `Ravi, CSE, Java: true`

### MVC Architecture

<img src="images/oopj/mvc_architecture.png" alt="MVC architecture" width="380">

*Fig: MVC architecture*

**Def:** MVC (Model-View-Controller) is a design architecture that separates a visual component into three parts: Model (data/state), View (appearance) and Controller (reaction to user input).

- **Model** corresponds to the state information associated with the component (data). Example: for a check box, the model contains a field that indicates whether the box is checked or unchecked.
- **View** determines the visual appearance of the component based on the model data.
- **Controller** acts as an interface between view and model; it intercepts all requests, i.e. receives input and commands the model/view to change accordingly (e.g. when the user clicks a check box, the controller changes the model to "checked" and the view is redrawn).
- **Benefit:** each part can be changed **independently**: e.g. a different view (look and feel) can be used without changing the model → basis of Swing's pluggable look and feel.
- **Swing's modified MVC:** the high separation between view and controller is not beneficial for Swing, so Swing combines the view and controller into a single object called the UI delegate. This is called the **Model-Delegate** (or Separable Model) architecture.
- So each Swing component contains a model and a UI delegate: the model maintains the component's **state**; the UI delegate draws the component and reacts to events.

<img src="images/oopj/swing_model_delegate.png" alt="Swing model-delegate" width="380">

*Fig: Swing model-delegate*

**Advantages of MVC**
1. Work can be divided among many developers.
2. One model can have many views.
3. Code is easy to test and maintain.
4. Look can be changed without touching the data.

### Applets Revisited - Basics

**Def:** An applet is a small Java program that is embedded in a web page (HTML), downloaded from the server and executed inside a browser or applet viewer on the client side. Every applet is a subclass of `java.applet.Applet`.

- Applets are **window-based** (output through AWT methods like `drawString()`, not `System.out.println()`) and event-driven.
- An applet has no `main()` method; execution is controlled by the **browser/applet viewer** through life-cycle methods.
- **Running an applet:** (1) embed in an HTML file with the `<applet>` tag, or (2) use the `appletviewer` tool with the `<applet>` tag written as a comment at the top of the source file.
- Applets run in a **sandbox** (security restrictions): they cannot read/write local files or run local programs.
- **Advantages:** less response time (runs at client), secure, platform independent. **Drawback:** plug-in required in the browser.
- Note: Applets are deprecated since Java 9 and modern browsers do not run them.

| Applet | Application |
|---|---|
| No `main()`; started by browser | Starts from `public static void main()` |
| Runs inside browser / appletviewer | Runs stand-alone with `java` command |
| Extends `Applet` (or `JApplet`) | Any class |
| Life-cycle methods `init()`, `start()`, `paint()`, `stop()`, `destroy()` | No fixed life cycle |
| Restricted (sandbox), no local file access | Full access to system resources |
| Output via `paint(Graphics g)` | Output via console or GUI |

**Class hierarchy:** Object → Component → Container → Panel → Applet → JApplet

| Local applet | Remote applet |
|---|---|
| Stored on our own computer | Stored on another computer (server) |
| No internet needed | Internet needed |
| Loaded using file path | Loaded using URL (codebase) |

**Applet restrictions (sandbox)**
1. Cannot read or write files of the client.
2. Cannot run any program on the client.
3. Can connect only to the server it came from.
4. Cannot use native methods or load libraries.

**APPLET tag:** `code` (class file), `width`, `height` are compulsory. Optional: `codebase`, `align`, `alt`, `hspace`, `vspace`.

**Passing parameters:** write `<param>` in HTML and read it with `getParameter()`.

```java
import java.applet.Applet;
import java.awt.Graphics;
/* <applet code="ParamApplet" width=300 height=200>
   <param name="user" value="Vikas">
   </applet> */
public class ParamApplet extends Applet {
    String s;
    public void init() {
        s = getParameter("user");
    }
    public void paint(Graphics g) {
        g.drawString("Hello " + s, 50, 50);
    }
}
```

**Output:** `Hello Vikas` in the applet window

### Applet Architecture, Skeleton and Life Cycle

<img src="images/oopj/u4_applet_life_cycle.png" alt="Applet life cycle" width="380">

*Fig: Applet life cycle*

**Def:** The applet skeleton is the set of five methods, `init()`, `start()`, `paint()`, `stop()`, `destroy()`, that the browser calls automatically to control an applet's life cycle.

**Architecture:**
- An applet is **window-based** and event-driven: it waits for an event (start, repaint, mouse click ...), the AWT run-time calls an event handler, the applet takes action and quickly returns control to the system.
- The user interacts with the applet **when they want**; the applet responds to events rather than running a sequential loop.
- `init()`, `start()`, `stop()`, `destroy()` are defined in `Applet`; `paint()` is defined in AWT `Component` (inherited through Container → Panel → Applet).
- **`repaint()`** requests a redraw → AWT calls `update()` → which calls `paint()`.

**Life cycle (order of calls)**

1. **`init()`:** called once, first; initialise variables, add components, register listeners.
2. **`start()`:** called after `init()` and every time the applet's page is re-displayed; restarts the applet.
3. **`paint(Graphics g)`:** called whenever the applet's output must be redrawn (first display, window restored/uncovered); `Graphics` object describes the drawing context.
4. **`stop()`:** called when the user leaves the page (applet not visible); suspend threads/animation.
5. **`destroy()`:** called once when the applet is removed from memory; free resources. `stop()` is always called before `destroy()`.

**Program: simple applet with skeleton**

```java
import java.applet.Applet;
import java.awt.Graphics;
/*
<applet code="SimpleApplet" width=300 height=150>
</applet>
*/
public class SimpleApplet extends Applet {
    String msg = "";

    public void init()    { msg = "init -> "; }           // called once
    public void start()   { msg += "start -> "; }         // every time applet becomes visible
    public void paint(Graphics g) {                       // draws the output
        msg += "paint";
        g.drawString(msg, 20, 50);
        g.drawString("Welcome to Applets", 20, 80);
    }
    public void stop()    { System.out.println("stop"); }     // applet hidden
    public void destroy() { System.out.println("destroy"); }  // applet removed (once)
}
```

**Run:** `javac SimpleApplet.java` → `appletviewer SimpleApplet.java`

**Output:** applet window shows `init -> start -> paint` and `Welcome to Applets`; closing the viewer prints `stop` then `destroy`.

| Method | Work |
|---|---|
| `paint(g)` | draws the output |
| `update(g)` | clears the screen and calls paint() |
| `repaint()` | asks AWT to call update() |

| Graphics method | Draws |
|---|---|
| `drawString(s, x, y)` | text |
| `drawLine(x1, y1, x2, y2)` | line |
| `drawRect(x, y, w, h)`, `fillRect()` | rectangle |
| `drawOval(x, y, w, h)`, `fillOval()` | circle or oval |
| `drawArc(x, y, w, h, start, angle)` | arc |
| `setColor(c)`, `setFont(f)` | sets colour and font |

### Event Handling - The Delegation Event Model

<img src="images/oopj/u4_delegation.png" alt="Delegation event model" width="380">

*Fig: Delegation event model*

**Def:** An event is an object that describes a state change in a source (changing the state of an object). It can be generated as a consequence of a person interacting with the elements in a GUI, pressing a button, entering a character via the keyboard, selecting an item in a list, clicking the mouse. The Delegation Event Model is the modern approach (from version 1.1 onwards) to handle events: a source generates an event and sends it to one or more listeners.

- **Types of events:** **Foreground events** need direct user interaction (button click, mouse move, key press, list selection, scrolling). Background events occur without user interaction (OS interrupt, hardware/software failure, timer expiry, operation completion).
- **Event source:** a source is an object that generates an event; generally sources are components. A source may generate more than one type of event.
- **Event listener:** a listener is an object that is notified when an event occurs. It has two major requirements: (1) it must have been registered with one or more sources to receive notifications about specific types of events; (2) it must implement methods to receive and process these notifications.
- The listener simply **waits** until it receives an event; once received, it processes the event and then returns.
- **Registration:** the listener must be registered with the source (`b.addActionListener(l)`), so the source sends notifications only to listeners that want them → efficient.
- **Delegation:** a user interface element is able to "delegate" the processing of an event to a separate piece of code (the listener). Advantage: the application logic that processes events is cleanly separated from the user interface logic that generates those events.
- **Callback methods:** the abstract methods declared in listener interfaces (e.g. `actionPerformed()`); the programmer implements them and the JRE fires (calls) them when the event occurs.
- Event classes and listener interfaces are in package `java.awt.event`.

Steps involved in event handling (flow):
1. The user clicks the button and the **event is generated**.
2. The object of the concerned event class is created automatically, filled with information about the source and the event.
3. The **event object is forwarded** to the method of the registered listener class.
4. The listener method **executes and returns**.

**Steps of event handling**

1. **Register the component with the Listener:** `b.addActionListener(this);`
2. **Implement the concerned interface:** `class A extends Frame implements ActionListener` and override its method `public void actionPerformed(ActionEvent e) { ... }`

Event-handling code can be placed **within the class**, in another (outer) class, or in an anonymous class.

**Program: AWT Button with ActionListener**

```java
import java.awt.*;
import java.awt.event.*;

public class ButtonDemo extends Frame implements ActionListener {
    TextField tf;
    Button b;

    ButtonDemo() {
        tf = new TextField();
        tf.setBounds(60, 50, 170, 20);
        b = new Button("Click Me");
        b.setBounds(100, 120, 80, 30);
        b.addActionListener(this);        // register listener with the source
        add(tf); add(b);
        setSize(300, 300);
        setLayout(null);
        setVisible(true);
    }

    public void actionPerformed(ActionEvent e) {   // callback method (event handler)
        tf.setText("Welcome to AWT");
    }

    public static void main(String args[]) {
        new ButtonDemo();
    }
}
```

**Output:** a 300×300 frame; clicking Click Me shows `Welcome to AWT` in the text field.

Note: `addActionListener(this)` cannot be written inside static `main()`, because `this` is not available there. Always write the parameter in `actionPerformed(ActionEvent e)`.

**Advantages of delegation model**
1. Event code is separate from the GUI code.
2. Events go only to registered listeners, so no time is wasted.
3. One listener can handle many sources.
4. One source can have many listeners.

### Event Classes

<img src="images/oopj/u4_event_classes.png" alt="Event class hierarchy" width="380">

*Fig: Event class hierarchy*

**Def:** Event classes represent the event. The `java.awt.event` package provides many event classes and listener interfaces for event handling. At the root of the Java event class hierarchy is `EventObject`, which is in `java.util`; it is the super class for all events. `AWTEvent` (in `java.awt`) is the superclass of all AWT-based events used by the delegation event model.

- **`EventObject`** (java.util): one constructor `EventObject(Object src)` (src = object that generates the event); two methods: `getSource()`: returns the source of the event, `toString()`: returns the string equivalent of the event.
- **`AWTEvent`:** subclass of EventObject, defined in `java.awt`; superclass (directly or indirectly) of all AWT-based events; its `getID()` method determines the type of the event.
- **`ComponentEvent`:** generated when the size, position or visibility of a component is changed; superclass of ContainerEvent, FocusEvent, KeyEvent, MouseEvent, WindowEvent.
- **`InputEvent`:** abstract subclass of ComponentEvent; superclass for component input events, KeyEvent and MouseEvent.
- **Type constants:** KeyEvent: KEY_PRESSED, KEY_RELEASED, KEY_TYPED; FocusEvent: FOCUS_GAINED, FOCUS_LOST; MouseEvent: 8 types (CLICKED, DRAGGED, ENTERED, EXITED, MOVED, PRESSED, RELEASED, WHEEL); ActionEvent modifiers ALT_MASK, CTRL_MASK, META_MASK, SHIFT_MASK.
- Useful methods: `ActionEvent.getActionCommand()` (label of button), `MouseEvent.getX()/getY()/getClickCount()`, `KeyEvent.getKeyChar()/getKeyCode()`, `ItemEvent.getItem()/getStateChange()`.

| Event class | Generated when |
|---|---|
| `ActionEvent` | button clicked, list item double-clicked, menu item selected, Enter in TextField |
| `AdjustmentEvent` | scroll bar is moved |
| `ComponentEvent` | component hidden, moved, resized or shown |
| `ContainerEvent` | component added to / removed from a container |
| `FocusEvent` | component gains or loses keyboard focus |
| `ItemEvent` | checkbox / choice / list item selected or deselected |
| `KeyEvent` | key pressed, released or typed |
| `MouseEvent` | mouse clicked, pressed, released, entered, exited, moved, dragged |
| `MouseWheelEvent` | mouse wheel is rotated |
| `TextEvent` | text of TextField / TextArea changes |
| `WindowEvent` | window activated, closed, closing, iconified, opened ... |

Note: there is no `MouseMotionEvent` class. Mouse motion also gives a MouseEvent, handled by MouseMotionListener.

### Sources of Events

**Def:** A source is an object that generates an event. Generally sources are components. Sources may generate more than one type of event. A source must register listeners in order for the listeners to receive notifications about a specific type of event.

- Each type of event has its own registration method: `public void addTypeListener(TypeListener el)`: *Type* is the name of the event and *el* is a reference to the event listener (e.g. `addKeyListener()` registers a keyboard event listener).
- A source must also provide a method to **unregister** an interest: `public void removeTypeListener(TypeListener el)`.
- A source may generate **more than one type** of event (e.g. List → ActionEvent and ItemEvent).
- **Registration methods:** Button → `addActionListener()`; MenuItem → `addActionListener()`; TextField → `addActionListener()`, `addTextListener()`; TextArea → `addTextListener()`; Checkbox / Choice → `addItemListener()`; List → `addActionListener()`, `addItemListener()`.

| Source (component) | Event generated | Listener |
|---|---|---|
| Button (pressed) | ActionEvent | ActionListener |
| TextField (Enter) | ActionEvent | ActionListener |
| TextArea (text change) | TextEvent | TextListener |
| Checkbox / CheckboxGroup | ItemEvent | ItemListener |
| Choice | ItemEvent | ItemListener |
| List | ActionEvent, ItemEvent | ActionListener, ItemListener |
| Scroll bar (manipulated) | AdjustmentEvent | AdjustmentListener |
| MenuItem | ActionEvent | ActionListener |
| Window (activated, closed, deactivated, deiconified, iconified, opened, quit) | WindowEvent | WindowListener |
| Any component (mouse) | MouseEvent | MouseListener, MouseMotionListener |
| Any component (keyboard) | KeyEvent | KeyListener |
| Label | no direct event |, |

### Event Listener Interfaces

**Def:** An event listener registers with an event source to receive notifications about the events of a particular type. The methods that receive and process events are defined in a set of interfaces found in the `java.awt.event` package (listener interfaces).

- A class becomes a listener only by **implementing** the appropriate listener interface, otherwise it cannot act as a listener for the source.
- All methods are **public abstract**; the listener class must override every method (or use an adapter class).
- Each method receives the **event object** as argument, e.g. `actionPerformed(ActionEvent e)`.

| Listener interface | Callback method(s) |
|---|---|
| `ActionListener` | `actionPerformed(ActionEvent e)` |
| `ItemListener` | `itemStateChanged(ItemEvent e)` |
| `TextListener` | `textValueChanged(TextEvent e)` |
| `AdjustmentListener` | `adjustmentValueChanged(AdjustmentEvent e)` |
| `KeyListener` (3) | `keyPressed()`, `keyReleased()`, `keyTyped()` |
| `MouseListener` (5) | `mouseClicked()`, `mouseEntered()`, `mouseExited()`, `mousePressed()`, `mouseReleased()` |
| `MouseMotionListener` (2) | `mouseDragged()`, `mouseMoved()` |
| `MouseWheelListener` | `mouseWheelMoved()` |
| `FocusListener` | `focusGained()`, `focusLost()` |
| `ComponentListener` | `componentResized()`, `componentMoved()`, `componentShown()`, `componentHidden()` |
| `ContainerListener` | `componentAdded()`, `componentRemoved()` |
| `WindowFocusListener` | `windowGainedFocus()`, `windowLostFocus()` |
| `WindowListener` (7) | `windowActivated()`, `windowClosed()`, `windowClosing()`, `windowDeactivated()`, `windowDeiconified()`, `windowIconified()`, `windowOpened()` |

Note: WindowListener has 7 methods, not three.

| ActionEvent | MouseEvent |
|---|---|
| Comes when a button is pressed | Comes when mouse is clicked or moved |
| Semantic (high-level) event | Low-level event |
| ActionListener, 1 method | MouseListener 5, MouseMotionListener 2 |
| `getActionCommand()` | `getX()`, `getY()` |

### Handling Mouse Events

<img src="images/oopj/u4_mouse.png" alt="Mouse event handling" width="380">

*Fig: Mouse event handling*

**Def:** Mouse events (`MouseEvent`) are generated when the mouse is clicked, pressed, released, enters/exits a component, moves or is dragged. They are handled by MouseListener and MouseMotionListener.

- **MouseListener** is notified whenever the state of the mouse changes; it has 5 methods: `mouseClicked`, `mouseEntered`, `mouseExited`, `mousePressed`, `mouseReleased`.
- **MouseMotionListener** is notified whenever you move or drag the mouse; 2 methods: `mouseDragged`, `mouseMoved`.
- Register with `addMouseListener(this)` and `addMouseMotionListener(this)` on the component (frame/applet).
- `e.getX()`, `e.getY()` give the **mouse position**; `getGraphics()` + `fillOval()` can draw at that point (like a paint brush).
- Order for a click: pressed → released → clicked.

**Program: MouseListener + MouseMotionListener**

```java
import java.awt.*;
import java.awt.event.*;

public class MouseDemo extends Frame implements MouseListener, MouseMotionListener {
    Label l;

    MouseDemo() {
        l = new Label();
        l.setBounds(20, 50, 200, 20);
        add(l);
        addMouseListener(this);              // register both listeners
        addMouseMotionListener(this);
        setSize(300, 300);
        setLayout(null);
        setVisible(true);
    }

    public void mouseClicked(MouseEvent e)  { l.setText("Clicked at " + e.getX() + "," + e.getY()); }
    public void mouseEntered(MouseEvent e)  { l.setText("Mouse Entered"); }
    public void mouseExited(MouseEvent e)   { l.setText("Mouse Exited"); }
    public void mousePressed(MouseEvent e)  { l.setText("Mouse Pressed"); }
    public void mouseReleased(MouseEvent e) { l.setText("Mouse Released"); }
    public void mouseDragged(MouseEvent e)  { l.setText("Dragging at " + e.getX() + "," + e.getY()); }
    public void mouseMoved(MouseEvent e)    { l.setText("Moving at " + e.getX() + "," + e.getY()); }

    public static void main(String args[]) {
        new MouseDemo();
    }
}
```

**Output:** label shows e.g. `Mouse Entered`, `Moving at 120,85`, `Clicked at 120,85`, `Mouse Exited` as the mouse is used.

### Handling Keyboard Events

**Def:** Key events (`KeyEvent`) are generated when a key is pressed, released or typed; they are handled by the KeyListener interface.

- **KeyListener** is notified whenever the state of a key changes; 3 methods: `keyPressed()`, `keyReleased()`, `keyTyped()`.
- Order for one character key: keyPressed → keyTyped → keyReleased. `keyTyped()` is called only for keys that produce a **character** (not for Shift, arrows, F1).
- **`e.getKeyChar()`** returns the character; `e.getKeyCode()` returns the virtual key code (e.g. `KeyEvent.VK_ENTER`).
- Register with `component.addKeyListener(this)`; the component must have **keyboard focus**.
- Another common program counts **words and characters** in a TextArea inside `keyReleased()`.

**Program: KeyListener on a TextArea**

```java
import java.awt.*;
import java.awt.event.*;

public class KeyDemo extends Frame implements KeyListener {
    Label l;
    TextArea area;

    KeyDemo() {
        l = new Label();
        l.setBounds(20, 50, 250, 20);
        area = new TextArea();
        area.setBounds(20, 80, 300, 200);
        area.addKeyListener(this);            // source = TextArea
        add(l); add(area);
        setSize(350, 320);
        setLayout(null);
        setVisible(true);
    }

    public void keyPressed(KeyEvent e)  { l.setText("Key Pressed: " + KeyEvent.getKeyText(e.getKeyCode())); }
    public void keyReleased(KeyEvent e) { l.setText("Key Released"); }
    public void keyTyped(KeyEvent e)    { l.setText("Key Typed: " + e.getKeyChar()); }

    public static void main(String args[]) {
        new KeyDemo();
    }
}
```

**Output:** typing `A` in the text area shows `Key Pressed: A` → `Key Typed: A` → `Key Released`.

### Adapter Classes

<img src="images/oopj/u4_listener_adapter.png" alt="Listener and adapter" width="380">

*Fig: Listener and adapter*

**Def:** Java provides a special feature, called an adapter class, that can simplify the creation of event handlers. An adapter class provides an empty implementation of all methods in an event listener interface. Adapter classes are useful when you want to receive and process only some of the events handled by a particular listener interface, you are not forced to implement all the methods, so it saves code.

- An adapter is an **abstract class** that implements a listener interface with empty method bodies; we extend it and override only the needed methods.
- Adapters exist only for listener interfaces with **more than one method** (no ActionAdapter).
- Packages: `java.awt.event`, `java.awt.dnd`, `javax.swing.event`.
- Commonly used with an **anonymous inner class**: `addWindowListener(new WindowAdapter() { public void windowClosing(WindowEvent e) { dispose(); } });`
- **Closing an AWT window**: call `dispose()` or `System.exit(0)` in `windowClosing()`: by anonymous class, by extending WindowAdapter, or by implementing WindowListener (then all 7 methods must be written → adapter is better).
- **Inner class:** a class defined within another class, or even within an expression; anonymous inner class: an inner class that is not assigned a name (e.g. `addKeyListener(new KeyAdapter() { ... });`).
- Limitation: since Java has single inheritance, a class that already extends Frame cannot also extend an adapter → use an **inner/anonymous class**.

| Adapter class | Listener interface |
|---|---|
| `WindowAdapter` | `WindowListener` |
| `KeyAdapter` | `KeyListener` |
| `MouseAdapter` | `MouseListener` |
| `MouseMotionAdapter` | `MouseMotionListener` |
| `FocusAdapter` | `FocusListener` |
| `ComponentAdapter` | `ComponentListener` |
| `ContainerAdapter` | `ContainerListener` |
| `HierarchyBoundsAdapter` | `HierarchyBoundsListener` |
| `MouseInputAdapter` (javax.swing.event) | `MouseInputListener` |
| `DragSourceAdapter` (java.awt.dnd) | `DragSourceListener` |

Note: the correct names are DropTargetAdapter and DropTargetListener.

**Program: MouseAdapter and WindowAdapter (anonymous classes)**

```java
import java.awt.*;
import java.awt.event.*;

public class AdapterDemo extends Frame {
    Label l;

    AdapterDemo() {
        l = new Label("Click anywhere");
        l.setBounds(20, 50, 200, 20);
        add(l);
        addMouseListener(new MouseAdapter() {          // override only mouseClicked()
            public void mouseClicked(MouseEvent e) {
                l.setText("Clicked at " + e.getX() + "," + e.getY());
            }
        });
        addWindowListener(new WindowAdapter() {        // override only windowClosing()
            public void windowClosing(WindowEvent e) {
                dispose();
            }
        });
        setSize(300, 300);
        setLayout(null);
        setVisible(true);
    }

    public static void main(String args[]) {
        new AdapterDemo();
    }
}
```

**Output:** clicking shows `Clicked at 140,96`; the window's close (X) button now closes the frame.

| Listener | Adapter |
|---|---|
| Interface | Class |
| `implements` | `extends` |
| Must write all the methods | Write only needed methods |
| A class can implement many | A class can extend only one |

### JDBC - Introduction

<img src="images/oopj/jdbc_overview.png" alt="JDBC overview" width="380">

*Fig: JDBC overview*

**Def:** Java Database Connectivity (JDBC) is a Java API that provides a standard way for Java applications to connect to and interact with databases. It is a platform-independent API (Windows, macOS, Linux). Its classes and interfaces are in `java.sql`.

- JDBC provides a set of **classes and interfaces** to perform common database operations: connecting to a database, executing SQL statements, retrieving data from a database, and inserting, updating and deleting data.
- **Uses:** access and manipulate data in a **relational database**, generate reports, develop database-driven web applications and mobile applications that access a database.
- JDBC is a **specification** providing a complete set of interfaces for portable access to an underlying database.
- Used from Java applications, applets, servlets, JSPs and EJBs.
- **API** = a document describing classes and interfaces that programs follow to communicate with each other.
- **Why JDBC:** before JDBC, **ODBC API** was used, but the ODBC driver is written in C (platform dependent and unsecured). Java defined its own API that uses JDBC drivers written in Java.
- JDBC provides the **same capabilities as ODBC**, allowing Java programs to contain database-independent code.
- To connect to MySQL, `mysql-connector.jar` must be loaded, paste it in `jre/lib/ext` or **set the classpath** (temporary: `set classpath=c:\folder\mysql-connector.jar;.;` or permanent via environment variables).

### JDBC Architecture and Components

<img src="images/oopj/jdbc_architecture.png" alt="JDBC architecture" width="380">

*Fig: JDBC architecture*

**Def:** The JDBC architecture supports both two-tier and three-tier processing models and consists of two layers: the JDBC API (application-to-JDBC Manager connection) and the JDBC Driver API (JDBC Manager-to-Driver connection).

- The JDBC API uses a **driver manager** and database-specific drivers to provide transparent connectivity to heterogeneous databases.
- The **driver manager** ensures that the correct driver is used to access each data source and can support multiple concurrent drivers connected to multiple databases.
- **DriverManager** (class): acts as an interface between users and drivers; keeps track of the available drivers and handles establishing a connection between a database and the appropriate driver; methods `registerDriver()`, `deregisterDriver()`, `getConnection()`.
- **Driver** (interface): the base interface for every driver class; a loaded Driver class creates an instance of itself and registers with the DriverManager.
- **Connection** (interface): a session between a Java application and a database; it is a factory of Statement, PreparedStatement, CallableStatement, DatabaseMetaData; helps in transaction management (`setAutoCommit()`, `commit()`, `rollback()`, `close()`).
- **Statement** (interface): used to create basic SQL statements and provides methods for executing queries; types: Statement, PreparedStatement (precompiled SQL), CallableStatement (stored procedures, functions).
- **ResultSet** (interface): represents the result set of a database query, a table of data (rows and columns); cursor methods `next()`, `previous()`, `first()`, `last()`, `absolute()`, `relative()`; getters `getInt()`, `getString()`.
- **ResultSetMetaData:** number of columns, column names/types, table name (`getColumnCount()`, `getColumnName()`); DatabaseMetaData: information about the database (`getDriverName()`, `getDatabaseProductName()`).
- **SQLException** (class): handles errors in a database application.

| Two-tier | Three-tier |
|---|---|
| Client talks directly to the database | Client talks to a middle server |
| Client + Database | Client + Application server + Database |
| Simple, for small applications | For large and web applications |
| Less secure | More secure |

### JDBC Drivers (4 Types)

**Def:** A JDBC driver is a software component that enables a Java application to interact with the database. There are four types of JDBC drivers: Type 1 JDBC-ODBC bridge driver, Type 2 Native-API driver, Type 3 Network Protocol driver, Type 4 Pure Java driver (Thin driver).

- **Type 1, JDBC-ODBC bridge driver:** the **oldest type**; uses the ODBC bridge to connect to the database; converts JDBC method calls into ODBC function calls. Easy to use and connects to any database, but slow (extra conversion) and ODBC must be installed on the client. Now discouraged (removed in Java 8).
- **Type 2, Native-API driver (partially Java):** uses **client-side libraries** of the database; converts JDBC calls into native calls of the database API. Faster than Type 1, but native driver and vendor client library must be installed on each client.
- **Type 3, Network Protocol driver (fully Java):** uses **middleware (application server)** that converts JDBC calls into the vendor-specific protocol. No client-side library; server can do auditing, load balancing, logging. Needs network support; database-specific coding in the middle tier makes maintenance costly.
- **Type 4, Pure Java driver or Thin driver (fully Java):** uses a **pure Java implementation**, the most efficient type; converts JDBC calls directly into the vendor-specific database protocol. Best performance, no software needed at client or server side; but the driver depends on the database. Example: MySQL Connector/J (`com.mysql.cj.jdbc.Driver`).

| Type | Name | Written in | Client needs | Speed |
|---|---|---|---|---|
| 1 | JDBC-ODBC bridge | Java + ODBC (C) | ODBC driver | Slowest |
| 2 | Native-API | Partly Java | Vendor library | Better |
| 3 | Network Protocol | Fully Java | Nothing (middleware on server) | Good |
| 4 | Thin | Fully Java | Nothing | Fastest |

<img src="images/oopj/jdbc_type1_odbc_bridge.png" alt="Type 1 – JDBC-ODBC bridge driver" width="380">

*Fig: Type 1 – JDBC-ODBC bridge driver*

<img src="images/oopj/jdbc_type2_native_api.png" alt="Type 2 – Native API driver" width="380">

*Fig: Type 2 – Native API driver*

<img src="images/oopj/jdbc_type3_network_protocol.png" alt="Type 3 – Network protocol driver" width="380">

*Fig: Type 3 – Network protocol driver*

<img src="images/oopj/jdbc_type4_thin.png" alt="Type 4 – Thin driver" width="380">

*Fig: Type 4 – Thin driver*

### Steps to Connect and CRUD Operations Using JDBC

<img src="images/oopj/u4_jdbc_steps.png" alt="Steps to connect using JDBC" width="380">

*Fig: Steps to connect using JDBC*

<img src="images/oopj/u4_crud.png" alt="CRUD operations" width="380">

*Fig: CRUD operations*

**Def:** CRUD = Create, Read, Update, Delete: the four basic operations on database records, performed through JDBC using SQL `INSERT`, `SELECT`, `UPDATE`, `DELETE`.

**Steps to write a JDBC program**

1. **Load the JDBC driver:** the `forName()` method of Class class is used to load/register the driver class dynamically: `Class.forName("com.mysql.cj.jdbc.Driver");` (throws `ClassNotFoundException`).
2. **Create a connection to the database:** the `getConnection()` method of DriverManager class: `Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/sample", "root", "1234");`
3. **Create a statement object:** the `createStatement()` method of Connection interface; the statement object is responsible to execute queries: `Statement stmt = con.createStatement();`
4. **Execute a SQL statement:** three methods: `execute()`: any SQL (DDL, DML, DCL), returns boolean; `executeUpdate()`: DML (INSERT, UPDATE, DELETE), returns the number of rows affected; `executeQuery()`: SELECT, returns a ResultSet.
5. **Close the statement/connection:** `close()` terminates the connection (throws `SQLException`).

Note: `import java.sql.*` is also counted as a step sometimes, then it is 6 steps.

- **ResultSet** is read with `rs.next()` (moves cursor to next row; returns false at the end) and `getInt()`, `getString()` by column index or name.
- **PreparedStatement:** pre-compiled SQL with `?` placeholders, filled using `setInt()`, `setString()`; faster for repeated queries and prevents SQL injection.
- **Transaction management:** a transaction is a sequence of operations performed as a single unit of work; ACID = Atomicity (all or none), Consistency, Isolation, Durability; methods `setAutoCommit(false)`, `commit()`, `rollback()`.
- **Stored procedure:** a collection of pre-compiled SQL statements saved in the database; called with CallableStatement: `CallableStatement cs = con.prepareCall("call getAllCourses();");`
- Use the **same table name** in all the steps and always close the connection.

| Statement | PreparedStatement |
|---|---|
| `con.createStatement()` | `con.prepareStatement(sql)` |
| SQL given at execute time | SQL given once, pre-compiled |
| No parameters | `?` parameters set with `setXxx()` |
| Slower for repeated queries | Faster for repeated queries |
| Prone to SQL injection | Prevents SQL injection |

**Program: CRUD using JDBC (MySQL)**

```java
import java.sql.*;

public class JdbcCrud {
    public static void main(String args[]) throws Exception {
        Class.forName("com.mysql.cj.jdbc.Driver");                      // 1. register driver
        Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost/ar", "root", "manager");         // 2. connection
        Statement stmt = con.createStatement();                          // 3. statement

        stmt.executeUpdate("create table student(sid int primary key, sname varchar(20), age int)");
        stmt.executeUpdate("insert into student values(1,'Ravi',19)");   // C - create
        PreparedStatement ps = con.prepareStatement("insert into student values(?,?,?)");
        ps.setInt(1, 2); ps.setString(2, "Sita"); ps.setInt(3, 20);
        ps.executeUpdate();                                              // C - with parameters
        stmt.executeUpdate("update student set age=21 where sid=2");     // U - update
        stmt.executeUpdate("delete from student where sid=1");           // D - delete

        ResultSet rs = stmt.executeQuery("select * from student");       // R - read
        while (rs.next()) {
            System.out.println(rs.getInt("sid") + " " + rs.getString("sname") + " " + rs.getInt("age"));
        }
        con.close();                                                     // 5. close
    }
}
```

**Output:** `2 Sita 21`

**URL format:** `jdbc:subprotocol:subname`, Ex: `jdbc:mysql://localhost:3306/college`

| Method | Used for | Returns |
|---|---|---|
| `executeQuery()` | SELECT | ResultSet |
| `executeUpdate()` | INSERT, UPDATE, DELETE | int (rows changed) |
| `execute()` | any SQL | boolean (true if ResultSet) |

**CallableStatement** is the third type of statement. It calls a stored procedure: `con.prepareCall("{call getMarks(?)}")`.

<img src="images/oopj/u4_resultset.png" alt="ResultSet cursor" width="380">

*Fig: ResultSet cursor*

**ResultSet methods:** `next()`, `previous()`, `first()`, `last()`, `absolute(n)`, `getInt()`, `getString()`. First the cursor is before the first row, so call `next()` once. To move backward, make the ResultSet scrollable.

**Q. Write a program to transfer money using commit and rollback.**

<img src="images/oopj/u4_transaction.png" alt="Commit and rollback" width="380">

*Fig: Commit and rollback*

```java
import java.sql.*;
public class BankTransfer {
    public static void main(String[] args) throws Exception {
        Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/bank", "root", "root");
        con.setAutoCommit(false);              // start transaction
        try {
            PreparedStatement ps = con.prepareStatement(
                    "update account set balance = balance + ? where accno = ?");
            ps.setInt(1, -500);                // take from account 1
            ps.setInt(2, 1);
            ps.executeUpdate();
            ps.setInt(1, 500);                 // put in account 2
            ps.setInt(2, 2);
            ps.executeUpdate();
            con.commit();                      // save both
            System.out.println("Transfer done");
        } catch (SQLException e) {
            con.rollback();                    // cancel both
            System.out.println("Transfer cancelled");
        }
        con.close();
    }
}
```

**Output:** `Transfer done`

### Connecting to Non-Conventional Databases

<img src="images/oopj/u4_nosql.png" alt="Java with a NoSQL database" width="380">

*Fig: Java with a NoSQL database*

**Def:** Non-conventional databases are data sources other than the usual client-server relational DBMS (MySQL, Oracle), e.g. MS-Access, Excel/CSV files, embedded databases (SQLite, Apache Derby) and NoSQL databases (MongoDB).

- JDBC is **database independent**: the same 5 steps are used; only the driver class and the connection URL change.
- **MS-Access / Excel (old way):** create an **ODBC DSN** and use the Type-1 driver `sun.jdbc.odbc.JdbcOdbcDriver` with URL `jdbc:odbc:dsnName`, removed from Java 8 onwards.
- **MS-Access (modern):** pure-Java **UCanAccess** driver, URL `jdbc:ucanaccess://C:/data/college.accdb`.
- **Embedded / file databases:** **SQLite**: `jdbc:sqlite:student.db`; Apache Derby: `jdbc:derby:studentDB;create=true` (no separate server).
- **CSV / text files:** CSV JDBC driver, `jdbc:relique:csv:C:/data` treats each file as a table.
- **NoSQL (MongoDB):** not relational → uses its own **Java driver** (`MongoClient`) instead of JDBC, or a third-party JDBC wrapper.

```java
// only the driver and URL change (SQLite example)
Class.forName("org.sqlite.JDBC");
Connection con = DriverManager.getConnection("jdbc:sqlite:student.db");
```

### 2 mark questions
- **Q. AWT?** API in `java.awt` for GUI/window-based apps; heavyweight, platform-dependent.
- **Q. Container?** Component that holds other components: Frame, Panel, Dialog, Window.
- **Q. Frame vs Panel?** Frame has title bar/menu bar (top-level); Panel has none and must be inside another container.
- **Q. MVC?** Model (state), View (appearance), Controller (input); Swing combines V+C into a UI delegate.
- **Q. Applet life-cycle methods?** init(), start(), paint(), stop(), destroy().
- **Q. Event source / Listener?** Object that generates an event (generally a component) / object notified when an event occurs (registered + implements methods).
- **Q. Delegation event model?** Source delegates event processing to registered listeners.
- **Q. MouseListener methods?** mouseClicked, mouseEntered, mouseExited, mousePressed, mouseReleased.
- **Q. KeyListener methods?** keyPressed, keyReleased, keyTyped.
- **Q. Adapter class?** Class giving empty implementations of a listener interface; override only needed methods.
- **Q. JDBC?** Java API that provides a standard way for Java applications to connect to and interact with databases (`java.sql`).
- **Q. Event?** An object that describes a state change in a source.
- **Q. Types of JDBC drivers?** JDBC-ODBC bridge, Native-API, Network Protocol, Thin.
- **Q. executeQuery vs executeUpdate?** SELECT → ResultSet; INSERT/UPDATE/DELETE/DDL → int row count.
- **Q. What is sandbox?** Security area in which an applet runs; it cannot use files or programs of the client.
- **Q. paint() vs repaint()?** `paint()` draws the output; `repaint()` requests AWT to call `paint()` again.
- **Q. What is a layout manager?** Object that arranges components in a container. Frame uses BorderLayout, Panel uses FlowLayout.
- **Q. Types of statements in JDBC?** Statement, PreparedStatement, CallableStatement.
- **Q. commit() vs rollback()?** `commit()` saves all changes; `rollback()` cancels all changes of the transaction.
- **Q. What is a ResultSet?** Table of rows returned by a SELECT query, read row by row with `next()`.
- **Q. Full forms?** AWT: Abstract Window Toolkit. JDBC: Java Database Connectivity. ODBC: Open Database Connectivity. DSN: Data Source Name.
- **Q. Local vs remote applet?** Local is stored on our computer; remote is downloaded from a server by URL.

## Unit 5 - Swing and Servlets

### Introduction to Swing - JFC, AWT vs Swing, Hierarchy, Containers

<img src="images/oopj/swing_hierarchy.png" alt="Swing class hierarchy" width="380">

*Fig: Swing class hierarchy*

**Def:** Swing is a package of JFC (Java Foundation Classes), `javax.swing`, used to develop lightweight, platform-independent GUIs. JFC is an extension of the original AWT, developed in pure Java.

- **Why Swing:** AWT components depend on **native methods** (C functions / OS peers), so look and feel differs per OS (portability problems), and AWT components are heavyweight (more memory and processor time).
- **Features of JFC:** (1) components are **lightweight** (minimum resources); (2) same look and feel on all platforms; (3) pluggable look and feel, programmer can change the look and feel; (4) JFC does not replace AWT, it extends it, so AWT methods also apply. The "x" in `javax` means extended package.
- **Components and containers:** a **component** is an independent visual control (button, slider); a container holds a group of components. All containers are also components, giving a containment hierarchy whose top must be a top-level container.
- **JComponent:** base class of all Swing components except top-level containers; inherits AWT Container and Component; supports pluggable look and feel. Methods: `setBackground()`, `setForeground()`, `setFont()`, `setEnabled()`, `setToolTipText()`, `setVisible()`, `getWidth()`, `getHeight()`.
- **Two types of containers:** (1) Top-level (root) containers: JFrame, JApplet, JWindow, JDialog; not contained in any other container; these are **heavyweight** (they inherit AWT Component/Container). (2) Lightweight containers: inherit JComponent, e.g. JPanel, used to group related components.
- **Panes of a top-level container:** whenever a top-level container is created, four sub-level containers are automatically created: **Glass pane** (first pane, very close to the monitor's screen; components to be displayed in the foreground; `getGlassPane()`), Root pane (below the glass pane; components displayed in the background; `JRootPane`, `getRootPane()`), Layered pane (below the root pane; to take several components as a group; `JLayeredPane`, `getLayeredPane()`), Content pane (bottom-most; individual components are attached here; `getContentPane()` returns a Container). Note: the root pane holds the glass pane and the layered pane, and the content pane is inside the layered pane.
- **JFrame:** window with title bar and border: `JFrame jf = new JFrame("title");`; close behaviour via `setDefaultCloseOperation()` with `EXIT_ON_CLOSE` (ends application), `DISPOSE_ON_CLOSE` (closes and frees that frame only), `HIDE_ON_CLOSE` (default, hides), `DO_NOTHING_ON_CLOSE`.
- **JApplet:** fundamental to Swing; extends Applet; applets that use Swing must be subclasses of JApplet. JApplet supports various panes (content, glass, root). Difference from Applet: do not call the applet's `add()`, call `add()` for the content pane obtained with `Container getContentPane()`.

| AWT | Swing |
|---|---|
| Package `java.awt` | Package `javax.swing` |
| Heavyweight | Lightweight |
| Look and feel is OS based | Look and feel is OS independent (pluggable) |
| Not pure Java (native peers) | Pure Java |
| Applets: web-browser support | Applets: plug-in required |
| No icons / tool tips | Supports icons and tool tips |
| Does not follow MVC | Follows MVC (model-delegate) |
| Fewer components | Rich set: JTabbedPane, JTable, JTree ... |
| Default layout: Frame Border, Applet Flow | Default layout of content pane: Border |

<img src="images/oopj/jframe_panes.png" alt="Panes of a JFrame" width="380">

*Fig: Panes of a JFrame*

**Two ways to make a JFrame**

```java
import javax.swing.*;
public class FrameOne {                       // way 1: object of JFrame
    public static void main(String[] args) {
        JFrame f = new JFrame("First Window");
        f.add(new JLabel("Hello Swing"));
        f.setSize(300, 200);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        f.setVisible(true);
    }
}
class FrameTwo extends JFrame {               // way 2: extend JFrame
    FrameTwo() {
        add(new JLabel("Hello Swing"));
        setSize(300, 200);
        setVisible(true);
    }
}
```

**EDT (Event Dispatch Thread):** the thread that draws Swing components and runs event code. Start the GUI on it with `SwingUtilities.invokeLater()`.

### JLabel and ImageIcon

**Def:** JLabel is a Swing component used to display text and/or an icon (read-only; the user cannot edit it). ImageIcon is a class that implements the `Icon` interface and paints an icon from an image file (GIF, JPEG, PNG).

- **Constructors of JLabel:** `JLabel(String str)`, `JLabel(Icon i)`, `JLabel(String s, Icon i, int align)`.
- **Alignment constants:** `SwingConstants.LEFT, RIGHT, CENTER, LEADING, TRAILING`.
- **Icon** is an interface; the easiest way to obtain an icon is the ImageIcon class: `ImageIcon ii = new ImageIcon("pvp.JPG");`.
- **Important methods:** `Icon getIcon()`, `String getText()`, `void setIcon(Icon icon)`, `void setText(String s)`.
- ImageIcon methods: `int getIconWidth()`, `int getIconHeight()`.
- Icons can also be used on buttons: `new JButton("PVPSIT", ii)`.

```java
// fragment
ImageIcon ii = new ImageIcon("java.png");
JLabel jl = new JLabel("Java", ii, JLabel.CENTER);   // text + icon
add(jl);
```

### JTextField

**Def:** JTextField is a Swing component that allows the user to enter and edit one line of text. It is a subclass of JTextComponent, which extends JComponent and provides functionality common to Swing text components.

- **Constructors:** `JTextField()`, `JTextField(int cols)`, `JTextField(String s, int cols)`, `JTextField(String s)`: `s` is the initial text, `cols` the width in columns.
- **Methods:** `getText()`, `setText(String)`, `setEditable(boolean)`.
- Pressing **Enter** generates an ActionEvent → handled by ActionListener; each key press also generates KeyEvents; text changes can be tracked with a CaretListener/DocumentListener.
- Related classes: **JPasswordField** (hides characters), JTextArea (multi-line).
- Teacher's example: label "Enter your name", `new JTextField("PVPSIT", 15)` with `jtf.addActionListener(this)`; in `actionPerformed()` the typed text is copied to another label.

**Q. Write a Swing program to add two numbers.**

```java
import java.awt.*;
import java.awt.event.*;
import javax.swing.*;
public class AddNumbers extends JFrame implements ActionListener {
    JTextField t1 = new JTextField(10);
    JTextField t2 = new JTextField(10);
    JButton add = new JButton("Add");
    JLabel result = new JLabel("Sum = ");
    AddNumbers() {
        setLayout(new FlowLayout());
        add(t1);
        add(t2);
        add(add);
        add(result);
        add.addActionListener(this);
        setSize(200, 200);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setVisible(true);
    }
    public void actionPerformed(ActionEvent e) {
        try {
            int a = Integer.parseInt(t1.getText());
            int b = Integer.parseInt(t2.getText());
            result.setText("Sum = " + (a + b));
        } catch (NumberFormatException ex) {
            result.setText("Enter numbers only");
        }
    }
    public static void main(String[] args) {
        new AddNumbers();
    }
}
```

**Output:** type 10 and 20, click Add: `Sum = 30`

### The Swing Buttons - JButton, JToggleButton, JCheckBox, JRadioButton

<img src="images/oopj/u5_student_form.png" alt="Student registration form" width="380">

*Fig: Student registration form*

**Def:** Swing buttons are subclasses of `AbstractButton`, which provides common features (text, icon, action command). The four Swing buttons are JButton, JToggleButton, JCheckBox and JRadioButton.

- **JButton:** push button; may have an icon, a string or both: `JButton(Icon i)`, `JButton(String s)`, `JButton(String s, Icon i)`. Click → ActionEvent; `ae.getActionCommand()` returns the button text.
- **JToggleButton:** a two-state button (pressed/released) that stays pressed when clicked and releases on the next click; `isSelected()` tells the state. Generates ActionEvent and ItemEvent. It is the super class of JCheckBox and JRadioButton.
- **JCheckBox:** provides the functionality of a check box; a concrete implementation of AbstractButton whose immediate super class is JToggleButton, which provides support for two-state buttons (true or false). Constructors: `JCheckBox(String s)`, `JCheckBox(String s, boolean state)`, `JCheckBox(Icon i)`, `JCheckBox(String s, Icon i, boolean state)` ...; if `state` is true the check box is initially selected; state changed via `void setSelected(boolean state)`. Selecting/deselecting generates an ItemEvent → `itemStateChanged()`; `ie.getItem()` gives the check box.
- **JRadioButton:** immediate super class JToggleButton; concrete implementation of AbstractButton; same constructor pattern. Radio buttons must be configured into a group (ButtonGroup, default constructor) so only one can be selected at any time, pressing one automatically deselects the previously selected button: `ButtonGroup bg = new ButtonGroup(); bg.add(jrb);` (`void add(AbstractButton ab)`). Presses generate action events handled by `actionPerformed()`; `getActionCommand()` returns the button's text.
- Common methods (AbstractButton): `getText()`, `setText()`, `setIcon()`, `isSelected()`, `setSelected()`, `addActionListener()`, `addItemListener()`.

| Button | Super class | Event usually handled | Remarks |
|---|---|---|---|
| JButton | AbstractButton | ActionEvent | push button |
| JToggleButton | AbstractButton | ActionEvent / ItemEvent | stays pressed (2 states) |
| JCheckBox | JToggleButton | ItemEvent | many can be selected |
| JRadioButton | JToggleButton | ActionEvent | one per ButtonGroup |

**Program: Swing form (JLabel, JTextField, JCheckBox, JRadioButton, JToggleButton, JButton)**

```java
import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

public class SwingForm extends JFrame implements ActionListener {
    JTextField name = new JTextField(15);
    JCheckBox java = new JCheckBox("Java");
    JRadioButton male = new JRadioButton("Male"), female = new JRadioButton("Female");
    JToggleButton tb = new JToggleButton("Hostel: OFF");
    JButton submit = new JButton("Submit");
    JLabel result = new JLabel("Fill the form");

    SwingForm() {
        setLayout(new FlowLayout());
        ButtonGroup g = new ButtonGroup();          // only one radio button selected
        g.add(male); g.add(female);
        add(new JLabel("Name:")); add(name);
        add(java); add(male); add(female); add(tb); add(submit); add(result);
        tb.addActionListener(this);
        submit.addActionListener(this);
        setSize(300, 200);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setVisible(true);
    }

    public void actionPerformed(ActionEvent e) {
        if (e.getSource() == tb) { tb.setText(tb.isSelected() ? "Hostel: ON" : "Hostel: OFF"); return; }
        String gender = male.isSelected() ? "Male" : female.isSelected() ? "Female" : "-";
        result.setText(name.getText() + ", " + gender + ", Java=" + java.isSelected());
    }

    public static void main(String args[]) { new SwingForm(); }
}
```

**Output:** enter `Ravi`, tick Java, choose Male, click Submit → label shows `Ravi, Male, Java=true`; the toggle button switches between `Hostel: ON` / `Hostel: OFF`.

| JButton | JToggleButton |
|---|---|
| Comes back after the click | Stays pressed till next click |
| No state | Two states: on and off |
| Used for actions (Submit) | Used for settings (ON/OFF) |
| `getActionCommand()` | `isSelected()` |

| JCheckBox | JRadioButton |
|---|---|
| Many can be selected | Only one in a group |
| No group needed | ButtonGroup needed |
| Ex: hobbies | Ex: gender |

### JTabbedPane

<img src="images/oopj/u5_tabs.png" alt="JTabbedPane" width="380">

*Fig: JTabbedPane*

**Def:** JTabbedPane is a Swing container that manages a set of components (usually JPanels) arranged as tabs; only the component of the selected tab is visible at a time.

- Each tab has a **title** and a component; tabs are added with `addTab(String title, Component comp)`.
- Typical use: grouping related forms, Ex: tabs Students, Faculty, Courses.
- Methods: `getSelectedIndex()`, `setSelectedIndex(int)`, `getTitleAt(int)`, `getTabCount()`.
- Selecting a tab generates a **ChangeEvent** → handled by ChangeListener (`stateChanged()`, package `javax.swing.event`).
- Tab placement can be changed: `new JTabbedPane(JTabbedPane.BOTTOM)`.
- **Steps:** create JTabbedPane → create a JPanel for each tab and add components → `addTab()` → add the tabbed pane to the frame.

### JScrollPane

**Def:** JScrollPane is a lightweight container that provides a scrollable view of another component; horizontal and vertical scroll bars appear automatically when the component is larger than the viewing area.

- Constructor: `JScrollPane(Component comp)`: `comp` is the component to be scrolled (JTextArea, JList, JTable, image label).
- The scrolled component is placed in a **viewport**; the pane handles scrolling automatically (no event code needed).
- Scroll-bar policy constants: `HORIZONTAL_SCROLLBAR_AS_NEEDED / ALWAYS / NEVER`, `VERTICAL_SCROLLBAR_AS_NEEDED / ALWAYS / NEVER`: `new JScrollPane(ta, vPolicy, hPolicy)`.
- **Ex:** `JTextArea ta = new JTextArea(); JScrollPane sp = new JScrollPane(ta); f.add(sp);`.
- JList and JTextArea do **not scroll by themselves**: wrap them in a JScrollPane.

### JList

**Def:** JList is a Swing component that displays a list of items and allows the user to select one or more items.

- **Constructors:** `JList()`, `JList(Object arr[])`, `JList(Vector v)` (generic `JList<E>` from Java 7).
- **Methods:** `getSelectedIndex()` (index of selected item), `getSelectedValue()` (selected item), `getSelectedIndices()` (array of indices), `getSelectedValues()` (old, use `getSelectedValuesList()`), `setSelectionMode()`, `setVisibleRowCount()`.
- Selection modes: `ListSelectionModel.SINGLE_SELECTION`, `SINGLE_INTERVAL_SELECTION`, `MULTIPLE_INTERVAL_SELECTION` (default).
- JList generates **ListSelectionEvent** → handled by ListSelectionListener with method `valueChanged(ListSelectionEvent)`; package `javax.swing.event`.
- JList does not scroll automatically → put it in a **JScrollPane**.

To add items at run time use **DefaultListModel**:

```java
// fragment
DefaultListModel<String> m = new DefaultListModel<String>();
m.addElement("Java");
m.addElement("Python");
JList<String> list = new JList<String>(m);
```

### JComboBox

<img src="images/oopj/u5_jlist_jcombo.png" alt="JList and JComboBox" width="380">

*Fig: JList and JComboBox*

**Def:** JComboBox is a Swing component that provides a combination of a text field and a drop-down list. It normally displays one entry, and the drop-down list lets the user select a different entry.

- JComboBox **extends JComponent**; besides picking from the list, you can also type your selection into the text field (when editable).
- **Constructors:** `JComboBox()`, `JComboBox(Vector v)` (v = vector that initializes the combo box); also `JComboBox(Object items[])`, Ex: `new JComboBox(cities)`.
- Items are added with `addItem(Object obj)`; `getSelectedItem()`, `getSelectedIndex()`, `removeItem()`.
- By default a combo box is **read-only** (user picks from fixed options); `setEditable(true)` lets the user type his own option.
- Selection generates **ItemEvent** (handled by ItemListener `itemStateChanged()`) and ActionEvent.
- **JList vs JComboBox:** JList shows many items and allows multiple selection; JComboBox shows one item at a time, single selection, can be editable.

**Program: JTabbedPane with JList (in JScrollPane) and JComboBox**

```java
import javax.swing.*;
import javax.swing.event.*;
import java.awt.event.*;

public class SwingTabsDemo {
    public static void main(String args[]) {
        JFrame f = new JFrame("Tabs, List, ComboBox");
        JLabel msg = new JLabel("Select an item");

        String langs[] = {"Java", "Python", "C", "C++", "JavaScript", "Kotlin"};
        JList<String> list = new JList<>(langs);
        list.setVisibleRowCount(3);
        JScrollPane sp = new JScrollPane(list);            // scroll bars for the list
        list.addListSelectionListener(e -> msg.setText("List: " + list.getSelectedValue()));

        String cities[] = {"Hyderabad", "Delhi", "Mumbai"};
        JComboBox<String> cb = new JComboBox<>(cities);
        cb.addItem("Chennai");
        cb.addItemListener(e -> msg.setText("City: " + cb.getSelectedItem()));

        JPanel p1 = new JPanel(); p1.add(sp);
        JPanel p2 = new JPanel(); p2.add(cb);
        JTabbedPane tp = new JTabbedPane();
        tp.addTab("Languages", p1);
        tp.addTab("Cities", p2);

        f.add(tp, "Center");
        f.add(msg, "South");
        f.setSize(300, 220);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        f.setVisible(true);
    }
}
```

**Output:** two tabs; selecting `Python` in the Languages tab shows `List: Python`; choosing `Chennai` in the Cities tab shows `City: Chennai`.
Note: `e -> ...` is a short form of writing a listener.

| JList | JComboBox |
|---|---|
| Shows many items | Shows one item, rest in drop-down |
| Select one or more | Select only one |
| Cannot type | Can type if editable |
| ListSelectionListener | ItemListener or ActionListener |
| Needs JScrollPane | Scrolls by itself |

### Servlets - Introduction and How a Servlet Works

<img src="images/oopj/u5_servlet_architecture.png" alt="Servlet architecture" width="380">

*Fig: Servlet architecture*

**Def:** Servlet technology is used to create web applications. A servlet is a Java program that runs on the web server (inside a web container) and builds dynamic web pages in response to client requests.

- **Web applications** are helper applications that reside at the web server and build dynamic web pages (e.g. a page that randomly chooses a picture to display, or displays the current time). Servlet technology uses the Java language to create web applications.
- Because servlets use Java, web applications are **secure and robust**.
- **CGI (Common Gateway Interface)** was used before servlets. How CGI works: user clicks a link with the URL of a dynamic page → the URL decides which CGI program to execute → the web server runs the CGI program in a separate OS shell (OS environment + process) → the CGI response is sent to the web server, which wraps it in an HTTP response for the browser.
- **Drawbacks of CGI:** **high response time** (each program runs in its own OS shell), not always secure or object-oriented, platform dependent. So Sun Microsystems developed Servlet as a solution over traditional CGI.
- **Advantages of servlets:** **less response time** because each request runs in a separate thread (not a process), robust and object-oriented, platform independent.
- **Web container (servlet container):** e.g. Apache Tomcat, manages servlet execution: it instantiates the servlet, creates a new thread for each request, passes request and response objects, and manages the life cycle. Servlets do not have `main()`.

| CGI | Servlet |
|---|---|
| New process per request | New thread per request |
| High response time, heavy load | Less response time |
| Platform dependent (C, Perl ...) | Platform independent (Java) |
| Not object-oriented, less secure | Object-oriented, secure, robust |

<img src="images/oopj/cgi_processes.png" alt="CGI – one process per request" width="380">

*Fig: CGI – one process per request*

<img src="images/oopj/servlet_threads.png" alt="Servlet – one thread per request" width="380">

*Fig: Servlet – one thread per request*

How a servlet application works (request-response flow):
1. User sends a request for a servlet by clicking a link that has the **URL of the servlet**.
2. The container finds the servlet using the **deployment descriptor** and creates two objects: HttpServletRequest and HttpServletResponse.
3. The container creates or allocates a **thread** for the request and calls the servlet's `service()` method, passing request and response as arguments.
4. `service()` decides which method, `doGet()` or `doPost()`, to call based on the HTTP request method sent by the client.
5. The servlet uses the **response object** to write the response back to the client.
6. After `service()` completes, the **thread dies** and the request/response objects become eligible for garbage collection.

| Static page | Dynamic page |
|---|---|
| Same for every user | Changes with user and time |
| Made of HTML, CSS | Made by servlet, JSP |
| Served directly by web server | Created by a program on the server |
| Ex: About us page | Ex: Gmail inbox |

**Uses of servlets:** login pages, online forms, shopping carts, database reports, online results.

### Servlet Life Cycle

<img src="images/oopj/servlet_life_cycle.png" alt="Servlet life cycle" width="380">

*Fig: Servlet life cycle*

**Def:** The servlet life cycle is the sequence of stages from loading to destruction of a servlet, controlled by the web container through the methods `init()`, `service()` and `destroy()`.

**Steps:**
1. **Loading servlet class:** the class is loaded when the first request for the servlet is received by the web container.
2. **Servlet instance creation:** the container creates the instance; it is created only once in the life cycle.
3. **Call to `init()`:** called once to initialise the servlet: `public void init(ServletConfig config) throws ServletException`.
4. **Call to `service()`:** called each time a request is received; it calls `doGet()` / `doPost()` according to the HTTP request type: `public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException`.
5. **Call to `destroy()`:** called once before the servlet instance is removed, giving it a chance for cleanup (close connections, release resources).

- `init()` and `destroy()` run **once**; `service()` runs many times (once per request, each in its own thread).
- The servlet stays in the **Ready** state between requests (one instance serves all requests).
- Life-cycle methods are declared in the `javax.servlet.Servlet` interface.

### Using Tomcat - Steps to Create and Deploy a Servlet

<img src="images/oopj/tomcat_directory_structure.png" alt="Tomcat directory structure" width="380">

*Fig: Tomcat directory structure*

**Def:** Apache Tomcat is an open-source web server and servlet container used for testing and running servlets and JSP.

**Steps to create a servlet using Tomcat**

1. **Create the directory structure** inside `Apache-Tomcat\webapps`: `First/` (project) → `WEB-INF/` → `classes/` (servlet `.class` files) and `web.xml`; HTML and static files (images, CSS) go directly in the project folder.
2. **Create the servlet:** a class extending `HttpServlet`.
3. **Compile the servlet:** we need `servlet-api.jar` (it is in the Tomcat lib folder). Set the class path or use `javac -cp servlet-api.jar MyServlet.java`; then copy the `.class` file to `WEB-INF/classes`.
4. **Create the deployment descriptor (`web.xml`):** Deployment Descriptor (DD) is an XML document used by the web container to run servlets and JSP pages; purposes: mapping URL to servlet class, initializing parameters, defining error page, security roles, declaring tag libraries. Kept under WEB-INF. (From Tomcat 7 / Servlet 3.0 the annotation `@WebServlet("/hello")` can replace web.xml.)
5. **Start the server and deploy:** run `startup.bat` in `Tomcat\bin` (first time: set `JAVA_HOME` environment variable to the JDK path).
6. **Run:** open the browser at `http://localhost:8080/First/hello` (8080 = Tomcat's default port).

```xml
<web-app>
  <servlet>
    <servlet-name>hello</servlet-name>
    <servlet-class>MyServlet</servlet-class>
  </servlet>
  <servlet-mapping>
    <servlet-name>hello</servlet-name>
    <url-pattern>/hello</url-pattern>
  </servlet-mapping>
</web-app>
```

<img src="images/oopj/web_xml.png" alt="web.xml and servlet mapping" width="380">

*Fig: web.xml and servlet mapping*

Note: Tomcat 10 and above use `jakarta.servlet` in place of `javax.servlet`.

| Tomcat folder | What it has |
|---|---|
| `bin` | startup and shutdown files |
| `conf` | settings, `server.xml` (port number) |
| `lib` | jar files, `servlet-api.jar` |
| `logs` | log files |
| `webapps` | our web applications |
| `work` | servlets made from JSP |

### A Simple Servlet

**Def:** A simple servlet is a class that extends `HttpServlet` and overrides `doGet()` to send an HTML response to the browser.

- There are **three ways** to create a servlet: implement the Servlet interface, extend GenericServlet, or extend HttpServlet (most common).
- HttpServlet already defines `service()`; our class should not override `service()`: it overrides only `doGet()` or `doPost()`. By default a request is a GET request.
- `response.setContentType("text/html")` sets the **MIME type**; `response.getWriter()` returns a PrintWriter to write HTML to the client.
- Imports: `javax.servlet.*`, `javax.servlet.http.*`, `java.io.*`.

**Program: HelloServlet**

```java
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class HelloServlet extends HttpServlet {
    public void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("text/html");        // MIME type of the response
        PrintWriter out = response.getWriter();      // stream to the browser
        out.println("<html><body>");
        out.println("<h1>Hello Readers</h1>");
        out.println("<p>Time: " + new java.util.Date() + "</p>");
        out.println("</body></html>");
        out.close();
    }
}
```

**Output** (`http://localhost:8080/First/hello`): browser shows Hello Readers and the current date/time.

Note: `doGet()` must throw IOException also, because `getWriter()` throws it.

**Three ways to create a servlet**

| Way | Method to write |
|---|---|
| implement Servlet interface | all 5 methods |
| extend GenericServlet | `service()` |
| extend HttpServlet (best) | `doGet()` or `doPost()` |

### The Servlet API and the javax.servlet Package

<img src="images/oopj/u5_servlet_api.png" alt="Servlet API hierarchy" width="380">

*Fig: Servlet API hierarchy*

**Def:** The Servlet API consists of two packages that contain the classes and interfaces required to build servlets: `javax.servlet` (protocol-independent) and `javax.servlet.http` (HTTP-specific).

- **`Servlet`** interface, declares life-cycle methods `init()`, `service()`, `destroy()`, plus `getServletConfig()`, `getServletInfo()`. All servlets implement it (directly or indirectly).
- **`ServletConfig`:** lets the servlet read its initialisation parameters (`getInitParameter()`) and get the ServletContext.
- **`ServletContext`:** information about the whole web application/environment, shared by all servlets; created by the container (`getServletContext()`); `getRequestDispatcher(url)` gives a RequestDispatcher whose `forward(req, res)` passes the request to another servlet.
- **`ServletRequest`:** reads data from the client: `getParameter()`, `getParameterNames()`, `getParameterValues()`, `getRemoteAddr()`.
- **`ServletResponse`:** writes data to the client: `getWriter()`, `getOutputStream()`, `setContentType()`.
- **`GenericServlet`** (abstract class): implements Servlet and ServletConfig; we only override `service()`.
- Other classes: `ServletInputStream`, `ServletOutputStream`, `ServletRequestWrapper`, `ServletResponseWrapper`, `ServletException`, `UnavailableException`; events/listeners: `ServletContextListener`, `ServletContextEvent`, `ServletRequestEvent`.

| javax.servlet interfaces | javax.servlet classes |
|---|---|
| Servlet | GenericServlet |
| ServletConfig | ServletInputStream |
| ServletContext | ServletOutputStream |
| ServletRequest | ServletRequestWrapper |
| ServletResponse | ServletResponseWrapper |
| ServletContextListener | ServletException |
| RequestDispatcher | ServletContextEvent, ServletRequestEvent |

| GenericServlet | HttpServlet |
|---|---|
| `javax.servlet` | `javax.servlet.http` |
| Any protocol | Only HTTP |
| `service()` is abstract | `service()` is already written |
| No cookies and sessions | Supports cookies and sessions |

| ServletConfig | ServletContext |
|---|---|
| One for each servlet | One for the whole application |
| `<init-param>` in web.xml | `<context-param>` in web.xml |
| `getServletConfig()` | `getServletContext()` |
| Data of one servlet only | Data shared by all servlets |

**Ex:** reading an init parameter

```java
// fragment
// web.xml:  <init-param>
//              <param-name>college</param-name>
//              <param-value>NGIT</param-value>
//           </init-param>
String c = getServletConfig().getInitParameter("college");   // NGIT
```

### Reading Servlet Parameters

**Def:** Servlet parameters are the name-value pairs sent by the client (from an HTML form or the URL query string). The servlet reads them with `request.getParameter("name")`.

- The `name` attribute of each HTML input (`<input name="uname">`) becomes the **parameter name**.
- **`String getParameter(String name)`:** value of one parameter (null if absent).
- **`Enumeration<String> getParameterNames()`:** names of all parameters.
- **`String[] getParameterValues(String name)`:** all values of a parameter (check boxes, multi-select).
- For GET the parameters travel in the **URL** (`?uname=ravi&pass=java123`); for POST they travel in the request body.
- The form's `action` attribute gives the servlet's URL pattern; `method` = GET or POST.

```html
<html><body>
  <form action="login" method="post">
    Name: <input type="text" name="uname">
    Password: <input type="password" name="pass">
    <input type="submit" value="Login">
  </form>
</body></html>
```

**Program: LoginServlet reading parameters**

```java
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class LoginServlet extends HttpServlet {
    public void doPost(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        String uname = req.getParameter("uname");      // read form fields by name
        String pass  = req.getParameter("pass");
        res.setContentType("text/html");
        PrintWriter pw = res.getWriter();
        if (pass != null && pass.equals("java123"))
            pw.println("<h2>Welcome " + uname + "</h2>");
        else
            pw.println("<h2>Invalid password, " + uname + "</h2>");
        pw.close();
    }

    public void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        doPost(req, res);                               // same logic for GET
    }
}
```

**Output:** submitting `Ravi` / `java123` shows Welcome Ravi; a wrong password shows Invalid password, Ravi. (Map `/login` to LoginServlet in web.xml.)

### The javax.servlet.http Package

**Def:** `javax.servlet.http` contains the interfaces and classes used to build HTTP servlets, servlets that handle HTTP requests and responses, cookies and sessions.

- **`HttpServlet`** (abstract class): extends GenericServlet; its `service()` dispatches to `doGet()`, `doPost()`, `doPut()`, `doDelete()`, `doHead()`, `doOptions()`, `doTrace()`.
- **`HttpServletRequest`** (interface): extends ServletRequest; adds `getCookies()`, `getSession()`, `getHeader()`, `getMethod()`, `getQueryString()`, `getRequestURI()`.
- **`HttpServletResponse`** (interface): extends ServletResponse; adds `addCookie()`, `sendRedirect()`, `setHeader()`, `sendError()`, status codes (`SC_OK` = 200, `SC_NOT_FOUND` = 404).
- **`HttpSession`** (interface): stores per-user data on the server across requests.
- **`Cookie`** (class): small piece of information stored on the client.
- Other members: `HttpSessionListener`, `HttpSessionBindingListener`, `HttpSessionEvent`, `HttpSessionBindingEvent`.

| javax.servlet.http interfaces | javax.servlet.http classes |
|---|---|
| HttpServletRequest | HttpServlet |
| HttpServletResponse | Cookie |
| HttpSession | HttpSessionEvent |
| HttpSessionListener | HttpSessionBindingEvent |
| HttpSessionBindingListener | HttpServletRequestWrapper / ResponseWrapper |

| HttpServletRequest | HttpServletResponse |
|---|---|
| Data from client to server | Data from server to client |
| `getParameter()` | `getWriter()` |
| `getCookies()` | `addCookie()` |
| `getSession()` | `sendRedirect()` |

### Handling HTTP Requests and Responses - doGet() and doPost()

<img src="images/oopj/u5_get_post.png" alt="GET and POST" width="380">

*Fig: GET and POST*

**Def:** An HTTP servlet handles client requests by overriding `doGet()` (for GET requests) and/or `doPost()` (for POST requests); the container's `service()` method calls the right one based on the request method.

- Signature: `protected void doGet(HttpServletRequest req, HttpServletResponse res) throws ServletException, IOException` (same for doPost).
- **GET:** default method (links, typed URLs, forms without method); data is appended to the URL.
- **POST:** form with `method="post"`; data sent in the request body, not seen in the URL.
- **Response handling:** set content type → get PrintWriter → write HTML → close. Other response features: `sendRedirect(url)`, headers, status codes.
- A servlet can support both by calling one method from the other.

| GET | POST |
|---|---|
| Data appended to URL (query string) | Data sent in request body |
| Visible in address bar, less secure | Not visible, more secure |
| Limited data length (URL limit) | No practical size limit |
| Can be bookmarked / cached | Not bookmarked / cached |
| Used to fetch data | Used to submit/update data |
| Handled by `doGet()` (default) | Handled by `doPost()` |

| HTTP method | Use |
|---|---|
| GET | get data from server |
| POST | send form data |
| PUT | upload or replace data |
| DELETE | delete data |
| HEAD | get only headers |
| OPTIONS | which methods are allowed |
| TRACE | returns the request back, for testing |

**Status codes:** 200 OK, 302 redirect, 400 bad request, 403 forbidden, 404 not found, 405 method not allowed, 500 server error.

| forward() | sendRedirect() |
|---|---|
| In RequestDispatcher | In HttpServletResponse |
| Happens inside the server | Browser sends a new request |
| URL does not change | URL changes |
| Same request, data is kept | New request, data is lost |
| Same application only | Can go to any website |
| Faster | Slower |

### Session Tracking with Cookies

**Def:** Cookies are text files stored on the client computer and kept for various information-tracking purposes. Java servlets transparently support HTTP cookies through the `javax.servlet.http.Cookie` class.

- **Why session tracking:** HTTP is **stateless**: each request is independent, so the server needs cookies/sessions to recognise a returning user.
- **Three steps to identify returning users:** (1) server script sends a set of cookies to the browser (name, age, id ...); (2) **browser stores** them on the local machine; (3) next time the browser sends the cookies back with each request and the server uses them to identify the user.
- Cookies are set in the **HTTP header**: `Set-Cookie: name=xyz; expires=...; path=/; domain=...`: the Set-Cookie header contains a name-value pair, a GMT date, a path and a domain; name and value are URL encoded; expires tells the browser to "forget" the cookie after that date. If the browser stores cookies, it resends the cookie (in the `Cookie:` header) to any page matching the cookie's path and domain.
- **Creating & sending:** `Cookie c = new Cookie("name", value); c.setMaxAge(60*60*24); response.addCookie(c);`
- **Reading:** `Cookie[] cookies = request.getCookies();` then loop with `getName()` and `getValue()`.
- **Methods:** `setDomain()/getDomain()`, `setMaxAge(int seconds)`/`getMaxAge()` (seconds before the cookie expires; if not set, the cookie lasts only for the current session; `getMaxAge()` default **−1** → persists until browser shutdown; 0 deletes it), `getName()` (cannot change after creation), `setValue()/getValue()`, `setPath()/getPath()`.

**Program: set and read a cookie**

```java
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class CookieServlet extends HttpServlet {
    public void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        res.setContentType("text/html");
        PrintWriter out = res.getWriter();

        Cookie c = new Cookie("user", req.getParameter("user"));  // create cookie
        c.setMaxAge(60 * 60 * 24);                                // valid for 24 hours
        res.addCookie(c);                                         // send to browser

        Cookie[] cookies = req.getCookies();                      // cookies sent back by browser
        if (cookies != null)
            for (Cookie ck : cookies)
                out.println("Name: " + ck.getName() + ", Value: " + ck.getValue() + "<br>");
        else
            out.println("No cookies found (first visit)");
        out.close();
    }
}
```

**Output:** first request `.../cookie?user=Ravi` → `No cookies found (first visit)`; next request → `Name: user, Value: Ravi`.

### Session Tracking with HttpSession

**Def:** The HttpSession interface provides a way to identify a user across more than one page request or visit to a website and to store information about that user on the server.

- Obtained with `HttpSession session = request.getSession();` (associates a **new session** with the request if one does not already exist; same as `getSession(true)`). The container identifies the session by a session ID (usually sent in the `JSESSIONID` cookie or by URL rewriting).
- **`setAttribute(name, value)` / `getAttribute(name)`:** store and read objects bound to the session; `removeAttribute()`.
- `getAttributeNames()`: Enumeration of all attribute names.
- `getCreationTime()` / `getLastAccessedTime()`: time in milliseconds since 1 Jan 1970 GMT.
- `getId()`: unique session identifier; `isNew()`: true if the client has not yet joined the session.
- `getMaxInactiveInterval()`: maximum time interval, in seconds, that the servlet container keeps the session open **between client accesses**; `setMaxInactiveInterval(int sec)` sets it; `invalidate()`: ends the session (logout).
- In JSP the `session` object is available automatically.

| Cookies | HttpSession |
|---|---|
| Data stored on client (browser) | Data stored on server |
| Stores only String values | Stores any Object |
| Less secure (user can view/delete) | More secure |
| Size limit (~4 KB per cookie) | No fixed limit (server memory) |
| Works even after browser restart (with `setMaxAge`) | Ends on timeout / `invalidate()` |
| `Cookie` class, `addCookie()`, `getCookies()` | `getSession()`, `setAttribute()`, `getAttribute()` |

**Program: visit counter using HttpSession**

```java
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class SessionServlet extends HttpServlet {
    public void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        HttpSession session = req.getSession(true);    // create if not present
        Integer count = (Integer) session.getAttribute("visits");
        if (count == null) count = 0;                   // first visit
        count = count + 1;
        session.setAttribute("visits", count);          // stored on the server

        res.setContentType("text/html");
        PrintWriter out = res.getWriter();
        out.println("<h2>" + (session.isNew() ? "Welcome" : "Welcome back") + "</h2>");
        out.println("Session ID: " + session.getId() + "<br>");
        out.println("Number of visits: " + count);
        out.close();
    }
}
```

**Output:** first request → `Welcome ... Number of visits: 1`; refreshing → `Welcome back ... Number of visits: 2`.

**Four ways of session tracking:** cookies, HttpSession, URL rewriting, hidden form fields.

- **URL rewriting:** add the data to the URL, Ex: `home?sid=101`. Works even if cookies are off.
- **Hidden field:** `<input type="hidden" name="sid" value="101">`, sent with the form but not shown to the user.

### 2 mark questions
- **Q. JFC?** Java Foundation Classes, pure-Java extension of AWT; Swing is one package of JFC.
- **Q. Lightweight component?** Drawn in pure Java without an OS peer (all JComponents).
- **Q. Top-level containers?** JFrame, JApplet, JWindow, JDialog.
- **Q. ImageIcon?** Class implementing the Icon interface; paints an image used by JLabel/JButton.
- **Q. ButtonGroup?** Groups JRadioButtons so only one is selected.
- **Q. JToggleButton?** Two-state button that stays pressed; super class of JCheckBox and JRadioButton.
- **Q. JScrollPane?** Container giving a scrollable view of a component.
- **Q. JList event?** ListSelectionEvent → ListSelectionListener.valueChanged().
- **Q. Servlet?** Java program running in a web container that generates dynamic web content.
- **Q. Servlet life-cycle methods?** init(), service(), destroy().
- **Q. web.xml?** Deployment descriptor mapping URL patterns to servlet classes.
- **Q. getParameter()?** Returns the value of a request parameter by name.
- **Q. Cookie?** Small text data stored on the client to identify returning users.
- **Q. HttpSession?** Server-side object that tracks one user across many requests.
- **Q. AWT vs Swing?** AWT is heavyweight and depends on the OS; Swing is lightweight and pure Java.
- **Q. What is pluggable look and feel?** The look of Swing GUI can be changed without changing the program.
- **Q. JList vs JComboBox?** JList shows many items and allows many selections; JComboBox shows one and allows one.
- **Q. Servlet vs CGI?** Servlet makes a new thread for a request; CGI makes a new process, so it is slow.
- **Q. GET vs POST?** GET puts data in the URL; POST puts data in the request body.
- **Q. What is a web container?** Part of the server (Ex: Tomcat) that loads and runs servlets.
- **Q. ServletConfig vs ServletContext?** Config is for one servlet; Context is for the whole application.
- **Q. Why is HTTP called stateless?** Server does not remember the earlier requests of a client.
- **Q. forward() vs sendRedirect()?** forward works inside the server with same request; sendRedirect makes the browser send a new request.
- **Q. Default port of Tomcat?** 8080.

### Extra points
- **SQL / MySQL basics**: `CREATE DATABASE`, `DROP DATABASE`, `CREATE TABLE ... PRIMARY KEY`, `DROP TABLE`, `INSERT INTO ... VALUES`, `SELECT ... FROM ... WHERE` (`=`, `!=`, `<`, `>`, `BETWEEN`, `LIKE '%Zara%'`), `UPDATE ... SET ... WHERE`, `DELETE FROM ... WHERE`.
- **JDBC transaction management**: a transaction is a single unit of work with ACID properties (Atomicity, Consistency, Isolation, Durability). `Connection` methods: `setAutoCommit(false)` (default true), `commit()`, `rollback()`; faster because the database is hit only at commit.
- **Extra Swing controls**: JTextArea, JPanel, JPasswordField, JProgressBar, JSlider/JSpinner (ChangeListener), JTable (rows/columns, ListSelectionListener), JTree (TreeSelectionListener), JMenuBar/JMenu/JMenuItem, JOptionPane (`showMessageDialog()`), JSplitPane, JToolBar.
- **JSP session directive**: JSP has session tracking enabled by default; disable with `<%@ page session="false" %>`; the implicit `session` object needs no `getSession()`.
- **Servlet-servlet communication & annotations**: `getServletContext().getRequestDispatcher("/we").forward(req, res)`; `@WebServlet(urlPatterns={"/hello","/welcome"})` replaces web.xml mapping (Tomcat 7+).

## Important questions

### Unit 3

**Q. Explain the Collections Framework hierarchy; compare ArrayList and LinkedList.**

<img src="images/oopj/u3_collection_hierarchy.png" alt="Collection framework hierarchy" width="380">

*Fig: Collection framework hierarchy*

1. **Collections Framework** (`java.util`): unified set of interfaces, implementation classes and algorithms to store and manipulate groups of objects.
2. **Hierarchy**: `Iterable` → `Collection` → `List`, `Set`, `Queue`; `Map` is separate.
3. **Implementations**: List (ordered, duplicates) → ArrayList, LinkedList, Vector; Set (no duplicates) → HashSet, TreeSet; Map → HashMap, TreeMap.
4. **ArrayList vs LinkedList**: ArrayList = dynamic array, fast random access O(1), slow insert/delete; LinkedList = doubly linked list, fast insert/delete, slow `get(i)` O(n).
5. **Traversal & benefits**: Iterator (`hasNext()`, `next()`), generics for type safety, `Collections` algorithms (`sort`, `reverse`) → less code, reusability.

**Long answer questions**

1. Explain the Collections Framework with its hierarchy diagram.
2. Explain the Collection, List and Set interfaces with their methods; differentiate List and Set.
3. Compare ArrayList and LinkedList; write a program using both.
4. Differentiate HashSet, LinkedHashSet and TreeSet with a program.
5. How do you access a collection using Iterator and ListIterator? Compare Iterator, ListIterator and Enumeration.
6. Explain the Map interface, HashMap, LinkedHashMap, TreeMap and Map.Entry, with a program.
7. What are legacy classes? Explain Vector and Stack with a program; compare ArrayList and Vector.
8. Explain Dictionary, Hashtable and the Enumeration interface; compare HashMap and Hashtable.
9. Write a program to read a line of integers and print each integer and their sum using StringTokenizer.
10. Explain Date, Calendar and GregorianCalendar classes with an example.
11. What is a stream? Explain the java.io stream class hierarchy.
12. Explain the File class; write a program to display file information.
13. Explain byte streams and character streams with programs; differentiate them.
14. What is serialization? Explain with a program; what is the role of `transient`?

**Short answer questions**

1. Define the Collections Framework.
2. List vs Set.
3. Why does `Set.add()` return false?
4. What is a TreeSet?
5. Write the methods of Iterator and ListIterator.
6. What is Map.Entry?
7. Which Map keeps insertion order / sorted order?
8. What are legacy classes? Name them.
9. Write any four methods of Stack.
10. HashMap vs Hashtable.
11. Methods of Enumeration.
12. Methods of StringTokenizer.
13. Why is Calendar created with `getInstance()`?
14. Define a stream; name the standard streams.
15. mkdir() vs mkdirs().
16. Byte stream vs character stream.
17. What is a marker interface?
18. What is a transient variable?

### Unit 4

**Long answer questions**

1. Explain the AWT class hierarchy with a neat diagram. Describe Component, Container, Window, Panel and Frame.
2. Explain MVC architecture. How does Swing modify MVC (model-delegate)?
3. What is an applet? Explain the applet life cycle / skeleton with a simple applet program.
4. Differentiate between an applet and an application.
5. Explain the delegation event model. Write a program to handle a button click using ActionListener.
6. Explain event classes and the corresponding listener interfaces with their methods.
7. What are event sources? List AWT components with the events they generate and their listeners.
8. Write a program to handle mouse events using MouseListener and MouseMotionListener.
9. Write a program to handle keyboard events.
10. What are adapter classes? Explain with an example; how do you close an AWT window?
11. Explain JDBC architecture with a diagram and its main components.
12. Explain the four types of JDBC drivers with diagrams, advantages and disadvantages.
13. Explain the steps to connect to a database using JDBC and write a program to perform CRUD operations.
14. How can Java connect to non-conventional databases such as MS-Access, Excel or SQLite?

**Short answer questions**

1. Define AWT. Why are AWT components called heavyweight?
2. Differentiate Frame and Panel.
3. List the AWT layout managers.
4. What is the role of the controller in MVC?
5. List the applet life-cycle methods in order.
6. What is an event? Differentiate foreground and background events.
7. What is an event listener? How is it registered?
8. What is the root class of all events? Name its methods.
9. List the methods of MouseListener / MouseMotionListener.
10. List the methods of KeyListener and their calling order.
11. What is the advantage of an adapter class over a listener interface?
12. Define JDBC. Why was JDBC introduced instead of ODBC?
13. What is DriverManager?
14. Which JDBC driver is called the thin driver and why?
15. Differentiate executeQuery() and executeUpdate().
16. Differentiate Statement and PreparedStatement.

### Unit 5

**Long answer questions**

1. Compare AWT and Swing. Explain the Swing class hierarchy and the types of Swing containers.
2. Explain JLabel, ImageIcon and JTextField with their constructors and an example.
3. Explain the Swing buttons (JButton, JToggleButton, JCheckBox, JRadioButton). Write a Swing form program.
4. Explain JTabbedPane, JScrollPane, JList and JComboBox with a program.
5. What is a servlet? Compare servlets with CGI and explain how a servlet handles a request.
6. Explain the servlet life cycle with a neat diagram.
7. Explain the steps to create and deploy a servlet using Tomcat; explain web.xml.
8. Write a simple servlet program and explain each statement.
9. Explain the Servlet API: the javax.servlet and javax.servlet.http packages.
10. How does a servlet read parameters from an HTML form? Write a program.
11. Explain handling of HTTP GET and POST requests; differentiate GET and POST.
12. What is session tracking? Explain cookies with a servlet program.
13. Explain HttpSession with a program; compare cookies and HttpSession.

**Short answer questions**

1. What is JFC? List its features.
2. What is pluggable look and feel?
3. Name the top-level containers in Swing.
4. What is the content pane?
5. What is the relation between Icon and ImageIcon?
6. Why is a ButtonGroup needed?
7. What is JToggleButton?
8. Which listener handles JList events?
9. Differentiate JList and JComboBox.
10. List the servlet life-cycle methods.
11. What is a web container?
12. What is a deployment descriptor?
13. Differentiate GenericServlet and HttpServlet.
14. What is the use of getParameter()?
15. Differentiate GET and POST.
16. What is a cookie? How is it created and read?
17. List any four methods of HttpSession.

### Unit 1
**Short questions (imp):** OOP principles/advantages, bytecode & platform independence, why `main` static, precedence, explicit casting, use of static, `this`/`super`/`final`, `this()` vs `super()`, constructor properties, initializer block, access modifiers, overloading conditions, overriding, dynamic binding, abstraction mechanisms.

**Q. Explain the fundamental principles of OOP with examples. (imp)**

<img src="images/oopj/u1_oop_pillars.png" alt="Four principles of OOP" width="380">

*Fig: Four principles of OOP*

1. **OOP**: programming paradigm in which every program follows the concept of object (a way of writing programs based on the object concept); core concepts Encapsulation, Inheritance, Polymorphism, Abstraction.
2. **Encapsulation**: combining data and code into a single unit (object/class); data = variables, code = methods; implemented with the class concept (private fields + public methods give data hiding).
3. **Inheritance**: acquiring properties and behaviours from one object to another object or one class to another class using `extends` (`class Car extends Vehicle`); parent/base/super → child/derived/sub class → code re-usability.
4. **Polymorphism**: defining the same method with different implementation, method overloading (same name, different parameters) and method overriding (same name, same parameters).
5. **Abstraction**: hiding internal details and showing only essential functionality (driving a car without knowing the brake system); benefits: modular, secure (data hiding), less redundant code, easily upgraded, less maintenance cost.

**Q. Explain compilation and execution of a Java program; roles of JVM, JRE, JDK; platform independence. (imp)**

<img src="images/oopj/u1_execution.png" alt="Compilation and execution of a Java program" width="380">

*Fig: Compilation and execution of a Java program*

1. **Create source code**: write `class Simple { public static void main(String args[]) { System.out.println("Hello Java"); } }` and save as `Simple.java`.
2. **Compile**: `javac Simple.java`: the Java compiler converts source code into bytecode (`Simple.class`).
3. **Execute**: `java Simple`: the JVM loads the class, verifies the bytecode and interprets it into native machine code (JIT for speed); output `Hello Java`.
4. **JDK ⊃ JRE ⊃ JVM**: JDK = JRE + development tools (`javac`, `java`, `appletviewer`); JRE = JVM + library classes; JVM executes bytecode.
5. **Platform independence**: bytecode is not tied to any OS; a JVM exists for every OS, so the same `.class` runs anywhere, "write once, run anywhere" (Architecture-neutral buzzword).

**Q. Explain type conversion, type casting and operator precedence with examples. (imp)**

<img src="images/oopj/u1_widening.png" alt="Widening and narrowing" width="380">

*Fig: Widening and narrowing*

1. **Type casting**: the programmer converts one data type into another using the casting operator during program design; destination may be smaller → narrowing conversion.
2. **Casting example**: `destination_datatype = (target_datatype) variable;` → `double d = 9.7; int i = (int) d; // 9` (fraction lost).
3. **Type conversion**: the compiler converts automatically at compile time; destination cannot be smaller → widening conversion; only for compatible types: `int x = 30; float y = x;`
4. **Comparison**: casting: programmer, cast operator, narrowing, more efficient and reliable; conversion: compiler, automatic, widening (`byte→short→int→long→float→double`).
5. **Precedence & associativity**: precedence decides which operator is evaluated first (`10 + 4 * 2 = 18`); associativity decides order for equal precedence (L→R, assignment R→L: `a = b = 5`).

**Q. Explain static variables and static methods with a program. (imp)**

<img src="images/oopj/u1_static.png" alt="Static variable shared by all objects" width="380">

*Fig: Static variable shared by all objects*

1. **`static`**: used mainly for memory management; belongs to the class rather than objects; can be used with variable, method, block, nested class.
2. **Static variable** (class variable): refers to the common property of all objects; gets memory only once in the class area at class loading and is shared by all objects (e.g. `static String college = "ITS";`) → memory efficient.
3. **Counter program**: `static int count = 0;` and `count++` in the constructor → after 3 objects `count` is 3 (without static, each object prints 1).
4. **Static method**: belongs to class, called without an object (`Student.change()`), can change static data; restrictions: cannot use non-static members directly; `this` and `super` cannot be used.
5. **Static block**: `static { }` executes once when the class is loaded, before `main()`; `main()` is static so the JVM need not create an object.

**Q. Explain `this`, `super` and `final` keywords; differentiate `this` and `super`. (imp)**

<img src="images/oopj/u1_super.png" alt="this and super" width="380">

*Fig: this and super*

1. **`this`** is a reference variable that refers to the current object, 6 uses: current instance variable (`this.id = id;`), current method, `this()` current constructor, pass as argument to method / constructor, return current instance.
2. **Rule**: call to `this()` must be the first statement in a constructor (else compile-time error).
3. **`super`**: refers to parent class, parent data member (same name), parent method, parent constructor; parent default constructor runs automatically, a parameterized one needs `super(...)` as the first statement.
4. **`final`**: with variable → constant; with method → cannot be overridden; with class → cannot be extended.
5. **this vs super**: `this` → current class members/constructor; `super` → parent class members/constructor; neither can be used in a static context.

**Q. Explain constructors, constructor overloading, instance initializer blocks and constructor chaining. (imp)**

<img src="images/oopj/u1_constructor_chain.png" alt="Constructor chaining with this( )" width="380">

*Fig: Constructor chaining with this( )*

1. **Constructor**: initializes an object when it is created; same name as the class, no explicit return type, called automatically (initialization step after `new`).
2. **Types**: no-argument constructor (e.g. sets `num = 100`) and parameterized constructor (e.g. `MyClass(int i)`); compiler supplies a default constructor if none is written.
3. **Constructor overloading**: constructors with different parameter lists, `Student5(int i, String n)` and `Student5(int i, String n, int a)` → output `111 Karan 0`, `222 Aryan 25`.
4. **Instance initializer block**: `{ ... }` inside the class; runs every time an object is created, before the constructor body.
5. **Chaining & order**: `this()` calls another constructor of the same class, `super()` the parent's; both first statement; order = static block → instance block → constructor.

**Q. Explain access modifiers and their accessibility within and across packages. (imp)**

<img src="images/oopj/u1_access.png" alt="Access modifiers" width="380">

*Fig: Access modifiers*

1. **Access specifiers (access modifiers)** restrict the scope or accessibility of a class, constructor, variable, method or data member; Java has four: default (no modifier), public, protected, private.
2. **private**: accessed only inside the same class; default: accessed only within the same package.
3. **protected**: accessible to every child class (same package or other packages); public: accessed everywhere.
4. **Accessibility**: private < default < protected < public; from another package only public members (and protected via inheritance) are visible; package members must be declared public to be used outside.
5. **Encapsulation**: keep data private and expose public methods → data protection; demo: two packages where accessing a private/default member gives a compile error.

**Q. Explain polymorphism; compare method overloading and overriding with dynamic binding. (imp)**

<img src="images/oopj/u1_dynamic_dispatch.png" alt="Dynamic method dispatch" width="380">

*Fig: Dynamic method dispatch*

1. **Polymorphism**: defining the same method with different implementations; implemented by method overloading and method overriding.
2. **Ad hoc polymorphism (overloading)**: same name, different arguments, within one class; binding at compile time → compile-time polymorphism.
3. **Pure polymorphism (overriding)**: child re-defines a parent method with same name and arguments; binding at run time (late binding) → run-time polymorphism / dynamic method dispatch.
4. **Dynamic binding**: `Shape obj = new Rectangle(); obj.printArea(); obj = new Triangle(); obj.printArea();`: the method called depends on the object, decided at run time.
5. **Overriding rules**: static/final/private methods and constructors can't be overridden; return type same; visibility can increase, not decrease; use `super` to call the parent version.

**Q. Explain abstraction using abstract classes and interfaces with a real-world example. (imp)**

<img src="images/oopj/u1_abstract.png" alt="Abstract class and its subclasses" width="380">

*Fig: Abstract class and its subclasses*

1. **Abstraction**: hiding internal details and showing only essential functionality (car driver uses steering/brake without knowing the internals).
2. **Abstract class**: class created using the `abstract` keyword; may contain abstract (no body) and non-abstract methods; cannot be instantiated but can be referenced; e.g. `abstract class Shape { abstract void printArea(); }`.
3. **Child classes**: `Rectangle`, `Triangle`, `Circle` must override `printArea()`, otherwise they must be abstract; abstract class may have constructors, final and static methods.
4. **Interface**: specification of method prototypes, all methods abstract, variables `public static final`; implemented by classes (e.g. `interface Payment { void pay(double amt); }` → `UPI`, `Card`); supports multiple inheritance.
5. **With polymorphism**: `Shape obj = new Rectangle(); obj.printArea();`: base reference, child object decides behaviour; use abstract class for common features, interface when every implementation differs.

### Unit 2
**Short questions (imp):** package & advantages, import, user-defined, fully qualified name, interface vs class, interface inheritance, multiple inheritance.

**Q. Explain packages, need, types, creation, compilation, import and fully qualified names. (imp)**

<img src="images/oopj/u2_package_tree.png" alt="Package folder structure" width="380">

*Fig: Package folder structure*

1. **Package**: packages are containers for classes used to keep the class name space compartmentalized; a package is a container of classes and interfaces and represents a directory containing a related group of classes and interfaces (e.g. `java.io` holds I/O classes); use: re-usability.
2. **Advantages**: arranges related classes and interfaces into a group; hides classes in a separate sub directory (no accidental deletion); classes of one package are isolated from another (`java.util.Date` vs `java.sql.Date`); a group of packages = library → reusability.
3. **Types**: Built-in (`java.lang`, `java.util`, `java.io`, `java.awt`, `javax.swing`, `java.net`, `java.applet`, `java.text`, `java.sql`) and User-defined.
4. **Create & compile**: first statement `package pack;` (sub-package `package pack1.pack2;`); declare class and members public; compile `javac -d . Addition.java` (`-d` creates the package directory, `.` = current directory); set CLASSPATH (environment variable telling the compiler where to look for class files) if the package is in another directory.
5. **Access** (3 ways): import a single class `import pack.Addition;`, import the entire package `import pack.*;`, or the fully qualified name `pack.Addition obj = new pack.Addition(10, 20);`.
6. **Access protection**: private = CLASS SCOPE, default = PACKAGE SCOPE, protected = package + subclasses in other packages, public = GLOBAL SCOPE, only public members are available outside the package.

**Q. Explain interfaces; implement two interfaces for multiple inheritance; extend an interface. (imp)**

<img src="images/oopj/u2_interface_multiple.png" alt="Multiple inheritance using interfaces" width="380">

*Fig: Multiple inheritance using interfaces*

1. **Interface**: specification of method prototypes with zero or more abstract methods; methods are public, abstract by default, variables public static final; defined much like a class with keyword `interface`; written when all features have different implementations (left to third party vendors).
2. **Implementing**: a class uses `implements` and must implement all methods in its implementation class (else declare it abstract, partial implementation); we cannot create an object to an interface but can create a reference variable.
3. **Multiple inheritance**: `class Doc implements Printable, Showable { ... }`: a class can implement many interfaces (classes can't extend many).
4. **Extending**: one interface inherits another with `extends` (`interface B extends A`, or many); the implementing class must define all methods in the chain; an interface cannot implement another interface.
5. **Class vs interface**: classes have instance variables and methods with body, `extends`, any access specifier, no multiple inheritance; interfaces have abstract methods and final constant variables, `implements`, public static final variables, multiple inheritance possible.
6. **Nested interface & variables**: an interface declared as a member of a class/interface (used via fully qualified name); interface variables give shared constants to all implementing classes.

### Also practise
1. Exception keywords program (try, catch, throw, throws, finally).
2. Checked vs unchecked exceptions and a custom exception.
3. Thread creation (two ways) and thread life cycle.
4. Synchronization and producer-consumer with wait() / notifyAll().
5. Deadlock.
6. Legacy classes, utility classes, streams, File and serialization (Unit 3).
