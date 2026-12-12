# Discrete Mathematics

## Unit 1 - Mathematical Logic

### Statement (Proposition)

**Def:** A declarative sentence which is either **true** or **false** but not both is called a statement or a proposition. We write it as P, Q, R.

Ex: P: √2 is an irrational number (true). Q: 1 is a prime number (false).

- **Open statement:** a sentence which is neither true nor false till we put values. Ex: $x+y\ge5$.
- **Atomic statement:** has no connective.
- **Compound statement:** two or more statements joined by connectives.

### Connectives

**Def:** The symbols or words used to join one or more statements are called connectives. There are **5 basic connectives**.

| Name | Symbol | Word | Truth value |
|---|---|---|---|
| Negation | $\lnot P$ or $\sim P$ | not | opposite of P |
| Conjunction | $P\land Q$ | and | T only when both are T |
| Disjunction | $P\lor Q$ | or | F only when both are F |
| Conditional | $P\to Q$ | if, then | F only when P = T, Q = F |
| Biconditional | $P\leftrightarrow Q$ | if and only if | T when both are same |

Three more:

- **Exclusive disjunction** $P\veebar Q$: T when only one of P, Q is T.
- **NAND** $P\uparrow Q=\lnot(P\land Q)$
- **NOR** $P\downarrow Q=\lnot(P\lor Q)$

Combined truth table (imp):

| P | Q | $\lnot P$ | $P\land Q$ | $P\lor Q$ | $P\to Q$ | $P\leftrightarrow Q$ | $P\veebar Q$ | $P\uparrow Q$ | $P\downarrow Q$ |
|---|---|---|---|---|---|---|---|---|---|
| T | T | F | T | T | T | T | F | F | F |
| T | F | F | F | T | F | F | T | T | F |
| F | T | T | F | T | T | F | T | T | F |
| F | F | T | F | F | T | T | F | T | T |

### Converse, inverse and contrapositive (imp)

<img src="images/dm/u1_converse.png" alt="Converse, inverse and contrapositive of P → Q" width="380">

*Fig: Converse, inverse and contrapositive of P → Q*

**Definition:** For a conditional statement $P\to Q$, three related statements are formed by interchanging and/or negating P and Q: the converse, the inverse and the contrapositive.

For $P\to Q$:

- Converse: $Q\to P$
- Inverse: $\lnot P\to\lnot Q$
- Contrapositive: $\lnot Q\to\lnot P$ (this is equivalent to $P\to Q$)

**Q. Write them for "If you work hard, you will be rewarded".**

**Sol:**
1. Converse: If you are rewarded, then you worked hard.
2. Inverse: If you do not work hard, you will not be rewarded.
3. Contrapositive: If you are not rewarded, then you did not work hard.

**Q. Write in symbolic form: "If Anderson takes Maths or Bhoomi takes History, then Caroline takes Commerce".**

**Sol:** Let A: Anderson takes Maths, B: Bhoomi takes History, C: Caroline takes Commerce.

**∴ $(A\lor B)\to C$**

### Well Formed Formula (WFF)

**Def:** A statement in symbolic form which **cannot be interpreted in more than one way** is called a well formed formula.

Rules:
1. Every statement variable (and T, F) is a WFF.
2. If A is a WFF, then $\lnot A$ is a WFF.
3. If A, B are WFFs, then $(A\land B)$, $(A\lor B)$, $(A\to B)$, $(A\leftrightarrow B)$ are WFFs.
4. Only the strings formed by rules 1 to 3 are WFFs.

Ex: $\lnot(P\land Q)$, $[(P\to Q)\lor R]$, $(P\to Q)\land(\lnot P\lor Q)$ are WFFs. $P\lor\land Q$ is not a WFF.

### Tautology, contradiction, contingency (imp)

**Definition:** A compound statement is classified by its truth table: always true (tautology), always false (contradiction) or sometimes true and sometimes false (contingency).

- **Tautology:** compound statement which is **true** for all possible truth values. Ex: $P\lor\lnot P$
- **Contradiction:** compound statement which is **false** for all possible truth values. Ex: $P\land\lnot P$
- **Contingency:** neither always true nor always false. Ex: $P\to Q$

With n variables the truth table has $2^n$ rows.

**Q. Prove that $P\to(P\lor Q)$ is a tautology and $P\land(\lnot P\land Q)$ is a contradiction.**

**Sol:**

| P | Q | $P\lor Q$ | $P\to(P\lor Q)$ | $\lnot P\land Q$ | $P\land(\lnot P\land Q)$ |
|---|---|---|---|---|---|
| T | T | T | T | F | F |
| T | F | T | T | F | F |
| F | T | T | T | T | F |
| F | F | F | T | F | F |

∴ the 4th column is always true, so it is a tautology. The last column is always false, so it is a contradiction.

**Q. Prove that $(P\veebar Q)\land(P\to Q)$ is a contingency.**

**Sol:**

| P | Q | $P\veebar Q$ | $P\to Q$ | $(P\veebar Q)\land(P\to Q)$ |
|---|---|---|---|---|
| T | T | F | T | F |
| T | F | T | F | F |
| F | T | T | T | T |
| F | F | F | T | F |

It is neither always true nor always false. ∴ it is a contingency.

**Q. Is $(P\lor Q)\to P$ a tautology?**

**Sol:** At P = F, Q = T: $(F\lor T)\to F$ = $T\to F$ = F. In the other rows it is T. ∴ contingency, not a tautology.

**Q. Show that $(p\to q)\leftrightarrow(\lnot p\lor q)$ is a tautology.**

**Sol:**

| p | q | $p\to q$ | $\lnot p\lor q$ | $(p\to q)\leftrightarrow(\lnot p\lor q)$ |
|---|---|---|---|---|
| T | T | T | T | T |
| T | F | F | F | T |
| F | T | T | T | T |
| F | F | T | T | T |

All T. ∴ it is a tautology.

**Q. Prove that $[(P\to Q)\land(Q\to R)]\to(P\to R)$ is a tautology. (imp)**

**Sol:** Let $X=(P\to Q)\land(Q\to R)$.

| P | Q | R | $P\to Q$ | $Q\to R$ | X | $P\to R$ | $X\to(P\to R)$ |
|---|---|---|---|---|---|---|---|
| T | T | T | T | T | T | T | T |
| T | T | F | T | F | F | F | T |
| T | F | T | F | T | F | T | T |
| T | F | F | F | T | F | F | T |
| F | T | T | T | T | T | T | T |
| F | T | F | T | F | F | T | T |
| F | F | T | T | T | T | T | T |
| F | F | F | T | T | T | T | T |

From the table it is true for all truth values. ∴ it is a tautology (this is hypothetical syllogism).

**Q. Check $[P\to(Q\to R)]\to[(P\to Q)\to(Q\to R)]$.**

**Sol:** Take P = F, Q = T, R = F.

1. $Q\to R$ = F, so $P\to(Q\to R)$ = $F\to F$ = T.
2. $P\to Q$ = T, so $(P\to Q)\to(Q\to R)$ = $T\to F$ = F.
3. Whole = $T\to F$ = F. In all the other 7 rows it is T.

∴ it is a contingency.

### Logical equivalence

**Def:** Two statements are **logically equivalent** if they have the **same truth values** in all possible cases. We write $P\Leftrightarrow Q$ or $P\equiv Q$. (That is, $P\leftrightarrow Q$ is a tautology.)

**Implication:** $A\Rightarrow B$ if $A\to B$ is a tautology.

Equivalence formulas:

| Law | Formula |
|---|---|
| Idempotent | $P\lor P\equiv P$, $\;P\land P\equiv P$ |
| Associative | $P\lor(Q\lor R)\equiv(P\lor Q)\lor R$, same for $\land$ |
| Commutative | $P\lor Q\equiv Q\lor P$, same for $\land$ |
| Distributive | $P\lor(Q\land R)\equiv(P\lor Q)\land(P\lor R)$ |
| | $P\land(Q\lor R)\equiv(P\land Q)\lor(P\land R)$ |
| Absorption | $P\lor(P\land Q)\equiv P$, $\;P\land(P\lor Q)\equiv P$ |
| De Morgan | $\lnot(P\lor Q)\equiv\lnot P\land\lnot Q$ |
| | $\lnot(P\land Q)\equiv\lnot P\lor\lnot Q$ |
| Double negation | $\lnot\lnot P\equiv P$ |
| Identity | $P\lor F\equiv P$, $\;P\land T\equiv P$ |
| Domination | $P\lor T\equiv T$, $\;P\land F\equiv F$ |
| Conditional | $P\to Q\equiv\lnot P\lor Q$ |
| Biconditional | $P\leftrightarrow Q\equiv(P\to Q)\land(Q\to P)$ |

**Duality law:** The dual is got by changing $\land$ to $\lor$, $\lor$ to $\land$, T to F and F to T. If $A\equiv B$ then their duals are also equivalent.

Ex: dual of $(P\land Q)\lor R$ is $(P\lor Q)\land R$. Dual of $(P\lor\lnot Q)\land R$ is $(P\land\lnot Q)\lor R$.

**Q. Prove De Morgan's law $\lnot(P\lor Q)\Leftrightarrow\lnot P\land\lnot Q$.**

**Sol:**

| P | Q | $\lnot P$ | $\lnot Q$ | $P\lor Q$ | $\lnot(P\lor Q)$ | $\lnot P\land\lnot Q$ |
|---|---|---|---|---|---|---|
| T | T | F | F | T | F | F |
| T | F | F | T | T | F | F |
| F | T | T | F | T | F | F |
| F | F | T | T | F | T | T |

Last two columns are same. ∴ they are logically equivalent.

**Q. Prove $P\to(Q\land R)\Leftrightarrow(P\to Q)\land(P\to R)$.**

**Sol:**
1. $P\to(Q\land R)\equiv\lnot P\lor(Q\land R)$ (since $P\to Q\equiv\lnot P\lor Q$)
2. $\equiv(\lnot P\lor Q)\land(\lnot P\lor R)$ (distributive law)
3. $\equiv(P\to Q)\land(P\to R)$. Hence proved.

**Q. Prove $(P\to Q)\land(R\to Q)\Leftrightarrow(P\lor R)\to Q$.**

**Sol:**
1. $(P\to Q)\land(R\to Q)\equiv(\lnot P\lor Q)\land(\lnot R\lor Q)$
2. $\equiv(\lnot P\land\lnot R)\lor Q$ (distributive law)
3. $\equiv\lnot(P\lor R)\lor Q$ (De Morgan law)
4. $\equiv(P\lor R)\to Q$. Hence proved.

**Q. Prove $P\to(Q\to R)\Leftrightarrow(P\land Q)\to R$.**

**Sol:**
1. $P\to(Q\to R)\equiv\lnot P\lor(\lnot Q\lor R)$
2. $\equiv(\lnot P\lor\lnot Q)\lor R$ (associative law)
3. $\equiv\lnot(P\land Q)\lor R$ (De Morgan law)
4. $\equiv(P\land Q)\to R$. Hence proved.

**Q. Prove $(P\lor Q)\to R\Leftrightarrow(P\to R)\land(Q\to R)$.**

**Sol:**
1. $(P\lor Q)\to R\equiv\lnot(P\lor Q)\lor R$
2. $\equiv(\lnot P\land\lnot Q)\lor R$ (De Morgan law)
3. $\equiv(\lnot P\lor R)\land(\lnot Q\lor R)$ (distributive law)
4. $\equiv(P\to R)\land(Q\to R)$. Hence proved.

**Q. Show $\lnot(P\lor(\lnot P\land Q))\equiv\lnot P\land\lnot Q$.**

**Sol:**
1. $\lnot(P\lor(\lnot P\land Q))\equiv\lnot P\land\lnot(\lnot P\land Q)$ (De Morgan)
2. $\equiv\lnot P\land(\lnot\lnot P\lor\lnot Q)$ (De Morgan)
3. $\equiv\lnot P\land(P\lor\lnot Q)$ (double negation)
4. $\equiv(\lnot P\land P)\lor(\lnot P\land\lnot Q)$ (distributive)
5. $\equiv F\lor(\lnot P\land\lnot Q)$ (since $\lnot P\land P\equiv F$)
6. $\equiv\lnot P\land\lnot Q$ (identity). Hence proved.

### Normal forms (imp)

<img src="images/dm/u1_normal_forms.png" alt="Truth table method for PDNF and PCNF" width="380">

*Fig: Truth table method for PDNF and PCNF*

**Definition:** A normal form is a standard way of writing a formula using only $\land$, $\lor$ and $\lnot$, as a sum of products (DNF) or a product of sums (CNF).

Normal forms are used to simplify formulas and to check logical equivalence.

- **DNF (Disjunctive Normal Form):** sum of elementary products. Ex: $(P\land Q)\lor(\lnot P\land Q)$
- **CNF (Conjunctive Normal Form):** product of elementary sums. Ex: $(P\lor Q)\land(\lnot P\lor Q)$
- **Minterm:** conjunction ($\land$) of all the variables or their negations, each only once.
- **Maxterm:** disjunction ($\lor$) of all the variables or their negations, each only once.
- **PDNF (Principal DNF):** DNF written only with minterms.
- **PCNF (Principal CNF):** CNF written only with maxterms.
- For n variables there are $2^n$ minterms and $2^n$ maxterms.

For P, Q: minterms are $P\land Q$, $P\land\lnot Q$, $\lnot P\land Q$, $\lnot P\land\lnot Q$. Maxterms are $P\lor Q$, $P\lor\lnot Q$, $\lnot P\lor Q$, $\lnot P\lor\lnot Q$.

**Procedure for PDNF (truth table):**
1. Write the truth table of the given statement.
2. Mark the rows where the last column is **T**.
3. In that row, if a variable is T take it as it is, if F take its negation. Join by $\land$.
4. Join all these minterms by $\lor$.

**Procedure for PCNF (truth table):**
1. Write the truth table.
2. Mark the rows where the last column is **F**.
3. In that row, if a variable is F take it as it is, if T take its negation. Join by $\lor$.
4. Join all these maxterms by $\land$.

**Without truth table:** remove $\to,\leftrightarrow$; push $\lnot$ inside by De Morgan; use distributive law; if a variable R is missing add $(R\lor\lnot R)$ for PDNF or $(R\land\lnot R)$ for PCNF.

Number of minterms + number of maxterms $=2^n$. A formula is a tautology if its PDNF has all $2^n$ minterms. PDNF and PCNF are unique.

**Q. Obtain PDNF and PCNF of $(\lnot P\to R)\land(P\to Q)$. (imp)**

**Sol:** $(\lnot P\to R)\land(P\to Q)\equiv(P\lor R)\land(\lnot P\lor Q)$. This is its CNF.

| P | Q | R | $P\lor R$ | $\lnot P\lor Q$ | Result | Term |
|---|---|---|---|---|---|---|
| T | T | T | T | T | T | $P\land Q\land R$ |
| T | T | F | T | T | T | $P\land Q\land\lnot R$ |
| T | F | T | T | F | F | $\lnot P\lor Q\lor\lnot R$ |
| T | F | F | T | F | F | $\lnot P\lor Q\lor R$ |
| F | T | T | T | T | T | $\lnot P\land Q\land R$ |
| F | T | F | F | T | F | $P\lor\lnot Q\lor R$ |
| F | F | T | T | T | T | $\lnot P\land\lnot Q\land R$ |
| F | F | F | F | T | F | $P\lor Q\lor R$ |

- **PDNF** $=(P\land Q\land R)\lor(P\land Q\land\lnot R)\lor(\lnot P\land Q\land R)\lor(\lnot P\land\lnot Q\land R)$
- **PCNF** $=(\lnot P\lor Q\lor\lnot R)\land(\lnot P\lor Q\lor R)\land(P\lor\lnot Q\lor R)\land(P\lor Q\lor R)$

Check: $4+4=8=2^3$.

**Q. Obtain PDNF of $(\lnot P\to R)\land(Q\to R)$.**

**Sol:** $\equiv(P\lor R)\land(\lnot Q\lor R)$. It is T in the rows TTT, TFT, TFF, FTT, FFT.

**∴ PDNF** $=(P\land Q\land R)\lor(P\land\lnot Q\land R)\lor(P\land\lnot Q\land\lnot R)\lor(\lnot P\land Q\land R)\lor(\lnot P\land\lnot Q\land R)$

