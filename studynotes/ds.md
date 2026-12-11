# Data Structures (PC301CS) — Exam-Ready Short Notes

**B.E. CSE Sem-3 (OU, w.e.f. 2024-25)** · Aligned with the college notes (Dr. V. Sreenivasulu, Units 1–5; A. Madhavi, Unit 2) · Textbook: Horowitz–Sahni · Code in **C**.

**Legend:** **bold** = must-write keywords · 🔍 = google it for diagram · ★ = seen in more than one supplied paper / question bank · *(textbook)* = not in the college notes, added from Horowitz · ⚠ = the college notes contain an error here; the correct value is used.

---

## Unit 1 — Algorithms & Arrays

### Algorithm & Specification
**Def:** An **algorithm** is a **finite sequence of steps** to solve a problem, independent of any programming language.
- **Properties:** must **terminate** (finite steps; `while(1)` is not an algorithm), must give **output**, **may or may not take input**, every statement **effective** (`x = x;` is not), **deterministic**, **language-independent**.
- **Design steps:** problem statement → select design technique → **flowchart** → coding → verification/testing → **analysis**, choosing the better algorithm by **time** and **space**.
- **Specification:** written as pseudocode, e.g. `ATN() { read two numbers; add; print result }`.

### Performance Analysis — Time & Space Complexity
**Def:** **Time complexity** = CPU time to run the algorithm; **space complexity** = memory needed to run it. A better algorithm needs less of both.
- **A priori analysis:** before running; finds the **order of magnitude**; **independent of compiler and processor**; approximate.
- **A posteriori analysis:** after running; **depends on compiler and processor**; more realistic, but changes from system to system.
- ⚠ The two versions of the notes swap the labels "absolute" and "relative" between these two analyses, so write the definitions above, not the labels.
- Space: $S(P) = c + S_P$, where c is the **fixed part** and $S_P$ the **variable part** (input-size arrays, **recursion stack**) *(textbook)*.

**Time-complexity patterns (from the notes):**

| Code pattern | Count | Order |
|---|---|---|
| `x = y + z;` (any fixed number of statements) | constant | $O(1)$ |
| one loop `for(i=0;i<n;i++)` | $2n+1$ | $O(n)$ |
| two separate loops | $4n-1$ | $O(n)$ |
| nested loops to n (or n/2) | $n^2$ | $O(n^2)$ |
| `while(i<n) i = i*2;` | $\log_2 n$ | $O(\log n)$ |
| `while(i<n) i = i*i;` | $\log_2\log_2 n$ | $O(\log\log n)$ |

### Asymptotic Notations

<img src="images/ds/u1_asymptotic.png" alt="Big-O, Omega and Theta" width="380">

*Fig: Big-O, Omega and Theta*

**Def:** *(textbook — listed in the syllabus but not covered in the college notes)* Notations that describe the **growth rate** of running time for large n, ignoring constants.

| Notation | Meaning | Condition ($n \ge n_0$) |
|---|---|---|
| **Big-O** | **upper bound** (worst) | $f(n) \le c\,g(n)$ |
| **Omega** $\Omega$ | **lower bound** (best) | $f(n) \ge c\,g(n)$ |
| **Theta** $\Theta$ | **tight bound** (average) | $c_1 g \le f \le c_2 g$ |

- Order: $1 < \log n < n < n\log n < n^2 < 2^n < n!$. (🔍 search: big O omega theta graph)
- $5n^2-4n+256 = \Omega(n^2)$ with $c=4, n_0=0$, because $n^2-4n+256>0$ for all n.

### Recursive Algorithms

<img src="images/ds/u1_recursion.png" alt="Recursive calls of fact(3)" width="380">

*Fig: Recursive calls of fact(3)*

**Def:** **Recursion** is a function **calling itself** to solve a big problem in terms of smaller ones; it executes on a **stack** ("called first, completed last").
- Needs a **base condition**; without one the calls keep pushing until a **stack overflow** (run-time error).
- Every recursive program has a non-recursive version. **Recursive:** same function repeated, base condition, easy for the programmer, **more memory**. **Non-recursive:** uses loops, easier for the CPU.
- **Examples:** factorial `if(n==0) return 1; return n*fact(n-1);` · GCD `GCD(n1,n2) = n2==0 ? n1 : GCD(n2, n1%n2)` · Fibonacci $F(n)=F(n-1)+F(n-2)$, $F(0)=0, F(1)=1$ · **Towers of Hanoi** `shiftDisk(n, source, aux, des)`: move n−1 disks to aux, move disk n to des, move n−1 disks onto des → $T(n) = 2^n-1$ moves.

### Arrays ADT

<img src="images/ds/u1_array.png" alt="Array in contiguous memory" width="380">

*Fig: Array in contiguous memory*

**Def:** An **array** is a collection of elements of the **same data type** stored in a **contiguous block of memory** and accessed by an **index**.
- **Properties:** **fixed size**, **homogeneous**, **zero-indexed**, **contiguous**. **Advantage:** constant-time access by index. **Limitation:** fixed size (over- or under-use) and a single data type.
- **ADT operations:** access, update, traversal, insertion, deletion, search, sort, length. Insert or delete at a position **shifts** elements → $O(n)$.
- **Initialisation:** full `{10,20,30,40,50}`, partial `{1,2}` (rest 0), implicit size `int a[] = {..}`, all-zero `{0}`. 2-D: `data_type name[rows][columns]`; row-major address $B + (i\cdot\text{cols}+j)\,w$.

### Polynomials (array)
**Def:** A **polynomial** is stored as an **array of structures**, one per term, holding the **coefficient** and **exponent** in **descending order of exponents**.
- `struct Poly { int coeff; int exp; } p[20];`
- **Addition:** compare the exponents; the **greater** one is copied and its index advanced; **equal** exponents have their coefficients added and all indices advanced; at the end copy the leftover terms → $O(m+n)$.
- Example: $(4x^5+3x^3+2x^2+5x+2) + (6x^5+4x^4+7x^2+8x) = 10x^5+4x^4+3x^3+9x^2+13x+2$.
- The notes' C program uses a second form: a **coefficient array indexed by power** (`poly1[i]` = coefficient of $x^i$), and `addPolynomials(poly1, deg1, poly2, deg2, result)` adds `result[i] = poly1[i] + poly2[i]` up to `maxDegree`.

### Sparse Matrices

<img src="images/ds/u1_sparse_triplet.png" alt="Sparse matrix and its triplet form" width="380">

*Fig: Sparse matrix and its triplet form*

**Def:** A **sparse matrix** has **more zeros than non-zero elements**; storing it in a 2-D array **wastes memory** and **CPU time**.
- **Remedy:** store only the non-zeros in a **triple (triplet) matrix** `<row, col, value>`; the first row holds **<rows, cols, count>**. Alternatively use a **linked-list representation** (Unit 3).
- Example 4×4 `[[0 0 1 0],[7 0 0 0],[0 8 1 0],[4 0 0 2]]` → `(4,4,6) (0,2,1) (1,0,7) (2,1,8) (2,2,1) (3,0,4) (3,3,2)`.
- **Fast transpose** runs in $O(\text{cols}+\text{terms})$ *(textbook)*.

### Strings ADT & Pattern Matching

<img src="images/ds/u1_pattern_matching.png" alt="Brute-force pattern matching" width="380">

*Fig: Brute-force pattern matching*

