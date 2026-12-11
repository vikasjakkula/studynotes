# Discrete Mathematics (PC302CS) — Exam-Ready Short Notes

> **Legend:** **bold** = must-write keywords · 🔍 = google it for diagram · ★ = repeated in question bank
> Notation follows the faculty notes (A.E. = auxiliary equation, G.S. = general solution, $k_1,k_2$ = roots).
> Syllabus source: OU PC302CS syllabus (w.e.f. 2025-26). Its Unit II says "semi groups and monads", read here as **monoids**.

---

## Unit 1 — Mathematical Logic & Predicates

### Statements & Connectives

<img src="images/dm/u1_converse.png" alt="Converse, inverse and contrapositive of P → Q" width="380">

*Fig: Converse, inverse and contrapositive of P → Q*

**Def:** A **statement (proposition)** is a declarative sentence that is either **true** or **false**, not both; **atomic** (no connective) or **compound** (joined by **connectives**).

| Name | Symbol | Truth rule |
|---|---|---|
| **Negation** | $\lnot P$ | opposite of $P$ |
| **Conjunction** | $P\land Q$ | T only when both T |
| **Disjunction** | $P\lor Q$ | F only when both F |
| **Conditional** | $P\to Q$ | F only when $P$=T, $Q$=F |
| **Biconditional** | $P\leftrightarrow Q$ | T when both have same value |

- For $P\to Q$: **converse** $Q\to P$, **inverse** $\lnot P\to\lnot Q$, **contrapositive** $\lnot Q\to\lnot P$ ($\equiv P\to Q$).
- ★ "If you work hard, you will be rewarded": converse "If rewarded, you worked hard"; inverse "If you don't work hard, you won't be rewarded"; contrapositive "If not rewarded, you didn't work hard".
- ★ "If Anderson takes Maths or Bhoomi takes History, Caroline takes Commerce" → $(A\lor B)\to C$.

### Well-Formed Formulas (WFF)
**Def:** A **WFF** is a formula built only by these **rules**:
1. Every **statement variable** (and T, F) is a WFF.
2. If $A$ is a WFF, $\lnot A$ is a WFF.
3. If $A,B$ are WFFs, $(A\land B),(A\lor B),(A\to B),(A\leftrightarrow B)$ are WFFs.
4. Only strings from finitely many uses of 1–3 are WFFs. ★ $(P\to Q)\land(\lnot P\lor Q)$ is a WFF; $P\lor\land Q$ is not.

### Truth Tables, Tautology, Contradiction, Contingency
**Def:** A **truth table** gives a formula's value for all $2^n$ combinations of its $n$ variables.
- **Tautology** always T ($P\lor\lnot P$); **contradiction** always F ($P\land\lnot P$); **contingency** neither.
- ★ $(P\lor Q)\to P$ is F when $P$=F, $Q$=T ⟹ **contingency**, not a tautology.
- ★ $(p\to q)\leftrightarrow(\lnot p\lor q)$: both sides equal in all 4 rows (TT:T,T · TF:F,F · FT:T,T · FF:T,T) ⟹ **tautology**.

**Example ★** $((P\to Q)\land(Q\to R))\to(P\to R)$, $X=(P\to Q)\land(Q\to R)$:

| $P$ | $Q$ | $R$ | $P\to Q$ | $Q\to R$ | $X$ | $P\to R$ | $X\to(P\to R)$ |
|---|---|---|---|---|---|---|---|
| T | T | T | T | T | T | T | T |
| T | T | F | T | F | F | F | T |
| T | F | T | F | T | F | T | T |
| T | F | F | F | T | F | F | T |
| F | T | T | T | T | T | T | T |
| F | T | F | T | F | F | T | T |
| F | F | T | T | T | T | T | T |
| F | F | F | T | T | T | T | T |

All T ⟹ **tautology** (**hypothetical syllogism**).

### Equivalence, Implication & Duality
**Def:** $A\equiv B$ (**equivalent**) iff $A\leftrightarrow B$ is a tautology; $A\Rightarrow B$ (**tautological implication**) iff $A\to B$ is a tautology.

| Law | Form |
|---|---|
| **Idempotent / Commutative / Associative** | $P\lor P\equiv P$; $P\land Q\equiv Q\land P$; $(P\lor Q)\lor R\equiv P\lor(Q\lor R)$ |
| **Distributive** | $P\land(Q\lor R)\equiv(P\land Q)\lor(P\land R)$ |
| **De Morgan** | $\lnot(P\land Q)\equiv\lnot P\lor\lnot Q$; $\lnot(P\lor Q)\equiv\lnot P\land\lnot Q$ |
| **Double negation / Absorption** | $\lnot\lnot P\equiv P$; $P\lor(P\land Q)\equiv P$ |
| **Identity / Domination** | $P\lor F\equiv P$, $P\land T\equiv P$; $P\lor T\equiv T$ |
| **Conditional / Biconditional** | $P\to Q\equiv\lnot P\lor Q$; $P\leftrightarrow Q\equiv(P\to Q)\land(Q\to P)$ ★ |

- **Duality law:** **dual** $A^*$ swaps $\land\leftrightarrow\lor$, $T\leftrightarrow F$; $A\equiv B\Rightarrow A^*\equiv B^*$.
- ★ Dual of $(P\land Q)\lor R$ is $(P\lor Q)\land R$; of $(P\lor\lnot Q)\land R$ is $(P\land\lnot Q)\lor R$.

**Example (equivalence by laws)** Show $\lnot(P\lor(\lnot P\land Q))\equiv\lnot P\land\lnot Q$:
1. $\lnot(P\lor(\lnot P\land Q))\equiv\lnot P\land\lnot(\lnot P\land Q)$ — **De Morgan**
2. $\equiv\lnot P\land(\lnot\lnot P\lor\lnot Q)$ — **De Morgan**
3. $\equiv\lnot P\land(P\lor\lnot Q)$ — **double negation**
4. $\equiv(\lnot P\land P)\lor(\lnot P\land\lnot Q)$ — **distributive**
5. $\equiv F\lor(\lnot P\land\lnot Q)$ — **negation law** ($\lnot P\land P\equiv F$)
6. $\equiv\lnot P\land\lnot Q$ — **identity** ∎

### Normal Forms (DNF, CNF, PDNF, PCNF)
**Def:** **DNF** = OR of ANDs, **CNF** = AND of ORs; **PDNF** = OR of **minterms** (one per T row), **PCNF** = AND of **maxterms** (one per F row).
- **Minterm** = AND of all variables (each once); **maxterm** = OR of all variables.
- Minterms + maxterms $=2^n$; **tautology** iff PDNF has all $2^n$ minterms.

**Method:** (1) remove $\to,\leftrightarrow$ (2) push $\lnot$ inward (De Morgan) (3) distribute (4) missing $R$: AND with $(R\lor\lnot R)$ [PDNF] / OR with $(R\land\lnot R)$ [PCNF], expand.

**Example ★** PDNF of $p\lor(\lnot p\to(q\lor(\lnot q\to r)))$:
1. $\lnot q\to r\equiv q\lor r$ ⟹ inner $\equiv q\lor r$; $\lnot p\to(q\lor r)\equiv p\lor q\lor r$.
2. Whole $\equiv p\lor q\lor r$: F only at $p=q=r=F$ ⟹ **PCNF** $=(p\lor q\lor r)$.
3. **PDNF** = other 7 minterms: $(p q r)\lor(p q\lnot r)\lor(p\lnot q r)\lor(p\lnot q\lnot r)\lor(\lnot p q r)\lor(\lnot p q\lnot r)\lor(\lnot p\lnot q r)$ (juxtaposition = $\land$).