**Q. Write all the maxterms of P, Q and obtain PCNF of $(\lnot P\to Q)\land(Q\leftrightarrow P)$.**

**Sol:** Maxterms: $P\lor Q$, $P\lor\lnot Q$, $\lnot P\lor Q$, $\lnot P\lor\lnot Q$.

| P | Q | $\lnot P\to Q$ | $Q\leftrightarrow P$ | Result |
|---|---|---|---|---|
| T | T | T | T | T |
| T | F | T | F | F |
| F | T | T | F | F |
| F | F | F | T | F |

**∴ PCNF** $=(\lnot P\lor Q)\land(P\lor\lnot Q)\land(P\lor Q)$

**Q. Obtain PCNF of $(\lnot P\lor Q)\land(Q\leftrightarrow P)$ without truth table.**

**Sol:**
1. $\equiv(\lnot P\lor Q)\land(\lnot Q\lor P)\land(\lnot P\lor Q)$
2. $\equiv(\lnot P\lor Q)\land(P\lor\lnot Q)$ (idempotent law)

**Q. Obtain CNF of $[Q\lor(P\land R)]\land\lnot[(P\lor R)\land Q]$ by truth table.**

**Sol:** It is T only in the rows TFT and FTF. The other 6 rows are F, and their maxterms are joined by $\land$.

**∴ CNF** $=(\lnot P\lor\lnot Q\lor\lnot R)\land(\lnot P\lor\lnot Q\lor R)\land(\lnot P\lor Q\lor R)\land(P\lor\lnot Q\lor\lnot R)\land(P\lor Q\lor\lnot R)\land(P\lor Q\lor R)$

**Q. Find DNF of (i) $P\land(P\to Q)$ (ii) $\lnot(P\to(Q\land R))$ without truth table.**

**Sol:**
1. $P\land(P\to Q)\equiv P\land(\lnot P\lor Q)\equiv(P\land\lnot P)\lor(P\land Q)$
2. $\lnot(P\to(Q\land R))\equiv\lnot(\lnot P\lor(Q\land R))\equiv P\land(\lnot Q\lor\lnot R)\equiv(P\land\lnot Q)\lor(P\land\lnot R)$

**Q. Obtain PDNF of $p\lor(\lnot p\to(q\lor(\lnot q\to r)))$. (imp)**

**Sol:**
1. $\lnot q\to r\equiv q\lor r$, so $q\lor(\lnot q\to r)\equiv q\lor r$.
2. $\lnot p\to(q\lor r)\equiv p\lor q\lor r$.
3. Whole $\equiv p\lor q\lor r$. This is the PCNF (F only when p = q = r = F).
4. PDNF = the other 7 minterms:

$(p\land q\land r)\lor(p\land q\land\lnot r)\lor(p\land\lnot q\land r)\lor(p\land\lnot q\land\lnot r)\lor(\lnot p\land q\land r)\lor(\lnot p\land q\land\lnot r)\lor(\lnot p\land\lnot q\land r)$

### Rules of inference (imp)

**Def:** The process of deriving a **conclusion** from the given **premises** is called inference. It is **valid** if (premises) $\to$ conclusion is a tautology.

| Rule | Form |
|---|---|
| Modus ponens | $P,\ P\to Q\Rightarrow Q$ |
| Modus tollens | $\lnot Q,\ P\to Q\Rightarrow\lnot P$ |
| Hypothetical syllogism | $P\to Q,\ Q\to R\Rightarrow P\to R$ |
| Disjunctive syllogism | $\lnot P,\ P\lor Q\Rightarrow Q$ |
| Simplification | $P\land Q\Rightarrow P$ (or Q) |
| Addition | $P\Rightarrow P\lor Q$ |
| Conjunction | $P,\ Q\Rightarrow P\land Q$ |
| Resolution | $P\lor Q,\ \lnot P\lor R\Rightarrow Q\lor R$ |
| Contrapositive | $P\to Q\Rightarrow\lnot Q\to\lnot P$ |
| Constructive dilemma | $P\lor Q,\ P\to R,\ Q\to S\Rightarrow R\lor S$ |

- **Rule P:** a premise may be written at any step.
- **Rule T:** a formula which is implied by the earlier steps may be written.
- **Rule CP (deduction theorem):** if S is derived from R and the other premises, then $R\to S$ is derived from the premises. Use it when the conclusion has $\to$. Here R is taken as **additional premise**.

**Q. Show that R is a valid inference from $P,\ P\to Q,\ Q\to R$.**

**Sol:**

| S.No | Derivation | Name |
|---|---|---|
| 1 | $P$ | given premise |
| 2 | $P\to Q$ | given premise |
| 3 | $Q$ | $P,P\to Q\Rightarrow Q$ (1, 2) |
| 4 | $Q\to R$ | given premise |
| 5 | $R$ | $Q,Q\to R\Rightarrow R$ (3, 4) |

∴ R is a valid conclusion.

**Q. Show that $R\land(P\lor Q)$ is a valid conclusion from $P\lor Q,\ Q\to R,\ P\to M,\ \lnot M$.**

**Sol:**

| S.No | Derivation | Name |
|---|---|---|
| 1 | $\lnot M$ | given premise |
| 2 | $P\to M$ | given premise |
| 3 | $\lnot P$ | modus tollens (1, 2) |
| 4 | $P\lor Q$ | given premise |
| 5 | $Q$ | disjunctive syllogism (3, 4) |
| 6 | $Q\to R$ | given premise |
| 7 | $R$ | modus ponens (5, 6) |
| 8 | $R\land(P\lor Q)$ | conjunction (4, 7) |

**Q. Show that $R\lor S$ follows from $C\lor D,\ (C\lor D)\to\lnot H,\ \lnot H\to(A\land\lnot B),\ (A\land\lnot B)\to(R\lor S)$.**

**Sol:**

| S.No | Derivation | Name |
|---|---|---|
| 1 | $(C\lor D)\to\lnot H$ | given premise |
| 2 | $\lnot H\to(A\land\lnot B)$ | given premise |
| 3 | $(C\lor D)\to(A\land\lnot B)$ | hypothetical syllogism (1, 2) |
| 4 | $C\lor D$ | given premise |
| 5 | $A\land\lnot B$ | modus ponens (3, 4) |
| 6 | $(A\land\lnot B)\to(R\lor S)$ | given premise |
| 7 | $R\lor S$ | modus ponens (5, 6) |

**Q. Show that $S\lor R$ follows from $P\lor Q,\ P\to R,\ Q\to S$. (imp)**

<img src="images/dm/u1_inference_tree.png" alt="Derivation tree for S ∨ R" width="380">

*Fig: Derivation tree for S ∨ R*

**Sol:**

| S.No | Derivation | Name |
|---|---|---|
| 1 | $P\lor Q$ | Rule P |
| 2 | $\lnot P\to Q$ | Rule T (1) |
| 3 | $Q\to S$ | Rule P |
| 4 | $\lnot P\to S$ | Rule T (2, 3) |
| 5 | $\lnot S\to P$ | Rule T (4), contrapositive |
| 6 | $P\to R$ | Rule P |
| 7 | $\lnot S\to R$ | Rule T (5, 6) |
| 8 | $S\lor R$ | Rule T (7) |

Hence proved.

**Q. (Rule CP) Show that $R\to S$ can be derived from $P\to(Q\to S),\ \lnot R\lor P,\ Q$.**

**Sol:**

| S.No | Derivation | Name |
|---|---|---|
| 1 | $R$ | additional premise |
| 2 | $\lnot R\lor P$ | given premise |
| 3 | $P$ | disjunctive syllogism (1, 2) |
| 4 | $P\to(Q\to S)$ | given premise |
| 5 | $Q\to S$ | modus ponens (3, 4) |
| 6 | $Q$ | given premise |
| 7 | $S$ | modus ponens (5, 6) |

S is derived from R and the premises. ∴ by deduction theorem, $R\to S$ is derived.

**Q. (Rule CP) Show that $P\to S$ can be derived from $\lnot P\lor Q,\ \lnot Q\lor R,\ R\to S$.**

**Sol:** Take P as additional premise. From $P,\ \lnot P\lor Q$ we get Q. From $Q,\ \lnot Q\lor R$ we get R. From $R,\ R\to S$ we get S. ∴ by deduction theorem $P\to S$ is derived.

**Q. Test the validity: Siri is watching TV. If Siri is watching TV then she is not studying. If she is not studying then her father will not buy her a scooty. Therefore her father will not buy a scooty.**

**Sol:** Let P: Siri is watching TV, Q: Siri is studying, R: her father will buy a scooty.

Premises: $P,\ P\to\lnot Q,\ \lnot Q\to\lnot R$. Conclusion: $\lnot R$.

1. $P$ and $P\to\lnot Q$ give $\lnot Q$ (modus ponens)
2. $\lnot Q$ and $\lnot Q\to\lnot R$ give $\lnot R$ (modus ponens)

∴ the argument is valid.

**Q. Verify: If there was a ball game then travelling was difficult. If they arrived on time then travelling was not difficult. They arrived on time. Therefore there was no ball game.**

**Sol:** Let P: there was a ball game, Q: travelling was difficult, R: they arrived on time.

Premises: $P\to Q,\ R\to\lnot Q,\ R$. Conclusion: $\lnot P$.

1. $R$ and $R\to\lnot Q$ give $\lnot Q$ (modus ponens)
2. $\lnot Q$ and $P\to Q$ give $\lnot P$ (modus tollens)

∴ the argument is valid.

### Consistency of premises

**Def:** Premises $M_1,M_2,\dots,M_n$ are **consistent** if $M_1\land M_2\land\dots\land M_n$ is **T in at least one case**. If it is F in all cases (that is, we get a contradiction $R\land\lnot R$) they are **inconsistent**.

**Q. Prove that $P\lor Q,\ \lnot P$ are consistent.**

**Sol:**

| P | Q | $P\lor Q$ | $\lnot P$ | $(P\lor Q)\land\lnot P$ |
|---|---|---|---|---|
| T | T | T | F | F |
| T | F | T | F | F |
| F | T | T | T | T |
| F | F | F | T | F |

At least one T. ∴ consistent. (The premises $\lnot P\land Q,\ P$ give all F, so they are inconsistent.)

**Q. Show that $P\to Q,\ P\to R,\ Q\to\lnot R,\ P$ are inconsistent. (imp)**

**Sol:**

| S.No | Derivation | Name |
|---|---|---|
| 1 | $P$ | given premise |
| 2 | $P\to Q$ | given premise |
| 3 | $Q$ | modus ponens (1, 2) |
| 4 | $Q\to\lnot R$ | given premise |
| 5 | $\lnot R$ | modus ponens (3, 4) |
| 6 | $P\to R$ | given premise |
| 7 | $R$ | modus ponens (1, 6) |
| 8 | $R\land\lnot R$ | conjunction (5, 7), false |

∴ the premises are inconsistent.

**Q. Show that these are inconsistent: (i) If Jack misses many classes through illness then he fails high school. (ii) If Jack fails high school then he is uneducated. (iii) If Jack reads a lot of books then he is not uneducated. (iv) Jack misses many classes through illness and reads a lot of books.**

**Sol:** Let P: Jack misses many classes, Q: Jack fails high school, R: Jack is uneducated, S: Jack reads a lot of books.

Premises: $P\to Q,\ Q\to R,\ S\to\lnot R,\ P\land S$.

1. $P\to Q,\ Q\to R$ give $P\to R$
2. $S\to\lnot R$ gives $R\to\lnot S$ (contrapositive)
3. $P\to R,\ R\to\lnot S$ give $P\to\lnot S\equiv\lnot P\lor\lnot S\equiv\lnot(P\land S)$
4. But $P\land S$ is a given premise.
5. $(P\land S)\land\lnot(P\land S)$ is false.

∴ the premises are inconsistent.

### Indirect method (proof by contradiction)

**Definition:** In the indirect method we assume the conclusion is false, add its negation to the premises, and show that this leads to a contradiction; so the conclusion must be true.

Steps:
1. Take the **negation of the conclusion** $\lnot C$ as a new premise.
2. Derive with the other premises till a **contradiction** comes.
3. Then $\lnot C$ is wrong, so the conclusion C is proved.

**Q. Using indirect method show that R follows from $P\to Q,\ Q\to R,\ P\lor R$.**

**Sol:** New premise: $\lnot R$.

| S.No | Derivation | Name |
|---|---|---|
| 1 | $P\to Q$ | given premise |
| 2 | $Q\to R$ | given premise |
| 3 | $P\to R$ | hypothetical syllogism (1, 2) |
| 4 | $\lnot R$ | new premise |
| 5 | $\lnot P$ | modus tollens (3, 4) |
| 6 | $P\lor R$ | given premise |
| 7 | $R$ | disjunctive syllogism (5, 6) |
| 8 | $R\land\lnot R$ | (4, 7), false |

$\lnot R$ gives a contradiction. ∴ R is valid.

**Q. By indirect method show that $P\to\lnot S$ follows from $P\to(Q\lor R),\ Q\to\lnot P,\ S\to\lnot R$.**

**Sol:**
1. New premise: $\lnot(P\to\lnot S)\equiv P\land S$. So P and S are true.
2. $P,\ P\to(Q\lor R)$ give $Q\lor R$
3. $P,\ Q\to\lnot P$ give $\lnot Q$ (modus tollens)
4. $Q\lor R,\ \lnot Q$ give $R$
5. $S,\ S\to\lnot R$ give $\lnot R$
6. $R\land\lnot R$ is a contradiction. ∴ $P\to\lnot S$ is valid.

**Q. Derive R from $\lnot Q,\ P\to Q,\ P\lor Q$ by indirect proof.**

**Sol:**
1. $\lnot R$ (new premise)
2. $P\to Q$, $\lnot Q$ give $\lnot P$ (modus tollens)
3. $\lnot P$, $P\lor Q$ give $Q$ (disjunctive syllogism)
4. $Q\land\lnot Q$ is a contradiction.

∴ R is proved. (Here the given premises themselves are inconsistent.)

### Predicates

**Def:** A **property** that a subject can have is called a **predicate**. The logic of predicates is predicate logic. Predicate is written in capital letter, subject in small letter.

Ex: Radha is a girl: $G(r)$. Ramu is taller than Somu: $T(r,s)$. Geeta sits between Neeta and Reeta: $S(g,n,r)$.

$P(x)$ becomes a statement when x is given a value or is quantified.

### Quantifiers, free and bound variables (imp)

<img src="images/dm/u1_quantifiers.png" alt="Universal and existential statements as sets" width="380">

*Fig: Universal and existential statements as sets*

**Def:** Words like **all, some, there exists** which tell the quantity are called quantifiers. There are 2 types:

- **Universal quantifier** $\forall$ (for all, every). Ex: All squares are rectangles.
- **Existential quantifier** $\exists$ (there exists, some). Ex: Some circles have radius zero.

If the sentence has "**all**" use $\to$. If it has "**some**" use $\land$.

- All A are B: $\forall x\,(A(x)\to B(x))$
- Some A are B: $\exists x\,(A(x)\land B(x))$

**Bound variable:** variable which is used with a quantifier. **Free variable:** variable which is not used with a quantifier.

Ex: in $x+y\le5$, x and y are free. In $\forall x\,(x+y>2)$, x is bound and y is free.

**Negation of quantifiers:**

| Statement | Negation |
|---|---|
| $\forall x\,P(x)$ | $\exists x\,\lnot P(x)$ |
| $\exists x\,P(x)$ | $\forall x\,\lnot P(x)$ |
| $\forall x\,[P(x)\lor Q(x)]$ | $\exists x\,[\lnot P(x)\land\lnot Q(x)]$ |
| $\exists x\,[P(x)\to Q(x)]$ | $\forall x\,[P(x)\land\lnot Q(x)]$ |

**Q. Write using quantifiers: (i) Some integers are divisible by 5. (ii) Every element of a group has its inverse.**

**Sol:** (i) $\exists x\in\mathbb Z,\ D(x)$ where $D(x)$: x is divisible by 5. (ii) $\forall x\in G,\ I(x)$ where $I(x)$: x has inverse.

### Rules of inference with quantifiers

**Definition:** These rules allow us to remove quantifiers (specification) and to put them back (generalization) while proving results in predicate logic.