**Def:** The **String ADT** stores and manipulates **sequences of characters**; **pattern matching** checks whether a **pattern** `p[0..m-1]` occurs in a **text** `t[0..n-1]`.
- **Operations:** concatenation, length, indexing, slicing, searching, comparison, replace, split, join, upper/lower case. In C: **strcat, strlen, strcpy, strcmp, strstr**.
- **Brute-force algorithm:** for `i = 0..n-m`, compare `t[i+j]` with `p[j]`; on a **mismatch**, shift the pattern one cell right; if `j == m`, return i → $O(mn)$. **KMP** (failure function) runs in $O(m+n)$ *(textbook)*.
- Example: text `abbbababaab`, pattern `abaa` → found at index 6 (**position 7**). ⚠ The C program in the notes uses `i < n-m`; it must be `i <= n-m`, or a match at the last position is missed.

**Q. Define an algorithm and explain time and space complexity.** ★
1. An **algorithm** is a finite sequence of steps that terminates, gives output, may take input, has effective, deterministic statements, and is language-independent.
2. **Time complexity** is the CPU time needed; it is measured by counting statement executions as a function of n, e.g. one loop = $2n+1$ → $O(n)$.
3. **Space complexity** is the memory needed: $S(P) = c + S_P$, i.e. the fixed part plus the variable part (arrays, recursion stack).
4. **A priori** analysis (order of magnitude, machine-independent) vs **a posteriori** analysis (actual run time, machine-dependent).
5. Examples: constant statements are $O(1)$, nested loops $O(n^2)$, `i = i*2` loops $O(\log n)$; the algorithm with the lower order is better.

**Q. What is a sparse matrix? Explain its representation.** ★

<img src="images/ds/u1_sparse_triplet.png" alt="Sparse matrix and its triplet form" width="380">

*Fig: Sparse matrix and its triplet form*

1. A **sparse matrix** has more zero than non-zero elements, e.g. a 4×4 matrix with 6 non-zeros.
2. A 2-D array wastes memory storing zeros and wastes CPU time crossing them.
3. **Triple representation:** one row per non-zero `<row, col, value>`, with header row `<4, 4, 6>`.
4. Converting to a triple: scan row-wise; for each `sparse[i][j] != 0`, store `(i, j, value)` and increment k.
5. Other forms are the linked-list representation (header nodes) and CSR/CSC; transpose works on the triple form.

#### 2-mark quick hits
- **Algorithm properties?** → finite, output, optional input, effective, deterministic, language-independent.
- **A priori vs a posteriori?** → order of magnitude before execution vs actual measurement after execution.
- **Time complexity of `while(i<n) i=i*2`?** → $O(\log n)$.
- **Base condition?** → the stopping case of recursion; without it the stack overflows.
- **Towers of Hanoi moves for n disks?** → $2^n - 1$.
- **Sparse matrix?** → more zeros than non-zeros; stored as triples.

---

## Unit 2 — Stacks & Queues

### Stack ADT

<img src="images/ds/u2_stack.png" alt="Stack push and pop (LIFO)" width="380">

*Fig: Stack push and pop (LIFO)*

**Def:** A **stack** is a **linear data structure** that follows **LIFO (Last In First Out)**, also called **FILO**; insertion and deletion happen only at the **top**.
- **ADT operations:** **push(value)** (check **overflow**), **pop()** (check **underflow**), **peek()/top()**, **isEmpty()**, **isFull()**. The ADT fixes LIFO behaviour, not the representation.
- **Representations:** **fixed-size array**, **dynamic array**, linked list (Unit 3).
- **Applications:** **function-call management**, **expression processing** (infix→postfix, postfix evaluation), **undo**, **parenthesis matching**, backtracking.

### Stacks using Arrays
**Def:** Elements are stored in `stack[N]` with an integer index **top**, initially **−1**.
- **Empty:** `top == -1`; **Full:** `top == N-1`.
- push, pop, peek, isEmpty and isFull are $O(1)$; display is $O(n)$; storage $O(N)$. Push 10, 20, 30 → top is 30; pop removes 30.

```c
#define N 5
int stack[N], top = -1;
void push(int value) {
    if (top == N - 1) { puts("Stack overflow"); return; }
    stack[++top] = value;
}
int pop(void) {
    if (top == -1) { puts("Stack underflow"); return -1; }
    return stack[top--];
}
```
- The notes' version of `pop` prints `Popped %d` and returns 1 or 0 for success; returning the value, as above, is equivalent.

### Stacks using Dynamic Arrays

<img src="images/ds/u2_dynamic_stack.png" alt="Dynamic array stack – capacity doubling" width="380">

*Fig: Dynamic array stack – capacity doubling*

**Def:** A stack in memory allocated with `malloc()` whose **capacity grows** using `realloc()` when it is full.
- **Size** (= top + 1, elements stored) differs from **capacity** (positions allocated). **Doubling strategy:** when size == capacity, `realloc` to **2 × capacity**; **optional shrinking** halves capacity when size ≤ ¼ of capacity.
- **Safe resize:** `temp = realloc(stack, newCap * sizeof *stack); if (temp) { stack = temp; capacity = newCap; }`; call `free()` at the end.
- Push is **amortised O(1)** (n pushes take O(n) in total); a single resizing push is O(n). Example: capacity 2, push 10 and 20, then pushing 30 grows the capacity to 4.

| Fixed-size array | Dynamic array |
|---|---|
| `int a[10];` fixed length | `int *a = malloc(n*sizeof(int));` |
| automatic/static storage | heap storage; must `free()` |
| cannot resize | `realloc()` grows or shrinks it |

### Infix to Postfix
**Def:** **Infix** puts the operator between operands (`A+B*C`); **postfix** puts it after them (`ABC*+`). Conversion uses an **operator stack** and needs no parentheses in the output.
- **Precedence:** `^` (highest, **right-associative**; in C `^` is XOR, so use `pow()`) > `* /` > `+ -` (left-associative).
- **Algorithm:** **operand** → output; **`(`** → push; **`)`** → pop to output until `(`, then discard `(`; **operator** → pop operators of **higher** precedence, or **equal** precedence if left-associative (stop at `(`), then push; at the end pop all.
- Conversion and evaluation are both **O(n)** time and O(n) stack space.

**Trace `a + g * d ^ k / m - p`:**

| Token | Stack | Output |
|---|---|---|
| a | – | a |
| + | + | a |
| g | + | ag |
| * | + * | ag |
| d | + * | agd |
| ^ | + * ^ | agd |
| k | + * ^ | agdk |
| / | + / | agdk^* |
| m | + / | agdk^*m |
| - | - | agdk^*m/+ |
| p, end | – | **agdk^\*m/+p-** |

⚠ One version of the notes gives `agdk^m/*+p-`. That is wrong: `*` must be popped when `/` arrives, because they have equal precedence and are left-associative.

### Evaluating Postfix Expression

<img src="images/ds/u2_postfix_eval.png" alt="Stack while evaluating 2 5 3 1 ^ * + 5 −" width="380">

*Fig: Stack while evaluating 2 5 3 1 ^ * + 5 −*

**Def:** Scan the postfix expression left to right with an **operand stack**; the operator positions already fix the evaluation order.
1. **Operand** → push.
2. **Operator** → pop **b** (right operand), then **a** (left operand); push `a op b` (order matters for `-` and `/`; `8 2 -` = 6).
3. At the end **exactly one value** must remain: that is the result (an empty stack or extra values means an invalid expression).
- **Example:** `A B C D ^ * + E -` with A=2, B=5, C=3, D=1, E=5 → `2 5 3 1 ^ * + 5 -`: 3^1=3 → 5×3=15 → 2+15=17 → 17−5 = **12**. (⚠ The table in the older notes ends at −1; the program output 12 is correct.)