**Example ★ (PDNF + PCNF by truth table)** $(\lnot P\to R)\land(P\to Q)\equiv(P\lor R)\land(\lnot P\lor Q)$ (this is its **CNF**):

| $P$ | $Q$ | $R$ | $P\lor R$ | $\lnot P\lor Q$ | Value | Term |
|---|---|---|---|---|---|---|
| T | T | T | T | T | T | min $PQR$ |
| T | T | F | T | T | T | min $PQ\lnot R$ |
| T | F | T | T | F | F | max $\lnot P\lor Q\lor\lnot R$ |
| T | F | F | T | F | F | max $\lnot P\lor Q\lor R$ |
| F | T | T | T | T | T | min $\lnot PQR$ |
| F | T | F | F | T | F | max $P\lor\lnot Q\lor R$ |
| F | F | T | T | T | T | min $\lnot P\lnot QR$ |
| F | F | F | F | T | F | max $P\lor Q\lor R$ |

- **PDNF** $=(P\land Q\land R)\lor(P\land Q\land\lnot R)\lor(\lnot P\land Q\land R)\lor(\lnot P\land\lnot Q\land R)$.
- **PCNF** $=(\lnot P\lor Q\lor\lnot R)\land(\lnot P\lor Q\lor R)\land(P\lor\lnot Q\lor R)\land(P\lor Q\lor R)$ (4 + 4 = $2^3$ ✔).
- ★ PCNF without table: $(\lnot P\lor Q)\land(Q\leftrightarrow P)\equiv(\lnot P\lor Q)\land(\lnot Q\lor P)\land(\lnot P\lor Q)\equiv(\lnot P\lor Q)\land(P\lor\lnot Q)$ (**idempotent**).

### Predicates, Quantifiers, Free & Bound Variables ★

<img src="images/dm/u1_quantifiers.png" alt="Universal and existential statements as sets" width="380">

*Fig: Universal and existential statements as sets*

**Def:** A **predicate** $P(x)$ is a property of objects; it becomes a statement when $x$ is fixed or **quantified**.
- **Universal** $\forall x$ (for all), **existential** $\exists x$ (there exists); $\lnot\forall xP(x)\equiv\exists x\lnot P(x)$, $\lnot\exists xP(x)\equiv\forall x\lnot P(x)$.
- "All A are B": $\forall x(A(x)\to B(x))$; "Some A are B": $\exists x(A(x)\land B(x))$.
- **Bound** variable lies in the **scope** of a quantifier on it, else **free**: in $\forall x(x+y>2)$, $x$ bound, $y$ free.

### Rules of Inference
**Def:** An **inference** derives a **conclusion** from **premises**; **valid** iff (premises) $\Rightarrow$ conclusion is a tautology.

| Rule | Premises ⟹ Conclusion |
|---|---|
| **Rule P / Rule T** | premise at any step / formula implied by earlier lines |
| **Rule CP** | if $R$ + premises give $S$, premises give $R\to S$ |
| **Modus Ponens / Tollens** | $P,\ P\to Q\Rightarrow Q$ ; $\lnot Q,\ P\to Q\Rightarrow\lnot P$ |
| **Hypothetical / Disjunctive syllogism** | $P\to Q,\ Q\to R\Rightarrow P\to R$ ; $P\lor Q,\ \lnot P\Rightarrow Q$ |
| **Simplification / Addition** | $P\land Q\Rightarrow P$ ; $P\Rightarrow P\lor Q$ |
| **Constructive dilemma** | $P\lor Q,\ P\to R,\ Q\to S\Rightarrow R\lor S$ |
| **US / ES / EG** | $\forall xP(x)\Rightarrow P(c)$; $\exists xP(x)\Rightarrow P(c)$ (new $c$, **ES before US**); $P(c)\Rightarrow\exists xP(x)$ |

**Example ★ (inference proof)** Show $S\lor R$ follows from $P\lor Q,\ P\to R,\ Q\to S$:

<img src="images/dm/u1_inference_tree.png" alt="Derivation tree for S ∨ R" width="380">

*Fig: Derivation tree for S ∨ R*

| # | Formula | Reason |
|---|---|---|
| 1 | $P\lor Q$ | Rule P |
| 2 | $\lnot P\to Q$ | Rule T, 1 ($P\lor Q\equiv\lnot P\to Q$) |
| 3 | $Q\to S$ | Rule P |
| 4 | $\lnot P\to S$ | Rule T, 2, 3 (HS) |
| 5 | $\lnot S\to P$ | Rule T, 4 (contrapositive) |
| 6 | $P\to R$ | Rule P |
| 7 | $\lnot S\to R$ | Rule T, 5, 6 (HS) |
| 8 | $S\lor R$ | Rule T, 7 ($\lnot S\to R\equiv S\lor R$) ∎ |

**Example (predicate logic, US + UG)** $\forall x(H(x)\to M(x)),\ \forall x(M(x)\to D(x))\Rightarrow\forall x(H(x)\to D(x))$:
1. $\forall x(H(x)\to M(x))$ — P
2. $H(y)\to M(y)$ — **US**, 1 ($y$ arbitrary)
3. $\forall x(M(x)\to D(x))$ — P
4. $M(y)\to D(y)$ — **US**, 3
5. $H(y)\to D(y)$ — T, 2, 4 (HS)
6. $\forall x(H(x)\to D(x))$ — **UG**, 5 ($y$ was arbitrary) ∎

**Example ★ (ES/EG)** All integers rational; some integers powers of 2 ⟹ some rationals powers of 2:
1. $\exists x(I(x)\land T(x))$ — P → $I(a)\land T(a)$ — **ES** (done first)
2. $\forall x(I(x)\to Q(x))$ — P → $I(a)\to Q(a)$ — **US**
3. $I(a)$, $T(a)$ — simplification → $Q(a)$ — MP
4. $Q(a)\land T(a)$ — conjunction → $\exists x(Q(x)\land T(x))$ — **EG** ⟹ **valid**.

### Consistency & Proof by Contradiction
**Def:** Premises are **inconsistent** if they imply a contradiction $R\land\lnot R$; **indirect method** adds $\lnot C$ as premise and derives a contradiction.

**Example ★ (inconsistency)** $P\to Q,\ P\to R,\ Q\to\lnot R,\ P$:
1. $P$ — P
2. $P\to Q$ — P
3. $Q$ — MP 1, 2
4. $Q\to\lnot R$ — P
5. $\lnot R$ — MP 3, 4
6. $P\to R$ — P
7. $R$ — MP 1, 6
8. $R\land\lnot R$ — conjunction 5, 7 = **contradiction** ⟹ premises **inconsistent**.

**Example ★ (indirect proof)** Derive $R$ from $\lnot Q,\ P\to Q,\ P\lor Q$:
1. $\lnot R$ — assumed (negation of conclusion)
2. $P\to Q$ — P
3. $\lnot Q$ — P
4. $\lnot P$ — **MT** 2, 3
5. $P\lor Q$ — P
6. $Q$ — **DS** 4, 5
7. $Q\land\lnot Q$ — contradiction ⟹ assumption false ⟹ $R$ ∎ (premises are themselves inconsistent).

### Automatic Theorem Proving (Wang's Algorithm)

<img src="images/dm/u1_wang.png" alt="Wang's algorithm for P, ¬P ∨ Q ⇒ Q" width="380">

*Fig: Wang's algorithm for P, ¬P ∨ Q ⇒ Q*

**Def:** Mechanical proof of a **sequent** $\alpha\Rightarrow\beta$ (commas: AND left, OR right) by removing connectives.
- $\lnot X$ moves across without $\lnot$; $X\to Y$ becomes $\lnot X\lor Y$.
- Left $\land$ / right $\lor$ → comma; left $\lor$ / right $\land$ → **split**.
- **Axiom** = same variable both sides; **theorem** iff all leaves are axioms. E.g. $P,\lnot P\lor Q\Rightarrow Q$ splits into $P\Rightarrow Q,P$ and $P,Q\Rightarrow Q$ — both axioms.