| Rule | Form |
|---|---|
| Universal specification (US) | $\forall x\,P(x)\Rightarrow P(t)$ for all t |
| Universal generalisation (UG) | $P(t)$ for all t $\Rightarrow\forall x\,P(x)$ |
| Existential specification (ES) | $\exists x\,P(x)\Rightarrow P(t)$ for some t |
| Existential generalisation (EG) | $P(t)$ for some t $\Rightarrow\exists x\,P(x)$ |

Note: if both are needed, do **ES before US** and use the same letter.

**Q. Check the validity: All men are fallible. All kings are men. ∴ All kings are fallible.**

**Sol:** Let $M(x)$: x is a man, $F(x)$: x is fallible, $K(x)$: x is a king.

| S.No | Derivation | Name |
|---|---|---|
| 1 | $\forall x\,(M(x)\to F(x))$ | given premise |
| 2 | $M(y)\to F(y)$ | US (1) |
| 3 | $\forall x\,(K(x)\to M(x))$ | given premise |
| 4 | $K(y)\to M(y)$ | US (3) |
| 5 | $K(y)\to F(y)$ | hypothetical syllogism (4, 2) |
| 6 | $\forall x\,(K(x)\to F(x))$ | UG (5) |

∴ valid. (In the same way: $\forall x(H(x)\to M(x)),\ \forall x(M(x)\to D(x))\Rightarrow\forall x(H(x)\to D(x))$.)

**Q. All integers are rational numbers. Some integers are powers of 2. ∴ Some rational numbers are powers of 2. (imp)**

**Sol:** Let $I(x)$: x is an integer, $R(x)$: x is rational, $P(x)$: x is a power of 2.

| S.No | Derivation | Name |
|---|---|---|
| 1 | $\exists x\,(I(x)\land P(x))$ | given premise |
| 2 | $I(y)\land P(y)$ | ES (1) |
| 3 | $\forall x\,(I(x)\to R(x))$ | given premise |
| 4 | $I(y)\to R(y)$ | US (3) |
| 5 | $I(y)$ | simplification (2) |
| 6 | $R(y)$ | modus ponens (4, 5) |
| 7 | $P(y)$ | simplification (2) |
| 8 | $R(y)\land P(y)$ | conjunction (6, 7) |
| 9 | $\exists x\,(R(x)\land P(x))$ | EG (8) |

∴ the argument is valid.

**Q. All tigers are dangerous animals. There are tigers. ∴ There are dangerous animals.**

**Sol:**
1. $\exists x\,T(x)$, so $T(y)$ for some y (ES)
2. $\forall x\,(T(x)\to D(x))$, so $T(y)\to D(y)$ (US)
3. $D(y)$ (modus ponens)
4. $\exists x\,D(x)$ (EG). ∴ valid.

### Automatic theorem proving (Wang's algorithm)

<img src="images/dm/u1_wang.png" alt="Wang's algorithm for P, ¬P ∨ Q ⇒ Q" width="380">

*Fig: Wang's algorithm for P, ¬P ∨ Q ⇒ Q*

**Def:** It is a mechanical method to prove $\alpha\Rightarrow\beta$ (called a **sequent**) by removing the connectives one by one. Comma on left means AND, comma on right means OR.

Rules:
1. $\lnot X$ is moved to the other side as X.
2. $X\to Y$ is written as $\lnot X\lor Y$.
3. Left $\land$ or right $\lor$: replace by comma.
4. Left $\lor$ or right $\land$: split into two sequents.
5. If the same variable comes on both sides it is an **axiom**. If all the ends are axioms then it is a **theorem**.

Ex: $P,\ \lnot P\lor Q\Rightarrow Q$ splits into $P,\lnot P\Rightarrow Q$ and $P,Q\Rightarrow Q$. First one becomes $P\Rightarrow Q,P$. Both are axioms. ∴ proved.

#### 2-mark questions

- What is a proposition? Ans: A declarative sentence which is either true or false, but not both.
- What is an open statement? Ans: A sentence which is neither true nor false till values are given. Ex: $x+y\ge5$.
- Tautology, contradiction, contingency? Ans: Always T; always F; sometimes T and sometimes F.
- When is $P\to Q$ false? Ans: Only when P = T and Q = F. When is $P\leftrightarrow Q$ true? Ans: When both values are same.
- NAND and NOR? Ans: $\lnot(P\land Q)$ and $\lnot(P\lor Q)$.
- Minterm and maxterm? Ans: AND of all variables; OR of all variables (each variable or its negation once).
- Free and bound variable? Ans: Bound variable is inside a quantifier; free variable is not.
- Predicate and quantifier? Ans: Predicate is a property of a subject, $P(x)$; quantifier tells the quantity, $\forall$ and $\exists$.
- Any two rules of inference? Ans: Modus ponens $P,P\to Q\Rightarrow Q$; modus tollens $\lnot Q,P\to Q\Rightarrow\lnot P$.
- Deduction theorem? Ans: If S is derived from R and the premises, then $R\to S$ is derived from the premises.
- Consistent premises? Ans: If their conjunction is T in at least one case.
- Negation of $\forall x\,P(x)$? Ans: $\exists x\,\lnot P(x)$.

---

## Unit 2 - Sets, Relations, Functions and Groups

### Set

**Def:** A well defined collection of **distinct objects** is called a set. It is written in capital letters and the elements are put in { }.

Ex: $A=\{1,2,3\}$. $3\in A$ means 3 belongs to A. $5\notin A$ means 5 does not belong to A.

**Types of sets:**

1. **Finite set:** number of elements can be counted. Ex: $\{1,3,5\}$
2. **Infinite set:** number of elements cannot be counted. Ex: $\{1,2,3,\dots\}$
3. **Null (empty) set:** set with no elements. It is written as $\phi$ or { }.
4. **Singleton set:** set with only one element. Ex: $\{x : 2<x<4,\ x\in\mathbb N\}=\{3\}$
5. **Equal sets:** two sets having the same elements. Ex: $\{1,2,3\}=\{3,1,2\}$
6. **Subset:** $A\subseteq B$ if every element of A is also in B.
7. **Universal set (U):** set containing all the elements we are talking about.

### Operations on sets

<img src="images/dm/u2_sets.png" alt="Venn diagrams of set operations" width="380">

*Fig: Venn diagrams of set operations*

**Definition:** Set operations combine two or more sets to form a new set: union, intersection, difference, symmetric difference and complement.

1. **Union:** $A\cup B=\{x\mid x\in A\text{ or }x\in B\}$
2. **Intersection:** $A\cap B=\{x\mid x\in A\text{ and }x\in B\}$
3. **Difference:** $A-B=\{x\mid x\in A\text{ and }x\notin B\}$
4. **Complement:** $A^c=U-A=\{x\mid x\in U\text{ and }x\notin A\}$

**Q. If $U=\{1,2,\dots,10\}$, $A=\{1,3,5\}$, $B=\{2,4,6,8\}$, $C=\{2,5,10\}$, verify De Morgan's law and distributive law.**

**Sol:** De Morgan's law: $(A\cup B)^c=A^c\cap B^c$

1. $A\cup B=\{1,2,3,4,5,6,8\}$, so L.H.S. $=(A\cup B)^c=\{7,9,10\}$
2. $A^c=\{2,4,6,7,8,9,10\}$, $\;B^c=\{1,3,5,7,9,10\}$
3. R.H.S. $=A^c\cap B^c=\{7,9,10\}$. ∴ L.H.S. = R.H.S.

Distributive law: $A\cup(B\cap C)=(A\cup B)\cap(A\cup C)$

1. $B\cap C=\{2\}$, so L.H.S. $=\{1,2,3,5\}$
2. $A\cup C=\{1,2,3,5,10\}$
3. R.H.S. $=\{1,2,3,4,5,6,8\}\cap\{1,2,3,5,10\}=\{1,2,3,5\}$. ∴ L.H.S. = R.H.S.

### Power set

**Def:** The set of **all subsets** of A is called the power set of A, written $P(A)$. If A has n elements, $P(A)$ has $2^n$ elements.

Ex: $P(\{a,b\})=\{\phi,\{a\},\{b\},\{a,b\}\}$, that is $2^2=4$ subsets.

Ex: $P(\{a,b,c\})=\{\phi,\{a\},\{b\},\{c\},\{a,b\},\{b,c\},\{a,c\},\{a,b,c\}\}$, that is $2^3=8$ subsets.

### Cartesian product

**Def:** $A\times B$ is the set of all ordered pairs (a, b) where a is from A and b is from B.

> $A\times B=\{(a,b)\mid a\in A,\ b\in B\}$

If A has m elements and B has n elements, $A\times B$ has mn elements.

Ex: $A=\{1,2,3\}$, $B=\{4,5\}$: $A\times B=\{(1,4),(1,5),(2,4),(2,5),(3,4),(3,5)\}$

Ex: $A=\{1,2,3\}$, $B=\{a,b,c\}$: $A\times B$ has 9 pairs $(1,a),(1,b),(1,c),(2,a),(2,b),(2,c),(3,a),(3,b),(3,c)$

### Relation

**Def:** A relation R from A to B is a **subset of** $A\times B$. If $(a,b)\in R$ we write aRb.

- **Domain:** set of all first elements. **Range:** set of all second elements.
- **Inverse:** $R^{-1}=\{(b,a)\mid(a,b)\in R\}$

**Relation matrix:** $m_{ij}=1$ if $(a_i,b_j)\in R$, else 0. **Digraph:** draw a point for each element and an arrow from a to b for every $(a,b)\in R$.

**Operations:** union, intersection, complement and difference are same as sets.

- Matrix of $R\cup S$: 1 if any one is 1.
- Matrix of $R\cap S$: 1 if both are 1.
- Matrix of $R^c$: change 0 to 1 and 1 to 0.

### Properties of relations (imp)

**Definition:** A relation R on a set A is a subset of $A\times A$. Its properties (reflexive, symmetric, antisymmetric, transitive) decide whether it is an equivalence relation or a partial order.

| Property | Condition |
|---|---|
| Reflexive | $(a,a)\in R$ for all a |
| Symmetric | $(a,b)\in R\Rightarrow(b,a)\in R$ |
| Asymmetric | $(a,b)\in R\Rightarrow(b,a)\notin R$ |
| Antisymmetric | $(a,b),(b,a)\in R\Rightarrow a=b$ |
| Transitive | $(a,b),(b,c)\in R\Rightarrow(a,c)\in R$ |

**Q. $A=\{1,2,3\}$, $R=\{(1,1),(2,2),(3,3),(1,2),(2,3)\}$. Check the properties.**

<img src="images/dm/u2_relation_digraph.png" alt="Digraph and matrix of R" width="380">

*Fig: Digraph and matrix of R*

**Sol:**
1. Reflexive: $(1,1),(2,2),(3,3)\in R$. Yes.
2. Symmetric: $(1,2)\in R$ but $(2,1)\notin R$. No.
3. Antisymmetric: no pair (a, b), (b, a) with a ≠ b. Yes.
4. Transitive: $(1,2),(2,3)\in R$ but $(1,3)\notin R$. No.

∴ R is reflexive and antisymmetric only.

**Q. $A=\{1,2,3,4,6\}$, aRb iff a is a multiple of b. Write the matrix of R. Is it an equivalence relation?**

**Sol:** $R=\{(1,1),(2,1),(2,2),(3,1),(3,3),(4,1),(4,2),(4,4),(6,1),(6,2),(6,3),(6,6)\}$

$M_R=\begin{bmatrix}1&0&0&0&0\\1&1&0&0&0\\1&0&1&0&0\\1&1&0&1&0\\1&1&1&0&1\end{bmatrix}$ (rows and columns in the order 1, 2, 3, 4, 6)

All diagonal elements are 1, so reflexive. It is transitive. But $(2,1)\in R$ and $(1,2)\notin R$, so not symmetric.

**∴ R is not an equivalence relation.**

### Equivalence relation (imp)

**Def:** A relation which is **reflexive, symmetric and transitive** is called an equivalence relation.

**Compatibility relation:** reflexive and symmetric only. **Maximal compatibility block:** largest subset in which every pair is related.

**Equivalence class:** $[a]=\{x\mid(a,x)\in R\}$

**Quotient set:** set of all equivalence classes, $A/R=\{[a]\mid a\in A\}$

**Partition of a set S:** non-empty subsets $S_1,S_2,\dots$ (called blocks) such that

1. $S_i\ne\phi$
2. $S_i\cap S_j=\phi$ for $i\ne j$
3. $S_1\cup S_2\cup\dots=S$

Equivalence classes always form a partition.

**Q. Show that $R=\{(1,1),(2,2),(3,3),(4,4),(1,2),(2,1)\}$ on $A=\{1,2,3,4\}$ is an equivalence relation.**

**Sol:**
1. $(1,1),(2,2),(3,3),(4,4)\in R$. ∴ reflexive.
2. $(1,2)$ and $(2,1)$ both in R. ∴ symmetric.
3. $(1,2),(2,1)\in R$ and $(1,1)\in R$; $(2,1),(1,2)\in R$ and $(2,2)\in R$. ∴ transitive.

∴ equivalence. Classes are $\{1,2\},\{3\},\{4\}$.

**Q. $A=\{1,2,\dots,7\}$, $R=\{(x,y)\mid x-y\text{ is divisible by }3\}$. Show that R is an equivalence relation and find the classes. (imp)**

<img src="images/dm/u2_partition.png" alt="Equivalence classes form a partition of A" width="380">

*Fig: Equivalence classes form a partition of A*

**Sol:**
1. Reflexive: $x-x=0$ is divisible by 3. ∴ $(x,x)\in R$.
2. Symmetric: if $x-y$ is divisible by 3, then $y-x=-(x-y)$ is also divisible by 3.
3. Transitive: if $x-y$ and $y-z$ are divisible by 3, then $x-z=(x-y)+(y-z)$ is divisible by 3.
4. Hence R is an equivalence relation.
5. $[1]=\{1,4,7\}$, $[2]=\{2,5\}$, $[3]=\{3,6\}$.

**∴ $A/R=\{\{1,4,7\},\{2,5\},\{3,6\}\}$** and this is a partition of A.

**Q. On $\mathbb N\times\mathbb N$, (a, b) R (c, d) iff $a+d=b+c$. Show that R is an equivalence relation.**

**Sol:**
1. Reflexive: $a+b=b+a$. ∴ (a, b) R (a, b).
2. Symmetric: let (a, b) R (c, d). Then $a+d=b+c$, so $c+b=d+a$. ∴ (c, d) R (a, b).
3. Transitive: let (a, b) R (c, d) and (c, d) R (e, f). Then $a+d=b+c$ and $c+f=d+e$.
4. Adding: $a+d+c+f=b+c+d+e$, so $a+f=b+e$. ∴ (a, b) R (e, f).

Hence R is an equivalence relation.

**Q. Is the relation with $M_R=\begin{bmatrix}1&0&0\\0&1&1\\0&1&1\end{bmatrix}$ on {1, 2, 3} an equivalence relation?**

**Sol:** $R=\{(1,1),(2,2),(2,3),(3,2),(3,3)\}$. Diagonal is all 1 (reflexive). $M_R=M_R^T$ (symmetric). $(2,3),(3,2)\to(2,2)$ and $(3,2),(2,3)\to(3,3)$ are in R (transitive). ∴ **yes**.

**Q. Is $a\le b$ on $\mathbb Z$ an equivalence relation?**

**Sol:** $a\le a$, so reflexive. $2\le3$ but $3\not\le2$, so not symmetric. ∴ it is not an equivalence relation. (It is a partial order.)

### Composition of relations

**Def:** Let R be a relation from A to B and S from B to C. Then

> $R\circ S=\{(a,c)\mid(a,b)\in R\text{ and }(b,c)\in S\}$

**Q. $R=\{(1,2),(3,4),(2,2)\}$, $S=\{(1,3),(2,5),(3,1),(4,2)\}$. Find $R\circ S$, $S\circ R$, $R^2$, $S^2$.**

**Sol:**
1. $R\circ S$: $1\to2\to5$, $3\to4\to2$, $2\to2\to5$. **∴ {(1, 5), (3, 2), (2, 5)}**
2. $S\circ R$: $1\to3\to4$, $3\to1\to2$, $4\to2\to2$. **∴ {(1, 4), (3, 2), (4, 2)}**
3. $R^2=R\circ R$: $1\to2\to2$, $2\to2\to2$. **∴ {(1, 2), (2, 2)}**
4. $S^2=S\circ S$: $1\to3\to1$, $3\to1\to3$, $4\to2\to5$. **∴ {(1, 1), (3, 3), (4, 5)}**