### Queue ADT

<img src="images/ds/u2_queue.png" alt="Queue – front and rear (FIFO)" width="380">

*Fig: Queue – front and rear (FIFO)*

**Def:** A **queue** is a **linear data structure** that follows **FIFO (First In First Out)**: **enqueue** at the **rear**, **dequeue** at the **front**.
- **Operations:** **enqueue**, **dequeue**, **peek/front**, **isEmpty**, **isFull**; all $O(1)$ (display $O(n)$).
- **Linear array queue:** `front = rear = -1`; **empty** `front == -1`; **full** `rear == N-1`. On the first insert set front = 0; when the last element is deleted (`front == rear`), reset both to −1.
- **Drawback:** with N = 5, insert 5 and delete 2 → front = 2, rear = 4, so insertion is blocked although slots 0 and 1 are free.
- **Types:** **simple**, **circular**, **priority** (higher priority served first), **deque** (both ends).

### Circular Queue

<img src="images/ds/u2_circular_queue.png" alt="Circular queue wrap-around" width="380">

*Fig: Circular queue wrap-around*

**Def:** A **circular queue** connects the last position back to the first, wrapping the indices with **modulo** so freed slots are reused.
- `front = rear = -1`; **Empty:** `front == -1`; **Full:** `(rear + 1) % N == front`. This version stores **all N** elements.
- **Advantages:** reuses space, no shifting, $O(1)$ ops. **Disadvantages:** fixed capacity; resizing must preserve the wrap-around order.
- **Dry run (N=5):** enqueue 10–50, dequeue 10 and 20 (front = 2), enqueue 60 → rear wraps to 0, enqueue 70 → rear = 1. FIFO order is 30 40 50 60 70. (🔍 search: circular queue wrap around)

```c
int queue[N], front = -1, rear = -1;
void enqueue(int value) {
    if ((rear + 1) % N == front) { puts("Queue overflow"); return; }
    if (front == -1) front = rear = 0;
    else rear = (rear + 1) % N;
    queue[rear] = value;
}
void dequeue(void) {
    if (front == -1) { puts("Queue underflow"); return; }
    printf("Dequeued %d\n", queue[front]);
    if (front == rear) front = rear = -1;
    else front = (front + 1) % N;
}
```

### Applications of Queues
**Def:** Queues serve items **in order of arrival**.
- **CPU scheduling** (FCFS; **round-robin** with a circular queue), **print spooling**, **network buffers**, customer service.
- **BFS** (queue of discovered vertices), **producer–consumer buffering**, real-time data streaming.

**Q. Write the algorithms for push(), pop() and display() on a stack using arrays.** ★

<img src="images/ds/u2_stack.png" alt="Stack push and pop (LIFO)" width="380">

*Fig: Stack push and pop (LIFO)*

1. Stack = LIFO list in `stack[N]` with `top = -1`; empty when `top == -1`, full when `top == N-1`.
2. **push(value):** if `top == N-1` report overflow; else `top = top + 1; stack[top] = value`.
3. **pop():** if `top == -1` report underflow; else `value = stack[top]; top = top - 1;` return value.
4. **display():** if empty, print "Stack is empty"; else print `stack[i]` for `i = top` down to 0.
5. push and pop are $O(1)$ and display $O(n)$; e.g. push 10, 20, 30 then pop → 30 removed, 20 on top.

**Q. Define a circular queue. Write its insert algorithm and advantages.** ★

<img src="images/ds/u2_circular_queue.png" alt="Circular queue wrap-around" width="380">

*Fig: Circular queue wrap-around*

1. A circular queue joins the last position to the first using `(index + 1) % N`, so slots freed by deletions are reused.
2. Conditions: `front = rear = -1` initially; empty `front == -1`; full `(rear + 1) % N == front`.
3. **enqueue:** if full → overflow; if empty set `front = rear = 0`; else `rear = (rear+1) % N`; `queue[rear] = value`.
4. **dequeue:** if empty → underflow; read `queue[front]`; if `front == rear` reset both to −1, else `front = (front+1) % N`.
5. Advantages: no wasted slots, no shifting, O(1) operations; used in round-robin scheduling and buffers. Example: N=5 wrap-around gives FIFO order 30 40 50 60 70.

**Q. Write the algorithm to evaluate a postfix expression, with an example.** ★

<img src="images/ds/u2_postfix_eval.png" alt="Stack while evaluating 2 5 3 1 ^ * + 5 −" width="380">

*Fig: Stack while evaluating 2 5 3 1 ^ * + 5 −*

1. Create an empty operand stack and scan the postfix expression left to right.
2. If the token is an operand, push it.
3. If it is an operator, pop b (right operand) and a (left operand), compute `a op b`, and push the result.
4. At the end exactly one value must remain; it is the answer, otherwise the expression is invalid.
5. Example: `2 5 3 1 ^ * + 5 -` → 3 → 15 → 17 → **12**; time O(n).

#### 2-mark quick hits
- **Push 20, 52, 85; pop; pop; push D; pop; pop?** → pops **85, 52, D, 20**.
- **Size vs capacity in a dynamic stack?** → elements stored (top+1) vs positions allocated.
- **Postfix of `A+B*C^D`?** → `ABCD^*+`; of `(A+B)*C` → `AB+C*`; of `A^B^C` → `ABC^^`.
- **Postfix of `(A+B)/B+(C+D)*E-F`?** → `AB+B/CD+E*+F-`.
- **Circular queue full condition?** → `(rear+1) % N == front`.
- **Types of queues?** → simple, circular, priority, deque.

---

## Unit 3 — Linked Lists & Hashing

### Singly Linked Lists and Chains

<img src="images/ds/u3_singly_linked_list.png" alt="Singly linked list – insertion and deletion" width="380">

*Fig: Singly linked list – insertion and deletion*

**Def:** A **linked list** is a **linear data structure** whose elements are **not stored in contiguous memory**; each **node** holds **data** and a **next** pointer to the next node, and the last node points to **NULL**.
- `struct Node { int data; struct Node* next; }; struct Node* head = NULL;` Nodes are created with **malloc**.
- **Operations:** `create`, `addAtBeginning`, `addAtPosition`, `addAtEnd`, `deleteAtBeginning`, `deleteAtPosition`, `deleteAtEnd`, `display`, length. Insert at beginning: `newNode->next = head; head = newNode;` (O(1)).
- **vs arrays:** dynamic size, easy insert/delete. **Drawbacks:** **no random access**, binary search not efficient, **extra pointer** memory, **not cache-friendly**.
- **Applications:** stacks, queues, graphs (adjacency lists), hash chains, undo, free-block lists, long-integer arithmetic, polynomials, sparse matrices.

### Linked Stacks and Queues

<img src="images/ds/u3_linked_stack_queue.png" alt="Linked stack and linked queue" width="380">

*Fig: Linked stack and linked queue*