**Q. Explain PDNF and PCNF with examples.** ★

<img src="images/dm/u1_normal_forms.png" alt="Truth table method for PDNF and PCNF" width="380">

*Fig: Truth table method for PDNF and PCNF*

1. **Minterm** = AND of all variables; **maxterm** = OR of all variables.
2. **PDNF** = sum of minterms (T rows); **PCNF** = product of maxterms (F rows).
3. **Truth-table method**: read T rows → PDNF, F rows → PCNF.
4. **Algebraic method**: remove $\to$, **De Morgan**, **distributive law**, add missing variables.
5. Both are **unique**; used to test **tautology** and **equivalence** (example above).

**Q. Explain rules of inference P, T, CP with a proof.** ★
1. **Inference** = deriving a **conclusion** from **premises**; **valid** if implication is a tautology.
2. **Rule P**: a premise may be introduced at any line.
3. **Rule T**: a formula **tautologically implied** by earlier lines may be introduced.
4. **Rule CP**: to prove $R\to S$, take $R$ as **additional premise** and derive $S$.
5. **Worked derivation** with line numbers and reasons (MP, MT, HS, DS), e.g. $S\lor R$ proof.

#### 2-mark quick hits
- Proposition? → Declarative sentence that is either T or F, not both.
- Tautology / contradiction / contingency? → always T / always F / sometimes T, sometimes F.
- $P\to Q$ table? → F only when $P$=T, $Q$=F. $P\leftrightarrow Q$? → T when values equal.
- Free vs bound? → bound = inside a quantifier's scope on it; free = not quantified.
- Quantifier & predicate? → $\forall,\exists$; predicate $P(x)$ is T/F once $x$ is fixed.
- Two rules of inference? → MP: $P,P\to Q\Rightarrow Q$; MT: $\lnot Q,P\to Q\Rightarrow\lnot P$.

---

## Unit 2 — Relations, Functions & Algebraic Structures

### Relations & Properties
**Def:** A **binary relation** $R$ from $A$ to $B$ is a subset of the **Cartesian product** $A\times B=\{(a,b):a\in A,b\in B\}$.
- **Reflexive** $(a,a)\in R\,\forall a$; **symmetric** $(a,b)\Rightarrow(b,a)$; **antisymmetric** $(a,b),(b,a)\Rightarrow a=b$; **transitive** $(a,b),(b,c)\Rightarrow(a,c)$.
- Shown as **relation matrix** / **digraph**; inverse $R^{-1}=\{(b,a):(a,b)\in R\}$.
- ★ $A=\{1,2,3\},B=\{a,b,c\}$: $A\times B$ = 9 pairs $(1,a),(1,b),(1,c),(2,a),\dots,(3,c)$.

**Example (properties check)** $A=\{1,2,3\}$, $R=\{(1,1),(2,2),(3,3),(1,2),(2,3)\}$:

<img src="images/dm/u2_relation_digraph.png" alt="Digraph and matrix of R" width="380">

*Fig: Digraph and matrix of R*

1. **Reflexive**: $(1,1),(2,2),(3,3)\in R$ ✔.
2. **Symmetric**: $(1,2)\in R$ but $(2,1)\notin R$ ✘.
3. **Antisymmetric**: no pair $(a,b),(b,a)$ with $a\ne b$ ✔.
4. **Transitive**: $(1,2),(2,3)\in R$ but $(1,3)\notin R$ ✘.
5. ⟹ reflexive and antisymmetric only — **not** a partial order, **not** an equivalence.

### Equivalence & Compatibility Relations
**Def:** **Equivalence** = **reflexive + symmetric + transitive**; **compatibility** = **reflexive + symmetric** only.
- **Equivalence class** $[a]=\{x:(a,x)\in R\}$; classes form a **partition**.
- **Maximal compatibility block**: largest subset with every pair related.
- ★ $A=\{1,2,3,4\}$, $R=\{(1,1),(2,2),(3,3),(4,4),(1,2),(2,1)\}$: all $(a,a)$ ✔; $(1,2),(2,1)$ ✔; $(1,2),(2,1)\to(1,1)$ ✔ ⟹ **equivalence**, classes $\{1,2\},\{3\},\{4\}$.

**Example (equivalence classes / partition)** $R$ = "$a\equiv b \pmod 3$" on $A=\{1,2,\dots,7\}$:

<img src="images/dm/u2_partition.png" alt="Equivalence classes form a partition of A" width="380">

*Fig: Equivalence classes form a partition of A*

1. Reflexive: $3\mid(a-a)=0$ ✔. Symmetric: $3\mid(a-b)\Rightarrow3\mid(b-a)$ ✔.
2. Transitive: $3\mid(a-b),\ 3\mid(b-c)\Rightarrow3\mid(a-c)$ ✔ ⟹ equivalence.
3. $[1]=\{1,4,7\}$, $[2]=\{2,5\}$, $[3]=\{3,6\}$.
4. Classes are disjoint and their union is $A$ ⟹ **partition** $\{\{1,4,7\},\{2,5\},\{3,6\}\}$.

### Closures & Transitive Closure ★

<img src="images/dm/u2_closures.png" alt="Reflexive, symmetric and transitive closures of R" width="380">

*Fig: Reflexive, symmetric and transitive closures of R*

**Def:** **Closure** = smallest relation containing $R$ having the property.
- **Reflexive** $R\cup\Delta$; **symmetric** $R\cup R^{-1}$; **transitive** $R^+=R\cup R^2\cup\dots\cup R^n$.
- **Warshall:** for $k=1..n$, if $w_{ik}=w_{kj}=1$ set $w_{ij}=1$.
- ★ $R=\{(1,2),(2,3),(3,4),(2,1)\}$ on $\{1,2,3,4\}$: reflexive adds $(1,1),(2,2),(3,3),(4,4)$; symmetric adds $(3,2),(4,3)$; transitive $=\{(1,1),(1,2),(1,3),(1,4),(2,1),(2,2),(2,3),(2,4),(3,4)\}$.

**Example ★ (Warshall)** $X=\{0,1,2,3\}$, $R=\{(0,1),(1,2),(2,3)\}$:

<img src="images/dm/u2_warshall.png" alt="Warshall's algorithm matrices" width="380">

*Fig: Warshall's algorithm matrices*

1. $W_0=M_R$: 1's at $(0,1),(1,2),(2,3)$.
2. $k=0$: column 0 has no 1 ⟹ no change.
3. $k=1$: rows with $w_{i1}=1$: $i=0$; row 1 has 1 at col 2 ⟹ add $(0,2)$.
4. $k=2$: rows with $w_{i2}=1$: $i=0,1$; row 2 has 1 at col 3 ⟹ add $(0,3),(1,3)$.
5. $k=3$: row 3 is empty ⟹ no change.
6. $R^+=\{(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)\}$ (check: $R^2=\{(0,2),(1,3)\}$, $R^3=\{(0,3)\}$ ✔).

### Partial Order, POSET & Hasse Diagram
**Def:** **Partial order** = **reflexive, antisymmetric, transitive**; $(A,\le)$ is a **POSET**; **chain** = totally ordered.
- **Hasse diagram**: drop loops, transitive edges and arrows; smaller element lower; only **covering** pairs.
- **Maximal/minimal**, **greatest/least**, **upper/lower bound**, **lub**, **glb**.
- ★ $(\{1,2,3,4,6,12\},\mid)$: $a\mid a$, $a\mid b\land b\mid a\Rightarrow a=b$, $a\mid b\land b\mid c\Rightarrow a\mid c$ ⟹ **POSET**.

