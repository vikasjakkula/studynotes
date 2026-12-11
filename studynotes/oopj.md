# OOP using JAVA (PC303CS) — Exam-Ready Short Notes

> **Legend:** **bold** = must-write keywords · 🔍 = google it for diagram · ★ = topic asked more than once in the 2026 class question bank · *(Suppl.)* = standard textbook (Schildt) point, not in the teacher's notes

---

## Unit 3 — Collections, Legacy Classes, Utility Classes, Java I/O

> **Syllabus:** Collections overview · Collection interfaces (Collection, List, Set) · ArrayList, LinkedList, HashSet, TreeSet · accessing a collection via Iterator · working with Maps · legacy classes & interfaces (Vector, Hashtable, Stack, Dictionary, Enumeration) · utility classes (StringTokenizer, Date, Calendar, GregorianCalendar, Scanner) · Java I/O — java.io, I/O classes & interfaces, File, stream classes, byte streams, character streams, serialization.
> **Sources:** teacher's `Unit-3.pdf` (K.J. Archana, NGIT), `UNIT-2_Java-notes.pdf` (stream I/O part), `Java_Map_Student_Handout.pdf`, `Java_Set_Student_Handout.pdf`, `Java_File_Streams_Readers_Writers_Tutorial.pdf`, OOPJ Lab Manual (Exp. 2, 9–14). *(Suppl.)* = Herbert Schildt textbook content. All programs below were compile-checked with `javac`.

### 3.1 Overview of the Java Collections Framework

<img src="images/oopj/u3_collection_hierarchy.png" alt="Collection framework hierarchy" width="380">

*Fig: Collection framework hierarchy*

**Definition:** A Java **collection framework** provides an **architecture to store and manipulate a group of objects** (package **`java.util`**). It includes **Interfaces, Classes and Algorithm**, and gives developers **prepackaged data structures as well as algorithms** to manipulate data.

**Explanation:**
- A **collection** is an object that **holds a group of objects** (elements); unlike arrays, collections are **dynamic** (grow/shrink automatically).
- **Interfaces** — **abstract data types**; they allow collections to be **manipulated independently from the details of their representation** and **form a hierarchy** (Collection, List, Set, Queue, Map).
- **Classes** — the **implementation of the collection interfaces**, i.e. **data structures that are used again and again** (ArrayList, LinkedList, HashSet, TreeSet, HashMap, TreeMap).
- **Algorithm** — **methods used to perform operations such as searching and sorting** on objects that implement collection interfaces — static methods of **`Collections`**: `sort()`, `binarySearch()`, `reverse()`, `max()`, `min()`.
- **Hierarchy:** **`Iterable` → `Collection` → `List` / `Set` / `Queue`**; `Set` → `SortedSet` → `TreeSet`. **`Map` is a separate hierarchy** (it does not extend Collection).
- **Generics** (`ArrayList<String>`) give **type safety** — wrong type is a compile-time error and no casting is needed.
- Collections store **objects only**; primitives are stored via **autoboxing** (`int` → `Integer`).
- **Benefits:** **less programming effort**, **high performance** (efficient data structures), **interoperability**, **reusability**.

(🔍 search: java collection framework hierarchy)

**Exam tips:** draw the hierarchy with Iterable at the top and Map separate; write "interfaces + classes + algorithms"; mention `java.util` and generics.

### 3.2 Collection Interfaces — Collection, List, Set

**Definition:** **Collection** is the **root interface** of the framework. A **List is an ordered Collection of elements which may contain duplicates**; it is an interface that **extends the Collection interface**. A **Set stores unique elements** and does not provide index-based operations.