**Def:** A stack or queue built from **linked nodes**, so it grows dynamically (no fixed capacity).
- **Linked stack:** push = add a node at the **top**; pop = remove the top node; peek reads `top->data`. The notes' stack operations: **Push, Pop, isEmpty, isFull, Peek, Count, Change, Display**.
- Queue = **FIFO / LILO**; operations **Enqueue, Dequeue, isFull, isEmpty, Count**.
- **Linked queue:** `enqueue`: if `rear == NULL` then `front = rear = newNode`, else `rear->next = newNode; rear = newNode`. `dequeue`: `temp = front; front = front->next; free(temp)`, and if `front == NULL` set `rear = NULL`.
- All operations O(1). Queue applications: disk/CPU scheduling, interrupts, call centres.

### Polynomials (linked)

<img src="images/ds/u3_polynomial.png" alt="Polynomial as a linked list" width="380">

*Fig: Polynomial as a linked list*

**Def:** A polynomial $a_nx^n + \dots + a_0$ stored as nodes **(coefficient, exponent, next)**, keeping **only non-zero terms**.
- **Array form** `3x³+2x²+1 → [1, 0, 2, 3]` gives direct access by power but wastes space for sparse polynomials. **Linked form** `(3,3)→(2,2)→(1,0)` is efficient for sparse polynomials but needs traversal and pointer memory.
- **Operations:** addition and subtraction (combine equal powers in O(m+n)), multiplication (every term × every term), **evaluation (Horner's method)**, differentiation/integration, division.

### Circular Linked Lists

<img src="images/ds/u3_circular_linked_list.png" alt="Circular linked list" width="380">

*Fig: Circular linked list*

**Def:** A **circular linked list** has its **last node pointing back to head** (no NULL).
- Traverse with `while (temp->next != head)`; operations `create`, `addAtEnd`, `insertAtBeginning`, `insertAtPosition`, `deleteAtBeginning`, `deleteAtPosition`, `deleteAtEnd`.
- **insertAtBeginning:** walk to the tail, set `newNode->next = head; tail->next = newNode; head = newNode`.
- **Insert at end in O(1) with only head (PYQ):** insert after head, **swap data**, then move head to the new node *(textbook)*. Free nodes may be kept on an **available-space list** *(textbook)*.

### Equivalence Classes
**Def:** *(class slides / textbook)* An **equivalence relation** is **reflexive, symmetric, transitive**; it partitions a set into disjoint **equivalence classes**.
- Each element is in **exactly one** class; classes are **disjoint**; their union is the whole set (mod 5 → [0]..[4]).
- Algorithm: store each pair `i ≡ j` in linked lists `seq[i]` and `seq[j]`, then output each class using a **stack** and `out[]` flags → $O(m+n)$.

### Sparse Matrices (linked & compressed)

<img src="images/ds/u3_sparse_linked.png" alt="Linked representation of a sparse matrix" width="380">

*Fig: Linked representation of a sparse matrix*

**Def:** Store only non-zeros: as a **list of triplets** `(row_index, col_index, value)`, in compressed form, or as linked nodes.
- **CSR (Compressed Sparse Row):** `values[]`, `col_index[]`, `row_start[]`. **CSC:** `values[]`, `row_index[]`, `col_start[]`, efficient for column operations but hard to update.
- *(textbook)* **Linked form:** entry nodes `<row, col, value, down, right>` on circular row/column lists with **header nodes**. (🔍 search: linked representation of sparse matrix header nodes)
- Applications: large linear systems, sparse graph adjacency, ML feature matrices, image processing.

### Doubly Linked Lists

<img src="images/ds/u3_doubly_linked_list.png" alt="Doubly linked list" width="380">

*Fig: Doubly linked list*

**Def:** Each node has **prev, data, next** pointers, allowing traversal **forward** (from head) and **backward** (from tail).
- `insert_front`: `newNode->next = head; head->prev = newNode; head = newNode;` `insert_end`: walk to the last node; `temp->next = newNode; newNode->prev = temp;`
- `delete_position`: `temp->prev->next = temp->next; temp->next->prev = temp->prev; free(temp);` `delete_front`: `head = head->next; head->prev = NULL`.

| Singly LL | Doubly LL |
|---|---|
| one pointer (next) | two pointers (prev, next) |
| forward traversal only | forward and backward |
| less memory | extra pointer per node |

### Hashing, Hash Tables & Hash Functions

<img src="images/ds/u3_hashing.png" alt="Hash function, hash table and collision" width="380">

*Fig: Hash function, hash table and collision*

**Def:** **Hashing** is an efficient searching technique that maps a key to a table index with a **hash function**, giving **O(1)** search (linear search is O(n), binary O(log n)). A **hash table** stores data at these computed indices.
- **Static hashing** *(class slides)*: a **fixed-size** table with a fixed hash function (dynamic hashing lets the table grow). **Load factor** = keys stored / table size. **Collision** = two keys map to the same index.
- **Good hash function:** **deterministic**, **uniform distribution**, **minimises collisions**, **fast to compute**.
- **Hash functions:**
  - **Division:** $h(k) = k \% m$ (m prime). Keys 42, 23, 34, 93, 77 with m = 10 → 2, 3, 4, **3 (collision)**, 7.
  - **Mid-square:** square the key and take the middle digits: $23^2 = 529 → 29$, $47^2 = 2209 → 20$.
  - **Digit folding:** 12465512 → 124 + 655 + 12 = 791, then % 1000 = 791.
  - **Multiplicative:** $\lfloor m \cdot \text{frac}(kA) \rfloor$ with Knuth's A = 0.618033; m = 10 gives 34 → 0, 41 → 3, 7 → 3 (collision).

### Overflow Handling (Collision Resolution)

<img src="images/ds/u3_collision.png" alt="Separate chaining and linear probing" width="380">

*Fig: Separate chaining and linear probing*

**Def:** **Open hashing (closed addressing) = separate chaining**: each slot holds a linked list. **Closed hashing (open addressing)**: every key is stored inside the table by **probing** for an empty slot.
- **Linear probing:** try index + 1, + 2, … (wrapping). Simple, but causes **clustering**. Example, m = 7, keys 50, 700, 76, 85, 92, 73, 101 → `0:700 1:50 2:85 3:92 4:73 5:101 6:76`.
- **Quadratic probing:** notes' general form $(h(k) + c_1 i + c_2 i^2) \bmod m$, with $c_1 = 0, c_2 = 1$ in the example, i.e. $(h(k) + i^2) \bmod m$; reduces clustering but **secondary clustering** remains. Example, m = 7, keys 10, 20, 30, 40, 50, 15 → 15 probes slots 2, 5, 3, 3, 5, all full, so it **cannot be placed** even though slots 0 and 4 are free.
- **Double hashing:** $(h_1(k) + i \cdot h_2(k)) \bmod m$, where $h_2 \ne 0$ and is relatively prime to m. Example, m = 11, $h_1 = k \bmod 11$, $h_2 = 1 + (k \bmod 10)$: 27 → 5, 18 → 7, 29 → (7+10) % 11 = 6, 28 → (6+9) % 11 = 4.
- PYQ: $(2i+5)\bmod 11$ with linear probing on 3, 8, 102, 23, 4, 10, 9, 12, 44, 15 → `0:3 1:102 2:4 3:10 4:9 5:44 6:15 7:23 8:12 9:– 10:8`.

### Theoretical Evaluation of Overflow Techniques
**Def:** *(textbook)* Expected comparisons for unsuccessful ($U_n$) and successful ($S_n$) search as functions of the load factor α.

| Method | $U_n$ | $S_n$ |
|---|---|---|
| **Linear probing** | $\frac12[1+\frac{1}{(1-\alpha)^2}]$ | $\frac12[1+\frac{1}{1-\alpha}]$ |
| **Random / quadratic** | $\frac{1}{1-\alpha}$ | $-\frac{1}{\alpha}\ln(1-\alpha)$ |
| **Chaining** | $\approx \alpha$ | $\approx 1+\frac{\alpha}{2}$ |

**Q. Define a singly linked list. Write algorithms for traversing, searching, insertion and deletion.** ★

<img src="images/ds/u3_singly_linked_list.png" alt="Singly linked list – insertion and deletion" width="380">

*Fig: Singly linked list – insertion and deletion*

1. A singly linked list is a chain of nodes `struct Node { int data; struct Node* next; }` reached from `head`, with the last `next = NULL`.
2. **Traverse / search:** `temp = head; while (temp != NULL) { visit or compare temp->data; temp = temp->next; }` → O(n).
3. **Insert:** at beginning `newNode->next = head; head = newNode;`; at a position, walk to node position−1 and set `newNode->next = temp->next; temp->next = newNode;`; at end, walk to the last node and link it.
4. **Delete:** at beginning `temp = head; head = head->next; free(temp);`; at a position or end, keep `prev`, set `prev->next = temp->next`, and `free(temp)`.
5. Advantages: dynamic size, no shifting. Drawbacks: no random access and extra pointer memory.

**Q. Explain hashing and collision resolution with an example.** ★

<img src="images/ds/u3_collision.png" alt="Separate chaining and linear probing" width="380">

*Fig: Separate chaining and linear probing*

1. Hashing maps a key to a table index with a hash function for O(1) access; a good hash function is deterministic, uniform, low-collision and fast.
2. Hash functions: division `k % m`, mid-square, digit folding, multiplicative.
3. A collision occurs when two keys get the same index (23 and 93 with `% 10`).
4. **Separate chaining** (open hashing) keeps a linked list per slot; **open addressing** (closed hashing) probes linearly, quadratically, or with double hashing.
5. Example table: m = 7 linear probing of 50, 700, 76, 85, 92, 73, 101 → `700 50 85 92 73 101 76`.

#### 2-mark quick hits
- **SLL vs DLL?** → one next pointer, forward only vs prev and next pointers, both directions.
- **Circular list?** → last node points back to head.
- **Equivalence class?** → elements mutually related under a reflexive, symmetric, transitive relation.
- **Properties of a good hash function?** → deterministic, uniform, few collisions, fast.
- **Open hashing vs closed hashing?** → separate chaining vs open addressing (probing).
- **Mid-square hash of 56?** → $56^2 = 3136$ → **13**.

---

## Unit 4 — Trees, Heaps, BST & AVL

### Trees — Introduction

<img src="images/ds/u4_tree_terms.png" alt="Tree terminology" width="380">

*Fig: Tree terminology*

**Def:** A **tree** is a **hierarchical** data structure of **nodes connected by edges**, representing parent–child relationships.
- **Terms:** **root**, **edge**, **child**, **parent**, **leaf** (no children), **subtree**, **height** (longest path from the root), **depth** (path length from root to a node), **degree** (number of children).
- **Types:** general tree, binary tree, BST, **balanced tree** (AVL, red-black), heap, B-tree, B+ tree.
- **Applications:** file systems, network routing, syntax trees, database indexing (B-trees), decision trees.

### Binary Trees

<img src="images/ds/u4_binary_tree_types.png" alt="Strict and complete binary trees" width="380">

*Fig: Strict and complete binary trees*

**Def:** A **binary tree** is a tree in which each node has **at most two children**, **left** and **right**.
- **Strict binary tree:** every node has 0 or 2 children. **Complete binary tree:** all levels full except the last, which is filled left to right.
- Node: `struct Node { struct Node *left; int data; struct Node *right; };` created by `createNode(data)`. Array form (0-indexed): children of i at $2i+1$ and $2i+2$.
- Operations in the notes: build (level order using a queue), **copyTree**, **mirrorTree** (swap left/right recursively), **deleteTree** (postorder free), **levelOrderSearch**. Max $2^k-1$ nodes at depth k; $n_0 = n_2+1$ *(textbook)*.

### Binary Tree Traversals

<img src="images/ds/u4_traversals.png" alt="Tree traversals" width="380">

*Fig: Tree traversals*

**Def:** Visiting **every node exactly once**: **depth-first** (inorder, preorder, postorder) or **breadth-first** (level order).
- **Inorder (LNR: Left, Root, Right)** → sorted order of a BST. **Preorder (NLR: Root, Left, Right)** → copy or serialise a tree. **Postorder (LRN: Left, Right, Root)** → evaluate expressions or free/delete nodes.
- **Level order:** visit level by level, left to right, using a **queue**.
- DFS needs $O(h)$ space (stack); BFS needs $O(w)$ space (queue), where w = maximum width.

### Heaps

<img src="images/ds/u4_heap.png" alt="Max heap and its array" width="380">

*Fig: Max heap and its array*

**Def:** A **heap** is a **complete binary tree** satisfying the **heap property**: **max heap** `A[parent(i)] >= A[i]` (maximum at the root); **min heap** parent ≤ children (minimum at the root).
- **Array form (0-indexed):** left $2i+1$, right $2i+2$, parent $\lfloor (i-1)/2 \rfloor$. **Build heap** (heapify from the last non-leaf node upward) is O(n).
- **Insert:** add at the end, then **heapifyUp** (swap with the parent while larger) → O(log n). Inserting 15 into `[10,5,3,2,4]` → **`[15,5,10,2,4,3]`**.
- **Delete root:** replace it with the last element, then **heapify down** → O(log n). Deleting 10 from `[10,5,3,2,4]` → **`[5,4,3,2]`**. Used for **priority queues**, heap sort and Dijkstra (min heap).

### Binary Search Tree — Definition, Search, Insert, Delete

<img src="images/ds/u4_bst.png" alt="Binary search tree" width="380">

*Fig: Binary search tree*

<img src="images/ds/u4_bst_delete.png" alt="BST deletion – three cases" width="380">

*Fig: BST deletion – three cases*

**Def:** A **BST** is a binary tree with the **binary search property**: for every node N, all values in the **left subtree are less** than N and all values in the **right subtree are greater** than N, recursively.
- **Search:** compare with the current node and go left if smaller, right if larger. **Insert:** move left or right until a **NULL child**, then attach there. Both are **O(h)**: O(log n) when balanced, **O(n) when skewed**.
- **Delete (3 cases):** **no children** → remove; **one child** → replace with that child; **two children** → copy the **inorder successor** (min of the right subtree, `minValueNode`) or the predecessor, then delete it. (🔍 search: BST deletion three cases)
- **Pros:** efficient operations and sorted order. **Cons:** degrades when skewed, so balancing (AVL / red-black) is needed. Applications: database indexing, dynamic sets, range queries.

```c
struct Node* insert(struct Node* root, int data) {
    struct Node *newNode = createNode(data), *current = root, *parent = NULL;
    if (root == NULL) return newNode;
    while (current != NULL) {
        parent = current;
        if (data < current->data) current = current->left;
        else if (data > current->data) current = current->right;
        else { free(newNode); return root; }       /* duplicate */
    }
    if (data < parent->data) parent->left = newNode; else parent->right = newNode;
    return root;
}
```

**Example (notes):** 50, 30, 20, 40, 70, 60, 80 → **Pre** 50 30 20 40 70 60 80 · **In** 20 30 40 50 60 70 80 · **Post** 20 40 30 60 80 70 50.

### AVL Trees — Definition, Search, Insertion

<img src="images/ds/u4_avl_rotations.png" alt="AVL rotations – LL, RR, LR, RL" width="380">

*Fig: AVL rotations – LL, RR, LR, RL*

<img src="images/ds/u4_avl_example.png" alt="AVL insertion of 17, 25, 19, 23, 75" width="380">

*Fig: AVL insertion of 17, 25, 19, 23, 75*

**Def:** An **AVL tree** (Adelson-Velsky and Landis) is a **self-balancing BST** where every node has **Balance Factor = height(left subtree) − height(right subtree) ∈ {−1, 0, 1}**.
- **Search** works as in a BST; height is O(log n), so search, insert and delete are **O(log n) in the worst case**. Each node stores its `height`, which costs extra space.
- **Insertion:** insert as in a BST → update heights → if BF is +2 or −2, rotate: **LL → rightRotate**, **RR → leftRotate**, **LR → leftRotate(left child) then rightRotate**, **RL → rightRotate(right child) then leftRotate**.
- Code test: `balance > 1 && key < node->left->key` is LL; `balance < -1 && key > node->right->key` is RR; `balance > 1 && key > node->left->key` is LR; `balance < -1 && key < node->right->key` is RL.
- **PYQ:** inserting 17, 25, 19, 23, 75 → the RL case at 17 is fixed by **rightRotate(25), then leftRotate(17)** → root 19. (🔍 search: AVL LR rotation example)

**Q. What is a BST? Construct one and write its traversals.** ★

<img src="images/ds/u4_bst.png" alt="Binary search tree" width="380">

*Fig: Binary search tree*

1. A BST is a binary tree where left-subtree values < node < right-subtree values, recursively; each node has `left`, `data`, `right`.
2. Insertion: start at the root, move left if smaller and right if larger, and attach the new node at the first NULL child.
3. For 50, 30, 20, 40, 70, 60, 80: 50 is the root; 30 and 70 are its children; 20 and 40 are under 30; 60 and 80 are under 70.
4. Traversals: preorder 50 30 20 40 70 60 80; inorder 20 30 40 50 60 70 80 (sorted); postorder 20 40 30 60 80 70 50.
5. Search, insert and delete are O(h): O(log n) balanced, O(n) skewed. Advantage: sorted order. Disadvantage: may become skewed.

**Q. What is an AVL tree? Explain the rotations used during insertion.** ★

<img src="images/ds/u4_avl_rotations.png" alt="AVL rotations – LL, RR, LR, RL" width="380">

*Fig: AVL rotations – LL, RR, LR, RL*

1. An AVL tree is a self-balancing BST with BF = h(left) − h(right) ∈ {−1, 0, 1} at every node.
2. After a BST insertion, update the heights; a node with BF = ±2 is unbalanced.
3. **LL** (left-left heavy) → single right rotation: the left child becomes the root and the old root becomes its right child. **RR** → single left rotation.
4. **LR** → left rotation on the left child, then right rotation on the root. **RL** → right rotation on the right child, then left rotation on the root.
5. Example: 17, 25, 19 forms an RL case, which balances to 19 (17, 25); every operation stays O(log n).

**Q. Explain binary tree traversal techniques with an example.** ★

<img src="images/ds/u4_traversals.png" alt="Tree traversals" width="380">

*Fig: Tree traversals*

1. Traversal visits every node once: depth-first (pre-, in-, post-order) or breadth-first (level order).
2. **Inorder (L, Root, R):** `inorder(root->left); visit; inorder(root->right)` gives the sorted order of a BST.
3. **Preorder (Root, L, R):** used to copy a tree. **Postorder (L, R, Root):** used to delete a tree or evaluate expressions.
4. **Level order:** enqueue the root; repeatedly dequeue a node, visit it, and enqueue its children.
5. On the BST 50, 30, 20, 40, 70, 60, 80: in = 20 30 40 50 60 70 80, pre = 50 30 20 40 70 60 80, post = 20 40 30 60 80 70 50, level = 50 30 70 20 40 60 80.

#### 2-mark quick hits
- **Strict vs complete binary tree?** → every node has 0 or 2 children vs all levels full except the last, which is filled left to right.
- **Height vs depth?** → longest path from the root vs path length from the root to that node.
- **Children of index i in a 0-indexed heap?** → $2i+1$, $2i+2$; parent $(i-1)/2$.
- **Max heap of 18, 15, 25, 6, 45, 50 (by insertion)?** → `50 25 45 6 15 18`.
- **Balance factor?** → height(left) − height(right); allowed −1, 0, 1.
- **Inorder of a BST?** → ascending sorted order.

---

## Unit 5 — Graphs, Sorting & Searching

### Graph ADT

<img src="images/ds/u5_graph_types.png" alt="Types of graph and their representation" width="380">

*Fig: Types of graph and their representation*

**Def:** A **graph** is a **non-linear** data structure: a finite set of **vertices (nodes)** and a set of **edges (links)** connecting pairs of vertices.
- **Tree vs graph:** a tree has one path between two nodes, has a root, has no loops, has N−1 edges, and is hierarchical; a graph can have multiple paths, no root, loops, any number of edges, and is a network model.
- **Directed** (edges have arrows) vs **undirected** (bidirectional); **weighted** (numeric weight per edge) vs **unweighted**. Applications: social networks, maps/GPS, the web.
- **Representations:** **adjacency matrix** `graph[MAX][MAX]` (used in the programs) and **adjacency list** (Unit 3). ADT operations *(textbook)*: create, insertVertex, insertEdge, deleteVertex, deleteEdge, adjacent.

### DFS and BFS

<img src="images/ds/u5_bfs_dfs.png" alt="BFS and DFS order" width="380">

*Fig: BFS and DFS order*

**Def:** **DFS** explores **as deep as possible along each branch before backtracking** (LIFO → **stack** / recursion). **BFS** explores **all neighbours at the current depth** before the next level (**queue**).
- **bfs(start, n):** `visited[start] = 1`; enqueue start; while the queue is not empty, dequeue v and enqueue every unvisited `i` with `graph[v][i] == 1`, marking it visited. **dfs(start, n):** mark start visited, then call `dfs(i, n)` for each unvisited neighbour.
- **Completeness:** DFS is complete for finite graphs; BFS is complete. **Optimality:** DFS is not optimal; BFS is optimal when all edge costs are equal. Complexity: O(n²) with a matrix, O(n+e) with lists.
- **Example (notes):** edges 1-2, 1-3, 1-4, 2-5, 4-6, 5-6, 3-4, start 1 → **BFS 1 2 3 4 5 6**, **DFS 1 2 5 6 4 3**. (⚠ The notes print DFS as `1 2 5 3 4 6`, which does not match their own program on this undirected graph.)

| BFS | DFS |
|---|---|
| **queue** | **stack / recursion** |
| level by level | deepest first, then backtrack |
| optimal for equal edge costs | not optimal |

### Minimum Cost Spanning Trees — Kruskal's & Prim's

<img src="images/ds/u5_kruskal.png" alt="Kruskal's algorithm" width="380">

*Fig: Kruskal's algorithm*

<img src="images/ds/u5_prim.png" alt="Prim's algorithm" width="380">

*Fig: Prim's algorithm*

**Def:** A **spanning tree** connects **all V vertices with V − 1 edges** and no cycle; a **minimum cost spanning tree (MST)** has the least total edge weight. Both algorithms are **greedy**.
- **Kruskal:** treat the graph as a **forest**; **sort edges** in ascending order; add an edge only if it joins **two different components** (`find` / `unionSet`, i.e. **union-find**); stop at V − 1 edges.
- **Kruskal example (notes):** AB 1 ✔, DE 2 ✔, BC 3 ✔, CD 4 ✔, AE 5 ✘ (cycle), AC 7 ✘, AD 10 ✘ → **cost 10**. Program input (4 vertices) → 2-3 (4), 0-3 (5), 0-1 (10) → cost 19.
- **Prim:** the graph must be **weighted, connected, undirected**. Start from any vertex; repeatedly add the **smallest edge from the tree to a vertex outside it** using `key[]`, `mstSet[]`, `parent[]` and `minKey()`. Notes example cost = 10 + 25 + 22 + 12 + 16 + 14 = **99**. (🔍 search: Prim's algorithm example step by step)

### Insertion Sort

<img src="images/ds/u5_insertion_sort.png" alt="Insertion sort passes" width="380">

*Fig: Insertion sort passes*

**Def:** Builds the sorted array **one element at a time**, like sorting playing cards: take the next element (`key`) and insert it into its place in the sorted part.
- `for i = 1..n-1: key = arr[i]; j = i-1; while (j >= 0 && arr[j] > key) { arr[j+1] = arr[j]; j--; } arr[j+1] = key;`
- 7,2,4,10,3 → 2,7,4,10,3 → 2,4,7,10,3 → 2,4,7,10,3 → **2,3,4,7,10**. Best O(n), worst O(n²), stable, in-place.

### Quick Sort

<img src="images/ds/u5_quick_sort.png" alt="Quick sort partitions" width="380">

*Fig: Quick sort partitions*

**Def:** **Divide and conquer**: choose a **pivot**, **partition** so smaller elements go to its left and larger to its right (the pivot reaches its final place), then sort both sides recursively.
- Notes' partition (pivot = **last** element): `i = low-1; for j = low..high-1: if (arr[j] < pivot) swap(arr[++i], arr[j]); swap(arr[i+1], arr[high]); return i+1;`
- 8,3,1,7,0,10,2 with pivot 2 → `1 0 [2] 7 3 10 8`, then recurse → **0 1 2 3 7 8 10**. (The notes show the first pass as `0,1,2,8,7,10,3`, an informal arrangement; the program produces the array given here.)
- Best and average O(n log n), **worst O(n²)** (bad pivot); in-place, not stable.

### Best Computing Time for Sorting

<img src="images/ds/u5_decision_tree.png" alt="Decision tree for sorting a, b, c" width="380">

*Fig: Decision tree for sorting a, b, c*

**Def:** The **best possible time** for any **comparison-based** sort is **O(n log n)**: a **decision tree** has **n! leaves** (permutations), so its height ≥ $\log_2 n! = \Omega(n\log n)$.
- Best cases: bubble and insertion sort O(n) on sorted input; selection sort always O(n²); merge and heap sort always O(n log n); quick sort O(n log n) with balanced pivots.
- **Non-comparison** sorts (counting, radix, bucket) can reach O(n) under conditions such as integer keys in a small range.
- ⚠ The notes' summary table lists quick sort's worst case as O(n log n) and heap sort as O(n); the correct values are **O(n²)** and **O(n log n)**.

### Merge Sort

<img src="images/ds/u5_merge_sort.png" alt="Merge sort – divide and merge" width="380">

*Fig: Merge sort – divide and merge*

**Def:** **Divide and conquer**: **divide** the array into halves, **conquer** by sorting each half recursively, **combine** by merging the two sorted halves.
- **Stable**, **out-of-place** (temporary arrays `L[]`, `R[]`), **O(n log n) in every case**; `mid = left + (right-left)/2`.
- 8,3,1,7,0,10,2 → [8,3,1,7] [0,10,2] → [3,8] [1,7] → [1,3,7,8]; [0,10] [2] → [0,2,10] → **0,1,2,3,7,8,10**. (🔍 search: merge sort tree diagram)

### Heap Sort

<img src="images/ds/u5_heap_sort.png" alt="Heap sort steps" width="380">

*Fig: Heap sort steps*

**Def:** A **comparison-based, in-place, unstable** sort: **build a max heap**, then repeatedly **swap the root with the last element**, **reduce the heap size**, and **heapify** the root.
- `for i = n/2-1 down to 0: heapify(arr, n, i);` then `for i = n-1 down to 1: swap(arr[0], arr[i]); heapify(arr, i, 0);`
- 4,10,3,5,1 → max heap 10,5,3,4,1 → swap → 1,5,3,4,10 → heapify → 5,4,3,1,10 → … → **1,3,4,5,10**. Build O(n), total **O(n log n)**, O(1) extra space.

### Shell Sort

<img src="images/ds/u5_shell_sort.png" alt="Shell sort passes" width="380">

*Fig: Shell sort passes*

**Def:** An **in-place** improvement of insertion sort that compares elements **a gap apart**, starting at gap = n/2 and halving until gap = 1.
- `for (gap = n/2; gap > 0; gap /= 2)` → gapped insertion sort: `for j = i; j >= gap && arr[j-gap] > temp; j -= gap`.
- 12,34,54,2,3: gap 2 → **3,2,12,34,54**; gap 1 → **2,3,12,34,54**. (⚠ The notes' gap-2 result `12,2,3,34,54` stops early.) Time depends on the gap sequence, worst O(n²).

### Sorting on Several Keys
**Def:** *(textbook — not in the college notes)* Sorting records on keys $K^1 \dots K^r$ (e.g. card **suit**, then **face value**).
- **MSD (most significant digit) first:** sort on $K^1$, then sort each pile. **LSD first:** sort on $K^r$ up to $K^1$ with **stable** passes.
- **Radix sort** = LSD sorting with bins per digit → $O(d(n+r))$.

### List and Table Sorts
**Def:** *(textbook — not in the college notes)* For **large records**, sort **links or an index table** instead of moving whole records.
- **List sort:** records chained by `link` fields, rearranged once at the end. **Table sort:** sort an index array `t[]`, then rearrange along **permutation cycles**.

### Summary of Internal Sorting
**Def:** *(textbook)* **Internal sorting** sorts data held in **main memory**. Insertion suits small n; quick sort has the best average; merge sort is the stable O(n log n) choice; heap sort gives O(n log n) with O(1) extra space.

| Method | Best | Average | Worst | Space | Stable |
|---|---|---|---|---|---|
| Insertion | $n$ | $n^2$ | $n^2$ | $O(1)$ | Yes |
| Quick | $n\log n$ | $n\log n$ | $n^2$ | $O(\log n)$ | No |
| Merge | $n\log n$ | $n\log n$ | $n\log n$ | $O(n)$ | Yes |
| Heap | $n\log n$ | $n\log n$ | $n\log n$ | $O(1)$ | No |
| Shell | $n\log n$ | gap-dependent | $n^2$ | $O(1)$ | No |
| Radix | $d(n+r)$ | $d(n+r)$ | $d(n+r)$ | $O(n+r)$ | Yes |
| **Linear search** | $1$ | $n$ | $n$ | $O(1)$ | – |
| **Binary search** | $1$ | $\log n$ | $\log n$ | $O(1)$ | – |

### Linear and Binary Search

<img src="images/ds/u5_binary_search.png" alt="Binary search for 77" width="380">

*Fig: Binary search for 77*

**Def:** **Linear search** checks each element **sequentially** until it finds the target; **binary search** repeatedly **halves a sorted array** around the middle element.
- **Linear:** `for i = 0..n-1: if (arr[i] == target) return i; return -1;`. No precondition, works on lists, O(n). E.g. 5,8,3,6,1 searching 6 → index 3.
- **Binary:** `low = 0, high = n-1; while (low <= high) { mid = low + (high-low)/2; ... }`. If the target equals `arr[mid]`, done; if smaller, `high = mid-1`; else `low = mid+1` → O(log n). E.g. 11…99 searching 77 → index 6.
- Binary search **requires sorted data**, and its overhead is not worth it for very small arrays.

**Q. What are BFS and DFS? Explain them with an example.** ★

<img src="images/ds/u5_bfs_dfs.png" alt="BFS and DFS order" width="380">

*Fig: BFS and DFS order*

1. BFS visits vertices level by level using a **queue**; DFS goes as deep as possible before backtracking using a **stack** or recursion.
2. BFS: mark and enqueue the start vertex; repeatedly dequeue v and enqueue every unvisited neighbour, marking it visited.
3. DFS: mark v visited and recursively call dfs on each unvisited neighbour, using the adjacency matrix `graph[v][i]`.
4. Example graph (1-2, 1-3, 1-4, 2-5, 4-6, 5-6, 3-4) from vertex 1: BFS = 1 2 3 4 5 6; DFS = 1 2 5 6 4 3.
5. Both are O(n²) with a matrix and O(n+e) with lists; BFS is optimal for equal edge costs, DFS is not.

**Q. Explain Kruskal's algorithm to find a minimum spanning tree, with an example.** ★

<img src="images/ds/u5_kruskal.png" alt="Kruskal's algorithm" width="380">

*Fig: Kruskal's algorithm*

1. An MST connects all V vertices with V − 1 edges at minimum total cost; Kruskal is a greedy method that starts with a forest of single vertices.
2. Sort all edges in ascending order of weight.
3. For each edge, use union-find (`find`, `unionSet`): if its endpoints lie in different components, add the edge and merge them; otherwise discard it (cycle).
4. Example: AB 1, DE 2, BC 3, CD 4 accepted; AE 5, AC 7, AD 10 rejected → MST cost 10.
5. Stop when V − 1 edges are chosen; time O(E log E), suited to sparse graphs. Prim instead grows a single tree from one vertex.

**Q. Explain quick sort, sort the given keys, and state its complexity.** ★

<img src="images/ds/u5_quick_sort.png" alt="Quick sort partitions" width="380">

*Fig: Quick sort partitions*

1. Quick sort is divide and conquer: pick a pivot (the notes use the last element) and partition around it.
2. Partition: `i = low-1`; for each `arr[j] < pivot`, increment i and swap `arr[i]`, `arr[j]`; finally swap `arr[i+1]` with the pivot.
3. Example 8,3,1,7,0,10,2: pivot 2 → `1 0 2 7 3 10 8`, so 2 is in place.
4. Recurse on [1,0] and [7,3,10,8] → 0 1 2 3 7 8 10.
5. Best and average O(n log n), worst O(n²) when the pivot is always the smallest or largest; in-place, not stable.

**Q. Illustrate merge sort with an example. Give its algorithm and complexity.** ★

<img src="images/ds/u5_merge_sort.png" alt="Merge sort – divide and merge" width="380">

*Fig: Merge sort – divide and merge*

1. Merge sort is divide and conquer: split the array at `mid = left + (right-left)/2`.
2. Recursively call `mergeSort(arr, left, mid)` and `mergeSort(arr, mid+1, right)` until each part has one element.
3. `merge()` copies the halves into `L[]` and `R[]`, repeatedly takes the smaller front element into `arr[k]`, then copies the leftovers.
4. Example 8,3,1,7,0,10,2 → [1,3,7,8] and [0,2,10] → 0 1 2 3 7 8 10.
5. $T(n) = 2T(n/2) + n$ = O(n log n) in every case; stable; out-of-place, needing O(n) extra space.

#### 2-mark quick hits
- **Tree vs graph?** → a tree has a root, no loops and N−1 edges; a graph has multiple paths, loops and any number of edges.
- **When is an undirected graph connected?** → there is a path between every pair of vertices.
- **Conditions for Prim's algorithm?** → the graph is weighted, connected and undirected.
- **Lower bound for comparison sorting?** → Ω(n log n), from a decision tree with n! leaves.
- **Stable and out-of-place sort?** → merge sort.
- **Linear vs binary search?** → any order, O(n) vs sorted only, O(log n).

---

## Important Questions (from question bank / PYQs)

*CIE-1 question bank + OU papers (CSE/CSM Sep-22, CSM/IT/CSE Mar-23, AI&ML Apr-22); old-scheme topics outside PC301CS (Red-Black, B-tree, threaded tree, Dijkstra) are omitted.*

- **U1** ★ Time & space complexity · ★ Asymptotic notations · ★ Algorithm & characteristics · ★ Recursion (factorial, Towers of Hanoi) · ★ Sparse matrix · ★ Pattern matching · $\Omega(n^2)$ proof · array insert/delete
- **U2** ★ Stack ops (arrays) · ★ Infix→postfix · ★ Postfix evaluation · ★ Queue ops · ★ Circular queue · infix→prefix · reverse a queue
- **U3** ★ SLL vs DLL · ★ SLL operations · ★ Linked-list pros/cons · ★ Hash table (2i+5)%11 · ★ Collision handling / chaining · ★ Circular lists · polynomial addition · linked stack/queue · equivalence class
- **U4** ★ AVL construction / rotations · ★ BST construction + traversals · ★ Binary tree representations / traversals · ★ Tree vs binary tree; full vs complete · max heap
- **U5** ★ BFS & DFS · ★ Kruskal's · ★ Prim's · ★ Quick sort · ★ Merge sort · ★ Graph definition / representations · linear vs binary search
- **Also practise (self-added):** CSR/CSC, mid-square / folding / multiplicative hashing, quadratic & double hashing, heap insert/delete, heap sort and shell sort traces, KMP, overflow formulas, Ω(n log n) bound.

---

## Syllabus checklist

- [x] **U1** Algorithms, specifications, recursion, time & space complexity, asymptotic notations *(textbook)*
- [x] **U1** Arrays ADT, polynomials, sparse matrices, strings ADT, pattern matching
- [x] **U2** Stacks (arrays, dynamic arrays), postfix evaluation, infix to postfix
- [x] **U2** Queue ADT, operations, circular queues, applications
- [x] **U3** Singly linked lists, linked stacks & queues, polynomials, circular lists
- [x] **U3** Equivalence classes *(slides/textbook)*, sparse matrices, doubly linked lists
- [x] **U3** Static hashing, hash tables, hash functions, overflow handling, theoretical evaluation *(textbook)*
- [x] **U4** Trees, binary trees, traversals, heaps
- [x] **U4** BST search / insert / delete; AVL definition, search, insertion
- [x] **U5** Graph ADT, DFS, BFS, Prim's, Kruskal's
- [x] **U5** Insertion, quick, merge, heap, shell sort; best computing time
- [x] **U5** Several keys, list & table sorts, summary *(textbook)*; linear & binary search
