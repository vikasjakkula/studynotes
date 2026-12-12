# Data Structures

## Unit 1 - Algorithms and Arrays

### Data structure

<img src="images/ds/u1_ds_types.png" alt="Classification of data structures" width="380">

*Fig: Classification of data structures*

Def: A **data structure** is a way of **storing and organising data** in memory so that it can be used easily.

| Linear | Non-linear |
|---|---|
| elements one after another (in sequence) | elements in levels or network |
| each has one previous and one next | one element can connect to many |
| array, stack, queue, linked list | tree, graph |

- **Primitive:** int, float, char, pointer. **Non-primitive:** array, list, stack, queue, tree, graph.
- **ADT (Abstract Data Type):** tells **what** data and **which operations**, not **how** they are implemented. Ex: Stack ADT.

### Algorithm and specification

Def: An **algorithm** is a **finite sequence of steps** to solve a problem.

Properties:
1. **Finiteness** - must stop after a finite number of steps. `while(1)` is not an algorithm.
2. **Output** - at least one output.
3. **Input** - may or may not take input (zero or more).
4. **Effectiveness** - every statement must be useful. `x = x;` is not effective.
5. **Definiteness** (deterministic) - every step has only one meaning.
6. **Language independent.**

Steps to design an algorithm: problem statement → select design technique → flow chart → coding → testing → analysis.

Specification (ways to write it): natural language, **flow chart**, **pseudo-code**.
Ex: `ATN() { 1. read two numbers  2. add them  3. print result }`

| Algorithm | Program |
|---|---|
| steps in English / pseudo-code | code in C, Java etc. |
| must be finite | may run forever (OS) |
| needs no hardware | needs hardware and OS |

### Performance analysis - time and space complexity

**Definition:** Performance analysis is finding how much time and memory an algorithm needs, so that the better algorithm can be selected.

If a problem has more than one algorithm, the better one is selected using 2 metrics: time and space.

- **Time complexity:** CPU time needed to run the algorithm.

> $T(P)=C(P)+R(P)$

 C(P) = compile time (compiler, language), R(P) = run time (processor).

- **Space complexity:** memory needed to run the algorithm.

> $S(P)=c+S_P$

 c = fixed part (code, simple variables), $S_P$ = variable part (arrays of size n, recursion stack).

| Apriori analysis | Aposteriori analysis |
|---|---|
| **before** running | **after** running |
| absolute analysis | relative analysis |
| independent of compiler, processor | depends on compiler, processor |
| approximate | realistic (exact) |
| same on every system | changes from system to system |

- **Best case:** minimum time. **Worst case:** maximum time. **Average case:** time for a typical input.
 Ex: linear search - best $O(1)$, average and worst $O(n)$.

Time complexity of code:

| Code | Count | Order |
|---|---|---|
| `x = y + z;` | constant | $O(1)$ |
| one loop `for(i=0;i<n;i++)` | $2n+1$ | $O(n)$ |
| two separate loops | $4n-1$ | $O(n)$ |
| nested loops to n (or n/2) | $n^2$ | $O(n^2)$ |
| nested loops to n\*n each | $n^4$ | $O(n^4)$ |
| `while(i<n) { i+=2; i+=18; i-=5; }` | $n/15$ | $O(n)$ |
| `while(i<n) i = i*2;` | $\log_2 n$ | $O(\log n)$ |
| `while(i>1) i = i/5;` (i = n) | $\log_5 n$ | $O(\log n)$ |
| `while(i<n) i = i*i;` (i = 2) | $\log_2\log_2 n$ | $O(\log\log n)$ |
| `while(i<n)` i = i⁷ (i = 5) | $\log_7\log_5 n$ | $O(\log\log n)$ |

**Q. Find the time complexity of** `i=1; while(i<n) i=i*2;`

Sol: i = 1, 2, 4, 8, ..., $2^k$

Loop stops when $2^k=n$

$k=\log_2 n$

**∴ T.C = $O(\log n)$**

### Asymptotic notations

<img src="images/ds/u1_asymptotic.png" alt="Big-O, Omega and Theta" width="380">

*Fig: Big-O, Omega and Theta*

Def: Notations used to describe the **growth rate** of running time for large n (constants are ignored).

| Notation | Meaning | Condition ($n \ge n_0$) |
|---|---|---|
| **Big-O** | upper bound (worst) | $f(n) \le c\,g(n)$ |
| **Omega** $\Omega$ | lower bound (best) | $f(n) \ge c\,g(n)$ |
| **Theta** $\Theta$ | tight bound (average) | $c_1 g(n) \le f(n) \le c_2 g(n)$ |

Here c, c₁, c₂, n₀ are positive constants.

> $1 < \log n < n < n\log n < n^2 < n^3 < 2^n < n!$

**Q. Show that f(n) = 3n + 2 is O(n), Ω(n) and Θ(n).**

Sol: $3n+2 \le 4n$ for all $n \ge 2$ ∴ $O(n)$ with c = 4, n₀ = 2

$3n+2 \ge 3n$ for all $n \ge 1$ ∴ $\Omega(n)$ with c = 3, n₀ = 1

$3n \le 3n+2 \le 4n$ for all $n \ge 2$ **∴ $\Theta(n)$**

**Q. Show that 5n² − 4n + 256 = Ω(n²).**

Sol: Take c = 4. We have to show $5n^2-4n+256 \ge 4n^2$

i.e. $n^2-4n+256 \ge 0$

$n^2-4n+256=(n-2)^2+252 > 0$ for all n

**∴ it is $\Omega(n^2)$ with c = 4, n₀ = 1**

### Recursive algorithms

<img src="images/ds/u1_recursion.png" alt="Recursive calls of fact(3)" width="380">

*Fig: Recursive calls of fact(3)*

Def: A function **calling itself** to solve a big problem in terms of smaller ones is called **recursion**.

- It uses a **stack**: call = push, return = pop. Called first, completed last.
- **Base condition** stops the recursion. Without it → **stack overflow** (run-time error).
- For every recursive program there is a non-recursive program.

| Recursive | Non-recursive |
|---|---|
| function calls itself | uses loops |
| stops by base condition | stops by loop condition |
| more memory (stack) | less memory |
| easy for programmer | easy for CPU |

- **Factorial:** `if(n==0) return 1; return n*fact(n-1);`
- **GCD:** `if(b==0) return a; return gcd(b, a%b);` Ex: gcd(50,24) → gcd(24,2) → gcd(2,0) = **2**
- **Fibonacci:** `if(n<=1) return n; return fib(n-1)+fib(n-2);` → 0 1 1 2 3 5 8 13

> $F(n)=F(n-1)+F(n-2),\quad F(0)=0,\ F(1)=1$

### Towers of Hanoi

<img src="images/ds/u1_hanoi.png" alt="Towers of Hanoi with 3 disks (7 moves)" width="380">

*Fig: Towers of Hanoi with 3 disks (7 moves)*

**Definition:** Towers of Hanoi is a recursive problem of moving n disks from a source peg to a destination peg using an auxiliary peg, moving one disk at a time and never placing a larger disk on a smaller one.

Problem: 3 pegs S (source), A (auxiliary), D (destination) and n disks on S, largest at the bottom. Move all to D.

Rules:
1. Move only **one disk** at a time.
2. Only the **top disk** of a peg can be moved.
3. A **larger disk cannot be placed on a smaller disk**.

Steps: move n−1 disks S to A → move nth disk S to D → move n−1 disks A to D.

```c
void shiftDisk(int n, char s, char a, char d) {
    if (n == 1) { printf("Disk 1 from %c to %c\n", s, d); return; }
    shiftDisk(n - 1, s, d, a);
    printf("Disk %d from %c to %c\n", n, s, d);
    shiftDisk(n - 1, a, s, d);
}
```

> $T(n)=2T(n-1)+1=2^n-1 \text{ moves}$

Time $O(2^n)$, space $O(n)$. For 3 disks: $2^3-1=7$ moves.

### Arrays ADT

<img src="images/ds/u1_array.png" alt="Array in contiguous memory" width="380">

*Fig: Array in contiguous memory*

Def: An **array** is a collection of elements of the **same data type** stored in **contiguous memory** and accessed by an **index**.

- Properties: fixed size, homogeneous, index starts from 0, contiguous.
- Operations: access, update, traversal, insertion, deletion, search, sort, length.
- Access is $O(1)$. Insert / delete at a position **shifts** elements → $O(n)$.
- Advantages: constant time access, compact. Limitations: fixed size, only one data type.
- Initialisation: full `int a[5]={10,20,30,40,50};` partial `{1,2}` (rest 0), implicit `int a[]={10,20,30};` zeros `{0}`
- 2-D array: array of arrays (rows and columns). `data_type name[rows][columns];`

Address (B = base address, w = size of one element):

> $\text{1-D: } B+i\,w$
>
> $\text{2-D row major: } B+(i\times cols+j)\,w$

Ex: B = 1000, int 4 bytes, a[3] is at 1000 + 3×4 = **1012**.

**Q. Write the algorithm to insert and delete an element in an array.**

Insert x at pos:
1. If n == MAX, array is full, stop.
2. For i = n−1 down to pos: `a[i+1] = a[i]` (shift right).
3. `a[pos] = x; n = n+1`.

Delete at pos:
1. If n == 0, array is empty, stop.
2. For i = pos to n−2: `a[i] = a[i+1]` (shift left).
3. `n = n-1`.

### Polynomials (array)

<img src="images/ds/u1_polyadd.png" alt="Addition of two polynomials" width="380">

*Fig: Addition of two polynomials*

Def: A polynomial is stored as an **array of structures**. Each element holds **coefficient** and **exponent** of one term, in descending order of exponents.

`struct Poly { int coeff; int exp; } p[20];`

- Second way: **coefficient array**, index = power. $6x^3+7x^2+6$ → `[6, 0, 7, 6]`. Wastes space for zero terms.

Addition (compare the exponents):
1. Exponent of A greater → copy A's term, advance A.
2. Exponent of B greater → copy B's term, advance B.
3. Equal → add the coefficients, advance both.
4. At the end copy the remaining terms. Time $O(m+n)$.

Ex: $(4x^5+3x^3+2x^2+5x+2)+(6x^5+4x^4+7x^2+8x)$

**$=10x^5+4x^4+3x^3+9x^2+13x+2$**

### Sparse matrices

<img src="images/ds/u1_sparse_triplet.png" alt="Sparse matrix and its triplet form" width="380">

*Fig: Sparse matrix and its triplet form*

Def: A matrix with **more zeros than non-zero elements** is called a **sparse matrix**.

- Disadvantages of normal 2-D array: zeros waste memory; more CPU time to cross the zeros.
- Remedy: store only non-zeros as **triples (row, col, value)**. First row = (rows, cols, count).
- Two representations: array (triplet) and linked list (Unit 3).

Ex: `[[0 0 1 0],[7 0 0 0],[0 8 1 0],[4 0 0 2]]` is stored as

| Row | Col | Val |
|---|---|---|
| 4 | 4 | 6 |
| 0 | 2 | 1 |
| 1 | 0 | 7 |
| 2 | 1 | 8 |
| 2 | 2 | 1 |
| 3 | 0 | 4 |
| 3 | 3 | 2 |