∴ $R\circ S\ne S\circ R$.

### Closures and transitive closure (imp)

<img src="images/dm/u2_closures.png" alt="Reflexive, symmetric and transitive closures of R" width="380">

*Fig: Reflexive, symmetric and transitive closures of R*

**Def:** The **smallest relation** containing R and having the property is called closure of R.

- Reflexive closure: $R\cup\Delta$, where $\Delta$ is the set of all (a, a)
- Symmetric closure: $R\cup R^{-1}$
- Transitive closure: $R^+=R\cup R^2\cup\dots\cup R^n$

**Q. Find the closures of $R=\{(1,2),(2,3),(3,4),(2,1)\}$ on {1, 2, 3, 4}.**

**Sol:**
1. Reflexive: add $(1,1),(2,2),(3,3),(4,4)$.
2. Symmetric: add $(3,2),(4,3)$.
3. Transitive: $\{(1,1),(1,2),(1,3),(1,4),(2,1),(2,2),(2,3),(2,4),(3,4)\}$

**Warshall's algorithm:** for k = 1 to n, if $w_{ik}=1$ and $w_{kj}=1$ then put $w_{ij}=1$.

**Q. $X=\{0,1,2,3\}$, $R=\{(0,1),(1,2),(2,3)\}$. Find the transitive closure by Warshall's algorithm. (imp)**

<img src="images/dm/u2_warshall.png" alt="Warshall's algorithm matrices" width="380">

*Fig: Warshall's algorithm matrices*

**Sol:**
1. $W_0=M_R$ has 1 at (0, 1), (1, 2), (2, 3).
2. k = 0: column 0 has no 1. No change.
3. k = 1: column 1 has 1 in row 0. Row 1 has 1 in column 2. Add (0, 2).
4. k = 2: column 2 has 1 in rows 0, 1. Row 2 has 1 in column 3. Add (0, 3), (1, 3).
5. k = 3: row 3 has no 1. No change.

**∴ $R^+=\{(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)\}$**

Check: $R^2=\{(0,2),(1,3)\}$, $R^3=\{(0,3)\}$, and $R\cup R^2\cup R^3$ is the same.

### Partial order and POSET

**Def:** A relation which is **reflexive, antisymmetric and transitive** is called a partial order. A set with a partial order is a **POSET** $(A,\le)$.

**Chain (totally ordered set):** POSET in which every two elements are comparable. Ex: $\{2,4,8,16,32\}$ under divides.

**Q. Show that "a divides b" is a partial order on positive integers.**

**Sol:**
1. Reflexive: a divides a.
2. Antisymmetric: if a divides b and b divides a, then a = b.
3. Transitive: if a divides b and b divides c, then a divides c.

∴ it is a partial order. So $(\{1,2,3,4,6,12\},\mid)$ is a POSET.

Note: take positive integers only. On $\mathbb Z$, 2 divides −2 and −2 divides 2 but 2 ≠ −2.

### Hasse diagram (imp)

**Def:** Simple diagram of a POSET, without loops, arrows and transitive edges.

**Procedure:**
1. List the pairs of the relation.
2. Remove the loops (a, a).
3. Remove the transitive edges: if a–b and b–c are there, remove a–c.
4. Draw the smaller element below, and remove arrows (all edges go upward).

**Q. Draw the Hasse diagram of $D_{12}$ (divisors of 12) and check for lattice.**

<img src="images/dm/u2_hasse_d12.png" alt="Hasse diagram of divisors of 12" width="380">

*Fig: Hasse diagram of divisors of 12*

**Sol:** $D_{12}=\{1,2,3,4,6,12\}$

1. Pairs without loops: (1,2), (1,3), (1,4), (1,6), (1,12), (2,4), (2,6), (2,12), (3,6), (3,12), (4,12), (6,12).
2. Remove transitive edges: (1,4), (1,6), (1,12), (2,12), (3,12).
3. Remaining edges: 1–2, 1–3, 2–4, 2–6, 3–6, 4–12, 6–12.
4. lub = lcm and glb = gcd exist for every pair. Ex: lub of 4, 6 is 12 and glb is 2. ∴ it is a **lattice**.

**Q. Draw the Hasse diagrams of $D_{24}$, $D_{36}$, $D_{30}$, $D_{45}$ and $P(\{a,b,c\})$.**

<img src="images/dm/u2_hasse_class.png" alt="Hasse diagrams of D24, D36, D30, D45, P({a,b}) and P({a,b,c})" width="380">

*Fig: Hasse diagrams of D24, D36, D30, D45, P({a,b}) and P({a,b,c})*

**Sol:** Edges to be drawn:

- $D_{24}$: 1–2, 1–3, 2–4, 2–6, 3–6, 4–8, 4–12, 6–12, 8–24, 12–24
- $D_{36}$: 1–2, 1–3, 2–4, 2–6, 3–6, 3–9, 4–12, 6–12, 6–18, 9–18, 12–36, 18–36
- $D_{30}$: 1–2, 1–3, 1–5, 2–6, 2–10, 3–6, 3–15, 5–10, 5–15, 6–30, 10–30, 15–30
- $D_{45}$: 1–3, 1–5, 3–9, 3–15, 5–15, 9–45, 15–45
- $P(\{a,b,c\})$ under ⊆: φ at bottom, then {a}, {b}, {c}, then {a,b}, {a,c}, {b,c}, then {a,b,c} on top.

### Elements of a POSET

**Definition:** A POSET $(A,\le)$ is a set with a partial order (reflexive, antisymmetric, transitive). Its special elements are found from the Hasse diagram.

- **Maximal element:** no element above it. **Minimal element:** no element below it.
- **Greatest element:** above all the elements. **Least element:** below all the elements.
- **Upper bound** of B: element above all the elements of B. **Supremum (lub):** least upper bound.
- **Lower bound** of B: element below all the elements of B. **Infimum (glb):** greatest lower bound.

**Q. $A=\{2,3,4,6,12,18,24,36\}$ under divides. Find maximal, minimal, greatest and least elements.**

**Sol:** Edges: 2–4, 2–6, 3–6, 4–12, 6–12, 6–18, 12–24, 12–36, 18–36.

- Minimal elements: **2, 3**. Maximal elements: **24, 36**.
- Two minimal elements, so **no least** element. Two maximal elements, so **no greatest** element.

Ex: in $P(S)$ under ⊆, supremum of X, Y is $X\cup Y$ and infimum is $X\cap Y$.

### Lattice (imp)

<img src="images/dm/u2_lattice.png" alt="Lattice and non-lattice" width="380">

*Fig: Lattice and non-lattice*

**Def:** A POSET in which **every pair** of elements has a **lub** and a **glb** is called a lattice.

- lub of a, b is written $a\lor b$ (join). glb is written $a\land b$ (meet).
- Ex: $(D_n,\mid)$ with lub = lcm, glb = gcd. $(P(S),\subseteq)$ with lub = ∪, glb = ∩.

**Properties of lattice:**
1. Idempotent: $a\lor a=a$, $\;a\land a=a$
2. Commutative: $a\lor b=b\lor a$, $\;a\land b=b\land a$
3. Associative: $a\lor(b\lor c)=(a\lor b)\lor c$
4. Absorption: $a\lor(a\land b)=a$, $\;a\land(a\lor b)=a$

**Types:** **Bounded** (has 0 and 1), **distributive** (distributive law holds), **complemented** ($a\lor a'=1$, $a\land a'=0$ for every a).

**Q. Show that $(P(\{a,b\}),\subseteq)$ is a lattice.**

**Sol:** Let S = {a, b}.

lub table (∪):

| ∪ | φ | {a} | {b} | S |
|---|---|---|---|---|
| φ | φ | {a} | {b} | S |
| {a} | {a} | {a} | S | S |
| {b} | {b} | S | {b} | S |
| S | S | S | S | S |

glb table (∩):

| ∩ | φ | {a} | {b} | S |
|---|---|---|---|---|
| φ | φ | φ | φ | φ |
| {a} | φ | {a} | φ | {a} |
| {b} | φ | φ | {b} | {b} |
| S | φ | {a} | {b} | S |

Every pair has lub and glb. ∴ it is a lattice.

**Q. Is $\{2,3,5,6,7,11,12,35,385\}$ under divides a lattice?**

**Sol:** Edges: 2–6, 3–6, 6–12, 5–35, 7–35, 35–385, 11–385. The pair 2, 3 has no lower bound in the set, so no glb. 12 and 385 have no upper bound. ∴ **not a lattice**.

In the same way $\{2,3,6,12,24,36\}$ is not a lattice, as 24 and 36 have no upper bound in the set.

### Functions

<img src="images/dm/u2_functions.png" alt="Types of functions" width="380">

*Fig: Types of functions*

**Def:** A function $f:A\to B$ is a relation in which **every element of A** has **exactly one image** in B.

- If $f(a)=b$, b is **image** of a and a is **preimage** of b.
- A is the **domain**, B is the **codomain**, and the set of all images is the **range**.
- If $f:A\to A$ it is called an operator or transformation.

**Q. $A=\{1,2,3,4\}$. Which are functions from A to A?**

**Sol:**
1. $f=\{(2,3),(1,4),(2,1),(3,2),(4,4)\}$: 2 has two images 3 and 1. ∴ **not a function**.
2. $g=\{(3,1),(4,2),(2,1)\}$: 1 has no image. ∴ **not a function**.
3. $h=\{(2,1),(3,4),(1,4),(4,4)\}$: every element has one image. ∴ **function**.

**Q. Find the range of $f(x)=x^3-2x^2+3x+1$ on $\{-2,-1,0,1,2,3\}$.**

**Sol:** $f(-2)=-21,\ f(-1)=-5,\ f(0)=1,\ f(1)=3,\ f(2)=7,\ f(3)=19$. **∴ Range = {−21, −5, 1, 3, 7, 19}**

**Types of functions:**

| Type | Meaning | Check |
|---|---|---|
| One-one (injective) | different elements have different images | $f(a)=f(b)\Rightarrow a=b$ |
| Onto (surjective) | every element of B has a preimage | range = codomain |
| Bijective | one-one and onto | both |

Ex: $f:\{1,2,3,4,5\}\to\{w,x,y,z\}$ can be onto, but not one-one (5 elements, only 4 images).

### Inverse and composition of functions (imp)

<img src="images/dm/u2_composition.png" alt="Composition g∘f of the finite functions" width="380">

*Fig: Composition g∘f of the finite functions*

**Definition:** The inverse of $f:A\to B$ is $f^{-1}:B\to A$ with $f^{-1}(y)=x$ when $f(x)=y$. The composition of f and g is the function obtained by applying f first and then g.

- **Inverse:** $f^{-1}$ exists only if f is **bijective**. Put $y=f(x)$ and find x.
- **Composition:** $(g\circ f)(x)=g(f(x))$. It is associative but not commutative.

**Q. $f(x)=2x+3$, $g(x)=x^2$ on R. Find $f^{-1}$, $f\circ g$, $g\circ f$.**

**Sol:**
1. One-one: $2a+3=2b+3\Rightarrow a=b$. Onto: for any y, $x=\frac{y-3}{2}$ is real. ∴ f is a bijection.
2. $y=2x+3\Rightarrow x=\frac{y-3}{2}$. **∴ $f^{-1}(x)=\frac{x-3}{2}$**
3. $(f\circ g)(x)=f(x^2)=2x^2+3$
4. $(g\circ f)(x)=g(2x+3)=(2x+3)^2=4x^2+12x+9$
5. At x = 1 we get 5 and 25. ∴ $f\circ g\ne g\circ f$.

**Q. Find the inverse of (i) $5x+4$ (ii) $\frac{2x+3}{5}$.**

**Sol:**
1. $y=5x+4\Rightarrow x=\frac{y-4}{5}$. **∴ $f^{-1}(x)=\frac{x-4}{5}$**
2. $y=\frac{2x+3}{5}\Rightarrow 5y=2x+3\Rightarrow x=\frac{5y-3}{2}$. **∴ $f^{-1}(x)=\frac{5x-3}{2}$**

**Q. $f=\{(1,a),(2,c),(3,b),(4,a)\}$, $g=\{(a,x),(b,x),(c,y),(d,y)\}$. Find $g\circ f$.**

**Sol:** $1\to a\to x$, $2\to c\to y$, $3\to b\to x$, $4\to a\to x$. **∴ $g\circ f=\{(1,x),(2,y),(3,x),(4,x)\}$**

**Q. $f(a)=a-1$, $g(b)=b^2$. Find all the compositions.**

**Sol:** $g\circ f=(a-1)^2$, $\;f\circ g=b^2-1$, $\;f\circ f=a-2$, $\;g\circ g=b^4$.

**Q. $f(x)=ax+b$, $g(x)=1-x+x^2$ and $(g\circ f)(x)=9x^2-9x+3$. Find a, b.**

**Sol:**
1. $g(ax+b)=1-(ax+b)+(ax+b)^2=a^2x^2+(2ab-a)x+(b^2-b+1)$
2. Comparing $x^2$: $a^2=9\Rightarrow a=\pm3$
3. Comparing x: $2ab-a=-9$
4. If a = 3: $6b-3=-9\Rightarrow b=-1$. If a = −3: $-6b+3=-9\Rightarrow b=2$.
5. Constant: $b^2-b+1=3$ for both b = −1 and b = 2.

**∴ (a, b) = (3, −1) or (−3, 2)**

### Recursive functions

**Def:** A function is **primitive recursive** if it is got from the initial functions by **composition** and **recursion**.

Initial functions: zero $Z(x)=0$, successor $S(x)=x+1$, projection $U_i^n(x_1,\dots,x_n)=x_i$.

Recursion: $f(x,0)=g(x)$ and $f(x,y+1)=h(x,y,f(x,y))$.

Ex: addition: $add(x,0)=x$, $add(x,y+1)=S(add(x,y))$.

### Algebraic system, semigroup, monoid

<img src="images/dm/u2_group_ladder.png" alt="From algebraic system to abelian group" width="380">

*Fig: From algebraic system to abelian group*

**Definition:** An algebraic system is a non-empty set with one or more binary operations. A semigroup is an algebraic system with closure and associativity; a monoid is a semigroup with an identity element.

**Binary operation:** a function $*:S\times S\to S$. **Algebraic system (structure):** a set with one or more binary operations, $(S,*)$.

Properties:
1. **Closure:** $a*b\in S$ for all a, b in S
2. **Associative:** $(a*b)*c=a*(b*c)$
3. **Identity:** there is e such that $a*e=e*a=a$
4. **Inverse:** for each a there is $a^{-1}$ such that $a*a^{-1}=a^{-1}*a=e$
5. **Commutative:** $a*b=b*a$

| Structure | Properties |
|---|---|
| Semigroup | 1, 2 |
| Monoid | 1, 2, 3 |
| Group | 1, 2, 3, 4 |
| Abelian group | 1, 2, 3, 4, 5 |

**Q. Show that $(\mathbb Z,+)$ is a monoid.**

**Sol:**
1. Closure: sum of two integers is an integer.
2. Associative: $(a+b)+c=a+(b+c)$. ∴ semigroup.
3. Identity: $a+0=0+a=a$, and $0\in\mathbb Z$. ∴ **monoid**. (Inverse −a also exists, so it is also an abelian group.)

### Group and abelian group (imp)

**Def:** A set G with a binary operation is a **group** if it satisfies **closure, associative, identity and inverse**. If it is also **commutative** it is an **abelian group**.

**Q. Show that $G=\{1,-1,i,-i\}$ is an abelian group under multiplication.**

**Sol:** Composition table:

| × | 1 | −1 | i | −i |
|---|---|---|---|---|
| 1 | 1 | −1 | i | −i |
| −1 | −1 | 1 | −i | i |
| i | i | −i | −1 | 1 |
| −i | −i | i | 1 | −1 |

1. Closure: all the products are in G.
2. Associative: multiplication of complex numbers is associative.
3. Identity: e = 1.
4. Inverse: $1\to1$, $-1\to-1$, $i\to-i$, $-i\to i$.
5. Commutative: the table is symmetric about the diagonal.