**Method:** (1) list pairs $a\mid b$ (2) remove loops (3) remove pairs with some $a\mid c\mid b$ (4) draw remaining covers bottom-up.

**Example (Hasse + lattice check)** $D_{12}=\{1,2,3,4,6,12\}$ under $\mid$:

<img src="images/dm/u2_hasse_d12.png" alt="Hasse diagram of divisors of 12" width="380">

*Fig: Hasse diagram of divisors of 12*

1. Non-loop pairs: (1,2),(1,3),(1,4),(1,6),(1,12),(2,4),(2,6),(2,12),(3,6),(3,12),(4,12),(6,12).
2. Remove transitive ones, e.g. (1,4) via 2, (1,12) via 2, (2,12) via 4, (3,12) via 6.
3. **Covering pairs**: 1–2, 1–3, 2–4, 2–6, 3–6, 4–12, 6–12 (1 at bottom, 12 at top).
4. Lattice: lub $=$ lcm, glb $=$ gcd, and lcm/gcd of any two divisors of 12 is again a divisor (e.g. $4\lor6=12$, $4\land6=2$) ⟹ **lattice** ✔.
5. Contrast: $\{2,3,6,12,24,36\}$ — $24,36$ have no upper bound in the set (72 missing) ⟹ **not a lattice**. (🔍 search: Hasse diagram of divisors of 12)

### Lattices & Properties

<img src="images/dm/u2_lattice.png" alt="Lattice and non-lattice" width="380">

*Fig: Lattice and non-lattice*

**Def:** A **lattice** is a POSET where every pair has a **lub** $a\lor b$ (**join**) and **glb** $a\land b$ (**meet**).
- Laws: **idempotent, commutative, associative, absorption** $a\lor(a\land b)=a$; **duality** holds.
- **Bounded** (0, 1), **distributive**, **complemented** ($a\lor a'=1$, $a\land a'=0$).
- Examples: $(D_n,\mid)$ with lub = lcm, glb = gcd; $(P(S),\subseteq)$.

### Functions, Inverse, Composition & Recursive Functions

<img src="images/dm/u2_functions.png" alt="Types of functions" width="380">

*Fig: Types of functions*

<img src="images/dm/u2_composition.png" alt="Composition g∘f of the finite functions" width="380">

*Fig: Composition g∘f of the finite functions*

**Def:** A **function** $f:A\to B$ maps each $a\in A$ to **exactly one** $f(a)\in B$.
- **One-one**, **onto**, **bijective** (both); $f^{-1}$ exists iff bijective; $(g\circ f)(x)=g(f(x))$ (associative, not commutative).
- **Primitive recursive**: from **zero** $Z(x)=0$, **successor** $S(x)=x+1$, **projection** by **composition** and **recursion** $f(x,0)=g(x)$, $f(x,y+1)=h(x,y,f(x,y))$; e.g. $add(x,y+1)=S(add(x,y))$.

**Example ★ (inverse & composition)** $f(x)=2x+3$, $g(x)=x^2$ on $\mathbb R$:
1. $f$ one-one ($2a+3=2b+3\Rightarrow a=b$) and onto (any $y$ has $x=\frac{y-3}2$) ⟹ bijective.
2. $y=2x+3\Rightarrow x=\frac{y-3}{2}$ ⟹ $f^{-1}(x)=\frac{x-3}{2}$; check $f(f^{-1}(x))=x$ ✔.
3. $(f\circ g)(x)=f(x^2)=2x^2+3$.
4. $(g\circ f)(x)=g(2x+3)=(2x+3)^2=4x^2+12x+9$.
5. At $x=1$: $5\ne25$ ⟹ $f\circ g\ne g\circ f$ (composition **not commutative**).
6. ★ Finite: $f=\{(1,a),(2,c),(3,b),(4,a)\}$, $g=\{(a,x),(b,x),(c,y),(d,y)\}$ ⟹ $g\circ f=\{(1,x),(2,y),(3,x),(4,x)\}$.

### Algebraic Systems, Semigroups & Monoids

<img src="images/dm/u2_group_ladder.png" alt="From algebraic system to abelian group" width="380">

*Fig: From algebraic system to abelian group*

**Def:** An **algebraic system** $(S,*)$ is a set with **binary operation(s)** $*:S\times S\to S$.
- Properties: **closure, associative, identity, inverse, commutative**.
- **Semigroup** = closure + associative; **monoid** = semigroup + identity.

**Example ★ (monoid check)** $(\mathbb Z,+)$:
1. **Closure**: $a,b\in\mathbb Z\Rightarrow a+b\in\mathbb Z$ ✔.
2. **Associative**: $(a+b)+c=a+(b+c)$ ✔ ⟹ **semigroup**.
3. **Identity**: $a+0=0+a=a$, $0\in\mathbb Z$ ✔ ⟹ **monoid**.
4. (Also inverse $-a$ and commutative ⟹ in fact an abelian group.)

### Groups, Subgroups, Homomorphism & Isomorphism ★
**Def:** A **group** satisfies **closure, associativity, identity, inverse**; **abelian** if also **commutative**.
- **Subgroup** test: $H\ne\varnothing$, $a,b\in H\Rightarrow ab^{-1}\in H$; **Lagrange**: $|H|$ divides $|G|$.
- **Homomorphism** $f(a*b)=f(a)\circ f(b)$; **isomorphism** = bijective homomorphism (e.g. $e^x$: $(\mathbb R,+)\to(\mathbb R^+,\times)$).
- ★ $\{1,..,5\}$ under $+_6$: $1+_65=0\notin G$ ⟹ not a group; $(\mathbb N,\times)$: $\frac12\notin\mathbb N$ ⟹ not a group (monoid).

**Example ★** $\{1,-1,i,-i\}$ under $\times$:

| $\times$ | 1 | −1 | $i$ | $-i$ |
|---|---|---|---|---|
| **1** | 1 | −1 | $i$ | $-i$ |
| **−1** | −1 | 1 | $-i$ | $i$ |
| **$i$** | $i$ | $-i$ | −1 | 1 |
| **$-i$** | $-i$ | $i$ | 1 | −1 |

Closure ✔, associative ✔, identity 1, inverses $i\leftrightarrow-i$ (1, −1 self), symmetric table ⟹ **abelian group**.

**Q. Define group. Show $\{1,-1,i,-i\}$ is an abelian group under multiplication.** ★
1. **Group**: set with binary operation satisfying closure, associativity, identity, inverse.
2. **Composition table**: all 16 products lie in $G$ ⟹ **closure**.
3. **Associativity**: inherited from multiplication of complex numbers.
4. **Identity** $=1$; **inverses**: $1\to1$, $-1\to-1$, $i\to-i$, $-i\to i$.
5. **Commutative**: table symmetric about diagonal ⟹ **abelian group**.

#### 2-mark quick hits
- Equivalence relation? → reflexive + symmetric + transitive.
- POSET? → set with reflexive, antisymmetric, transitive relation.
- Lattice? → POSET where every pair has lub and glb.
- Transitive closure? → smallest transitive relation containing $R$: $\bigcup_{i=1}^nR^i$.
- Bijective function? → one-one and onto; invertible.
- Homomorphism vs isomorphism? → operation-preserving map vs bijective one.

---

## Unit 3 — Elementary Combinatorics

### Basis of Counting
**Def:** Rules for counting the ways events can occur.
- **Sum rule:** disjoint events in $m$ or $n$ ways ⟹ $m+n$ (9 boys + 10 girls ⟹ CR in 19 ways).
- **Product rule:** sequence of events ⟹ $m_1m_2\cdots m_n$.
- Password (1 letter + 4 digits): with repetition $26\times10^4$; without $26\times10\times9\times8\times7$.