**Transpose:** interchange row and col of every triple, then arrange by new row: (0,1,7) (0,3,4) (1,2,8) (2,0,1) (2,2,1) (3,3,2).
Fast transpose takes $O(cols+terms)$.

### Strings ADT

Def: **String** is a sequence of characters ending with `'\0'`. **String ADT** stores and manipulates it.

- Operations: concatenation, length, indexing, slicing, searching, comparison, replace, split, join, upper / lower case.

| C function | Use |
|---|---|
| `strlen(s)` | length (without `'\0'`) |
| `strcpy(d,s)` | copy s into d |
| `strcat(a,b)` | join b at the end of a |
| `strcmp(a,b)` | 0 if equal |
| `strstr(a,b)` | find b in a |

### Pattern matching

<img src="images/ds/u1_pattern_matching.png" alt="Brute-force pattern matching" width="380">

*Fig: Brute-force pattern matching*

Def: Checking whether a **pattern** p[0..m−1] is present in a **text** t[0..n−1] is called **pattern matching**.

**Brute force algorithm:**
1. For i = 0 to n−m do steps 2 and 3.
2. For j = 0 to m−1: if `t[i+j] != p[j]`, mismatch → shift the pattern one place right.
3. If j == m, pattern found, return i.
4. Return −1 (not found).

Time $O(mn)$.

Ex: text `abbbababaab`, pattern `abaa`:

| Shift i | Text part | Result |
|---|---|---|
| 0 | abbb | mismatch |
| 1, 2, 3 | bbba, bbab, baba | mismatch at 1st letter |
| 4 | abab | mismatch at 4th letter |
| 5 | baba | mismatch |
| 6 | abaa | match |

**∴ found at index 6 (position 7)**

Note: the loop is `i <= n-m`. If `i < n-m` is written, a match at the last position is missed.

**KMP algorithm:** uses a **failure function**, never goes back in the text, $O(m+n)$.
Failure value = length of the longest proper prefix which is also a suffix.

| pattern | a | b | a | a |
|---|---|---|---|---|
| failure | 0 | 0 | 1 | 1 |

**Q. Define an algorithm and explain time and space complexity. (imp)**

1. An **algorithm** is a finite sequence of steps that terminates, gives output, may take input, has effective and definite statements and is language independent.
2. **Time complexity** is the CPU time needed. Count how many times each statement runs, as a function of n. One loop = $2n+1$ = $O(n)$.
3. **Space complexity** is the memory needed: $S(P)=c+S_P$ (fixed part + variable part like arrays and recursion stack).
4. **Apriori** analysis is before running (order of magnitude, machine independent). **Aposteriori** is after running (actual time, machine dependent).
5. Constant statements $O(1)$, nested loops $O(n^2)$, `i = i*2` loop $O(\log n)$. The algorithm with lower order is better.

**Q. What is a sparse matrix? Explain its representation. (imp)**

<img src="images/ds/u1_sparse_triplet.png" alt="Sparse matrix and its triplet form" width="380">

*Fig: Sparse matrix and its triplet form*

1. A **sparse matrix** has more zeros than non-zeros. Ex: 4×4 matrix with 6 non-zeros.
2. A 2-D array wastes memory for zeros and CPU time to cross them.
3. **Triple representation:** one row (row, col, value) per non-zero, first row (4, 4, 6).
4. To convert: scan row by row; if `a[i][j] != 0`, store (i, j, value) in the next row of the triple and k++.
5. Other forms: linked list with header nodes, CSR and CSC. Transpose is done on the triple form.

#### 2-mark questions (Unit 1)

- **Data structure?** A way of storing and organising data in memory. Types: linear and non-linear.
- **Linear and non-linear?** Linear: in sequence (array, stack, queue, list). Non-linear: levels / network (tree, graph).
- **What is ADT?** Data type defined by its data and operations, without implementation details. Ex: stack.
- **Properties of an algorithm?** Finiteness, input, output, definiteness, effectiveness, language independent.
- **Apriori and aposteriori?** Order of magnitude before running; actual time after running.
- **Big-O?** $f(n)=O(g(n))$ if $f(n)\le c\,g(n)$ for all $n\ge n_0$. It is the upper bound.
- **Time complexity of `while(i<n) i=i*2`?** $O(\log n)$.
- **Base condition?** The condition that stops recursion; without it stack overflows.
- **Moves in Towers of Hanoi for n disks?** $2^n-1$.
- **Sparse matrix?** More zeros than non-zeros; stored as triples (row, col, value).
- **Two ways to store a polynomial?** Coefficient array, array of structures (coeff, exp).
- **Pattern matching?** Finding a pattern in a text. Brute force $O(mn)$, KMP $O(m+n)$.

---

## Unit 2 - Stacks and Queues

### Stack ADT

<img src="images/ds/u2_stack.png" alt="Stack push and pop (LIFO)" width="380">

*Fig: Stack push and pop (LIFO)*

Def: A **stack** is a linear data structure in which insertion and deletion are done at only one end called **top**. It follows **LIFO (Last In First Out)**.

| Operation | Work |
|---|---|
| push(x) | insert x at top |
| pop() | delete the top element |
| peek() / top() | see the top element, not removed |
| isEmpty() | `top == -1` |
| isFull() | `top == N-1` |

- **Overflow:** push into a full stack. **Underflow:** pop from an empty stack.
- Representations: array (fixed or dynamic), linked list (Unit 3).
- **Applications:** function calls (recursion), infix to postfix, postfix evaluation, undo, balanced parentheses, reversing a string, backtracking.

### Stacks using arrays

Def: Elements are stored in `stack[N]`. **top** holds the index of the last inserted element, at first **−1**.

- Empty: `top == -1`. Full: `top == N-1`.
- push, pop, peek $O(1)$; display $O(n)$.

```c
#define N 5
int stack[N], top = -1;
void push(int x) {
    if (top == N - 1) { printf("Stack overflow"); return; }
    stack[++top] = x;
}
int pop() {
    if (top == -1) { printf("Stack underflow"); return -1; }
    return stack[top--];
}
```

| Operation (N = 3) | Stack | top |
|---|---|---|
| push 11, 22, 33 | 11 22 33 | 2 |
| push 44 | overflow | 2 |
| pop → 33 | 11 22 | 1 |
| peek → 22 | 11 22 | 1 |

### Stacks using dynamic arrays

<img src="images/ds/u2_dynamic_stack.png" alt="Dynamic array stack – capacity doubling" width="380">

*Fig: Dynamic array stack – capacity doubling*

Def: Stack memory is allocated with **malloc()** and grows with **realloc()** when it is full.

- **Size** = elements stored (top + 1). **Capacity** = places allocated.
- **Doubling:** when full, capacity becomes 2 × capacity. **Shrinking:** when only ¼ is used, capacity is halved.
- Push is **amortised $O(1)$**; one resizing push is $O(n)$.
- Resize: `temp = realloc(stack, newCap*sizeof(int)); if(temp) { stack = temp; capacity = newCap; }`
- At the end `free(stack);` otherwise **memory leak**.

| Static array | Dynamic array |
|---|---|
| `int a[10];` | `int *a = malloc(n*sizeof(int));` |
| size fixed at compile time | size can change at run time |
| stack / static memory | heap memory, must `free()` |
| cannot resize | `realloc()` |
| faster | slower while resizing |

### Infix to postfix

Def: **Infix** - operator between operands `A+B*C`. **Postfix** - operator after operands `ABC*+`. **Prefix** - operator before operands `+A*BC`.

In C `^` means XOR, so use `pow()` for power.

Why postfix? No brackets and no precedence needed, evaluated in one scan.

Precedence: `^` (highest, right to left) > `* /` > `+ -` (left to right).

Algorithm:
1. Scan the infix from left to right.
2. **Operand** → output.
3. **(** → push.
4. **)** → pop to output till `(`, discard `(`.
5. **Operator** → pop operators of higher or equal precedence (for `^` only higher), then push it.
6. At the end pop all to output. Time $O(n)$.

**Q. Convert `a + g * d ^ k / m - p` to postfix. (imp)**

| Token | Stack | Output |
|---|---|---|
| a | - | a |
| + | + | a |
| g | + | ag |
| `*` | `+ *` | ag |
| d | `+ *` | agd |
| `^` | `+ * ^` | agd |
| k | `+ * ^` | `agdk` |
| / | + / | `agdk^*` |
| m | + / | `agdk^*m` |
| - | - | `agdk^*m/+` |
| p | - | `agdk^*m/+p` |
| end | empty | `agdk^*m/+p-` |

**∴ Postfix = `agdk^*m/+p-`**

Note: `*` is popped when `/` comes (equal precedence, left to right), so `agdk^m/*+p-` is wrong.

**Q. Convert `(A+B)*C` to postfix.**

