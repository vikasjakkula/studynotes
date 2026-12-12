# Logic and Switching Theory

## Unit 1 - Number Systems and Boolean Algebra

### Information representation
**Def:** A **digital system** represents information with discrete values, 0 and 1 (bits).

- **Analog** = continuous values; **digital** = discrete values (HIGH = 1, LOW = 0).
- **Bit** = one binary digit, **nibble** = 4 bits, **byte** = 8 bits, **word** = group of bytes handled together.
- Why binary: devices with two states are simple and noise does not disturb easily.
- Digital systems process **numbers, letters and symbols** by coding them into groups of bits (binary codes like BCD, ASCII).
- **Advantages of digital:** more accurate, easy to store, less affected by noise, easy to design with ICs.

### Computer structure

<img src="images/lst/u1_digital_computer.png" alt="Block diagram of digital computer" width="380">

*Fig: Block diagram of digital computer*

**Def:** A **digital computer** is a programmable digital system that processes binary information.

- **CPU** = datapath + control unit.
- **Datapath:** does the operations (ALU and registers).
- **Control unit:** tells the datapath what to do, step by step.
- **Memory:** stores programs, input, output and intermediate data.
- **I/O devices:** keyboard, monitor etc. All are joined by a bus. Other blocks: FPU, MMU, cache.

### Number systems
**Def:** A number system with **base (radix) r** uses r symbols 0 to r − 1. It is positional (weighted): each digit has a weight which is a power of r.

> $N=\sum a_i\,r^i$

| System | Base | Symbols | Ex |
|---|---|---|---|
| Binary | 2 | 0, 1 | $(1011)_2$ |
| Octal | 8 | 0 to 7 | $(27)_8$ |
| Decimal | 10 | 0 to 9 | $(25)_{10}$ |
| Hexadecimal | 16 | 0 to 9, A to F | $(1F)_{16}$ |

**Signed numbers and ranges:** (imp)

| Representation | n-bit range | 4-bit range | Zeros |
|---|---|---|---|
| Unsigned | 0 to $2^n-1$ | 0 to 15 | one |
| Sign-magnitude | $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ | −7 to +7 | two (+0, −0) |
| 1's complement | $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ | −7 to +7 | two |
| 2's complement | $-2^{n-1}$ to $+(2^{n-1}-1)$ | −8 to +7 | one |

- MSB = 0 positive, MSB = 1 negative.
- **1's complement:** change every 1 to 0 and 0 to 1.
- **2's complement:** 1's complement + 1. Shortcut: from LSB keep all bits up to the first 1, complement the rest. Ex: 01100100 → 10011100.
- 2's complement has only one zero, so it is unambiguous.
- **Overflow:** result goes outside the range. Happens when two numbers of same sign give a result of opposite sign.

**Ex: $-17$ in 6 bits:** $+17=010001$. Sign-magnitude 110001, 1's complement 101110, 2's complement 101111.

**Rule for carry:** 1's complement: add the **end-around carry** back. 2's complement: **discard** the end carry.

**Q. Find $(-69)+(+28)$ using 1's and 2's complement.** (imp)

**Sol:** 8 bits: $+69=01000101$, $+28=00011100$.

1. 2's complement: $-69=10111010+1=10111011$.
2. $10111011+00011100=11010111$. No carry and MSB = 1, so the answer is negative.
3. 2's complement of 11010111 = 00101001 = 41.
4. 1's complement: $-69=10111010$; $10111010+00011100=11010110$. No carry, so negative.
5. 1's complement of 11010110 = 00101001 = 41.

**∴ answer = −41 in both methods.**

If the answer is positive: $69-28=01000101+11100100=1\,00101001$, discard the carry, +41.

**Binary rules:** 0+0 = 0, 0+1 = 1, 1+1 = 0 carry 1; 0−0 = 0, 1−0 = 1, 1−1 = 0, 0−1 = 1 borrow 1.

**Q. Add $(59F)_{16}$ and $(E46)_{16}$.** (imp)

**Sol:**

1. F + 6 = 21 = 16 + 5, write 5 carry 1.
2. 9 + 4 + 1 = 14 = E.
3. 5 + E = 19 = 16 + 3, write 3 carry 1.

**∴ $(13E5)_{16}$.**

### Conversion between bases (imp)

**Definition:** A number system with base (radix) r uses r digits 0 to r − 1, and each position has a weight that is a power of r. Conversion is changing a number from one base to another without changing its value.

| From → to | Method |
|---|---|
| Any → decimal | Multiply each digit by its weight and add |
| Decimal → any | Integer: divide by r, read remainders bottom to top. Fraction: multiply by r, read top to bottom |
| Binary ↔ octal | Group 3 bits from the point |
| Binary ↔ hex | Group 4 bits from the point |
| Octal ↔ hex | Go through binary |

**Q. Convert $(37.125)_{10}$ to binary, octal and hexadecimal.** (imp)

**Sol:**

1. 37 ÷ 2: 18 r 1, 9 r 0, 4 r 1, 2 r 0, 1 r 0, 0 r 1. Read upward: 100101.
2. 0.125 × 2 = 0.25 (0), 0.25 × 2 = 0.5 (0), 0.5 × 2 = 1.0 (1). So .001.
3. Binary = $(100101.001)_2$.
4. Octal: 100 101 . 001 = $(45.1)_8$.
5. Hex: 0010 0101 . 0010 = $(25.2)_{16}$.

**More answers:**

| Number | Answer |
|---|---|
| $(47.625)_{10}$ | $(101111.101)_2=(57.5)_8=(2F.A)_{16}$ |
| $(369.3125)_{10}$ | $(101110001.0101)_2=(561.24)_8=(171.5)_{16}$ |
| $(59)_{10}$ | $(111011)_2=(73)_8=(3B)_{16}$ |
| $(16.5)_{10}$ | $(10000.1)_2=(20.4)_8=(10.8)_{16}$ |
| $(873.75)_{10}$ | $(1101101001.11)_2=(369.C)_{16}$ |
| $(974.35)_{10}$ | $(1716.2631)_8$ |
| $(53.1575)_{10}$ | $(110101.001010)_2=(65.1205)_8$ |
| $(52.4)_8$ | $(101010.1)_2=(42.5)_{10}$ |
| $(25.4)_8$ | $(10101.1)_2=(21.5)_{10}$ |
| $(326.5)_8$ | $(214.625)_{10}=(11010110.101)_2=(D6.A)_{16}$ |
| $(615)_8$ | $(110001101)_2=(18D)_{16}$ |
| $(AB6.13)_{16}$ | $(5266.046)_8$ |
| $(1101011)_2$ | $(6B)_{16}$ |
| $(10010.1011)_2$ | $(22.54)_8$ |

**Q. Find r if $(365)_r=(194)_{10}$.** (imp)

**Sol:**

1. $3r^2+6r+5=194$
2. $3r^2+6r-189=0$, so $r^2+2r-63=0$
3. $(r+9)(r-7)=0$, r must be positive.

**∴ r = 7.** Check: 3(49) + 6(7) + 5 = 194.

### Binary codes
**Definition:** A binary code is a group of n bits used to represent up to $2^n$ distinct elements (decimal digits, letters, symbols).

**Weighted code:** each position has a fixed weight. Ex: 8421 (BCD), 2421, 5421, 5211.

**Unweighted code:** positions have no weight. Ex: Excess-3, Gray code.

| Decimal | 8421 | 2421 | Excess-3 | Gray |
|---|---|---|---|---|
| 0 | 0000 | 0000 | 0011 | 0000 |
| 1 | 0001 | 0001 | 0100 | 0001 |
| 2 | 0010 | 0010 | 0101 | 0011 |
| 3 | 0011 | 0011 | 0110 | 0010 |
| 4 | 0100 | 0100 | 0111 | 0110 |
| 5 | 0101 | 1011 | 1000 | 0111 |
| 6 | 0110 | 1100 | 1001 | 0101 |
| 7 | 0111 | 1101 | 1010 | 0100 |
| 8 | 1000 | 1110 | 1011 | 1100 |
| 9 | 1001 | 1111 | 1100 | 1101 |

- **Excess-3:** add 3 to each decimal digit, then write in BCD. It is self-complementing. Ex: 82 → 1011 0101.
- **Gray code:** only **one bit changes** between two consecutive numbers (unit distance code). Used in K-map.
- **Binary to Gray:** keep MSB; next Gray bit = XOR of two neighbouring binary bits. Ex: 1001101 → 1101011.
- **Gray to binary:** keep MSB; next binary bit = previous binary bit XOR next Gray bit. Ex: 1101 → 1001; 1101011 → 1001101.
- **Alphanumeric codes:** for letters, digits and symbols. Ex: ASCII (7-bit), EBCDIC (8-bit, IBM).

### BCD addition and subtraction (imp)
**Def:** **BCD (8421 code)** writes each decimal digit in **4 bits** (0000 to 1001). 1010 to 1111 are invalid. BCD is not same as binary: 12 is 1100 in binary but 0001 0010 in BCD.

Other: **BCO** = binary coded octal (3 bits), **BCH** = binary coded hexadecimal (4 bits).

**Rules of BCD addition:**

1. Add the digits in binary.
2. If the sum is ≤ 9 and no carry, it is correct.
3. If the sum is **> 9 or there is a carry, add 6 (0110)**.
4. Pass the carry to the next digit.

**Q. Add 694 and 835 in BCD.** (imp)

**Sol:**

| Digit | Binary sum | > 9? | Corrected | Digit, carry |
|---|---|---|---|---|
| Units | 0100 + 0101 = 1001 | No | 1001 | 9, 0 |
| Tens | 1001 + 0011 = 1100 | Yes | 1100 + 0110 = 1 0010 | 2, 1 |
| Hundreds | 0110 + 1000 + 1 = 1111 | Yes | 1111 + 0110 = 1 0101 | 5, 1 |
| Thousands | carry 1 | – | 0001 | 1 |

**∴ 0001 0101 0010 1001 = 1529.**

**BCD subtraction:** add the 9's complement (then add end carry back) or 10's complement (then discard carry) of the number to be subtracted. No carry means the answer is negative.

**Q. Find 85 − 37 in BCD using 10's complement.**

**Sol:** 10's complement of 37 = 99 − 37 + 1 = 63.

1. 85 + 63 = 1000 0101 + 0110 0011.
2. Units: 0101 + 0011 = 1000, valid.
3. Tens: 1000 + 0110 = 1110 > 9, add 0110 = 1 0100.
4. Result 1 0100 1000. Discard the carry.

**∴ 0100 1000 = 48.**

### ASCII and parity bit
**ASCII:** American Standard Code for Information Interchange. It is a **7-bit code** for 128 characters (94 printable + 34 control). 'A' = $41_{16}$, 'a' = $61_{16}$, '0' = $30_{16}$.

**Parity bit:** (imp) an extra bit added to the data to **detect errors** in transmission.

- **Even parity:** total number of 1s (with parity bit) is even. **Odd parity:** total is odd.
- It detects single-bit errors but cannot correct them.
- Ex: data 1011001 has four 1s: even parity bit = 0, odd parity bit = 1.
- The receiver counts the 1s again; if the parity is wrong, an error has occurred.
- A **parity generator** makes the bit (XOR of data bits); a **parity checker** tests it.

### Binary logic and logic gates (imp)
**Binary logic:** logic with variables having two values 0 and 1 and the operations AND (·), OR (+), NOT (').

- **AND:** output is 1 only if **all** inputs are 1.
- **OR:** output is 1 if **any one** input is 1.
- **NOT:** complements the input.

**Logic gate:** a logic circuit with one or more inputs but **only one output**.

**Truth table:** a table of outputs for all possible input combinations ($2^n$ rows for n inputs).

**Boolean function:** expression made of binary variables, constants 0 and 1 and the logic operations. Ex: $Y=AB+C'$.

<img src="images/lst/u1_logic_gates.png" alt="Logic gates" width="380">

*Fig: Symbols of logic gates*

| A | B | AND | OR | NAND | NOR | EX-OR | EX-NOR |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

- **Basic gates:** AND, OR, NOT. **Universal gates:** NAND, NOR. **Special gates:** EX-OR, EX-NOR.
- EX-OR output is 1 for odd number of 1s; EX-NOR output is 1 for even number of 1s.
- **Propagation delay:** time from the input change to the output change.

**Universal gates:** NAND and NOR are called universal because **any function can be made with only NAND or only NOR**.

<img src="images/lst/u1_universal_gates_nand.png" alt="Basic gates using NAND only" width="380">

*Fig: Basic gates using NAND only*

<img src="images/lst/u1_universal_gates_nor.png" alt="Basic gates using NOR only" width="380">

*Fig: Basic gates using NOR only*

- NAND only: NOT = inputs tied together, AND = NAND + NOT, OR = NAND with inverted inputs.
- XOR = 4 NAND, **XNOR = 5 NAND** (XOR + 1 inverter).

### Boolean algebra (imp)
**Definition:** Boolean algebra is an algebra of binary variables (0 and 1) with the operations AND, OR and NOT, used to describe and simplify logic circuits.

Introduced by **George Boole (1854)**.

**Postulate:** a statement which is not proved but **assumed to be true**. Theorems are derived from postulates.

**Huntington postulates:**

1. **Closure:** a + b and a · b also belong to the set B.
2. **Identity:** $a+0=a$, $a\cdot1=a$.
3. **Commutative:** $a+b=b+a$, $ab=ba$.
4. **Distributive:** $a(b+c)=ab+ac$, $a+bc=(a+b)(a+c)$.
5. **Complement:** $a+a'=1$, $a\cdot a'=0$.
6. There are at least **two different elements** in B ($0\ne1$).

**Laws:**

| Law | OR form | AND form |
|---|---|---|
| Identity | $X+0=X$ | $X\cdot1=X$ |
| Null | $X+1=1$ | $X\cdot0=0$ |
| Idempotent | $X+X=X$ | $X\cdot X=X$ |
| Complement | $X+X'=1$ | $X\cdot X'=0$ |
| Involution | $(X')'=X$ | |
| Commutative | $X+Y=Y+X$ | $XY=YX$ |
| Associative | $X+(Y+Z)=(X+Y)+Z$ | $X(YZ)=(XY)Z$ |
| Distributive | $X+YZ=(X+Y)(X+Z)$ | $X(Y+Z)=XY+XZ$ |
| Absorption | $X+XY=X$ | $X(X+Y)=X$ |
| Simplification | $X+X'Y=X+Y$ | $X(X'+Y)=XY$ |
| DeMorgan | $(X+Y)'=X'Y'$ | $(XY)'=X'+Y'$ |
| Consensus | $XY+X'Z+YZ=XY+X'Z$ | $(X+Y)(X'+Z)(Y+Z)=(X+Y)(X'+Z)$ |

**Duality principle:** change + to · and 0 to 1 (and reverse). The dual of a true identity is also true.

**Q. State and prove DeMorgan's theorems.** (imp)

**Sol:** 1) Complement of a sum = product of complements. 2) Complement of a product = sum of complements.

> $(X+Y)'=X'Y',\qquad (XY)'=X'+Y'$

| X | Y | $(X+Y)'$ | $X'Y'$ | $(XY)'$ | $X'+Y'$ |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 | 0 | 0 |

Columns 3, 4 are same and columns 5, 6 are same. Hence proved.

**Q. Prove idempotent law $X+X=X$.**