**Explanation:**
- **Collection methods:** `add(obj)`, `addAll(c)`, `remove(obj)`, `removeAll(c)`, `size()`, `isEmpty()`, `contains(obj)`, `clear()`, `iterator()`, `toArray()`.
- **List** adds **index-based** methods: `get(i)`, `set(i, obj)`, `add(i, obj)`, `remove(int i)`, `indexOf(obj)`, `listIterator()`. Implemented by **ArrayList, LinkedList, Vector**.
- **Set** adds **no new methods** but **does not allow duplicates** — `add()` returns **`false`** if the element already exists. Implemented by **HashSet, LinkedHashSet, TreeSet**.
- A Set has **no `get(index)` / `set(index, value)`**; to "update" a value, **remove the old one and add the new one** (teacher's handout).
- **SortedSet** (TreeSet) keeps elements in **sorted order**: `first()`, `last()`, `headSet()`, `tailSet()`.

| Feature | List | Set |
|---|---|---|
| Duplicates | Allowed | Not allowed |
| Order | Insertion order kept | HashSet: none; TreeSet: sorted |
| Index access | Yes — `get(i)` | No |
| Classes | ArrayList, LinkedList, Vector | HashSet, LinkedHashSet, TreeSet |

**Exam tips:** list 5–6 Collection methods; state "Set.add() returns false for a duplicate"; give the List vs Set table.

### 3.3 ArrayList and LinkedList

<img src="images/oopj/u3_arraylist_linkedlist.png" alt="ArrayList and LinkedList" width="380">

*Fig: ArrayList and LinkedList*

**Definition:** **ArrayList** is the **implementation of List interface where the elements can be dynamically added or removed** from the list; the **size of the list is increased dynamically** if elements are added more than the initial size. **LinkedList** is a **sequence of links which contains items; each link contains a connection to another link** (Java uses a **doubly linked list**).

**Explanation:**
- **ArrayList** — default capacity 10, grows by about **50%** when full; **fast random access** `get(i)` in **O(1)**; insert/delete in the middle is **slow** (elements shift).
- **LinkedList** — each node stores **data + previous + next** references; **fast insert/delete** (only links change); `get(i)` is **slow O(n)** (must traverse).
- LinkedList extra methods: **`addFirst()`, `addLast()`, `getFirst()`, `getLast()`, `removeFirst()`, `removeLast()`** — so it can work as a **stack or queue**.
- Both **allow duplicates and null**, keep **insertion order**, and are **not synchronized**.

| Basis | ArrayList | LinkedList |
|---|---|---|
| Internal structure | Dynamic array | Doubly linked list |
| Access `get(i)` | Fast, O(1) | Slow, O(n) |
| Insert/delete in middle | Slow (shifting) | Fast (relinking) |
| Memory | Less (data only) | More (data + 2 links) |
| Best for | Frequent reading | Frequent add/remove |

**Program — ArrayList and LinkedList (Lab Exp. 9):**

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

**Exam tips:** always write the comparison table; mention "dynamic array" vs "doubly linked list"; show `add(index, obj)` and `addFirst()`.

### 3.4 HashSet, LinkedHashSet and TreeSet

<img src="images/oopj/u3_hashset_treeset.png" alt="HashSet, LinkedHashSet and TreeSet" width="380">

*Fig: HashSet, LinkedHashSet and TreeSet*

**Definition:** A **Set stores unique elements** and does not provide index-based operations. **HashSet** uses **hashing**, **LinkedHashSet** keeps **insertion order**, and **TreeSet** keeps elements in **sorted order**.

**Explanation:**
- **HashSet** — inherits **AbstractSet** and implements **Set**; implicitly uses a **hashtable** (an instance of **HashMap**) and **hashing** — converting the content into a unique value called the **hash code**, used for indexing. **Does not allow duplicate values**, **can contain null**, **doesn't follow insertion order**, **non-synchronized** (thread-unsafe), implements **Cloneable and Serializable**; O(1) add/remove/contains.
- HashSet constructors: `HashSet()`, `HashSet(int capacity)`, `HashSet(int capacity, float loadFactor)`, `HashSet(Collection c)`.
- **LinkedHashSet** — HashSet + linked list; **maintains insertion order** (predictable output).
- **TreeSet** — **similar to HashSet except that it sorts the elements in ascending order**; **not synchronized**; backed by a **Red-Black tree**, O(log n); sorted by natural ordering or a **Comparator**. Descending: `new TreeSet<>(Collections.reverseOrder())`.
- *⚠ Notes correction:* the notes' sentence "TreeSet allows null element but like HashSet it doesn't allow" is garbled — a **TreeSet does not allow null** (NullPointerException), whereas HashSet allows one null.
- Operations (handout): add — `add()`, `addAll()`; remove — `remove(value)`, `removeAll()`, `removeIf()`, `clear()`; iterate — enhanced for, `iterator()`, `forEach()`.
- **Common mistakes:** calling `get(index)` on a Set; expecting HashSet to be sorted; `Collections.sort(set)` (works only on **List**); removing from a Set inside an enhanced-for loop (use **`Iterator.remove()`**).

| Basis | HashSet | LinkedHashSet | TreeSet |
|---|---|---|---|
| Order | Not guaranteed | Insertion order | Sorted order |
| Data structure | Hash table | Hash table + linked list | Red-Black tree |
| null | One null allowed | One null allowed | Not allowed |
| Speed | O(1) – fastest | O(1) | O(log n) |

**Program — Set implementations:**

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

**Output:** `HashSet: [20, 40, 10, 30]` (any order) · `LinkedHashSet: [40, 10, 30, 20]` · `TreeSet: [10, 20, 30, 40]` · `add(10) again? false`

**Exam tips:** say "duplicate 10 is ignored, add() returns false"; draw the 3-column table; TreeSet = sorted + no null.

### 3.5 Accessing a Collection via Iterator (Iterator, ListIterator)

<img src="images/oopj/u3_iterator.png" alt="Iterator and ListIterator" width="380">

*Fig: Iterator and ListIterator*

**Definition:** **Iterator** is an **interface in java.util** — a **Java Cursor used to iterate a collection of objects**; it is used to **traverse a collection object's elements one by one** (obtained by `iterator()`). **ListIterator** is a sub-interface for Lists that traverses in **both directions**.

**Explanation:**
- Available **since Java 1.2**; applicable for **all Collection classes**, so it is known as the **Universal Java Cursor**; supports both **READ and REMOVE** operations; method names are **simpler than Enumeration's**.
- **Iterator methods:** **`boolean hasNext()`** — returns true if the iteration has more elements; **`E next()`** — returns the element and moves the cursor to the next element; **`void remove()`** — removes the last element returned by the iterator; **`forEachRemaining(action)`** (added in Java SE 8).
- **Steps:** (1) get iterator `Iterator<String> it = list.iterator();` (2) loop `while (it.hasNext())` (3) read `it.next()`.
- **ListIterator** (only for List, via `listIterator()`): `hasNext()`, `next()`, **`hasPrevious()`, `previous()`**, `nextIndex()`, `previousIndex()`, **`add()`, `set()`**, `remove()`.
- **For-each loop** also uses an Iterator internally, but cannot remove safely — removing from the collection inside it throws **ConcurrentModificationException**; use **`it.remove()`**.
- **Enumeration** is the **legacy** (Java 1.0) cursor: `hasMoreElements()`, `nextElement()` — read-only (see 3.8).

| Basis | Enumeration | Iterator | ListIterator |
|---|---|---|---|
| Introduced | JDK 1.0 (legacy) | JDK 1.2 | JDK 1.2 |
| Applies to | Vector, Hashtable | All collections | List only |
| Direction | Forward | Forward | Forward + backward |
| Remove | No | Yes | Yes (also add, set) |
| Methods | `hasMoreElements()`, `nextElement()` | `hasNext()`, `next()`, `remove()` | + `hasPrevious()`, `previous()` |

**Program — Iterator and ListIterator (Lab Exp. 11):**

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

**Exam tips:** write the 3 Iterator methods; ListIterator = bidirectional; draw the Iterator vs ListIterator vs Enumeration table.

### 3.6 Working with Maps — HashMap, LinkedHashMap, TreeMap, Map.Entry

<img src="images/oopj/u3_map_hierarchy.png" alt="Map hierarchy" width="380">

*Fig: Map hierarchy*

<img src="images/oopj/u3_hashmap.png" alt="Working of HashMap" width="380">

*Fig: Working of HashMap*

**Definition:** A **Map is an object that maps keys to values**, i.e. a collection of **attribute-value pairs**. A Map **cannot contain duplicate keys** and **each key can map to at most one value** (values may repeat); a new value for an existing key **replaces** its old value. A Map is **not a true collection** (does not extend Collection).

**Explanation:**
- **HashMap** — uses a **hash table**; allows **null values and one null key**; roughly equivalent to **Hashtable** but **not synchronized and permits nulls**; **does not guarantee order** — use when order does not matter.
- **LinkedHashMap** — uses a **hash table and a linked list**; order is **predictable, insertion order by default**; allows nulls.
- **TreeMap** — uses a **red-black tree**; **sorted according to the natural ordering of its keys**, or by a **Comparator** given at creation; **does not allow nulls** (null key); sorts by **keys, not values**.
- **Basic operations** (teacher's terms): **association** (`put`), **lookup** (`get`), **checking** (`containsKey`, `containsValue`), **modification** (`remove`, `replace`), **cardinality** (`size`, `isEmpty`); **bulk operations**: `clear()`, `putAll()`.
- **Adding:** `put(key, value)` (returns previous value or null), `putAll(map)`, `putIfAbsent()`. **Removing:** `remove(key)`, `remove(key, value)`, `clear()`. **Updating:** `put()` overwrites, `replace(key, v)`, `replace(key, old, new)`. **Query:** `get(key)`, `containsKey()`, `containsValue()`, `size()`.
- **Iterating using Collection views** (a Map has no direct iterator): **`keySet()`** — Set view of keys; **`values()`** — Collection of values; **`entrySet()`** — Set of `Map.Entry` (both — recommended).
- **Map.Entry<K, V>** — an inner interface representing **one key–value pair**; methods **`getKey()`, `getValue()`, `setValue()`**.
- Removing while iterating → use `entrySet().iterator()` and **`itr.remove()`**, not `map.remove()` in a for-each loop.

**Program — HashMap, TreeMap and Map.Entry (Lab Exp. 9):**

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

**Exam tips:** state "unique keys, not unique values"; show `entrySet()` + `Map.Entry` loop; HashMap/LinkedHashMap/TreeMap order in one line each. (🔍 search: java map interface hierarchy)

### 3.7 Legacy Classes — Vector and Stack

<img src="images/oopj/u3_stack.png" alt="Stack operations" width="380">

*Fig: Stack operations*

**Definition:** **Legacy classes** are the collection classes of **JDK 1.0/1.1** (before the Collections Framework) — **Vector, Stack, Hashtable, Dictionary, Properties** and the **Enumeration** interface. They were **re-engineered in Java 1.2** to fit the framework and are **synchronized**.

**Explanation:**
- **Vector** — **similar to arrays, where elements can be accessed via an index**; a **growable array**; **Vector is synchronized**; it **contains many legacy methods that are not part of the collections framework**; syntax `Vector object = new Vector(size, increment);` — **doubles its capacity** when full (if no increment given). Methods: `addElement()`, `elementAt()`, `removeElement()`, `firstElement()`, `lastElement()`, `capacity()`, **`elements()`** (returns Enumeration).
- **Stack** — **subclass of Vector**; **LIFO** (Last In First Out). Methods: **`push()`**, **`pop()`**, **`peek()`**, **`empty()`**, **`search()`** (1-based position from top).
- `pop()`/`peek()` on an empty stack throws **EmptyStackException**.

| Basis | ArrayList | Vector |
|---|---|---|
| Introduced | JDK 1.2 (framework) | JDK 1.0 (legacy) |
| Synchronized | No | Yes (thread-safe) |
| Speed | Faster | Slower (locking) |
| Growth | +50% | Doubles (100%) |
| Traversal | Iterator | Iterator + Enumeration |

**Program — Vector, Enumeration and Stack (Lab Exp. 10):**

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

**Output:** `Size = 3, Capacity = 4` · `Mon Tue Wed` · `pop = 30, peek = 20` · `Stack = [10, 20], search(10) = 2`

**Exam tips:** list all legacy classes; write the 5 Stack methods; give the ArrayList vs Vector table.

### 3.8 Dictionary, Hashtable and the Enumeration Interface

<img src="images/oopj/u3_hashtable.png" alt="Hashtable and Enumeration" width="380">

*Fig: Hashtable and Enumeration*

**Definition:** **Dictionary** is an **abstract class representing a key/value storage repository that operates like Map** — a value stored in it is retrieved by using its **key**. **Hashtable** implements a **hash table, which maps keys to values**; **any non-null object can be used as a key or as a value**; it is **similar to HashMap except it is synchronized**. **Enumeration** is a legacy interface used to **traverse** elements of Vector/Hashtable one at a time.

**Explanation:**
- **Dictionary** methods (all abstract): `put(k, v)`, `get(k)`, `remove(k)`, `size()`, `isEmpty()`, **`keys()`**, **`elements()`** (both return Enumeration). Now **obsolete** — replaced by the Map interface.
- **Hashtable** — extends Dictionary and implements Map; **synchronized**; **no null key or null value** (NullPointerException); order not guaranteed. Methods (notes): `clear()`, `clone()`, `contains(value)`, `containsKey()`, `containsValue()`, `isEmpty()`, **`keys()`**, **`elements()`**, `put()`, `get()`, `remove()`, **`rehash()`** (increases size and rehashes all keys), `size()`, `toString()`.
- **Enumeration** methods: **`hasMoreElements()`** and **`nextElement()`** — **read-only**, forward-only; obtained from `vector.elements()`, `hashtable.keys()`.

| Basis | HashMap | Hashtable |
|---|---|---|
| Introduced | JDK 1.2 | JDK 1.0 (legacy) |
| Synchronized | No | Yes |
| null key/value | One null key, null values | Not allowed |
| Speed | Faster | Slower |
| Superclass | AbstractMap | Dictionary |
| Traversal | Iterator | Enumeration + Iterator |

**Program — Hashtable, Enumeration and Dictionary (Lab Exp. 10):**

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

**Output:** `Key: Key3 & Value: Peter` … (order not fixed) and `Apple: A fruit, Dog: null`

**Exam tips:** Dictionary = abstract, Hashtable = its subclass; Enumeration's 2 methods; HashMap vs Hashtable table.

### 3.9 StringTokenizer and Scanner

<img src="images/oopj/u3_tokenizer.png" alt="StringTokenizer" width="380">

*Fig: StringTokenizer*

**Definition:** **StringTokenizer** class is used for **creating tokens** in Java; it allows an application to **break or split a string into small parts — each split part is called a Token**. The **Scanner** class of `java.util` is used to **read input data from different sources like input streams, users, files**, etc.

**Explanation:**
- **StringTokenizer constructors:** `StringTokenizer(String str)` — default delimiters **newline, space, tab, carriage return and form feed**; `StringTokenizer(String str, String delim)` — **delim is the set of delimiters**; `StringTokenizer(String str, String delim, boolean flag)` — flag true returns delimiters also as tokens.
- Methods: **`hasMoreTokens()`**, **`nextToken()`**, **`countTokens()`**. It is a legacy class; `String.split()` is the modern alternative.
- **Scanner:** `Scanner sc = new Scanner(System.in);` methods **`nextInt()`, `nextDouble()`, `next()`** (one word), **`nextLine()`** (whole line), `hasNextInt()`, `close()`.
- Scanner breaks input into tokens using **whitespace** by default (`useDelimiter()` changes it).
- **Pitfall:** `nextLine()` after `nextInt()` reads the leftover newline — add an extra `nextLine()`.

**Program — read a line of integers, print each and the sum (Lab Exp. 2):**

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

**Output (input `5 6 7`):** `Tokens = 3`, then `5`, `6`, `7`, `Sum = 18`

**Exam tips:** write the 3 StringTokenizer methods and the default delimiters; Scanner `next()` vs `nextLine()`.

### 3.10 Date, Calendar and GregorianCalendar

<img src="images/oopj/u3_calendar.png" alt="Calendar and GregorianCalendar" width="380">

*Fig: Calendar and GregorianCalendar*

**Definition:** **Date** represents a **specific instant of time** (millisecond precision); **Calendar** is an **abstract** class to convert a Date into fields (YEAR, MONTH, DAY …); **GregorianCalendar** is the **concrete subclass** of Calendar implementing the normal Gregorian calendar.

**Explanation:**
- **Date:** `new Date()` = current date and time; `getTime()` = milliseconds since **1 Jan 1970 (epoch)**; `before()`, `after()`, `compareTo()`. Most other Date methods are **deprecated**.
- **Calendar:** cannot use `new` (abstract) → **`Calendar.getInstance()`**; `get(Calendar.YEAR)`, `set(field, value)`, `add(field, amount)`, `getTime()` (returns Date).
- **Formatting (notes' steps):** (1) specify the pattern in **`SimpleDateFormat`** (e.g. `"dd/MM/yyyy HH:mm:ss"`), (2) create a **Date** object (or `Calendar.getInstance()`), (3) call **`format()`** of DateFormat passing the date (`cal.getTime()`); time zone via `setTimeZone(TimeZone.getTimeZone("GMT"))`.
- Constants: **YEAR, MONTH, DATE, HOUR, MINUTE, SECOND, DAY_OF_WEEK**; **MONTH starts at 0** (January = 0).
- **GregorianCalendar:** `new GregorianCalendar(year, month, day)`; constants **AD / BC**; extra method **`isLeapYear(int year)`**.

**Program — Date, Calendar, GregorianCalendar:**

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

**Output:** `Date: Thu Dec 03 18:19:47 IST 2026` · `Year: 2026 Month: 12 Day: 3` · `After 10 days: Sun Dec 13 …` · `2024 leap year? true`

**Exam tips:** "Calendar is abstract → getInstance()"; "MONTH is 0-based"; `isLeapYear()` belongs to GregorianCalendar.

### 3.11 Java I/O — Exploring java.io, Streams, I/O Classes and Interfaces

<img src="images/oopj/u3_io_hierarchy.png" alt="java.io stream hierarchy" width="380">

*Fig: java.io stream hierarchy*

**Definition:** **java.io** — *io* stands for **input and output**; this package contains **streams**. A **stream represents flow of data from one place to another place** — it can be defined as a **sequence of data**. The **InputStream is used to read data from a source** and the **OutputStream is used for writing data to a destination**.

**Explanation:**
- The direction is always **relative to the Java program** (read = input, write = output).
- **Two types of streams:** **byte streams** (8-bit bytes — top classes **InputStream / OutputStream**) and **character streams** (16-bit Unicode — top classes **Reader / Writer**). All four are **abstract classes**.
- **Standard streams:** **System.in** — **standard input stream** (keyboard); **System.out** — **standard output stream** (computer screen); **System.err** — **standard error stream** (computer screen). Console input via `InputStreamReader cin = new InputStreamReader(System.in);`.
- **Important java.io classes:** File, FileInputStream, FileOutputStream, BufferedInputStream, DataInputStream, ObjectInputStream, PrintStream, FileReader, FileWriter, BufferedReader, BufferedWriter, InputStreamReader, PrintWriter.
- **Important java.io interfaces:** **Serializable**, **Externalizable**, **Closeable**, **Flushable**, DataInput, DataOutput, FileFilter, FilenameFilter.
- Most I/O methods throw the checked **IOException** → use try-catch or **try-with-resources** (closes the stream automatically).

| Abstract class | Key methods |
|---|---|
| InputStream | `read()`, `read(byte[])`, `available()`, `close()` |
| OutputStream | `write(int)`, `write(byte[])`, `flush()`, `close()` |
| Reader | `read()`, `read(char[])`, `close()` |
| Writer | `write(int / String)`, `flush()`, `close()` |

(🔍 search: java io stream class hierarchy)

**Exam tips:** define stream with source → destination; draw two hierarchies (InputStream/OutputStream and Reader/Writer); name System.in/out/err.

### 3.12 The File Class

<img src="images/oopj/u3_file.png" alt="File class methods" width="380">

*Fig: File class methods*

**Definition:** The **File** class (`java.io`) is an **abstract representation of a file or directory path name**. It deals with **file properties and navigation**, not with reading/writing contents.

**Explanation:**
- Constructors: `File(String path)`, `File(String dir, String name)`, `File(File dir, String name)`.
- Information: **`exists()`**, `getName()`, `getPath()`, `getAbsolutePath()`, **`canRead()`, `canWrite()`**, **`isFile()`, `isDirectory()`**, **`length()`** (size in bytes), `lastModified()`.
- Operations: **`createNewFile()`**, **`delete()`**, `renameTo()`; directories: **`mkdir()`**, **`mkdirs()`** (with parents), **`list()`** (names of contents), `listFiles()`.
- Creating a File object **does not create a file on disk** — `createNewFile()` does.

**Program — display file information (Lab Exp. 12):**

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

**Exam tips:** list 8–10 File methods; "File does not read content — use streams"; mkdir vs mkdirs.

### 3.13 Byte Streams

<img src="images/oopj/u3_byte_char.png" alt="Byte stream and character stream" width="380">

*Fig: Byte stream and character stream*

**Definition:** Java **byte streams are used to perform input and output of 8-bit bytes**. Though there are many classes related to byte streams, the **most frequently used classes are FileInputStream and FileOutputStream** (e.g. to **copy an input file into an output file**). All descend from **InputStream** and **OutputStream**.

**Explanation:**
- Used for **binary data** — images, PDFs, audio, `.class` files — any file (all files are stored as bytes).
- **FileOutputStream(name)** creates/overwrites a file; **FileOutputStream(name, true)** opens in **append mode**.
- **`read()`** returns the byte as an **int (0–255)**, or **-1 at end of file** (int so it can hold both 256 byte values and -1).
- Buffered copy: `read(buffer)` returns `bytesRead`; write with **`write(buffer, 0, bytesRead)`** so stale bytes are not written.
- Other byte streams: **ByteArrayInputStream/OutputStream**, **BufferedInputStream/OutputStream**, **DataInputStream/DataOutputStream** (read/write primitives), **PrintStream**, ObjectInputStream/ObjectOutputStream.

**Program — write bytes, then copy input.txt to output.txt:**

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

**Exam tips:** write "8-bit, InputStream/OutputStream, -1 = EOF"; copy-file program is the classic question; mention append mode.

### 3.14 Character Streams

**Definition:** Java **character streams are used to perform input and output for 16-bit Unicode**. The **most frequently used classes are FileReader and FileWriter**; internally **FileReader uses FileInputStream and FileWriter uses FileOutputStream**, but the major difference is that **FileReader reads two bytes at a time and FileWriter writes two bytes at a time**. All descend from **Reader** and **Writer**.

**Explanation:**
- Used for **text** — notes, logs, CSV files; they **encode/decode characters**, so they handle Unicode (internationalisation) correctly.
- Using Readers/Writers to copy **binary files (images, PDFs) can corrupt them**.
- **BufferedReader** — **`readLine()`** returns one line as a String, **`null` at end of file**; **BufferedWriter** — **`newLine()`**; buffering reduces disk access.
- **Bridge classes:** **InputStreamReader** (bytes → characters, e.g. `new BufferedReader(new InputStreamReader(System.in))`), **OutputStreamWriter** (characters → bytes).
- Others: **CharArrayReader/Writer**, **StringReader/Writer**, **PrintWriter**. Always **close/flush** a writer or buffered data may be lost.

| Basis | Byte stream | Character stream |
|---|---|---|
| Unit of data | 8-bit byte | 16-bit Unicode char |
| Base classes | InputStream, OutputStream | Reader, Writer |
| File classes | FileInputStream, FileOutputStream | FileReader, FileWriter |
| Used for | Binary: images, audio, PDF | Text files |
| Buffered class | BufferedInputStream | BufferedReader (`readLine()`) |
| Introduced | JDK 1.0 | JDK 1.1 |

**Program — BufferedWriter / BufferedReader:**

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

**Exam tips:** always give the byte vs character table; `readLine()` returns null (not -1); name InputStreamReader as the bridge.

### 3.15 Serialization

<img src="images/oopj/u3_serialization.png" alt="Serialization and deserialization" width="380">

*Fig: Serialization and deserialization*

**Definition:** **Serialization** is converting an **object's state into a byte stream** so it can be **saved to a file** or **sent over a network**; **deserialization** reconstructs the object from the byte stream.

**Explanation:**
- The class must implement **`java.io.Serializable`** — a **marker interface** (no methods); otherwise **NotSerializableException**.
- Serialization: **ObjectOutputStream** → **`writeObject(Object obj)`**; deserialization: **ObjectInputStream** → **`readObject()`** (returns Object → **cast**; throws ClassNotFoundException).
- **`transient`** fields are **not saved** — after deserialization they get **default values** (null, 0, false). **`static`** fields are also not serialized (they belong to the class).
- **serialVersionUID** — version number used to check that the sender's and receiver's class versions match. *(Suppl.)*
- Uses: saving object state (persistence), sending objects over a network (RMI), deep copy. *(Suppl.)*

(🔍 search: java serialization deserialization diagram)

**Program — Serialization and deserialization (Lab Exp. 14):**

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

**Exam tips:** write "marker interface"; show both writeObject and readObject with the cast; explain transient with the null output.

### 3.16 Also in the teacher's Unit-3 notes *(beyond the PC303CS syllabus list — brief)*

> The teacher's `Unit-3.pdf` follows a longer syllabus (Priority Queue, Array Deque, For-Each alternative, Comparators, Collection algorithms, Arrays, Properties, BitSet, Random, Formatter). One-line notes in the teacher's terms, in case they are asked:

- **PriorityQueue** — queue in which **objects are processed based on their priority** (not FIFO); default **natural ordering**, or a **Comparator**; **unbounded**, default initial capacity **11**; **no NULL**; head = **least element**; `poll()` returns the head; not thread-safe; O(log n) add/poll.
- **ArrayDeque** — implements **Queue and Deque**; `add()`, `addFirst()`, `addLast()`, `getFirst()`, `getLast()`, `peek()`, `peekFirst()`, `peekLast()`, `remove()`, `removeFirst()`, `removeLast()`.
- **Queue interface** — linear Collection that follows **FIFO (First In First Out)**.
- **For-each alternative** — `for (String s : list)` traverses without an explicit Iterator (cannot remove).
- **Comparator** — interface used to **sort an array or list of objects based on custom order** by implementing **`compare()`**; used with `Collections.sort(list, comparator)` and `Arrays.sort(array, comparator)`; `comparing()`, `thenComparing()`, `reversed()`.
- **Collection algorithms** — **sort()** (optimized **merge sort**, fast and stable) and **binarySearch()** (List **must be sorted** first) in the `Collections` and **`Arrays`** classes.
- **Properties** — subclass of **Hashtable** representing a **persistent set of properties**, saved to / loaded from a stream; **key and value are Strings**; `setProperty()`, `getProperty()`, `store()`, `load()` — used for **configuration (.properties) files**.
- **BitSet** — **special type of array which holds bit values** (0 = false/unset, 1 = true/set); grows automatically; `BitSet()`, `BitSet(int size)`; `set()`, `clear()`, `and()`, `or()`, `xor()`.
- **Random** — `java.util.Random` pseudorandom-number generator (`nextInt(n)`); `Math.random()` returns a double **≥ 0.0 and < 1.0**; range formula `(Math.random() * ((max - min) + 1)) + min`. *⚠ Notes correction:* the notes say the Math class is in `java.util` — **Math is in `java.lang`**.
- **Formatter** — utility class that works **like C/C++ `printf`** to format output to a String or file; `format()` with specifiers **%d, %f, %s, %c, %x, %o, %b, %t, %n**.

#### 2-mark quick hits
- **List vs Set?** → List ordered with duplicates and index access; Set has no duplicates.
- **Iterator vs Enumeration?** → Iterator can remove and works on all collections; Enumeration is legacy and read-only.
- **ArrayList vs Vector?** → Vector is synchronized, legacy, doubles capacity.
- **HashMap vs Hashtable?** → Hashtable synchronized, no null key/value.
- **Map.Entry?** → Inner interface for one key–value pair: `getKey()`, `getValue()`.
- **Marker interface?** → Interface with no methods, e.g. `Serializable`.
- **transient?** → Field skipped in serialization; gets default value on read.
- **Stream?** → Sequential flow of data from source to destination.

---

## Unit 4 — AWT, MVC, Applets, Event Handling, JDBC

> **Syllabus:** GUI programming with Java — AWT class hierarchy, MVC architecture · Applets revisited — basics, architecture & skeleton, simple applet · Event handling — delegation event model, event classes, sources of events, event listener interfaces, mouse & keyboard events, adapter classes · JDBC — introduction, drivers & architecture, CRUD using JDBC, connecting to non-conventional databases.
> **Sources:** `unit IV awt.pdf` (teacher's Unit-4 Event Handling notes), `JAVA UNIT-IV  JDBC.pdf`, `8_Java_AWT_ButtonNew.pdf`, `AWT COMPONENTS CREATION.pdf`, `Java AWT Components with Event Handling programs.pdf`, `Java AWT Layout Managers.pdf`, `JDBC notes.pdf` + teacher's JDBC programs, `Unit-5 part-1.pdf` (MVC), OOPJ Lab Manual. *(textbook)* = Herbert Schildt content used where the teacher's notes have no theory (applet basics/life cycle).

### 4.1 AWT and the AWT Class Hierarchy

<img src="images/oopj/awt_hierarchy.png" alt="AWT class hierarchy" width="380">

*Fig: AWT class hierarchy*

**Definition:** **AWT (Abstract Window Toolkit)** represents a **class library to develop applications using GUI**. The **`java.awt` package consists of classes and interfaces to develop GUIs** (TextField, Label, TextArea, Checkbox, Choice, List …).

(🔍 search: awt class hierarchy)

**Explanation:**
- AWT components are **platform-dependent** — they are displayed according to the view of the operating system.
- AWT is **heavyweight** — its components use the **resources of the OS** (native peers).
- **Component** — represents an **object which is displayed pictorially on the screen and interacts with the user** (Ex. Button, TextField, TextArea). `Component` is the **abstract super class** of all AWT controls.
- **Container** — a **subclass of Component**; it has methods that allow **other components to be nested in it**. A container is **responsible for laying out (positioning)** the components it contains, using **layout managers**. Subclasses: **Window, Panel** (Frame, Dialog via Window).
- **Panel** — **subclass of Container** and **super class of Applet**. When screen output is redirected to an applet, it is **drawn on the surface of the Panel object**; a Panel is a window that **does not contain a title bar, menu bar or border**.
- **Window** — represents a **rectangular area on the screen without any borders or title bar**; the Window class **creates a top-level window**.
- **Frame** — a **subclass of Window** and it has **title bar, menu bar, border and resizing** corners; the usual container for AWT applications.
- **Canvas** — blank rectangular area on which the application can **draw** and trap input events.

**Useful methods of Component class:**

| Method | Purpose |
|---|---|
| `add(Component c)` | inserts a component into this container |
| `setSize(int w, int h)` | sets width and height |
| `setLayout(LayoutManager m)` | sets the layout manager |
| `setVisible(boolean b)` | shows/hides the component (default `false`) |
| `setBounds(x, y, w, h)` | sets position and size (used with `setLayout(null)`) |

**Two ways to create a Frame:**
1. **By extending Frame class (inheritance)** — `class First extends Frame { ... }`
2. **By creating an object of Frame class (association)** — `Frame f = new Frame();`

**Exam tips:** write **"heavyweight, platform-dependent, java.awt"**; draw the hierarchy **Object → Component → Container → Window (Frame, Dialog) / Panel (Applet)**; use the teacher's words "displayed pictorially", "nested", "laying out"; mention the two ways of creating a frame.

### 4.2 AWT Controls and Layout Managers *(supporting topic from teacher's notes)*

**Definition:** **AWT controls** are the UI elements (Label, Button, TextField …) added to a container with `add()`. A **layout manager** arranges components **automatically** inside a container instead of `setBounds()`.

**Explanation:**
- Every UI has 3 aspects: **UI elements** (what the user sees), **Layouts** (how elements are organised), **Behaviour** (events when the user interacts).
- **Label** — single line of **read-only text**; **Button** — labelled push button; **TextField** — **single-line** editable text (`setEchoChar('*')` for passwords); **TextArea** — **multi-line** text, e.g. `new TextArea(5, 30)`.
- **Checkbox** — on/off state; **CheckboxGroup** — groups checkboxes so only one is selected (**radio buttons**): `new Checkbox("Male", cg, false)`.
- **Choice** — pop-up (drop-down) menu of choices; **List** — scrolling list, `new List(4, true)` allows **multiple selection**; **Scrollbar**, **Canvas**, **Dialog**, **FileDialog**.
- **Layout managers** (set by **`setLayout()`**): **FlowLayout** — left to right, wraps to next line (LEFT/CENTER/RIGHT, hgap, vgap); **BorderLayout** — 5 regions **NORTH, SOUTH, EAST, WEST, CENTER**; **GridLayout(rows, cols)** — equal-sized cells; **CardLayout** — one card visible at a time (`next()`, `show()`); **GridBagLayout** — flexible grid using **GridBagConstraints**.
- **Defaults:** Frame → **BorderLayout**, Panel/Applet → **FlowLayout**. `setLayout(null)` + `setBounds()` = manual (absolute) positioning.

**Exam tips:** list the 5 layout managers with one line each; state default layouts; "BorderLayout region holds only one component — use a Panel for more".

### 4.3 MVC Architecture

<img src="images/oopj/mvc_architecture.png" alt="MVC architecture" width="380">

*Fig: MVC architecture*

**Definition:** **MVC (Model–View–Controller)** is a design architecture that separates a visual component into three parts: **Model** (data/state), **View** (appearance) and **Controller** (reaction to user input).

**Explanation:**
- **Model** corresponds to the **state information** associated with the component (data). Example: for a check box, the model contains a field that indicates whether the box is **checked or unchecked**.
- **View** determines the **visual appearance** of the component **based on the model data**.
- **Controller** acts as an **interface between view and model**; it intercepts all requests, i.e. **receives input** and commands the model/view to change accordingly (e.g. when the user clicks a check box, the controller changes the model to "checked" and the view is redrawn).
- **Benefit:** each part can be changed **independently** — e.g. a different view (look and feel) can be used without changing the model → basis of Swing's **pluggable look and feel**.
- **Swing's modified MVC:** the high separation between view and controller is not beneficial for Swing, so Swing **combines the view and controller into a single object called the UI delegate**. This is called the **Model-Delegate** (or **Separable Model**) architecture.
- So **each Swing component contains a model and a UI delegate**: the model maintains the component's **state**; the UI delegate **draws** the component and **reacts to events**.

(🔍 search: mvc architecture diagram)

(🔍 search: swing model delegate architecture)

**Exam tips:** define all three parts with the **check-box example**; write **"UI delegate"**, **"Model-Delegate / Separable Model architecture"**; mention **pluggable look and feel**. *(Remark: the teacher's notes place MVC under Swing (Unit V); the syllabus lists it in Unit IV.)*

### 4.4 Applets Revisited — Basics *(textbook)*

**Definition:** An **applet** is a small Java program that is **embedded in a web page (HTML)**, downloaded from the server and **executed inside a browser or applet viewer** on the **client side**. Every applet is a subclass of **`java.applet.Applet`**.

**Explanation:**
- Applets are **window-based** (output through **AWT** methods like `drawString()`, not `System.out.println()`) and **event-driven**.
- An applet has **no `main()` method**; execution is controlled by the **browser/applet viewer** through **life-cycle methods**.
- **Running an applet:** (1) embed in an HTML file with the **`<applet>` tag**, or (2) use the **`appletviewer`** tool with the `<applet>` tag written as a comment at the top of the source file.
- Applets run in a **sandbox** (security restrictions): they cannot read/write local files or run local programs.
- **Advantages:** less response time (runs at client), secure, platform independent. **Drawback:** plug-in required in the browser.
- *(Remark ⚠: the Applet API is **deprecated since Java 9** and no longer supported by modern browsers; it still compiles with a warning and is studied for the exam.)*

| Applet | Application |
|---|---|
| No `main()`; started by browser | Starts from `public static void main()` |
| Runs inside browser / appletviewer | Runs stand-alone with `java` command |
| Extends `Applet` (or `JApplet`) | Any class |
| Life-cycle methods `init()`, `start()`, `paint()`, `stop()`, `destroy()` | No fixed life cycle |
| Restricted (sandbox) – no local file access | Full access to system resources |
| Output via `paint(Graphics g)` | Output via console or GUI |

**Exam tips:** "embedded in HTML, client side, no main(), extends Applet, sandbox"; always draw the Applet vs Application table.

### 4.5 Applet Architecture, Skeleton and Life Cycle *(textbook)*

<img src="images/oopj/u4_applet_life_cycle.png" alt="Applet life cycle" width="380">

*Fig: Applet life cycle*

**Definition:** The **applet skeleton** is the set of **five methods** — **`init()`, `start()`, `paint()`, `stop()`, `destroy()`** — that the browser calls automatically to control an applet's **life cycle**.

**Explanation (architecture):**
- An applet is **window-based** and **event-driven**: it waits for an event (start, repaint, mouse click …), the **AWT run-time** calls an event handler, the applet takes action and **quickly returns control** to the system.
- The user interacts with the applet **when they want**; the applet responds to events rather than running a sequential loop.
- `init()`, `start()`, `stop()`, `destroy()` are defined in **`Applet`**; `paint()` is defined in AWT **`Component`** (inherited through Container → Panel → Applet).
- **`repaint()`** requests a redraw → AWT calls **`update()`** → which calls **`paint()`**.

**Life cycle (order of calls):**
1. **`init()`** — called **once**, first; initialise variables, add components, register listeners.
2. **`start()`** — called after `init()` and **every time the applet's page is re-displayed**; restarts the applet.
3. **`paint(Graphics g)`** — called whenever the applet's output must be **redrawn** (first display, window restored/uncovered); `Graphics` object describes the drawing context.
4. **`stop()`** — called when the user **leaves the page** (applet not visible); suspend threads/animation.
5. **`destroy()`** — called **once** when the applet is **removed from memory**; free resources. `stop()` is always called before `destroy()`.

(🔍 search: applet life cycle diagram in java (init start paint stop destroy states))


**Program — simple applet with skeleton:**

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

**Exam tips:** write the 5 methods **in order** with "called once / called many times"; mention `<applet code=... width=... height=...>` tag and `appletviewer`; `paint()` comes from Component.

### 4.6 Event Handling — The Delegation Event Model

<img src="images/oopj/u4_delegation.png" alt="Delegation event model" width="380">

*Fig: Delegation event model*

**Definition:** An **event is an object that describes a state change in a source** (changing the state of an object). It can be generated as a consequence of a **person interacting with the elements in a GUI** — pressing a button, entering a character via the keyboard, selecting an item in a list, clicking the mouse. The **Delegation Event Model** is the **modern approach (from version 1.1 onwards)** to handle events: **a source generates an event and sends it to one or more listeners**.

**Explanation:**
- **Types of events:** **Foreground events** — need **direct user interaction** (button click, mouse move, key press, list selection, scrolling). **Background events** — occur **without user interaction** (OS interrupt, hardware/software failure, timer expiry, operation completion). *(⚠ the notes say background events "require" user interaction — the correct word is "do not require".)*
- **Event source** — **a source is an object that generates an event**; generally sources are **components**. A source may generate **more than one type** of event.
- **Event listener** — **a listener is an object that is notified when an event occurs.** It has **two major requirements**: (1) it must have been **registered with one or more sources** to receive notifications about specific types of events; (2) it must **implement methods to receive and process** these notifications.
- The listener simply **waits** until it receives an event; once received, it **processes the event and then returns**.
- **Registration** — the listener **must be registered with the source** (`b.addActionListener(l)`), so the source sends notifications **only to listeners that want them** → efficient.
- **Delegation** — a user interface element is able to **"delegate" the processing of an event to a separate piece of code** (the listener). **Advantage:** the **application logic that processes events is cleanly separated from the user interface logic that generates those events**.
- **Callback methods** — the abstract methods declared in **listener interfaces** (e.g. `actionPerformed()`); the programmer implements them and the **JRE fires (calls) them** when the event occurs.
- Event classes and listener interfaces are in package **`java.awt.event`**.

**Steps involved in event handling (flow):**
1. The user clicks the button and the **event is generated**.
2. The object of the concerned **event class is created automatically**, filled with information about the source and the event.
3. The **event object is forwarded** to the method of the **registered listener** class.
4. The listener method **executes and returns**.

**Steps to perform event handling (teacher's notes):**
1. **Register the component with the Listener** — `b.addActionListener(this);`
2. **Implement the concerned interface** — `class A extends Frame implements ActionListener` and override its method `public void actionPerformed(ActionEvent e) { ... }`

Event-handling code can be placed **within the class**, in **another (outer) class**, or in an **anonymous class**.

(🔍 search: delegation event model in java diagram (source, event object, listener))


**Program — AWT Button with ActionListener:**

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

**Output:** a 300×300 frame; clicking **Click Me** shows `Welcome to AWT` in the text field.

*⚠ Notes corrections:* in the notes' `ActionListenerExample`, `b.addActionListener(this)` is used inside **static `main()`** (no `this` there — will not compile); in the anonymous-class example `actionPerformed()` is written **without the `ActionEvent e` parameter** — it must be `actionPerformed(ActionEvent e)`.

**Exam tips:** keywords **source, event object, listener, registration, delegation, callback method, java.awt.event**; write the 4-step flow and the 2 steps (register, implement); quote the listener's **two major requirements**; draw source → event object → listener.

### 4.7 Event Classes

<img src="images/oopj/u4_event_classes.png" alt="Event class hierarchy" width="380">

*Fig: Event class hierarchy*

**Definition:** **Event classes represent the event.** The **`java.awt.event` package provides many event classes and listener interfaces** for event handling. **At the root of the Java event class hierarchy is `EventObject`, which is in `java.util`**; it is the **super class for all events**. **`AWTEvent`** (in `java.awt`) is the superclass of all AWT-based events used by the delegation event model.

**Explanation:**
- **`EventObject`** (java.util) — one constructor **`EventObject(Object src)`** (src = object that generates the event); two methods: **`getSource()`** — returns the **source of the event**, **`toString()`** — returns the **string equivalent of the event**.
- **`AWTEvent`** — subclass of EventObject, defined in `java.awt`; superclass (directly or indirectly) of **all AWT-based events**; its **`getID()`** method determines the **type of the event**.
- **`ComponentEvent`** — generated when the **size, position or visibility** of a component is changed; superclass of ContainerEvent, FocusEvent, KeyEvent, MouseEvent, WindowEvent.
- **`InputEvent`** — **abstract** subclass of ComponentEvent; **superclass for component input events** — **KeyEvent and MouseEvent**.
- Type constants from the notes: KeyEvent — **KEY_PRESSED, KEY_RELEASED, KEY_TYPED**; FocusEvent — **FOCUS_GAINED, FOCUS_LOST**; MouseEvent — **8 types** (CLICKED, DRAGGED, ENTERED, EXITED, MOVED, PRESSED, RELEASED, WHEEL); ActionEvent modifiers **ALT_MASK, CTRL_MASK, META_MASK, SHIFT_MASK**.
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
| `WindowEvent` | window activated, closed, closing, iconified, opened … |

*⚠ Notes correction:* the notes describe ComponentEvent, ContainerEvent, MouseMotionEvent and PaintEvent all as "change in state of a window" (copy-paste error). Correct meanings are in the table above; there is **no `MouseMotionEvent` class** — mouse motion also produces a **`MouseEvent`** (handled by MouseMotionListener).

**Exam tips:** write the hierarchy **EventObject → AWTEvent → (ActionEvent, ItemEvent, …, ComponentEvent → InputEvent → KeyEvent/MouseEvent)** and the table with 6–8 rows.

### 4.8 Sources of Events

**Definition:** **A source is an object that generates an event. Generally sources are components.** Sources may generate **more than one type of event**. A source **must register listeners** in order for the listeners to receive notifications about a specific type of event.

**Explanation:**
- **Each type of event has its own registration method**: **`public void addTypeListener(TypeListener el)`** — *Type* is the name of the event and *el* is a reference to the event listener (e.g. **`addKeyListener()`** registers a keyboard event listener).
- A source must also provide a method to **unregister** an interest: **`public void removeTypeListener(TypeListener el)`**.
- A source may generate **more than one type** of event (e.g. List → ActionEvent and ItemEvent).
- Registration methods from the notes: **Button** → `addActionListener()`; **MenuItem** → `addActionListener()`; **TextField** → `addActionListener()`, `addTextListener()`; **TextArea** → `addTextListener()`; **Checkbox / Choice** → `addItemListener()`; **List** → `addActionListener()`, `addItemListener()`.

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
| Label | no direct event | — |

**Exam tips:** write "source = object that generates the event and registers listeners"; quote `addTypeListener()` form; table with 6+ rows.

### 4.9 Event Listener Interfaces

**Definition:** **An event listener registers with an event source to receive notifications about the events of a particular type.** The methods that **receive and process events** are defined in a set of **interfaces found in the `java.awt.event` package** (listener interfaces).

**Explanation:**
- A class becomes a listener only by **implementing** the appropriate listener interface — otherwise it cannot act as a listener for the source.
- All methods are **public abstract**; the listener class must **override every method** (or use an **adapter class**, 4.12).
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

*⚠ Notes correction:* the WindowListener paragraph says "It has three methods" but then lists **7 methods** — WindowListener has **7** methods.

**Exam tips:** remember the **counts — Mouse 5, MouseMotion 2, Key 3, Window 7, Action 1, Item 1**; write method signatures with the event parameter.

### 4.10 Handling Mouse Events

<img src="images/oopj/u4_mouse.png" alt="Mouse event handling" width="380">

*Fig: Mouse event handling*

**Definition:** **Mouse events** (`MouseEvent`) are generated when the mouse is clicked, pressed, released, enters/exits a component, moves or is dragged. They are handled by **MouseListener** and **MouseMotionListener**.

**Explanation:**
- **MouseListener** is notified whenever the **state of the mouse changes**; it has **5 methods**: `mouseClicked`, `mouseEntered`, `mouseExited`, `mousePressed`, `mouseReleased`.
- **MouseMotionListener** is notified whenever you **move or drag** the mouse; **2 methods**: `mouseDragged`, `mouseMoved`.
- Register with **`addMouseListener(this)`** and **`addMouseMotionListener(this)`** on the component (frame/applet).
- `e.getX()`, `e.getY()` give the **mouse position**; `getGraphics()` + `fillOval()` can draw at that point (paint-brush examples in the notes).
- Order for a click: **pressed → released → clicked**.

**Program — MouseListener + MouseMotionListener:**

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

**Exam tips:** list all **7 methods** (5 + 2); write `addMouseListener()` / `addMouseMotionListener()`; mention `getX()`, `getY()`.

### 4.11 Handling Keyboard Events

**Definition:** **Key events** (`KeyEvent`) are generated when a key is **pressed, released or typed**; they are handled by the **KeyListener** interface.

**Explanation:**
- **KeyListener** is notified whenever the **state of a key changes**; **3 methods**: **`keyPressed()`**, **`keyReleased()`**, **`keyTyped()`**.
- Order for one character key: **keyPressed → keyTyped → keyReleased**. `keyTyped()` is called only for keys that produce a **character** (not for Shift, arrows, F1).
- **`e.getKeyChar()`** returns the character; **`e.getKeyCode()`** returns the virtual key code (e.g. `KeyEvent.VK_ENTER`).
- Register with **`component.addKeyListener(this)`**; the component must have **keyboard focus**.
- The notes' second example counts **words and characters** in a TextArea inside `keyReleased()`.

**Program — KeyListener on a TextArea:**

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

**Exam tips:** 3 methods + order; `getKeyChar()` vs `getKeyCode()`; `addKeyListener()`.

### 4.12 Adapter Classes

<img src="images/oopj/u4_listener_adapter.png" alt="Listener and adapter" width="380">

*Fig: Listener and adapter*

**Definition:** Java provides a special feature, called an **adapter class**, that can **simplify the creation of event handlers**. **An adapter class provides an empty implementation of all methods in an event listener interface.** Adapter classes are useful when you want to **receive and process only some of the events** handled by a particular listener interface — you are **not forced to implement all the methods**, so it **saves code**.

**Explanation:**
- An adapter is an **abstract class** that implements a listener interface with **empty method bodies**; we **extend** it and **override only the needed methods**.
- Adapters exist only for listener interfaces with **more than one method** (no ActionAdapter).
- Packages: **`java.awt.event`**, **`java.awt.dnd`**, **`javax.swing.event`**.
- Commonly used with an **anonymous inner class**: `addWindowListener(new WindowAdapter() { public void windowClosing(WindowEvent e) { dispose(); } });`
- **Closing an AWT window**: call `dispose()` or `System.exit(0)` in **`windowClosing()`** — by anonymous class, by extending WindowAdapter, or by implementing WindowListener (then all 7 methods must be written → adapter is better).
- **Inner class** — a class defined **within another class, or even within an expression**; **anonymous inner class** — an inner class that is **not assigned a name** (e.g. `addKeyListener(new KeyAdapter() { ... });`).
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

*(Remark: the notes list "DragTargetAdapter/DragTargetListener"; the actual java.awt.dnd names are **DropTargetAdapter/DropTargetListener**.)*

**Program — MouseAdapter and WindowAdapter (anonymous classes):**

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

**Exam tips:** "default/empty implementation, override only required methods, saves code"; table of 5–7 adapters; WindowAdapter-close-window example.

### 4.13 JDBC — Introduction

<img src="images/oopj/jdbc_overview.png" alt="JDBC overview" width="380">

*Fig: JDBC overview*

**Definition:** **Java Database Connectivity (JDBC) is a Java API that provides a standard way for Java applications to connect to and interact with databases.** It is a **platform-independent API** (Windows, macOS, Linux). Its classes and interfaces are in **`java.sql`**.

**Explanation:**
- JDBC provides a set of **classes and interfaces** to perform common database operations: **connecting to a database**, **executing SQL statements**, **retrieving data** from a database, and **inserting, updating and deleting data**.
- **Uses:** access and manipulate data in a **relational database**, **generate reports**, develop **database-driven web applications** and **mobile applications** that access a database.
- JDBC is a **specification** providing a complete set of **interfaces** for **portable access** to an underlying database.
- Used from Java **applications, applets, servlets, JSPs and EJBs**.
- **API** = a document describing classes and interfaces that programs follow to communicate with each other.
- **Why JDBC:** before JDBC, **ODBC API** was used, but the ODBC driver is **written in C** (platform dependent and unsecured). Java defined its own API that uses **JDBC drivers written in Java**.
- JDBC provides the **same capabilities as ODBC**, allowing Java programs to contain **database-independent code**.
- To connect to MySQL, **`mysql-connector.jar`** must be loaded — paste it in `jre/lib/ext` or **set the classpath** (temporary: `set classpath=c:\folder\mysql-connector.jar;.;` or permanent via environment variables).

(🔍 search: jdbc api driver database diagram)

**Exam tips:** "standard way to connect and interact, platform-independent, java.sql, drivers written in Java, ODBC is C-based"; list the 4 common operations and the uses.

### 4.14 JDBC Architecture and Components

<img src="images/oopj/jdbc_architecture.png" alt="JDBC architecture" width="380">

*Fig: JDBC architecture*

**Definition:** The **JDBC architecture** supports both **two-tier and three-tier** processing models and consists of two layers: the **JDBC API** (application-to-JDBC Manager connection) and the **JDBC Driver API** (JDBC Manager-to-Driver connection).

**Explanation:**
- The JDBC API uses a **driver manager** and **database-specific drivers** to provide **transparent connectivity to heterogeneous databases**.
- The **driver manager** ensures that the **correct driver** is used to access each data source and can support **multiple concurrent drivers** connected to multiple databases.
- **DriverManager** (class) — **acts as an interface between users and drivers**; keeps track of the available drivers and **handles establishing a connection** between a database and the appropriate driver; methods `registerDriver()`, `deregisterDriver()`, **`getConnection()`**.
- **Driver** (interface) — the **base interface for every driver class**; a loaded Driver class creates an instance of itself and **registers with the DriverManager**.
- **Connection** (interface) — **a session between a Java application and a database**; it is a **factory of Statement, PreparedStatement, CallableStatement, DatabaseMetaData**; helps in **transaction management** (`setAutoCommit()`, `commit()`, `rollback()`, `close()`).
- **Statement** (interface) — used to **create basic SQL statements** and provides methods for **executing queries**; types: **Statement, PreparedStatement** (precompiled SQL), **CallableStatement** (stored procedures, functions).
- **ResultSet** (interface) — **represents the result set of a database query** — a **table of data** (rows and columns); cursor methods `next()`, `previous()`, `first()`, `last()`, `absolute()`, `relative()`; getters `getInt()`, `getString()`.
- **ResultSetMetaData** — number of columns, column names/types, table name (`getColumnCount()`, `getColumnName()`); **DatabaseMetaData** — information about the database (`getDriverName()`, `getDatabaseProductName()`).
- **SQLException** (class) — handles errors in a database application.

(🔍 search: jdbc architecture diagram)

**Exam tips:** draw **Java Application → JDBC API → JDBC Driver Manager → JDBC Drivers → Databases**; list the classes/interfaces with one line each (DriverManager, Driver, Connection, Statement, ResultSet, ResultSetMetaData, DatabaseMetaData, SQLException).

### 4.15 JDBC Drivers (4 Types)

**Definition:** A **JDBC driver** is a **software component that enables a Java application to interact with the database.** There are **four types of JDBC drivers**: **Type 1 JDBC-ODBC bridge driver, Type 2 Native-API driver, Type 3 Network Protocol driver, Type 4 Pure Java driver (Thin driver)**.

**Explanation:**
- **Type 1 – JDBC-ODBC bridge driver:** the **oldest type**; uses the **ODBC bridge** to connect to the database; converts **JDBC method calls into ODBC function calls**. Easy to use and connects to any database, but **slow** (extra conversion) and **ODBC must be installed on the client**. Now discouraged (removed in Java 8).
- **Type 2 – Native-API driver (partially Java):** uses **client-side libraries** of the database; converts JDBC calls into **native calls of the database API**. Faster than Type 1, but **native driver and vendor client library must be installed on each client**.
- **Type 3 – Network Protocol driver (fully Java):** uses **middleware (application server)** that converts JDBC calls into the vendor-specific protocol. **No client-side library**; server can do auditing, load balancing, logging. Needs **network support**; **database-specific coding in the middle tier** makes maintenance costly.
- **Type 4 – Pure Java driver or Thin driver (fully Java):** uses a **pure Java implementation**, the **most efficient** type; converts JDBC calls **directly into the vendor-specific database protocol**. **Best performance**, **no software** needed at client or server side; but the **driver depends on the database**. Example: MySQL Connector/J (`com.mysql.cj.jdbc.Driver`).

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


**Exam tips:** name all 4 with "partially Java / fully Java"; one advantage + one disadvantage each; Type 4 = best (most efficient); "Type 3 or Type 4 for many different databases, Type 4 for maximum efficiency" (teacher's notes).

### 4.16 Steps to Connect and CRUD Operations Using JDBC

<img src="images/oopj/u4_jdbc_steps.png" alt="Steps to connect using JDBC" width="380">

*Fig: Steps to connect using JDBC*

<img src="images/oopj/u4_crud.png" alt="CRUD operations" width="380">

*Fig: CRUD operations*

**Definition:** **CRUD** = **Create, Read, Update, Delete** — the four basic operations on database records, performed through JDBC using SQL `INSERT`, `SELECT`, `UPDATE`, `DELETE`.

**Basic steps in developing JDBC applications (teacher's notes):**
1. **Load the JDBC driver** — the **`forName()` method of Class class** is used to **load/register the driver class dynamically**: `Class.forName("com.mysql.cj.jdbc.Driver");` (throws `ClassNotFoundException`).
2. **Create a connection to the database** — the **`getConnection()` method of DriverManager class**: `Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/sample", "root", "1234");`
3. **Create a statement object** — the **`createStatement()` method of Connection interface**; the statement object is **responsible to execute queries**: `Statement stmt = con.createStatement();`
4. **Execute a SQL statement** — three methods: **`execute()`** — any SQL (DDL, DML, DCL), returns **boolean**; **`executeUpdate()`** — DML (INSERT, UPDATE, DELETE), returns the **number of rows affected**; **`executeQuery()`** — SELECT, returns a **ResultSet**.
5. **Close the statement/connection** — **`close()`** terminates the connection (throws `SQLException`).

*(The notes say "6 steps"; counting `import java.sql.*` as a step gives 6.)* *⚠ Notes correction:* the notes' example `Class.forName("jdbc:mysql.jdbc.Driver")` is not a valid class name — use **`com.mysql.cj.jdbc.Driver`** (or `com.mysql.jdbc.Driver` for old connectors).

**Explanation:**
- **ResultSet** is read with **`rs.next()`** (moves cursor to next row; returns false at the end) and **`getInt()`, `getString()`** by column index or name.
- **PreparedStatement** — pre-compiled SQL with **`?` placeholders**, filled using `setInt()`, `setString()`; faster for repeated queries and **prevents SQL injection**.
- Teacher's program flow: **ConnectionTest** (connect) → **CreateTable** → **Insertdata** → **DisplayRec**.
- **Transaction management** — a **transaction** is a sequence of operations performed as a **single unit of work**; **ACID** = **Atomicity** (all or none), **Consistency**, **Isolation**, **Durability**; methods **`setAutoCommit(false)`**, **`commit()`**, **`rollback()`**.
- **Stored procedure** — a collection of **pre-compiled SQL statements saved in the database**; called with **CallableStatement**: `CallableStatement cs = con.prepareCall("call getAllCourses();");`
- *⚠ Notes correction:* the teacher's programs create `student3`, insert into `Student2` and read `student1`, and never close the connection — in the exam use **one table** and always **close** it (step 5).

| Statement | PreparedStatement |
|---|---|
| `con.createStatement()` | `con.prepareStatement(sql)` |
| SQL given at execute time | SQL given once, **pre-compiled** |
| No parameters | `?` parameters set with `setXxx()` |
| Slower for repeated queries | Faster for repeated queries |
| Prone to SQL injection | **Prevents SQL injection** |

**Program — CRUD using JDBC (MySQL, teacher's driver/URL):**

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

**Exam tips:** write the **steps with code lines**; `execute` vs `executeUpdate` vs `executeQuery`; `rs.next()`; mention connector jar/classpath; ACID for transactions.

### 4.17 Connecting to Non-Conventional Databases *(textbook / supplementary — not in teacher's notes)*

<img src="images/oopj/u4_nosql.png" alt="Java with a NoSQL database" width="380">

*Fig: Java with a NoSQL database*

**Definition:** **Non-conventional databases** are data sources other than the usual client–server relational DBMS (MySQL, Oracle) — e.g. **MS-Access, Excel/CSV files, embedded databases (SQLite, Apache Derby) and NoSQL databases (MongoDB)**.

**Explanation:**
- JDBC is **database independent**: the **same 5 steps** are used; only the **driver class and the connection URL** change.
- **MS-Access / Excel (old way):** create an **ODBC DSN** and use the Type-1 driver `sun.jdbc.odbc.JdbcOdbcDriver` with URL `jdbc:odbc:dsnName` (as in the lab manual's PreparedStatement program) — **removed from Java 8 onwards**.
- **MS-Access (modern):** pure-Java **UCanAccess** driver — URL `jdbc:ucanaccess://C:/data/college.accdb`.
- **Embedded / file databases:** **SQLite** — `jdbc:sqlite:student.db`; **Apache Derby** — `jdbc:derby:studentDB;create=true` (no separate server).
- **CSV / text files:** CSV JDBC driver — `jdbc:relique:csv:C:/data` treats each file as a table.
- **NoSQL (MongoDB):** not relational → uses its own **Java driver** (`MongoClient`) instead of JDBC, or a third-party JDBC wrapper.

```java
// only the driver and URL change (SQLite example)
Class.forName("org.sqlite.JDBC");
Connection con = DriverManager.getConnection("jdbc:sqlite:student.db");
```

**Exam tips:** "same JDBC steps, change driver + URL"; give 2–3 URL examples; mention ODBC bridge for Access/Excel.

#### 2-mark quick hits — Unit 4
- **AWT?** → API in `java.awt` for GUI/window-based apps; heavyweight, platform-dependent.
- **Container?** → Component that holds other components: Frame, Panel, Dialog, Window.
- **Frame vs Panel?** → Frame has title bar/menu bar (top-level); Panel has none and must be inside another container.
- **MVC?** → Model (state), View (appearance), Controller (input); Swing combines V+C into a **UI delegate**.
- **Applet life-cycle methods?** → init(), start(), paint(), stop(), destroy().
- **Event source / Listener?** → Object that generates an event (generally a component) / object notified when an event occurs (registered + implements methods).
- **Delegation event model?** → Source delegates event processing to registered listeners.
- **MouseListener methods?** → mouseClicked, mouseEntered, mouseExited, mousePressed, mouseReleased.
- **KeyListener methods?** → keyPressed, keyReleased, keyTyped.
- **Adapter class?** → Class giving empty implementations of a listener interface; override only needed methods.
- **JDBC?** → Java API that provides a standard way for Java applications to connect to and interact with databases (`java.sql`).
- **Event?** → An object that describes a state change in a source.
- **Types of JDBC drivers?** → JDBC-ODBC bridge, Native-API, Network Protocol, Thin.
- **executeQuery vs executeUpdate?** → SELECT → ResultSet; INSERT/UPDATE/DELETE/DDL → int row count.

## Unit 5 — Swing and Servlets

> **Syllabus:** Exploring Swing — JLabel, ImageIcon, JTextField, the Swing buttons, JTabbedPane, JScrollPane, JList, JComboBox · Servlets — life cycle, using Tomcat, simple servlet, Servlet API, javax.servlet package, reading servlet parameters, javax.servlet.http package, handling HTTP requests and responses.
> **Sources:** `Unit-5 part-1.pdf` (Swings), `Swings programs.pdf`, `Servlet notes.pdf`, `Cookies.pdf`, `HttpSessionInterface.pdf`, OOPJ Lab Manual (servlet programs). *(textbook)* = Herbert Schildt content where the notes are silent.

### 5.1 Introduction to Swing — JFC, AWT vs Swing, Hierarchy, Containers

<img src="images/oopj/swing_hierarchy.png" alt="Swing class hierarchy" width="380">

*Fig: Swing class hierarchy*

**Definition:** **Swing** is a package of **JFC (Java Foundation Classes)** — **`javax.swing`** — used to develop **lightweight, platform-independent GUIs**. JFC is an **extension of the original AWT**, developed in **pure Java**.

**Explanation:**
- **Why Swing:** AWT components depend on **native methods** (C functions / OS peers), so look and feel differs per OS (portability problems), and AWT components are **heavyweight** (more memory and processor time).
- **Features of JFC:** (1) components are **lightweight** (minimum resources); (2) **same look and feel on all platforms**; (3) **pluggable look and feel** — programmer can change the look and feel; (4) JFC **does not replace AWT** — it extends it, so AWT methods also apply. The "x" in `javax` means **extended package**.
- **Components and containers:** a **component** is an independent visual control (button, slider); a **container** holds a group of components. All containers are also components, giving a **containment hierarchy** whose top must be a **top-level container**.
- **JComponent** — base class of **all Swing components except top-level containers**; inherits AWT **Container and Component**; supports pluggable look and feel. Methods: `setBackground()`, `setForeground()`, `setFont()`, `setEnabled()`, `setToolTipText()`, `setVisible()`, `getWidth()`, `getHeight()`.
- **Two types of containers:** (1) **Top-level (root) containers — JFrame, JApplet, JWindow, JDialog** — not contained in any other container; these are **heavyweight** (they inherit AWT Component/Container). (2) **Lightweight containers** — inherit **JComponent**, e.g. **JPanel**, used to group related components.
- **Panes of a top-level container:** whenever a top-level container is created, **four sub-level containers are automatically created**: **Glass pane** (first pane, **very close to the monitor's screen**; components to be displayed in the **foreground**; `getGlassPane()`), **Root pane** (below the glass pane; components displayed in the **background**; `JRootPane`, `getRootPane()`), **Layered pane** (below the root pane; to take **several components as a group**; `JLayeredPane`, `getLayeredPane()`), **Content pane** (**bottom-most**; **individual components** are attached here; `getContentPane()` returns a Container). *(Remark: in the textbook, the JRootPane **contains** the glass pane and the layered pane, and the content pane lies inside the layered pane. The notes' "JGlass" is not a real class — the glass pane is a plain Component, usually a JPanel ⚠.)*
- **JFrame** — window with title bar and border: `JFrame jf = new JFrame("title");`; close behaviour via **`setDefaultCloseOperation()`** with `EXIT_ON_CLOSE` (ends application), `DISPOSE_ON_CLOSE` (closes and frees that frame only), `HIDE_ON_CLOSE` (default, hides), `DO_NOTHING_ON_CLOSE`. *(⚠ the notes give the same meaning for EXIT and DISPOSE — they differ as written here.)*
- **JApplet** — fundamental to Swing; **extends Applet**; applets that use Swing **must be subclasses of JApplet**. JApplet supports various **panes** (content, glass, root). Difference from Applet: do **not** call the applet's `add()` — call `add()` for the **content pane** obtained with **`Container getContentPane()`**.

| AWT | Swing |
|---|---|
| Package `java.awt` | Package `javax.swing` |
| **Heavyweight** | **Lightweight** |
| Look and feel is **OS based** | Look and feel is **OS independent** (pluggable) |
| Not pure Java (native peers) | **Pure Java** |
| Applets: web-browser support | Applets: plug-in required |
| No icons / tool tips | Supports **icons and tool tips** |
| Does not follow MVC | Follows **MVC (model-delegate)** |
| Fewer components | Rich set: JTabbedPane, JTable, JTree … |
| Default layout: Applet – Flow, Frame – Border | Default layout of content pane – Border |

(🔍 search: swing class hierarchy)

<img src="images/oopj/jframe_panes.png" alt="Panes of a JFrame" width="380">

*Fig: Panes of a JFrame*


**Exam tips:** write **JFC, lightweight, pluggable look and feel, javax.swing, JComponent, top-level vs lightweight containers, content pane**; always add the AWT vs Swing table.

### 5.2 JLabel and ImageIcon

**Definition:** **JLabel** is a Swing component used to **display text and/or an icon** (read-only; the user cannot edit it). **ImageIcon** is a class that **implements the `Icon` interface** and paints an icon from an image file (GIF, JPEG, PNG).

**Explanation:**
- **Constructors of JLabel:** `JLabel(String str)`, `JLabel(Icon i)`, `JLabel(String s, Icon i, int align)`.
- **Alignment constants:** `SwingConstants.LEFT, RIGHT, CENTER, LEADING, TRAILING`.
- **Icon** is an **interface**; the easiest way to obtain an icon is the **ImageIcon** class: `ImageIcon ii = new ImageIcon("pvp.JPG");`.
- **Important methods:** `Icon getIcon()`, `String getText()`, `void setIcon(Icon icon)`, `void setText(String s)`.
- ImageIcon methods *(textbook)*: `int getIconWidth()`, `int getIconHeight()`.
- Icons can also be used on buttons: `new JButton("PVPSIT", ii)`.

```java
// fragment
ImageIcon ii = new ImageIcon("java.png");
JLabel jl = new JLabel("Java", ii, JLabel.CENTER);   // text + icon
add(jl);
```

**Exam tips:** "Icon is an interface, ImageIcon implements Icon"; 3 constructors; get/set Text/Icon.

### 5.3 JTextField

**Definition:** **JTextField** is a Swing component that allows the user to **enter and edit one line of text**. It is a subclass of **JTextComponent**, which extends JComponent and provides functionality common to Swing text components.

**Explanation:**
- **Constructors:** `JTextField()`, `JTextField(int cols)`, `JTextField(String s, int cols)`, `JTextField(String s)` — `s` is the initial text, `cols` the width in columns.
- **Methods:** `getText()`, `setText(String)`, `setEditable(boolean)`.
- Pressing **Enter** generates an **ActionEvent** → handled by **ActionListener**; each key press also generates **KeyEvent**s; text changes can be tracked with a CaretListener/DocumentListener *(textbook)*.
- Related classes: **JPasswordField** (hides characters), **JTextArea** (multi-line).
- Teacher's example: label "Enter your name", `new JTextField("PVPSIT", 15)` with `jtf.addActionListener(this)`; in `actionPerformed()` the typed text is copied to another label.

**Exam tips:** 4 constructors; "Enter key → ActionEvent"; `getText()/setText()`. (Full form program in 5.4.)

### 5.4 The Swing Buttons — JButton, JToggleButton, JCheckBox, JRadioButton

<img src="images/oopj/u5_student_form.png" alt="Student registration form" width="380">

*Fig: Student registration form*

**Definition:** Swing buttons are subclasses of **`AbstractButton`**, which provides common features (text, icon, action command). The four Swing buttons are **JButton, JToggleButton, JCheckBox and JRadioButton**.

**Explanation:**
- **JButton** — **push button**; may have an **icon, a string or both**: `JButton(Icon i)`, `JButton(String s)`, `JButton(String s, Icon i)`. Click → **ActionEvent**; `ae.getActionCommand()` returns the button text.
- **JToggleButton** *(textbook)* — a **two-state button** (pressed/released) that **stays pressed** when clicked and releases on the next click; `isSelected()` tells the state. Generates ActionEvent and **ItemEvent**. It is the **super class of JCheckBox and JRadioButton**.
- **JCheckBox** — provides the functionality of a check box; a **concrete implementation of AbstractButton** whose **immediate super class is JToggleButton**, which provides support for **two-state buttons (true or false)**. Constructors: `JCheckBox(String s)`, `JCheckBox(String s, boolean state)`, `JCheckBox(Icon i)`, `JCheckBox(String s, Icon i, boolean state)` …; if `state` is true the check box is **initially selected**; state changed via `void setSelected(boolean state)`. Selecting/deselecting generates an **ItemEvent** → `itemStateChanged()`; `ie.getItem()` gives the check box.
- **JRadioButton** — immediate super class **JToggleButton**; concrete implementation of AbstractButton; same constructor pattern. Radio buttons must be **configured into a group** (**ButtonGroup**, default constructor) so **only one can be selected** at any time — pressing one **automatically deselects** the previously selected button: `ButtonGroup bg = new ButtonGroup(); bg.add(jrb);` (`void add(AbstractButton ab)`). Presses generate **action events** handled by `actionPerformed()`; `getActionCommand()` returns the button's text.
- Common methods (AbstractButton): `getText()`, `setText()`, `setIcon()`, `isSelected()`, `setSelected()`, `addActionListener()`, `addItemListener()`.

| Button | Super class | Event usually handled | Notes |
|---|---|---|---|
| JButton | AbstractButton | ActionEvent | push button |
| JToggleButton | AbstractButton | ActionEvent / ItemEvent | stays pressed (2 states) |
| JCheckBox | JToggleButton | ItemEvent | many can be selected |
| JRadioButton | JToggleButton | ActionEvent | one per **ButtonGroup** |

**Program — Swing form (JLabel, JTextField, JCheckBox, JRadioButton, JToggleButton, JButton):**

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

**Exam tips:** "AbstractButton → JButton, JToggleButton → JCheckBox, JRadioButton"; **ButtonGroup** for radio buttons; which event each button produces.

### 5.5 JTabbedPane

<img src="images/oopj/u5_tabs.png" alt="JTabbedPane" width="380">

*Fig: JTabbedPane*

**Definition:** **JTabbedPane** is a Swing container that manages a **set of components (usually JPanels) arranged as tabs**; only the component of the **selected tab is visible** at a time.

**Explanation:**
- Each tab has a **title** and a component; tabs are added with **`addTab(String title, Component comp)`**.
- Typical use: grouping related forms — e.g. tabs "Students", "Faculty", "Courses" in the teacher's program.
- Methods: `getSelectedIndex()`, `setSelectedIndex(int)`, `getTitleAt(int)`, `getTabCount()`.
- Selecting a tab generates a **ChangeEvent** → handled by **ChangeListener** (`stateChanged()`, package `javax.swing.event`).
- Tab placement can be changed: `new JTabbedPane(JTabbedPane.BOTTOM)`.
- **Steps:** create JTabbedPane → create a JPanel for each tab and add components → `addTab()` → add the tabbed pane to the frame.

**Exam tips:** `addTab(title, component)`; ChangeListener; "only one tab visible at a time". (Program in 5.8.)

### 5.6 JScrollPane

**Definition:** **JScrollPane** is a lightweight container that provides a **scrollable view of another component**; horizontal and vertical **scroll bars appear automatically** when the component is larger than the viewing area.

**Explanation:**
- Constructor: **`JScrollPane(Component comp)`** — `comp` is the component to be scrolled (JTextArea, JList, JTable, image label).
- The scrolled component is placed in a **viewport**; the pane handles scrolling **automatically** (no event code needed).
- Scroll-bar policy constants *(textbook)*: `HORIZONTAL_SCROLLBAR_AS_NEEDED / ALWAYS / NEVER`, `VERTICAL_SCROLLBAR_AS_NEEDED / ALWAYS / NEVER` — `new JScrollPane(ta, vPolicy, hPolicy)`.
- Teacher's program: `JTextArea ta = new JTextArea(); JScrollPane sp = new JScrollPane(ta); f.add(sp);`.
- JList and JTextArea do **not scroll by themselves** — wrap them in a JScrollPane.

**Exam tips:** "scroll bars added automatically, viewport, `new JScrollPane(component)`"; scrollbar policy constants.

### 5.7 JList

**Definition:** **JList** is a Swing component that **displays a list of items** and allows the user to **select one or more items**.

**Explanation:**
- **Constructors:** `JList()`, `JList(Object arr[])`, `JList(Vector v)` (generic `JList<E>` from Java 7).
- **Methods:** `getSelectedIndex()` (index of selected item), `getSelectedValue()` (selected item), `getSelectedIndices()` (array of indices), `getSelectedValues()` (array of items — *⚠ deprecated, use `getSelectedValuesList()`*), `setSelectionMode()`, `setVisibleRowCount()`.
- Selection modes *(textbook)*: `ListSelectionModel.SINGLE_SELECTION`, `SINGLE_INTERVAL_SELECTION`, `MULTIPLE_INTERVAL_SELECTION` (default).
- JList generates **ListSelectionEvent** → handled by **ListSelectionListener** with method **`valueChanged(ListSelectionEvent)`**; package **`javax.swing.event`**.
- JList does not scroll automatically → put it in a **JScrollPane**.

**Exam tips:** constructors, `getSelectedValue()`, **ListSelectionListener / valueChanged()**, javax.swing.event.

### 5.8 JComboBox

<img src="images/oopj/u5_jlist_jcombo.png" alt="JList and JComboBox" width="380">

*Fig: JList and JComboBox*

**Definition:** **JComboBox** is a Swing component that provides a **combination of a text field and a drop-down list**. It normally displays **one entry**, and the drop-down list lets the user select a different entry.

**Explanation:**
- JComboBox **extends JComponent**; besides picking from the list, you can also **type your selection into the text field** (when editable).
- **Constructors:** `JComboBox()`, `JComboBox(Vector v)` (v = vector that initializes the combo box); also `JComboBox(Object items[])` (teacher's example: `new JComboBox(cities)`).
- Items are added with **`addItem(Object obj)`**; `getSelectedItem()`, `getSelectedIndex()`, `removeItem()`.
- By default a combo box is **read-only** (user picks from fixed options); **`setEditable(true)`** lets the user type his own option.
- Selection generates **ItemEvent** (handled by **ItemListener** `itemStateChanged()`) and **ActionEvent**.
- **JList vs JComboBox:** JList shows many items and allows multiple selection; JComboBox shows one item at a time, single selection, can be editable.

**Program — JTabbedPane with JList (in JScrollPane) and JComboBox:**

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
*(Lambda `e -> …` is short for an anonymous listener class; the teacher's notes use `implements ItemListener` / `ListSelectionListener` — both are correct.)*

**Exam tips:** `addItem()`, `setEditable(true)`, `getSelectedItem()`, ItemListener; difference from JList.

### 5.9 Servlets — Introduction and How a Servlet Works

<img src="images/oopj/u5_servlet_architecture.png" alt="Servlet architecture" width="380">

*Fig: Servlet architecture*

**Definition:** **Servlet technology is used to create web applications.** A **servlet** is a Java program that **runs on the web server (inside a web container)** and builds **dynamic web pages** in response to client requests.

**Explanation:**
- **Web applications** are helper applications that reside at the **web server** and build **dynamic web pages** (e.g. a page that **randomly chooses a picture** to display, or displays the **current time**). Servlet technology **uses the Java language** to create web applications.
- Because servlets use Java, web applications are **secure and robust**.
- **CGI (Common Gateway Interface)** was used before servlets. **How CGI works:** user clicks a link with the URL of a **dynamic page** → the URL decides which CGI program to execute → the web server runs the CGI program in a **separate OS shell** (OS environment + process) → the CGI response is sent to the web server, which wraps it in an **HTTP response** for the browser.
- **Drawbacks of CGI:** **high response time** (each program runs in its own OS shell), **not always secure or object-oriented**, **platform dependent**. So **Sun Microsystems developed Servlet** as a solution over traditional CGI.
- **Advantages of servlets:** **less response time** because **each request runs in a separate thread** (not a process), **robust and object-oriented**, **platform independent**.
- **Web container (servlet container)** — e.g. **Apache Tomcat** — manages servlet execution: it **instantiates** the servlet, **creates a new thread for each request**, passes request and response objects, and manages the **life cycle**. Servlets **do not have `main()`**.

| CGI | Servlet |
|---|---|
| New **process** per request | New **thread** per request |
| High response time, heavy load | Less response time |
| Platform dependent (C, Perl …) | Platform independent (Java) |
| Not object-oriented, less secure | Object-oriented, secure, robust |

(🔍 search: servlet architecture request response diagram)

<img src="images/oopj/cgi_processes.png" alt="CGI – one process per request" width="380">

*Fig: CGI – one process per request*

<img src="images/oopj/servlet_threads.png" alt="Servlet – one thread per request" width="380">

*Fig: Servlet – one thread per request*


**How a servlet application works (request–response flow):**
1. User sends a request for a servlet by clicking a link that has the **URL of the servlet**.
2. The container finds the servlet using the **deployment descriptor** and creates two objects: **HttpServletRequest** and **HttpServletResponse**.
3. The container creates or allocates a **thread** for the request and calls the servlet's **`service()`** method, passing request and response as arguments.
4. `service()` decides which method — **`doGet()` or `doPost()`** — to call, based on the HTTP request method sent by the client.
5. The servlet uses the **response object** to write the response back to the client.
6. After `service()` completes, the **thread dies** and the request/response objects become eligible for **garbage collection**.

(🔍 search: how servlet works request response container thread diagram)

**Exam tips:** "web container, thread per request, no main(), dynamic pages"; CGI vs Servlet table; 6-step flow.

### 5.10 Servlet Life Cycle

<img src="images/oopj/servlet_life_cycle.png" alt="Servlet life cycle" width="380">

*Fig: Servlet life cycle*

**Definition:** The **servlet life cycle** is the sequence of stages from loading to destruction of a servlet, **controlled by the web container** through the methods **`init()`, `service()` and `destroy()`**.

**Steps:**
1. **Loading servlet class** — the class is loaded when the **first request** for the servlet is received by the web container.
2. **Servlet instance creation** — the container creates the instance; it is created **only once** in the life cycle.
3. **Call to `init()`** — called **once** to initialise the servlet: `public void init(ServletConfig config) throws ServletException`.
4. **Call to `service()`** — called **each time a request** is received; it calls `doGet()` / `doPost()` according to the HTTP request type: `public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException`.
5. **Call to `destroy()`** — called **once** before the servlet instance is removed, giving it a chance for **cleanup** (close connections, release resources).

**Explanation:**
- `init()` and `destroy()` run **once**; `service()` runs **many times** (once per request, each in its own thread).
- The servlet stays in the **Ready** state between requests (one instance serves all requests).
- Life-cycle methods are declared in the **`javax.servlet.Servlet`** interface.

(🔍 search: servlet life cycle diagram)

**Exam tips:** write the **5 stages** with method signatures; "init/destroy once, service per request"; draw the Ready-state diagram.

### 5.11 Using Tomcat — Steps to Create and Deploy a Servlet

<img src="images/oopj/tomcat_directory_structure.png" alt="Tomcat directory structure" width="380">

*Fig: Tomcat directory structure*

**Definition:** **Apache Tomcat** is an **open-source web server and servlet container** used for testing and running **servlets and JSP**.

**Steps to create a servlet application using Tomcat** (notes list **5 steps**, common for all web servers; step 6 = running it):
1. **Create the directory structure** inside `Apache-Tomcat\webapps` — `First/` (project) → `WEB-INF/` → `classes/` (servlet `.class` files) and `web.xml`; HTML and static files (images, CSS) go directly in the project folder.
2. **Create the servlet** — a class extending `HttpServlet` (see 5.12).
3. **Compile the servlet** — a JAR file is required — in Apache Tomcat, **`servlet-api.jar`**. Steps: **set the class path** / paste `servlet-api.jar` into `Java\jdk\jre\lib\ext` (notes) or use `javac -cp servlet-api.jar MyServlet.java`; then copy the `.class` file to `WEB-INF/classes`.
4. **Create the deployment descriptor (`web.xml`)** — **Deployment Descriptor (DD)** is an **XML document used by the web container to run servlets and JSP pages**; purposes: **mapping URL to servlet class**, **initializing parameters**, **defining error page**, **security roles**, **declaring tag libraries**. Kept under **WEB-INF**. (From Tomcat 7 / Servlet 3.0 the annotation **`@WebServlet("/hello")`** can replace web.xml.)
5. **Start the server and deploy** — run **`startup.bat`** in `Tomcat\bin` (first time: set **`JAVA_HOME`** environment variable to the JDK path).
6. **Run** — open the browser at **`http://localhost:8080/First/hello`** (8080 = Tomcat's default port).

(🔍 search: tomcat servlet directory structure web-inf classes)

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


*(Remark: Tomcat 10+ uses the package names `jakarta.servlet.*` instead of `javax.servlet.*`; the syllabus and notes use `javax.servlet`.)*

**Exam tips:** directory structure **webapps → app → WEB-INF → classes + web.xml**; `<servlet>` and `<servlet-mapping>` tags; servlet-api.jar, startup.bat, port 8080.

### 5.12 A Simple Servlet

**Definition:** A **simple servlet** is a class that **extends `HttpServlet`** and overrides **`doGet()`** to send an HTML response to the browser.

**Explanation:**
- There are **three ways** to create a servlet: implement the **Servlet** interface, extend **GenericServlet**, or extend **HttpServlet** (most common).
- HttpServlet already defines `service()`; our class **should not override `service()`** — it overrides only `doGet()` or `doPost()`. **By default a request is a GET request.**
- `response.setContentType("text/html")` sets the **MIME type**; `response.getWriter()` returns a **PrintWriter** to write HTML to the client.
- Imports: `javax.servlet.*`, `javax.servlet.http.*`, `java.io.*`.

**Program — HelloServlet:**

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

**Output** (`http://localhost:8080/First/hello`): browser shows **Hello Readers** and the current date/time.


*⚠ Notes corrections:* the notes' MyServlet is written as `public MyServlet extends HttpServlet` (missing **`class`**), uses `HttpServletResposne` (spelling), and `doGet()` throws only ServletException although `getWriter()` throws **IOException** — corrected above. The URL is `http://localhost:8080/...` (notes: `http:localhost`).

**Exam tips:** 3 ways to create a servlet; `setContentType()`, `getWriter()`; don't override service() in HttpServlet.

### 5.13 The Servlet API and the javax.servlet Package

<img src="images/oopj/u5_servlet_api.png" alt="Servlet API hierarchy" width="380">

*Fig: Servlet API hierarchy*

**Definition:** The **Servlet API** consists of two packages that contain the classes and interfaces required to build servlets: **`javax.servlet`** (protocol-independent) and **`javax.servlet.http`** (HTTP-specific).

**Explanation:**
- **`Servlet`** interface — declares life-cycle methods `init()`, `service()`, `destroy()`, plus `getServletConfig()`, `getServletInfo()`. All servlets implement it (directly or indirectly).
- **`ServletConfig`** — lets the servlet read its **initialisation parameters** (`getInitParameter()`) and get the ServletContext.
- **`ServletContext`** — information about the **whole web application/environment**, shared by all servlets; created by the container (`getServletContext()`); `getRequestDispatcher(url)` gives a **RequestDispatcher** whose `forward(req, res)` passes the request to another servlet (**servlet–servlet communication** in the notes).
- **`ServletRequest`** — reads data from the client: **`getParameter()`**, `getParameterNames()`, `getParameterValues()`, `getRemoteAddr()`.
- **`ServletResponse`** — writes data to the client: **`getWriter()`**, `getOutputStream()`, `setContentType()`.
- **`GenericServlet`** (abstract class) — implements Servlet and ServletConfig; we only override `service()` (lab manual's DateSrv extends GenericServlet).
- Other classes: **`ServletInputStream`**, **`ServletOutputStream`**, `ServletRequestWrapper`, `ServletResponseWrapper`, **`ServletException`**, `UnavailableException`; events/listeners: `ServletContextListener`, `ServletContextEvent`, `ServletRequestEvent`.

| javax.servlet interfaces | javax.servlet classes |
|---|---|
| Servlet | GenericServlet *(textbook)* |
| ServletConfig | ServletInputStream |
| ServletContext | ServletOutputStream |
| ServletRequest | ServletRequestWrapper |
| ServletResponse | ServletResponseWrapper |
| ServletContextListener | ServletException *(textbook)* |
| RequestDispatcher *(textbook)* | ServletContextEvent, ServletRequestEvent |

**Exam tips:** name both packages; 5 interfaces + 4 classes; explain ServletConfig vs ServletContext in one line each.

### 5.14 Reading Servlet Parameters

**Definition:** **Servlet parameters** are the **name–value pairs** sent by the client (from an HTML form or the URL query string). The servlet reads them with **`request.getParameter("name")`**.

**Explanation:**
- The `name` attribute of each HTML input (`<input name="uname">`) becomes the **parameter name**.
- **`String getParameter(String name)`** — value of one parameter (null if absent).
- **`Enumeration<String> getParameterNames()`** — names of all parameters *(textbook)*.
- **`String[] getParameterValues(String name)`** — all values of a parameter (check boxes, multi-select).
- For GET the parameters travel in the **URL** (`?uname=ravi&pass=java123`); for POST they travel in the **request body**.
- The form's **`action`** attribute gives the servlet's URL pattern; **`method`** = GET or POST.

```html
<html><body>
  <form action="login" method="post">
    Name: <input type="text" name="uname">
    Password: <input type="password" name="pass">
    <input type="submit" value="Login">
  </form>
</body></html>
```

**Program — LoginServlet reading parameters:**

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

**Output:** submitting `Ravi` / `java123` shows **Welcome Ravi**; a wrong password shows **Invalid password, Ravi**. (Map `/login` to LoginServlet in web.xml.)

**Exam tips:** `getParameter()`, `getParameterNames()`, `getParameterValues()`; form `action`/`method`/`name` attributes.

### 5.15 The javax.servlet.http Package

**Definition:** **`javax.servlet.http`** contains the interfaces and classes used to build **HTTP servlets** — servlets that handle HTTP requests and responses, cookies and sessions.

**Explanation:**
- **`HttpServlet`** (abstract class) — extends GenericServlet; its `service()` dispatches to **`doGet()`, `doPost()`, `doPut()`, `doDelete()`, `doHead()`, `doOptions()`, `doTrace()`**.
- **`HttpServletRequest`** (interface) — extends ServletRequest; adds `getCookies()`, **`getSession()`**, `getHeader()`, `getMethod()`, `getQueryString()`, `getRequestURI()`.
- **`HttpServletResponse`** (interface) — extends ServletResponse; adds **`addCookie()`**, `sendRedirect()`, `setHeader()`, `sendError()`, status codes (`SC_OK` = 200, `SC_NOT_FOUND` = 404).
- **`HttpSession`** (interface) — stores **per-user data on the server** across requests (5.18).
- **`Cookie`** (class) — small piece of information stored on the client (5.17).
- Other members *(textbook)*: `HttpSessionListener`, `HttpSessionBindingListener`, `HttpSessionEvent`, `HttpSessionBindingEvent`.

| javax.servlet.http interfaces | javax.servlet.http classes |
|---|---|
| HttpServletRequest | HttpServlet |
| HttpServletResponse | Cookie |
| HttpSession | HttpSessionEvent |
| HttpSessionListener | HttpSessionBindingEvent |
| HttpSessionBindingListener | HttpServletRequestWrapper / ResponseWrapper |

**Exam tips:** HttpServlet + doXxx methods; methods added by HttpServletRequest/Response; name Cookie & HttpSession.

### 5.16 Handling HTTP Requests and Responses — doGet() and doPost()

<img src="images/oopj/u5_get_post.png" alt="GET and POST" width="380">

*Fig: GET and POST*

**Definition:** An HTTP servlet handles client requests by overriding **`doGet()`** (for **GET** requests) and/or **`doPost()`** (for **POST** requests); the container's `service()` method calls the right one based on the request method.

**Explanation:**
- Signature: `protected void doGet(HttpServletRequest req, HttpServletResponse res) throws ServletException, IOException` (same for doPost).
- **GET** — default method (links, typed URLs, forms without method); data is appended to the URL.
- **POST** — form with `method="post"`; data sent **in the request body** ("invisible submission, at the background" — teacher's notes).
- **Response handling:** set content type → get PrintWriter → write HTML → close. Other response features: `sendRedirect(url)`, headers, status codes.
- A servlet can support both by calling one method from the other (LoginServlet in 5.14).

| GET | POST |
|---|---|
| Data appended to **URL** (query string) | Data sent in **request body** |
| Visible in address bar – less secure | Not visible – more secure |
| Limited data length (URL limit) | No practical size limit |
| Can be bookmarked / cached | Not bookmarked / cached |
| Used to **fetch** data | Used to **submit/update** data |
| Handled by `doGet()` – default | Handled by `doPost()` |

**Exam tips:** draw the GET vs POST table; signatures with both exceptions; "service() dispatches to doGet/doPost".

### 5.17 Session Tracking with Cookies

**Definition:** **Cookies are text files stored on the client computer** and kept for various information-tracking purposes. Java servlets transparently support HTTP cookies through the **`javax.servlet.http.Cookie`** class.

**Explanation:**
- **Why session tracking:** HTTP is **stateless** — each request is independent, so the server needs cookies/sessions to recognise a returning user.
- **Three steps to identify returning users:** (1) server script **sends a set of cookies** to the browser (name, age, id …); (2) **browser stores** them on the local machine; (3) next time the browser **sends the cookies back** with each request and the server uses them to identify the user.
- Cookies are set in the **HTTP header** — `Set-Cookie: name=xyz; expires=...; path=/; domain=...` — the **Set-Cookie** header contains a **name–value pair, a GMT date, a path and a domain**; name and value are **URL encoded**; **expires** tells the browser to **"forget"** the cookie after that date. If the browser stores cookies, it **resends** the cookie (in the `Cookie:` header) to any page matching the cookie's **path and domain**.
- **Creating & sending:** `Cookie c = new Cookie("name", value); c.setMaxAge(60*60*24); response.addCookie(c);`
- **Reading:** `Cookie[] cookies = request.getCookies();` then loop with `getName()` and `getValue()`.
- **Methods:** `setDomain()/getDomain()`, **`setMaxAge(int seconds)`/`getMaxAge()`** (seconds before the cookie expires; if not set, the cookie lasts **only for the current session**; `getMaxAge()` default **−1** → persists until browser shutdown; 0 deletes it), `getName()` (cannot change after creation), `setValue()/getValue()`, `setPath()/getPath()`.

(🔍 search: cookie working in servlet diagram (server sends Set-Cookie, browser returns Cookie header))


**Program — set and read a cookie:**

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

**Output:** first request `…/cookie?user=Ravi` → `No cookies found (first visit)`; next request → `Name: user, Value: Ravi`.

**Exam tips:** "stored on client, Set-Cookie header, addCookie(), getCookies(), setMaxAge()"; 3 steps of identifying users.

### 5.18 Session Tracking with HttpSession

**Definition:** The **HttpSession interface** provides a way to **identify a user across more than one page request or visit to a website** and to **store information about that user** on the **server**.

**Explanation:**
- Obtained with **`HttpSession session = request.getSession();`** (associates a **new session** with the request **if one does not already exist**; same as `getSession(true)`). The container identifies the session by a **session ID** (usually sent in the `JSESSIONID` cookie or by URL rewriting).
- **`setAttribute(name, value)` / `getAttribute(name)`** — store and read objects bound to the session; `removeAttribute()`.
- `getAttributeNames()` — Enumeration of all attribute names.
- `getCreationTime()` / `getLastAccessedTime()` — time in **milliseconds since 1 Jan 1970 GMT**.
- `getId()` — unique session identifier; `isNew()` — true if the client has not yet joined the session.
- `getMaxInactiveInterval()` — **maximum time interval, in seconds**, that the servlet container keeps the session open **between client accesses**; `setMaxInactiveInterval(int sec)` sets it; **`invalidate()`** — ends the session (logout).
- In JSP the `session` object is available automatically (see Beyond syllabus).

| Cookies | HttpSession |
|---|---|
| Data stored on **client** (browser) | Data stored on **server** |
| Stores only **String** values | Stores any **Object** |
| Less secure (user can view/delete) | More secure |
| Size limit (~4 KB per cookie) | No fixed limit (server memory) |
| Works even after browser restart (with `setMaxAge`) | Ends on timeout / `invalidate()` |
| `Cookie` class, `addCookie()`, `getCookies()` | `getSession()`, `setAttribute()`, `getAttribute()` |

(🔍 search: httpsession working in servlet diagram (session id, server-side session object))


**Program — visit counter using HttpSession:**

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

**Output:** first request → `Welcome … Number of visits: 1`; refreshing → `Welcome back … Number of visits: 2`.

**Exam tips:** "server side, session ID, getSession(), setAttribute/getAttribute, invalidate()"; Cookies vs HttpSession table.

#### 2-mark quick hits — Unit 5
- **JFC?** → Java Foundation Classes — pure-Java extension of AWT; Swing is one package of JFC.
- **Lightweight component?** → Drawn in pure Java without an OS peer (all JComponents).
- **Top-level containers?** → JFrame, JApplet, JWindow, JDialog.
- **ImageIcon?** → Class implementing the Icon interface; paints an image used by JLabel/JButton.
- **ButtonGroup?** → Groups JRadioButtons so only one is selected.
- **JToggleButton?** → Two-state button that stays pressed; super class of JCheckBox and JRadioButton.
- **JScrollPane?** → Container giving a scrollable view of a component.
- **JList event?** → ListSelectionEvent → ListSelectionListener.valueChanged().
- **Servlet?** → Java program running in a web container that generates dynamic web content.
- **Servlet life-cycle methods?** → init(), service(), destroy().
- **web.xml?** → Deployment descriptor mapping URL patterns to servlet classes.
- **getParameter()?** → Returns the value of a request parameter by name.
- **Cookie?** → Small text data stored on the client to identify returning users.
- **HttpSession?** → Server-side object that tracks one user across many requests.

### Beyond syllabus (brief)

These topics appear in the teacher's notes but are **not listed in the PC303CS syllabus** — read once, low priority.

- **SQL / MySQL basics** (`SQL and MySQL Notes.pdf`, JDBC notes pp.2–4): `CREATE DATABASE`, `DROP DATABASE`, `CREATE TABLE … PRIMARY KEY`, `DROP TABLE`, `INSERT INTO … VALUES`, `SELECT … FROM … WHERE` (`=`, `!=`, `<`, `>`, `BETWEEN`, `LIKE '%Zara%'`), `UPDATE … SET … WHERE`, `DELETE FROM … WHERE`.
- **JDBC transaction management** (JDBC notes p.8): a **transaction** is a single unit of work with **ACID** properties (Atomicity, Consistency, Isolation, Durability). `Connection` methods: **`setAutoCommit(false)`** (default true), **`commit()`**, **`rollback()`**; faster because the database is hit only at commit.
- **Extra Swing controls** (`Swings programs.pdf`): JTextArea, JPanel, JPasswordField, JProgressBar, **JSlider/JSpinner** (ChangeListener), **JTable** (rows/columns, ListSelectionListener), **JTree** (TreeSelectionListener), JMenuBar/JMenu/JMenuItem, JOptionPane (`showMessageDialog()`), JSplitPane, JToolBar.
- **JSP session directive** (Servlet notes p.22): JSP has session tracking enabled by default; disable with `<%@ page session="false" %>`; the implicit `session` object needs no `getSession()`.
- **Servlet–servlet communication & annotations** (Servlet notes pp.15–22): `getServletContext().getRequestDispatcher("/we").forward(req, res)`; `@WebServlet(urlPatterns={"/hello","/welcome"})` replaces web.xml mapping (Tomcat 7+).

---

## Unit 1 — OOP Concepts, Java Basics, Inheritance, Polymorphism

### OOP Principles

<img src="images/oopj/u1_oop_pillars.png" alt="Four principles of OOP" width="380">

*Fig: Four principles of OOP*

**Def:** **OOP (Object-Oriented Programming)** is a programming paradigm in which every program follows the concept of **object** — i.e. a way of writing programs **based on the object concept**; core concepts are **Encapsulation, Inheritance, Polymorphism, Abstraction**.
- **Encapsulation**: process of **combining data and code into a single unit** (object/class); data = **variables**, code = **methods**; Java implements it with the **class** concept.
- **Inheritance**: process of **acquiring properties and behaviours from one object to another object or one class to another class**; provider = **parent/base/super class**, receiver = **child/derived/sub class**; the base class **never receives** properties from the derived class; keyword **`extends`**.
- **Polymorphism**: process of **defining the same method with different implementation** (multiple methods with different behaviours); done by **method overloading** (same name, different parameters) and **method overriding** (same name, same parameters).
- **Abstraction**: **hiding the internal details and showing only essential functionality**; the actual implementation is not shown to the end user (e.g. driving a car without knowing how the wheel, brake or music system works).

### Benefits of OOP
- Programs built from **standard working modules** that communicate with one another → saves **development time**, higher **productivity**; program broken into **bit-sized problems** (one object at a time); easy to **partition the work** based on objects.
- **Data hiding** builds **secure programs**; **inheritance** eliminates **redundant code** and extends existing classes.
- **Better quality** software and **lesser maintenance cost**; systems **easily upgraded** from small to large; **multiple instances** of objects co-exist **without interference**; objects in the **problem domain map** to program objects; **message passing** makes interface descriptions simpler; **data-centered design** captures more model details.

### Java Buzzwords
**Def:** Java has many advanced features; the list of **key features** listed by the Java team is known as **Java Buzzwords** (11).
- **Simple** (syntax follows C, OOP like C++; pointers, operator overloading, structures, unions removed; garbage collector), **Secure** (no pointers; applets can't access other parts of the computer → no viruses/unauthorized access), **Portable** (runs on any computer or OS).
- **Object-oriented** (pure OOP language — everything is an object; primitives as objects via **wrapper classes**), **Robust** (strong memory management — garbage collector, strictly typed, exception handling), **Architecture-neutral (or) Platform Independent** (**JVM**; "write once; run anywhere, any time, forever").
- **Multi-threaded** (multiple operations simultaneously), **Interpreted** (compiled to intermediate **bytecode**, interpreted to machine code), **High performance** (JVM, interpretation, simplicity), **Distributed** (TCP/IP, **RMI** — invoke methods across a network), **Dynamic** (bytecode dynamically updated on a running system; dynamic memory allocation and deallocation).

### Bytecode & Execution Process ★

<img src="images/oopj/u1_execution.png" alt="Compilation and execution of a Java program" width="380">

*Fig: Compilation and execution of a Java program*

<img src="images/oopj/u1_jdk_jre_jvm.png" alt="JDK, JRE and JVM" width="380">

*Fig: JDK, JRE and JVM*

**Def:** **Bytecode** is the intermediate code produced when the **Java compiler (`javac`)** converts source code; the **JVM** interprets it into native machine code.
- **3 steps**: create source code (**`.java`**) → compile with **`javac Simple.java`** → run the **`.class`** file with **`java Simple`**.
- JVM exists for each OS, so the same bytecode runs anywhere → **platform independent**; **JDK** = JRE + tools (`javac`), **JRE** = JVM + libraries *(JDK/JRE terms: textbook, asked in question bank)*.
- `main()` is **static** so the JVM calls it **without an object**. (🔍 search: java compilation and execution process jvm)

### Applet and Application Program
**Def:** **Applet** = special type of program **embedded in the webpage** to generate the **dynamic content**; runs inside the **browser** at **client side**. **Application** = stand-alone program with `public static void main(String args[])`, e.g. `class Simple` printing "Hello Java".
- Applet advantages: works at client side so **less response time**, **secured**, executed by browsers on many platforms (Linux, Windows, Mac OS); drawback: **plugin is required at client browser**.
- **Execution process (3 steps):** create source code (`.java`) → compile with **`javac`** → run the `.class` file with **`java`**.

### Data Types, Variables, Arrays

<img src="images/oopj/u1_data_types.png" alt="Data types in Java" width="380">

*Fig: Data types in Java*

**Def:** A **data type** is a category of data stored in variables; a **variable** is a **named memory location used to store a data value** (a container); an **array** is a **collection of similar data values with a single name**, accessed by **index** (from 0 to size-1).
- **Primitive** (built-in; specify type of value and **memory size**: `byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`) and **Non-primitive** (**reference / user-created** types, default value **null**: String, Array, List, Queue, Stack, Class, Interface).
- Variables: **Local** (inside a method/block), **Instance** (member/global; inside class, outside methods; separate copy per object), **Static** (class variable; one copy per class, accessed by class name), **Final** (initialized once, acts as **constant**).
- Arrays are **objects created dynamically using `new`**: **One Dimensional** `int a[] = new int[5];` / `int list[] = {10, 20, 30};` and **Multi Dimensional** (arrays of arrays) `int m[][] = new int[3][3];`; bad index → **ArrayIndexOutOfBoundsException**.

### Operators, Expressions, Control Statements ★

<img src="images/oopj/u1_loops.png" alt="Flowcharts of while, do-while and for" width="380">

*Fig: Flowcharts of while, do-while and for*

**Def:** An **operator** is a **symbol used to perform arithmetic and logical operations**; an **expression** is a **collection of operators and operands that represents a specific value** (operands = values on which operators perform the task).
- Types: **Arithmetic**, **Relational (or) Comparison** (result TRUE/FALSE), **Logical** (combine conditions), **Assignment** (Rvalue → Lvalue), **Bitwise** (bit-level), **Conditional / ternary** (`Condition ? TRUE Part : FALSE Part`).
- **Precedence** decides which operator is evaluated first (`10 + 4 * 2` = 18); **associativity** decides order for equal precedence (assignment R→L) *(precedence detail: textbook, asked in question bank)*.
- **Control statements** change the default **sequential** execution flow. **Selection**: `if`, `if-else`, **nested if**, **if-else if**, `switch`; **Iterative (loops)**: `while` (**entry control**), `do-while` (**exit control**), `for`, **for-each** (**enhanced for**, Java 5.0); **Jump**: `break`, `continue`, `return`.

### Type Casting & Type Conversion ★

<img src="images/oopj/u1_widening.png" alt="Widening and narrowing" width="380">

*Fig: Widening and narrowing*

**Def:** **Type casting** — programmer converts a data type into another using the **casting operator** during program design; destination may be **smaller** → **narrowing conversion**. **Type conversion** — **compiler** converts **automatically** at compile time; destination cannot be smaller → **widening conversion**; only for **compatible** types.
- Casting syntax: `destination_datatype = (target_datatype) variable;` e.g. `int i = (int) 9.7; // 9`.
- Conversion: `int x = 30; float y = x;` (no data loss); order `byte→short→int→long→float→double`.
- Casting applies to **compatible and incompatible** types and needs the **casting operator `()`**; conversion only to **compatible** types, no operator. Casting is **more efficient and reliable**, often used in coding; byte/short/char are promoted to `int` in expressions.

### Classes, Objects, Methods, Constructors ★

<img src="images/oopj/u1_class_object.png" alt="Class and its objects" width="380">

*Fig: Class and its objects*

**Def:** A **class** is a **template/blueprint** that describes the behaviour/state that objects of its type support (a blueprint from which individual objects are created); an **object** is an **instance of a class** that has **states and behaviours** (dog: colour, name, breed / barking, wagging tail, eating). Creating an object has **3 steps**: **declaration**, **instantiation** (`new`), **initialization** (constructor call).
- **Constructor** **initializes an object when it is created**: same name as class, **no explicit return type**; at least one constructor is invoked for every new object; types: **no-argument** and **parameterized**; if none is written the compiler builds a **default constructor** (initializes member variables to zero).
- **Method**: a **block of statements under a name that executes only when it is called**; advantage **code re-usability**; must be declared inside a class — `returnType methodName(parameters) { }`; call must pass values for parameters and provide a receiver if it returns a value; **variable arguments** (`int... a`) allowed.
- **Instance initializer block** `{ }` runs before the constructor body; **constructor chaining** via `this()` / `super()` must be the **first statement** *(initializer blocks: from question bank)*.

### Access Control ★

<img src="images/oopj/u1_access.png" alt="Access modifiers" width="380">

*Fig: Access modifiers*

**Def:** **Access specifiers (access modifiers)** are used to **restrict the scope or accessibility** of a class, constructor, variable, method or data member; Java has **four**: **default (no modifier)**, **public**, **protected**, **private**.
- **public** – accessed **everywhere**; **private** – only **inside the same class**.
- **protected** – accessible to **every child class** (same package or other packages); **default** – within the **same package but not outside** the package.
- A top-level class **cannot be private** (allowed only for an inner class).
- Private data + public methods = **encapsulation**.

### `this` Keyword & Garbage Collection ★

<img src="images/oopj/u1_gc.png" alt="Garbage collection" width="380">

*Fig: Garbage collection*

**Def:** `this` is a **reference variable that refers to the current object** (current class instance). **Garbage collection** is the process of **reclaiming runtime unused memory automatically** (garbage = **unreferenced objects**); C uses `free()`, C++ `delete`, Java does it automatically.
- **6 uses of `this`**: refer current-class **instance variable**; invoke current-class **method**; **`this()`** invoke current-class **constructor** (first statement); pass as argument in **method call**; pass as argument in **constructor call**; **return** current instance.
- Object becomes unreferenced **by nulling the reference**, **assigning a reference to another**, or **anonymous object** (`new Employee();`).
- **Advantages of GC:** **memory efficient** (removes unreferenced objects from **heap memory**); done automatically by the **garbage collector (part of JVM)**.
- **`finalize()`** is invoked each time before an object is garbage collected (**cleanup processing**); **`gc()`** (in **System** and **Runtime** classes) invokes the GC; GC is a **daemon thread**.

### Overloading Methods & Constructors ★

<img src="images/oopj/u1_constructor_chain.png" alt="Constructor chaining with this( )" width="380">

*Fig: Constructor chaining with this( )*

**Def:** When a class has **two or more methods by the same name but different parameters**, it is known as **method overloading** (**compile-time / ad hoc polymorphism**); it makes the program **readable**.
- Parameters differ in **number**, **type** or **order**; **return type alone is not enough**.
- **Constructor overloading**: technique of having **more than one constructor with different parameter lists**, each performing a different task; the compiler differentiates them by the **number and types of parameters**, e.g. `Student(int id, String name)` and `Student(int id, String name, int age)`.

### `static` and `final` ★

<img src="images/oopj/u1_static.png" alt="Static variable shared by all objects" width="380">

*Fig: Static variable shared by all objects*

**Def:** The `static` keyword is used mainly for **memory management**; static members **belong to the class**, not objects; can be applied to **variable** (class variable), **method** (class method), **block**, **nested class**. `final` restricts the user.
- **static variable** refers to the **common property of all objects** (college name, company name); gets memory **only once in the class area at class loading**, shared by all objects (e.g. `college = "ITS"`, object **counter**) → **memory efficient**.
- **static method** – called without object; **restrictions**: cannot use non-static data/call non-static methods directly; **`this` and `super` cannot be used** in static context. **static block** – used to **initialize static data members**; runs once at class loading, before `main()`. **Why `main` static?** — no object needed, avoiding **extra memory allocation**.
- **final** with **variable** (create **constant**), with **method** (avoid **overriding**), with **class** (avoid **inheritance**).

### Nested & Inner Classes

<img src="images/oopj/u1_inner_classes.png" alt="Nested and inner classes" width="380">

*Fig: Nested and inner classes*

**Def:** A **nested class** is a class defined within another class; it **logically groups** classes used in one place → **increases encapsulation**, more **readable and maintainable** code. Its scope is **bounded by the enclosing class**; it is a member of the enclosing class (private, public, protected, default) and can access its **private members**.
- **Static nested class** (declared `static`; accessed as `OuterClass.StaticNestedClass`; can exist **without an outer object**; uses only static outer members directly) and **inner class** (non-static; object needs an outer object — `outerObject.new InnerClass()`; accesses all outer members).
- Special inner classes: **local inner class** (inside a method) and **anonymous inner class** (no name).

### String Class & Command-Line Arguments

<img src="images/oopj/u1_string_pool.png" alt="String pool and heap" width="380">

*Fig: String pool and heap*

**Def:** A **string** is a **sequence of characters surrounded by double quotations**; it is an **object of the built-in class `String`** (package **`java.lang`**, implements **Serializable, Comparable, CharSequence**); String objects are **immutable**. Two ways to create: **string literal** (`String s = "Java";`) and **String constructor** (`new String("Java")`).
- Methods: `length()`, `charAt()`, `concat()`, `equals()`, `compareTo()`, `substring()`, `indexOf()`, `toUpperCase()`, `trim()`.
- `==` compares **references**, `equals()` compares **content**.
- *⚠ Notes correction:* the notes say a String "can be extended … and modified"; in fact a `String` object is **immutable** — `concat()`/`+` create a **new** object (use `StringBuffer`/`StringBuilder` for a modifiable string).
- **Command-line argument**: information that **directly follows the program's name** on the command line when it is executed; **stored as strings in the String array passed to `main()`**: `java Sum 10 20`, received in `String args[]`; convert with `Integer.parseInt(args[0])`.

### Inheritance — Concept, Types, Member Access, `super`, `final` ★

<img src="images/oopj/u1_inheritance_types.png" alt="Types of inheritance" width="380">

*Fig: Types of inheritance*

<img src="images/oopj/u1_super.png" alt="this and super" width="380">

*Fig: this and super*

**Def:** **Inheritance** is the process of **acquiring the properties of one class to another class** (using the existing features of one class in another), using **`extends`**; gives **code re-usability**. A child acquires parent features, but a parent **never** acquires child features.
- **5 types**: **Simple (or) Single** (one child from one parent), **Multiple**, **Multi-Level** (child derives from an already derived class), **Hierarchical** (two or more children from one parent), **Hybrid**; Java **does not support multiple inheritance** with classes (a class extends only one class) — alternative is **interfaces**. (🔍 search: types of inheritance in java)
- **Member access rules**: child gets public/protected (and default in same package) members; **private members are not accessible** in the child.
- **`super`**: refer **parent data member** (same name), refer **parent method**, call **parent constructor** — the parent's default constructor runs automatically; a **parameterized** parent constructor must be called with `super(...)` as the **first statement**. **final class** cannot be extended.

### Polymorphism — Dynamic Binding, Method Overriding ★

<img src="images/oopj/u1_dynamic_dispatch.png" alt="Dynamic method dispatch" width="380">

*Fig: Dynamic method dispatch*

**Def:** **Method overriding** = **re-defining in the child class a method already defined in the parent class**; binding happens at **run time** (**late binding**) → also called **dynamic method dispatch**, **run-time** or **pure polymorphism**.
- **Ad hoc polymorphism** = same method, different implementations and **different arguments** (overloading); binding at **compile time**; **within the class only**. **Pure polymorphism** = same method, **same arguments**, different implementations (overriding); binding at **run time** based on the **object reference**; **in inheritance only**.
- Example: `Shape obj = new Rectangle(); obj.printArea();` → Rectangle's version is chosen at run time.
- Overriding lets the child **change the implementation** of an acquired method according to its requirement.
- **10 Rules**: static, final, private methods and constructors **cannot be overridden**; abstract method **must** be overridden; use `super` to call the overridden method; **return type must be same**; visibility may **increase, not decrease**; if parent method throws no exception, child can throw only **unchecked** exceptions; if the parent throws an exception, the child may throw the **same, a subclass exception, or none**. *(Textbook also allows a covariant return type.)*

| Overloading | Overriding |
|---|---|
| Same class, params **differ** | Parent–child, params **same** |
| Ad hoc / compile-time polymorphism | Pure / run-time polymorphism |
| **Early (compile-time)** binding | **Late (run-time)** binding |

### Abstract Classes & Methods ★

<img src="images/oopj/u1_abstract.png" alt="Abstract class and its subclasses" width="380">

*Fig: Abstract class and its subclasses*

**Def:** An **abstract class** is a class **created using the `abstract` keyword** (a class prefixed with `abstract`); it may contain **abstract methods** (methods without implementation) and **non-abstract methods** (methods with implementation).
- **Cannot be instantiated but can be referenced** (no object, but a **base reference** to a child instance): `Shape obj = new Rectangle();`.
- **8 Rules** (below + must use `abstract` keyword, may contain abstract and non-abstract methods):
- May be created **without any abstract method**; may contain **final** methods (cannot be overridden) and **static** methods (an abstract method cannot be static); may have a **constructor** (runs when child object is created).
- Child must **override every abstract method**, otherwise the child must itself be declared abstract.

#### 2-mark quick hits
- **Bytecode?** → Intermediate code produced by `javac`, interpreted by the JVM.
- **Why `main` static?** → JVM calls it without creating an object.
- **Type casting vs type conversion?** → Programmer, narrowing, cast operator vs compiler, automatic, widening.
- **Uses of `this`?** → Current instance variable, method, constructor (`this()`), argument, return current instance.
- **Pure polymorphism?** → Method overriding; binding at run time (late binding).
- **Garbage?** → Unreferenced objects; reclaimed automatically by the GC daemon thread.

---

## Unit 2 — Interfaces, Packages, Exception Handling, Multithreading

### Interfaces — Define, Implement, Extend ★

<img src="images/oopj/u2_interface_multiple.png" alt="Multiple inheritance using interfaces" width="380">

*Fig: Multiple inheritance using interfaces*

<img src="images/oopj/u2_interface_extends.png" alt="One interface extending another" width="380">

*Fig: One interface extending another*

**Def:** An **interface** is a **specification of method prototypes**. An interface contains **zero or more abstract methods**; all methods are **public, abstract by default** and its variables are by default **public static final**. Once an interface is written, any **third party vendor** can implement it.
- A programmer uses an **abstract class** when there are **some common features shared by all the objects**; writes an **interface** when **all the features have different implementations for different objects** (implementation left to **third party vendors**).
- **All the methods** of the interface should be implemented in its **implementation classes**; if any one method is not implemented, that class should be declared **abstract** (**partial implementation**, e.g. `abstract class Incomplete implements Callback`).
- We **cannot create an object** to an interface; we **can create a reference variable** to an interface.
- An interface **cannot implement** another interface; an interface **can extend** another interface (keyword **`extends`**) — the class must implement **all methods in the interface inheritance chain**, else compile-time error.
- A class **can implement multiple interfaces** (separated by commas) → **multiple inheritance**; implementing methods must be declared **public**.
- **Nested (member) interface**: an interface declared as a **member of a class or another interface**; may be public, private or protected; used outside with its **fully qualified name** (`A.NestedIF nif = new B();`).
- **Variables in interfaces**: an interface with only initialized variables imports **shared constants** into many classes (like `#define` in C/C++), e.g. `SharedConstants` (NO, YES, MAYBE …). **Applying interfaces**: `IntStack` interface with `push()`/`pop()` → fixed-size and growable stack implementations.
- Steps: `interface Printable { void print(); }` → `class Doc implements Printable, Showable` → define `public void print()` → `Printable p = new Doc(); p.print();`

| Classes | Interfaces |
|---|---|
| Have instance variables and methods with body | Have abstract methods and final constant variables |
| Inheritance with **`extends`** | Implemented with **`implements`** |
| Variables can have any access specifier | Variables must be **public static final** |
| Multiple inheritance **not possible** | Multiple inheritance **possible** |
| Keyword `class`; may or may not be abstract | Keyword `interface`; **fully abstract** |

### Packages — Define, Create, Access, Import ★

<img src="images/oopj/u2_package_tree.png" alt="Package folder structure" width="380">

*Fig: Package folder structure*

**Def:** **Packages are containers for classes** that are used to **keep the class name space compartmentalized**. A **package is a container of classes and interfaces**; it represents a **directory** that contains a **related group of classes and interfaces** (e.g. `import java.io.*;` — `java` is a directory, `io` a sub-directory, `*` = all its classes). **Use:** packages provide **re-usability**.
- **Advantages**: (1) **arrange related classes and interfaces into a group** (all I/O classes in `java.io`); (2) **hide** classes in a **separate sub directory** so **accidental deletion** will not take place; (3) classes of one package are **isolated** from another — same names allowed (`Date` in `java.util` and `java.sql`); (4) a group of packages is a **library** → **reusability**.
- **Types**: **Built-in packages** — `java.lang` (wrapper classes, String, Thread, System), `java.util` (Stack, Vector, Hashtable…), `java.io` (streams), `java.awt` (GUI; sub-package `java.awt.event`), `javax.swing` (**extended** package of awt), `java.net` (client–server), `java.applet`, `java.text` (DateFormat, NumberFormat), `java.sql` (databases); and **User-defined packages**.
- **Create**: the **first statement** must be **`package pack;`** (sub-package `package pack1.pack2;`); declare the class and members (except instance variables) **public**; compile **`javac -d . Addition.java`** — **`-d`** creates a separate directory (package), **`.`** = current directory.
- **Accessing a package** (3 ways): **import a single class** `import pack.Addition;`, **import the entire package** `import pack.*;`, or the **fully qualified name** `pack.Addition obj = new pack.Addition(10, 20);`
- **CLASSPATH**: an **environment variable** that tells the Java compiler **where to look for class files** when the package is in a different directory: `set classpath=e:\sub;.;%CLASSPATH%` (`.` = current dir, `%CLASSPATH%` = retain existing path).
- **Access protection**: **private** → within the class only (**CLASS SCOPE**); **public** → anywhere (**GLOBAL SCOPE**); **default** → within the same package only (**PACKAGE SCOPE**); **protected** → same package + **subclasses in a different package**.

### Exception Handling — Benefits & Classification

<img src="images/oopj/u2_exception_hierarchy.png" alt="Exception hierarchy" width="380">

*Fig: Exception hierarchy*

**Def:** An **exception** is an **object representing an abnormal condition** encountered while a program executes; without a handler it **terminates** the thread (e.g. `ArithmeticException: / by zero`).
- **Benefits**: program **responds** instead of terminating; separates **error-handling code**; exceptions **propagate** up the call stack to a handler.
- Hierarchy: `Throwable → Exception / Error`; `RuntimeException` ⊂ Exception. (🔍 search: java exception hierarchy)

| Checked | Unchecked |
|---|---|
| Checked at **compile time** | Occur at **run time** (`RuntimeException`) |
| Must be caught or declared with `throws` | Handling optional |
| `IOException`, `SQLException`, `ClassNotFoundException` | `ArithmeticException`, `NullPointerException`, `ArrayIndexOutOfBoundsException` |

### try, catch, throw, throws, finally, Rethrowing

<img src="images/oopj/u2_try_flow.png" alt="Flow of try, catch and finally" width="380">

*Fig: Flow of try, catch and finally*

<img src="images/oopj/u2_throw_throws.png" alt="throw and throws" width="380">

*Fig: throw and throws*

- **try** contains code where an exception may occur; **catch** says what to do for a matching exception (`e` = reference to the exception object); after the catch, execution continues **after the try-catch** (the failed statement is **not retried**); multiple catch → subclass first.
- **finally** **always executes** (cleanup, closing files/connections); **try-with-resources** closes resources automatically.
- **throw** throws one exception object (inside a method); **throws** declares exceptions (in the method signature); **rethrowing** = catch it and `throw e;` to an outer handler.
- Built-in: `ArithmeticException`, `NullPointerException`, `NumberFormatException`, `ArrayIndexOutOfBoundsException`, `ClassCastException`, `FileNotFoundException`, `IOException`, `InterruptedException`.

### Own Exception Subclasses
**Def:** A **user-defined exception** extends **`Exception`** (checked) or `RuntimeException`.

```java
class InvalidAgeException extends Exception {
    InvalidAgeException(String msg) { super(msg); } }
class Vote {
    static void check(int age) throws InvalidAgeException {
        if (age < 18) throw new InvalidAgeException("Not eligible");
        System.out.println("Eligible"); }
    public static void main(String[] a) {
        try { check(15); } catch (InvalidAgeException e) { System.out.println(e.getMessage()); }
    }
}
```

### Thread Model & Main Thread

<img src="images/oopj/u2_thread_life_cycle.png" alt="Life cycle of a thread" width="380">

*Fig: Life cycle of a thread*

**Def:** **Multithreading** = **executing multiple threads within a single process**; threads **share the same memory (heap)** and process resources, each has its **own stack** → **more efficient and lightweight**. **Multiprocessing** = **executing multiple processes at the same time**; each process has its **own separate memory space** (address space) → **more resource-intensive** (e.g. Eclipse, browser and music player together).
- **Context switching**: the process of **saving the current thread's state and loading another thread's state** so the CPU can switch between them; gives **time slices** to threads → **concurrency**; switching introduces **overhead**.
- **Why a thread is lightweight**: smaller than a process, needs **fewer resources**; threads **share the process's memory**; only a **separate stack and register set** per thread; **creation, termination and context switching are faster**.

| Aspect | Process | Thread |
|---|---|---|
| Memory | Separate | Shared |
| Overhead / creation | High / slower | Low / faster |
| Context switch | Costlier | Cheaper |

- **Life cycle** (`Thread.State`): **NEW** (created, not started) → `start()` → **RUNNABLE** (ready/running) → **BLOCKED** (waiting to **acquire a lock/monitor**) / **WAITING** (indefinitely — `wait()`, `join()`) / **TIMED_WAITING** (specified time — `sleep(t)`, `join(t)`) → **TERMINATED** (`run()` completes). (🔍 search: thread life cycle in java)
- **Main thread** auto-created; `Thread.currentThread()`; name **main**, priority **5**.

### Creating Threads & Multiple Threads

<img src="images/oopj/u2_thread_creation.png" alt="Two ways to create a thread" width="380">

*Fig: Two ways to create a thread*

**Def:** Extend **`Thread`** or implement **`Runnable`** (preferred), override **`run()`** (the task), call **`start()`**.
- Steps (extends Thread): (1) **create a class that extends Thread**; (2) **override `run()`** with the task to perform; (3) **create an object** of the class; (4) **call `start()`** to begin execution in a **new thread**.
- `start()` begins a **new thread**; calling `run()` directly does **not**; main and child output **can interleave in any order**.
```java
class MyThread extends Thread {
    public void run() { for (int i = 1; i <= 5; i++) System.out.println("Child: " + i); } }
class MyRun implements Runnable {
    public void run() { System.out.println("Runnable thread"); } }
public class Main {
    public static void main(String[] args) {
        new MyThread().start();
        new Thread(new MyRun()).start();
        for (int i = 1; i <= 5; i++) System.out.println("Main: " + i);
    }
}
```

### isAlive(), join(), Priorities

<img src="images/oopj/u2_join.png" alt="start(), join() and isAlive()" width="380">

*Fig: start(), join() and isAlive()*

<img src="images/oopj/u2_priority.png" alt="Thread priorities" width="380">

*Fig: Thread priorities*

- **`isAlive()`** → `true` if running; **`join()`** → caller **waits** until thread **terminates**.
- Priority **1–10**: **MIN=1, NORM=5, MAX=10**; scheduling **OS-dependent**.

### Synchronization & Deadlock

<img src="images/oopj/u2_synchronization.png" alt="Synchronization" width="380">

*Fig: Synchronization*

<img src="images/oopj/u2_deadlock.png" alt="Deadlock" width="380">

*Fig: Deadlock*

**Def:** **synchronized** permits **only one thread at a time** to execute synchronized methods on the **same shared object** (using its **monitor/lock**), protecting the **check-and-update** operations and avoiding a **race condition**.
- **synchronized method** / **block** `synchronized(obj){ }`.
- **Deadlock** = threads **wait forever** for each other's locks; avoid by **lock ordering**.

### Inter-thread Communication — Producer–Consumer

<img src="images/oopj/u2_producer_consumer.png" alt="Producer–consumer problem" width="380">

*Fig: Producer–consumer problem*

**Def:** Synchronized threads coordinate using **`wait()`**, **`notify()`**, **`notifyAll()`** (methods of **Object**) instead of **polling**.
- Teacher's example: one thread **generates application log messages**, another **processes** them through **one shared String** — a **single-slot handoff**: `message == null` → **slot is empty** (producer may write, consumer must wait); `message != null` → **a log is available** (consumer may read and clear, producer must wait).
- **`wait()`** **releases the shared object monitor** and **suspends** the calling thread until it can try again; **`notifyAll()`** **wakes threads waiting on that object** — they must **reacquire the monitor**; it **does not hand over the lock immediately**.
- **`while` rather than `if`**: the condition must be **checked after waking**, because another thread may have changed the state and **spurious wakeups** can occur.
- **Why coordinate?** Without it a fast producer could **overwrite "Log-1" with "Log-2"** before the consumer reads it → **lost message**.

```java
class SharedMessage {
    String message = null;                              // null = slot empty
    synchronized void produce(String log) throws InterruptedException {
        while (message != null) wait();                 // full -> producer waits
        message = log; System.out.println("Produced: " + log);
        notifyAll(); }
    synchronized String consume() throws InterruptedException {
        while (message == null) wait();                 // empty -> consumer waits
        String log = message; message = null;           // read and clear slot
        System.out.println("Consumed: " + log);
        notifyAll(); return log; }
}
```
- `Producer extends Thread` calls `shared.produce("Log-" + i)`; `Consumer extends Thread` calls `shared.consume()`; `main` creates **one** `SharedMessage`, starts both, then `join()`s.

#### 2-mark quick hits
- **Interface variables?** → `public static final`.
- **throw vs throws?** → Raises an object vs declares in signature.
- **finally?** → Always-executed cleanup block.
- **start() vs run()?** → New thread vs same thread.
- **wait() vs sleep()?** → `wait()` releases the lock and needs notify; `sleep()` keeps the lock, wakes after time.
- **Deadlock?** → Threads blocked forever on each other's locks.

---

## Important Questions (from question bank)

> Source: *2026 OOPJ Question Bank* (class bank; Unit I and part of Unit II). ★ = asked in both short and long sections. Not university previous-year papers.

### Unit 3 *(syllabus-based, not in question bank)*

> Syllabus-based practice questions prepared from the notes above — **not** predictions of exam questions. Each points to the section that answers it.

**Q. Explain the Collections Framework hierarchy; compare ArrayList and LinkedList.**

<img src="images/oopj/u3_collection_hierarchy.png" alt="Collection framework hierarchy" width="380">

*Fig: Collection framework hierarchy*

1. **Collections Framework** (`java.util`): unified set of **interfaces, implementation classes and algorithms** to store and manipulate **groups of objects**.
2. **Hierarchy**: **`Iterable` → `Collection` → `List`, `Set`, `Queue`**; **`Map`** is separate (🔍 search: java collection framework hierarchy).
3. **Implementations**: **List** (ordered, duplicates) → **ArrayList**, **LinkedList**, Vector; **Set** (no duplicates) → **HashSet**, **TreeSet**; **Map** → HashMap, TreeMap.
4. **ArrayList vs LinkedList**: ArrayList = **dynamic array**, fast **random access** O(1), slow insert/delete; LinkedList = **doubly linked list**, fast insert/delete, slow `get(i)` O(n).
5. **Traversal & benefits**: **Iterator** (`hasNext()`, `next()`), **generics** for **type safety**, **`Collections`** algorithms (`sort`, `reverse`) → less code, reusability.

#### Unit 3 — Long-answer questions
1. Explain the Collections Framework with its hierarchy diagram. *(see 3.1)*
2. Explain the Collection, List and Set interfaces with their methods; differentiate List and Set. *(see 3.2)*
3. Compare ArrayList and LinkedList; write a program using both. *(see 3.3)*
4. Differentiate HashSet, LinkedHashSet and TreeSet with a program. *(see 3.4)*
5. How do you access a collection using Iterator and ListIterator? Compare Iterator, ListIterator and Enumeration. *(see 3.5)*
6. Explain the Map interface — HashMap, LinkedHashMap, TreeMap and Map.Entry — with a program. *(see 3.6)*
7. What are legacy classes? Explain Vector and Stack with a program; compare ArrayList and Vector. *(see 3.7)*
8. Explain Dictionary, Hashtable and the Enumeration interface; compare HashMap and Hashtable. *(see 3.8)*
9. Write a program to read a line of integers and print each integer and their sum using StringTokenizer. *(see 3.9)*
10. Explain Date, Calendar and GregorianCalendar classes with an example. *(see 3.10)*
11. What is a stream? Explain the java.io stream class hierarchy. *(see 3.11)*
12. Explain the File class; write a program to display file information. *(see 3.12)*
13. Explain byte streams and character streams with programs; differentiate them. *(see 3.13, 3.14)*
14. What is serialization? Explain with a program; what is the role of `transient`? *(see 3.15)*

#### Unit 3 — Short-answer questions
1. Define the Collections Framework. *(3.1)*
2. List vs Set. *(3.2)*
3. Why does `Set.add()` return false? *(3.2, 3.4)*
4. What is a TreeSet? *(3.4)*
5. Write the methods of Iterator and ListIterator. *(3.5)*
6. What is Map.Entry? *(3.6)*
7. Which Map keeps insertion order / sorted order? *(3.6)*
8. What are legacy classes? Name them. *(3.7)*
9. Write any four methods of Stack. *(3.7)*
10. HashMap vs Hashtable. *(3.8)*
11. Methods of Enumeration. *(3.8)*
12. Methods of StringTokenizer. *(3.9)*
13. Why is Calendar created with `getInstance()`? *(3.10)*
14. Define a stream; name the standard streams. *(3.11)*
15. mkdir() vs mkdirs(). *(3.12)*
16. Byte stream vs character stream. *(3.14)*
17. What is a marker interface? *(3.15)*
18. What is a transient variable? *(3.15)*

### Units 4 & 5 *(syllabus-based, not in question bank)*

> Syllabus-based practice questions prepared from the notes above. The 2026 class question bank contains no Unit 4/5 questions, and no university papers were supplied — these are **not** predictions of exam questions. Each question points to the section that answers it.

#### Unit 4 — Long-answer questions
1. Explain the AWT class hierarchy with a neat diagram. Describe Component, Container, Window, Panel and Frame. *(see 4.1 AWT Class Hierarchy)*
2. Explain MVC architecture. How does Swing modify MVC (model-delegate)? *(see 4.3 MVC Architecture)*
3. What is an applet? Explain the applet life cycle / skeleton with a simple applet program. *(see 4.4 Applet Basics, 4.5 Applet Life Cycle)*
4. Differentiate between an applet and an application. *(see 4.4 table)*
5. Explain the delegation event model. Write a program to handle a button click using ActionListener. *(see 4.6 Delegation Event Model)*
6. Explain event classes and the corresponding listener interfaces with their methods. *(see 4.7 Event Classes, 4.9 Listener Interfaces)*
7. What are event sources? List AWT components with the events they generate and their listeners. *(see 4.8 Sources of Events)*
8. Write a program to handle mouse events using MouseListener and MouseMotionListener. *(see 4.10 Mouse Events)*
9. Write a program to handle keyboard events. *(see 4.11 Keyboard Events)*
10. What are adapter classes? Explain with an example; how do you close an AWT window? *(see 4.12 Adapter Classes)*
11. Explain JDBC architecture with a diagram and its main components. *(see 4.13, 4.14 JDBC Architecture)*
12. Explain the four types of JDBC drivers with diagrams, advantages and disadvantages. *(see 4.15 JDBC Drivers)*
13. Explain the steps to connect to a database using JDBC and write a program to perform CRUD operations. *(see 4.16 CRUD Using JDBC)*
14. How can Java connect to non-conventional databases such as MS-Access, Excel or SQLite? *(see 4.17)*

#### Unit 4 — Short-answer questions
1. Define AWT. Why are AWT components called heavyweight? *(4.1)*
2. Differentiate Frame and Panel. *(4.1)*
3. List the AWT layout managers. *(4.2)*
4. What is the role of the controller in MVC? *(4.3)*
5. List the applet life-cycle methods in order. *(4.5)*
6. What is an event? Differentiate foreground and background events. *(4.6)*
7. What is an event listener? How is it registered? *(4.6, 4.8)*
8. What is the root class of all events? Name its methods. *(4.7)*
9. List the methods of MouseListener / MouseMotionListener. *(4.9, 4.10)*
10. List the methods of KeyListener and their calling order. *(4.11)*
11. What is the advantage of an adapter class over a listener interface? *(4.12)*
12. Define JDBC. Why was JDBC introduced instead of ODBC? *(4.13)*
13. What is DriverManager? *(4.14)*
14. Which JDBC driver is called the thin driver and why? *(4.15)*
15. Differentiate executeQuery() and executeUpdate(). *(4.16)*
16. Differentiate Statement and PreparedStatement. *(4.16 table)*

#### Unit 5 — Long-answer questions
1. Compare AWT and Swing. Explain the Swing class hierarchy and the types of Swing containers. *(see 5.1 Introduction to Swing)*
2. Explain JLabel, ImageIcon and JTextField with their constructors and an example. *(see 5.2, 5.3)*
3. Explain the Swing buttons (JButton, JToggleButton, JCheckBox, JRadioButton). Write a Swing form program. *(see 5.4 Swing Buttons)*
4. Explain JTabbedPane, JScrollPane, JList and JComboBox with a program. *(see 5.5–5.8)*
5. What is a servlet? Compare servlets with CGI and explain how a servlet handles a request. *(see 5.9 Servlets – Introduction)*
6. Explain the servlet life cycle with a neat diagram. *(see 5.10 Servlet Life Cycle)*
7. Explain the steps to create and deploy a servlet using Tomcat; explain web.xml. *(see 5.11 Using Tomcat)*
8. Write a simple servlet program and explain each statement. *(see 5.12 Simple Servlet)*
9. Explain the Servlet API: the javax.servlet and javax.servlet.http packages. *(see 5.13, 5.15)*
10. How does a servlet read parameters from an HTML form? Write a program. *(see 5.14 Reading Servlet Parameters)*
11. Explain handling of HTTP GET and POST requests; differentiate GET and POST. *(see 5.16 doGet/doPost)*
12. What is session tracking? Explain cookies with a servlet program. *(see 5.17 Cookies)*
13. Explain HttpSession with a program; compare cookies and HttpSession. *(see 5.18 HttpSession)*

#### Unit 5 — Short-answer questions
1. What is JFC? List its features. *(5.1)*
2. What is pluggable look and feel? *(5.1, 4.3)*
3. Name the top-level containers in Swing. *(5.1)*
4. What is the content pane? *(5.1)*
5. What is the relation between Icon and ImageIcon? *(5.2)*
6. Why is a ButtonGroup needed? *(5.4)*
7. What is JToggleButton? *(5.4)*
8. Which listener handles JList events? *(5.7)*
9. Differentiate JList and JComboBox. *(5.8)*
10. List the servlet life-cycle methods. *(5.10)*
11. What is a web container? *(5.9)*
12. What is a deployment descriptor? *(5.11)*
13. Differentiate GenericServlet and HttpServlet. *(5.12, 5.13, 5.15)*
14. What is the use of getParameter()? *(5.14)*
15. Differentiate GET and POST. *(5.16)*
16. What is a cookie? How is it created and read? *(5.17)*
17. List any four methods of HttpSession. *(5.18)*

### Unit 1
**Short ★:** OOP principles/advantages · bytecode & platform independence · why `main` static · precedence · explicit casting · use of static · `this`/`super`/`final`, `this()` vs `super()` · constructor properties, initializer block · access modifiers · overloading conditions, overriding, dynamic binding · abstraction mechanisms.

**Q. Explain the fundamental principles of OOP with examples.** ★

<img src="images/oopj/u1_oop_pillars.png" alt="Four principles of OOP" width="380">

*Fig: Four principles of OOP*

1. **OOP**: programming paradigm in which every program follows the concept of **object** (a way of writing programs based on the object concept); core concepts **Encapsulation, Inheritance, Polymorphism, Abstraction**.
2. **Encapsulation**: **combining data and code into a single unit** (object/class); data = **variables**, code = **methods**; implemented with the **class** concept (private fields + public methods give **data hiding**).
3. **Inheritance**: **acquiring properties and behaviours from one object to another object or one class to another class** using **`extends`** (`class Car extends Vehicle`); **parent/base/super** → **child/derived/sub** class → **code re-usability**.
4. **Polymorphism**: **defining the same method with different implementation** — **method overloading** (same name, different parameters) and **method overriding** (same name, same parameters).
5. **Abstraction**: **hiding internal details and showing only essential functionality** (driving a car without knowing the brake system); benefits — modular, secure (**data hiding**), less redundant code, easily upgraded, less maintenance cost.

**Q. Explain compilation and execution of a Java program; roles of JVM, JRE, JDK; platform independence.** ★

<img src="images/oopj/u1_execution.png" alt="Compilation and execution of a Java program" width="380">

*Fig: Compilation and execution of a Java program*

1. **Create source code**: write `class Simple { public static void main(String args[]) { System.out.println("Hello Java"); } }` and save as **`Simple.java`**.
2. **Compile**: **`javac Simple.java`** — the Java compiler converts source code into **bytecode** (`Simple.class`).
3. **Execute**: **`java Simple`** — the **JVM** loads the class, verifies the bytecode and **interprets** it into native machine code (JIT for speed); output `Hello Java`.
4. **JDK ⊃ JRE ⊃ JVM**: JDK = JRE + **development tools** (`javac`, `java`, `appletviewer`); JRE = JVM + **library classes**; JVM executes bytecode *(JDK/JRE: textbook terms)*.
5. **Platform independence**: bytecode is not tied to any OS; a JVM exists for every OS, so the same `.class` runs anywhere — **"write once, run anywhere"** (Architecture-neutral buzzword).

**Q. Explain type conversion, type casting and operator precedence with examples.** ★

<img src="images/oopj/u1_widening.png" alt="Widening and narrowing" width="380">

*Fig: Widening and narrowing*

1. **Type casting**: the **programmer** converts one data type into another using the **casting operator** during program design; destination may be **smaller** → **narrowing conversion**.
2. **Casting example**: `destination_datatype = (target_datatype) variable;` → `double d = 9.7; int i = (int) d; // 9` (fraction lost).
3. **Type conversion**: the **compiler** converts **automatically** at compile time; destination **cannot be smaller** → **widening conversion**; only for **compatible** types: `int x = 30; float y = x;`
4. **Comparison**: casting — programmer, cast operator, narrowing, more efficient and reliable; conversion — compiler, automatic, widening (`byte→short→int→long→float→double`).
5. **Precedence & associativity**: precedence decides which operator is evaluated first (`10 + 4 * 2 = 18`); associativity decides order for equal precedence (L→R, assignment R→L: `a = b = 5`).

**Q. Explain static variables and static methods with a program.** ★

<img src="images/oopj/u1_static.png" alt="Static variable shared by all objects" width="380">

*Fig: Static variable shared by all objects*

1. **`static`**: used mainly for **memory management**; belongs to the **class** rather than objects; can be used with **variable**, **method**, **block**, **nested class**.
2. **Static variable** (class variable): refers to the **common property of all objects**; gets memory **only once in the class area** at class loading and is **shared by all objects** (e.g. `static String college = "ITS";`) → **memory efficient**.
3. **Counter program**: `static int count = 0;` and `count++` in the constructor → after 3 objects `count` is **3** (without static, each object prints 1).
4. **Static method**: belongs to class, called **without an object** (`Student.change()`), can change static data; **restrictions** — cannot use non-static members directly; **`this` and `super` cannot be used**.
5. **Static block**: `static { }` executes **once** when the class is loaded, **before `main()`**; `main()` is static so the JVM need not create an object.

**Q. Explain `this`, `super` and `final` keywords; differentiate `this` and `super`.** ★

<img src="images/oopj/u1_super.png" alt="this and super" width="380">

*Fig: this and super*

1. **`this`** is a **reference variable that refers to the current object** — 6 uses: current **instance variable** (`this.id = id;`), current **method**, **`this()`** current **constructor**, pass as argument to **method** / **constructor**, **return** current instance.
2. **Rule**: call to `this()` must be the **first statement** in a constructor (else compile-time error).
3. **`super`**: refers to **parent class** — parent **data member** (same name), parent **method**, parent **constructor**; parent default constructor runs automatically, a parameterized one needs `super(...)` as the **first statement**.
4. **`final`**: with **variable** → **constant**; with **method** → **cannot be overridden**; with **class** → **cannot be extended**.
5. **this vs super**: `this` → current class members/constructor; `super` → parent class members/constructor; neither can be used in a **static** context.

**Q. Explain constructors, constructor overloading, instance initializer blocks and constructor chaining.** ★

<img src="images/oopj/u1_constructor_chain.png" alt="Constructor chaining with this( )" width="380">

*Fig: Constructor chaining with this( )*

1. **Constructor**: **initializes an object when it is created**; **same name as the class**, **no explicit return type**, called automatically (**initialization** step after `new`).
2. **Types**: **no-argument** constructor (e.g. sets `num = 100`) and **parameterized** constructor (e.g. `MyClass(int i)`); compiler supplies a default constructor if none is written.
3. **Constructor overloading**: constructors with **different parameter lists** — `Student5(int i, String n)` and `Student5(int i, String n, int a)` → output `111 Karan 0`, `222 Aryan 25`.
4. **Instance initializer block**: `{ ... }` inside the class; runs **every time an object is created**, **before the constructor body** *(from question bank)*.
5. **Chaining & order**: `this()` calls another constructor of the same class, `super()` the parent's; both first statement; order = **static block → instance block → constructor**.

**Q. Explain access modifiers and their accessibility within and across packages.** ★

<img src="images/oopj/u1_access.png" alt="Access modifiers" width="380">

*Fig: Access modifiers*

1. **Access specifiers (access modifiers)** **restrict the scope or accessibility** of a class, constructor, variable, method or data member; Java has **four**: **default (no modifier)**, **public**, **protected**, **private**.
2. **private**: accessed **only inside the same class**; **default**: accessed only within the **same package**.
3. **protected**: accessible to **every child class** (same package or other packages); **public**: accessed **everywhere**.
4. **Accessibility**: private < default < protected < public; from another package only **public** members (and protected via inheritance) are visible; package members must be declared **public** to be used outside.
5. **Encapsulation**: keep data **private** and expose **public methods** → data protection; demo — two packages where accessing a private/default member gives a compile error.

**Q. Explain polymorphism; compare method overloading and overriding with dynamic binding.** ★

<img src="images/oopj/u1_dynamic_dispatch.png" alt="Dynamic method dispatch" width="380">

*Fig: Dynamic method dispatch*

1. **Polymorphism**: defining the **same method with different implementations**; implemented by **method overloading** and **method overriding**.
2. **Ad hoc polymorphism (overloading)**: same name, **different arguments**, within **one class**; binding at **compile time** → **compile-time polymorphism**.
3. **Pure polymorphism (overriding)**: child **re-defines** a parent method with **same name and arguments**; binding at **run time** (**late binding**) → **run-time polymorphism / dynamic method dispatch**.
4. **Dynamic binding**: `Shape obj = new Rectangle(); obj.printArea(); obj = new Triangle(); obj.printArea();` — the method called depends on the **object**, decided at run time.
5. **Overriding rules**: static/final/private methods and constructors can't be overridden; **return type same**; visibility can **increase, not decrease**; use `super` to call the parent version (see overloading vs overriding table).

**Q. Explain abstraction using abstract classes and interfaces with a real-world example.** ★

<img src="images/oopj/u1_abstract.png" alt="Abstract class and its subclasses" width="380">

*Fig: Abstract class and its subclasses*

1. **Abstraction**: **hiding internal details and showing only essential functionality** (car driver uses steering/brake without knowing the internals).
2. **Abstract class**: class created using the **`abstract`** keyword; may contain **abstract** (no body) and **non-abstract** methods; **cannot be instantiated but can be referenced**; e.g. `abstract class Shape { abstract void printArea(); }`.
3. **Child classes**: `Rectangle`, `Triangle`, `Circle` must **override** `printArea()`, otherwise they must be abstract; abstract class may have **constructors, final and static methods**.
4. **Interface**: **specification of method prototypes** — all methods abstract, variables `public static final`; implemented by classes (e.g. `interface Payment { void pay(double amt); }` → `UPI`, `Card`); supports **multiple inheritance**.
5. **With polymorphism**: `Shape obj = new Rectangle(); obj.printArea();` — base reference, child object decides behaviour; use abstract class for **common features**, interface when **every implementation differs** (see table).

### Unit 2
**Short ★:** package & advantages, import, user-defined, fully qualified name · interface vs class, interface inheritance, multiple inheritance.

**Q. Explain packages — need, types, creation, compilation, import and fully qualified names.** ★

<img src="images/oopj/u2_package_tree.png" alt="Package folder structure" width="380">

*Fig: Package folder structure*

1. **Package**: packages are **containers for classes** used to **keep the class name space compartmentalized**; a package is a **container of classes and interfaces** and represents a **directory** containing a **related group of classes and interfaces** (e.g. `java.io` holds I/O classes); **use: re-usability**.
2. **Advantages**: **arranges related classes and interfaces into a group**; **hides** classes in a **separate sub directory** (no **accidental deletion**); classes of one package are **isolated** from another (`java.util.Date` vs `java.sql.Date`); a group of packages = **library** → **reusability**.
3. **Types**: **Built-in** (`java.lang`, `java.util`, `java.io`, `java.awt`, `javax.swing`, `java.net`, `java.applet`, `java.text`, `java.sql`) and **User-defined**.
4. **Create & compile**: first statement **`package pack;`** (sub-package `package pack1.pack2;`); declare class and members **public**; compile **`javac -d . Addition.java`** (**`-d`** creates the package directory, **`.`** = current directory); set **CLASSPATH** (environment variable telling the compiler **where to look for class files**) if the package is in another directory.
5. **Access** (3 ways): **import a single class** `import pack.Addition;`, **import the entire package** `import pack.*;`, or the **fully qualified name** `pack.Addition obj = new pack.Addition(10, 20);`.
6. **Access protection**: **private** = **CLASS SCOPE**, **default** = **PACKAGE SCOPE**, **protected** = package + subclasses in other packages, **public** = **GLOBAL SCOPE** — only **public** members are available outside the package.

**Q. Explain interfaces; implement two interfaces for multiple inheritance; extend an interface.** ★

<img src="images/oopj/u2_interface_multiple.png" alt="Multiple inheritance using interfaces" width="380">

*Fig: Multiple inheritance using interfaces*

1. **Interface**: **specification of method prototypes** with **zero or more abstract methods**; methods are **public, abstract** by default, variables **public static final**; defined much like a class with keyword `interface`; written when **all features have different implementations** (left to **third party vendors**).
2. **Implementing**: a class uses **`implements`** and must implement **all** methods in its **implementation class** (else declare it **abstract** — **partial implementation**); we **cannot create an object** to an interface but can create a **reference variable**.
3. **Multiple inheritance**: `class Doc implements Printable, Showable { ... }` — a class can implement many interfaces (classes can't extend many).
4. **Extending**: one interface inherits another with **`extends`** (`interface B extends A`, or many); the implementing class must define **all methods in the chain**; an interface **cannot implement** another interface.
5. **Class vs interface**: classes have instance variables and methods with body, `extends`, any access specifier, no multiple inheritance; interfaces have abstract methods and **final constant variables**, `implements`, **public static final** variables, multiple inheritance possible (see Classes vs Interfaces table).
6. **Nested interface & variables**: an interface declared as a **member of a class/interface** (used via fully qualified name); interface variables give **shared constants** to all implementing classes.

### Also practise *(syllabus-based, not in question bank)*
- **U2:** exception keywords program · checked vs unchecked + custom exception · thread creation & life cycle · synchronization, producer–consumer with wait()/notifyAll(), deadlock.
- **U3:** legacy classes · utility classes · streams, File, serialization.

### Topics in teacher's notes outside PC303CS syllabus (kept minimal)
- Units 4–5 items (SQL/MySQL basics, JDBC transactions, extra Swing controls, JSP session directive, servlet–servlet communication) are summarised under **Unit 5 → Beyond syllabus (brief)**.

---

## Syllabus checklist

- [ ] **U3:** Collection/List/Set, ArrayList, LinkedList, HashSet, TreeSet, Iterator, Map
- [ ] **U3:** Vector, Hashtable, Stack, Dictionary, Enumeration · StringTokenizer, Date, Calendar, GregorianCalendar, Scanner
- [ ] **U3:** java.io, File, byte & character streams, serialization
- [ ] **U4:** AWT hierarchy, components, layout managers, MVC · applet basics, skeleton, simple applet
- [ ] **U4:** delegation event model, event classes, sources, listeners, mouse/key events, adapters
- [ ] **U4:** JDBC intro, drivers & architecture, CRUD, non-conventional DBs
- [ ] **U5:** JLabel, ImageIcon, JTextField, buttons, JTabbedPane, JScrollPane, JList, JComboBox
- [ ] **U5:** servlet life cycle, Tomcat, simple servlet, Servlet API, javax.servlet, parameters
- [ ] **U5:** javax.servlet.http, HTTP requests/responses, cookies & HttpSession
- [ ] **U1:** OOP principles, buzzwords, bytecode · applet vs application · data types, variables, arrays · operators, control statements, casting
- [ ] **U1:** classes, objects, constructors, access control, `this`, GC · overloading, `static`, `final`, nested classes, String, command-line args
- [ ] **U1:** inheritance (types, access, `super`, `final`) · polymorphism (dynamic binding, overriding, abstract classes)
- [ ] **U2:** interfaces · packages · exceptions (classification, keywords, rethrow, built-in, custom)
- [ ] **U2:** thread model, main thread, creating threads, isAlive/join, priorities, synchronization, inter-thread comm. (producer–consumer), deadlock