| Token | Stack | Output |
|---|---|---|
| ( | ( | |
| A | ( | A |
| + | ( + | A |
| B | ( + | AB |
| ) | empty | AB+ |
| `*` | `*` | AB+ |
| C | `*` | `AB+C` |
| end | empty | `AB+C*` |

Others: `A+B*C^D` → `ABCD^*+`, `A^B^C` → `ABC^^`, `(A+B)/B+(C+D)*E-F` → `AB+B/CD+E*+F-`, `A*(B+C)/D-E` → `ABC+*D/E-`

### Infix to prefix

**Definition:** In prefix (Polish) notation the operator is written before its operands, like $+ab$. An infix expression is converted to prefix using a stack.

1. Reverse the infix and interchange `(` and `)`.
2. Find its postfix (here pop only **higher** precedence operators, not equal; for `^` pop equal also).
3. Reverse the result.

Ex: `(A+B)*C-D/E`

Reverse: `E/D-C*(B+A)`

Postfix of it: `ED/CBA+*-`

Reverse: **∴ Prefix = `-*+ABC/DE`**

### Evaluating postfix expression

<img src="images/ds/u2_postfix_eval.png" alt="Stack while evaluating 2 5 3 1 ^ * + 5 −" width="380">

*Fig: Stack while evaluating 2 5 3 1 ^ * + 5 −*

**Definition:** A postfix (reverse Polish) expression has the operator after its operands, like $ab+$. It is evaluated from left to right using an operand stack, without any brackets or precedence rules.

1. Scan from left to right with an **operand stack**.
2. **Operand** → push.
3. **Operator** → `b = pop()` (right operand), `a = pop()` (left operand), push `a op b`.
4. At the end the one value left is the result.

**Q. Evaluate `A B C D ^ * + E -` for A=2, B=5, C=3, D=1, E=5. (imp)**

| Token | Stack | Work |
|---|---|---|
| 2 5 3 1 | 2, 5, 3, 1 | push |
| `^` | 2, 5, 3 | $3^1=3$ |
| `*` | 2, 15 | 5×3 = 15 |
| + | 17 | 2+15 = 17 |
| 5 | 17, 5 | push |
| - | 12 | 17−5 = 12 |

**∴ Result = 12**

Note: order matters for `-` and `/`. `8 2 -` is 8 − 2 = 6.

### Balanced parentheses and reversing a string

<img src="images/ds/u2_balanced.png" alt="Checking balanced parentheses" width="380">

*Fig: Checking balanced parentheses*

**Definition:** Both are stack applications: a stack checks whether every opening bracket has a matching closing bracket in the correct order, and a stack reverses a string because the last character pushed is the first popped.

Balanced parentheses:
1. Opening bracket `( { [` → push.
2. Closing bracket → if stack empty, not balanced; else pop. If it does not match, not balanced.
3. At the end, stack empty → **balanced**, else not balanced.

Ex: `(a+b` no, `a+b)` no, `(a+b]` no, `{[a](b)}` yes.

**Reverse a string:** push all characters one by one, then pop and print all. `STACK` → `KCATS`. Time $O(n)$.

### Queue ADT

<img src="images/ds/u2_queue.png" alt="Queue – front and rear (FIFO)" width="380">

*Fig: Queue – front and rear (FIFO)*

Def: A **queue** is a linear data structure in which insertion is done at **rear** and deletion at **front**. It follows **FIFO (First In First Out)**.

- Operations: **enqueue** (insert), **dequeue** (delete), peek / front, isEmpty, isFull. All $O(1)$.
- At first `front = rear = -1`. Empty: `front == -1`. Full: `rear == N-1`.

```c
void enqueue(int x) {
    if (rear == N - 1) { printf("Queue overflow"); return; }
    if (front == -1) front = 0;
    queue[++rear] = x;
}
void dequeue() {
    if (front == -1) { printf("Queue underflow"); return; }
    printf("Deleted %d", queue[front]);
    if (front == rear) front = rear = -1;
    else front++;
}
```

- **Drawback:** N = 5, insert 5, delete 2 → front = 2, rear = 4. Two places are free but it shows overflow. Solution: **circular queue**.

| Stack | Queue |
|---|---|
| LIFO | FIFO |
| one end (top) | two ends (front, rear) |
| push, pop | enqueue, dequeue |
| Ex: function calls, undo | Ex: printer, CPU scheduling |

### Types of queues

<img src="images/ds/u2_queue_types.png" alt="Deque and priority queue" width="380">

*Fig: Deque and priority queue*

**Definition:** A queue is a linear data structure in which insertion is done at the **rear** end and deletion at the **front** end (FIFO). Based on how insertion and deletion are done, queues are of the following types.

1. **Simple (linear) queue:** insert at rear, delete at front. Freed space at the front is not reused.
2. **Circular queue:** the last position is connected to the first, so freed space is reused. rear = (rear + 1) % size.
3. **Priority queue:** each element has a priority; the highest priority element is removed first; same priority follows FIFO.
4. **Ascending / descending priority queue:** smallest / largest element is removed first.
5. **Deque (double ended queue):** insertion and deletion at both ends.
6. **Input restricted deque:** insertion at one end only, deletion at both ends.
7. **Output restricted deque:** deletion at one end only, insertion at both ends.

**Applications:** CPU scheduling (priority queue), printer spooling (simple queue), buffers (circular queue), undo-redo (deque).

### Circular queue

<img src="images/ds/u2_circular_queue.png" alt="Circular queue wrap-around" width="380">

*Fig: Circular queue wrap-around*

Def: A queue in which the **last position is connected back to the first position**, so freed places are reused.

> $\text{Insert: } rear=(rear+1)\,\%\,N$
>
> $\text{Delete: } front=(front+1)\,\%\,N$

> $\text{Full: } (rear+1)\,\%\,N = front$
>
> $\text{Empty: } front=-1$

- Advantages: reuses space, no shifting, $O(1)$ operations. Disadvantages: fixed size, resizing is difficult.

| Operation (N = 5) | front | rear |
|---|---|---|
| insert 10 20 30 40 50 | 0 | 4 (full) |
| delete 10, 20 | 2 | 4 |
| insert 60 | 2 | 0 |
| insert 70 | 2 | 1 (full) |

Order now: 30 40 50 60 70.

```c
void enqueue(int x) {
    if ((rear + 1) % N == front) { printf("Queue overflow"); return; }
    if (front == -1) front = rear = 0;
    else rear = (rear + 1) % N;
    queue[rear] = x;
}
void dequeue() {
    if (front == -1) { printf("Queue underflow"); return; }
    printf("Deleted %d", queue[front]);
    if (front == rear) front = rear = -1;
    else front = (front + 1) % N;
}
```

| Linear queue | Circular queue |
|---|---|
| straight line | last joined to first |
| freed space not reused | freed space reused |
| full: `rear == N-1` | full: `(rear+1)%N == front` |

### Applications of queues

**Definition:** A queue is used wherever items must be processed in the order in which they arrive (FIFO).

1. **CPU scheduling** (round robin uses circular queue)
2. **Print spooling**
3. **Network buffers**, data packets
4. Call centres, customer service
5. **BFS** of a graph
6. Producer-consumer buffer, audio / video streaming

**Reverse a queue:** dequeue all elements and push into a stack; then pop all and enqueue again. 10 20 30 → 30 20 10.

**Q. Write the algorithms for push(), pop() and display() on a stack using arrays. (imp)**

<img src="images/ds/u2_stack.png" alt="Stack push and pop (LIFO)" width="380">

*Fig: Stack push and pop (LIFO)*

1. Stack is a LIFO list in `stack[N]` with `top = -1`. Empty: `top == -1`, full: `top == N-1`.
2. **push(x):** if `top == N-1` print overflow; else `top = top+1; stack[top] = x`.
3. **pop():** if `top == -1` print underflow; else `x = stack[top]; top = top-1;` return x.
4. **display():** if empty print "Stack is empty"; else print `stack[i]` for i = top down to 0.
5. push, pop $O(1)$, display $O(n)$. Ex: push 10, 20, 30 then pop → 30 is removed, 20 is at top.

**Q. Define a circular queue. Write its insert algorithm and advantages. (imp)**

<img src="images/ds/u2_circular_queue.png" alt="Circular queue wrap-around" width="380">

*Fig: Circular queue wrap-around*

1. A circular queue joins the last position to the first using `(index+1) % N`, so freed places are reused.
2. At first `front = rear = -1`. Empty: `front == -1`. Full: `(rear+1) % N == front`.
3. **enqueue:** if full → overflow; if empty `front = rear = 0`, else `rear = (rear+1) % N`; `queue[rear] = x`.
4. **dequeue:** if empty → underflow; take `queue[front]`; if `front == rear` set both −1, else `front = (front+1) % N`.
5. Advantages: no wasted places, no shifting, $O(1)$. Used in round robin scheduling and buffers.

**Q. Write the algorithm to evaluate a postfix expression with an example. (imp)**

<img src="images/ds/u2_postfix_eval.png" alt="Stack while evaluating 2 5 3 1 ^ * + 5 −" width="380">

*Fig: Stack while evaluating 2 5 3 1 ^ * + 5 −*

1. Take an empty operand stack and scan the postfix from left to right.
2. If the token is an operand, push it.
3. If it is an operator, pop b (right) and a (left), find `a op b` and push the result.
4. At the end exactly one value remains, that is the answer.
5. Ex: `2 5 3 1 ^ * + 5 -` → 3 → 15 → 17 → **12**. Time $O(n)$.

#### 2-mark questions (Unit 2)

- **Stack?** Linear data structure, insert and delete at one end (top), LIFO.
- **Overflow and underflow?** Push into a full stack; pop from an empty stack.
- **Push 20, 52, 85; pop; pop; push D; pop; pop?** Popped order: 85, 52, D, 20.
- **Size and capacity in a dynamic stack?** Elements stored (top+1); places allocated.
- **Applications of stack?** Recursion, infix to postfix, postfix evaluation, undo, balanced parentheses.
- **Postfix of `A+B*C^D`?** `ABCD^*+`. Of `(A+B)*C`? `AB+C*`. Of `A^B^C`? `ABC^^`.
- **Postfix of `(A+B)/B+(C+D)*E-F`?** `AB+B/CD+E*+F-`.
- **Stack and queue?** LIFO one end; FIFO two ends.
- **Circular queue full condition?** `(rear+1) % N == front`.
- **Types of queues?** Simple, circular, priority, deque.
- **Drawback of linear queue?** Freed places at the front cannot be reused.
- **Priority queue? Deque?** Highest priority removed first. Insert and delete at both ends.

---

## Unit 3 - Linked Lists and Hashing

### Linked list and its types

<img src="images/ds/u3_types.png" alt="Singly, doubly and circular linked lists" width="380">

*Fig: Singly, doubly and circular linked lists*

Def: A **linked list** is a linear data structure in which elements (**nodes**) are **not stored in contiguous memory**. Each node has **data** and a **link** to the next node.

`struct Node { int data; struct Node *next; };` (self-referential structure: pointer to its own type)

1. **Singly:** data + next, last node is NULL.
2. **Doubly:** prev + data + next, both directions.
3. **Circular:** last node points to the first node.

| Array | Linked list |
|---|---|
| contiguous memory | not contiguous |
| fixed size | dynamic size |
| random access $O(1)$ | sequential access $O(n)$ |
| insert / delete needs shifting | only pointers change |
| no extra memory | extra pointer per node |

- **Drawbacks:** no random access, binary search not efficient, extra memory for pointers, not cache friendly.
- **Applications:** stacks, queues, adjacency list of graph, hash chains, polynomials, sparse matrix, undo, free memory blocks, long integers.

### Singly linked lists and chains

<img src="images/ds/u3_singly_linked_list.png" alt="Singly linked list – insertion and deletion" width="380">

*Fig: Singly linked list – insertion and deletion*

Def: In a **singly linked list** each node points only to the next node, so we move in one direction only. A **chain** is a singly linked list whose last node is NULL.

p = new node, t = a node, prev = node before t:

| Operation | Steps | Time |
|---|---|---|
| Insert at beginning | `p->next = head; head = p;` | $O(1)$ |
| Insert at position | t at pos−1: `p->next = t->next; t->next = p;` | $O(n)$ |
| Insert at end | t at last: `t->next = p; p->next = NULL;` | $O(n)$ |
| Delete at beginning | `t = head; head = head->next; free(t);` | $O(1)$ |
| Delete at position | `prev->next = t->next; free(t);` | $O(n)$ |
| Delete at end | `prev->next = NULL; free(t);` | $O(n)$ |

Traverse / search / length: `for (t = head; t != NULL; t = t->next) { visit t->data; count++; }`

Note: write `p->next = t->next` first, otherwise the rest of the list is lost.

### Linked stacks and queues

<img src="images/ds/u3_linked_stack_queue.png" alt="Linked stack and linked queue" width="380">

*Fig: Linked stack and linked queue*

Def: Stack or queue built using nodes. There is **no fixed size**; overflow only when memory is full.

- **Push:** `p->next = top; top = p;`
- **Pop:** `t = top; top = top->next; free(t);` (underflow if `top == NULL`)
- **Enqueue:** if empty `front = rear = p;` else `rear->next = p; rear = p;`
- **Dequeue:** `t = front; front = front->next; free(t);` if `front == NULL` then `rear = NULL`.
- All are $O(1)$. Other stack operations: peek, count, change, display.
- Queue uses: disk / CPU scheduling, interrupts, call centres.

### Polynomials (linked)

<img src="images/ds/u3_polynomial.png" alt="Polynomial as a linked list" width="380">

*Fig: Polynomial as a linked list*

Def: A polynomial $a_nx^n+\dots+a_0$ is stored as nodes **(coefficient, exponent, next)**, only non-zero terms.

| Array | Linked list |
|---|---|
| $3x^3+2x^2+1$ → [1, 0, 2, 3] | (3,3) → (2,2) → (1,0) |
| direct access by power | must traverse |
| wastes space for zero terms | only non-zero terms |

Addition (a, b = first terms):
1. While both are not NULL, compare exponents.
2. Equal → add the coefficients, move both.
3. Not equal → copy the term with bigger exponent, move that one.
4. Copy the remaining terms. Time $O(m+n)$.

Ex: $(3x^3+2x^2+1)+(4x^3+5x+2)=$ **$7x^3+2x^2+5x+3$**

- Other operations: subtraction, multiplication (every term × every term), division, differentiation, evaluation.
- **Horner's method:** $3x^3+2x^2+1=((3x+2)x+0)x+1$. At x = 2: 3 → 8 → 16 → **33**.

### Circular linked lists

<img src="images/ds/u3_circular_linked_list.png" alt="Circular linked list" width="380">

*Fig: Circular linked list*

<img src="images/ds/u3_cll_ops.png" alt="Circular list – insert at beginning, delete at end" width="380">

*Fig: Circular list – insert at beginning, delete at end*

Def: Linked list in which the **last node points back to the first node** (no NULL).

- Traverse: `t = head; do { print t->data; t = t->next; } while (t != head);`

| Operation | Steps |
|---|---|
| Insert at beginning | `p->next = head; tail->next = p; head = p;` |
| Insert at end | `p->next = head; tail->next = p; tail = p;` |
| Insert at position | t at pos−1: `p->next = t->next; t->next = p;` |
| Delete at beginning | `t = head; head = head->next; tail->next = head; free(t);` |
| Delete at end | `prev->next = head; tail = prev; free(t);` |
| Delete at position | `prev->next = t->next; free(t);` |

- **Insert at end in $O(1)$ with only head:** insert p after head, **swap the data** of head and p, then `head = p;` (old head becomes the last node).
- Deleted nodes can be kept in an **available space list** and used again.
- Uses: round robin scheduling, circular queue.

### Equivalence classes

<img src="images/ds/u3_equivalence.png" alt="Lists after reading all the pairs" width="380">

*Fig: Lists after reading all the pairs*

Def: A relation that is **reflexive, symmetric and transitive** is an **equivalence relation**. It divides the set into disjoint groups called **equivalence classes**.

Algorithm:
1. Phase 1: for every pair i ≡ j, put j in list `seq[i]` and i in list `seq[j]`.
2. Phase 2: take an element not yet printed, print it and everything in its list, then their lists also (using a stack). That is one class.
3. Repeat for the next element not printed. Time $O(m+n)$.

**Q. S = {0..11}, pairs 0≡4, 3≡1, 6≡10, 8≡9, 7≡4, 6≡8, 3≡5, 2≡11, 11≡0. Find the classes.**

Sol: 0≡4, 7≡4 → {0, 4, 7}

2≡11, 11≡0 → 2 and 11 also join 0 → {0, 2, 4, 7, 11}

3≡1, 3≡5 → {1, 3, 5}

6≡10, 8≡9, 6≡8 → {6, 8, 9, 10}

**∴ {0,2,4,7,11}, {1,3,5}, {6,8,9,10}**

### Sparse matrices (linked, CSR, CSC)

<img src="images/ds/u3_sparse_linked.png" alt="Linked representation of a sparse matrix" width="380">

*Fig: Linked representation of a sparse matrix*

Def: Only the non-zero elements are stored.

1. **Triplet list:** (row, col, value).
2. **Linked form:** node (row, col, value, down, right) with **header nodes** for rows and columns.
3. **CSR (Compressed Sparse Row):** `values[]`, `col_index[]`, `row_start[]`, stored row-wise.
4. **CSC (Compressed Sparse Column):** `values[]`, `row_index[]`, `col_start[]`, stored column-wise. Difficult to update.

Ex: rows 0 0 1 0 / 7 0 0 0 / 0 8 1 0 / 4 0 0 2

| CSR | | CSC | |
|---|---|---|---|
| values | 1 7 8 1 4 2 | values | 7 4 8 1 1 2 |
| col_index | 2 0 1 2 0 3 | row_index | 1 3 2 0 2 3 |
| row_start | 0 1 2 4 6 | col_start | 0 2 3 5 6 |

- Uses: large linear systems, graphs, machine learning, image processing.

### Doubly linked lists

<img src="images/ds/u3_dll_ops.png" alt="Doubly linked list – insertion and deletion" width="380">

*Fig: Doubly linked list – insertion and deletion*

Def: Each node has **prev, data, next**, so we can traverse **forward and backward**.

`struct Node { struct Node *prev; int data; struct Node *next; };`

| Operation | Steps |
|---|---|
| Insert at front | `p->next = head; head->prev = p; head = p;` |
| Insert at end | t at last: `t->next = p; p->prev = t;` |
| Insert at position | t at pos−1: `p->next = t->next; p->prev = t; t->next->prev = p; t->next = p;` |
| Delete at front | `t = head; head = head->next; head->prev = NULL; free(t);` |
| Delete at end | `t->prev->next = NULL; free(t);` |
| Delete at position | `t->prev->next = t->next; t->next->prev = t->prev; free(t);` |

<img src="images/ds/u3_doubly_linked_list.png" alt="Doubly linked list" width="380">

*Fig: Doubly linked list*

| Singly | Doubly |
|---|---|
| one pointer (next) | two pointers (prev, next) |
| forward only | forward and backward |
| less memory | more memory |

### Hashing, hash table, static hashing

<img src="images/ds/u3_hashing.png" alt="Hash function, hash table and collision" width="380">

*Fig: Hash function, hash table and collision*

Def: **Hashing** is a searching technique in which a **hash function** converts a key into an index of a table. Search takes $O(1)$ (linear search $O(n)$, binary $O(\log n)$).

- **Hash table:** array that stores the keys at the index given by the hash function.
- **Bucket / slot:** one place (index) of the table is a bucket; a bucket can have one or more slots.
- **Collision:** two keys get the same index. Ex: 23 % 10 = 3 and 93 % 10 = 3.
- **Synonyms:** different keys with the same hash value.
- **Overflow:** key is hashed into a bucket which is already **full**.
- **Load factor:** (n keys, b buckets, s slots)

> $\alpha=\dfrac{n}{s\,b}$
>
> $(\text{for one slot: } \alpha=n/m)$

| Static hashing | Dynamic hashing |
|---|---|
| table size is **fixed** | table grows and shrinks |
| more overflow when it fills | less overflow |
| simple | complex |

- **Good hash function:** deterministic, uniform distribution, few collisions, fast to compute.
- Applications: searching, databases (indexing), checking data integrity.

### Hash functions

**Definition:** A hash function maps a key to an index (address) of the hash table: h(key) = index. A good hash function is easy to compute, uses all of the table and gives few collisions.

**Types:**

1. **Division:** h(k) = k % m (m prime). Keys 42, 23, 34, 93, 77, m = 10 → 2, 3, 4, 3 (collision), 7.
2. **Mid-square:** square the key, take the middle digits. $47^2=2209$ → **20**, $89^2=7921$ → **92**, $56^2=3136$ → **13**.
3. **Digit folding:** break the key into parts and add. 12465512 → 124 + 655 + 12 = 791, 791 % 1000 = **791**.
4. **Multiplicative:** A = 0.618033 (Knuth). m = 10: 34 → 0, 41 → 3, 7 → 3 (collision).
5. **Collision:** when two keys get the same index (like 23 and 93 above); it is resolved by chaining or open addressing.

> $h(k)=\lfloor (m\times k\times A) \bmod m \rfloor$

Note: $23^2=529$ is 3 digits; write 0529, middle digits are 52 (not 29).

### Overflow handling (collision resolution)

<img src="images/ds/u3_collision.png" alt="Separate chaining and linear probing" width="380">

*Fig: Separate chaining and linear probing*

**Definition:** When a key hashes to a bucket that is already full, it is called overflow (collision). Collision resolution is the method of finding another place for that key.

| Method | Other name | Types |
|---|---|---|
| **Open hashing** | closed addressing | separate chaining |
| **Closed hashing** | open addressing | linear, quadratic probing, double hashing |

- **Separate chaining:** each slot has a linked list; all keys with same index go in that list.
- **Open addressing:** all keys are inside the table; on collision search (**probe**) for another empty slot.

> $\text{Linear: } (h(k)+i)\bmod m$

> $\text{Quadratic: } (h(k)+c_1 i+c_2 i^2)\bmod m$
>
> $\text{or } (h(k)+i^2)\bmod m$

> $\text{Double hashing: } (h_1(k)+i\,h_2(k))\bmod m$

- $h_2(k)$ must not be 0 (infinite loop) and must be relatively prime to m.

| Linear | Quadratic | Double |
|---|---|---|
| next slot one by one | 1, 4, 9 ... away | step from 2nd hash function |
| **primary clustering** | **secondary clustering** | almost no clustering |
| simplest | medium | more calculation |

- Primary clustering: long blocks of filled slots. Secondary clustering: keys with same home index follow the same path.

**Q. Insert 50, 700, 76, 85, 92, 73, 101 in a table of size 7 using linear probing. (imp)**

Sol: h(k) = k % 7

| Key | k % 7 | Placed at |
|---|---|---|
| 50 | 1 | 1 |
| 700 | 0 | 0 |
| 76 | 6 | 6 |
| 85 | 1 (full) | 2 |
| 92 | 1, 2 (full) | 3 |
| 73 | 3 (full) | 4 |
| 101 | 3, 4 (full) | 5 |

**∴ 0:700 1:50 2:85 3:92 4:73 5:101 6:76**

**Q. Insert 10, 20, 30, 40, 50, 15 in a table of size 7 using quadratic probing.**

<img src="images/ds/u3_quad_double.png" alt="Quadratic probing (m = 7) and double hashing (m = 11)" width="380">

*Fig: Quadratic probing (m = 7) and double hashing (m = 11)*

Sol: 10 → 3, 20 → 6, 30 → 2, 40 → 5, 50 → 1

15 → 15 % 7 = 1 (full)

i = 1: (1+1) % 7 = 2 full, i = 2: (1+4) % 7 = 5 full, i = 3: (1+9) % 7 = 3 full, i = 4: (1+16) % 7 = 3 full, i = 5: (1+25) % 7 = 5 full

**∴ 15 cannot be placed**, even though slots 0 and 4 are free.

**Q. Insert 27, 18, 29, 28 using double hashing, m = 11, h₁ = k % 11, h₂ = 1 + (k % 10).**

Sol: 27: 27 % 11 = 5 → slot **5**

18: 18 % 11 = 7 → slot **7**

29: 29 % 11 = 7 (full), h₂ = 1+9 = 10, (7 + 10) % 11 = **6**

28: 28 % 11 = 6 (full), h₂ = 1+8 = 9, (6 + 9) % 11 = **4**

**Q. Insert 3, 8, 102, 23, 4, 10, 9, 12, 44, 15 using h(k) = (2k + 5) mod 11 and linear probing. (imp)**

| Key | (2k+5) % 11 | Placed at |
|---|---|---|
| 3 | 0 | 0 |
| 8 | 10 | 10 |
| 102 | 0 (full) | 1 |
| 23 | 7 | 7 |
| 4 | 2 | 2 |
| 10 | 3 | 3 |
| 9 | 1 (full), 2, 3 full | 4 |
| 12 | 7 (full) | 8 |
| 44 | 5 | 5 |
| 15 | 2 to 5 full | 6 |

**∴ 0:3 1:102 2:4 3:10 4:9 5:44 6:15 7:23 8:12 9:empty 10:8**

### Theoretical evaluation of overflow techniques

Def: Average number of comparisons in a **successful** search ($S_n$) and **unsuccessful** search ($U_n$) in terms of load factor α.

| Method | $S_n$ | $U_n$ |
|---|---|---|
| **Linear probing** | $\frac12[1+\frac{1}{1-\alpha}]$ | $\frac12[1+\frac{1}{(1-\alpha)^2}]$ |
| **Quadratic / double** | $-\frac{1}{\alpha}\ln(1-\alpha)$ | $\frac{1}{1-\alpha}$ |
| **Chaining** | $1+\frac{\alpha}{2}$ | $\alpha$ |

Ex: α = 0.5 → linear 1.5 and 2.5, chaining 1.25 and 0.5.

Hence chaining is best, linear probing is the worst when the table is nearly full. Keep α below 0.75.

**Q. Define a singly linked list. Write algorithms for traversing, searching, insertion and deletion. (imp)**

<img src="images/ds/u3_singly_linked_list.png" alt="Singly linked list – insertion and deletion" width="380">

*Fig: Singly linked list – insertion and deletion*

1. A singly linked list is a chain of nodes `struct Node { int data; struct Node *next; };` starting from `head`; last `next` is NULL.
2. **Traverse / search:** `t = head; while (t != NULL) { print or compare t->data; t = t->next; }` $O(n)$.
3. **Insert:** at beginning `p->next = head; head = p;`. At a position, move t to pos−1, `p->next = t->next; t->next = p;`. At end, move t to last node, `t->next = p;`.
4. **Delete:** at beginning `t = head; head = head->next; free(t);`. At a position or end, keep prev, `prev->next = t->next; free(t);`.
5. Advantages: dynamic size, no shifting. Drawbacks: no random access, extra pointer memory.

**Q. Explain hashing and collision resolution with an example. (imp)**

<img src="images/ds/u3_collision.png" alt="Separate chaining and linear probing" width="380">

*Fig: Separate chaining and linear probing*

1. Hashing converts a key into a table index using a hash function, so search is $O(1)$. A good hash function is deterministic, uniform, fast and gives few collisions.
2. Hash functions: division `k % m`, mid-square, digit folding, multiplicative.
3. Collision: two keys get the same index (23 and 93 with % 10).
4. **Separate chaining** (open hashing) keeps a linked list in each slot. **Open addressing** (closed hashing) finds another slot by linear probing, quadratic probing or double hashing.
5. Ex: linear probing, m = 7, keys 50, 700, 76, 85, 92, 73, 101 → `700 50 85 92 73 101 76`.

#### 2-mark questions (Unit 3)

- **Linked list?** Linear data structure of nodes not in contiguous memory; each node has data and link to next.
- **Self-referential structure?** Structure that has a pointer to its own type. Ex: `struct Node`.
- **Singly and doubly linked list?** One next pointer, forward only; prev and next pointers, both directions.
- **Circular list?** Last node points back to the first node.
- **Array and linked list?** Contiguous, fixed size, random access; non-contiguous, dynamic, sequential access.
- **Equivalence class?** Elements related to each other under a reflexive, symmetric and transitive relation.
- **Three arrays of CSR?** values, col_index, row_start.
- **Hashing? Hash table?** Converting a key to an index by a hash function. The array that stores the keys at those indices.
- **Properties of a good hash function?** Deterministic, uniform, few collisions, fast.
- **Collision and overflow?** Two keys get the same index; key comes to a full bucket.
- **Load factor?** $\alpha=n/m$ = keys stored / table size.
- **Static hashing?** Table size is fixed.
- **Open and closed hashing?** Separate chaining; open addressing (probing).
- **Primary and secondary clustering?** Blocks of filled slots (linear); same probe path (quadratic).
- **Mid-square hash of 56?** $56^2=3136$ → 13.

---

## Unit 4 - Trees

### Trees - introduction

<img src="images/ds/u4_tree_terms.png" alt="Tree terminology" width="380">

*Fig: Tree terminology*

Def: A **tree** is a non-linear **hierarchical** data structure of nodes connected by edges (parent-child relationship).

| Term | Meaning |
|---|---|
| **Root** | top node, only one |
| **Edge** | connection between two nodes |
| **Parent / child** | nearer to root / away from root |
| **Leaf** | node with no children |
| **Siblings** | children of same parent |
| **Degree** | number of children of a node |
| **Depth / level** | path length from root to the node |
| **Height** | longest path from root to a leaf |
| **Subtree** | node with all its descendants |
| **Forest** | set of disjoint trees |

- A tree with n nodes has **n − 1 edges**.
- Types: general tree, binary tree, BST, balanced tree (AVL, red-black), heap, B tree, B+ tree.
- Applications: file systems, network routing, syntax trees, databases (B tree), decision trees in AI.

### Binary trees

<img src="images/ds/u4_binary_tree_types.png" alt="Strict and complete binary trees" width="380">

*Fig: Strict and complete binary trees*

Def: A tree in which every node has **at most two children**, left and right.

- **Strict (full):** every node has 0 or 2 children.
- **Complete:** all levels full except the last, which is filled from left to right.
- **Skewed:** every node has only a left child, or only a right child.

| General tree | Binary tree |
|---|---|
| any number of children | at most 2 children |
| no left / right order | left and right are different |

Properties (root at level 0):

> $\text{Max nodes at level } l=2^l$
>
> $\text{Max nodes of height } h=2^{h+1}-1$

> $\text{Leaves } n_0=n_2+1$
>
> $\text{Height of complete tree}=\lfloor\log_2 n\rfloor$

($n_2$ = nodes with two children. If root is counted as level 1, depth k has max $2^k-1$ nodes.)

### Representation of binary tree

<img src="images/ds/u4_linked_tree.png" alt="Linked representation" width="380">

*Fig: Linked representation*

**Definition:** A binary tree is stored in memory in two ways: (1) array (sequential) representation (2) linked representation.

1. **Array:** root at index 0. Wastes space for skewed tree, best for complete tree.

> $\text{left}=2i+1$
>
> $\text{right}=2i+2$
>
> $\text{parent}=\lfloor (i-1)/2\rfloor$

2. **Linked:** each node has three fields: left pointer, data and right pointer. A leaf has both pointers NULL.
3. Array method needs no pointers but wastes space; a skewed tree of n nodes needs up to $2^n-1$ places.
4. Linked method uses only the needed memory and insertion and deletion are easy, but extra space is used for pointers.
5. **Operations:** build (level order with a queue), copy, **mirror** (swap left and right of every node), delete (postorder), search.

### Binary tree traversals

<img src="images/ds/u4_traversals.png" alt="Tree traversals" width="380">

*Fig: Tree traversals*

Def: **Traversal** is visiting every node of the tree **exactly once**.

| Traversal | Order | Use |
|---|---|---|
| **Inorder** | Left, Root, Right | sorted order of BST |
| **Preorder** | Root, Left, Right | copy a tree |
| **Postorder** | Left, Right, Root | delete tree, evaluate expression |
| **Level order** | level by level (queue) | nodes at a depth |

```c
void inorder(struct Node *p) {
    if (p == NULL) return;
    inorder(p->left);
    printf("%d ", p->data);
    inorder(p->right);
}
```

Preorder: print first. Postorder: print last. Level order: enqueue root; dequeue a node, print it, enqueue its children; repeat.

| DFS | BFS |
|---|---|
| in, pre, post order | level order |
| goes deep, then backtracks | level by level |
| stack / recursion | queue |
| space $O(h)$ (height) | space $O(w)$ (width) |

### Heaps

<img src="images/ds/u4_heap.png" alt="Max heap and its array" width="380">

*Fig: Max heap and its array*

Def: A **heap** is a **complete binary tree** that satisfies the **heap property**.

- **Max heap:** parent ≥ children, maximum at root. **Min heap:** parent ≤ children, minimum at root.
- Array: left 2i+1, right 2i+2, parent (i−1)/2. Building a heap takes $O(n)$ (start from last non-leaf node $n/2-1$).
- **Insert:** put at the end, swap with parent while it is larger (**heapify up**). $O(\log n)$
- **Delete root:** put last element at root, swap with the larger child till correct (**heapify down**). $O(\log n)$
- Uses: priority queue, heap sort, Dijkstra's algorithm.

<img src="images/ds/u4_heap_insert.png" alt="Inserting 15 into the heap" width="380">

*Fig: Inserting 15 into the heap*

**Q. Insert 15 into max heap 10, 5, 3, 2, 4. Then delete the root from 10, 5, 3, 2, 4.**

Sol: Insert: 10 5 3 2 4 **15** → 15 > 3, swap → 10 5 **15** 2 4 3 → 15 > 10, swap → **15 5 10 2 4 3**

Delete 10: last element 4 to root → **4** 5 3 2 → 4 < 5, swap → **5 4 3 2**

**Q. Construct a max heap by inserting 18, 15, 25, 6, 45, 50. (imp)**

| Insert | Heap array |
|---|---|
| 18 | 18 |
| 15 | 18 15 |
| 25 | 25 15 18 |
| 6 | 25 15 18 6 |
| 45 | 45 25 18 6 15 |
| 50 | 50 25 45 6 15 18 |

**∴ Max heap = 50 25 45 6 15 18**

### Binary search tree (BST)

<img src="images/ds/u4_bst.png" alt="Binary search tree" width="380">

*Fig: Binary search tree*

Def: A binary tree in which for every node, all values in the **left subtree are less** and all values in the **right subtree are greater** than the node.

- **Search:** compare with node; smaller → go left, larger → go right, equal → found, NULL → not found.
- **Insert:** search the place in the same way, attach the new node where NULL is found (always a leaf).

```c
struct Node *insert(struct Node *p, int x) {
    if (p == NULL) return createNode(x);
    if (x < p->data) p->left = insert(p->left, x);
    else if (x > p->data) p->right = insert(p->right, x);
    return p;
}
struct Node *search(struct Node *p, int x) {
    while (p != NULL && p->data != x)
        p = (x < p->data) ? p->left : p->right;
    return p;              /* NULL = not found */
}
```

**Deletion (3 cases):**

<img src="images/ds/u4_bst_delete.png" alt="BST deletion – three cases" width="380">

*Fig: BST deletion – three cases*

1. **No child (leaf):** just remove it.
2. **One child:** replace the node with its child.
3. **Two children:** copy the **inorder successor** (smallest of right subtree) into the node, then delete the successor. Inorder predecessor (largest of left subtree) can also be used.

> $\text{Time}=O(h)$
>
> $O(\log n)\text{ balanced}$
>
> $O(n)\text{ skewed}$

- Advantages: fast operations, sorted order. Disadvantage: becomes slow when skewed, so balancing (AVL) is needed.
- Applications: database indexing, dynamic sets, range queries.

**Q. Construct a BST for 50, 30, 20, 40, 70, 60, 80 and write the traversals. (imp)**

Sol: 50 is root. 30 < 50 → left. 20 → left of 30. 40 → right of 30. 70 > 50 → right. 60 → left of 70. 80 → right of 70.

Pre: 50 30 20 40 70 60 80

In: 20 30 40 50 60 70 80 (sorted)

Post: 20 40 30 60 80 70 50

Level: 50 30 70 20 40 60 80

Delete 50: successor is 60, so 60 becomes the root.

### AVL trees

<img src="images/ds/u4_avl_rotations.png" alt="AVL rotations – LL, RR, LR, RL" width="380">

*Fig: AVL rotations – LL, RR, LR, RL*

Def: An **AVL tree** (Adelson-Velsky and Landis) is a **self-balancing BST** in which the balance factor of every node is **−1, 0 or +1**.

> $BF=h(\text{left subtree})-h(\text{right subtree})$

- **Search:** same as BST, $O(\log n)$ always.
- **Insertion:**
 1. Insert as in BST.
 2. Update the heights and find BF of each ancestor.
 3. If BF is +2 or −2, rotate:

| Case | New node is in | Rotation |
|---|---|---|
| **LL** | left of left child | right rotation |
| **RR** | right of right child | left rotation |
| **LR** | right of left child | left on child, then right |
| **RL** | left of right child | right on child, then left |

- **Deletion:** delete as in BST, find BF of ancestors, rotate.
 BF = +2: left child BF ≥ 0 → LL, < 0 → LR. BF = −2: right child BF ≤ 0 → RR, > 0 → RL.

| BST | AVL tree |
|---|---|
| may become skewed | always balanced |
| no balance factor | BF = −1, 0, +1 |
| no rotations | rotations needed |
| worst case $O(n)$ | worst case $O(\log n)$ |

- Advantages: always $O(\log n)$. Disadvantages: rotations are complex, extra space to store height.
- Applications: databases, file systems, memory management.

**Q. Construct an AVL tree for 10, 20, 30, 40, 50, 25.**

<img src="images/ds/u4_avl_insert.png" alt="AVL insertion of 10, 20, 30, 40, 50, 25" width="380">

*Fig: AVL insertion of 10, 20, 30, 40, 50, 25*

| Insert | Unbalanced | Rotation |
|---|---|---|
| 10, 20 | - | - |
| 30 | 10 (BF −2) | RR: left rotate 10, root 20 |
| 40 | - | - |
| 50 | 30 (BF −2) | RR: left rotate 30 |
| 25 | 20 (BF −2) | RL: right rotate 40, left rotate 20 |

**∴ root 30, left 20 (10, 25), right 40 (–, 50)**

**Q. Construct an AVL tree for 17, 25, 19, 23, 75. (imp)**

<img src="images/ds/u4_avl_example.png" alt="AVL insertion of 17, 25, 19, 23, 75" width="380">

*Fig: AVL insertion of 17, 25, 19, 23, 75*

Sol: 17, 25, 19 → 17 has BF −2 (RL case)

rightRotate(25), then leftRotate(17) → root 19 (17, 25)

23 → left of 25, 75 → right of 25, no rotation

**∴ root 19, left 17, right 25 (23, 75)**

**Q. What is a BST? Construct one and write its traversals. (imp)**

<img src="images/ds/u4_bst.png" alt="Binary search tree" width="380">

*Fig: Binary search tree*

1. A BST is a binary tree where left subtree values < node < right subtree values. Each node has left, data, right.
2. Insertion: start at root, go left if smaller, right if larger, attach the new node at the first NULL.
3. For 50, 30, 20, 40, 70, 60, 80: root 50; children 30 and 70; 20 and 40 under 30; 60 and 80 under 70.
4. Pre 50 30 20 40 70 60 80; In 20 30 40 50 60 70 80; Post 20 40 30 60 80 70 50.
5. Search, insert, delete are $O(h)$: $O(\log n)$ balanced, $O(n)$ skewed.

**Q. What is an AVL tree? Explain the rotations used during insertion. (imp)**

<img src="images/ds/u4_avl_rotations.png" alt="AVL rotations – LL, RR, LR, RL" width="380">

*Fig: AVL rotations – LL, RR, LR, RL*

1. AVL tree is a self-balancing BST with BF = h(left) − h(right) = −1, 0 or 1 at every node.
2. After inserting as in BST, update heights. A node with BF = ±2 is unbalanced.
3. **LL** → single right rotation: left child becomes root, old root becomes its right child. **RR** → single left rotation.
4. **LR** → left rotation on left child, then right rotation on root. **RL** → right rotation on right child, then left rotation on root.
5. Ex: 17, 25, 19 is an RL case → becomes 19 (17, 25). All operations are $O(\log n)$.

**Q. Explain binary tree traversal techniques with an example. (imp)**

<img src="images/ds/u4_traversals.png" alt="Tree traversals" width="380">

*Fig: Tree traversals*

1. Traversal visits every node once. Depth first: pre, in, post. Breadth first: level order.
2. **Inorder (L, Root, R):** `inorder(left); visit; inorder(right)`. Gives sorted order of a BST.
3. **Preorder (Root, L, R):** to copy a tree. **Postorder (L, R, Root):** to delete a tree, evaluate expressions.
4. **Level order:** enqueue root; dequeue a node, visit it, enqueue its children; repeat.
5. For BST 50, 30, 20, 40, 70, 60, 80: In = 20 30 40 50 60 70 80, Pre = 50 30 20 40 70 60 80, Post = 20 40 30 60 80 70 50, Level = 50 30 70 20 40 60 80.

#### 2-mark questions (Unit 4)

- **Tree?** Non-linear hierarchical data structure of nodes connected by edges, with one root.
- **Binary tree?** Every node has at most two children.
- **Strict and complete binary tree?** Every node has 0 or 2 children; all levels full except last, filled left to right.
- **Height and depth?** Longest path from root to leaf; path length from root to that node.
- **Max nodes in binary tree of height h?** $2^{h+1}-1$.
- **Traversal? Types?** Visiting all nodes once. Inorder, preorder, postorder, level order.
- **Heap?** Complete binary tree with heap property (max heap / min heap).
- **Heapify?** Restoring the heap property by swapping a node with its larger child. $O(\log n)$.
- **Children of index i in a heap?** 2i+1, 2i+2; parent (i−1)/2.
- **BST?** Left subtree values less, right subtree values greater than the node.
- **Inorder of a BST?** Ascending sorted order.
- **Inorder successor?** Smallest value in the right subtree.
- **Balance factor?** Height(left) − height(right); allowed −1, 0, 1.
- **AVL rotations?** LL, RR, LR, RL.

---

## Unit 5 - Graphs, Sorting and Searching

### Graph ADT

<img src="images/ds/u5_graph_types.png" alt="Types of graph and their representation" width="380">

*Fig: Types of graph and their representation*

Def: A **graph** G = (V, E) is a **non-linear** data structure with a finite set of **vertices V** and a set of **edges E** connecting pairs of vertices.

| Tree | Graph |
|---|---|
| one path between two nodes | many paths |
| has a root | no root |
| no loops | can have loops |
| N−1 edges | any number of edges |
| hierarchical model | network model |

Types:
1. **Directed (digraph):** edges have arrows, one way. **Undirected:** no arrows, both ways.
2. **Weighted:** each edge has a number (cost, distance). **Unweighted:** all edges same weight.

Terms:
- **Degree:** number of edges at a vertex. In digraph: **in-degree** (coming in), **out-degree** (going out).
- **Adjacent:** two vertices joined by an edge. **Path:** sequence of vertices joined by edges. **Cycle:** path that ends where it started.
- **Connected graph:** there is a path between every pair of vertices.

> $\text{Max edges: undirected}=\dfrac{n(n-1)}{2}$
>
> $\text{directed}=n(n-1)$

ADT operations: create, insertVertex, insertEdge, deleteVertex, deleteEdge, isEmpty, adjacent.

| Adjacency matrix | Adjacency list |
|---|---|
| n × n array, 1 if edge else 0 | linked list for each vertex |
| space $O(n^2)$ | space $O(n+e)$ |
| checking an edge $O(1)$ | search the list |
| for dense graph | for sparse graph |

- Applications: social networks, maps / GPS, flights, world wide web.

### DFS and BFS

<img src="images/ds/u5_bfs_dfs.png" alt="BFS and DFS order" width="380">

*Fig: BFS and DFS order*

Def: **BFS (Breadth First Search)** visits all neighbours of a vertex first, then the next level. Uses a **queue**.

Def: **DFS (Depth First Search)** goes as deep as possible along a branch, then **backtracks**. Uses a **stack** / recursion.

| BFS(start) | DFS(v) |
|---|---|
| 1. mark start visited, enqueue it | 1. mark v visited, print it |
| 2. dequeue a vertex, print it | 2. for each unvisited neighbour w, call DFS(w) |
| 3. enqueue all its unvisited neighbours, mark them | 3. if no unvisited neighbour, backtrack |
| 4. repeat till queue is empty | 4. stop when back at the start |

**Q. Edges 1-2, 1-3, 1-4, 2-5, 4-6, 5-6, 3-4. Find BFS and DFS from 1. (imp)**

BFS:

| Dequeue | Enqueue | Queue |
|---|---|---|
| - | 1 | 1 |
| 1 | 2, 3, 4 | 2 3 4 |
| 2 | 5 | 3 4 5 |
| 3 | - | 4 5 |
| 4 | 6 | 5 6 |
| 5, 6 | - | empty |

**∴ BFS = 1 2 3 4 5 6**

DFS: 1 → 2 → 5 → 6 → 4 → 3 (always go to the first unvisited neighbour)

**∴ DFS = 1 2 5 6 4 3**

Note: 1 2 5 3 4 6 is wrong, because after 5 the only unvisited neighbour is 6.

| BFS | DFS |
|---|---|
| queue (FIFO) | stack (LIFO) / recursion |
| level by level | deep, then backtrack |
| complete | complete if tree is finite |
| optimal for equal edge cost | not optimal |
| shortest path | finding cycles, mazes |

Time: $O(n^2)$ with matrix, $O(n+e)$ with list.

**Q. Directed graph A: B, D; B: C, F; C: E, G, H; D: F; E: B, F; F: A; G: E, H; H: A. Find DFS from A.**

<img src="images/ds/u5_dfs.png" alt="DFS starting from A" width="380">

*Fig: DFS starting from A*

Sol: A → B → C → E → F (F goes to A, visited, so backtrack to C) → G → H (backtrack to A) → D

**∴ DFS = A B C E F G H D**

### Spanning tree

**Definition:** A spanning tree of a connected graph G is a subgraph that has all **V vertices**, **V − 1 edges** and **no cycle**.

1. A graph can have many spanning trees.
2. The spanning tree with the least total edge weight is the **Minimum Cost Spanning Tree (MST)**.
3. Adding one more edge to a spanning tree makes a cycle; removing one edge disconnects it.
4. A complete graph with n vertices has $n^{n-2}$ spanning trees (Cayley).
5. **Greedy method:** take the best (cheapest) choice at each step. Kruskal's and Prim's both use it.
6. **Applications:** network cable layout, road and pipeline design, clustering.

### Kruskal's algorithm

<img src="images/ds/u5_kruskal.png" alt="Kruskal's algorithm" width="380">

*Fig: Kruskal's algorithm*

**Definition:** Kruskal's algorithm finds the minimum cost spanning tree by adding edges in increasing order of weight, skipping any edge that forms a cycle.

1. Treat every vertex as a separate tree (forest).
2. **Sort all the edges** in ascending order of weight.
3. Take the smallest edge. If it joins two **different components** add it; if it forms a **cycle** reject it (checked by **union-find**).
4. Stop when there are V − 1 edges. Time $O(E\log E)$.

**Q. Find the MST: AB 1, DE 2, BC 3, CD 4, AE 5, AC 7, AD 10. (imp)**

| Edge | Weight | Decision |
|---|---|---|
| AB | 1 | add |
| DE | 2 | add |
| BC | 3 | add |
| CD | 4 | add |
| AE | 5 | reject (cycle) |
| AC | 7 | reject (cycle) |
| AD | 10 | reject (cycle) |

**∴ MST cost = 1 + 2 + 3 + 4 = 10**

Ex: edges 0-1 10, 0-2 6, 0-3 5, 1-3 15, 2-3 4 → add 2-3 (4), 0-3 (5), reject 0-2 (cycle), add 0-1 (10) → cost **19**.

### Prim's algorithm

<img src="images/ds/u5_prim.png" alt="Prim's algorithm" width="380">

*Fig: Prim's algorithm*

**Definition:** Prim's algorithm finds the minimum cost spanning tree by growing one tree from a starting vertex, each time adding the cheapest edge joining the tree to a new vertex.

The graph must be **weighted, connected and undirected**.

1. Start from any vertex.
2. Select the **smallest edge** from a vertex inside the tree to a vertex outside it. Add it.
3. Repeat till all vertices are included. Time $O(V^2)$.

Program uses arrays `key[]`, `parent[]`, `mstSet[]` and a function `minKey()`.

**Q. Find the MST: 1-2 28, 1-6 10, 2-3 16, 2-7 14, 3-4 12, 4-5 22, 4-7 18, 5-6 25, 5-7 24. (imp)**

| Step | Edges to choose from | Add |
|---|---|---|
| 1 | 1-6 (10), 1-2 (28) | 1-6 (10) |
| 2 | 6-5 (25), 1-2 (28) | 6-5 (25) |
| 3 | 5-4 (22), 5-7 (24), 1-2 (28) | 5-4 (22) |
| 4 | 4-3 (12), 4-7 (18), 5-7 (24), 1-2 (28) | 4-3 (12) |
| 5 | 3-2 (16), 4-7 (18), 5-7 (24), 1-2 (28) | 3-2 (16) |
| 6 | 2-7 (14), 4-7 (18), 5-7 (24) | 2-7 (14) |

**∴ MST cost = 10 + 25 + 22 + 12 + 16 + 14 = 99**

| Prim's | Kruskal's |
|---|---|
| starts from a vertex | starts from smallest edge |
| grows one tree | joins a forest |
| no sorting | sorts all edges |
| $O(V^2)$, dense graph | $O(E\log E)$, sparse graph |

### Sorting - basic terms

**Definition:** Sorting is arranging the elements (records) in ascending or descending order of a key.

- **Sorting:** arranging elements in ascending or descending order.
- **Internal sorting:** all data in main memory. **External sorting:** data on disk.
- **Stable sort:** equal keys keep their original order. Ex: insertion, merge, bubble, radix.
- **In-place sort:** needs no extra array. Ex: insertion, selection, quick, heap, shell.
- **Divide and conquer:** divide the problem, solve the parts, combine. Ex: quick, merge.

### Insertion sort

<img src="images/ds/u5_insertion_sort.png" alt="Insertion sort passes" width="380">

*Fig: Insertion sort passes*

Def: Takes one element (**key**) at a time and inserts it in its correct place in the sorted part, like arranging playing cards.

```c
for (i = 1; i < n; i++) {
    key = a[i];
    for (j = i - 1; j >= 0 && a[j] > key; j--)
        a[j + 1] = a[j];
    a[j + 1] = key;
}
```

**Q. Sort 7, 2, 4, 10, 3.**

| Key | Array |
|---|---|
| 2 | 2 7 4 10 3 |
| 4 | 2 4 7 10 3 |
| 10 | 2 4 7 10 3 |
| 3 | **2 3 4 7 10** |

Best $O(n)$ (already sorted), average and worst $O(n^2)$. Stable, in-place.

### Selection sort

<img src="images/ds/u5_selection.png" alt="Selection sort of 7, 2, 4, 10, 3" width="380">

*Fig: Selection sort of 7, 2, 4, 10, 3*

**Definition:** In each pass, find the **smallest** element of the unsorted part and **swap** it with the first element of that part.

**Algorithm:**

1. Start with i = 0.
2. Assume a[i] is the minimum: min = i.
3. Compare a[min] with every element from i + 1 to n − 1.
4. If a smaller element is found, store its index in min.
5. After the pass, swap a[i] and a[min].
6. Increase i and repeat till i = n − 2.
7. The array is now sorted in ascending order.

```c
for (i = 0; i < n - 1; i++) {
    min = i;
    for (j = i + 1; j < n; j++)
        if (a[j] < a[min]) min = j;
    t = a[i]; a[i] = a[min]; a[min] = t;
}
```

7 2 4 10 3 → **2** 7 4 10 3 → **2 3** 4 10 7 → **2 3 4** 10 7 → **2 3 4 7 10**

Time $O(n^2)$ in all cases. Not stable, in-place.

### Quick sort

<img src="images/ds/u5_quick_sort.png" alt="Quick sort partitions" width="380">

*Fig: Quick sort partitions*

Def: **Divide and conquer.** Choose a **pivot**, put smaller elements on its left and larger on its right (**partition**), then sort both sides recursively.

Partition (pivot = last element):

```c
int partition(int a[], int low, int high) {
    int pivot = a[high], i = low - 1, j;
    for (j = low; j < high; j++)
        if (a[j] < pivot) swap(&a[++i], &a[j]);
    swap(&a[i + 1], &a[high]);
    return i + 1;
}
void quickSort(int a[], int low, int high) {
    if (low < high) {
        int p = partition(a, low, high);
        quickSort(a, low, p - 1);
        quickSort(a, p + 1, high);
    }
}
```

**Q. Sort 8, 3, 1, 7, 0, 10, 2 using quick sort. (imp)**

Sol: pivot = 2

1 < 2 → swap with 8: 1 3 8 7 0 10 2

0 < 2 → swap with 3: 1 0 8 7 3 10 2

pivot to its place: 1 0 **2** 7 3 10 8

Left [1, 0] → 0 1. Right [7, 3, 10, 8], pivot 8 → 7 3 **8** 10 → 3 7 8 10

**∴ 0 1 2 3 7 8 10**

Best and average $O(n\log n)$, worst $O(n^2)$ (already sorted array). In-place, not stable.

### Merge sort

<img src="images/ds/u5_merge_sort.png" alt="Merge sort – divide and merge" width="380">

*Fig: Merge sort – divide and merge*

Def: **Divide and conquer.** Divide the array into two halves, sort each half recursively, then **merge** the two sorted halves.

> $T(n)=2T(n/2)+n=O(n\log n)\ \text{in all cases}$

**Q. Sort 8, 3, 1, 7, 0, 10, 2 using merge sort. (imp)**

Sol: Divide: [8, 3, 1, 7] [0, 10, 2]

Left: [3, 8] [1, 7] → [1, 3, 7, 8]

Right: [0, 10] [2] → [0, 2, 10]

Merge: **∴ 0 1 2 3 7 8 10**

Stable, out-of-place (needs $O(n)$ extra array).

### Heap sort

<img src="images/ds/u5_heap_sort.png" alt="Heap sort steps" width="380">

*Fig: Heap sort steps*

Def: Build a **max heap**, then repeatedly **swap the root with the last element**, reduce the heap size by 1 and **heapify** the root.

```c
void heapify(int a[], int n, int i) {
    int big = i, l = 2*i + 1, r = 2*i + 2;
    if (l < n && a[l] > a[big]) big = l;
    if (r < n && a[r] > a[big]) big = r;
    if (big != i) { swap(&a[i], &a[big]); heapify(a, n, big); }
}
void heapSort(int a[], int n) {
    for (int i = n/2 - 1; i >= 0; i--) heapify(a, n, i);
    for (int i = n - 1; i > 0; i--) { swap(&a[0], &a[i]); heapify(a, i, 0); }
}
```

**Q. Sort 4, 10, 3, 5, 1 using heap sort.**

| Step | After swap | After heapify |
|---|---|---|
| build max heap | - | 10 5 3 4 1 |
| swap 10, 1 | 1 5 3 4 **10** | 5 4 3 1 **10** |
| swap 5, 1 | 1 4 3 **5 10** | 4 1 3 **5 10** |
| swap 4, 3 | 3 1 **4 5 10** | 3 1 **4 5 10** |
| swap 3, 1 | 1 **3 4 5 10** | **1 3 4 5 10** |

Time $O(n\log n)$ in all cases, extra space $O(1)$. In-place, not stable.

### Shell sort

<img src="images/ds/u5_shell_sort.png" alt="Shell sort passes" width="380">

*Fig: Shell sort passes*

Def: Improved insertion sort. It compares elements **a gap apart**; gap starts at n/2 and is halved till 1.

```c
for (gap = n/2; gap > 0; gap /= 2)
    for (i = gap; i < n; i++) {
        temp = a[i];
        for (j = i; j >= gap && a[j - gap] > temp; j -= gap)
            a[j] = a[j - gap];
        a[j] = temp;
    }
```

Ex: 12 34 54 2 3 → gap 2: **3 2 12 34 54** → gap 1: **2 3 12 34 54**

Worst $O(n^2)$, in-place, not stable.

### Best computing time for sorting

<img src="images/ds/u5_decision_tree.png" alt="Decision tree for sorting a, b, c" width="380">

*Fig: Decision tree for sorting a, b, c*

**Definition:** The best computing time is the least number of comparisons any comparison-based sorting method must make in the worst case; it is $O(n\log n)$.

Any comparison sort needs at least $n\log n$ comparisons in the worst case.

Proof:
1. Draw sorting as a binary **decision tree**: node = comparison, leaf = one sorted order.
2. n elements can be arranged in n! ways, so there are at least **n! leaves**.
3. Binary tree of height h has at most $2^h$ leaves, so $2^h \ge n!$

> $h \ge \log_2(n!)=\Omega(n\log n)$

- Best cases: bubble, insertion $O(n)$ (already sorted); selection $O(n^2)$; merge, heap, quick $O(n\log n)$.
- **Non-comparison sorts** (counting, radix, bucket) can take $O(n)$, only for integers in a small range.

### Sorting on several keys (radix sort)

<img src="images/ds/u5_radix.png" alt="Radix sort – one pass for each digit" width="380">

*Fig: Radix sort – one pass for each digit*

Def: Sorting records that have more than one key $K^1, K^2, \dots, K^r$ ($K^1$ most significant). Ex: playing cards - suit, then face value.

- **MSD (Most Significant Digit first):** sort on $K^1$ first, then each pile on $K^2$ ...
- **LSD (Least Significant Digit first):** sort on $K^r$ first, up to $K^1$, with a **stable** sort. Simpler.
- **Radix sort** is LSD: put numbers into buckets 0 to 9 by units digit, then tens, then hundreds. Time $O(d(n+r))$.

**Q. Sort 170, 45, 75, 90, 802, 24, 2, 66 using radix sort.**

Units: 170 90 802 2 24 45 75 66

Tens: 802 2 24 45 66 170 75 90

Hundreds: **2 24 45 66 75 90 170 802**

### List and table sorts

<img src="images/ds/u5_list_table.png" alt="List sort and table sort" width="380">

*Fig: List sort and table sort*

**Definition:** List and table sorts are used for large records: instead of moving records during sorting, only links (list sort) or table entries (table sort) are changed, and records are rearranged once at the end.

Used when **records are large**, so that records are not moved again and again.

- **List sort:** change only the **link fields**. At the end records are rearranged once.
- **Table sort:** keep a table t with t[i] = i. Change only the **table values**, then rearrange records along the cycles of t.

Ex: keys 26, 5, 77, 1, 61. List: start = R4 → R2 → R1 → R5 → R3. Table: t = [4, 2, 1, 5, 3].

### Summary of internal sorting

**Definition:** Internal sorting is sorting done with all the data in main memory. The table compares the methods by time, space and stability.

| Method | Best | Average | Worst | Space | Stable |
|---|---|---|---|---|---|
| Bubble | $n$ | $n^2$ | $n^2$ | $1$ | Yes |
| Insertion | $n$ | $n^2$ | $n^2$ | $1$ | Yes |
| Selection | $n^2$ | $n^2$ | $n^2$ | $1$ | No |
| Quick | $n\log n$ | $n\log n$ | $n^2$ | $\log n$ | No |
| Merge | $n\log n$ | $n\log n$ | $n\log n$ | $n$ | Yes |
| Heap | $n\log n$ | $n\log n$ | $n\log n$ | $1$ | No |
| Shell | $n\log n$ | depends on gap | $n^2$ | $1$ | No |
| Radix | $d(n+r)$ | $d(n+r)$ | $d(n+r)$ | $n+r$ | Yes |

- Small n or nearly sorted → insertion. Fastest on average → quick. Stable $n\log n$ → merge. $n\log n$ without extra array → heap.

### Linear and binary search

<img src="images/ds/u5_binary_search.png" alt="Binary search for 77" width="380">

*Fig: Binary search for 77*

Def: **Linear search** checks each element one by one till it is found. **Binary search** compares with the **middle** element of a **sorted** array and leaves one half each time.

Linear: `for (i = 0; i < n; i++) if (a[i] == x) return i; return -1;` Ex: 5 8 3 6 1, search 6 → index 3.

```c
int binarySearch(int a[], int n, int x) {
    int low = 0, high = n - 1, mid;
    while (low <= high) {
        mid = low + (high - low) / 2;
        if (a[mid] == x) return mid;
        if (a[mid] < x) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}
```

**Q. Search 77 in 11 22 33 44 55 66 77 88 99.**

| low | high | mid | a[mid] |
|---|---|---|---|
| 0 | 8 | 4 | 55 < 77, go right |
| 5 | 8 | 6 | 77 found |

**∴ found at index 6**

| Linear | Binary |
|---|---|
| any order | sorted only |
| one by one | middle, removes half |
| best $O(1)$, worst $O(n)$ | best $O(1)$, worst $O(\log n)$ |
| arrays and linked lists | arrays |

**Q. What are BFS and DFS? Explain with an example. (imp)**

<img src="images/ds/u5_bfs_dfs.png" alt="BFS and DFS order" width="380">

*Fig: BFS and DFS order*

1. BFS visits vertices level by level using a **queue**. DFS goes deep and backtracks using a **stack** or recursion.
2. BFS: mark and enqueue the start; dequeue v, enqueue every unvisited neighbour and mark it; repeat till queue is empty.
3. DFS: mark v visited, then call dfs on each unvisited neighbour (`graph[v][i] == 1`).
4. Graph 1-2, 1-3, 1-4, 2-5, 4-6, 5-6, 3-4 from 1: BFS = 1 2 3 4 5 6, DFS = 1 2 5 6 4 3.
5. Both $O(n^2)$ with matrix, $O(n+e)$ with list. BFS is optimal for equal edge costs, DFS is not.

**Q. Explain Kruskal's algorithm with an example. (imp)**

<img src="images/ds/u5_kruskal.png" alt="Kruskal's algorithm" width="380">

*Fig: Kruskal's algorithm*

1. MST connects all V vertices with V − 1 edges at minimum cost. Kruskal's is a greedy method starting with a forest of single vertices.
2. Sort all the edges in ascending order of weight.
3. For each edge, if the ends are in different components (find), add it and merge them (union); otherwise it forms a cycle, reject it.
4. Ex: AB 1, DE 2, BC 3, CD 4 added; AE 5, AC 7, AD 10 rejected. **Cost = 10**.
5. Stop at V − 1 edges. Time $O(E\log E)$. Prim's instead grows one tree from a vertex.

**Q. Explain quick sort with example and complexity. (imp)**

<img src="images/ds/u5_quick_sort.png" alt="Quick sort partitions" width="380">

*Fig: Quick sort partitions*

1. Quick sort is divide and conquer: take a pivot (last element) and partition around it.
2. Partition: `i = low-1`; for each `a[j] < pivot`, i++ and swap a[i], a[j]; at the end swap a[i+1] with pivot.
3. Ex: 8 3 1 7 0 10 2, pivot 2 → 1 0 **2** 7 3 10 8. Now 2 is in its place.
4. Sort [1, 0] and [7, 3, 10, 8] in the same way → 0 1 2 3 7 8 10.
5. Best and average $O(n\log n)$, worst $O(n^2)$ when pivot is always smallest or largest. In-place, not stable.

**Q. Explain merge sort with example, algorithm and complexity. (imp)**

<img src="images/ds/u5_merge_sort.png" alt="Merge sort – divide and merge" width="380">

*Fig: Merge sort – divide and merge*

1. Merge sort is divide and conquer: split the array at `mid = (low+high)/2`.
2. Call `mergeSort(low, mid)` and `mergeSort(mid+1, high)` till each part has one element.
3. `merge()`: compare the front elements of the two halves, copy the smaller into temp; at the end copy the remaining elements.
4. Ex: 8 3 1 7 0 10 2 → [1, 3, 7, 8] and [0, 2, 10] → 0 1 2 3 7 8 10.
5. $T(n)=2T(n/2)+n=O(n\log n)$ in every case. Stable, needs $O(n)$ extra space.

#### 2-mark questions (Unit 5)

- **Graph?** G = (V, E): non-linear, vertices and edges connecting them.
- **Tree and graph?** Tree: root, no loops, N−1 edges. Graph: no root, can have loops, any number of edges.
- **Degree, in-degree, out-degree?** Edges at a vertex; edges coming in; edges going out.
- **Ways to represent a graph?** Adjacency matrix $O(n^2)$, adjacency list $O(n+e)$.
- **When is a graph connected?** There is a path between every pair of vertices.
- **Data structures of BFS and DFS?** Queue; stack.
- **Spanning tree? MST?** All V vertices, V−1 edges, no cycle. MST has least total weight.
- **Conditions for Prim's algorithm?** Weighted, connected and undirected graph.
- **Use of union-find in Kruskal's?** To check if an edge forms a cycle.
- **Internal and external sorting?** Data in main memory; data on disk.
- **Stable sort? In-place sort?** Equal keys keep their order (merge, insertion). No extra array (heap, quick).
- **Pivot?** Element that divides the array in quick sort.
- **Worst case of quick sort?** Already sorted array, $O(n^2)$.
- **Lower bound for comparison sorting?** $\Omega(n\log n)$, from decision tree with n! leaves.
- **Stable and out-of-place sort?** Merge sort.
- **MSD and LSD?** Sort on most significant key first; least significant key first (radix).
- **List sort and table sort?** Change only links; change only a table of record numbers.
- **Linear and binary search?** Any order, $O(n)$; sorted only, $O(\log n)$.

#### Full forms

1. LIFO - Last In First Out
2. FIFO - First In First Out
3. ADT - Abstract Data Type
4. BST - Binary Search Tree
5. AVL - Adelson-Velsky and Landis
6. BFS / DFS - Breadth / Depth First Search
7. MST - Minimum Spanning Tree
8. CSR / CSC - Compressed Sparse Row / Column
9. KMP - Knuth-Morris-Pratt
10. MSD / LSD - Most / Least Significant Digit

---

## Important questions

Unit 1
1. Time and space complexity (imp)
2. Asymptotic notations (imp), Ω(n²) proof
3. Algorithm and its characteristics (imp)
4. Recursion: factorial, Towers of Hanoi (imp)
5. Sparse matrix (imp)
6. Pattern matching (imp), KMP
7. Array insertion and deletion

Unit 2
1. Stack operations using arrays (imp)
2. Infix to postfix (imp), infix to prefix
3. Postfix evaluation (imp)
4. Queue operations (imp)
5. Circular queue (imp)
6. Reverse a queue, balanced parentheses

Unit 3
1. Singly and doubly linked lists, operations (imp)
2. Linked list advantages and drawbacks (imp)
3. Hash table (2k+5) % 11 (imp)
4. Collision handling, chaining (imp); quadratic, double hashing
5. Circular linked lists (imp)
6. Polynomial addition, linked stack and queue
7. Equivalence classes, CSR / CSC
8. Hash functions: mid-square, folding, multiplicative; overflow formulas

Unit 4
1. AVL construction and rotations (imp)
2. BST construction and traversals (imp)
3. Binary tree representations, traversals (imp)
4. Tree and binary tree, full and complete (imp)
5. Max heap insert and delete

Unit 5
1. BFS and DFS (imp)
2. Kruskal's and Prim's (imp)
3. Quick sort, merge sort (imp)
4. Graph definition and representations (imp)
5. Heap sort, shell sort
6. Linear and binary search
7. Best computing time, Ω(n log n)