### Permutations & Combinations

<img src="images/dm/u3_perm_tree.png" alt="Choosing 2 letters from KMITA" width="380">

*Fig: Choosing 2 letters from KMITA*

**Def:** **Permutation** = **ordered** arrangement; **combination** = **unordered** selection.
- $^nP_r=\frac{n!}{(n-r)!}$, $^nC_r=\frac{n!}{r!(n-r)!}$; KMITA: $^5P_2=20$, $^5C_2=10$.
- **Circular permutations** $=(n-1)!$; $\binom nr=\binom n{n-r}$.

### With Repetitions & Constrained Repetitions
**Def:** Counting when objects may repeat or some are **identical**.
- Permutations with repetition: $n^r$; **combinations with repetition**: $\binom{n+r-1}{r}$ = solutions of $x_1+\dots+x_n=r$, $x_i\ge0$.
- **Constrained repetition** (identical objects): $\frac{n!}{n_1!\,n_2!\cdots n_k!}$.

**Example (constrained repetition)** Arrangements of MISSISSIPPI:
1. $n=11$; M = 1, I = 4, S = 4, P = 2 (sum 11 ✔).
2. Formula $\frac{n!}{n_1!n_2!n_3!n_4!}$ since identical letters swapped give the same word.
3. $=\frac{11!}{1!\,4!\,4!\,2!}=\frac{39916800}{1\cdot24\cdot24\cdot2}=\frac{39916800}{1152}=34650$.

**Example (combinations with repetition)** Solutions of $x_1+x_2+x_3=10$:

<img src="images/dm/u3_stars_bars.png" alt="Stars and bars method" width="380">

*Fig: Stars and bars method*

1. $x_i\ge0$: $n=3$ kinds, $r=10$ ⟹ $\binom{3+10-1}{10}=\binom{12}{10}=\binom{12}{2}=66$.
2. $x_i\ge1$: put $y_i=x_i-1\ge0$ ⟹ $y_1+y_2+y_3=7$ ⟹ $\binom{3+7-1}{7}=\binom92=36$.

### Binomial Coefficients, Binomial & Multinomial Theorems

<img src="images/dm/u3_pascal.png" alt="Pascal's triangle" width="380">

*Fig: Pascal's triangle*

**Def:** **Binomial coefficient** $\binom nr$ = coefficient of $x^r$ in $(1+x)^n$.
- **Binomial theorem** $(x+y)^n=\sum\binom nr x^{n-r}y^r$; **Pascal** $\binom nr=\binom{n-1}{r-1}+\binom{n-1}r$; $\sum\binom nr=2^n$.
- **Multinomial theorem**: coefficient of $x_1^{n_1}\cdots x_k^{n_k}$ in $(x_1+\dots+x_k)^n$ is $\frac{n!}{n_1!\cdots n_k!}$.

**Example (binomial term)** Coefficient of $x^3y^2$ in $(2x-y)^5$:
1. General term $T_{r+1}=\binom5r(2x)^{5-r}(-y)^r$.
2. Need $y^2$ ⟹ $r=2$ (then $x^{3}$ ✔).
3. $T_3=\binom52(2)^3(-1)^2x^3y^2=10\cdot8\cdot1=80\,x^3y^2$ ⟹ coefficient **80**.

**Example (multinomial)** Coefficient of $x^2y^3z$ in $(x+y+z)^6$:
1. Exponents $n_1=2,n_2=3,n_3=1$; sum $=6=n$ ✔.
2. Coefficient $=\frac{6!}{2!\,3!\,1!}=\frac{720}{2\cdot6\cdot1}=\frac{720}{12}=$ **60**.

### Inclusion–Exclusion
**Def:** Counts a union of overlapping sets: add singles, subtract pairs, add triples, …
- $|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|B\cap C|-|A\cap C|+|A\cap B\cap C|$.
- **Derangements** $D_n=n!\left(1-\frac1{1!}+\frac1{2!}-\dots+\frac{(-1)^n}{n!}\right)$; $D_4=9$.

**Example** How many of 1–100 are divisible by 2, 3 or 5?
1. $A$ = mult. of 2, $B$ = of 3, $C$ = of 5: $|A|=\lfloor100/2\rfloor=50$, $|B|=33$, $|C|=20$.
2. $|A\cap B|=\lfloor100/6\rfloor=16$, $|A\cap C|=\lfloor100/10\rfloor=10$, $|B\cap C|=\lfloor100/15\rfloor=6$.
3. $|A\cap B\cap C|=\lfloor100/30\rfloor=3$.
4. $|A\cup B\cup C|=(50+33+20)-(16+10+6)+3=103-32+3=$ **74**.
5. Divisible by none of them $=100-74=26$.

### Pigeonhole Principle & Applications

<img src="images/dm/u3_pigeonhole.png" alt="Pigeonhole principle" width="380">

*Fig: Pigeonhole principle*

**Def:** $n+1$ **pigeons** in $n$ **holes** ⟹ some hole has **at least 2**.
- **Generalised:** $N$ objects in $k$ boxes ⟹ some box has $\ge\lceil N/k\rceil$.
- 13 people ⟹ 2 share a birth month; 100 people ⟹ at least $\lceil100/12\rceil=9$ share a month.

**Example** Any 5 numbers chosen from $\{1,2,\dots,8\}$ include two that sum to 9:
1. **Holes** = pairs summing to 9: $\{1,8\},\{2,7\},\{3,6\},\{4,5\}$ — 4 holes covering all 8 numbers.
2. **Pigeons** = the 5 chosen numbers; each lies in exactly one hole.
3. $5>4$ ⟹ some hole contains 2 chosen numbers ⟹ their sum is 9 ∎.
4. 5 is sharp: $\{1,2,3,4\}$ (4 numbers) has no such pair.

**Q. State and explain the principle of inclusion–exclusion with an example.**

<img src="images/dm/u3_venn.png" alt="Numbers 1 to 100 divisible by 2, 3 or 5" width="380">

*Fig: Numbers 1 to 100 divisible by 2, 3 or 5*

1. **Two sets**: $|A\cup B|=|A|+|B|-|A\cap B|$.
2. **Three sets**: add singles, subtract pairwise intersections, add triple intersection.
3. **General form**: $\sum|A_i|-\sum|A_i\cap A_j|+\dots+(-1)^{n-1}|A_1\cap\dots\cap A_n|$.
4. **Worked example**: numbers 1–100 divisible by 2, 3 or 5 = 74.
5. **Application**: **derangements** $D_n$ and counting elements with none of the properties.

#### 2-mark quick hits
- Sum vs product rule? → disjoint OR ⟹ add; sequence AND ⟹ multiply.
- $^nP_r$ / $^nC_r$? → $n!/(n-r)!$ / $n!/(r!(n-r)!)$.
- $r$ from $n$ with repetition? → $\binom{n+r-1}{r}$.
- Arrangements of BANANA? → $\frac{6!}{3!2!1!}=60$.
- Pigeonhole principle? → $n+1$ objects in $n$ boxes ⟹ a box has ≥2.
- $D_4$? → 9.

---

## Unit 4 — Recurrence Relations & Generating Functions