**∴ G is an abelian group.**

**Q. Show that $\{0,1,2,3,4,5\}$ is an abelian group under $+_6$.**

**Sol:**

| $+_6$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 0 | 0 | 1 | 2 | 3 | 4 | 5 |
| 1 | 1 | 2 | 3 | 4 | 5 | 0 |
| 2 | 2 | 3 | 4 | 5 | 0 | 1 |
| 3 | 3 | 4 | 5 | 0 | 1 | 2 |
| 4 | 4 | 5 | 0 | 1 | 2 | 3 |
| 5 | 5 | 0 | 1 | 2 | 3 | 4 |

Closure and associative hold. Identity = 0. Inverses of 0, 1, 2, 3, 4, 5 are 0, 5, 4, 3, 2, 1. The table is symmetric. **∴ abelian group.**

Not groups: $\{1,2,3,4,5\}$ under $+_6$, as $1+_65=0$ is not in the set. $(\mathbb N,\times)$, as inverse of 2 is $\frac12$ which is not in N (it is a monoid).

**Q. Show that $G=\{2,4,6,8\}$ is a group under multiplication modulo 10.**

**Sol:**

| $\times_{10}$ | 2 | 4 | 6 | 8 |
|---|---|---|---|---|
| 2 | 4 | 8 | 2 | 6 |
| 4 | 8 | 6 | 4 | 2 |
| 6 | 2 | 4 | 6 | 8 |
| 8 | 6 | 2 | 8 | 4 |

Closure and associative hold. Identity = **6** (row of 6 is same as the heading). Inverses: $2\to8$, $8\to2$, $4\to4$, $6\to6$. **∴ group.** $H=\{4,6\}$ is its subgroup.

**Q. Show that $(\mathbb Z,\circ)$, $a\circ b=a+b-2$ is an abelian group. (imp)**

**Sol:**
1. Closure: $a+b-2$ is an integer.
2. Associative: $(a\circ b)\circ c=(a+b-2)+c-2=a+b+c-4$ and $a\circ(b\circ c)=a+(b+c-2)-2=a+b+c-4$.
3. Identity: $a\circ e=a\Rightarrow a+e-2=a\Rightarrow e=2$.
4. Inverse: $a\circ b=2\Rightarrow a+b-2=2\Rightarrow b=4-a$, which is in Z.
5. Commutative: $a+b-2=b+a-2$.

**∴ it is an abelian group, e = 2, $a^{-1}=4-a$.**

**Q. $a\circ b=a+b-ab$. Find the identity and inverse.**

**Sol:**
1. Identity: $a+e-ae=a\Rightarrow e(1-a)=0\Rightarrow e=0$.
2. Inverse: $a+b-ab=0\Rightarrow b(1-a)=-a\Rightarrow b=\frac{a}{a-1}$, so $a\ne1$.

**∴ it is an abelian group on $\mathbb R-\{1\}$.**

Note: it is not a group on Z, as 1 has no inverse and $\frac{a}{a-1}$ is not always an integer.

### Subgroup, homomorphism, isomorphism

**Definition:** A subgroup is a subset of a group that is a group under the same operation. A homomorphism is a function between groups that preserves the operation; a bijective homomorphism is an isomorphism.