**Sol:** $X+X=(X+X)\cdot1=(X+X)(X+X')=X+XX'=X+0=X$. Hence proved. By duality $X\cdot X=X$.

**Q. Prove that dual of EX-OR is its complement.** (imp)

**Sol:**

1. $X\oplus Y=XY'+X'Y$
2. Dual: $(X+Y')(X'+Y)=XX'+XY+X'Y'+YY'=XY+X'Y'$
3. This is EX-NOR, which is the complement of EX-OR. Hence proved.

### Algebraic manipulation
**Def:** Using the laws to reduce the number of terms and literals, so that the circuit becomes cheaper.

**Q. Prove $Y+X'Z+XY'=X+Y+Z$.** (imp)

**Sol:**

1. LHS $=(Y+XY')+X'Z$
2. $=(Y+X)(Y+Y')+X'Z$ (distributive)
3. $=X+Y+X'Z$
4. $=X+Z+Y$, since $X+X'Z=X+Z$. Hence proved.

**Others:**

- $ABC+A'B+ABC'=AB(C+C')+A'B=AB+A'B=B$
- $X'Y'Z+YZ+XZ=Z(X'Y'+X+Y)=Z((X+Y)'+(X+Y))=Z$
- $XY'Z+X'Y'Z+XYZ=Y'Z+XYZ=Z(Y'+X)=XZ+Y'Z$

### Complement of a function
**Definition:** The complement F' of a Boolean function F is the function whose value is 1 wherever F is 0 and 0 wherever F is 1.

$F'$ is 1 wherever F is 0. Use **DeMorgan**, or take the dual and complement each literal. From minterms: $F=\Sigma(0,3,6,7)$ gives $F'=\Sigma(1,2,4,5)$.

**Q. $F=x'y+xyz'$. Find $F'$ and show $F\cdot F'=0$ and $F+F'=1$.** (imp)

**Sol:**

1. $F=y(x'+xz')=y(x'+z')$
2. $F'=y'+(x'+z')'=y'+xz$
3. $F\cdot F'=y(x'+z')(y'+xz)=y(x'xz+xz'z)=0$
4. $F+F'=y(xz)'+y'+xz=(y+y')\,((xz)'+y')+xz=(xz)'+y'+xz=1+y'=1$

### Minterms, maxterms, SOP and POS (imp)
**Definition:** Minterms and maxterms are the standard product and sum terms containing all the variables; any Boolean function can be written as a sum of minterms (SOP) or a product of maxterms (POS).

- **Minterm $m_i$:** AND term having **all variables**; it is 1 for one row only.
- **Maxterm $M_i$:** OR term having all variables; it is 0 for one row only. $M_i=m_i'$.
- **Literal:** a variable or its complement.

| xyz | Minterm | Maxterm |
|---|---|---|
| 000 | $m_0=x'y'z'$ | $M_0=x+y+z$ |
| 001 | $m_1=x'y'z$ | $M_1=x+y+z'$ |
| 010 | $m_2=x'yz'$ | $M_2=x+y'+z$ |
| 011 | $m_3=x'yz$ | $M_3=x+y'+z'$ |
| 100 | $m_4=xy'z'$ | $M_4=x'+y+z$ |
| 101 | $m_5=xy'z$ | $M_5=x'+y+z'$ |
| 110 | $m_6=xyz'$ | $M_6=x'+y'+z$ |
| 111 | $m_7=xyz$ | $M_7=x'+y'+z'$ |

| Canonical form | Standard form |
|---|---|
| Every term has all variables | Terms need not have all variables |
| Σm (SOP) or ΠM (POS) | Reduced SOP or POS |
| Ex: $xyz+xyz'$ | Ex: $xy$ |

- SOP → ΠM: write the missing numbers. Ex: Σ(0,3,4,6) = Π(1,2,5,7).
- Missing variable in SOP: multiply by $(x+x')$. In POS: add $xx'$.

**Q. Write $F=xy+x'z$ in canonical SOP and POS.** (imp)

**Sol:**

1. SOP: $xy(z+z')+x'z(y+y')=xyz+xyz'+x'yz+x'y'z$
2. $=m_7+m_6+m_3+m_1=\Sigma(1,3,6,7)$
3. POS: $xy+x'z=(x+z)(x'+y)$
4. $=(x+z+yy')(x'+y+zz')=(x+y+z)(x+y'+z)(x'+y+z)(x'+y+z')$
5. $=M_0M_2M_4M_5$

**∴ $F=\Sigma(1,3,6,7)=\Pi(0,2,4,5)$.**

**Other answers:**

- $XY+XZ+X'YZ=\Sigma(3,5,6,7)$
- $xy'+yz'=\Sigma(2,4,5,6)$
- $a'b+b'c+ac=\Sigma(1,2,3,5,7)$
- $xyz+xy'z'=\Sigma(4,7)=\Pi(0,1,2,3,5,6)$
- $A+AB+ABC=A=\Sigma(4,5,6,7)$
- $(A+B)(B+C)(C+A)=\Pi(0,1,2,4)$

### Unit 1 - 2 marks
- **Radix?** Base of a number system = number of different symbols used.
- **Logic gate?** Logic circuit with one or more inputs but only one output.
- **Postulate?** Statement assumed to be true without proof.
- **Range of 8-bit 2's complement?** −128 to +127.
- **BCD addition rule?** If the sum is > 9 or has a carry, add 0110.
- **Significance of parity bit?** Detects single-bit errors in transmission.
- **Universal gates?** NAND and NOR, because any function can be made with one of them alone.
- **Duality principle?** Interchange + and ·, 0 and 1; the identity remains true.
- **Why is Gray code called unit distance code?** Consecutive numbers differ in one bit only.
- **Canonical form?** Form in which every term has all the variables.

## Unit 2 - Minimization, NAND, NOR and XOR

### Why we minimize
**Def:** Minimization is reducing a Boolean function to the form with the fewest literals and terms.

1. The simplified expression needs **fewer gates** and fewer inputs.
2. So the **size and cost** of the circuit decrease.
3. **Complexity** decreases and the circuit is easy to build and test.
4. **Redundancy** (repeated terms) is removed.
5. Less gates means less propagation delay, so **speed increases**, and power is saved.

**Methods:** 1. Boolean laws, 2. Karnaugh map (K-map), 3. Tabulation (Quine-McCluskey) method.

### K-map method (imp)
**Def:** A **Karnaugh map** is made of boxes called **cells**. An n-variable map has $2^n$ cells. **Gray code** is used for numbering, so adjacent cells differ in only one variable.

- Make groups of 1, 2, 4, 8, 16 adjacent cells (square or rectangle), as **big** as possible. Groups may overlap and wrap around the edges.
- A group of $2^k$ cells removes k variables.
- **Groups of 1s give SOP, groups of 0s give POS.**
- **Don't care (X):** input combination that never occurs. Take it as 1 only if it makes a bigger group.
- **5-variable map:** two 4-variable maps (v = 0 and v = 1); same cell of both maps is adjacent.

**Steps:**

1. Draw the map, mark the 1s and Xs.
2. Circle the 1s which can join only one group (essential prime implicants).
3. Make the largest groups.
4. Cover all 1s with the least number of groups.
5. Write one term for each group and add them.

**Q. Simplify $F(w,x,y,z)=\Sigma(0,1,2,3,7,8,10)+d(5,6,11,15)$ in SOP and POS.** (imp)

<img src="images/lst/u2_kmap_example.png" alt="K-map example" width="380">

*Fig: K-map for SOP*

**Sol:**

1. Top row (0,1,2,3) → $w'x'$
2. Four corners (0,2,8,10) → $x'z'$
3. Column (3,7,11,15), taking X at 11 and 15 → $yz$

**∴ SOP: $F=w'x'+x'z'+yz$.**

4. For POS group the 0s (4, 9, 12, 13, 14): (4,12,14 with X6) → $xz'$ and (9,13 with X11, X15) → $wz$.
5. $F'=xz'+wz$

**∴ POS: $F=(x'+z)(w'+z')$.**

**Answers of other K-map questions:**

| F | Minimal SOP |
|---|---|
| Σ(0,1,2,4,5,6,8,9,12,13,14) | $y'+w'z'+xz'$ |
| Σ(0,1,2,4,5,8,10,11,14) | $w'y'+x'z'+wyz'+wx'y$ |
| Σ(2,3,5,7,8,10,12,13) | $w'x'y+w'xz+wx'z'+wxy'$ |
| Σ(0,1,2,4,6,10,13,14) | $w'z'+yz'+w'x'y'+wxy'z$ |
| Σ(0,6,8,13,14) + d(2,4,10) | $x'z'+yz'+wxy'z$ |
| Σ(0,1,3,5,7) + d(4,8,10) | $w'y'+w'z$ |
| Σ(0,1,2,4,5) + d(3,6,7), 3 variable | 1 |
| Σ(0,2,5,9,15) + d(6,7,8,10,12,13) | $x'z'+xz+wy'$ |
| Σ(1,4,6,7,8,9,10,11,15) | $wx'+w'xz'+xyz+x'y'z$ |
| 5 variable Σ(0,2,3,4,5,6,7,11,15,16,18,19,23,27,31) | $yz+w'x'z'+v'w'x$ |

(variables are w, x, y, z with w = MSB; v is the MSB for 5 variables)

POS of two of them:

- Σ(2,3,5,7,8,10,12,13): $F=(w+x+y)(w+x'+z)(w'+x+z')(w'+x'+y')$
- Σ(0,1,2,4,6,10,13,14): $F=(y'+z')(w+x'+z')(w'+x+y)(w'+y+z)$

**Q. Simplify $F(A,B,C,D)=\Pi M(4,5,6,14,15)$.**

**Sol:** Group the 0s: (4,5), (6,14), (14,15).

**∴ $F=(A+B'+C)(B'+C'+D)(A'+B'+C')$.**

### Prime implicants and minimal function (imp)
**Definition:** A minimal function is the simplest SOP (or POS) form of a function; it is formed from prime implicants, taking all essential prime implicants first.

- **Implicant:** any product term (group of 1s) of the function.
- **Prime implicant (PI):** the largest possible group; it cannot be made bigger.
- **Essential prime implicant (EPI):** a PI which covers at least one 1 that **no other PI covers**. It must be in the answer.
- **Minimal function:** least number of terms, then least number of literals. Minimal SOP = all EPIs + fewest other PIs. It need not be unique.

| PI | EPI |
|---|---|
| Largest group of 1s | PI covering a 1 not covered by others |
| May or may not be in the answer | Always in the answer |
| All PIs are not EPIs | All EPIs are PIs |

Ex: Σ(0,1,2,3,4,8,9,11) + d(10,13): PIs are $x'$, $w'y'z'$, $wy'z$. EPIs are $x'$ and $w'y'z'$.

### Tabulation (Quine-McCluskey) method (imp)
**Def:** Tabular method of minimization which combines minterms differing in **one bit**. It is used for **any number of variables** and can be done on a computer.

**Steps:**

1. Group the minterms according to the **number of 1s**.
2. Combine pairs from neighbouring groups that differ in one bit, put –, and tick them.
3. Combine again into groups of four. Unticked terms = **prime implicants**.
4. Draw the **prime implicant table**. A column with only one mark gives an **EPI**.
5. Cover the remaining minterms with the fewest PIs.

(Don't cares are used in steps 1 to 3 but not written in the PI table.)

**Q. Simplify $F(w,x,y,z)=\Sigma(2,3,7,9,11,13)+d(1,10,15)$ by tabulation.** (imp)

**Sol:** Step 1:

| Group | Minterms (wxyz) |
|---|---|
| One 1 | 1 (0001), 2 (0010) |
| Two 1s | 3 (0011), 9 (1001), 10 (1010) |
| Three 1s | 7 (0111), 11 (1011), 13 (1101) |
| Four 1s | 15 (1111) |

Step 2, pairs: (1,3) (1,9) (2,3) (2,10) (3,7) (3,11) (9,11) (9,13) (10,11) (7,15) (11,15) (13,15). All get ticked in step 3.

Step 3, quads:

1. (1,3,9,11) = –0–1 = $x'z$
2. (2,3,10,11) = –01– = $x'y$
3. (3,7,11,15) = – –11 = $yz$
4. (9,11,13,15) = 1– –1 = $wz$

Step 4, PI table:

| PI | 2 | 3 | 7 | 9 | 11 | 13 |
|---|---|---|---|---|---|---|
| $x'z$ | | x | | x | x | |
| $x'y$ | x | x | | | x | |
| $yz$ | | x | x | | x | |
| $wz$ | | | | x | x | x |

EPIs: $x'y$ (only one for 2), $yz$ (only one for 7), $wz$ (only one for 13). They cover all.

**∴ $F=x'y+yz+wz$.**

**Other tabulation answers:**

| F | Minimal SOP |
|---|---|
| Σ(0,1,2,8,10,11,14,15) | $x'z'+wy+w'x'y'$ |
| Σ(0,2,8,9,10,11,14,15) | $x'z'+wx'+wy$ |
| Σ(0,3,5,7,8,11,15) | $yz+x'y'z'+w'xz$ |
| Σ(1,2,3,5,7,9,10,11,13,15) | $z+x'y$ |
| Σ(1,3,7,11,15) + d(0,2,5), ABCD | $CD+A'D$ (or $CD+A'B'$) |
| 5 variable Σ(2,3,7,9,11,18,23,31) | $v'w'yz+v'wx'z+vxyz+w'x'yz'$ |

**POS by tabulation:** do the same with the maxterms. Ex: ΠM(1,3,5,7,13,15): $F'=a'd+bd$, so $F=(a+d')(b'+d')$.

### NAND circuits, two-level (imp)
**Definition:** A two-level NAND circuit implements a Boolean function in SOP form using only NAND gates (NAND is a universal gate).

Any **SOP (AND-OR)** becomes **NAND-NAND**.

> $F=AB+CD=((AB)'(CD)')'$

NAND = AND-invert = invert-OR. A single literal going to the second level must be complemented.

**Q. Implement $F=xy+x'y'$ using NAND gates only.** (imp)

**Sol:**

1. $x'$ and $y'$: two NANDs with inputs tied.
2. NAND-1 gives $(xy)'$, NAND-2 gives $(x'y')'$.
3. NAND-3: $((xy)'(x'y')')'=xy+x'y'$.

**∴ 5 NAND gates.**

### Alternate gate symbols

<img src="images/lst/u2_alternate_gate_symbols.png" alt="Alternate gate symbols" width="380">

*Fig: Alternate (bubbled) gate symbols*

**Def:** Every gate can be drawn in two equivalent forms; the second form uses the opposite gate with bubbles (inversions) on inputs and output.

1. NAND = OR with bubbled inputs (invert-OR), since $(AB)'=A'+B'$.
2. NOR = AND with bubbled inputs (invert-AND), since $(A+B)'=A'B'$.
3. AND = NOR with inverted inputs.
4. OR = NAND with inverted inputs.
5. NOT = NAND or NOR with inputs tied together.
6. All these come from **DeMorgan's theorem**; they help in drawing NAND-only and NOR-only circuits.

### Multilevel NAND circuits

<img src="images/lst/u2_nand_multilevel_steps.png" alt="AND-OR to NAND conversion" width="380">

*Fig: AND-OR to NAND conversion*

**Definition:** A multilevel NAND circuit implements a function that has more than two levels of gates using only NAND gates, by the bubble method.

1. Draw the AND-OR circuit.
2. Change AND to NAND, and OR to invert-OR.
3. Two bubbles on a line cancel. If a single bubble remains, put an inverter or complement the literal.
4. Replace all symbols by NAND; inverter = NAND with inputs tied.

Ex: $F=A(CD+B)+BC'$, $F=xy'+x'y+z$, $F=(AB'+A'B)\,E\,(C+D')$.

### NOR circuits
**Definition:** A NOR circuit implements a Boolean function in POS form using only NOR gates (NOR is also a universal gate).

Any **POS (OR-AND)** becomes **NOR-NOR**. NOR is the dual of NAND. If SOP is given, first get POS from the 0s.

> $F=(A+B)(C+D)=((A+B)'+(C+D)')'$

Ex: $F=(A+B)(C+D)E$ uses the same bubble method with NOR symbols (E is complemented before the last NOR).

**Q. Implement $F=x'y+xy'+z$ using NOR gates only.** (imp)

**Sol:**

1. F = 0 only when z = 0 and x = y (rows 000, 110), so $F'=x'y'z'+xyz'$.
2. POS: $F=(x+y+z)(x'+y'+z)$.
3. NOR-1 gives $(x+y+z)'$, NOR-2 gives $(x'+y'+z)'$.
4. Output NOR of these two gives F.

**∴ 5 NOR gates (2 for x' and y').**

### Exclusive-OR and odd function

**Definition:** Exclusive-OR (XOR) is a logic operation whose output is 1 when the two inputs are different; XNOR (equivalence) is its complement.

> $X\oplus Y=XY'+X'Y,\qquad X\odot Y=XY+X'Y'$

- XOR is 1 when the inputs are **different**; XNOR is 1 when they are same (equivalence).
- $X\oplus0=X$, $X\oplus1=X'$, $X\oplus X=0$, $X\oplus X'=1$. XOR is commutative and associative.
- **Odd function:** multi-input XOR is 1 for an **odd number of 1s**. 3 variables: Σ(1,2,4,7). Its complement is the **even function**.
- **Uses:** parity generator and checker, comparator, adder (sum bit), controlled inverter.
- XOR is not a universal gate; it needs 4 NAND gates to build.

### Parity generator and checker (imp)
**Definition:** A parity generator produces the parity bit to be sent with the data; a parity checker tests the received data with the parity bit to detect an error.

- **Parity bit generator:** circuit that produces the parity bit at the sender.
- **Parity checker:** circuit that checks the parity at the receiver. C = 1 means error, C = 0 means no error.

Word 10001: even parity → **0**10001, odd parity → **1**10001.

**Even parity generator:** P = 1 if the word has an odd number of 1s.

<img src="images/lst/u2_even_parity_generator.png" alt="Even parity generator" width="380">

*Fig: Even parity generator (4-bit)*

> $P_{even}=A\oplus B\oplus C\oplus D$

**Odd parity generator:** P = 1 if the word has an even number of 1s.

<img src="images/lst/u2_odd_parity_generator.png" alt="Odd parity generator" width="380">

*Fig: Odd parity generator (4-bit)*

> $P_{odd}=(A\oplus B\oplus C\oplus D)'$

**Q. Design a 3-bit even parity generator.** (imp)

**Sol:**

| x y z | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| P (even) | 0 | 1 | 1 | 0 | 1 | 0 | 0 | 1 |
| P (odd) | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 0 |

1. $P=\Sigma(1,2,4,7)$, checkerboard, no groups.
2. $P=x'(y'z+yz')+x(y'z'+yz)=x'(y\oplus z)+x(y\oplus z)'$

**∴ $P=x\oplus y\oplus z$, two XOR gates.** For odd parity $P=(x\oplus y\oplus z)'$.

**Parity checker:** receives x, y, z and P.

<img src="images/lst/u2_even_parity_checker.png" alt="Even parity checker" width="380">

*Fig: Even parity checker*

> Even: $C=x\oplus y\oplus z\oplus P$, Odd: $C=(x\oplus y\oplus z\oplus P)'$

### Unit 2 - 2 marks
- **Why Gray code in K-map?** Adjacent cells differ by one bit, so one variable can be removed.
- **Essential PI?** PI which covers a minterm that no other PI covers.
- **Don't care?** Input combination that never occurs; taken as 0 or 1.
- **Why QM and not K-map?** K-map is difficult above 5 variables; QM works for any number and on computer.
- **NAND-NAND / NOR-NOR gives?** SOP / POS.
- **Cells in a 5-variable K-map?** 32.
- **What does a quad remove?** 2 variables (pair 1, octet 3).
- **Odd function?** Function which is 1 when an odd number of inputs are 1 (XOR).

## Unit 3 - Combinational Logic Design

### Combinational circuits
**Def:** A **combinational logic circuit** is a digital circuit whose outputs at any instant of time depend only on the inputs present at that instant. It has no memory and no feedback.

- Block diagram: n inputs → combinational logic circuit → m outputs.
- Logic gates are its building blocks.
- Ex: half adder, full adder, subtractors, parallel adder, multiplexer, demultiplexer, decoder, encoder, comparator.

**Sequential logic circuit:** outputs depend on the present inputs and also on the **previous outputs**. It needs gates and flip-flops. Ex: serial adder, shift registers, counters.

### Design hierarchy and top-down design (imp)
**Def:** **Design hierarchy** means breaking a big circuit into smaller reusable blocks (modules), till each block is simple enough to design with gates.

- **Top-down:** start from a high level description of the whole system, then divide it into lower level blocks.
- **Bottom-up:** build the small blocks first, then join them to get the big circuit.
- Ex: 4-bit adder → 4 full adders → each FA has 2 half adders + OR → each HA has XOR + AND gates.

### CAD, HDL, simulation and synthesis
**Definition:** Computer aided design uses software tools to describe, test and build digital circuits: an HDL describes the circuit, simulation checks its working and synthesis converts it into gates.

- **CAD** (Computer Aided Design) tools automate the design: schematic capture, HDL, simulation, synthesis.
- **HDL** (Hardware Description Language): a language that describes the hardware of a digital system in **textual form**. It looks like a programming language but its statements work in parallel.
- Two IEEE standard HDLs: **VHDL** (VHSIC HDL) and **Verilog HDL**.
- **Logic simulation:** the simulator reads the HDL description and gives a readable output such as a **timing diagram**, which tells how the hardware will behave before it is made. Errors are found without building the circuit.
- **Test bench:** the HDL program that gives the input signals (stimulus) to test a design.
- **Logic synthesis:** conversion of the HDL description into an optimized **gate-level netlist** (list of gates and their connections). Steps: translation → optimization → technology mapping.

### Verilog basics
**Definition:** Verilog is an IEEE standard hardware description language used to describe a digital circuit in text form for simulation and synthesis.

- **module** is the building block: starts with `module`, ends with `endmodule` (no semicolon after it).
- Ports: `input`, `output`. Internal connection: `wire`. `reg` holds its value and is used inside `always`.
- `//` is a comment. Names are case-sensitive. Vector: `input [3:0] A` means A3 A2 A1 A0.
- Four logic values: **0, 1, x** (unknown), **z** (high impedance).
- Delay: `#5`, with `` `timescale 1ns/100ps `` (time unit / precision).
- **Blocking** `=` runs one after another (used in combinational). **Non-blocking** `<=` runs all together (used in sequential with clock).
- `always @(A or B)` is level sensitive; `always @(posedge clk)` is edge sensitive.
- Operators: `&` AND, `|` OR, `~` NOT, `^` XOR, `? :` conditional, `{ , }` joining bits.
- **UDP** (User Defined Primitive): own gate given by its truth table using `primitive ... endprimitive`; it has only one output.

| Style | What it describes | Keyword |
|---|---|---|
| Gate-level | gates and their connections | `and, or, not, xor` |
| Data flow | Boolean equation | `assign` |
| Behavioral | what the circuit does | `always`, `if`, `case` |
| Structural | joining smaller modules | module instances |

**Q. Write Verilog code for AND gate in three styles, with test bench.**

```verilog
// gate-level
module and_g(output Y, input A, B);
  and (Y, A, B);
endmodule

// data flow
module and_d(output Y, input A, B);
  assign Y = A & B;
endmodule

// behavioral
module and_b(output reg Y, input A, B);
  always @(A or B)
    if (A == 1 && B == 1) Y = 1;
    else Y = 0;
endmodule

// test bench
module and_tb;
  reg A, B;
  wire Y;
  and_g g1(Y, A, B);
  initial begin
    $monitor("%t A=%b B=%b Y=%b", $time, A, B, Y);
    A = 0; B = 0;
    #1 A = 0; B = 1;
    #1 A = 1; B = 0;
    #1 A = 1; B = 1;
    #1 $finish;   // $finish stops simulation
  end
endmodule
```

Inputs of the test bench are `reg`, outputs are `wire`.

### Analysis procedure
**Def:** Finding the Boolean function or truth table of a given circuit.

1. Label all gate outputs.
2. Write the function of each gate, level by level.
3. Substitute till the outputs are in terms of the inputs only.
4. Make the truth table: list all $2^n$ input combinations.
5. Find each gate output for every combination, then the final output.
6. Verify by logic simulation and state what the circuit does (adder, comparator etc.).

### Design procedure
**Definition:** Design of a combinational circuit is the process of starting from the problem statement and arriving at the logic diagram.

1. Find the number of inputs and outputs and name them.
2. Make the **truth table**.
3. Simplify each output by **K-map**.
4. Draw the **logic diagram**.
5. Verify.

### Code converters
**Def:** Logic circuits whose inputs are bit patterns of numbers in **one code** and whose outputs are the same numbers in a **different code**.

Types: binary to Gray, Gray to binary, binary to BCD, BCD to Excess-3, Excess-3 to BCD.

**4-bit binary to Gray:**

<img src="images/lst/u3_binary_to_gray.png" alt="Binary to Gray code converter" width="380">

*Fig: Binary to Gray code converter*

> $G_3=B_3,\quad G_2=B_3\oplus B_2,\quad G_1=B_2\oplus B_1,\quad G_0=B_1\oplus B_0$

| Dec | $B_3B_2B_1B_0$ | $G_3G_2G_1G_0$ | Dec | $B_3B_2B_1B_0$ | $G_3G_2G_1G_0$ |
|---|---|---|---|---|---|
| 0 | 0000 | 0000 | 8 | 1000 | 1100 |
| 1 | 0001 | 0001 | 9 | 1001 | 1101 |
| 2 | 0010 | 0011 | 10 | 1010 | 1111 |
| 3 | 0011 | 0010 | 11 | 1011 | 1110 |
| 4 | 0100 | 0110 | 12 | 1100 | 1010 |
| 5 | 0101 | 0111 | 13 | 1101 | 1011 |
| 6 | 0110 | 0101 | 14 | 1110 | 1001 |
| 7 | 0111 | 0100 | 15 | 1111 | 1000 |

**4-bit Gray to binary:**

<img src="images/lst/u3_gray_to_binary.png" alt="Gray to binary code converter" width="380">

*Fig: Gray to binary code converter*

> $B_3=G_3,\quad B_2=B_3\oplus G_2,\quad B_1=B_2\oplus G_1,\quad B_0=B_1\oplus G_0$

**4-bit binary to BCD:** input ABCD (0 to 15), output $B_4B_3B_2B_1B_0$, because 15 is 1 0101 in BCD.

> $B_4=AB+AC,\quad B_3=AB'C',\quad B_2=A'B+BC,\quad B_1=ABC'+A'C,\quad B_0=D$

**Q. Design a BCD to Excess-3 code converter.**

**Sol:** Let inputs be ABCD (BCD 0 to 9) and outputs wxyz = input + 3. 1010 to 1111 are don't cares.

| Dec | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| ABCD | 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 |
| wxyz | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 | 1010 | 1011 | 1100 |

Draw four 4-variable K-maps with X at 10 to 15:

1. $z=D'$
2. $y=CD+C'D'=(C\oplus D)'$
3. $x=B'C+B'D+BC'D'$
4. $w=A+BC+BD$

Check: 0101 gives w = BD = 1, x = 0, y = 0, z = 0, so 1000.

**Excess-3 to BCD:** subtract 3. Input ABCD = 0011 to 1100, other six are don't cares.

> $B_3=AB+ACD,\quad B_2=B'C'+B'D'+BCD,\quad B_1=C\oplus D,\quad B_0=D'$

**Q. Design a circuit whose input is a 4-bit number and output is its 2's complement.** (imp)

**Sol:** Let input = ABCD, output = wxyz.

| ABCD | wxyz | ABCD | wxyz |
|---|---|---|---|
| 0000 | 0000 | 1000 | 1000 |
| 0001 | 1111 | 1001 | 0111 |
| 0010 | 1110 | 1010 | 0110 |
| 0011 | 1101 | 1011 | 0101 |
| 0100 | 1100 | 1100 | 0100 |
| 0101 | 1011 | 1101 | 0011 |
| 0110 | 1010 | 1110 | 0010 |
| 0111 | 1001 | 1111 | 0001 |

From the K-maps:

1. $z=D$
2. $y=C'D+CD'=C\oplus D$
3. $x=B'C+B'D+BC'D'=B\oplus(C+D)$
4. $w=A'B+A'C+A'D+AB'C'D'=A\oplus(B+C+D)$

**∴ 3 XOR gates and 2 OR gates are needed.**

**9's complement of a BCD digit** (output = 9 − input, 10 to 15 don't care):

> $w=A'B'C',\quad x=B\oplus C,\quad y=C,\quad z=D'$

### Decoders
**Def:** A **decoder** is a combinational circuit that converts binary information from **n input lines** to a maximum of **$2^n$ output lines**. For each input combination only one output line is active.

- A decoder gives all the $2^n$ minterms, so any function = n to $2^n$ decoder + OR gate.
- **Applications:** binary to octal, BCD to decimal, memory address decoding.

**2-to-4 decoder:**

<img src="images/lst/u3_decoder_2to4.png" alt="2 to 4 line decoder" width="380">

*Fig: 2 to 4 line decoder*

| x y | $Y_0$ | $Y_1$ | $Y_2$ | $Y_3$ |
|---|---|---|---|---|
| 0 0 | 1 | 0 | 0 | 0 |
| 0 1 | 0 | 1 | 0 | 0 |
| 1 0 | 0 | 0 | 1 | 0 |
| 1 1 | 0 | 0 | 0 | 1 |

$Y_0=x'y'$, $Y_1=x'y$, $Y_2=xy'$, $Y_3=xy$.

**Active-low output** decoder: the selected output is 0 and all others are 1.

<img src="images/lst/u3_decoder_2to4_enable.png" alt="2 to 4 decoder with enable" width="380">

*Fig: 2 to 4 decoder with enable*

**Enable (E):** decoder works only when enable is active, otherwise all outputs are 0. Enable is used to make bigger decoders.

**3-to-8 decoder (binary to octal):**

<img src="images/lst/u3_decoder_3to8.png" alt="3 to 8 line decoder" width="380">

*Fig: 3 to 8 line decoder*

$Y_0=x'y'z'$, $Y_1=x'y'z$, $Y_2=x'yz'$, $Y_3=x'yz$, $Y_4=xy'z'$, $Y_5=xy'z$, $Y_6=xyz'$, $Y_7=xyz$.

**BCD to decimal (4-to-10) decoder:** 4 inputs, 10 outputs; for 1010 to 1111 all outputs are 0.

**3-to-8 decoder using two 2-to-4:**

<img src="images/lst/u3_decoder_3to8_from_2to4.png" alt="3 to 8 decoder using two 2 to 4 decoders" width="380">

*Fig: 3 to 8 decoder using two 2 to 4 decoders*

MSB A goes to the enables: A = 0 selects the first decoder, A = 1 selects the second.

**4-to-16 decoder using two 3-to-8:** (imp)

<img src="images/lst/u3_decoder_4to16_from_3to8.png" alt="4 to 16 decoder using 3 to 8 decoders" width="380">

*Fig: 4 to 16 decoder using two 3 to 8 decoders*

**4-to-16 decoder using five 2-to-4:**

<img src="images/lst/u3_decoder_4to16_from_2to4.png" alt="4 to 16 decoder using 2 to 4 decoders" width="380">

*Fig: 4 to 16 decoder using 2 to 4 decoders*

First decoder (inputs A, B) enables one of the other four; C and D go to all four.

**Q. Implement a full adder using a 3-to-8 decoder.**

<img src="images/lst/u3_full_adder_using_decoder.png" alt="Full adder using 3 to 8 decoder" width="380">

*Fig: Full adder using 3 to 8 decoder*

**Sol:**

1. A, B, $C_{in}$ are the decoder inputs; outputs $D_0$ to $D_7$ are the minterms.
2. $S=\Sigma(1,2,4,7)$, so S = OR of $D_1,D_2,D_4,D_7$.
3. $C_{out}=\Sigma(3,5,6,7)$, so $C_{out}$ = OR of $D_3,D_5,D_6,D_7$.

**∴ one 3-to-8 decoder + two 4-input OR gates.**

**Verilog for 2-to-4 decoder:** (imp)

```verilog
// data flow
module decoder(input A, B, output [3:0] D);
  assign D[0] = ~A & ~B;
  assign D[1] = ~A &  B;
  assign D[2] =  A & ~B;
  assign D[3] =  A &  B;
endmodule

// behavioral
module decoder_b(input [1:0] A, output reg [3:0] D);
  always @(A)
    case (A)
      2'b00: D = 4'b0001;
      2'b01: D = 4'b0010;
      2'b10: D = 4'b0100;
      2'b11: D = 4'b1000;
    endcase
endmodule
```

**VHDL for 2-to-4 decoder:**

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity decoder is
  port (A : in std_logic_vector(1 downto 0);
        Y : out std_logic_vector(3 downto 0));
end decoder;

architecture dataflow of decoder is
begin
  with A select
    Y <= "0001" when "00",
         "0010" when "01",
         "0100" when "10",
         "1000" when others;
end dataflow;
```

### BCD to 7-segment decoder (imp)

<img src="images/lst/u3_bcd_7segment_block.png" alt="BCD to 7 segment decoder block diagram" width="380">

*Fig: BCD to 7 segment decoder, block diagram*

**Definition:** A BCD to 7-segment decoder is a combinational circuit that accepts a BCD digit (0 to 9) and gives seven outputs a to g that light the segments of a display to show that digit.

- A 7-segment display has seven LED segments a to g and shows 0 to 9. Used in calculators and watches.
- Inputs: BCD digit ABCD. Outputs: a, b, c, d, e, f, g (1 = glow). 1010 to 1111 are don't cares.
- Order: a top, b right top, c right bottom, d bottom, e left bottom, f left top, g middle.

| Digit | ABCD | a | b | c | d | e | f | g |
|---|---|---|---|---|---|---|---|---|
| 0 | 0000 | 1 | 1 | 1 | 1 | 1 | 1 | 0 |
| 1 | 0001 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| 2 | 0010 | 1 | 1 | 0 | 1 | 1 | 0 | 1 |
| 3 | 0011 | 1 | 1 | 1 | 1 | 0 | 0 | 1 |
| 4 | 0100 | 0 | 1 | 1 | 0 | 0 | 1 | 1 |
| 5 | 0101 | 1 | 0 | 1 | 1 | 0 | 1 | 1 |
| 6 | 0110 | 1 | 0 | 1 | 1 | 1 | 1 | 1 |
| 7 | 0111 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| 8 | 1000 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 9 | 1001 | 1 | 1 | 1 | 1 | 0 | 1 | 1 |

From seven K-maps (X at 10 to 15):

1. $a=A+C+BD+B'D'$
2. $b=B'+CD+C'D'$
3. $c=B+C'+D$
4. $d=A+B'C+B'D'+BC'D+CD'$
5. $e=B'D'+CD'$
6. $f=A+BC'+BD'+C'D'$
7. $g=A+BC'+B'C+CD'$

Note: in d the term $CD'$ must be there, otherwise segment d will not glow for 6.

<img src="images/lst/u3_bcd_7segment_logic.png" alt="BCD to 7 segment decoder logic circuit" width="380">

*Fig: BCD to 7 segment decoder, logic circuit*

### Encoders
**Def:** An **encoder** is a digital circuit with **$m\le 2^n$ input lines and n output lines**. The outputs give the binary code of the input line which is 1. It is the reverse of a decoder.

**8-to-3 (octal to binary) encoder:**

<img src="images/lst/u3_octal_to_binary_encoder.png" alt="Octal to binary encoder" width="380">

*Fig: Octal to binary (8 to 3) encoder*

Only one input is assumed to be 1 at a time.

> $Y_2=D_4+D_5+D_6+D_7,\quad Y_1=D_2+D_3+D_6+D_7,\quad Y_0=D_1+D_3+D_5+D_7$

**Decimal to BCD encoder:** 10 inputs ($D_0$ to $D_9$), 4 outputs.

> $A_3=D_8+D_9,\ A_2=D_4+D_5+D_6+D_7,\ A_1=D_2+D_3+D_6+D_7,\ A_0=D_1+D_3+D_5+D_7+D_9$

**Priority encoder:** (imp) if two or more inputs are 1 at the same time, the input having the **highest priority** takes precedence.

<img src="images/lst/u3_priority_encoder_4to2.png" alt="4 to 2 priority encoder" width="380">

*Fig: 4 to 2 priority encoder*

| $D_3$ | $D_2$ | $D_1$ | $D_0$ | $Y_1$ | $Y_0$ | V |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X | X | 0 |
| 0 | 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 0 | 1 | X | 0 | 1 | 1 |
| 0 | 1 | X | X | 1 | 0 | 1 |
| 1 | X | X | X | 1 | 1 | 1 |

> $Y_1=D_2+D_3,\quad Y_0=D_3+D_1D_2',\quad V=D_0+D_1+D_2+D_3$

$D_3$ has the highest priority. V = valid output indicator; V = 0 means no input is active.

### Multiplexers (imp)
**Def:** A **multiplexer** is a combinational circuit that selects binary information from **one of many input lines** and directs it to a **single output line**. The selection is controlled by select lines.

- $2^n$ inputs, n select lines, 1 output, so called **$2^n\times1$ MUX**.
- Also called **data selector**.

**2×1 MUX:**

<img src="images/lst/u3_mux_2x1.png" alt="2x1 multiplexer" width="380">

*Fig: 2×1 multiplexer*

| S | Y |
|---|---|
| 0 | $I_0$ |
| 1 | $I_1$ |

> $Y=S'I_0+SI_1$

**4×1 MUX:**

<img src="images/lst/u3_mux_4x1.png" alt="4x1 multiplexer" width="380">

*Fig: 4×1 multiplexer*

| $S_1$ | $S_0$ | Y |
|---|---|---|
| 0 | 0 | $I_0$ |
| 0 | 1 | $I_1$ |
| 1 | 0 | $I_2$ |
| 1 | 1 | $I_3$ |

> $Y=S_1'S_0'I_0+S_1'S_0I_1+S_1S_0'I_2+S_1S_0I_3$

**4×1 MUX using 2×1 MUX:** three 2×1 MUX are needed.

<img src="images/lst/u3_mux_4x1_from_2x1.png" alt="4x1 MUX using 2x1 MUX" width="380">

*Fig: 4×1 MUX using three 2×1 MUX*

**8×1 MUX:**

<img src="images/lst/u3_mux_8x1.png" alt="8x1 multiplexer" width="380">

*Fig: 8×1 multiplexer*

8×1 needs **seven** 2×1 MUX, or two 4×1 MUX + one more MUX.

**Gates using 2×1 MUX** (B on select line):

| Gate | $I_0$ | $I_1$ |
|---|---|---|
| NOT (A on select) | 1 | 0 |
| AND | 0 | A |
| OR | A | 1 |
| NAND | 1 | A' |
| NOR | A' | 0 |
| XOR | A | A' |
| XNOR | A' | A |

With a 4×1 MUX just put the truth table on the inputs. Ex: XNOR: $I_0I_1I_2I_3$ = 1, 0, 0, 1.

**Q. Implement $F(A,B,C,D)=\Sigma m(0,1,3,4,8,9,15)$ using 8×1 MUX.** (imp)

<img src="images/lst/u3_mux_function_example.png" alt="F using 8x1 MUX" width="380">

*Fig: F = Σm(0,1,3,4,8,9,15) using 8×1 MUX*

**Sol:** 4 variables, so use $2^{4-1}=8$, i.e. 8×1 MUX. B, C, D go to select lines and A to the inputs.

1. Draw the implementation table and circle the minterms of F.
2. Both circled → 1, none → 0, only upper → A', only lower → A.

| Input | $I_0$ | $I_1$ | $I_2$ | $I_3$ | $I_4$ | $I_5$ | $I_6$ | $I_7$ |
|---|---|---|---|---|---|---|---|---|
| A' row | **0** | **1** | 2 | **3** | **4** | 5 | 6 | 7 |
| A row | **8** | **9** | 10 | 11 | 12 | 13 | 14 | **15** |
| Connect | 1 | 1 | 0 | A' | A' | 0 | 0 | A |

**∴ $I_0=I_1=1$, $I_3=I_4=A'$, $I_7=A$, others 0.**

**Q. Implement full adder using 4×1 MUX.** (imp)

<img src="images/lst/u3_full_adder_mux.png" alt="Full adder using 4x1 MUX" width="380">

*Fig: Full adder using two 4×1 MUX*

**Sol:** A, B on select lines. Write S and $C_{out}$ in terms of $C_{in}$ for each AB.

| A B | S | $C_{out}$ |
|---|---|---|
| 0 0 | $C_{in}$ | 0 |
| 0 1 | $C_{in}'$ | $C_{in}$ |
| 1 0 | $C_{in}'$ | $C_{in}$ |
| 1 1 | $C_{in}$ | 1 |

**∴ S inputs: $C_{in},C_{in}',C_{in}',C_{in}$ and $C_{out}$ inputs: $0,C_{in},C_{in},1$.**

**Shannon's expansion theorem:** any function can be expanded about a variable, so it can be made with a 2×1 MUX.

> $F(A,B,\dots)=A'\,F(0,B,\dots)+A\,F(1,B,\dots)$

Ex: $F=AB+A'C$ gives $F(0)=C$, $F(1)=B$, so 2×1 MUX with $S=A$, $I_0=C$, $I_1=B$.

**Verilog for MUX:** (imp)

```verilog
// 2x1 MUX, data flow
module mux2(input I0, I1, S, output Y);
  assign Y = S ? I1 : I0;
endmodule

// 4x1 MUX, data flow
module mux4(input [3:0] I, input S1, S0, output Y);
  assign Y = (~S1 & ~S0 & I[0]) | (~S1 & S0 & I[1]) |
             ( S1 & ~S0 & I[2]) | ( S1 & S0 & I[3]);
endmodule

// 4x1 MUX, behavioral
module mux4b(input [3:0] I, input [1:0] S, output reg Y);
  always @(I or S)
    case (S)
      2'b00: Y = I[0];
      2'b01: Y = I[1];
      2'b10: Y = I[2];
      2'b11: Y = I[3];
    endcase
endmodule

// 4x1 MUX using 2x1 MUX, structural
module mux4s(input [3:0] I, input S1, S0, output Y);
  wire w1, w2;
  mux2 m1(I[0], I[1], S0, w1);
  mux2 m2(I[2], I[3], S0, w2);
  mux2 m3(w1, w2, S1, Y);
endmodule
```

**VHDL for 4×1 MUX, and 4×1 using 2×1:**

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity mux4 is
  port (I : in std_logic_vector(3 downto 0);
        S : in std_logic_vector(1 downto 0);
        Y : out std_logic);
end mux4;

architecture dataflow of mux4 is
begin
  with S select
    Y <= I(0) when "00",
         I(1) when "01",
         I(2) when "10",
         I(3) when others;
end dataflow;

-- same 4x1 MUX using 2x1 MUX (entity mux2: ports A, B, Sel, Y)
architecture struct of mux4 is
  component mux2
    port (A, B, Sel : in std_logic; Y : out std_logic);
  end component;
  signal w1, w2 : std_logic;
begin
  m1 : mux2 port map (I(0), I(1), S(0), w1);
  m2 : mux2 port map (I(2), I(3), S(0), w2);
  m3 : mux2 port map (w1, w2, S(1), Y);
end struct;
```

### Demultiplexer
**Def:** A **demultiplexer** is a combinational circuit that takes data from a **single input line** and transmits it to **one of several output lines**. The output line is chosen by the select lines.

- 1 input, n select lines, $2^n$ outputs, so called **$1\times2^n$ DEMUX**. Also called **data distributor**.
- A decoder with enable works as a demux (enable = data input).

<img src="images/lst/u3_demux_1x4.png" alt="1x4 demultiplexer" width="380">

*Fig: 1×4 demultiplexer*

$Y_0=S_1'S_0'I$, $Y_1=S_1'S_0I$, $Y_2=S_1S_0'I$, $Y_3=S_1S_0I$.

<img src="images/lst/u3_demux_1x8.png" alt="1x8 demultiplexer" width="380">

*Fig: 1×8 demultiplexer*

1×4 demux needs three 1×2 demux; 1×8 needs seven 1×2 demux.

**Differences:** (imp)

| Decoder | Encoder |
|---|---|
| n inputs, $2^n$ outputs | $2^n$ inputs, n outputs |
| Binary code to one active line | One active line to binary code |
| Made with AND gates | Made with OR gates |
| Ex: 3 to 8, BCD to 7-segment | Ex: octal to binary, priority encoder |

| Decoder | Multiplexer |
|---|---|
| n inputs, $2^n$ outputs | $2^n$ inputs, 1 output |
| No select lines | n select lines |
| Outputs are minterms of inputs | Output is one of the inputs |
| Used in memory addressing | Used as data selector |

| Decoder | Demultiplexer |
|---|---|
| Has no data input | Has one data input |
| n inputs decide the active output | n select lines decide the output |
| Detects a code | Distributes data |

| Multiplexer | Demultiplexer |
|---|---|
| Many inputs, one output | One input, many outputs |
| Data selector | Data distributor |
| Parallel to serial | Serial to parallel |

### Half adder and full adder (imp)
**Half adder:** a combinational circuit that adds **two one-bit numbers** and gives two outputs, sum and carry.

**Full adder:** a combinational circuit that adds **three bits** (two bits and a carry bit) and gives sum and carry.

| A | B | S | C |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

<img src="images/lst/u3_half_adder.png" alt="Half adder" width="380">

*Fig: Half adder*

> $S=A'B+AB'=A\oplus B,\qquad C=AB$

<img src="images/lst/u3_half_adder_nand.png" alt="Half adder using NAND gates" width="380">

*Fig: Half adder using NAND gates (5 NAND)*

With NOR gates also 5 are needed.

**Drawback of half adder:** in the second and higher columns we must add two bits plus the carry from the previous column. Half adder cannot do it, so full adder is used.

**Full adder:**

| A | B | $C_{in}$ | S | $C_{out}$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |

S: K-map of Σ(1,2,4,7) is a checkerboard, no groups, so XOR:

1. $S=A'B'C_{in}+A'BC_{in}'+AB'C_{in}'+ABC_{in}$
2. $=(A'B+AB')C_{in}'+(A'B'+AB)C_{in}$
3. $=(A\oplus B)C_{in}'+(A\oplus B)'C_{in}$

> $S=A\oplus B\oplus C_{in},\qquad C_{out}=AB+AC_{in}+BC_{in}$

$C_{out}$ = Σ(3,5,6,7): pairs (6,7) = AB, (5,7) = $AC_{in}$, (3,7) = $BC_{in}$.

<img src="images/lst/u3_full_adder.png" alt="Full adder logic circuit" width="380">

*Fig: Full adder*

**FA using two half adders + OR gate:** $C_{out}=(A\oplus B)C_{in}+AB$.

<img src="images/lst/u3_full_adder_two_half_adders.png" alt="Full adder using two half adders" width="380">

*Fig: Full adder using two half adders*

**FA using NAND only (9 gates):** let $X=A\oplus B=((A(AB)')'\,(B(AB)')')'$, then $S=X\oplus C_{in}$ in the same way and $C_{out}=((XC_{in})'(AB)')'$.

<img src="images/lst/u3_full_adder_nand.png" alt="Full adder using NAND gates" width="380">

*Fig: Full adder using NAND gates (9 gates)*

<img src="images/lst/u3_full_adder_nor.png" alt="Full adder using NOR gates" width="380">

*Fig: Full adder using NOR gates*

**Verilog for HA and FA:** (imp)

```verilog
module halfadder(input A, B, output S, C);
  assign S = A ^ B;
  assign C = A & B;
endmodule

// FA, data flow
module fulladder(input A, B, Cin, output S, Cout);
  assign S = A ^ B ^ Cin;
  assign Cout = (A & B) | (A & Cin) | (B & Cin);
endmodule

// FA, gate-level
module fa_gate(input A, B, Cin, output S, Cout);
  wire a1, a2, a3;
  xor (S, A, B, Cin);
  and (a1, A, B);
  and (a2, A, Cin);
  and (a3, B, Cin);
  or  (Cout, a1, a2, a3);
endmodule

// FA using two half adders, structural
module fa_struct(input A, B, Cin, output S, Cout);
  wire s1, c1, c2;
  halfadder HA1(A, B, s1, c1);
  halfadder HA2(s1, Cin, S, c2);
  or (Cout, c1, c2);
endmodule
```

**VHDL for full adder:** (imp)

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity fulladder is
  port (A, B, Cin : in std_logic;
        S, Cout : out std_logic);
end fulladder;

architecture dataflow of fulladder is
begin
  S <= A xor B xor Cin;
  Cout <= (A and B) or (A and Cin) or (B and Cin);
end dataflow;
```

### Parallel (ripple carry) adder
**Def:** A **parallel adder** is a digital circuit that adds two n-bit binary numbers at a time. A 4-bit parallel adder is made by cascading **4 full adders**; carry-out of each FA is the carry-in of the next, so it is also called **ripple carry adder**.

<img src="images/lst/u3_ripple_carry_adder_4bit.png" alt="4-bit parallel adder" width="380">

*Fig: 4-bit parallel (ripple carry) adder*

1. Inputs: $A_3A_2A_1A_0$, $B_3B_2B_1B_0$ and input carry $C_0$.
2. FA0 adds $A_0, B_0, C_0$ and gives $S_0$ and carry $C_1$.
3. $C_1$ goes to FA1, which gives $S_1$ and $C_2$, and so on.
4. The last full adder gives $S_3$ and the output carry $C_4$.
5. Two 4-bit adders cascaded give an 8-bit adder (IC 7483 is a 4-bit adder).
6. **Drawback:** slow, because each stage waits for the carry of the previous stage (carry propagation delay). The look-ahead carry adder removes this delay.

**Verilog code** (first module uses data flow, second uses four full adders):

```verilog
module adder4(input [3:0] A, B, input Cin, output [3:0] SUM, output Cout);
  assign {Cout, SUM} = A + B + Cin;
endmodule

// using four full adders
module ripple4(input [3:0] A, B, input Cin, output [3:0] S, output Cout);
  wire c1, c2, c3;
  fulladder f0(A[0], B[0], Cin, S[0], c1);
  fulladder f1(A[1], B[1], c1, S[1], c2);
  fulladder f2(A[2], B[2], c2, S[2], c3);
  fulladder f3(A[3], B[3], c3, S[3], Cout);
endmodule
```

### Look-ahead carry adder (imp)
In the parallel adder the speed depends on the time taken by the carry to ripple through all stages. In the **look-ahead carry adder** the carry of all stages is generated **at the same time** from the inputs.

<img src="images/lst/u3_carry_lookahead_adder.png" alt="4-bit look-ahead carry adder" width="380">

*Fig: 4-bit adder with look-ahead carry*

- **Carry propagate:** $P_i=A_i\oplus B_i$ (carry passes from $C_{i-1}$ to $C_i$).
- **Carry generate:** $G_i=A_iB_i$ (carry is produced when both bits are 1).

> $C_i=G_i+P_iC_{i-1},\qquad S_i=P_i\oplus C_{i-1}$

Let $C_{-1}$ be the input carry. Then:

1. $C_0=G_0+P_0C_{-1}$
2. $C_1=G_1+P_1C_0=G_1+P_1G_0+P_1P_0C_{-1}$
3. $C_2=G_2+P_2G_1+P_2P_1G_0+P_2P_1P_0C_{-1}$
4. $C_3=G_3+P_3G_2+P_3P_2G_1+P_3P_2P_1G_0+P_3P_2P_1P_0C_{-1}$

All carries depend only on P, G and $C_{-1}$, so all come together. Fast, but needs more gates.

<img src="images/lst/u3_carry_lookahead_generator.png" alt="Look-ahead carry generator" width="380">

*Fig: Look-ahead carry generator*

### Half subtractor and full subtractor
**Half subtractor:** subtracts one bit B from one bit A and gives **difference d** and **borrow b**.

**Full subtractor:** subtracts three one-bit numbers A, B, $b_i$ (minuend, subtrahend, borrow) and gives difference d and borrow $b_o$.

| A | B | b | d |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 0 | 0 |

<img src="images/lst/u3_half_subtractor.png" alt="Half subtractor" width="380">

*Fig: Half subtractor*

> $d=A\oplus B,\qquad b=A'B$

NAND form: $b=(B\cdot(AB)')$, so half subtractor also needs 5 NAND gates.

**Q. Design a full subtractor.** (imp)

<img src="images/lst/u3_full_subtractor.png" alt="Full subtractor" width="380">

*Fig: Full subtractor*

**Sol:**

| A B $b_i$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| d | 0 | 1 | 1 | 0 | 1 | 0 | 0 | 1 |
| $b_o$ | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

1. d = Σ(1,2,4,7), checkerboard, so $d=A\oplus B\oplus b_i$.
2. $b_o$ = Σ(1,2,3,7): pairs (1,3) = $A'b_i$, (2,3) = $A'B$, (3,7) = $Bb_i$.

> $d=A\oplus B\oplus b_i,\qquad b_o=A'B+A'b_i+Bb_i$

**FS using two half subtractors + OR:** $b_o=A'B+(A\oplus B)'b_i$.

<img src="images/lst/u3_full_subtractor_two_half_subtractors.png" alt="Full subtractor using two half subtractors" width="380">

*Fig: Full subtractor using two half subtractors*

### 4-bit adder / subtractor (imp)

<img src="images/lst/u3_adder_subtractor_4bit.png" alt="4-bit adder subtractor" width="380">

*Fig: 4-bit 2's complement adder / subtractor*

**Definition:** A 4-bit adder-subtractor is a combinational circuit that adds or subtracts two 4-bit numbers using the same four full adders, controlled by a mode signal.

Subtraction is done by addition: A − B = A + (2's complement of B) = A + (1's complement of B) + 1.

- Four full adders and four EX-OR gates are used; one EX-OR gate with each full adder, controlled by signal $\overline{A}/S$.
- **$\overline{A}/S=0$:** XOR gives B, carry-in = 0, so output = A + B (adder).
- **$\overline{A}/S=1$:** XOR gives B', carry-in = 1, so output = A + B' + 1 = A − B (subtractor).
- Final carry $C_3$ is neglected. Overflow $V=C_3\oplus C_2$.
- **Advantage:** one circuit does both addition and subtraction, so hardware is saved (used in the ALU).

### Binary multiplier

<img src="images/lst/u3_multiplier_2x2.png" alt="2-bit by 2-bit multiplier" width="380">

*Fig: 2-bit by 2-bit multiplier (4 AND + 2 HA)*

**Def:** Multiplication uses **AND gates** for partial products and **adders** to add them.

For $A_1A_0\times B_1B_0$:

1. $C_0=A_0B_0$
2. $C_1=A_1B_0\oplus A_0B_1$ (first HA, carry $c$)
3. $C_2=A_1B_1\oplus c$, $C_3$ = carry of second HA

Ex: 11 × 10 = 00 + 110 = 0110, i.e. 3 × 2 = 6.

- J bits × K bits: J·K AND gates, (J − 1) K-bit adders, product of (J + K) bits.

```vhdl
library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity mult is
  port (A, B : in std_logic_vector(3 downto 0);
        P : out std_logic_vector(7 downto 0));
end mult;

architecture behav of mult is
begin
  P <= std_logic_vector(unsigned(A) * unsigned(B));
end behav;
```

### Magnitude comparator
**Def:** A **magnitude comparator** is a combinational circuit that compares two numbers A and B and gives three outputs: A > B, A = B, A < B. For n-bit numbers the truth table has $2^{2n}$ rows.

**1-bit comparator:**

<img src="images/lst/u3_comparator_1bit.png" alt="1-bit comparator" width="380">

*Fig: 1-bit magnitude comparator*

| A | B | A > B | A = B | A < B |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | 1 | 0 |

> $(A>B)=AB',\quad (A=B)=A\odot B,\quad (A<B)=A'B$

**2-bit comparator** ($A_1A_0$ and $B_1B_0$): check MSB first; if equal, check the next bit.

1. $(A>B)=A_1B_1'+(A_1\odot B_1)A_0B_0'$
2. $(A=B)=(A_1\odot B_1)(A_0\odot B_0)$
3. $(A<B)=A_1'B_1+(A_1\odot B_1)A_0'B_0$

**4-bit comparator:** same way, let $x_i=A_i\odot B_i$:

1. $(A>B)=A_3B_3'+x_3A_2B_2'+x_3x_2A_1B_1'+x_3x_2x_1A_0B_0'$
2. $(A=B)=x_3x_2x_1x_0$
3. $(A<B)=A_3'B_3+x_3A_2'B_2+x_3x_2A_1'B_1+x_3x_2x_1A_0'B_0$

```verilog
module comparator(input [3:0] A, B, output GT, EQ, LT);
  assign GT = (A > B);
  assign EQ = (A == B);
  assign LT = (A < B);
endmodule
```

### Static hazard
**Def:** A **hazard** is an unwanted short pulse (glitch) at the output when one input changes, because of different gate delays.

- **Static-1 hazard:** output should stay 1 but goes to 0 for a moment.
- **Static-0 hazard:** output should stay 0 but goes to 1 for a moment.
- **Removal:** in the K-map add an extra group which covers the two adjacent 1s that are in different groups. Ex: $F=AB+A'C$ has a hazard at B = C = 1; write $F=AB+A'C+BC$.

### Unit 3 - 2 marks
- **Combinational vs sequential?** Output depends on present inputs only / on present inputs and previous outputs (memory needed).
- **HDL?** A language that describes digital hardware in textual form. Ex: VHDL, Verilog.
- **Logic synthesis?** Automatic conversion of HDL into an optimized gate netlist.
- **Logic simulation?** Simulator reads the HDL and gives the timing diagram, so behaviour is known before making the hardware. Stimulus is called test bench.
- **Why look-ahead carry adder?** All carries are generated at the same time, so no ripple delay.
- **Data selector / data distributor?** Multiplexer / demultiplexer.
- **Decoder vs demux?** Demux is a decoder whose enable is used as data input.
- **Define encoder.** Circuit with $2^n$ inputs and n outputs, gives binary code of the active input.
- **Define decoder.** Circuit with n inputs and $2^n$ outputs, only one output active for each input.
- **Drawback of normal encoder?** If two inputs are 1 together, output is wrong; priority encoder solves it.
- **Select lines in 16×1 MUX?** 4.
- **Gates in HA and FA using NAND only?** 5 and 9.

## Unit 4 - Sequential Circuits

### Definitions
**Def:** A **sequential logic circuit** is a digital circuit whose outputs depend on the **present inputs and the past outputs**. It is a combinational circuit + memory elements (latches or flip-flops) with feedback. The stored binary information is called the **state** of the circuit.

- Inputs to the combinational part: **external inputs** (not controlled by the circuit) and **internal inputs** (from the previous output state).
- **Clock signal:** a periodic signal; when ON time = OFF time it is a square wave.

**Triggering:** the clock change which makes the output change.

- **Level (pulse) triggering:** output changes while the clock is HIGH (+ve level) or LOW (−ve level).
- **Edge triggering:** output changes only at the rising edge (+ve) or falling edge (−ve). In the symbol, > means edge triggered and a bubble means −ve edge.

| Combinational | Sequential |
|---|---|
| Outputs depend on present inputs only | Depend on present inputs and past outputs |
| No memory | Memory needed |
| No clock, no feedback | Clock and feedback present |
| Faster, easy to design | Slower, difficult to design |
| Ex: parallel adder, MUX, decoder | Ex: serial adder, FF, registers, counters |

| Synchronous sequential | Asynchronous sequential |
|---|---|
| State changes only with the clock | State changes when input changes, no clock |
| Memory: clocked flip-flops | Memory: latches or delay elements |
| Easy to design | Difficult to design |
| Slower (waits for clock) | Faster |

### Latches (imp)
**Def:** A **latch** is a sequential circuit which stores **1 bit** based on the inputs at that instant. It has no clock (inputs are asynchronous) and is **level sensitive**.

- **1-bit memory cell:** two inverters connected back to back. One gives Q and the other Q'. It has two stable states, so it is called **bistable multivibrator**.

**SR latch:** two cross-coupled NOR (or NAND) gates, inputs S (set) and R (reset). It is the basic block of all flip-flops.

<img src="images/lst/u4_sr_latch_nor.png" alt="SR latch using NOR gates" width="380">

*Fig: SR latch using NOR gates*

<img src="images/lst/u4_sr_latch_nand.png" alt="SR latch using NAND gates" width="380">

*Fig: SR latch using NAND gates*

| S | R | $Q_{n+1}$ | State |
|---|---|---|---|
| 0 | 0 | $Q_n$ | No change |
| 0 | 1 | 0 | Reset |
| 1 | 0 | 1 | Set |
| 1 | 1 | ? | Invalid (undetermined) |

**Gated SR latch:** works only when enable E = 1. When E = 0, no change.

<img src="images/lst/u4_gated_sr_latch_nand.png" alt="Gated SR latch using NAND gates" width="380">

*Fig: Gated SR latch using NAND gates*

<img src="images/lst/u4_gated_sr_latch_and_nor.png" alt="Gated SR latch using AND and NOR gates" width="380">

*Fig: Gated SR latch using AND and NOR gates*

**D latch:** output follows the input D, $Q_{n+1}=D$, after the delay of the latch. Gated D latch follows D only when E = 1, so it is called **transparent latch**.

> $Q_{n+1}=E\cdot D+E'\cdot Q_n$

<img src="images/lst/u4_gated_d_latch_nand.png" alt="Gated D latch using NAND gates" width="380">

*Fig: Gated D latch using NAND gates*

<img src="images/lst/u4_gated_d_latch_and_nor.png" alt="Gated D latch using AND and NOR gates" width="380">

*Fig: Gated D latch using AND and NOR gates*

Advantages of latch: simple, fast, low power, low cost. Disadvantages: no clock, can go to unstable state, timing is difficult.

| Latch | Flip-flop |
|---|---|
| No clock (only enable) | Has clock |
| Level triggered | Edge triggered |
| Output changes any time when enabled | Output changes only at the clock edge |
| Asynchronous | Synchronous |
| Less gates, less power | More gates, more power |
| Used in asynchronous circuits | Used in registers, counters |

### Flip-flops (imp)
**Def:** A **flip-flop** is a 1-bit memory element with two stable states, whose output changes with the inputs **only when the clock signal is present**.

**SR flip-flop:**

<img src="images/lst/u4_sr_flipflop.png" alt="SR flip-flop" width="380">

*Fig: SR flip-flop, symbol and NAND circuit*

- S = 1, R = 0 → Q = 1 (set). S = 0, R = 1 → Q = 0 (reset). S = R = 0 → no change.
- S = R = 1 → both outputs try to become 1, so **invalid**. This is the drawback.

**JK flip-flop:** improved SR flip-flop. The invalid state is removed by giving **feedback** from the outputs, so S = JQ', R = KQ.

<img src="images/lst/u4_jk_flipflop.png" alt="JK flip-flop" width="380">

*Fig: JK flip-flop, symbol and NAND circuit*

- J = 0, K = 0 → no change. J = 0, K = 1 → reset. J = 1, K = 0 → set.
- J = K = 1: if Q = 0 then S = 1, R = 0, so Q becomes 1; if Q = 1 then S = 0, R = 1, so Q becomes 0. So it **toggles**.

<img src="images/lst/u4_jk_timing.png" alt="JK flip-flop timing diagram" width="380">

*Fig: JK flip-flop timing diagram*

**D flip-flop:** data or delay flip-flop. Made from SR with S = D, R = D'. Output = input D at the clock.

<img src="images/lst/u4_d_flipflop.png" alt="D flip-flop" width="380">

*Fig: D flip-flop, symbol and circuit*

**T flip-flop:** toggle flip-flop. Made from JK by connecting J and K together.

<img src="images/lst/u4_t_flipflop.png" alt="T flip-flop" width="380">

*Fig: T flip-flop, symbol and NAND circuit*

**Truth tables:** ($Q$ = present state $Q_n$, $Q^+$ = next state $Q_{n+1}$)

| S | R | $Q^+$ | | J | K | $Q^+$ |
|---|---|---|---|---|---|---|
| 0 | 0 | Q (no change) | | 0 | 0 | Q (no change) |
| 0 | 1 | 0 | | 0 | 1 | 0 |
| 1 | 0 | 1 | | 1 | 0 | 1 |
| 1 | 1 | invalid | | 1 | 1 | Q' (toggle) |

| D | $Q^+$ | | T | $Q^+$ |
|---|---|---|---|---|
| 0 | 0 | | 0 | Q |
| 1 | 1 | | 1 | Q' |

**Three terms:**

- **Characteristic table:** gives the next state $Q_{n+1}$ for given inputs and present state $Q_n$.
- **Characteristic equation:** Boolean equation of $Q_{n+1}$ in terms of inputs and $Q_n$.
- **Excitation table:** gives the **inputs required** for a given change from $Q_n$ to $Q_{n+1}$.

**Characteristic table of SR and JK:**

| Inputs | $Q_n$ | $Q_{n+1}$ (SR) | $Q_{n+1}$ (JK) |
|---|---|---|---|
| 00 | 0 | 0 | 0 |
| 00 | 1 | 1 | 1 |
| 01 | 0 | 0 | 0 |
| 01 | 1 | 0 | 0 |
| 10 | 0 | 1 | 1 |
| 10 | 1 | 1 | 1 |
| 11 | 0 | X | 1 |
| 11 | 1 | X | 0 |

**Characteristic equations:** (imp)

> SR: $Q_{n+1}=S+R'Q_n\ (SR=0)$, JK: $Q_{n+1}=JQ_n'+K'Q_n$, D: $Q_{n+1}=D$, T: $Q_{n+1}=T\oplus Q_n$

**Excitation table:** (imp)

| $Q_n$ → $Q_{n+1}$ | S R | J K | D | T |
|---|---|---|---|---|
| 0 → 0 | 0 X | 0 X | 0 | 0 |
| 0 → 1 | 1 0 | 1 X | 1 | 1 |
| 1 → 0 | 0 1 | X 1 | 0 | 1 |
| 1 → 1 | X 0 | X 0 | 1 | 0 |

**State diagrams:**

<img src="images/lst/u4_ff_state_diagrams.png" alt="State diagrams of SR, JK, D, T flip-flops" width="380">

*Fig: State diagrams of all flip-flops*

**Timing terms:**

- **Setup time:** minimum time the data must be stable **before** the clock edge.
- **Hold time:** minimum time the data must be stable **after** the clock edge.
- **Propagation delay:** time from the clock edge to the change in output ($t_{PLH}$ for LOW to HIGH, $t_{PHL}$ for HIGH to LOW, measured at 50 %).
- **Preset / clear:** direct (asynchronous) inputs which make Q = 1 / Q = 0 without clock.

**Applications of flip-flops:** memory element, data transfer and conversion (serial to parallel, parallel to serial), delay element, frequency division (one FF divides frequency by 2), counters and registers.

### Race-around condition (imp)

<img src="images/lst/u4_race_around.png" alt="Race around condition" width="380">

*Fig: Race-around condition (J = K = 1)*

**Def:** In a JK flip-flop when **J = K = 1** and the clock pulse stays high for a long time, the output keeps on toggling 0 → 1 → 0 → 1 after every Δt. At the end of the pulse **Q is uncertain**. This is called race-around condition.

- Δt = propagation delay of the gates, $t_p$ = clock pulse width.
- It happens because the outputs are fed back to the inputs while the clock is still high.

> Race-around occurs when $t_p\ge\Delta t$ with $J=K=1$

**How to avoid:**

1. Keep $t_p<\Delta t$. Not practical, as Δt is only a few ns.
2. Use edge triggering.
3. Use **master-slave flip-flop** (best way).

### Master-slave JK flip-flop (imp)

<img src="images/lst/u4_master_slave_jk_block.png" alt="Master slave JK block diagram" width="380">

*Fig: Master-slave JK flip-flop, block diagram*

**Def:** Two JK flip-flops connected in series. First is the **master**, second is the **slave**. Master's outputs go to the slave's inputs, and the slave's outputs are fed back to the master's inputs. Clock goes directly to the master and through a **NOT gate** to the slave.

**Working:**

1. Clock = 1: master works and takes J, K. Slave is off, so Q does not change.
2. Clock = 0: master is off. Slave works and copies the master's output to Q.
3. J = 1, K = 0: master sets at clock 1, slave sets at clock 0.
4. J = 0, K = 1: master resets, then slave resets.
5. J = K = 1: master toggles once, then slave copies it. Feedback to the master changes only when the master is off, so it **cannot toggle again**.

∴ Output changes only once per clock pulse, so race-around is removed.

<img src="images/lst/u4_master_slave_jk_circuit.png" alt="Master slave JK NAND circuit" width="380">

*Fig: Master-slave JK flip-flop, NAND circuit*

<img src="images/lst/u4_master_slave_jk_timing.png" alt="Master slave JK timing diagram" width="380">

*Fig: Master-slave JK flip-flop, timing diagram*

**Master-slave SR flip-flop:** same thing with two SR flip-flops and a NOT gate in the clock of the slave. No feedback from slave to master, so S = R = 1 is still invalid.

### Flip-flop conversion (imp)
**Def:** Making the **required** flip-flop from the **available** flip-flop + gates.

1. Write the characteristic table of the **required** FF.
2. Add the excitation table of the **available** FF.
3. Draw K-maps for the available FF inputs.
4. Draw the circuit.

| Required ← available | Equation |
|---|---|
| D ← SR | $S=D,\ R=D'$ |
| T ← SR | $S=TQ_n',\ R=TQ_n$ |
| JK ← SR | $S=JQ_n',\ R=KQ_n$ |
| T ← JK | $J=K=T$ |
| D ← JK | $J=D,\ K=D'$ |
| SR ← JK | $J=S,\ K=R$ |
| T ← D | $D=T\oplus Q_n$ |
| SR ← D | $D=S+R'Q_n$ |
| JK ← D | $D=JQ_n'+K'Q_n$ |
| D ← T | $T=D\oplus Q_n$ |
| SR ← T | $T=SQ_n'+RQ_n$ |
| JK ← T | $T=JQ_n'+KQ_n$ |

**Q. Convert JK flip-flop to SR flip-flop.** (imp)

**Sol:** Required: SR. Available: JK.

| S R Q | 000 | 001 | 010 | 011 | 100 | 101 | 11– |
|---|---|---|---|---|---|---|---|
| $Q^+$ | 0 | 1 | 0 | 0 | 1 | 1 | invalid |
| J K | 0X | X0 | 0X | X1 | 1X | X0 | XX |

1. K-map of J: 1 at 100, 0 at 000 and 010, so J = S.
2. K-map of K: 1 at 011, 0 at 001 and 101, so K = R.

**∴ J = S and K = R** (connect S to J, R to K).

**Q. Convert JK flip-flop to D flip-flop.** (imp)

**Sol:**

| D | $Q_n$ | $Q_{n+1}$ | J | K |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X |
| 0 | 1 | 0 | X | 1 |
| 1 | 0 | 1 | 1 | X |
| 1 | 1 | 1 | X | 0 |

**∴ J = D and K = D'** (D directly to J, through a NOT gate to K).

**Q. Convert SR flip-flop to JK flip-flop.**

**Sol:**

| J | K | $Q_n$ | $Q_{n+1}$ | S | R |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | X |
| 0 | 0 | 1 | 1 | X | 0 |
| 0 | 1 | 0 | 0 | 0 | X |
| 0 | 1 | 1 | 0 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 1 | X | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 1 |

**∴ $S=JQ_n'$ and $R=KQ_n$** (two AND gates with feedback).

### Verilog and VHDL for flip-flops (imp)

**Definition:** Flip-flops are described in HDL using behavioral code that changes the output only at a clock edge.

**Points:**

1. A flip-flop is written in **behavioral** style using an `always` block.
2. `posedge clk` makes it edge triggered; a latch uses a level (`if (E)`).
3. `output reg Q` is used because Q is assigned inside `always`.
4. Non-blocking assignment `<=` is used for sequential circuits.
5. JK: J K = 00 no change, 01 reset, 10 set, 11 toggle (written with `case`).
6. T: if T = 1 then Q toggles, else no change. `rst` gives asynchronous reset.
7. In VHDL, `rising_edge(clk)` inside a `process` gives the positive edge.

```verilog
// D latch
module dlatch(input D, E, output reg Q);
  always @(D or E)
    if (E) Q <= D;
endmodule

// D flip-flop with asynchronous reset
module dff(input D, clk, rst, output reg Q);
  always @(posedge clk or posedge rst)
    if (rst) Q <= 0;
    else     Q <= D;
endmodule

// JK flip-flop
module jkff(input J, K, clk, output reg Q, output Qbar);
  initial Q = 0;
  assign Qbar = ~Q;
  always @(posedge clk)
    case ({J, K})
      2'b00: Q <= Q;    // no change
      2'b01: Q <= 0;    // reset
      2'b10: Q <= 1;    // set
      2'b11: Q <= ~Q;   // toggle
    endcase
endmodule

// T flip-flop
module tff(input T, clk, rst, output reg Q);
  always @(posedge clk or posedge rst)
    if (rst)    Q <= 0;
    else if (T) Q <= ~Q;
endmodule
```

```vhdl
-- D flip-flop
library ieee;
use ieee.std_logic_1164.all;

entity dff is
  port (D, clk : in std_logic; Q : out std_logic);
end dff;

architecture behav of dff is
begin
  process (clk)
  begin
    if rising_edge(clk) then
      Q <= D;
    end if;
  end process;
end behav;
```

### Analysis of sequential circuits
**Def:** Finding the state table and state diagram of a given circuit.

1. Write the FF **input equations** and the **output equation** from the circuit.
2. Put them in the characteristic equation to get the **next state equation**.
3. Make the **state table**.
4. Draw the **state diagram**.

**Q. $D_A=AX+BX$, $D_B=A'X$, $Y=(A+B)X'$. Find state table and state diagram.** (imp)

<img src="images/lst/u4_state_diagram_analysis.png" alt="State diagram" width="380">

*Fig: State diagram (arrow marked X/Y)*

**Sol:** For D flip-flop next state = D, so $A^+=AX+BX$, $B^+=A'X$.

| AB | X=0: $A^+B^+$ / Y | X=1: $A^+B^+$ / Y |
|---|---|---|
| 00 | 00 / 0 | 01 / 0 |
| 01 | 00 / 1 | 11 / 0 |
| 10 | 00 / 1 | 10 / 0 |
| 11 | 00 / 1 | 10 / 0 |

On X = 1 it goes 00 → 01 → 11 → 10 → 10. On X = 0 every state goes back to 00 with Y = 1 (Y = 0 from 00).

### Design of sequential circuits (SR, D, T, JK)
**Definition:** Design of a sequential circuit means finding the flip-flop input equations and the output equations from a state diagram or state table, and drawing the circuit.

1. Draw the **state diagram** and **state table**.
2. Choose the number of FFs ($2^n\ge$ number of states) and assign binary codes.
3. Write the **excitation table** for the chosen FF.
4. Draw **K-maps** for each FF input and output (unused states = X).
5. Draw the logic diagram and check it is **self-starting** (unused states come back to the main count).

A full example with all four flip-flops is in Unit 5.

### Registers
**Def:** A **register** is a group of flip-flops with a **common clock**, used to store binary data. One FF stores 1 bit, so an **n-bit register has n FFs** (mostly D FFs). A common clear makes all bits 0.

1. **Buffer register:** simplest register, only stores data. At the clock edge $Q_4Q_3Q_2Q_1=X_4X_3X_2X_1$.
2. **Shift register:** data moves one position left or right at every clock pulse.
3. Types of shift registers: SISO, SIPO, PISO, PIPO and bidirectional (universal).
4. **Load:** putting data into the register; **clear:** making all bits 0.
5. **Uses:** temporary storage, data transfer, serial to parallel conversion, counters (ring, Johnson).

### Shift registers (imp)
**Def:** A **shift register** is a register which can shift its data one position left or right at each clock pulse.

**Four types:** SISO, SIPO, PISO, PIPO.

**1. SISO (serial in serial out):** data enters one bit per clock and leaves one bit per clock. Slowest. Used as **time delay**.

<img src="images/lst/u4_siso.png" alt="SISO shift register" width="380">

*Fig: SISO shift register*

**2. SIPO (serial in parallel out):** data enters one bit per clock, all outputs are read together. Converts **serial to parallel**.

<img src="images/lst/u4_sipo.png" alt="SIPO shift register" width="380">

*Fig: SIPO shift register*

**3. PISO (parallel in serial out):** all bits are loaded together (Shift/Load' = 0), then shifted out one by one (Shift/Load' = 1). Converts **parallel to serial**.

<img src="images/lst/u4_piso.png" alt="PISO shift register" width="380">

*Fig: PISO shift register*

**4. PIPO (parallel in parallel out):** all bits are loaded in one clock and read together. Fastest. Works as a buffer / storage register.

<img src="images/lst/u4_pipo.png" alt="PIPO shift register" width="380">

*Fig: PIPO shift register*

**Clock pulses for n bits:**

| Type | To store | To store and read |
|---|---|---|
| SISO | n | 2n − 1 |
| SIPO | n | n |
| PISO | 1 | n |
| PIPO | 1 | 1 |

**Ex: entering 110 into a 3-bit SIPO register** (LSB first, shift right):

| Clock | Input | $Q_2$ | $Q_1$ | $Q_0$ |
|---|---|---|---|---|
| start | – | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 |
| 2 | 1 | 1 | 0 | 0 |
| 3 | 1 | 1 | 1 | 0 |

After 3 clocks 110 is stored. In SISO the output is taken only at $Q_0$, so two more clocks are needed.

**Ex: 4-bit, word 1011** entered LSB first (1, 1, 0, 1): 0000 → 1000 → 1100 → 0110 → 1011. Stored after 4 clocks.

**Bidirectional shift register:** M = 1 shift right, M = 0 shift left.

<img src="images/lst/u4_bidirectional_shift_register.png" alt="Bidirectional shift register" width="380">

*Fig: Bidirectional shift register*

Left shift by one = multiply by 2 (11 → 110, i.e. 3 → 6). Right shift by one = divide by 2.

**Universal shift register:** (imp) can shift left, shift right, load parallel and hold. Made of four D FFs, each with a 4×1 MUX.

<img src="images/lst/u4_universal_shift_register.png" alt="4-bit universal shift register" width="380">

*Fig: 4-bit universal shift register*

| $S_1S_0$ | Operation |
|---|---|
| 00 | No change |
| 01 | Shift right |
| 10 | Shift left |
| 11 | Parallel load |

```verilog
module usr(input clk, rst, SR, SL, input [1:0] S, input [3:0] I,
           output reg [3:0] Q);
  always @(posedge clk or posedge rst)
    if (rst) Q <= 4'b0000;
    else
      case (S)
        2'b00: Q <= Q;              // no change
        2'b01: Q <= {SR, Q[3:1]};   // shift right
        2'b10: Q <= {Q[2:0], SL};   // shift left
        2'b11: Q <= I;              // parallel load
      endcase
endmodule
```

**Applications of shift register:** time delay, serial to parallel and parallel to serial conversion, ring counter, Johnson counter, sequence generator.

> Time delay: $\Delta t=N\times\dfrac{1}{f_c}$

### Counters (imp)
**Def:** A **counter** is a sequential circuit that counts the number of clock pulses. Its states change in a fixed order, one state for each clock pulse. It is used to measure time and frequency.

- **Types:** asynchronous (ripple) counter and synchronous counter.
- **Modes:** up counter, down counter, up/down counter.
- **Modulus (mod number):** number of states of the counter. Mod-N counter = divide-by-N counter.
- n FFs give maximum $2^n$ states and highest count $2^n-1$.

> Number of FFs for mod-N counter: $2^{n-1}<N\le 2^n$

Ex: mod-5 needs 3 FFs, mod-10 needs 4, mod-12 needs 4.

| Synchronous counter | Asynchronous counter |
|---|---|
| Same clock to all FFs | Clock only to the first FF |
| Faster, less delay | Slower, delays add up |
| No decoding errors | Decoding errors (glitches) |
| Also called parallel counter | Also called serial / ripple counter |
| Complex design, any sequence | Simple design, only up / down sequence |
| Ex: ring, Johnson counter | Ex: ripple up, ripple down counter |

### Synchronous counters
**Definition:** A synchronous counter is a counter in which all the flip-flops are driven by the same clock, so all of them change state together.

**Design steps:** number of FFs → state diagram → excitation table → K-maps → circuit.

**3-bit (mod-8) up counter with JK:** (imp)

<img src="images/lst/u4_sync_up_counter_3bit.png" alt="3-bit synchronous up counter" width="380">

*Fig: 3-bit synchronous up counter*

> $J_0=K_0=1,\quad J_1=K_1=Q_0,\quad J_2=K_2=Q_1Q_0$

In general $T_0=1$, $T_1=Q_0$, $T_i=Q_0Q_1\cdots Q_{i-1}$. Down counter: use Q' in place of Q.

**Q. Design mod-8 synchronous up counter using D flip-flops.** (imp)

**Sol:** 8 states, so 3 FFs. For D FF, D = next state.

| $Q_2Q_1Q_0$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| $D_2D_1D_0$ | 001 | 010 | 011 | 100 | 101 | 110 | 111 | 000 |

**∴ $D_0=Q_0'$, $D_1=Q_1\oplus Q_0$, $D_2=Q_2\oplus Q_1Q_0$.**

**Q. Design mod-6 counter (0, 1, 2, 3, 4, 5) using JK flip-flops.** (imp)

**Sol:** 6 states, so 3 FFs. States 110 and 111 are unused (X).

| $Q_2Q_1Q_0$ | Next | $J_2K_2$ | $J_1K_1$ | $J_0K_0$ |
|---|---|---|---|---|
| 000 | 001 | 0X | 0X | 1X |
| 001 | 010 | 0X | 1X | X1 |
| 010 | 011 | 0X | X0 | 1X |
| 011 | 100 | 1X | X1 | X1 |
| 100 | 101 | X0 | 0X | 1X |
| 101 | 000 | X1 | 0X | X1 |

From K-maps:

1. $J_0=K_0=1$
2. $J_1=Q_2'Q_0$, $K_1=Q_0$
3. $J_2=Q_1Q_0$, $K_2=Q_0$

Self-starting check: 110 → 111 → 000, so it is self-starting.

**Q. Design mod-5 counter using D flip-flops.** (imp)

**Sol:** Count 000, 001, 010, 011, 100, back to 000. States 5, 6, 7 are X.

| ABC | 000 | 001 | 010 | 011 | 100 |
|---|---|---|---|---|---|
| $D_AD_BD_C$ | 001 | 010 | 011 | 100 | 000 |

**∴ $D_A=BC$, $D_B=B\oplus C$, $D_C=A'C'$.**

**Q. Design mod-10 (BCD) counter using JK flip-flops.** (imp)

<img src="images/lst/u4_mod10_sync_counter.png" alt="Mod-10 synchronous counter" width="380">

*Fig: Mod-10 (BCD) synchronous counter*

**Sol:** Count 0000 to 1001, so 4 FFs. States 10 to 15 are X. Let A = MSB, D = LSB.

| ABCD | Next | $J_AK_A$ | $J_BK_B$ | $J_CK_C$ | $J_DK_D$ |
|---|---|---|---|---|---|
| 0000 | 0001 | 0X | 0X | 0X | 1X |
| 0001 | 0010 | 0X | 0X | 1X | X1 |
| 0010 | 0011 | 0X | 0X | X0 | 1X |
| 0011 | 0100 | 0X | 1X | X1 | X1 |
| 0100 | 0101 | 0X | X0 | 0X | 1X |
| 0101 | 0110 | 0X | X0 | 1X | X1 |
| 0110 | 0111 | 0X | X0 | X0 | 1X |
| 0111 | 1000 | 1X | X1 | X1 | X1 |
| 1000 | 1001 | X0 | 0X | 0X | 1X |
| 1001 | 0000 | X1 | 0X | 0X | X1 |

1. $J_A=BCD$, $K_A=D$
2. $J_B=K_B=CD$
3. $J_C=A'D$, $K_C=D$
4. $J_D=K_D=1$

With D flip-flops: $D_A=AD'+BCD$, $D_B=BC'+BD'+B'CD$, $D_C=CD'+A'C'D$, $D_D=D'$.

<img src="images/lst/u4_mod10_sync_timing.png" alt="Mod-10 counter timing diagram" width="380">

*Fig: Mod-10 counter timing diagram*

**Mod-12 counter with JK** (0 to 11, A = MSB):

> $J_A=BCD,\ K_A=CD,\ J_B=A'CD,\ K_B=CD,\ J_C=K_C=D,\ J_D=K_D=1$

**Q. Design a counter for the sequence 0, 1, 3, 6, 7, 5, 4, 2 using D flip-flops.** (imp)

**Sol:**

| ABC | 000 | 001 | 011 | 110 | 111 | 101 | 100 | 010 |
|---|---|---|---|---|---|---|---|---|
| $D_AD_BD_C$ | 001 | 011 | 110 | 111 | 101 | 100 | 010 | 000 |

K-maps:

1. $D_A=\Sigma(3,5,6,7)=AB+AC+BC$
2. $D_B=\Sigma(1,3,4,6)=A'C+AC'=A\oplus C$
3. $D_C=\Sigma(0,1,6,7)=A'B'+AB=A\odot B$

**Q. Design a counter for 0 → 2 → 3 → 6 → 1 → 0 using JK flip-flops.**

**Sol:** Unused states 4, 5, 7 are X.

| ABC | Next | $J_AK_A$ | $J_BK_B$ | $J_CK_C$ |
|---|---|---|---|---|
| 000 | 010 | 0X | 1X | 0X |
| 010 | 011 | 0X | X0 | 1X |
| 011 | 110 | 1X | X0 | X1 |
| 110 | 001 | X1 | X1 | 1X |
| 001 | 000 | 0X | 0X | X1 |

**∴ $J_A=BC$, $K_A=1$; $J_B=C'$, $K_B=A$; $J_C=B$, $K_C=1$.**

**More answers for practice:**

- 0 → 2 → 5 → 6 → 0 (JK): $J_A=B$, $K_A=B$; $J_B=K_B=1$; $J_C=A'B$, $K_C=1$.
- Odd counter 1, 3, 5, ... 15 (D): $D_A=A\oplus BC$, $D_B=B\oplus C$, $D_C=C'$, $D_D=1$.

### Ring and Johnson counters
**Def:** Ring and Johnson counters are **shift register counters**: the output of the last flip-flop is fed back to the input of the first.

**Ring counter:** shift register in which the **last output Q is fed back** to the first input. Only one 1 moves round: 1000 → 0100 → 0010 → 0001 → 1000. n FFs give **n states**.

<img src="images/lst/u4_ring_counter.png" alt="4-bit ring counter" width="380">

*Fig: 4-bit ring counter*

<img src="images/lst/u4_ring_counter_timing.png" alt="Ring counter timing diagram" width="380">

*Fig: Ring counter timing diagram*

**Johnson counter** (twisted ring / Moebius / creeping counter): the **complement Q'** of the last FF is fed back. 0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000. n FFs give **2n states**, unused states = $2^n-2n$.

<img src="images/lst/u4_johnson_counter.png" alt="4-bit Johnson counter" width="380">

*Fig: 4-bit Johnson counter*

<img src="images/lst/u4_johnson_counter_timing.png" alt="Johnson counter timing diagram" width="380">

*Fig: Johnson counter timing diagram*

| Ring counter | Johnson counter |
|---|---|
| Q of last FF fed back | Q' of last FF fed back |
| n FFs give n states | n FFs give 2n states |
| Must be preset to 1000 | Starts from 0000 (clear) |
| Decoding needs no gates | Needs 2-input AND gates |

### Ripple (asynchronous) counter (imp)
**Def:** Clock is given only to the **first FF (LSB)**. The output of each FF is the clock of the next FF. All FFs are in **toggle mode** (J = K = 1 or T = 1).

<img src="images/lst/u4_ripple_counter_2bit.png" alt="2-bit ripple counter" width="380">

*Fig: 2-bit ripple counter (divide by 4)*

<img src="images/lst/u4_ripple_up_counter_3bit.png" alt="3-bit ripple up counter" width="380">

*Fig: 3-bit ripple up counter*

<img src="images/lst/u4_ripple_up_counter_3bit_timing.png" alt="3-bit ripple up counter timing" width="380">

*Fig: 3-bit ripple up counter, timing diagram*

**Working (3-bit, −ve edge):**

1. $Q_0$ toggles at every falling edge of the clock.
2. $Q_1$ toggles at every falling edge of $Q_0$.
3. $Q_2$ toggles at every falling edge of $Q_1$.
4. Count: 000, 001, 010, ... 111, 000.
5. Frequencies are f/2, f/4, f/8, so it is also a **frequency divider**.

- With −ve edge FFs: Q to next clock gives **up** counter; Q' to next clock gives **down** counter (111, 110, ... 000).
- Total delay = $n\,t_{pd}$, so slow. While going 011 → 100 it passes through 010 and 000 for a moment (glitch).

**Mod-N ripple counter:** a NAND gate detects the count N and clears all FFs. Mod-6: NAND of $Q_2,Q_1$ (count 110). Mod-10: NAND of $Q_3,Q_1$ (count 1010).

<img src="images/lst/u4_mod6_async_counter.png" alt="Mod-6 asynchronous counter" width="380">

*Fig: Mod-6 asynchronous counter*

**Asynchronous up/down counter:** mode input M selects up or down. AND-OR gates pass Q or Q' to the clock of the next FF.

<img src="images/lst/u4_async_up_down_counter.png" alt="3-bit asynchronous up/down counter" width="380">

*Fig: 3-bit asynchronous up/down counter*

**Verilog and VHDL for counters:**

```verilog
// 4-bit synchronous up counter
module counter(input clk, rst, output reg [3:0] Q);
  always @(posedge clk or posedge rst)
    if (rst) Q <= 0;
    else     Q <= Q + 1;
endmodule

// 3-bit ripple counter using T FF (T = 1)
module ripple(input clk, rst, output [2:0] Q);
  tff t0(1'b1, ~clk, rst, Q[0]);
  tff t1(1'b1, ~Q[0], rst, Q[1]);
  tff t2(1'b1, ~Q[1], rst, Q[2]);
endmodule
```

```vhdl
-- mod-10 counter using JK equations (JD=KD=1, JC=A'D, KC=D, JB=KB=CD, JA=BCD, KA=D)
library ieee;
use ieee.std_logic_1164.all;

entity mod10 is
  port (clk, rst : in std_logic;
        Q : out std_logic_vector(3 downto 0));
end mod10;

architecture behav of mod10 is
  signal A, B, C, D : std_logic;
begin
  process (clk, rst)
  begin
    if rst = '1' then
      A <= '0'; B <= '0'; C <= '0'; D <= '0';
    elsif rising_edge(clk) then      -- Q+ = JQ' + K'Q
      D <= not D;
      C <= (not A and D and not C) or (not D and C);
      B <= ((C and D) and not B) or (not (C and D) and B);
      A <= (B and C and D and not A) or (not D and A);
    end if;
  end process;
  Q <= A & B & C & D;
end behav;
```

### Unit 4 - 2 marks
- **Latch vs FF?** Latch: no clock, level sensitive. FF: has clock, edge triggered.
- **Counter?** A sequential circuit that counts clock pulses.
- **Mod number?** Number of states of a counter (mod-n = divide-by-n).
- **Characteristic equation of JK?** $Q_{n+1}=JQ_n'+K'Q_n$.
- **JK excitation for 1 → 0?** J = X, K = 1.
- **JK to D?** J = D, K = D'.
- **States in a 4-bit Johnson counter?** 8 (ring counter: 4).
- **Condition for race-around?** J = K = 1 and $t_p\ge\Delta t$.
- **Universal shift register modes?** 00 no change, 01 shift right, 10 shift left, 11 parallel load.
- **Why is D FF called delay FF?** Output gets the input after one clock pulse.
- **Why is SR = 11 not allowed?** Both Q and Q' try to become same, so state is undetermined.
- **FFs needed for mod-12?** 4, since $2^3<12\le2^4$.
- **Register?** Group of FFs with common clock; n-bit register has n FFs.

## Unit 5 - Design of Sequential Circuits

### FSM and basic design steps (imp)
**Synchronous (clocked) sequential circuits:** clocked FFs are used as memory elements; the state changes only at the clock transition. They are of 2 models: **Moore** and **Mealy**.

**FSM (Finite State Machine):** a sequential circuit is called FSM because its behaviour can be represented using a **finite number of states**.

**Design steps:**

1. From the problem get the **state diagram**, then the **state table**.
2. Reduce the number of states by **state reduction**.
3. Give binary values to each state (**state assignment**).
4. Find the **number of FFs** and give a letter to each.
5. Choose the **type of FF**.
6. From the state table write the **excitation table and output table**.
7. Using **K-maps** find the FF input functions and output functions.
8. Draw the **logic diagram**.

> Number of FFs: $2^m\ge$ number of states

### State diagram, state table, state assignment (imp)
- **State diagram:** pictorial representation of a sequential circuit. State = **circle**, transition = **arrow**. An arrow from a circle to itself means next state = present state.
- **State table:** state diagram in table form. It has 3 sections: **present state** (before the clock pulse), **next state** (after the clock pulse) and **output**.
- **State assignment:** giving **binary codes** to the states.
- **Mealy diagram:** arrow marked **input/output** (ex: 1/0).
- **Moore diagram:** arrow marked with **input only**; output is written inside the circle (ex: a/0).

**Rules of state assignment:**

1. States having the **same next state** for a given input should get adjacent codes.
2. States which are **next states of the same state** should get adjacent codes.

**Ex:**

| PS | NS X=0 | NS X=1 | Z X=0 | Z X=1 |
|---|---|---|---|---|
| a | b | c | 0 | 0 |
| b | d | e | 0 | 0 |
| c | e | d | 0 | 0 |
| d | a | a | 0 | 1 |
| e | a | a | 1 | 0 |

- Random codes a = 000, b = 001, c = 010, d = 011, e = 100: $D_A=BC'X'+B'CX$, $D_B=A'C'X+B'CX'$, $D_C=A'B'X'+BC'X$. It takes about 12 gates, 31 inputs.
- By rules, b–c adjacent and d–e adjacent: a = 000, b = 001, c = 011, d = 101, e = 111.

With these codes $D_A=A'C$, $D_B=A'B'X+A'BX'$, $D_C=A'$, $Z=ABX'+AB'X$.

**∴ only 7 gates, 18 inputs. Good assignment gives a cheaper circuit.**

### Moore and Mealy models (imp)
**Moore circuit:** output depends **only on the present state**.

**Mealy circuit:** output depends on the **present state and the present input**.

<img src="images/lst/u5_moore_model_block.png" alt="Moore model block diagram" width="380">

*Fig: Moore model*

<img src="images/lst/u5_moore_model_output_decoder.png" alt="Moore model with output decoder" width="380">

*Fig: Moore model with output decoder*

<img src="images/lst/u5_mealy_model_block.png" alt="Mealy model block diagram" width="380">

*Fig: Mealy model*

| Moore | Mealy |
|---|---|
| Z = f(present state) | Z = f(present state, input) |
| Output inside the circle | Output on the arrow (X/Z) |
| Needs more states | Needs fewer states |
| Output changes only at the clock | Output can change when input changes |
| No glitches, slower response | Glitches possible, faster response |
| One output column in state table | Two output columns (X = 0, X = 1) |

<img src="images/lst/u5_mealy_state_diagram.png" alt="Mealy circuit state diagram" width="380">

*Fig: Mealy circuit, state diagram*

<img src="images/lst/u5_moore_state_diagram.png" alt="Moore circuit state diagram" width="380">

*Fig: Moore circuit, state diagram*

### Design example with D, T, RS and JK flip-flops (imp)
**Definition:** The same state table can be built with any type of flip-flop; only the excitation table used to find the flip-flop inputs changes.

**Q. Design the circuit for this state table** (input X, output Y, FFs A and B).

| AB | NS X=0 | NS X=1 | Y X=0 | Y X=1 |
|---|---|---|---|---|
| 00 | 00 | 10 | 0 | 1 |
| 01 | 11 | 00 | 0 | 0 |
| 10 | 10 | 01 | 1 | 0 |
| 11 | 00 | 10 | 1 | 0 |

**Sol:** No equivalent states. 4 states, so 2 FFs. Excitation table:

| A B X | $A^+B^+$ | $T_AT_B$ | $S_AR_A$ | $S_BR_B$ | $J_AK_A$ | $J_BK_B$ |
|---|---|---|---|---|---|---|
| 000 | 00 | 00 | 0X | 0X | 0X | 0X |
| 001 | 10 | 10 | 10 | 0X | 1X | 0X |
| 010 | 11 | 10 | 10 | X0 | 1X | X0 |
| 011 | 00 | 01 | 0X | 01 | 0X | X1 |
| 100 | 10 | 00 | X0 | 0X | X0 | 0X |
| 101 | 01 | 11 | 01 | 10 | X1 | 1X |
| 110 | 00 | 11 | 01 | 01 | X1 | X1 |
| 111 | 10 | 01 | X0 | 01 | X0 | X1 |

1. **D FF** (D = next state): $D_A=A'B'X+A'BX'+AB'X'+ABX=A\oplus B\oplus X$, $D_B=A'BX'+AB'X$.
2. **T FF:** $T_A=B'X+BX'$, $T_B=AB+AX+BX$.
3. **RS FF:** $S_A=A'BX'+A'B'X$, $R_A=ABX'+AB'X$, $S_B=AB'X$, $R_B=AB+BX$.
4. **JK FF:** $J_A=K_A=B'X+BX'$, $J_B=AX$, $K_B=A+X$.
5. Output in all cases:

> $Y=AX'+A'B'X$

D FF is the easiest because next state = D input. JK gives the simplest circuit.

**Q. Analyse: one T flip-flop, $T=\alpha Q+\alpha'Q'$, $Z=\alpha Q$.**

**Sol:** $Q^+=T\oplus Q$.

| Q | T, α=0 | T, α=1 | $Q^+$ α=0 | $Q^+$ α=1 | Z α=0 | Z α=1 |
|---|---|---|---|---|---|---|
| 0 | 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 | 0 | 0 | 1 |

**∴ $Q^+=\alpha'$.** Z depends on the input also, so it is a Mealy circuit.

### State minimization (state reduction) (imp)
**Def:** Two states are **equivalent** if for every input they give the **same output** and go to the **same (or equivalent) next state**. One of them is removed and replaced by the other. This reduces the number of FFs and the cost.

**Q. Reduce the state table.**

| PS | NS X=0 | NS X=1 | Out X=0 | Out X=1 |
|---|---|---|---|---|
| a | b | c | 0 | 0 |
| b | d | e | 1 | 0 |
| c | c | d | 0 | 1 |
| d | a | d | 0 | 0 |
| e | c | d | 0 | 1 |

**Sol:** Rows c and e are same (next states c, d and outputs 0, 1), so c ≡ e. Remove e and put c in place of e.

| PS | NS X=0 | NS X=1 | Out X=0 | Out X=1 |
|---|---|---|---|---|
| a | b | c | 0 | 0 |
| b | d | **c** | 1 | 0 |
| c | c | d | 0 | 1 |
| d | a | d | 0 | 0 |

**∴ 5 states reduced to 4.**

**Partition method** (when rows are not exactly same):

1. $P_0$: group the states having the **same outputs**.
2. See in which group the next states of each state fall.
3. Split the states whose next states fall in different groups.
4. Repeat till $P_k=P_{k+1}$.
5. Each final group = one state.

**Q. Reduce the state table by partition method.** (imp)

| PS | NS x=0 | NS x=1 | z x=0 | z x=1 |
|---|---|---|---|---|
| A | A | B | 0 | 0 |
| B | D | C | 0 | 1 |
| C | F | E | 0 | 0 |
| D | D | F | 0 | 0 |
| E | B | G | 0 | 0 |
| F | G | C | 0 | 1 |
| G | A | F | 0 | 0 |

**Sol:**

1. $P_0$ = (A C D E G)(B F), by outputs.
2. $P_1$ = (A D G)(C E)(B F), because C and E go to B F on x = 0.
3. $P_2$ = (A D G)(C)(E)(B F), because on x = 1 C goes to E and E goes to G.
4. $P_3=P_2$, so stop.

| PS | NS x=0 | NS x=1 | z x=0 | z x=1 |
|---|---|---|---|---|
| A | A | B | 0 | 0 |
| B | A | C | 0 | 1 |
| C | B | E | 0 | 0 |
| E | B | A | 0 | 0 |

**∴ 7 states reduced to 4: A (= A, D, G), B (= B, F), C, E.**

### Sequence detector (imp)
**Def:** A **sequence detector** gives output 1 when a particular bit pattern appears at its serial input. **Overlapping:** last bits of one pattern can be used for the next.

**Steps:**

1. One state for each matched bit. n-bit sequence: **Mealy needs n states, Moore needs n + 1 states**.
2. Draw the 0 and 1 arrows. If a bit does not match, go to the state of the longest matched part.
3. State table, state assignment.
4. Excitation table, K-maps.
5. Logic diagram.

**Q. Design a Mealy 101 sequence detector.** (imp)

<img src="images/lst/u5_mealy_101_detector.png" alt="Mealy 101 sequence detector" width="380">

*Fig: Mealy 101 sequence detector (overlapping)*

**Sol:**

| PS | NS X=0 | NS X=1 | Z X=0 | Z X=1 |
|---|---|---|---|---|
| a | a | b | 0 | 0 |
| b | c | b | 0 | 0 |
| c | a | b | 0 | 1 |

3 states, so 2 FFs. a = 00, b = 01, c = 10, 11 = X. Using D FFs:

**∴ $D_A=BX'$, $D_B=X$, $Z=AX$.**

Check: X = 0011011100101011, Z = 0000010000001010.

**Q. Design a Moore 101 sequence detector.** (imp)

<img src="images/lst/u5_moore_101_detector.png" alt="Moore 101 sequence detector" width="380">

*Fig: Moore 101 sequence detector*

**Sol:**

| PS | NS X=0 | NS X=1 | Z |
|---|---|---|---|
| a | a | b | 0 |
| b | c | b | 0 |
| c | a | d | 0 |
| d | c | b | 1 |

a = 00, b = 01, c = 10, d = 11.

**∴ $D_A=BX'+AB'X$, $D_B=X$, $Z=AB$.**

Note: $D_A=X'(A\oplus B)$ is wrong, it does not take c to d.

Check: X = 10101101, Z = 00101001.

**Q. Design a Mealy 110 sequence detector using JK flip-flops.**

**Sol:** a = start, b = "1", c = "11".

| PS | X=0 | X=1 |
|---|---|---|
| a | a / 0 | b / 0 |
| b | a / 0 | c / 0 |
| c | a / 1 | c / 0 |

a = 00, b = 01, c = 10:

**∴ $J_A=BX$, $K_A=X'$, $J_B=A'X$, $K_B=1$, $Y=AX'$.**

Note: if c goes to b on 1 (then $K_A=1$, $J_B=X$), the pattern in 1110 is missed. So c must stay in c.

**Q. Design a Mealy 1001 sequence detector.** (imp)

<img src="images/lst/u5_mealy_1001_detector.png" alt="Mealy 1001 sequence detector" width="380">

*Fig: Mealy 1001 sequence detector*

**Sol:** S1 = "1", S2 = "10", S3 = "100".

| PS | x=0 | x=1 |
|---|---|---|
| S0 | S0 / 0 | S1 / 0 |
| S1 | S2 / 0 | S1 / 0 |
| S2 | S3 / 0 | S1 / 0 |
| S3 | S0 / 0 | S1 / 1 |

S0 = 00, S1 = 01, S2 = 10, S3 = 11. Using D FFs:

**∴ $D_A=x'(A\oplus B)$, $D_B=x+AB'$, $Z=ABx$.**

Check: x = 1001001, Z = 0001001.

**Q. Design a Moore 1101 sequence detector.**

**Sol:** 4 bits, so 5 states a to e, 3 FFs.

| PS | NS X=0 | NS X=1 | Y |
|---|---|---|---|
| a (000) | a | b | 0 |
| b (001) | a | c | 0 |
| c (010) | d | c | 0 |
| d (011) | a | e | 0 |
| e (100) | a | c | 1 |

**∴ $D_A=BCX$, $D_B=BC'+B'CX+AX$, $D_C=A'B'C'X+BC'X'$, $Y=A$.**

(For non-overlapping, e goes to b on X = 1.)

**Verilog for Mealy 1101 detector:** (imp)

```verilog
module seq1101(input clk, rst, X, output reg Z);
  reg [1:0] state, next;
  parameter A = 2'b00, B = 2'b01, C = 2'b10, D = 2'b11;

  always @(posedge clk or posedge rst)    // state register
    if (rst) state <= A;
    else     state <= next;

  always @(state or X) begin              // next state and output
    Z = 0;
    case (state)
      A: next = X ? B : A;
      B: next = X ? C : A;
      C: next = X ? C : D;
      D: begin
           next = X ? B : A;
           Z = X;
         end
    endcase
  end
endmodule
```

### Sequence generator (imp)
**Def:** A **sequence (pulse) generator** produces a given bit pattern again and again with the clock.

Methods: direct logic, indirect logic, shift register.

**1. Direct logic:** output is taken directly from the Q of one FF. Write the sequence as the column of that FF and fill the other FFs so that all states are different.

> Number of FFs: $\max(\text{number of 0s},\ \text{number of 1s})\le 2^{n-1}$

Ex: 1101011 has five 1s and two 0s, so 5 ≤ $2^{n-1}$, n = 4.

Note: the form $\le 2^n-1$ is wrong, it gives n = 3 here.

**2. Indirect logic:** a counter of N states + a combinational circuit.

**3. Shift register:** next bit is fed back to the first FF.

**Q. Generate 110011... using D flip-flops (direct logic).** (imp)

**Sol:** Four 1s and two 0s, so 4 ≤ $2^{n-1}$, n = 3. Output at $Q_A$ (MSB).

States: 111 → 110 → 001 → 000 → 100 → 101 → 111 (7, 6, 1, 0, 4, 5). 010 and 011 are X.

| $Q_AQ_BQ_C$ | 111 | 110 | 001 | 000 | 100 | 101 |
|---|---|---|---|---|---|---|
| $D_AD_BD_C$ | 110 | 001 | 000 | 100 | 101 | 111 |

**∴ $D_A=Q_B'Q_C'+Q_AQ_C$, $D_B=Q_AQ_C$, $D_C=Q_A(Q_BQ_C)'$.**

Note: for state 111 the next state is 110, not 011.

**Q. Generate 0111 using JK flip-flops (direct logic).**

**Sol:** Output at LSB. Three 1s, so n = 3. States 000, 001, 011, 101 (0, 1, 3, 5).

| $Q_AQ_BQ_C$ | Next | $J_AK_A$ | $J_BK_B$ | $J_CK_C$ |
|---|---|---|---|---|
| 000 | 001 | 0X | 0X | 1X |
| 001 | 011 | 0X | 1X | X0 |
| 011 | 101 | 1X | X1 | X0 |
| 101 | 000 | X1 | 0X | X1 |

**∴ $J_A=Q_B$, $K_A=1$, $J_B=Q_A'Q_C$, $K_B=1$, $J_C=1$, $K_C=Q_A$.**

**1101011 with JK:** states 1, 3, 0, 5, 2, 7, 9 (LSB gives the output).

$J_A=BC$, $K_A=1$, $J_B=D'$, $K_B=1$, $J_C=A'D$, $K_C=D$, $J_D=1$, $K_D=B\oplus C$.

**Q. Generate $f_1$ = 10011000 and $f_2$ = 11111100 by indirect logic.**

**Sol:** 8 bits, so mod-8 counter. Let ABC = counter output (A = MSB).

| ABC | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| $f_1$ | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| $f_2$ | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 |

**∴ $f_1=B'C'+A'BC$ and $f_2=A'+B'$.**

Another: 10110 with mod-5 counter gives $f=Q_2+Q_3'Q_1'$ ($Q_3$ = MSB, $Q_1$ = LSB).

**Q. Generate 1011010110... using shift register.** (imp)

**Sol:** Repeating part is 10110, so N = 5.

1. Try n = 3: 101, 011, 110, 101. 101 is repeated, so not enough.
2. n = 4: 1011, 0110, 1101, 1010, 0101. All different.

| $Q_1Q_2Q_3Q_4$ | 1011 | 0110 | 1101 | 1010 | 0101 |
|---|---|---|---|---|---|
| Next bit D | 0 | 1 | 0 | 1 | 1 |

3. K-map (other 11 states X): $D=Q_1'+Q_4'=(Q_1Q_4)'$.
4. Shift left, start with 1011, take output at $Q_1$.

**∴ one NAND gate is the feedback.**

### State diagram of 3-bit binary counter

<img src="images/lst/u5_state_diagram_3bit_counter.png" alt="State diagram of 3-bit binary counter" width="380">

*Fig: State diagram of 3-bit binary counter*

**Def:** A state diagram shows the states of a sequential circuit as circles and the transitions as arrows.

1. A 3-bit counter needs **3 flip-flops** and has $2^3=$ **8 states** (000 to 111).
2. Each circle is one state ($Q_2Q_1Q_0$).
3. The state changes at every clock pulse: 000 → 001 → 010 → ... → 111.
4. After 111 it goes back to 000, so it is a **mod-8** counter.
5. There is no input, so arrows have no labels (or only the clock).

### ASM charts (imp)
**Def:** An **Algorithmic State Machine (ASM) chart** is a flowchart of a digital hardware algorithm. It shows the **sequence of events** and the **timing** between the states.

<img src="images/lst/u5_asm_symbols.png" alt="ASM chart symbols" width="380">

*Fig: ASM chart symbols*

**3 elements:**

1. **State box** (rectangle): state name on the left, code at top right, operations or Moore output inside.
2. **Decision box** (diamond): input condition, two exit paths 0 and 1.
3. **Conditional box** (oval): Mealy output. It comes only after a decision box.

- **ASM block** = one state box + its decision and conditional boxes. It has **one entrance** and any number of exits. **One block = one state = one clock pulse.**
- Rules: only one exit path for each input combination; no feedback inside a block.
- Mealy → conditional boxes. Moore → output in the state box.
- **ASM chart vs flowchart:** flowchart gives only the sequence of steps; ASM chart also gives the **timing** (one block per clock).

**Digital system = control logic + datapath:**

<img src="images/lst/u5_control_datapath.png" alt="Control logic and datapath" width="380">

*Fig: Control logic and datapath*

Datapath (adders, MUX, counters, registers) works on the data. Control logic gives the command signals and gets the status back.

**ASM chart of a Mealy circuit:**

<img src="images/lst/u5_asm_chart_mealy_example.png" alt="ASM chart for a Mealy state diagram" width="380">

*Fig: ASM chart for a Mealy state diagram*

**Q. Draw the ASM chart for JK flip-flop.** (imp)

<img src="images/lst/u5_asm_jk_flipflop.png" alt="ASM chart of JK flip-flop" width="380">

*Fig: ASM chart of JK flip-flop*

**Sol:**

1. Two states: $S_0$ (Q = 0) and $S_1$ (Q = 1).
2. In $S_0$ check J: J = 0 stay in $S_0$; J = 1 go to $S_1$ (K any value).
3. In $S_1$ check K: K = 0 stay in $S_1$; K = 1 go to $S_0$ (J any value).
4. 2 state boxes + 2 decision boxes, no conditional box as it is Moore type.

**Q. Draw the ASM chart for 3-bit binary counter.** (imp)

<img src="images/lst/u5_asm_3bit_counter.png" alt="ASM chart of 3-bit binary counter" width="380">

*Fig: ASM chart of 3-bit binary counter*

**Sol:**

1. 8 states, $S_0$ to $S_7$, codes 000 to 111.
2. Output Z = count value, written inside the state box.
3. Each clock goes to the next state, $S_7$ goes back to $S_0$. No input, so no decision box.
4. If a count input X is given, put a decision box below each state: X = 0 stay, X = 1 go to next.

### Symmetric functions (imp)
**Def:** A Boolean function is **symmetric** if it does not change when its variables are **interchanged** in any way. Its value depends only on the **number of 1s** in the inputs.

> $S_{a_1,a_2,\dots}(x_1,x_2,\dots,x_n)=1$ when the number of 1s is $a_1$ or $a_2$ or $\dots$

- $a_1,a_2,\dots$ are called **a-numbers** (characteristic numbers).
- Also written $S_n(a_1,a_2)$, ex: carry = $S_3(2,3)$.

**Test:** count the 1s in each minterm. All minterms with the same number of 1s must be **all present or all absent**.

**Properties:**

1. $S_A+S_B=S_{A\cup B}$
2. $S_A\cdot S_B=S_{A\cap B}$
3. $S_A\oplus S_B$ = S with a-numbers present in only one of A, B.
4. Complement: S with the remaining a-numbers. Ex: $(S_{1,2}(x,y,z))'=S_{0,3}(x,y,z)$.
5. Complementing all variables changes a to n − a. Ex: $S_{1}(x,y,z)=S_2(x',y',z')$.
6. n variables have $2^{n+1}$ symmetric functions.

**Q. Is $F(x,y,z)=\Sigma(0,1,2,4,7)$ symmetric?** (imp)

**Sol:**

| Number of 1s | Minterms | Present? |
|---|---|---|
| 0 | 0 | yes |
| 1 | 1, 2, 4 | all yes |
| 2 | 3, 5, 6 | none |
| 3 | 7 | yes |

**∴ symmetric, $F=S_{0,1,3}(x,y,z)$.**

**Q. Is $F=\Sigma(0,1,2,4,6,7)$ symmetric?**

**Sol:** m6 is present but m3, m5 (also two 1s) are absent. **∴ not symmetric.**

**Q. Prove that full adder is symmetric.**

**Sol:** Sum = Σ(1,2,4,7), which is 1 when number of 1s is 1 or 3. $C_{out}$ = Σ(3,5,6,7), which is 1 when number of 1s is 2 or 3.

**∴ $S=S_{1,3}(A,B,C)$ and $C_{out}=S_{2,3}(A,B,C)$, both symmetric.**

Note: sum is $S_3(1,3)$, not $S_3(1,2)$.

**Q. Is $F(x,y,z)=\Sigma(0,2,3,4,5,7)$ symmetric?**

**Sol:** With x, y, z it is not (m2, m4 present but m1 absent). Try with z complemented, i.e. x, y, z':

- minterms become 1, 3, 2, 5, 4, 6 (last bit changed).
- 1, 2, 4 have one 1, and 3, 5, 6 have two 1s. All are present, 0 and 7 are absent.

**∴ symmetric in mixed variables, $F=S_{1,2}(x,y,z')$.**

**Contact network of symmetric function:** go right for x' and go up for x at each variable. The level reached at the end = number of 1s; join the required levels to the output.

<img src="images/lst/u5_symmetric_network.png" alt="Contact network of symmetric function" width="380">

*Fig: Contact network for $S_{1,2}(x_1,x_2,x_3)$*

### Unit 5 - 2 marks
- **FSM?** Sequential circuit whose behaviour is represented by a finite number of states.
- **Moore vs Mealy output?** Present state only / present state and input.
- **State diagram / state table?** Pictorial form / tabular form of a sequential circuit.
- **State assignment?** Giving binary codes to the states.
- **Equivalent states?** Same output and equivalent next states for every input.
- **Boxes in ASM chart?** State box, decision box, conditional box.
- **ASM block?** One state box with its decision and conditional boxes; one clock pulse.
- **Rule 1 of state assignment?** States with the same next state get adjacent codes.
- **FFs for sequence 1101011?** 5 ≤ $2^{n-1}$, so n = 4.
- **States for 4-bit sequence detector?** Mealy 4, Moore 5.
- **Symmetric function?** Function that does not change when its variables are interchanged.

## Important questions

### Unit 3
- Full adder with universal gates and with 4×1 MUX (imp)
- BCD to 7-segment decoder (imp)
- Half adder, full adder, half and full subtractor
- Ripple carry adder and look-ahead carry adder (imp)
- 4-bit 2's complement circuit
- 3-to-8 from 2-to-4, 4-to-16 from 3-to-8 and 2-to-4 decoders
- 4-bit priority encoder
- $\Sigma(0,1,3,4,8,9,15)$ using MUX; 2×1 and 4×1 MUX
- Decoder vs encoder, vs MUX, vs demux
- Design hierarchy, logic simulation, logic synthesis
- Verilog / VHDL for FA, decoder, MUX, multiplication

### Unit 4
- Excitation tables and characteristic equations of SR, JK, D, T (imp)
- Race-around condition and master-slave JK (imp)
- JK to SR, JK to D; Verilog for JK flip-flop (imp)
- Combinational vs sequential, latch vs flip-flop, synchronous vs asynchronous
- Mod-8 with D and JK, mod-5, mod-6, mod-10, mod-12 counters (imp)
- Shift registers, four types (imp)

**Q. Explain race-around condition and how to avoid it.**

1. It occurs in **JK flip-flop** when J = K = 1 and the clock stays high for a long time.
2. If Q = 0, after Δt it becomes 1, after another Δt it becomes 0, and so on. Output keeps on **toggling** because of the feedback.
3. At the end of the clock pulse **Q is uncertain**. It exists when $t_p\ge\Delta t$.
4. It can be avoided by keeping $t_p<\Delta t$, but Δt is only a few ns, so not practical.
5. Best method is **master-slave JK flip-flop**: master works when clock is high, slave works when clock is low, so output changes only once per clock.

### Unit 5
- FSM, state diagram, state table, state assignment (imp)
- Mealy vs Moore with diagrams (imp)
- Design steps of synchronous sequential circuits
- State table reduction (imp)
- Mealy 1001, Mealy 101, Moore 101 detectors (imp)
- Analysis of $D_A=AX+BX$, $D_B=A'X$
- 110011 pulse generator, 10110 using shift register (imp)
- Counter 0, 1, 3, 6, 7, 5, 4, 2
- ASM chart of JK flip-flop and 3-bit counter; notes on ASM (imp)
- Symmetric functions

### Unit 1
- Convert $(37.125)_{10}$ to base 2, 8, 16; $(52.4)_8$ to binary and decimal; $(83.423)_{10}$ and $(65.48)_{10}$ to binary
- Find r: $(365)_r=(194)_{10}$ (imp)
- DeMorgan's law with proof (imp)
- $F=xy+x'z$ in SOP and POS (imp)
- AND, OR, NOT, XNOR using NAND
- 694 + 835 in BCD; 59F + E46 in hex; (−69) + 28
- Parity bit, ASCII, Huntington postulates

Ans: $(83.423)_{10}=(1010011.0110110\ldots)_2$, $(65.48)_{10}=(1000001.0111101\ldots)_2$.

### Unit 2
- K-map questions in the table, SOP and POS (imp)
- 5-variable K-map (imp)
- Tabulation method (imp)
- PI vs EPI
- $xy+x'y'$ using NAND, $x'y+xy'+z$ using NOR (imp)
- Parity generator and checker