### Generating Functions & Functions of Sequences
**Def:** For a **sequence** $\langle a_r\rangle$, the **generating function** is $G(x)=\sum_{r\ge0}a_rx^r$ (**formal power series**); **exponential GF** $=\sum a_r\frac{x^r}{r!}$.
- $\frac1{1-x}\leftrightarrow1,1,1,\dots$; $\frac1{1-ax}\leftrightarrow a^r$; $(1-x)^{-n}=\sum\binom{n+r-1}{r}x^r$ (**extended binomial**).
- **Sum** $\leftrightarrow a_r+b_r$; **product (convolution)** $\leftrightarrow\sum_{k=0}^ra_kb_{r-k}$; **shift** $x^kG(x)$; $xG'(x)\leftrightarrow ra_r$.
- Example: $(3+x)^3=27+27x+9x^2+x^3\leftrightarrow27,27,9,1,0,\dots$

### Calculating Coefficients
**Def:** Extract $a_r$ by rewriting $G(x)$ in standard series.
- **Method:** factor out $x^k$ → write rest as $(1-x)^{-n}$ → use $\binom{n+r-1}{r}$ at shifted index.

**Example** Coefficient of $x^{27}$ in $(x^4+x^5+x^6+\dots)^5$:
1. $x^4+x^5+\dots=x^4(1+x+x^2+\dots)=\frac{x^4}{1-x}$.
2. $\left(\frac{x^4}{1-x}\right)^5=x^{20}(1-x)^{-5}$.
3. Coeff. of $x^{27}$ here = coeff. of $x^{7}$ in $(1-x)^{-5}$.
4. $=\binom{5+7-1}{7}=\binom{11}{7}=\frac{11\cdot10\cdot9\cdot8}{4!}=$ **330**.
5. Meaning: solutions of $x_1+\dots+x_5=27$ with each $x_i\ge4$.

### Recurrence Relations & Substitution
**Def:** A **recurrence relation** gives $a_n$ in terms of earlier terms; **initial conditions** fix the sequence.
- **Order** = highest − lowest subscript; **linear homogeneous** (RHS 0) vs **inhomogeneous** (RHS $f(n)$).
- Examples: Fibonacci $F_n=F_{n-1}+F_{n-2}$; Hanoi $H_n=2H_{n-1}+1$.
- **Substitution (iteration):** substitute the RR into itself repeatedly, spot the pattern, use the initial condition.

**Example (substitution)** $H_n=2H_{n-1}+1$, $H_1=1$ (Tower of Hanoi):

<img src="images/dm/u4_hanoi.png" alt="Tower of Hanoi recurrence" width="380">

*Fig: Tower of Hanoi recurrence*

1. $H_n=2(2H_{n-2}+1)+1=2^2H_{n-2}+2+1$.
2. $=2^3H_{n-3}+2^2+2+1=\dots=2^{n-1}H_1+2^{n-2}+\dots+2+1$.
3. $=2^{n-1}+2^{n-2}+\dots+1=\frac{2^n-1}{2-1}$ (GP sum) ⟹ $H_n=2^n-1$.
4. Check: $H_2=2(1)+1=3=2^2-1$ ✔, $H_3=7$ ✔.

### Characteristic Roots

<img src="images/dm/u4_char_roots.png" alt="Solving by characteristic roots" width="380">

*Fig: Solving by characteristic roots*

**Def:** For $a_n+c_1a_{n-1}+c_2a_{n-2}=0$, put $a_n=k^n$ ⟹ **auxiliary equation** $k^2+c_1k+c_2=0$.
- **Distinct** roots: $a_n=Ak_1^n+Bk_2^n$; **equal**: $a_n=(A+Bn)k^n$.
- **Complex** $x\pm iy$: $a_n=r^n(A\cos n\theta+B\sin n\theta)$, $r=\sqrt{x^2+y^2}$, $\theta=\tan^{-1}\frac yx$.

**Example** $a_n+a_{n-1}-6a_{n-2}=0$, $a_0=-1,a_1=8$:
1. A.E. $k^2+k-6=0\Rightarrow k=-3,2$ ⟹ G.S. $a_n=A(-3)^n+B2^n$.
2. $A+B=-1$, $-3A+2B=8$ ⟹ $B=1$, $A=-2$.
3. $a_n=-2(-3)^n+2^n$; check $a_2=-a_1+6a_0=-8-6=-14$ and formula $-18+4=-14$ ✔.

**Example (equal roots)** $a_n=6a_{n-1}-9a_{n-2}$, $a_0=1,a_1=6$:
1. A.E. $k^2-6k+9=0\Rightarrow(k-3)^2=0\Rightarrow k=3,3$ ⟹ G.S. $a_n=(A+Bn)3^n$.
2. $a_0$: $A=1$; $a_1$: $(1+B)3=6\Rightarrow B=1$.
3. $a_n=(1+n)3^n$; check $a_2=36-9=27=3\cdot9$ ✔.

### Solving by Generating Functions
**Method:** (1) $G=\sum a_nx^n$, multiply RR by $x^n$, sum (2) use $\sum_{n\ge2}a_{n-1}x^n=x(G-a_0)$, $\sum_{n\ge2}a_{n-2}x^n=x^2G$ (3) solve for $G$ (4) **partial fractions**, read $a_n$.

**Example** $a_n-5a_{n-1}+6a_{n-2}=0$, $a_0=2,a_1=5$:
1. Multiply by $x^n$, sum $n\ge2$: $\sum a_nx^n-5\sum a_{n-1}x^n+6\sum a_{n-2}x^n=0$.
2. $\sum_{n\ge2}a_nx^n=G-2-5x$; $\sum_{n\ge2}a_{n-1}x^n=x(G-2)$; $\sum_{n\ge2}a_{n-2}x^n=x^2G$.
3. $(G-2-5x)-5x(G-2)+6x^2G=0\Rightarrow G(1-5x+6x^2)=2+5x-10x=2-5x$.
4. $G=\frac{2-5x}{(1-2x)(1-3x)}=\frac{A}{1-2x}+\frac{B}{1-3x}$, so $2-5x=A(1-3x)+B(1-2x)$.
5. $x=\frac12$: $-\frac12=-\frac12A\Rightarrow A=1$; $x=\frac13$: $\frac13=\frac13B\Rightarrow B=1$.
6. $G=\sum2^nx^n+\sum3^nx^n$ ⟹ $a_n=2^n+3^n$; check $a_2=25-12=13=4+9$ ✔.

### Inhomogeneous Recurrence Relations

<img src="images/dm/u4_inhomogeneous.png" alt="Homogeneous + particular solution" width="380">

*Fig: Homogeneous + particular solution*

**Def:** For $a_n+c_1a_{n-1}+c_2a_{n-2}=f(n)$: $a_n=a_n^{(h)}+a_n^{(p)}$ (**homogeneous + particular**).

| $f(n)$ | Trial $a_n^{(p)}$ |
|---|---|
| constant / polynomial degree $d$ | $P$ / $P_0+P_1n+\dots+P_dn^d$ |
| $c\,b^n$, $b$ not a root | $Pb^n$ |
| $c\,b^n$, $b$ root of multiplicity $m$ | $Pn^mb^n$ |

**Example** $a_n-5a_{n-1}+6a_{n-2}=4^n$, $a_0=10,a_1=37$:
1. Homogeneous: A.E. $k^2-5k+6=0\Rightarrow k=2,3$ ⟹ $a^{(h)}=A2^n+B3^n$.
2. $f(n)=4^n$, 4 not a root ⟹ trial $a^{(p)}=P4^n$.
3. Substitute: $P4^n-5P4^{n-1}+6P4^{n-2}=4^n$; divide by $4^{n-2}$: $16P-20P+6P=16\Rightarrow2P=16\Rightarrow P=8$.
4. $a_n=A2^n+B3^n+8\cdot4^n$.
5. $a_0$: $A+B+8=10\Rightarrow A+B=2$; $a_1$: $2A+3B+32=37\Rightarrow2A+3B=5$ ⟹ $B=1$, $A=1$.
6. $a_n=2^n+3^n+8\cdot4^n$; check $a_2=5(37)-6(10)+16=141=4+9+128$ ✔.