- **Subgroup:** a non-empty subset H of G which is itself a group under the same operation.
- **Test:** H is a subgroup iff $a,b\in H\Rightarrow ab^{-1}\in H$.
- **Lagrange's theorem:** order of subgroup H divides order of the finite group G.
- **Homomorphism:** $f:(G,*)\to(G',\circ)$ with $f(a*b)=f(a)\circ f(b)$.
- **Isomorphism:** a homomorphism which is bijective. Ex: $f(x)=e^x$ from $(\mathbb R,+)$ to $(\mathbb R^+,\times)$, as $e^{x+y}=e^x\cdot e^y$.

**Q. Prove that the intersection of two subgroups is a subgroup.**

**Sol:** Let $H_1,H_2$ be subgroups of G.

1. e is in both, so $H_1\cap H_2$ is not empty.
2. Let $a,b\in H_1\cap H_2$. Then $a,b\in H_1$ and $a,b\in H_2$.
3. Since both are subgroups, $ab^{-1}\in H_1$ and $ab^{-1}\in H_2$.
4. ∴ $ab^{-1}\in H_1\cap H_2$.

Hence $H_1\cap H_2$ is a subgroup of G.

#### 2-mark questions

- Define set and power set. Ans: Well defined collection of distinct objects; set of all subsets, with $2^n$ elements.
- Singleton and null set? Ans: Set with one element; set with no elements.
- Equivalence relation? Ans: Relation which is reflexive, symmetric and transitive.
- Partition? Ans: Division of a set into non-empty disjoint subsets whose union is the set.
- POSET? Ans: Set with a reflexive, antisymmetric and transitive relation.
- Lattice? Ans: POSET where every pair has lub and glb.
- Transitive closure? Ans: Smallest transitive relation containing R, $R\cup R^2\cup\dots\cup R^n$.
- Bijective function? Ans: One-one and onto; only this has an inverse.
- Semigroup and monoid? Ans: Closure and associative; semigroup with identity.
- Homomorphism and isomorphism? Ans: $f(a*b)=f(a)\circ f(b)$; homomorphism which is bijective.
- Symmetric and antisymmetric? Ans: $(a,b)\Rightarrow(b,a)$; $(a,b),(b,a)\Rightarrow a=b$.

---

## Unit 3 - Elementary Combinatorics

### Sum rule and product rule

**Definition:** The sum and product rules are the two basic counting principles: "or" means add the ways, "and" means multiply the ways.

**Sum rule:** If a task $T_1$ can be done in $n_1$ ways and $T_2$ in $n_2$ ways, and both cannot be done together, then $T_1$ **or** $T_2$ can be done in $n_1+n_2$ ways.

**Product rule:** If $T_1$ can be done in $n_1$ ways and after it $T_2$ in $n_2$ ways, then $T_1$ **and** $T_2$ can be done in $n_1\times n_2$ ways.

Ex (sum rule):
- 16 boys and 18 girls, one CR is to be selected: $16+18=34$ ways. (9 boys and 10 girls: 19 ways.)
- One book out of 12, 10, 16 and 11 books of four subjects: $12+10+16+11=49$ ways.
- Number less than 10 which is prime or even: primes 2, 3, 5, 7 and evens 2, 4, 6, 8. 2 is common. ∴ $4+4-1=7$.

Ex (product rule):
- 3 shirts and 5 ties: $3\times5=15$ ways.
- 20 couples, one man and one woman who are not a couple: $20\times19=380$ ways.
- Password of 1 letter and 4 digits: with repetition $26\times10^4$; without repetition $26\times10\times9\times8\times7$.

**Q. A code has 4 symbols: first 2 are letters and next 2 are digits. How many codes?**

**Sol:**
1. Without repetition: $26\times25\times10\times9=$ **58500**
2. With repetition: $26\times26\times10\times10=$ **67600**

### Permutations and combinations

<img src="images/dm/u3_perm_tree.png" alt="Choosing 2 letters from KMITA" width="380">

*Fig: Choosing 2 letters from KMITA*

**Definition:** A permutation is an arrangement of objects where order matters; a combination is a selection of objects where order does not matter.

**Permutation:** arrangement of objects, **order is important**.

> ${}^nP_r=\frac{n!}{(n-r)!}$

**Combination:** selection of objects, **order is not important**.

> ${}^nC_r=\frac{n!}{r!\,(n-r)!}$

- ${}^nC_r={}^nC_{n-r}$
- Circular permutations of n objects $=(n-1)!$. Ex: 10 persons around a table: $9!$ ways.

Ex: 2 letters from KMITA: ${}^5P_2=20$, ${}^5C_2=10$. 4 letters from FLOWER: ${}^6P_4=360$.

**Q. In how many ways can 6 boys and 6 girls sit in a row (i) without condition (ii) alternately?**

**Sol:**
1. 12 persons in a row: **$12!$**
2. Boys in $6!$ ways, girls in $6!$ ways, and first place is a boy or a girl (2 ways).

$2\times6!\times6!=2\times720\times720$ **= 1036800**

### Permutations with repetition (words)

**Definition:** When objects may be repeated or some objects are alike, the number of arrangements is found by the formulas below.

If any object can be repeated: $n^r$ ways.

If there are $n_1$ objects of one kind, $n_2$ of second kind and so on (constrained repetition):

> $\frac{n!}{n_1!\;n_2!\cdots n_k!}$

**Q. Number of arrangements of the letters of SUCCESS, DIFFICULT, MISSISSIPPI. (imp)**

**Sol:**
1. SUCCESS: n = 7, S = 3, C = 2. $\frac{7!}{3!\,2!}=$ **420**
2. DIFFICULT: n = 9, F = 2, I = 2. $\frac{9!}{2!\,2!}=$ **90720**
3. MISSISSIPPI: n = 11, I = 4, S = 4, P = 2. $\frac{11!}{4!\,4!\,2!}=\frac{39916800}{1152}=$ **34650**

**Q. MASSASAUGA: (i) all arrangements (ii) all A together (iii) beginning with S.**

**Sol:** n = 10, A = 4, S = 3, M, U, G = 1 each.

1. All: $\frac{10!}{4!\,3!}=$ **25200**
2. All four A's as one letter: 7 letters with S = 3. $\frac{7!}{3!}=$ **840**
3. S is fixed first: 9 letters left with A = 4, S = 2. $\frac{9!}{4!\,2!}=$ **7560**

### Combinations with repetition (identical objects) (imp)

<img src="images/dm/u3_stars_bars.png" alt="Stars and bars method" width="380">

*Fig: Stars and bars method*

**Definition:** Selecting r objects from n kinds where any kind can be chosen any number of times is called combination with repetition. It is also the number of ways to distribute r identical objects into n distinct boxes.

Number of ways to select r objects from n kinds with repetition:

> ${}^{n+r-1}C_r$

This is same as:
- number of ways to distribute **r identical objects** among **n containers**
- number of **non-negative integer solutions** of $x_1+x_2+\dots+x_n=r$

If **each must get at least one**, give one to each first and distribute the remaining.

**Q. Find the number of solutions of (i) $x_1+x_2+x_3+x_4+x_5=8$, $x_i\ge0$ (ii) $x_1+x_2+x_3=10$, $x_i\ge0$ (iii) $x_1+x_2+x_3=10$, $x_i\ge1$.**

**Sol:**
1. n = 5, r = 8: ${}^{5+8-1}C_8={}^{12}C_8=$ **495**
2. n = 3, r = 10: ${}^{12}C_{10}={}^{12}C_2=$ **66**
3. Put $y_i=x_i-1$, then $y_1+y_2+y_3=7$. n = 3, r = 7: ${}^9C_7=$ **36**

**Q. In how many ways can 10 identical marbles be put in 6 containers?**

**Sol:** n = 6, r = 10: ${}^{15}C_{10}=$ **3003**

**Q. In how many ways can 12 pencils be given to 5 students so that each gets at least one?**

**Sol:** Give one to each. Remaining $12-5=7$. n = 5, r = 7: ${}^{11}C_7=$ **330**

**Q. In how many ways can 7 apples and 6 oranges be given to 4 children so that each gets at least one apple?**

**Sol:**
1. Apples: give one to each, remaining 3. ${}^{4+3-1}C_3={}^6C_3=20$
2. Oranges: ${}^{4+6-1}C_6={}^9C_6=84$
3. By product rule: $20\times84=$ **1680**

### Binomial theorem

<img src="images/dm/u3_pascal.png" alt="Pascal's triangle" width="380">

*Fig: Pascal's triangle*

**Definition:** The binomial theorem gives the expansion of $(x+y)^n$ for a positive integer n in terms of binomial coefficients ${}^nC_r$.

> $(x+y)^n=\sum_{r=0}^{n}{}^nC_r\,x^r\,y^{n-r}$

- ${}^nC_r$ is called the **binomial coefficient**.
- Pascal's identity: ${}^nC_r={}^{n-1}C_{r-1}+{}^{n-1}C_r$
- Sum of binomial coefficients: $\sum{}^nC_r=2^n$

**Q. Coefficient of (i) $x^9y^3$ in $(x+2y)^{12}$ (ii) $x^5y^2$ in $(2x-3y)^7$ (iii) $x^3y^2$ in $(2x-y)^5$. (imp)**

**Sol:**
1. ${}^{12}C_9\,x^9(2y)^3$: $220\times8=$ **1760**
2. ${}^7C_5\,(2x)^5(-3y)^2$: $21\times32\times9=$ **6048**
3. ${}^5C_3\,(2x)^3(-y)^2$: $10\times8\times1=$ **80**

**Q. Find the constant term (coefficient of $x^0$) in $\left(3x^2-\frac2x\right)^{15}$.**

**Sol:**
1. General term $={}^{15}C_r\,(3x^2)^r\left(-\frac2x\right)^{15-r}$
2. Power of x: $2r-(15-r)=3r-15=0\Rightarrow r=5$
3. **∴ coefficient $={}^{15}C_5\cdot3^5\cdot2^{10}$**

### Expansions for coefficient problems

> $(1-x)^{-1}=1+x+x^2+x^3+\dots$

> $(1+x)^{-1}=1-x+x^2-x^3+\dots$

> $(1-x)^{-2}=1+2x+3x^2+4x^3+\dots$

> $(1+x)^{-2}=1-2x+3x^2-4x^3+\dots$

> $(1-x)^{-n}=\sum_{r=0}^{\infty}{}^{n+r-1}C_r\,x^r$

### Multinomial theorem (imp)

**Definition:** The multinomial theorem gives the expansion of $(x_1+x_2+\dots+x_k)^n$; the coefficient of each term is a multinomial coefficient.

Coefficient of $x_1^{n_1}x_2^{n_2}\cdots x_k^{n_k}$ in $(x_1+x_2+\dots+x_k)^n$ is

> $\frac{n!}{n_1!\;n_2!\cdots n_k!}$

where $n_1+n_2+\dots+n_k=n$.

**Q. Coefficient of $x^2y^3z$ in $(x+y+z)^6$.**

**Sol:** $\frac{6!}{2!\,3!\,1!}=\frac{720}{12}=$ **60**

**Q. Coefficient of $xyz^2$ in $(2x-y-z)^4$.**

**Sol:** $\frac{4!}{1!\,1!\,2!}(2)^1(-1)^1(-1)^2=12\times2\times(-1)\times1=$ **−24**

**Q. Coefficient of $x^3y^3z^2$ in $(2x-3y+5z)^8$.**

**Sol:** $\frac{8!}{3!\,3!\,2!}(2)^3(-3)^3(5)^2=560\times8\times(-27)\times25=$ **−3024000**

**Q. Coefficient of $x^{11}y^4z^2$ in $(2x^3-3xy^2+z^2)^6$.**

**Sol:**
1. General term $=\frac{6!}{n_1!\,n_2!\,n_3!}(2x^3)^{n_1}(-3xy^2)^{n_2}(z^2)^{n_3}$
2. z: $2n_3=2\Rightarrow n_3=1$. y: $2n_2=4\Rightarrow n_2=2$. x: $3n_1+n_2=11\Rightarrow n_1=3$.
3. Sum: $3+2+1=6=n$.
4. Coefficient $=\frac{6!}{3!\,2!\,1!}(2)^3(-3)^2=60\times8\times9=$ **4320**

**Q. Coefficient of $a^2b^3c^2d^5$ in $(a+2b-3c+2d+5)^{16}$.**

**Sol:**
1. Powers: $2+3+2+5=12$, so 5 has power $16-12=4$.
2. Coefficient $=\frac{16!}{2!\,3!\,2!\,5!\,4!}(1)^2(2)^3(-3)^2(2)^5(5)^4$
3. $=302702400\times8\times9\times32\times625=$ **435891456000000**

### Inclusion-exclusion principle (imp)

<img src="images/dm/u3_venn.png" alt="Numbers 1 to 100 divisible by 2, 3 or 5" width="380">

*Fig: Numbers 1 to 100 divisible by 2, 3 or 5*

**Definition:** The inclusion-exclusion principle counts the number of elements in the union of overlapping sets.

It is used to count the union of overlapping sets: add singles, subtract pairs, add triples.

> $n(A\cup B)=n(A)+n(B)-n(A\cap B)$

> $n(A\cup B\cup C)=n(A)+n(B)+n(C)-n(A\cap B)-n(B\cap C)-n(A\cap C)+n(A\cap B\cap C)$

- None of them: $n(\overline{A\cup B\cup C})=n-n(A\cup B\cup C)$
- A or B but not C: $n((A\cup B)\cap C^c)=n(A\cup B\cup C)-n(C)$
- General form: $\sum|A_i|-\sum|A_i\cap A_j|+\dots+(-1)^{n-1}|A_1\cap\dots\cap A_n|$

**Q. How many numbers from 1 to 250 are divisible by (i) 3 or 5 (ii) 3, 5 or 7 (iii) 3 or 5 but not 7 (iv) none of 3, 5, 7?**

**Sol:** Let A, B, C be the sets of numbers divisible by 3, 5, 7. ($\lfloor\ \rfloor$ means take only the integer part.)

1. $n(A)=\left\lfloor\frac{250}{3}\right\rfloor=83$, $n(B)=\left\lfloor\frac{250}{5}\right\rfloor=50$, $n(C)=\left\lfloor\frac{250}{7}\right\rfloor=35$
2. $n(A\cap B)=\left\lfloor\frac{250}{15}\right\rfloor=16$, $n(A\cap C)=\left\lfloor\frac{250}{21}\right\rfloor=11$, $n(B\cap C)=\left\lfloor\frac{250}{35}\right\rfloor=7$
3. $n(A\cap B\cap C)=\left\lfloor\frac{250}{105}\right\rfloor=2$

(i) $n(A\cup B)=83+50-16=$ **117**

(ii) $n(A\cup B\cup C)=83+50+35-16-11-7+2=$ **136**

(iii) $136-35=$ **101**

(iv) $250-136=$ **114**

**Q. How many numbers from 1 to 100 are divisible by 2, 3 or 5?**

**Sol:**
1. $n(A)=50$, $n(B)=33$, $n(C)=20$
2. $n(A\cap B)=16$, $n(A\cap C)=10$, $n(B\cap C)=6$, $n(A\cap B\cap C)=3$
3. $n(A\cup B\cup C)=103-32+3=$ **74**. None of them $=100-74=$ **26**.

**Q. Out of 100 programmers, 45 know Java, 30 know C, 20 know Python, 5 know Java and C, 6 know C and Python, 1 knows Java and Python, 1 knows all. How many know none?**

**Sol:**
1. $n(J\cup C\cup P)=45+30+20-5-6-1+1=84$
2. None $=100-84=$ **16**

**Derangement:** arrangement in which no object is in its own place.

> $D_n=n!\left(1-\frac1{1!}+\frac1{2!}-\frac1{3!}+\dots+\frac{(-1)^n}{n!}\right)$

Ex: $D_4=24\left(1-1+\frac12-\frac16+\frac1{24}\right)=12-4+1=9$.

### Pigeonhole principle (imp)

<img src="images/dm/u3_pigeonhole.png" alt="Pigeonhole principle" width="380">

*Fig: Pigeonhole principle*

**Definition:** The pigeonhole principle says that if more objects are placed in fewer boxes, some box must contain more than one object.

**Statement:** If $n+1$ or more pigeons are put in n holes, then **at least one hole** has **two or more** pigeons.

**Generalised:** If n pigeons are put in m holes, then at least one hole has at least this many pigeons:

> $\left\lceil\frac nm\right\rceil$

Ex:
- 29 persons, 7 days: at least $\lceil29/7\rceil=5$ persons are born on the same day of the week.
- 26 students, 6 cars: at least one car has $\lceil26/6\rceil=5$ students.
- 13 people: 2 have the same birth month. 100 people: $\lceil100/12\rceil=9$ have the same birth month.

**Q. There are 6 grades. What is the minimum number of students so that at least 7 get the same grade?**

**Sol:** In the worst case each grade has only 6 students, that is $6\times6=36$. One more student makes it 7. **∴ 36 + 1 = 37 students**

**Q. Show that any 5 numbers chosen from 1 to 8 contain two whose sum is 9.**

**Sol:**
1. Holes: pairs with sum 9 are {1, 8}, {2, 7}, {3, 6}, {4, 5}, that is 4 holes.
2. Pigeons: the 5 chosen numbers.
3. 5 > 4, ∴ by pigeonhole principle two numbers are in the same pair, and their sum is 9. Hence proved.

#### 2-mark questions

- Sum rule and product rule? Ans: OR (not together), add; AND (one after another), multiply.
- Permutation and combination? Ans: Arrangement, $\frac{n!}{(n-r)!}$; selection, $\frac{n!}{r!(n-r)!}$.
- r objects from n kinds with repetition? Ans: ${}^{n+r-1}C_r$.
- Arrangements of BANANA? Ans: $\frac{6!}{3!\,2!}=60$.
- State binomial theorem. Ans: $(x+y)^n=\sum{}^nC_r\,x^ry^{n-r}$.
- State multinomial theorem. Ans: Coefficient of $x_1^{n_1}\cdots x_k^{n_k}$ is $\frac{n!}{n_1!\cdots n_k!}$.
- Pigeonhole principle? Ans: n + 1 objects in n boxes, then a box has at least 2.
- $D_4$? Ans: 9.

---

## Unit 4 - Recurrence Relations

### Recurrence relation

**Def:** A function which **recursively generates a sequence**, where the next term is a function of the **preceding terms**, is called a recurrence relation.

Ex:
- 0, 1, 1, 2, 3, 5, …: $a_n=a_{n-1}+a_{n-2}$ (Fibonacci)
- 1, 2, 4, 8, …: $a_n=2a_{n-1}$
- 1, 3, 5, 7, …: $a_n=a_{n-1}+2$
- 3, 7, 11, 15, …: $a_n=a_{n-1}+4$

**Initial conditions:** the first few terms (like $a_0,a_1$) which fix the sequence.

### Linear recurrence relation with constant coefficients

**Definition:** A recurrence relation is an equation that gives $a_n$ in terms of earlier terms $a_{n-1}, a_{n-2},\ldots$. It is linear with constant coefficients if each $a$ term has power 1 and the coefficients are constants.

> $c_0a_n+c_1a_{n-1}+c_2a_{n-2}+\dots+c_ka_{n-k}=f(n)$

where $c_0,c_1,\dots,c_k$ are constants.

- If $f(n)=0$ it is **homogeneous**. Ex: $a_n-5a_{n-1}+6a_{n-2}=0$
- If $f(n)\ne0$ it is **non-homogeneous**. Ex: $a_n-5a_{n-1}+6a_{n-2}=4^n$

### Order and degree (imp)

**Definition:** Order and degree describe a recurrence relation: order tells how many previous terms are involved, degree tells the highest power of the terms.

**Order:** difference between the **highest and lowest subscripts** of a.

> $\text{Order}=\text{highest subscript}-\text{lowest subscript}$

**Degree:** **highest power** of the $a_n$ terms (if the terms are multiplied, add their powers).

**Q. Find the order and degree.**

**Sol:**

| Recurrence relation | Order | Degree |
|---|---|---|
| $2a_n+5a_{n-1}+9a_{n-4}=2^n$ | $n-(n-4)=4$ | 1 |
| $2a_n\cdot3a_{n-1}+5a_{n-4}=0$ | $n-(n-4)=4$ | 2 |
| $a_{n-1}\cdot a_{n-2}=0$ | $(n-1)-(n-2)=1$ | 2 |
| $a_n=a_{n-1}+a_{n-3}$ | $n-(n-3)=3$ | 1 |

First one is non-homogeneous ($f(n)=2^n$). Others are homogeneous.

**Methods of solving a recurrence relation:**
1. Substitution method
2. Characteristic roots method
3. Generating function method

### Substitution method

**Definition:** In the substitution (iteration) method the recurrence relation is substituted in itself again and again till a pattern is seen, and then the initial condition is used.

Substitute the relation in itself again and again, find the pattern, then use the initial condition.

**Q. Solve $H_n=2H_{n-1}+1$, $H_1=1$ (Tower of Hanoi).**

<img src="images/dm/u4_hanoi.png" alt="Tower of Hanoi recurrence" width="380">

*Fig: Tower of Hanoi recurrence*

**Sol:**
1. $H_n=2H_{n-1}+1$
2. $=2(2H_{n-2}+1)+1=2^2H_{n-2}+2+1$
3. $=2^3H_{n-3}+2^2+2+1$
4. Continuing, $H_n=2^{n-1}H_1+2^{n-2}+\dots+2+1$
5. $=2^{n-1}+2^{n-2}+\dots+2+1=\frac{2^n-1}{2-1}$ (sum of G.P.)

**∴ $H_n=2^n-1$**

### Solving recurrence relation by characteristic roots (imp)

<img src="images/dm/u4_char_roots_r.png" alt="Solving by characteristic roots" width="380">

*Fig: Solving by characteristic roots*

**Definition:** A homogeneous linear recurrence relation with constant coefficients is solved by putting $a_n=r^n$; the roots of the resulting characteristic equation give the general solution.

**Working rule:**

Step 1: Bring all the terms to one side and put $a_n=r^n$.

Step 2: Divide by the lowest power of r. We get the **characteristic (auxiliary) equation**.

Step 3: Solve it and find the **roots** $r_1,r_2,r_3,\dots$

Step 4: Write the general solution and find $b_1,b_2,\dots$ from the initial conditions.

| Case | Roots | General solution |
|---|---|---|
| (i) | distinct $r_1,r_2,r_3$ | $a_n=b_1r_1^n+b_2r_2^n+b_3r_3^n$ |
| (ii) | equal $r,r$ | $a_n=(b_1+nb_2)\,r^n$ |
| | equal $r,r,r$ | $a_n=(b_1+nb_2+n^2b_3)\,r^n$ |
| (iii) | $r_1,r_2,r_2$ | $a_n=b_1r_1^n+(b_2+nb_3)\,r_2^n$ |
| (iv) | complex $p\pm iq$ | $a_n=r^n[b_1\cos n\theta+b_2\sin n\theta]$ |

In case (iv): $r=\sqrt{p^2+q^2}$ and $\theta=\tan^{-1}\frac qp$ (for p > 0).

#### Distinct roots

**Q. Solve $a_n=a_{n-1}+2a_{n-2}$, $n\ge2$, $a_0=0$, $a_1=1$.**

**Sol:**
1. Given $a_n-a_{n-1}-2a_{n-2}=0$. Put $a_n=r^n$.
2. $r^n-r^{n-1}-2r^{n-2}=0$. Dividing by $r^{n-2}$: $r^2-r-2=0$
3. $(r-2)(r+1)=0\Rightarrow r=2,-1$ (distinct)
4. General solution: $a_n=b_1(2)^n+b_2(-1)^n$
5. $a_0=0$: $b_1+b_2=0$
6. $a_1=1$: $2b_1-b_2=1$
7. Adding: $3b_1=1\Rightarrow b_1=\frac13$, $b_2=-\frac13$

**∴ $a_n=\frac13\left[2^n-(-1)^n\right]$**

**Q. Solve $a_n+a_{n-1}-6a_{n-2}=0$, $a_0=-1$, $a_1=8$.**

**Sol:**
1. $r^2+r-6=0\Rightarrow(r+3)(r-2)=0\Rightarrow r=2,-3$
2. $a_n=b_1(2)^n+b_2(-3)^n$
3. $a_0=-1$: $b_1+b_2=-1$. $a_1=8$: $2b_1-3b_2=8$
4. Solving, $b_1=1$, $b_2=-2$

**∴ $a_n=2^n-2(-3)^n$**

Check: $a_2=-a_1+6a_0=-8-6=-14$ and the formula gives $4-18=-14$.

#### Equal roots

**Q. Solve $a_n=4(a_{n-1}-a_{n-2})$, $a_0=1$, $a_1=1$. (imp)**

**Sol:**
1. $a_n-4a_{n-1}+4a_{n-2}=0$
2. $r^2-4r+4=0\Rightarrow(r-2)^2=0\Rightarrow r=2,2$ (equal)
3. $a_n=(b_1+nb_2)\,2^n$
4. $a_0=1$: $b_1=1$
5. $a_1=1$: $(b_1+b_2)\,2=1\Rightarrow b_2=-\frac12$

**∴ $a_n=\left(1-\frac n2\right)2^n$**

**Q. Solve $a_n=6a_{n-1}-9a_{n-2}$, $a_0=1$, $a_1=6$.**

**Sol:**
1. $r^2-6r+9=0\Rightarrow(r-3)^2=0\Rightarrow r=3,3$
2. $a_n=(b_1+nb_2)\,3^n$
3. $a_0=1$: $b_1=1$. $a_1=6$: $(1+b_2)\,3=6\Rightarrow b_2=1$

**∴ $a_n=(1+n)\,3^n$**

#### Third order

**Q. Solve $a_n=-a_{n-1}+4a_{n-2}+4a_{n-3}$, $a_0=8$, $a_1=6$, $a_2=26$. (imp)**

**Sol:**
1. $a_n+a_{n-1}-4a_{n-2}-4a_{n-3}=0$. Put $a_n=r^n$ and divide by $r^{n-3}$.
2. $r^3+r^2-4r-4=0$
3. $r^2(r+1)-4(r+1)=0\Rightarrow(r+1)(r^2-4)=0$
4. $r=-1,2,-2$ (distinct)
5. $a_n=b_1(2)^n+b_2(-2)^n+b_3(-1)^n$
6. $a_0=8$: $b_1+b_2+b_3=8$ … (1)
7. $a_1=6$: $2b_1-2b_2-b_3=6$ … (2)
8. $a_2=26$: $4b_1+4b_2+b_3=26$ … (3)
9. (3) − (1): $3b_1+3b_2=18\Rightarrow b_1+b_2=6$. From (1), $b_3=2$.
10. From (2): $2b_1-2b_2=8\Rightarrow b_1-b_2=4$. So $b_1=5$, $b_2=1$.

**∴ $a_n=5(2)^n+(-2)^n+2(-1)^n$**

**Q. Solve $a_n-8a_{n-1}+21a_{n-2}-18a_{n-3}=0$.**

**Sol:**
1. $r^3-8r^2+21r-18=0$
2. Put r = 2: $8-32+42-18=0$. ∴ r = 2 is a root.
3. Dividing by (r − 2): $r^2-6r+9=0\Rightarrow r=3,3$
4. Roots are 2, 3, 3.

**∴ $a_n=b_1(2)^n+(b_2+nb_3)(3)^n$**

#### Complex roots

**Q. Solve $a_n=2a_{n-1}-2a_{n-2}$, $a_0=-1$, $a_1=2$.**

**Sol:**
1. $r^2-2r+2=0$
2. $r=\frac{2\pm\sqrt{4-8}}{2}=\frac{2\pm2i}{2}=1\pm i$. So p = 1, q = 1.
3. $r=\sqrt{1^2+1^2}=\sqrt2$, $\;\theta=\tan^{-1}(1)=\frac\pi4$
4. $a_n=(\sqrt2)^n\left[b_1\cos\frac{n\pi}4+b_2\sin\frac{n\pi}4\right]$
5. $a_0=-1$: $b_1=-1$
6. $a_1=2$: $\sqrt2\left[b_1\cdot\frac1{\sqrt2}+b_2\cdot\frac1{\sqrt2}\right]=2\Rightarrow b_1+b_2=2\Rightarrow b_2=3$

**∴ $a_n=(\sqrt2)^n\left[3\sin\frac{n\pi}4-\cos\frac{n\pi}4\right]$**

### Generating function of a sequence (imp)

**Def:** For the sequence $a_0,a_1,a_2,a_3,\dots$ the function

> $f(x)=a_0+a_1x+a_2x^2+a_3x^3+\dots=\sum_{n=0}^{\infty}a_nx^n$

is called its **generating function**. Exponential generating function is $\sum a_n\frac{x^n}{n!}$.

Expansions to remember:

> $(1-x)^{-1}=1+x+x^2+x^3+\dots$

> $(1+x)^{-1}=1-x+x^2-x^3+\dots$

> $(1-x)^{-2}=1+2x+3x^2+4x^3+\dots$

> $(1+x)^{-2}=1-2x+3x^2-4x^3+\dots$

> $(1-ax)^{-1}=1+ax+a^2x^2+a^3x^3+\dots$

**Q. Find the generating functions of the following sequences.**

**(i) 1, 1, 1, 1, …**

$f(x)=1+x+x^2+x^3+\dots$ **∴ $f(x)=(1-x)^{-1}=\frac1{1-x}$**

**(ii) 1, −1, 1, −1, …**

$f(x)=1-x+x^2-x^3+\dots$ **∴ $f(x)=(1+x)^{-1}$**

**(iii) 1, 2, 3, 4, 5, …**

$f(x)=1+2x+3x^2+4x^3+\dots$ **∴ $f(x)=(1-x)^{-2}$**

**(iv) 0, 1, 2, 3, 4, …**

$f(x)=0+x+2x^2+3x^3+4x^4+\dots$

$=x(1+2x+3x^2+4x^3+\dots)$ **∴ $f(x)=x(1-x)^{-2}=\frac{x}{(1-x)^2}$**

**(v) 0, 1, −2, 3, −4, …**

$f(x)=x-2x^2+3x^3-4x^4+\dots$

$=x(1-2x+3x^2-4x^3+\dots)$ **∴ $f(x)=x(1+x)^{-2}$**

**(vi) 1, 1, 0, 1, 1, 1, …**

$f(x)=1+x+0x^2+x^3+x^4+\dots$

$=(1+x+x^2+x^3+\dots)-x^2$ **∴ $f(x)=(1-x)^{-1}-x^2$**

**(vii) $1^2,2^2,3^2,4^2,\dots$ (imp)**

1. We know that $(1-x)^{-2}=1+2x+3x^2+4x^3+\dots$
2. Multiply by x: $\frac{x}{(1-x)^2}=x+2x^2+3x^3+4x^4+\dots$
3. Differentiate R.H.S.: $1+2^2x+3^2x^2+4^2x^3+\dots$ (this is the required sequence)
4. Differentiate L.H.S. by quotient rule: $\frac{(1-x)^2\cdot1-x\cdot2(1-x)(-1)}{(1-x)^4}$
5. $=\frac{(1-x)\left[(1-x)+2x\right]}{(1-x)^4}=\frac{1+x}{(1-x)^3}$

**∴ $f(x)=\frac{1+x}{(1-x)^3}$**

**(viii) $0^2,1^2,2^2,3^2,\dots$**

$f(x)=0+1^2x+2^2x^2+3^2x^3+\dots=x(1^2+2^2x+3^2x^2+\dots)$

**∴ $f(x)=\frac{x(1+x)}{(1-x)^3}$**

**Q. Find the sequences of these generating functions.**

(i) $(3+x)^3=27+27x+9x^2+x^3$. **∴ 27, 27, 9, 1, 0, 0, …**

(ii) $(1+x)^n$. **∴ ${}^nC_0,{}^nC_1,{}^nC_2,\dots,{}^nC_n$**

(iii) $3x^3+e^{2x}=3x^3+1+2x+\frac{4x^2}{2!}+\frac{8x^3}{3!}+\frac{16x^4}{4!}+\dots$

Coefficient of $x^3=3+\frac86=\frac{13}3$. **∴ 1, 2, 2, $\frac{13}3$, $\frac23$, …**

**Functions of sequences:** if f(x), g(x) are the generating functions of $a_n$, $b_n$:

| Operation | Sequence |
|---|---|
| $f(x)+g(x)$ | $a_n+b_n$ |
| $x^kf(x)$ | shifted by k places |
| $x\,f'(x)$ | $n\,a_n$ |
| $f(x)\cdot g(x)$ | $\sum_{k=0}^{n}a_kb_{n-k}$ (convolution) |

### Coefficient problems of generating functions (imp)

> $(1-x)^{-n}=\sum_{r=0}^{\infty}{}^{n+r-1}C_r\,x^r$

**Q. Find the coefficient of $x^{27}$ in $(x^4+x^5+x^6+\dots)^5$.**

**Sol:**
1. $(x^4+x^5+x^6+\dots)^5=\left[x^4(1+x+x^2+\dots)\right]^5$
2. $=\left[x^4(1-x)^{-1}\right]^5=x^{20}(1-x)^{-5}$
3. So we need the coefficient of $x^{27-20}=x^7$ in $(1-x)^{-5}$. n = 5, r = 7.
4. ${}^{5+7-1}C_7={}^{11}C_7=330$

**∴ coefficient = 330**

**Q. Find the coefficient of $x^5$ in $(1-2x)^{-7}$.**

**Sol:** n = 7, r = 5: ${}^{7+5-1}C_5\,(2)^5={}^{11}C_5\times32=462\times32$ **= 14784**

### Solving recurrence relation by generating function (imp)

**Definition:** In this method the recurrence relation is changed into an equation in the generating function $f(x)=\sum a_nx^n$; $f(x)$ is found and the coefficient of $x^n$ gives $a_n$.

#### First order

Let the recurrence relation be

> $a_{n+1}=c\cdot a_n+\phi(n),\quad n\ge0$

Let $f(x)=\sum_{n=0}^{\infty}a_nx^n$ be the generating function of $a_n$, and

> $g(x)=\sum_{n=0}^{\infty}\phi(n)\,x^n$

Then the generating function is

> $f(x)=\frac{a_0+x\,g(x)}{1-c\,x}$

The coefficient of $x^n$ in f(x) gives $a_n$.

**How we get it:**
1. Multiply the relation by $x^{n+1}$ and add for all $n\ge0$.
2. $\sum a_{n+1}x^{n+1}=c\,x\sum a_nx^n+x\sum\phi(n)x^n$
3. $f(x)-a_0=c\,x\,f(x)+x\,g(x)$
4. $f(x)(1-cx)=a_0+x\,g(x)$. Hence the formula.

**Procedure:**
1. Write the relation as $a_{n+1}=c\,a_n+\phi(n)$. Note c, φ(n), $a_0$.
2. Find $g(x)=\sum\phi(n)x^n$ as a closed form.
3. Put in $f(x)=\frac{a_0+x\,g(x)}{1-cx}$.
4. Split by **partial fractions**.
5. Expand and take the coefficient of $x^n$.

**Q. Solve $a_{n+1}-a_n=3^n$, $n\ge0$, with $a_0=1$ using generating function. (imp)**

**Sol:**

Step 1: Given $a_{n+1}=a_n+3^n$. Comparing with $a_{n+1}=c\,a_n+\phi(n)$:

$c=1,\quad\phi(n)=3^n,\quad a_0=1$

Step 2: $g(x)=\sum_{n=0}^{\infty}\phi(n)x^n=\sum_{n=0}^{\infty}3^nx^n$

$=1+3x+(3x)^2+(3x)^3+\dots=(1-3x)^{-1}=\frac1{1-3x}$

Step 3: $f(x)=\frac{a_0+x\,g(x)}{1-cx}=\frac{1+\frac{x}{1-3x}}{1-x}$

$=\frac{\frac{1-3x+x}{1-3x}}{1-x}=\frac{1-2x}{(1-x)(1-3x)}$

Step 4: Partial fractions: $\frac{1-2x}{(1-x)(1-3x)}=\frac{A}{1-x}+\frac{B}{1-3x}$

$1-2x=A(1-3x)+B(1-x)$

Put x = 1: $-1=A(-2)\Rightarrow A=\frac12$

Put $x=\frac13$: $1-\frac23=B\left(1-\frac13\right)\Rightarrow\frac13=\frac23B\Rightarrow B=\frac12$

Step 5: $f(x)=\frac12(1-x)^{-1}+\frac12(1-3x)^{-1}$

$=\frac12\sum_{n=0}^{\infty}x^n+\frac12\sum_{n=0}^{\infty}3^nx^n$

Coefficient of $x^n$ is $\frac12(1)+\frac12(3^n)$

**∴ $a_n=\frac{3^n+1}{2}$**

Check: $a_0=\frac{1+1}2=1$. $a_1=\frac{3+1}2=2$, and from the relation $a_1=a_0+3^0=2$.

**Q. Solve $a_n-3a_{n-1}=n$, $n\ge1$, $a_0=1$ using generating function. (imp)**

**Sol:**

Step 1: Put n = n + 1: $a_{n+1}-3a_n=n+1$, so $a_{n+1}=3a_n+(n+1)$, $n\ge0$.

$c=3,\quad\phi(n)=n+1,\quad a_0=1$

Step 2: $g(x)=\sum(n+1)x^n=1+2x+3x^2+\dots=(1-x)^{-2}=\frac1{(1-x)^2}$

Step 3: $f(x)=\frac{1+\frac{x}{(1-x)^2}}{1-3x}=\frac{(1-x)^2+x}{(1-x)^2(1-3x)}=\frac{1-x+x^2}{(1-x)^2(1-3x)}$

Step 4: $\frac{1-x+x^2}{(1-x)^2(1-3x)}=\frac{A}{1-x}+\frac{B}{(1-x)^2}+\frac{C}{1-3x}$

$1-x+x^2=A(1-x)(1-3x)+B(1-3x)+C(1-x)^2$

Put x = 1: $1=-2B\Rightarrow B=-\frac12$

Put $x=\frac13$: $\frac79=\frac49C\Rightarrow C=\frac74$

Put x = 0: $1=A+B+C\Rightarrow A=1+\frac12-\frac74=-\frac14$

Step 5: $f(x)=-\frac14(1-x)^{-1}-\frac12(1-x)^{-2}+\frac74(1-3x)^{-1}$

Coefficient of $x^n$: $a_n=-\frac14-\frac12(n+1)+\frac74\cdot3^n$

**∴ $a_n=\frac{7\cdot3^n-2n-3}{4}$**

Check: $a_1=\frac{21-2-3}4=4$, and from the relation $a_1=3(1)+1=4$.

#### Second order

Here we use:

> $\sum_{n=2}^{\infty}a_nx^n=f(x)-a_0-a_1x$

> $\sum_{n=2}^{\infty}a_{n-1}x^n=x\,[f(x)-a_0]$

> $\sum_{n=2}^{\infty}a_{n-2}x^n=x^2f(x)$

**Q. Solve $a_n-5a_{n-1}+6a_{n-2}=0$, $n\ge2$, $a_0=2$, $a_1=5$ using generating function.**

**Sol:**
1. Multiply by $x^n$ and add from n = 2: $\sum a_nx^n-5\sum a_{n-1}x^n+6\sum a_{n-2}x^n=0$
2. $[f(x)-2-5x]-5x[f(x)-2]+6x^2f(x)=0$
3. $f(x)(1-5x+6x^2)=2+5x-10x=2-5x$
4. $f(x)=\frac{2-5x}{(1-2x)(1-3x)}=\frac A{1-2x}+\frac B{1-3x}$
5. $2-5x=A(1-3x)+B(1-2x)$
6. Put $x=\frac12$: $-\frac12=-\frac12A\Rightarrow A=1$. Put $x=\frac13$: $\frac13=\frac13B\Rightarrow B=1$.
7. $f(x)=\sum2^nx^n+\sum3^nx^n$

**∴ $a_n=2^n+3^n$**

### Non-homogeneous recurrence relation

<img src="images/dm/u4_inhomogeneous_b.png" alt="Homogeneous + particular solution" width="380">

*Fig: Homogeneous + particular solution*

**Definition:** A linear recurrence relation with $f(n)\ne0$ on the right side is non-homogeneous. Its solution is the sum of the homogeneous solution and a particular solution.

> $a_n=a_n^{(h)}+a_n^{(p)}$

$a_n^{(h)}$ is the **homogeneous solution** (by characteristic roots, taking f(n) = 0). $a_n^{(p)}$ is the **particular solution** (depends on f(n)).

| f(n) | Trial $a_n^{(p)}$ |
|---|---|
| constant | $P$ |
| polynomial of degree d | $P_0+P_1n+\dots+P_dn^d$ |
| $c\,b^n$, b is not a root | $P\,b^n$ |
| $c\,b^n$, b is a root m times | $P\,n^m\,b^n$ |

(If f(n) is a constant or polynomial and 1 is a root m times, multiply the trial by $n^m$.)

**Q. Solve $a_n-5a_{n-1}+6a_{n-2}=4^n$, $a_0=10$, $a_1=37$.**

**Sol:**
1. Homogeneous: $r^2-5r+6=0\Rightarrow r=2,3$. So $a_n^{(h)}=b_1(2)^n+b_2(3)^n$.
2. $f(n)=4^n$ and 4 is not a root. Let $a_n^{(p)}=P\,4^n$.
3. Substituting: $P4^n-5P4^{n-1}+6P4^{n-2}=4^n$
4. Dividing by $4^{n-2}$: $16P-20P+6P=16\Rightarrow P=8$
5. $a_n=b_1(2)^n+b_2(3)^n+8(4)^n$
6. $a_0=10$: $b_1+b_2+8=10\Rightarrow b_1+b_2=2$
7. $a_1=37$: $2b_1+3b_2+32=37\Rightarrow2b_1+3b_2=5$
8. Solving, $b_1=1$, $b_2=1$

**∴ $a_n=2^n+3^n+8(4)^n$**

#### 2-mark questions

- Recurrence relation? Ans: A function which generates a sequence, where next term depends on the preceding terms. Ex: $a_n=a_{n-1}+a_{n-2}$.
- Order and degree? Ans: Highest subscript − lowest subscript; highest power of $a_n$ terms.
- Order and degree of $2a_n\cdot3a_{n-1}+5a_{n-4}=0$? Ans: Order 4, degree 2.
- Homogeneous and non-homogeneous? Ans: $f(n)=0$; $f(n)\ne0$.
- Methods of solving? Ans: Substitution, characteristic roots, generating function.
- Generating function? Ans: $f(x)=\sum a_nx^n$.
- Generating function of 0, 1, 2, 3, …? Ans: $x(1-x)^{-2}$.
- Sequence of $\frac1{1-ax}$? Ans: $1,a,a^2,a^3,\dots$
- Generating function of $1^2,2^2,3^2,\dots$? Ans: $\frac{1+x}{(1-x)^3}$.
- Coefficient of $x^r$ in $(1-x)^{-n}$? Ans: ${}^{n+r-1}C_r$.
- Order of $a_n=a_{n-1}+a_{n-3}$? Ans: 3.
- General solution for equal roots r, r? Ans: $(b_1+nb_2)\,r^n$.
- Formula of f(x) for $a_{n+1}=c\,a_n+\phi(n)$? Ans: $\frac{a_0+x\,g(x)}{1-cx}$, where $g(x)=\sum\phi(n)x^n$.

---

## Unit 5 - Graph Theory

### Graph

**Def:** A graph $G=(V,E)$ is a set of **vertices (nodes)** V and a set of **edges** E which join the vertices.

- **Adjacent vertices:** two vertices joined by an edge.
- **Incident edge:** an edge is incident on the two vertices which it joins.
- **Directed edge:** edge with a direction, ordered pair (u, v).
- **Degree:** number of edges incident on a vertex (a loop is counted twice).
- **Parallel edges:** two or more edges between the same two vertices.

**Handshaking theorem (imp):**

> $\sum\deg(v)=2\,\lvert E\rvert$

Each edge is counted at its two ends. ∴ the number of odd degree vertices is always even.

### Types of graphs

<img src="images/dm/u5_types.png" alt="Types of graphs" width="380">

*Fig: Types of graphs*

**Definition:** A graph $G=(V,E)$ is a set of vertices V and a set of edges E joining pairs of vertices. Graphs are classified by the type of edges and how vertices are joined.

| Type | Meaning |
|---|---|
| Directed graph | all edges have direction |
| Undirected graph | no edge has direction |
| Mixed graph | some edges directed, some undirected |
| Null graph | no edges, all vertices are isolated |
| Loop | edge from a vertex to itself |
| Cycle | closed path, starts and ends at same vertex |
| Weighted graph | every edge has a weight (number) |
| Simple graph | no loops and no parallel edges |
| Multigraph | has parallel edges |
| Complete graph $K_n$ | every pair is joined, $\frac{n(n-1)}2$ edges |
| Regular graph | all vertices have same degree |
| Bipartite $K_{m,n}$ | V in two parts, edges only between the parts |
| Connected graph | path between every two vertices |
| Tree | connected graph with no cycle |

**Path:** sequence of vertices joined by edges.

### Matrix representation of graphs (imp)

<img src="images/dm/u5_representation.png" alt="Representations of a graph" width="380">

*Fig: Representations of a graph*

**Definition:** A graph can be stored as a matrix so that it can be processed by a computer: the adjacency matrix (vertex to vertex) and the incidence matrix (vertex to edge).

A graph is represented by **adjacency matrix**, **incidence matrix** or **adjacency list**.

**Adjacency matrix (vertices × vertices):**
1. Write all the vertices as rows and columns. The matrix is n × n.
2. Put 1 if there is an edge between the two vertices, else 0.
3. For a directed graph put 1 in row u, column v only if the edge is from u to v.

For an undirected graph it is symmetric.

**Incidence matrix (vertices × edges):**
1. Write the vertices as rows and edges as columns.
2. Undirected: put 1 if the edge is incident on the vertex, else 0. (Every column has two 1's.)
3. Directed: put +1 if the edge goes out of the vertex, −1 if it comes in, else 0.

**Q. Write the adjacency and incidence matrices of the two graphs.**

<img src="images/dm/u5_matrix_graphs.png" alt="Undirected and directed graphs for matrices" width="380">

*Fig: Undirected and directed graphs for matrices*

**Sol:** (i) Undirected graph: $e_1=AB,\ e_2=AE,\ e_3=BD,\ e_4=BE,\ e_5=CD,\ e_6=CE$

Adjacency matrix:

| | A | B | C | D | E |
|---|---|---|---|---|---|
| A | 0 | 1 | 0 | 0 | 1 |
| B | 1 | 0 | 0 | 1 | 1 |
| C | 0 | 0 | 0 | 1 | 1 |
| D | 0 | 1 | 1 | 0 | 0 |
| E | 1 | 1 | 1 | 0 | 0 |

Incidence matrix:

| | $e_1$ | $e_2$ | $e_3$ | $e_4$ | $e_5$ | $e_6$ |
|---|---|---|---|---|---|---|
| A | 1 | 1 | 0 | 0 | 0 | 0 |
| B | 1 | 0 | 1 | 1 | 0 | 0 |
| C | 0 | 0 | 0 | 0 | 1 | 1 |
| D | 0 | 0 | 1 | 0 | 1 | 0 |
| E | 0 | 1 | 0 | 1 | 0 | 1 |

(ii) Directed graph: $e_1=A\to B,\ e_2=B\to C,\ e_3=C\to A,\ e_4=C\to B,\ e_5=C\to D,\ e_6=D\to A$

Adjacency matrix:

| | A | B | C | D |
|---|---|---|---|---|
| A | 0 | 1 | 0 | 0 |
| B | 0 | 0 | 1 | 0 |
| C | 1 | 1 | 0 | 1 |
| D | 1 | 0 | 0 | 0 |

Incidence matrix:

| | $e_1$ | $e_2$ | $e_3$ | $e_4$ | $e_5$ | $e_6$ |
|---|---|---|---|---|---|---|
| A | 1 | 0 | −1 | 0 | 0 | −1 |
| B | −1 | 1 | 0 | −1 | 0 | 0 |
| C | 0 | −1 | 1 | 1 | 1 | 0 |
| D | 0 | 0 | 0 | 0 | −1 | 1 |

### Isomorphism and subgraphs

<img src="images/dm/u5_isomorphism.png" alt="Two isomorphic graphs" width="380">

*Fig: Two isomorphic graphs*

**Def:** Two graphs are **isomorphic** ($G_1\cong G_2$) if there is a **bijection** between their vertices which preserves adjacency.

To check:
1. Same number of vertices.
2. Same number of edges.
3. Same degree sequence.
4. Same number of cycles of each length.
5. If all are same, give the mapping of vertices (conditions 1 to 4 alone are not a proof).

- **Subgraph:** graph whose vertices and edges are taken from G.
- **Spanning subgraph:** subgraph with all the vertices of G.
- **Induced subgraph:** some vertices, with all the edges of G between them.
- **Complement** $\bar G$: same vertices, and only the edges which are not in G.

### BFS and DFS (imp)

<img src="images/dm/u5_bfs_dfs.png" alt="BFS and DFS spanning trees from A" width="380">

*Fig: BFS and DFS spanning trees from A*

**Def:** Traversal means visiting every vertex only once.

| BFS | DFS |
|---|---|
| Breadth First Search | Depth First Search |
| goes level by level | goes deep first, then comes back |
| uses queue | uses stack |
| gives shortest path (unweighted) | used for cycles, connectivity |
| time O(V + E) | time O(V + E) |

**BFS algorithm:**
1. Put the starting vertex in queue and mark it visited.
2. Remove the front vertex v.
3. Put all the unvisited neighbours of v in queue and mark them.
4. Repeat till the queue is empty.

**DFS algorithm:**
1. Visit the starting vertex and push it on stack.
2. Go to an unvisited neighbour of the top vertex and push it.
3. If there is none, pop (backtrack).
4. Repeat till the stack is empty.

**Q. Find BFS and DFS from A. Adjacency list: A: B, C; B: A, D; C: A, D, E; D: B, C; E: C.**

**Sol:** BFS:

| Visited vertex | Queue after it |
|---|---|
| A | B, C |
| B | C, D |
| C | D, E |
| D | E |
| E | empty |

**∴ BFS order: A, B, C, D, E.** Tree edges: AB, AC, BD, CE.

DFS: A → B → D → C → E, then backtrack C, D, B, A.

**∴ DFS order: A, B, D, C, E.** Tree edges: AB, BD, DC, CE.

### Spanning tree

**Def:** A tree which contains **all the vertices** of the graph is called a spanning tree. It has **n − 1 edges**. **Minimum spanning tree (MST)** has the least total weight.

- **Kruskal's algorithm:** sort the edges by weight; take the smallest edge which does not form a cycle; stop after n − 1 edges.
- **Prim's algorithm:** start from any vertex; add the cheapest edge which joins a new vertex; repeat.
- **Cayley's formula:** $K_n$ has $n^{n-2}$ spanning trees.

**Q. Find MST by Kruskal's algorithm: AB = 1, BC = 2, AC = 3, CD = 4, BD = 5.**

<img src="images/dm/u5_kruskal.png" alt="Minimum spanning tree by Kruskal's algorithm" width="380">

*Fig: Minimum spanning tree by Kruskal's algorithm*

**Sol:** n = 4, so 3 edges are needed.

| Edge | Weight | Action |
|---|---|---|
| AB | 1 | take |
| BC | 2 | take |
| AC | 3 | reject (forms a cycle) |
| CD | 4 | take, now 3 edges |

**∴ MST = {AB, BC, CD}, weight = 1 + 2 + 4 = 7**

### Planar graphs (imp)

<img src="images/dm/u5_k5_k33.png" alt="K5 and K3,3 are non-planar" width="380">

*Fig: K5 and K3,3 are non-planar*

**Def:** A graph which can be drawn on a plane **without edges crossing** is called a planar graph. It divides the plane into **regions (faces)**.

**Euler's formula** for a connected planar graph:

> $v-e+f=2$

Conditions for a simple planar graph ($v\ge3$):

> $e\le3v-6$

If there are no triangles:

> $e\le2v-4$

**Kuratowski's theorem:** a graph is planar iff it has no subgraph homeomorphic to $K_5$ or $K_{3,3}$.

**Q. State Euler's formula and show that $K_5$ and $K_{3,3}$ are non-planar.**

<img src="images/dm/u5_euler_formula.png" alt="Planar drawing of K4 and Euler's formula" width="380">

*Fig: Planar drawing of K4 and Euler's formula*

**Sol:**
1. Euler's formula: $v-e+f=2$.
2. Each region has at least 3 edges and each edge is in 2 regions, so $2e\ge3f$. Putting $f=2-v+e$ we get $e\le3v-6$.
3. $K_4$: v = 4, e = 6. $3v-6=6$, and $6\le6$. It can be drawn without crossing, so planar. $f=2-4+6=4$ regions.
4. $K_5$: v = 5, e = 10. $3v-6=9$, but $10>9$. **∴ $K_5$ is non-planar.**
5. $K_{3,3}$: v = 6, e = 9, no triangles. $2v-4=8$, but $9>8$. **∴ $K_{3,3}$ is non-planar.**

Note: if $e\le3v-6$ is true we cannot say that the graph is planar. It is only a necessary condition.

### Multigraph, Euler and Hamiltonian graphs (imp)

<img src="images/dm/u5_konigsberg.png" alt="Königsberg bridge graph" width="380">

*Fig: Königsberg bridge graph*

**Definition:** A multigraph has more than one edge between the same pair of vertices. An Euler graph has a closed walk using every edge exactly once; a Hamiltonian graph has a cycle visiting every vertex exactly once.

| Euler | Hamiltonian |
|---|---|
| Euler path: uses every **edge** once | Hamiltonian path: visits every **vertex** once |
| Euler circuit: and returns to start | Hamiltonian circuit: and returns to start |
| circuit iff connected and all degrees even | no exact test, only sufficient conditions |
| path iff exactly 2 odd degree vertices | Dirac, Ore theorems |

- **Dirac's theorem:** if every $\deg(v)\ge\frac n2$ (n ≥ 3), the graph is Hamiltonian.
- **Ore's theorem:** if $\deg(u)+\deg(v)\ge n$ for every two non-adjacent vertices, it is Hamiltonian.
- $K_n$ (n ≥ 3) is Hamiltonian.
- **Königsberg bridges:** a multigraph with degrees 3, 3, 3, 5. Four odd vertices, so no Euler path and no Euler circuit.

**Q. Vertices A, B, C, D; edges AB, BC, CD, DA, AC. Is it Euler? Is it Hamiltonian?**

<img src="images/dm/u5_euler_hamilton.png" alt="Euler path and Hamiltonian circuit" width="380">

*Fig: Euler path and Hamiltonian circuit*

**Sol:**
1. Degrees: A = 3, B = 2, C = 3, D = 2. Sum = 10 = 2 × 5.
2. Exactly two odd vertices A, C. ∴ **Euler path** exists, but no Euler circuit.
3. Euler path: A – B – C – D – A – C (all 5 edges once).
4. Hamiltonian circuit: A – B – C – D – A (all vertices once). ∴ **Hamiltonian graph**.
5. Dirac's theorem also holds: n = 4 and every degree ≥ 2.

### Chromatic number (imp)

<img src="images/dm/u5_colouring.png" alt="Proper colouring with 3 colours" width="380">

*Fig: Proper colouring with 3 colours*

**Def:** The **minimum number of colours** needed to colour the vertices so that no two adjacent vertices have the same colour is called chromatic number, $\chi(G)$.

| Graph | $\chi$ |
|---|---|
| $K_n$ | n |
| Bipartite graph, tree | 2 |
| Cycle $C_n$, n even | 2 |
| Cycle $C_n$, n odd | 3 |
| Planar graph | at most 4 (four colour theorem) |

**Welsh-Powell algorithm:**
1. Write the vertices in decreasing order of degree.
2. Give a colour to the first uncoloured vertex.
3. Give the same colour to the next vertices which are not adjacent to any vertex of that colour.
4. Repeat with a new colour till all are coloured.

**Q. Edges AB, AC, BC, BD, CD, DE. Find the chromatic number.**

**Sol:**
1. Degrees: B = 3, C = 3, D = 3, A = 2, E = 1. Order: B, C, D, A, E.
2. Colour 1: B, E (E is not adjacent to B).
3. Colour 2: C.
4. Colour 3: D, A (not adjacent).
5. The triangle A, B, C needs 3 colours.

**∴ $\chi(G)=3$**

**Applications of graphs:** exam time-table (scheduling), map colouring, register allocation; MST for laying cables and roads; BFS for shortest path.

#### 2-mark questions

- Handshaking theorem? Ans: Sum of degrees = 2 × number of edges.
- Null graph and loop? Ans: Graph with no edges; edge from a vertex to itself.
- Weighted graph? Ans: Graph in which every edge has a weight.
- Edges in $K_n$? Ans: $\frac{n(n-1)}2$.
- Adjacency and incidence matrix? Ans: Vertices × vertices; vertices × edges.
- Spanning tree? Ans: Tree having all the vertices, with n − 1 edges.
- Euler's formula? Ans: $v-e+f=2$.
- Euler and Hamiltonian? Ans: Every edge once; every vertex once.
- $\chi(C_5)$ and $\chi(K_4)$? Ans: 3 and 4.
- Isomorphic graphs? Ans: Graphs with a bijection of vertices which preserves adjacency.

---

## Important questions

**Unit 1**

1. Truth tables of $P\to Q$, $P\leftrightarrow Q$ and $(p\to q)\leftrightarrow(\lnot p\lor q)$.
2. Tautology, contradiction, contingency. Is $(P\lor Q)\to P$ a tautology?
3. Prove that $[(P\to Q)\land(Q\to R)]\to(P\to R)$ is a tautology. (imp)
4. Statement, predicate, quantifiers, free and bound variables. (imp)
5. WFF and its rules. Is $(P\to Q)\land(\lnot P\lor Q)$ a WFF?
6. Converse, inverse, contrapositive; duality law; Anderson symbolic form.
7. PDNF and PCNF with examples; PDNF of $p\lor(\lnot p\to(q\lor(\lnot q\to r)))$. (imp)
8. CNF of $(\lnot P\to R)\land(P\to Q)$; PCNF of $(\lnot P\lor Q)\land(Q\leftrightarrow P)$.
9. Verify $(P\leftrightarrow Q)\equiv(P\to Q)\land(Q\to P)$.
10. Rules of inference, rules P, T, CP; proof of $S\lor R$. (imp)
11. Inconsistency of $P\to Q,\ P\to R,\ Q\to\lnot R,\ P$; Jack problem.
12. Indirect proof of R; validity of integers and rationals.

**Unit 2**

1. Set, types of sets and operations; power set; Cartesian product.
2. Relation and its properties; equivalence relation and classes. (imp)
3. Closures of $\{(1,2),(2,3),(3,4),(2,1)\}$; transitive closure by Warshall. (imp)
4. POSET $\{1,2,3,4,6,12\}$; lattice.
5. Types of functions; inverse of $2x+3$; $f\circ g$ and $g\circ f$.
6. $(\mathbb Z,+)$ is a monoid; $\{1,-1,i,-i\}$ is an abelian group; $a\circ b=a+b-2$. (imp)
7. $(\mathbb N,\times)$ and $+_6$ checks; homomorphism and isomorphism.
8. Draw Hasse diagrams of the following sets. (imp)

<img src="images/dm/u2_hasse_bank.png" alt="Hasse diagrams of the sets" width="380">

*Fig: Hasse diagrams of the sets*

- {1, 2, 3, 6, 9, 18}: 1–2, 1–3, 2–6, 3–6, 3–9, 6–18, 9–18
- {2, 3, 6, 12, 24, 36}: 2–6, 3–6, 6–12, 12–24, 12–36
- {1, 2, 3, 6, 9, 18, 27, 54}: 1–2, 1–3, 2–6, 3–6, 3–9, 6–18, 9–18, 9–27, 18–54, 27–54
- {2, 3, 6, 24, 36, 48}: 2–6, 3–6, 6–24, 6–36, 24–48

**Unit 3**

1. Arrangements of MASSASAUGA, SUCCESS, MISSISSIPPI.
2. Distribution of identical objects; integer solutions of $x_1+x_2+\dots+x_n=r$.
3. Binomial and multinomial coefficients. (imp)
4. Inclusion-exclusion: numbers divisible by 3, 5, 7; programmers problem. (imp)
5. Pigeonhole principle.

**Unit 4**

1. Order and degree; homogeneous and non-homogeneous.
2. Generating functions of 0, 1, 2, 3, … and $1^2,2^2,3^2,\dots$ (imp)
3. Coefficient of $x^{27}$ in $(x^4+x^5+\dots)^5$.
4. Characteristic roots: distinct, equal, third order, complex. (imp)
5. Solve $a_{n+1}-a_n=3^n$, $a_0=1$ by generating function. (imp)
6. Solve $a_n-5a_{n-1}+6a_{n-2}=4^n$.

**Unit 5**

1. Types of graphs; adjacency and incidence matrices. (imp)
2. Isomorphism of graphs.
3. BFS and DFS; Kruskal and Prim. (imp)
4. Planar graphs, Euler's formula, $K_5$ and $K_{3,3}$. (imp)
5. Euler and Hamiltonian graphs.
6. Chromatic number.