**Q. Solve a linear homogeneous recurrence relation using characteristic roots.**
1. Write the RR in **standard form** and state its **order**.
2. Substitute $a_n=k^n$ to get the **auxiliary equation**; find roots.
3. Write **G.S.**: distinct $Ak_1^n+Bk_2^n$, equal $(A+Bn)k^n$, complex $r^n(A\cos n\theta+B\sin n\theta)$.
4. Apply **initial conditions** to find $A,B$.
5. State the **particular solution** and **verify** one term.

#### 2-mark quick hits
- Generating function? → $G(x)=\sum a_rx^r$.
- Sequence of $\frac1{1-ax}$? → $1,a,a^2,\dots$
- Coefficient of $x^r$ in $(1-x)^{-n}$? → $\binom{n+r-1}{r}$.
- Order of $a_n=a_{n-1}+a_{n-3}$? → 3.
- G.S. for equal roots $k$? → $(A+Bn)k^n$.
- Homogeneous vs inhomogeneous? → RHS $=0$ vs RHS $=f(n)\ne0$.

---

## Unit 5 — Graph Theory

### Basic Concepts & Representation

<img src="images/dm/u5_representation.png" alt="Representations of a graph" width="380">

*Fig: Representations of a graph*

**Def:** A **graph** $G=(V,E)$ has a non-empty set of **vertices** and a set of **edges**; **digraph** has ordered edges.
- **Degree**, **loop**, **parallel edges**; **handshaking** $\sum\deg v=2|E|$ ⟹ odd-degree vertices are even in number.
- Types: **simple**, **complete** $K_n$ ($\frac{n(n-1)}2$ edges), **regular**, **bipartite** $K_{m,n}$; **path**, **cycle**, **connected**, **tree**.
- **Adjacency matrix**, **incidence matrix**, **adjacency list**. (🔍 search: adjacency matrix and incidence matrix of a graph)

### Isomorphism & Subgraphs

<img src="images/dm/u5_isomorphism.png" alt="Two isomorphic graphs" width="380">

*Fig: Two isomorphic graphs*

**Def:** $G_1\cong G_2$ if a **bijection** of vertices preserves adjacency.
- **Invariants**: vertices, edges, **degree sequence**, cycle lengths (equal invariants ≠ proof; give mapping).
- **Subgraph**, **spanning subgraph** (all vertices), **induced subgraph**; **complement** $\bar G$.

### DFS & BFS

<img src="images/dm/u5_bfs_dfs.png" alt="BFS and DFS spanning trees from A" width="380">

*Fig: BFS and DFS spanning trees from A*

**Def:** **Traversal** visits every vertex once; **DFS** goes deep (**stack**), **BFS** level by level (**queue**).
- **BFS:** enqueue start → dequeue $v$ → enqueue unvisited neighbours → repeat.
- **DFS:** visit → move to unvisited neighbour → backtrack when stuck; both $O(V+E)$.

**Example** Adjacency list A:{B,C}, B:{A,D}, C:{A,D,E}, D:{B,C}, E:{C}; start A, neighbours alphabetical:
1. **BFS** (queue): [A] → visit A, add B,C → [B,C] → B adds D → [C,D] → C adds E (D seen) → [D,E] → D, E nothing new.
2. BFS order: **A, B, C, D, E**; tree edges AB, AC, BD, CE.
3. **DFS** (stack): A → B (first unvisited) → D → C (B seen) → E → backtrack C, D, B, A.
4. DFS order: **A, B, D, C, E**; tree edges AB, BD, DC, CE. (🔍 search: BFS DFS example graph)

### Spanning Trees
**Def:** A **spanning tree** is a tree subgraph containing **all vertices** ($n-1$ edges); **MST** has least weight.
- **Kruskal:** add smallest edge not forming a cycle; **Prim:** grow tree by cheapest edge to a new vertex.
- **Cayley:** $K_n$ has $n^{n-2}$ spanning trees.

**Example (Kruskal)** Vertices A, B, C, D; edges AB=1, BC=2, AC=3, CD=4, BD=5 ($n-1=3$ edges needed):

<img src="images/dm/u5_kruskal.png" alt="Minimum spanning tree by Kruskal's algorithm" width="380">

*Fig: Minimum spanning tree by Kruskal's algorithm*

1. Sort: AB(1), BC(2), AC(3), CD(4), BD(5).
2. AB(1) — no cycle, **take**. BC(2) — no cycle, **take**.
3. AC(3) — A, C already connected via B ⟹ cycle, **reject**.
4. CD(4) — **take**; now 3 edges ⟹ stop.
5. MST $=\{AB,BC,CD\}$, weight $1+2+4=$ **7**.

### Planar Graphs

<img src="images/dm/u5_k5_k33.png" alt="K5 and K3,3 are non-planar" width="380">

*Fig: K5 and K3,3 are non-planar*

**Def:** **Planar** = drawable with **no edge crossings**; the drawing divides the plane into **regions**.
- **Euler's formula** $v-e+f=2$; simple, $v\ge3$: $e\le3v-6$ (no triangles: $e\le2v-4$).
- $K_5$: $10>9$, $K_{3,3}$: $9>8$ ⟹ **non-planar**.
- **Kuratowski:** planar iff no subgraph homeomorphic to $K_5$/$K_{3,3}$. (🔍 search: K5 and K3,3 non planar)

**Example (planarity check)**
1. $K_4$: $v=4$, $e=6$; $3v-6=6$ ⟹ $6\le6$ ✔ (test passed); it can be drawn without crossings.
2. Euler's formula for $K_4$: $f=2-v+e=2-4+6=$ **4** regions.
3. $K_5$: $v=5$, $e=\binom52=10$; $3v-6=9$; $10>9$ ⟹ **non-planar**.
4. $K_{3,3}$: $v=6$, $e=9$, no triangles ⟹ need $e\le2v-4=8$; $9>8$ ⟹ **non-planar**.
5. Note: $e\le3v-6$ is **necessary, not sufficient** — passing it does not prove planarity.

### Multigraphs, Euler & Hamiltonian Graphs

<img src="images/dm/u5_konigsberg.png" alt="Königsberg bridge graph" width="380">

*Fig: Königsberg bridge graph*

**Def:** **Euler circuit** uses **every edge once** (returns to start); **Hamiltonian circuit** visits **every vertex once**; **multigraph** allows parallel edges.
- **Euler circuit** iff connected, **all degrees even**; **Euler path** iff exactly **2 odd** vertices; Königsberg (3,3,3,5) has neither. (🔍 search: Konigsberg bridge problem graph)
- **Dirac** ($\deg v\ge n/2$) / **Ore** ($\deg u+\deg v\ge n$, non-adjacent) ⟹ Hamiltonian; $K_n$ ($n\ge3$) Hamiltonian.
- Euler has an iff test (degrees); Hamiltonian has only **sufficient** conditions.

**Example (Euler/Hamiltonian check)** Vertices A, B, C, D; edges AB, BC, CD, DA, AC:

<img src="images/dm/u5_euler_hamilton.png" alt="Euler path and Hamiltonian circuit" width="380">

*Fig: Euler path and Hamiltonian circuit*

1. Connected ✔. Degrees: A = 3, B = 2, C = 3, D = 2 (sum $10=2\times5$ ✔).
2. Odd vertices: A, C (exactly 2) ⟹ **Euler path** (A to C), **no Euler circuit**.
3. Euler path: A–B–C–D–A–C uses all 5 edges once ✔.
4. Hamiltonian circuit: A–B–C–D–A visits every vertex once ✔ ⟹ **Hamiltonian**.
5. Dirac also holds: $n=4$, every degree $\ge2=n/2$ ✔.

### Chromatic Number & Applications

<img src="images/dm/u5_colouring.png" alt="Proper colouring with 3 colours" width="380">

*Fig: Proper colouring with 3 colours*

**Def:** **Chromatic number** $\chi(G)$ = least colours in a **proper colouring** (adjacent vertices differ).
- $\chi(K_n)=n$; bipartite/tree $=2$; $C_n$: 2 (even), 3 (odd); **four colour theorem**: planar $\le4$.
- Applications: **scheduling**, **map colouring**, register allocation; MST for networks; BFS for shortest unweighted paths.

**Welsh–Powell:** (1) order vertices by decreasing degree (2) colour first uncoloured with new colour (3) give it to later vertices not adjacent to that class (4) repeat; check lower bound.

**Example** Edges AB, AC, BC, BD, CD, DE:
1. Degrees: B = 3, C = 3, D = 3, A = 2, E = 1 ⟹ order B, C, D, A, E.
2. Colour 1: B; C, D, A adjacent to B — skip; E not adjacent to B ⟹ {B, E}.
3. Colour 2: C; D, A adjacent to C — skip ⟹ {C}.
4. Colour 3: D; A not adjacent to D ⟹ {D, A}.
5. 3 colours used; triangle A–B–C needs 3 ⟹ $\chi=3$ (check every edge has two colours ✔).

**Q. State Euler's formula for planar graphs and show $K_5$ is non-planar.**

<img src="images/dm/u5_euler_formula.png" alt="Planar drawing of K4 and Euler's formula" width="380">

*Fig: Planar drawing of K4 and Euler's formula*

1. **Planar graph**: drawn without edge crossings; splits plane into **regions**.
2. **Euler's formula**: $v-e+f=2$ for a connected planar graph.
3. **Corollary** $e\le3v-6$: each region has ≥3 edges and each edge borders 2 regions ($2e\ge3f$).
4. **$K_5$**: $v=5,e=10>3(5)-6=9$ ⟹ non-planar; $K_{3,3}$ fails $e\le2v-4$.
5. **Kuratowski's theorem** characterises all non-planar graphs.

**Q. Explain Euler and Hamiltonian graphs with examples.**
1. **Euler path/circuit**: uses every edge exactly once (circuit returns to start).
2. **Euler's theorem**: circuit iff all degrees even; path iff exactly two odd vertices.
3. **Hamiltonian path/circuit**: visits every vertex exactly once.
4. **Dirac / Ore** sufficient conditions; $K_n$ is Hamiltonian.
5. **Examples**: Königsberg bridges (no Euler path); Euler = edges, Hamiltonian = vertices.

#### 2-mark quick hits
- Handshaking theorem? → $\sum\deg v=2|E|$.
- Edges in $K_n$? → $n(n-1)/2$.
- Spanning tree? → tree subgraph containing all vertices ($n-1$ edges).
- Euler's formula? → $v-e+f=2$.
- Euler vs Hamiltonian? → every edge once vs every vertex once.
- $\chi(C_5)$, $\chi(K_4)$? → 3, 4.

---

## Important Questions (from question bank)

> `question bank.pdf` covers only **Units 1–2**. ★ = asked more than once (merged). "Also practise" = self-added.

**Unit 1**
- Truth tables of $P\to Q$, biconditional, $(p\to q)\leftrightarrow(\lnot p\lor q)$.
- Tautology, contradiction, contingency ★; is $(P\lor Q)\to P$ a tautology?
- Prove $((P\to Q)\land(Q\to R))\to(P\to R)$ is a tautology ★.
- Free and bound variables ★; statement, proposition, predicate, quantifier ★.
- WFF and its rules; is $(P\to Q)\land(\lnot P\lor Q)$ a WFF?
- Converse/inverse/contrapositive; duality law and duals; Anderson symbolic form.
- PDNF & PCNF with examples ★; PDNF of $p\lor(\lnot p\to(q\lor(\lnot q\to r)))$ ★.
- CNF of $(\lnot P\to R)\land(P\to Q)$; PCNF of $(\lnot P\lor Q)\land(Q\leftrightarrow P)$; verify $(P\leftrightarrow Q)\equiv(P\to Q)\land(Q\to P)$.
- Inference, validity, rules P & T; $S\lor R$ proof ★.
- Inconsistency of $P\to Q,P\to R,Q\to\lnot R,P$; indirect proof of $R$; integers/rationals validity.

**Unit 2**
- Relation, its properties, Cartesian product; equivalence relation ★.
- Transitive closure ★; reflexive/symmetric/transitive closures of $\{(1,2),(2,3),(3,4),(2,1)\}$.
- POSET ★ ($\{1,2,3,4,6,12\}$); lattice.
- Hasse diagrams ★ (4 times): $\{1,2,3,6,9,18\}$: 1–2,1–3,2–6,3–6,3–9,6–18,9–18 · $\{2,3,6,12,24,36\}$: 2–6,3–6,6–12,12–24,12–36.
- Hasse ★ (cont.): $\{1,2,3,6,9,18,27,54\}$: 1–2,1–3,2–6,3–6,3–9,6–18,9–18,9–27,18–54,27–54 · $\{2,3,6,24,36,48\}$: 2–6,3–6,6–24,6–36,24–48.

<img src="images/dm/u2_hasse_bank.png" alt="Hasse diagrams of the question-bank sets" width="380">

*Fig: Hasse diagrams of the question-bank sets*

- Types of functions; bijective; inverse of $2x+3$; $f\circ g$ vs $g\circ f$; $g\circ f$ for finite sets.
- $(\mathbb Z,+)$ semigroup/monoid; group/abelian group ★ with $\{1,-1,i,-i\}$; $(\mathbb N,\times)$ and $+_6$ checks; homomorphism/isomorphism.

**Also practise (self-added, Units 3–5)**
- Unit 3: inclusion–exclusion, pigeonhole, identical-object arrangements, integer solutions, binomial/multinomial coefficients.
- Unit 4: characteristic roots, generating-function method, inhomogeneous RR, coefficients of $(1-x)^{-n}$.
- Unit 5: BFS/DFS, Kruskal/Prim, Euler's formula, Euler vs Hamiltonian, chromatic number, isomorphism.

---

## Syllabus checklist

**Unit 1**
- [ ] Statements, notation, connectives, WFFs
- [ ] Truth tables, tautology, equivalence, implication, duality
- [ ] Normal forms (DNF, CNF, PDNF, PCNF)
- [ ] Predicates, quantifiers, free & bound variables
- [ ] Rules of inference, consistency, proof by contradiction
- [ ] Automatic theorem proving (Wang's algorithm)

**Unit 2**
- [ ] Binary relation properties, equivalence, compatibility relations
- [ ] Transitive closure (Warshall), partial order, Hasse diagram, lattices
- [ ] Functions: inverse, composition, recursive functions
- [ ] Algebraic systems, semigroups, monoids, groups, subgroups
- [ ] Homomorphism, isomorphism

**Unit 3**
- [ ] Basis of counting, permutations & combinations
- [ ] With repetitions, constrained repetitions
- [ ] Binomial coefficients, binomial & multinomial theorems
- [ ] Inclusion–exclusion, pigeonhole principle & applications

**Unit 4**
- [ ] Generating functions, functions of sequences, coefficients
- [ ] Recurrence relations, substitution method
- [ ] Generating-function method, characteristic roots
- [ ] Inhomogeneous recurrence relations

**Unit 5**
- [ ] Basic concepts, representation, isomorphism & subgraphs
- [ ] DFS, BFS, spanning trees
- [ ] Planar graphs, applications
- [ ] Multigraphs & Euler circuits, Hamiltonian graphs
- [ ] Chromatic numbers
