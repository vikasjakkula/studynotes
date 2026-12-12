# Logic and Switching Theory

Each unit has the question bank answers first (Q1, Q2, ...), then concepts in short, then 2 mark answers.

## Unit 1 - Number Systems and Boolean Algebra

### Q1. Convert (37.125), (369.3125), (47.625), (59), (16.5) from decimal to binary, octal and hex

**Method:**

1. **Integer part:** divide by 2 again and again; read the remainders from **bottom to top**.
2. **Fraction part:** multiply by 2 again and again; read the integer parts from **top to bottom**.
3. **Binary to octal:** make groups of **3 bits** on both sides of the point.
4. **Binary to hex:** make groups of **4 bits** on both sides of the point.

**(a) $(37.125)_{10}$**

1. 37 ÷ 2 = 18 r 1, 18 ÷ 2 = 9 r 0, 9 ÷ 2 = 4 r 1, 4 ÷ 2 = 2 r 0, 2 ÷ 2 = 1 r 0, 1 ÷ 2 = 0 r 1. So 37 = 100101.
2. 0.125 × 2 = 0.25 (0), 0.25 × 2 = 0.5 (0), 0.5 × 2 = 1.0 (1). So 0.125 = .001.
3. Binary = $(100101.001)_2$.
4. Octal: 100 101 . 001 = $(45.1)_8$.
5. Hex: 0010 0101 . 0010 = $(25.2)_{16}$.

**(b) $(369.3125)_{10}$**

1. 369 ÷ 2 = 184 r 1, 92 r 0, 46 r 0, 23 r 0, 11 r 1, 5 r 1, 2 r 1, 1 r 0, 0 r 1. So 369 = 101110001.
2. 0.3125 × 2 = 0.625 (0), 1.25 (1), 0.5 (0), 1.0 (1). So .0101.
3. Binary = $(101110001.0101)_2$.
4. Octal: 101 110 001 . 010 100 = $(561.24)_8$.
5. Hex: 0001 0111 0001 . 0101 = $(171.5)_{16}$.

**(c) $(47.625)_{10}$**

1. 47 ÷ 2 = 23 r 1, 11 r 1, 5 r 1, 2 r 1, 1 r 0, 0 r 1. So 47 = 101111.
2. 0.625 × 2 = 1.25 (1), 0.5 (0), 1.0 (1). So .101.
3. Binary = $(101111.101)_2$.
4. Octal: 101 111 . 101 = $(57.5)_8$.
5. Hex: 0010 1111 . 1010 = $(2F.A)_{16}$.

**(d) $(59)_{10}$**

1. 59 ÷ 2 = 29 r 1, 14 r 1, 7 r 0, 3 r 1, 1 r 1, 0 r 1. So 59 = 111011.
2. Octal: 111 011 = $(73)_8$.
3. Hex: 0011 1011 = $(3B)_{16}$.

**(e) $(16.5)_{10}$**

1. 16 = 10000 and 0.5 × 2 = 1.0 (1), so binary = $(10000.1)_2$.
2. Octal: 010 000 . 100 = $(20.4)_8$.
3. Hex: 0001 0000 . 1000 = $(10.8)_{16}$.

| Decimal | Binary | Octal | Hex |
|---|---|---|---|
| 37.125 | 100101.001 | 45.1 | 25.2 |
| 369.3125 | 101110001.0101 | 561.24 | 171.5 |
| 47.625 | 101111.101 | 57.5 | 2F.A |
| 59 | 111011 | 73 | 3B |
| 16.5 | 10000.1 | 20.4 | 10.8 |

Check: $(25.2)_{16}$ $=2\times16+5+2/16$ $=37.125$.

### Q2. Convert $(52.4)_8$ and $(25.4)_8$ to binary and decimal

**Method:** octal to binary: write each octal digit as **3 bits**. Octal to decimal: multiply each digit by its weight $8^i$ and add.

**(a) $(52.4)_8$**

1. Binary: 5 = 101, 2 = 010, 4 = 100, so $(101010.100)_2=(101010.1)_2$.
2. Decimal: $5\times8^1+2\times8^0+4\times8^{-1}$ $=40+2+0.5$.
3. **∴ $(52.4)_8=(101010.1)_2=(42.5)_{10}$.**

**(b) $(25.4)_8$**

1. Binary: 2 = 010, 5 = 101, 4 = 100, so $(010101.100)_2=(10101.1)_2$.
2. Decimal: $2\times8+5+4/8=16+5+0.5$.
3. **∴ $(25.4)_8=(10101.1)_2=(21.5)_{10}$.**

### Q3. Convert $(326.5)_8$ into decimal, binary and hexadecimal

1. **Decimal:** $3\times8^2+2\times8^1+6\times8^0+5\times8^{-1}$ $=192+16+6+0.625=214.625$.
2. **Binary:** 3 = 011, 2 = 010, 6 = 110, 5 = 101, so $(011\,010\,110.101)_2$ $=(11010110.101)_2$.
3. **Hex:** group 4 bits from the point: 1101 0110 . 1010 = D 6 . A.
4. Check: $(D6.A)_{16}$ $=13\times16+6+10/16$ $=208+6+0.625$ $=214.625$.

**∴ $(326.5)_8$ $=(214.625)_{10}$ $=(11010110.101)_2$ $=(D6.A)_{16}$.**

### Q4. Convert $(1101011)_2$ to hexadecimal

1. Make groups of 4 bits from the right (add 0s on the left): 0110 1011.
2. 0110 = 6 and 1011 = B.
3. Check: $(1101011)_2=64+32+8+2+1=107$ and $(6B)_{16}=6\times16+11=107$.

**∴ $(1101011)_2=(6B)_{16}$.**

### Q5. Convert $(53.1575)_{10}$ to base 2 and base 8

**Base 2:**

1. 53 ÷ 2 = 26 r 1, 13 r 0, 6 r 1, 3 r 0, 1 r 1, 0 r 1. So 53 = 110101.
2. 0.1575 × 2 = 0.315 (0); 0.63 (0); 1.26 (1); 0.52 (0); 1.04 (1); 0.08 (0).
3. **$(53.1575)_{10}\approx(110101.001010)_2$** (6 bits of fraction).

**Base 8:**

1. 53 ÷ 8 = 6 r 5, 6 ÷ 8 = 0 r 6. So 53 = 65.
2. 0.1575 × 8 = 1.26 (1); 0.26 × 8 = 2.08 (2); 0.08 × 8 = 0.64 (0); 0.64 × 8 = 5.12 (5).
3. **$(53.1575)_{10}\approx(65.1205)_8$.**

Note: the fraction does not end, so we stop after 4 to 6 digits.

### Q6. Determine the value of r if $(365)_r=(194)_{10}$

1. Expand: $3r^2+6r+5=194$.
2. $3r^2+6r-189=0$. Divide by 3: $r^2+2r-63=0$.
3. Factorise: $(r+9)(r-7)=0$, so r = −9 or r = 7.
4. Base cannot be negative, and the digit 6 needs r > 6.
5. Check: $3(49)+6(7)+5=147+42+5=194$.

**∴ r = 7.**

### Q7. Represent 694 and 835 in BCD and show the steps of their sum

**BCD:** each decimal digit is written in 4 bits.

- 694 = 0110 1001 0100
- 835 = 1000 0011 0101

**Rule:** add the digits in binary. If the sum is > 9 or a carry comes out, add 6 (0110).

| Digit | Binary sum | > 9? | Corrected | Result |
|---|---|---|---|---|
| Units | 0100 + 0101 = 1001 | No | 1001 | 9, carry 0 |
| Tens | 1001 + 0011 = 1100 | Yes | 1100 + 0110 = 1 0010 | 2, carry 1 |
| Hundreds | 0110 + 1000 + 1 = 1111 | Yes | 1111 + 0110 = 1 0101 | 5, carry 1 |
| Thousands | carry 1 | – | 0001 | 1 |

**∴ Sum = 0001 0101 0010 1001 = (1529) in BCD.** Check: 694 + 835 = 1529.

### Q8. Perform hexadecimal addition 59F + E46

| Column | Sum | Write | Carry |
|---|---|---|---|
| 1st | F + 6 = 15 + 6 = 21 = 16 + 5 | 5 | 1 |
| 2nd | 9 + 4 + 1 = 14 | E | 0 |
| 3rd | 5 + E = 5 + 14 = 19 = 16 + 3 | 3 | 1 |
| 4th | carry | 1 | |

Check: $(59F)_{16}=1439$, $(E46)_{16}=3654$, 1439 + 3654 = 5093 = $(13E5)_{16}$.

**∴ $(59F)_{16}+(E46)_{16}=(13E5)_{16}$.**

### Q9. Prove that the dual of exclusive-OR is also its complement

**Duality:** change + to · and · to + (and 0 to 1).

1. $X\oplus Y=XY'+X'Y$
2. Dual: $(X+Y')(X'+Y)$
3. Multiply: $XX'+XY+Y'X'+Y'Y$
4. $XX'=0$ and $YY'=0$, so dual $=XY+X'Y'$.
5. $XY+X'Y'$ is **EX-NOR**, and EX-NOR $=(X\oplus Y)'$.

| X | Y | $X\oplus Y$ | Dual $XY+X'Y'$ |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

**∴ Dual of XOR = XNOR = complement of XOR. Hence proved.**

### Q10. Draw the equivalent AND, OR, NOT gates using NAND gates

<img src="images/lst/u1_universal_gates_nand.png" alt="Basic gates using NAND only" width="380">

*Fig: Basic gates using NAND only*

1. **NOT:** join both inputs of a NAND: $(A\cdot A)'=A'$. **1 NAND.**
2. **AND:** NAND followed by a NAND inverter: $((AB)')'=AB$. **2 NAND.**
3. **OR:** invert each input with a NAND, then NAND them: $(A'B')'=A+B$ (DeMorgan). **3 NAND.**
4. NOR = OR + inverter = **4 NAND**.
5. NAND is a **universal gate** because AND, OR and NOT can all be made with it.

### Q11. Realize X-NOR gate using only NAND gates

<img src="images/lst/u1_xnor_nand.png" alt="XNOR using 5 NAND gates" width="380">

*Fig: XNOR using 5 NAND gates*

**XNOR gate:** output is 1 when both inputs are equal: $Y=(A\oplus B)'=AB+A'B'$.

NAND is a **universal gate**, so XNOR can be built from NAND alone: make XOR with 4 NAND gates, then invert it with a fifth.

1. Gate 1: $P=(AB)'$.
2. Gate 2: $Q=(A\cdot P)'=(A(AB)')'$.
3. Gate 3: $R=(B\cdot P)'=(B(AB)')'$.
4. Gate 4: $(QR)'$ $=A(AB)'+B(AB)'$ $=A(A'+B')+B(A'+B')$ $=AB'+A'B$ $=A\oplus B$.
5. Gate 5: NAND with inputs joined inverts it: $(A\oplus B)'$.

| A | B | P | Q | R | XOR | XNOR |
|---|---|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 | 1 |

**∴ XNOR needs 5 NAND gates (XOR needs 4).**

**Conclusion:** the last column equals $AB+A'B'$, so the circuit works as XNOR (an equality detector).

### Q12. Realize basic gates using only NOR gates

<img src="images/lst/u1_universal_gates_nor.png" alt="Basic gates using NOR only" width="380">

*Fig: Basic gates using NOR only*

1. **NOT:** join both inputs of a NOR: $(A+A)'=A'$. **1 NOR.**
2. **OR:** NOR followed by a NOR inverter: $((A+B)')'=A+B$. **2 NOR.**
3. **AND:** invert each input with a NOR, then NOR them: $(A'+B')'=AB$ (DeMorgan). **3 NOR.**
4. NAND = AND + inverter = **4 NOR**.
5. NOR is also a **universal gate**.

### Q13. Draw the logic diagram and functional table for universal gates

<img src="images/lst/u1_logic_gates.png" alt="Logic gates" width="380">

*Fig: Logic gate symbols (NAND = AND with bubble, NOR = OR with bubble)*

**Universal gate:** a gate with which **any** Boolean function (and all basic gates) can be built. NAND and NOR are universal gates.

| A | B | NAND $(AB)'$ | NOR $(A+B)'$ |
|---|---|---|---|
| 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |

1. **NAND** = AND followed by NOT. Output is 0 only when **all inputs are 1**.
2. **NOR** = OR followed by NOT. Output is 1 only when **all inputs are 0**.
3. NAND = invert-OR ($A'+B'$), NOR = invert-AND ($A'B'$), by DeMorgan.
4. SOP circuits are made with NAND-NAND; POS circuits with NOR-NOR.
5. They are cheap and fast in IC technology, so most ICs use them (7400 NAND, 7402 NOR).

### Q14. Write DeMorgan's law and prove it

**Theorem 1:** the complement of a sum is the product of the complements.

**Theorem 2:** the complement of a product is the sum of the complements.

> $(X+Y)'$ $=X'\cdot Y',$ $(X\cdot Y)'$ $=X'+Y'$

**Proof by truth table:**

| X | Y | $X+Y$ | $(X+Y)'$ | $X'Y'$ | $XY$ | $(XY)'$ | $X'+Y'$ |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 | 0 | 1 | 0 | 0 |

1. Column $(X+Y)'$ = column $X'Y'$, so theorem 1 is proved.
2. Column $(XY)'$ = column $X'+Y'$, so theorem 2 is proved.
3. **Algebraic proof:** $(X+Y)+X'Y'$ $=(X+Y+X')(X+Y+Y')$ $=1\cdot1$ $=1$ and $(X+Y)\cdot X'Y'=XX'Y'+YX'Y'=0$. So $X'Y'$ is the complement of $(X+Y)$.
4. For n variables: $(A+B+C)'=A'B'C'$ and $(ABC)'=A'+B'+C'$.
5. Use: NAND = bubbled OR, NOR = bubbled AND; finding the complement of a function.

### Q15. Specify the rules used to perform addition of two BCD numbers

1. Write each decimal digit in 4-bit BCD (0000 to 1001).
2. Add the two BCD digits (and any carry) using **binary addition**.
3. If the 4-bit sum is **≤ 9 (1001) and no carry**, the result is a valid BCD digit.
4. If the sum is **> 9** (1010 to 1111), it is invalid: **add 6 (0110)**.
5. If a **carry** comes out of the 4 bits (sum 16 to 19), **add 6 (0110)** also.
6. The carry produced is added to the next higher BCD digit.

Ex: 8 + 7 = 1000 + 0111 = 1111 (> 9), + 0110 = 1 0101 = 15.

### Q16. Express $F=xy+x'z$ in sum-of-products and product-of-sums form

**SOP (sum of minterms):**

1. Missing variable: multiply by $(z+z')$ and $(y+y')$.
2. $F$ $=xy(z+z')+x'z(y+y')$ $=xyz+xyz'+x'yz+x'y'z$
3. $=m_7+m_6+m_3+m_1$

**∴ $F=\Sigma m(1,3,6,7)$.**

**POS (product of maxterms):**

1. Use distributive law $A+BC=(A+B)(A+C)$: $xy+x'z$ $=(xy+x')(xy+z)$ $=(x+x')(y+x')(x+z)(y+z)$
2. $=(x'+y)(x+z)(y+z)$; $(y+z)$ is the consensus term, so $F=(x+z)(x'+y)$.
3. Add missing variable: $(x+z+yy')(x'+y+zz')$
4. $=(x+y+z)(x+y'+z)$ $(x'+y+z)(x'+y+z')$ $=M_0M_2M_4M_5$

**∴ $F=\Pi M(0,2,4,5)$.** Check: missing numbers of Σ(1,3,6,7) are 0, 2, 4, 5.

### Q17. Find the minterms of $F(X,Y,Z)=XY+XZ+X'YZ$

1. $XY=XY(Z+Z')=XYZ+XYZ'=m_7+m_6$
2. $XZ=XZ(Y+Y')=XYZ+XY'Z=m_7+m_5$
3. $X'YZ=m_3$
4. Add and remove the repeated $m_7$.

| X Y Z | 011 | 101 | 110 | 111 |
|---|---|---|---|---|
| F | 1 | 1 | 1 | 1 |

**∴ $F$ $=\Sigma m(3,5,6,7)$ $=X'YZ+XY'Z+XYZ'+XYZ$.**

### Q18. Express $F(x,y,z)=xy'+yz'$ in canonical sum of products form

1. $xy'=xy'(z+z')=xy'z+xy'z'=m_5+m_4$
2. $yz'=yz'(x+x')=xyz'+x'yz'=m_6+m_2$
3. Add: $F=x'yz'+xy'z'+xy'z+xyz'$

**∴ $F=\Sigma m(2,4,5,6)$.**

### Q19. Convert $F(a,b,c)=a'b+b'c+ac$ into canonical form

1. $a'b=a'b(c+c')=a'bc+a'bc'=m_3+m_2$
2. $b'c=b'c(a+a')=ab'c+a'b'c=m_5+m_1$
3. $ac=ac(b+b')=abc+ab'c=m_7+m_5$
4. Remove repeated $m_5$.

**∴ Canonical SOP: $F$ $=\Sigma m(1,2,3,5,7)$ $=a'b'c+a'bc'+a'bc+ab'c+abc$.**

**Canonical POS: $F$ $=\Pi M(0,4,6)$ $=(a+b+c)(a'+b+c)(a'+b'+c)$.**

### Q20. Convert $F(x,y,z)=xyz+xy'z'$ into product of maxterms

1. $xyz=m_7$ and $xy'z'=m_4$, so $F=\Sigma m(4,7)$.
2. Maxterms are the numbers **missing** from the minterm list: 0, 1, 2, 3, 5, 6.
3. $F=M_0M_1M_2M_3M_5M_6$

**∴ $F$ $=\Pi M(0,1,2,3,5,6)$ $=(x+y+z)(x+y+z')$ $(x+y'+z)(x+y'+z')$ $(x'+y+z')(x'+y'+z)$.**

### Q21. Express the complement of $F(x,y,z)=\Sigma(0,3,6,7)$ and draw the logic diagram

<img src="images/lst/u2_fbar_0367.png" alt="F' = xy' + y'z + x'yz'" width="380">

*Fig: F' = xy' + y'z + x'yz'*

1. $F'$ has the minterms **not in F**: $F'=\Sigma m(1,2,4,5)$.
2. $F'=x'y'z+x'yz'+xy'z'+xy'z$
3. Simplify: $xy'z'+xy'z=xy'$, and $x'y'z+xy'z=y'z$.
4. $F'=xy'+y'z+x'yz'$
5. In POS form: $F'=\Pi M(0,3,6,7)$.

**∴ $F'$ $=\Sigma m(1,2,4,5)$ $=xy'+y'z+x'yz'$.**

**Truth table:**

| x | y | z | F | F' |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

**Logic diagram (shown above):**

1. Three NOT gates give $x'$, $y'$, $z'$.
2. AND-1 inputs x, y' → $xy'$. AND-2 inputs y', z → $y'z$. AND-3 inputs x', y, z' → $x'yz'$.
3. One 3-input OR gate adds the three AND outputs to give $F'$.
4. Gate count: 3 NOT + 3 AND + 1 OR = 7 gates.

### Q22. Given $F(x,y,z)=x'y+xyz'$: truth table, $F'$, show $F\cdot F'=0$ and $F+F'=1$

**(i) Truth table:** $x'y$ gives $m_2,m_3$; $xyz'$ gives $m_6$.

| x | y | z | $x'y$ | $xyz'$ | F | F' |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 0 | 1 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 | 0 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 0 | 1 |

**(ii) $F'$:**

1. $F=y(x'+xz')=y(x'+z')$
2. DeMorgan: $F'=y'+(x'+z')'=y'+xz$
3. Check: $F'=\Sigma(0,1,4,5,7)$ = rows where F = 0.

**(iii) $F\cdot F'=0$:**

1. $F\cdot F'=y(x'+z')\,(y'+xz)$
2. $=yy'(x'+z')+y\,xz\,(x'+z')$
3. $=0+xyz\,x'+xyz\,z'=0+0=0$

**(iv) $F+F'=1$:**

1. $F+F'=y(x'+z')+y'+xz$
2. $y(x'+z')+y'$ $=(y+y')(x'+z'+y')$ $=x'+z'+y'$ (since $A'+AB=A'+B$)
3. $F+F'$ $=x'+y'+z'+xz$ $=(xz)'+xz+y'$ $=1+y'$ $=1$

Also from the table, F and F' are never 1 together and one of them is always 1. **Hence proved.**

### Q23. Write the Boolean expression for the given truth table and draw the logic diagram

<img src="images/lst/u1_q23_circuit.png" alt="x = b' and y = a + b" width="380">

*Fig: x = b' and y = a + b*

| a | b | x | y |
|---|---|---|---|
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |

**Output x:**

1. x = 1 in rows 00 and 10: $x=a'b'+ab'$
2. $=b'(a'+a)=b'$

**Output y:**

1. y = 1 in rows 01, 10, 11: $y=a'b+ab'+ab$
2. y = 0 only in row 00, so $y'=a'b'$ and $y=(a'b')'=a+b$

**∴ $x=b'$ and $y=a+b$.**

**Logic diagram (shown above):**

1. b goes to a NOT gate, giving $x=b'$.
2. a and b go to a 2-input OR gate, giving $y=a+b$.
3. Only 2 gates are needed after simplification.

**Check:** row 01 gives x = 0, y = 1; row 10 gives x = 1, y = 1. Both match the table.

### Q24. Explain the significance of parity bit

**Parity bit:** an **extra bit** added to a binary message so that the total number of 1s becomes even (even parity) or odd (odd parity).

1. It is used to **detect errors** during transmission of data.
2. **Even parity:** total 1s (data + parity) is even. **Odd parity:** total 1s is odd.
3. Ex: data 1011001 has four 1s. Even parity bit = 0 (01011001); odd parity bit = 1 (11011001).
4. The **parity generator** at the sender makes the bit; it is the XOR of the data bits.
5. The **parity checker** at the receiver counts the 1s again. If the parity is wrong, an error has occurred.
6. It detects any **single-bit (odd number of) errors**.
7. Limitation: it cannot detect two-bit errors and cannot **correct** the error (it cannot find which bit is wrong).

### Q25. What do you understand by ASCII?

**ASCII:** American Standard Code for Information Interchange. It is the standard **alphanumeric code** used to represent letters, digits and symbols in computers.

1. It is a **7-bit code**, so it represents $2^7=128$ characters.
2. 94 are **printable** characters: 26 capital letters, 26 small letters, 10 digits and 32 special symbols.
3. 34 are **control characters** (non-printing): format effectors (BS, CR, LF), information separators and communication control (STX, ETX, ACK).
4. Examples: 'A' = $41_{16}$ = 100 0001, 'a' = $61_{16}$, '0' = $30_{16}$, space = $20_{16}$.
5. Stored in one byte; the 8th bit is used as a **parity bit** or for extended characters.
6. Other alphanumeric code: EBCDIC (8-bit, used by IBM).

### Unit 1 - Concepts in short

#### Number systems and complements
**Def:** A number system with **base (radix) r** uses r symbols 0 to r − 1. It is positional: each digit has a weight which is a power of r.

> $N=\sum a_i\,r^i$

| System | Base | Symbols |
|---|---|---|
| Binary | 2 | 0, 1 |
| Octal | 8 | 0 to 7 |
| Decimal | 10 | 0 to 9 |
| Hexadecimal | 16 | 0 to 9, A to F |

| Representation | n-bit range | 4-bit range |
|---|---|---|
| Unsigned | 0 to $2^n-1$ | 0 to 15 |
| Sign-magnitude | $-(2^{n-1}-1)$ to $2^{n-1}-1$ | −7 to +7 |
| 1's complement | $-(2^{n-1}-1)$ to $2^{n-1}-1$ | −7 to +7 |
| 2's complement | $-2^{n-1}$ to $2^{n-1}-1$ | −8 to +7 |

1. **Bit** = 1 binary digit, **nibble** = 4 bits, **byte** = 8 bits.
2. **1's complement:** change every 0 to 1 and 1 to 0. **2's complement:** 1's complement + 1.
3. Sign-magnitude and 1's complement have two zeros; 2's complement has only one.
4. In 1's complement subtraction add the **end-around carry**; in 2's complement **discard** the end carry.
5. No end carry means the answer is negative: take its complement and put a − sign.
6. **Overflow:** two numbers of the same sign give a result of the opposite sign.

**Ex: (−69) + (+28) in 8 bits:** −69 = 10111011 (2's complement). 10111011 + 00011100 = 11010111. MSB = 1, so negative; 2's complement of 11010111 = 00101001 = 41. **∴ −41.**

#### Binary codes
**Def:** A binary code is a group of n bits that represents up to $2^n$ distinct elements.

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

1. **Weighted codes:** each position has a fixed weight (8421, 2421, 5421).
2. **Unweighted codes:** Excess-3 and Gray.
3. **Excess-3** = BCD + 3; it is **self-complementing**.
4. **Gray code:** only **one bit changes** between consecutive numbers (unit distance code).
5. **Binary to Gray:** keep MSB; each next Gray bit = XOR of two neighbouring binary bits. Ex: 1001101 → 1101011.
6. **Gray to binary:** keep MSB; next binary bit = previous binary bit XOR next Gray bit.
7. **BCD subtraction:** add the 10's complement of the subtrahend and discard the carry. Ex: 85 − 37 = 85 + 63 = 148 → 48.

#### Digital computer and information
<img src="images/lst/u1_digital_computer.png" alt="Block diagram of digital computer" width="380">

*Fig: Block diagram of digital computer*

1. A **digital system** uses discrete values 0 and 1; an analog system uses continuous values.
2. **CPU** = datapath (ALU + registers) + control unit.
3. **Memory** stores program and data; **I/O** devices connect with the user; all are joined by a bus.
4. Binary is used because two-state devices are simple, reliable and less affected by noise.
5. Digital information is coded in bits: numbers (binary, BCD), letters (ASCII).

#### Boolean algebra postulates and laws
**Def:** Boolean algebra (George Boole, 1854) is the algebra of binary variables with the operations AND, OR and NOT.

**Huntington postulates:** closure, identity ($a+0=a$, $a\cdot1=a$), commutative, distributive ($a+bc=(a+b)(a+c)$), complement ($a+a'=1$, $aa'=0$), and at least two distinct elements.

| Law | OR form | AND form |
|---|---|---|
| Identity | $X+0=X$ | $X\cdot1=X$ |
| Null | $X+1=1$ | $X\cdot0=0$ |
| Idempotent | $X+X=X$ | $XX=X$ |
| Complement | $X+X'=1$ | $XX'=0$ |
| Involution | $(X')'=X$ | |
| Absorption | $X+XY=X$ | $X(X+Y)=X$ |
| Simplification | $X+X'Y=X+Y$ | $X(X'+Y)=XY$ |
| Consensus | $XY+X'Z+YZ=XY+X'Z$ | dual |

1. **Duality principle:** interchange + and ·, 0 and 1; the dual of a true identity is also true.
2. **Postulate:** a statement assumed true without proof; theorems are proved from postulates.
3. **Literal:** a variable or its complement.
4. **Minterm** $m_i$: AND of all variables, 1 for one row only. **Maxterm** $M_i$: OR of all variables, 0 for one row only. $M_i=m_i'$.
5. **Canonical form:** every term has all the variables. **Standard form:** reduced SOP or POS.

| xyz | Minterm | Maxterm |
|---|---|---|
| 000 | $x'y'z'$ | $x+y+z$ |
| 001 | $x'y'z$ | $x+y+z'$ |
| 010 | $x'yz'$ | $x+y'+z$ |
| 011 | $x'yz$ | $x+y'+z'$ |
| 100 | $xy'z'$ | $x'+y+z$ |
| 101 | $xy'z$ | $x'+y+z'$ |
| 110 | $xyz'$ | $x'+y'+z$ |
| 111 | $xyz$ | $x'+y'+z'$ |

#### Logic gates
| A | B | AND | OR | NAND | NOR | XOR | XNOR |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

1. **Logic gate:** circuit with one or more inputs and **only one output**.
2. Basic gates: AND, OR, NOT. Universal gates: NAND, NOR. Special: XOR, XNOR.
3. **Truth table** of n inputs has $2^n$ rows.
4. **Propagation delay:** time from an input change to the output change.

### Unit 1 - 2 mark answers
1. **Radix?** The base of a number system, i.e. the number of different symbols used.
2. **Bit, nibble, byte?** 1 binary digit, 4 bits, 8 bits.
3. **Range of 8-bit 2's complement?** −128 to +127.
4. **Why 2's complement is preferred?** Only one zero and subtraction is done by addition.
5. **BCD?** Each decimal digit written in 4 bits (0000 to 1001); 1010 to 1111 are invalid.
6. **BCD addition rule?** If the digit sum is > 9 or gives a carry, add 0110.
7. **Excess-3 code?** BCD + 3; it is a self-complementing, unweighted code.
8. **Gray code, unit distance code?** Successive numbers differ in only one bit.
9. **Parity bit?** Extra bit to make the number of 1s even or odd; detects single-bit errors.
10. **ASCII?** 7-bit alphanumeric code for 128 characters (94 printable, 34 control).
11. **Logic gate?** Circuit with one or more inputs but only one output.
12. **Universal gates?** NAND and NOR; any function can be made using only one of them.
13. **Postulate?** A statement assumed to be true without proof.
14. **Duality principle?** Interchange + and ·, 0 and 1; the identity remains true.
15. **DeMorgan's laws?** $(X+Y)'=X'Y'$ and $(XY)'=X'+Y'$.
16. **Minterm and maxterm?** AND term / OR term containing all the variables; $M_i=m_i'$.
17. **Canonical form?** Every term (minterm or maxterm) contains all the variables.
18. **Dual of XOR?** XNOR, which is the complement of XOR.
19. **NAND gates for XNOR?** 5 (XOR needs 4).
20. **Complement of Σ(0,3,6,7) for 3 variables?** Σ(1,2,4,5).

## Unit 2 - Minimization, NAND, NOR and XOR

### Q1. Realize the odd parity generator circuit

<img src="images/lst/u2_odd_parity_generator.png" alt="Odd parity generator" width="380">

*Fig: Odd parity generator (4-bit message shown; for 3 bits drop D)*

**Odd parity generator:** a circuit that produces the parity bit P so that the total number of 1s (message + P) is **odd**.

1. Let the 3-bit message be x, y, z and the parity bit P.
2. P = 1 when the message has an **even** number of 1s (0 or 2).

| x y z | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| P (odd) | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 0 |

3. $P=\Sigma m(0,3,5,6)$. The K-map is a checkerboard, so no two 1s are adjacent.
4. $P$ $=x'y'z'+x'yz+xy'z+xyz'$ $=x'(y\odot z)+x(y\oplus z)$ $=x'(y\oplus z)'+x(y\oplus z)$

> $P_{odd}$ $=(x\oplus y\oplus z)'$ $=x\odot y\odot z$

5. Circuit: two XOR gates give $x\oplus y\oplus z$, then a NOT gate (or use one XOR and one XNOR).
6. For a 4-bit message: $P=(A\oplus B\oplus C\oplus D)'$.

### Q2. Design a 3-bit parity checker circuit

<img src="images/lst/u2_even_parity_checker.png" alt="Even parity checker" width="380">

*Fig: Even parity checker (3 data bits + parity bit)*

**Parity checker:** circuit at the receiver that checks the received message with its parity bit. Output C = 1 means **error**, C = 0 means no error.

1. Inputs: 3 message bits x, y, z and the received even parity bit P. Output: C.
2. With even parity the 4 received bits must have an even number of 1s. C = 1 if the count is odd.

| x y z P | C | x y z P | C |
|---|---|---|---|
| 0000 | 0 | 1000 | 1 |
| 0001 | 1 | 1001 | 0 |
| 0010 | 1 | 1010 | 0 |
| 0011 | 0 | 1011 | 1 |
| 0100 | 1 | 1100 | 0 |
| 0101 | 0 | 1101 | 1 |
| 0110 | 0 | 1110 | 1 |
| 0111 | 1 | 1111 | 0 |

3. $C=\Sigma m(1,2,4,7,8,11,13,14)$: the 4-variable odd function, a checkerboard K-map.

> $C=x\oplus y\oplus z\oplus P$

4. Circuit: three 2-input XOR gates.
5. For odd parity checking: $C=(x\oplus y\oplus z\oplus P)'$ (error when the count is even).
6. It detects any single-bit error in the 4 received bits.

### Q3. Derive the even parity generator truth table

<img src="images/lst/u2_even_parity_generator.png" alt="Even parity generator" width="380">

*Fig: Even parity generator (4-bit message; for 3 bits drop D)*

**Even parity generator:** produces P so that the total number of 1s (message + P) is **even**. P = 1 when the message has an **odd** number of 1s.

| x | y | z | P |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 |

1. $P$ $=\Sigma m(1,2,4,7)$ $=x'y'z+x'yz'+xy'z'+xyz$
2. $=x'(y'z+yz')+x(y'z'+yz)$ $=x'(y\oplus z)+x(y\oplus z)'$

> $P_{even}=x\oplus y\oplus z$

3. Circuit: two XOR gates. For 4 bits: $P=A\oplus B\oplus C\oplus D$.

### Q4. What is essential prime implicant?

1. **Implicant:** a product term (a group of 1s in the K-map) for which F = 1.
2. **Prime implicant (PI):** a group that is as large as possible, i.e. it cannot be combined with any other adjacent group.
3. **Essential prime implicant (EPI):** a prime implicant that covers **at least one minterm which no other prime implicant covers**.
4. EPIs must **always** appear in the minimal expression.
5. In the K-map: a 1 that can be put in only one largest group makes that group an EPI.
6. In the tabulation method: a column of the PI chart with only one x gives an EPI.

Ex: $F$ $=\Sigma(0,1,2,3,4,8,9,11)+d(10,13)$: PIs are $x'$, $w'y'z'$, $wy'z$. Minterm 4 is covered only by $w'y'z'$ and minterm 2 only by $x'$, so EPIs are $x'$ and $w'y'z'$. Then $F=x'+w'y'z'$.

### Q5. Distinguish between prime implicant and essential prime implicant

| Prime implicant (PI) | Essential prime implicant (EPI) |
|---|---|
| Largest possible group of adjacent 1s | PI that covers a 1 not covered by any other PI |
| Cannot be combined further | Its minterm has only one PI |
| May or may not appear in the minimal form | Must always appear in the minimal form |
| Every PI is not an EPI | Every EPI is a PI |
| Found first (all groups) | Selected from PIs using the PI chart |
| Ex: $wy'z$ in Q4 | Ex: $x'$ and $w'y'z'$ in Q4 |

### Q6. Implement $F=\overline{x}y+x\overline{y}+z$ using NOR gates

<img src="images/lst/u2_q6_nor.png" alt="F using 5 NOR gates" width="380">

*Fig: F using 5 NOR gates*

1. NOR-NOR gives **POS**, so first find the POS of F.
2. F = 0 only when z = 0 and $x\oplus y=0$, i.e. rows 000 and 110.
3. $F'=x'y'z'+xyz'$, so $F=(x+y+z)(x'+y'+z)$.
4. Two-level NOR: NOR-1 gives $(x+y+z)'$, NOR-2 gives $(x'+y'+z)'$.
5. Output NOR: $((x+y+z)'+(x'+y'+z)')'$ $=(x+y+z)(x'+y'+z)$ $=F$.
6. $x'$ and $y'$ are made by NOR gates with inputs tied.

**Circuit:**

1. NOR-a (x, x) gives $x'$; NOR-b (y, y) gives $y'$.
2. NOR-1 (x, y, z) and NOR-2 ($x'$, $y'$, z).
3. NOR-3 (outputs of NOR-1, NOR-2) gives F.

**Truth table:**

| x | y | z | F |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 |

**∴ $F=(x+y+z)(x'+y'+z)$ needs 5 NOR gates** (2 inverters + 2 first-level + 1 output).

### Q7. Realize $F(x,y)=xy+x'y'$ using NAND gates

<img src="images/lst/u2_q7_nand.png" alt="F = xy + x'y' using 5 NAND gates" width="380">

*Fig: F = xy + x'y' using 5 NAND gates*

1. F is in SOP form, so use **NAND-NAND**.
2. By double complement and DeMorgan: $F$ $=((xy+x'y')')'$ $=((xy)'\cdot(x'y')')'$.
3. NAND-a (x, x) gives $x'$; NAND-b (y, y) gives $y'$.
4. NAND-1 (x, y) gives $(xy)'$; NAND-2 ($x'$, $y'$) gives $(x'y')'$.
5. NAND-3 (outputs of NAND-1 and NAND-2) gives $xy+x'y'$.

| x | y | F |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

**∴ F = XNOR, made with 5 NAND gates** (2 inverters + 2 first-level + 1 output). F is 1 when x = y, so it is an equality comparator.

### Q8. Prove that $AB\overline{C}+\overline{A}B\overline{C}+A\overline{B}\overline{C}+\overline{A}\overline{B}\overline{C}$ $=\overline{C}$

1. LHS $=AB\overline C+\overline AB\overline C+A\overline B\,\overline C+\overline A\,\overline B\,\overline C$
2. $=B\overline C(A+\overline A)+\overline B\,\overline C(A+\overline A)$
3. $=B\overline C+\overline B\,\overline C$ (since $A+\overline A=1$)
4. $=\overline C(B+\overline B)$
5. $=\overline C$ = RHS. **Hence proved.**

### Q9. Prove that $Y+X'Z+XY'=X+Y+Z$

1. LHS $=Y+XY'+X'Z$
2. $Y+XY'=(Y+X)(Y+Y')=X+Y$ (distributive, $Y+Y'=1$)
3. LHS $=X+Y+X'Z$
4. $X+X'Z=(X+X')(X+Z)=X+Z$
5. LHS $=X+Y+Z$ = RHS. **Hence proved.**

### Q10. Simplify to minimum literals: (i) $XY+X'Z+YZ$, (ii) $ABC+A'B+ABC'$

**(i)**

1. $XY+X'Z+YZ=XY+X'Z+YZ(X+X')$
2. $=XY+X'Z+XYZ+X'YZ$
3. $=XY(1+Z)+X'Z(1+Y)$
4. $=XY+X'Z$ (consensus theorem)

**∴ $XY+X'Z$ (4 literals).**

**(ii)**

1. $ABC+ABC'=AB(C+C')=AB$
2. $AB+A'B=B(A+A')=B$

**∴ $B$ (1 literal).**

### Q11. Algebraic proofs: (a) $X'Y'Z+YZ+XZ=Z$, (b) $(X+Y)[X'(Y'+Z')]'+X'Y'+X'Z'=1$

**(a)**

1. LHS $=Z(X'Y'+Y+X)$
2. $X'Y'=(X+Y)'$ by DeMorgan
3. LHS $=Z((X+Y)'+(X+Y))=Z\cdot1=Z$. **Hence proved.**

**(b)**

1. $[X'(Y'+Z')]'=X+(Y'+Z')'=X+YZ$ (DeMorgan)
2. $(X+Y)(X+YZ)=X+Y\cdot YZ=X+YZ$ (distributive)
3. $X'Y'+X'Z'=X'(Y'+Z')=X'(YZ)'$
4. LHS $=X+YZ+X'(YZ)'=X+YZ+(YZ)'$ (since $X+X'A=X+A$)
5. $=X+1=1$. **Hence proved.**

### Q12. Simplify using theorems: (i) $ABC+AB'+ABCD+AB'D$, (ii) $(X+Y)(X+Y+Z')(X+Y'+Z)$

**(i)**

1. $ABC+ABCD=ABC(1+D)=ABC$ (absorption)
2. $AB'+AB'D=AB'(1+D)=AB'$
3. $ABC+AB'=A(BC+B')=A(B'+C)$ (since $B'+BC=B'+C$)

**∴ $AB'+AC=A(B'+C)$.**

**(ii)**

1. $(X+Y)(X+Y+Z')=X+Y$ (absorption: $P(P+Q)=P$ with $P=X+Y$)
2. $(X+Y)(X+Y'+Z)=X+Y(Y'+Z)$ (distributive)
3. $=X+YY'+YZ=X+YZ$

**∴ $X+YZ$.**

### Q13. Simplify $F(x,y,z)=\Sigma(3,4,6,7)$ using Boolean theorems

1. $F=x'yz+xy'z'+xyz'+xyz$
2. Use $xyz$ twice (idempotent): $F=(x'yz+xyz)+(xy'z'+xyz')$
3. $=yz(x'+x)+xz'(y'+y)$
4. $=yz+xz'$

| x \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 | 1 |

**∴ $F=xz'+yz$.** (Check with the K-map: pairs (3,7) = yz and (4,6) = xz'.)

### Q14. Simplify $F=xy'z+x'y'z+xyz$ using Boolean algebra

1. $xy'z+x'y'z=y'z(x+x')=y'z$
2. $F=y'z+xyz=z(y'+xy)$
3. $y'+xy=(y'+x)(y'+y)=x+y'$
4. $F=z(x+y')=xz+y'z$

**∴ $F=xz+y'z$.**

### Q15. Express the complement of $F(x,y,z)=\Sigma m(0,3,6,7)$ and draw the logic diagram

<img src="images/lst/u2_fbar_0367.png" alt="F' = xy' + y'z + x'yz'" width="380">

*Fig: F' = xy' + y'z + x'yz'*

1. $F'$ = minterms not present: $F'=\Sigma m(1,2,4,5)$.
2. $F'=x'y'z+x'yz'+xy'z'+xy'z$

| x \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 | 0 |

(map of F', the 1s are 1, 2, 4, 5)

3. Groups: (4,5) = $xy'$, (1,5) = $y'z$, 2 alone = $x'yz'$.

**∴ $F'=xy'+y'z+x'yz'$.** (Also $F'=\Pi M(0,3,6,7)$.)

**Logic diagram (shown above):**

1. NOT gates give $x'$, $y'$, $z'$.
2. AND-1 (x, y') gives $xy'$; AND-2 (y', z) gives $y'z$; AND-3 (x', y, z') gives $x'yz'$.
3. A 3-input OR adds them to give $F'$.
4. Gate count: 3 NOT + 3 AND + 1 OR = 7 gates.

**Check:** 010 gives $x'yz'=1$, so $F'=1$; 011 makes all three terms 0, so $F'=0$. Correct.

### Q16. Complement of $F(X,Y,Z)=\Pi M(0,2,4)$ and logic diagram using only NAND gates

<img src="images/lst/u2_q16_nand.png" alt="F' = X'Z' + Y'Z' using 6 NAND gates" width="380">

*Fig: F' = X'Z' + Y'Z' using 6 NAND gates*

1. $F=\Pi M(0,2,4)$, so $F=\Sigma m(1,3,5,6,7)$.
2. $F'$ has the remaining minterms: $F'$ $=\Sigma m(0,2,4)$ $=\Pi M(1,3,5,6,7)$.
3. $F'=X'Y'Z'+X'YZ'+XY'Z'$

| X \ YZ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 1 | 0 | 0 | 1 |
| 1 | 1 | 0 | 0 | 0 |

(map of F')

4. Groups: (0,2) = $X'Z'$ and (0,4) = $Y'Z'$.
5. $F'=X'Z'+Y'Z'=Z'(X'+Y')$

**NAND only (NAND-NAND for SOP):**

1. $F'=((X'Z')'\cdot(Y'Z')')'$
2. NAND gates with tied inputs give $X'$, $Y'$, $Z'$.
3. NAND-1 ($X'$, $Z'$) gives $(X'Z')'$; NAND-2 ($Y'$, $Z'$) gives $(Y'Z')'$.
4. NAND-3 of these two gives $F'$.

**Check:** X = 1, Y = 1, Z = 0 (minterm 6, which is in F): $X'Z'=0$, $Y'Z'=0$, so $F'=0$. Correct.

**∴ $F'=X'Z'+Y'Z'$, using 6 NAND gates** (3 inverters + 2 first-level + 1 output). (Also $F=Z+XY$.)

### Q17. Simplify $F(w,x,y,z)$ $=\Sigma m(0,1,2,4,5,6,8,9,12,13,14)$ by K-map and draw the circuit

<img src="images/lst/u2_q17_circuit.png" alt="F = y' + w'z' + xz'" width="380">

*Fig: F = y' + w'z' + xz'*

| wx \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 1 | 1 | 0 | 1 |
| 01 | 1 | 1 | 0 | 1 |
| 11 | 1 | 1 | 0 | 1 |
| 10 | 1 | 1 | 0 | 0 |

1. **Octet:** first two columns (yz = 00, 01): 0, 1, 4, 5, 8, 9, 12, 13 → $y'$.
2. **Quad:** first and last column of rows 00, 01: 0, 2, 4, 6 → $w'z'$.
3. **Quad:** first and last column of rows 01, 11: 4, 6, 12, 14 → $xz'$.
4. All 1s are covered; all three are EPIs.

**∴ $F=y'+w'z'+xz'$.**

**Circuit (shown above):**

1. NOT gates give $w'$, $y'$, $z'$.
2. AND-1 ($w'$, $z'$) gives $w'z'$; AND-2 (x, $z'$) gives $xz'$.
3. $y'$ goes straight to the OR gate (an octet is a single literal).
4. A 3-input OR gives F. Total: 3 NOT + 2 AND + 1 OR = 6 gates.

### Q18. Simplify $F(A,B,C,D)$ $=\Sigma m(2,3,5,7,8,10,12,13)$ into SOP and POS

| AB \ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 0 | 0 | 1 | 1 |
| 01 | 0 | 1 | 1 | 0 |
| 11 | 1 | 1 | 0 | 0 |
| 10 | 1 | 0 | 0 | 1 |

**SOP (group the 1s):** no quads are possible, so use pairs.

1. (2,3) → $A'B'C$
2. (5,7) → $A'BD$
3. (12,13) → $ABC'$
4. (8,10) → $AB'D'$

**∴ $F=A'B'C+A'BD+ABC'+AB'D'$.** (Another equal answer: $A'CD+BC'D+AC'D'+B'CD'$.)

**POS (group the 0s: 0, 1, 4, 6, 9, 11, 14, 15):**

1. (0,1) → $A'B'C'$, (4,6) → $A'BD'$, (14,15) → $ABC$, (9,11) → $AB'D$.
2. $F'=A'B'C'+A'BD'+ABC+AB'D$
3. DeMorgan on each term:

**∴ $F$ $=(A+B+C)(A+B'+D)$ $(A'+B'+C')(A'+B+D')$.**

### Q19. Simplify $F(A,B,C,D)$ $=\Sigma m(0,1,2,4,5,8,10,11,14)$ and realize using basic gates

<img src="images/lst/u2_q19_circuit.png" alt="F = A'C' + B'D' + ACD' + AB'C" width="380">

*Fig: F = A'C' + B'D' + ACD' + AB'C*

| AB \ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 1 | 1 | 0 | 1 |
| 01 | 1 | 1 | 0 | 0 |
| 11 | 0 | 0 | 0 | 1 |
| 10 | 1 | 0 | 1 | 1 |

1. Quad (0,1,4,5) → $A'C'$
2. Quad, four corners (0,2,8,10) → $B'D'$
3. Pair (10,14) → $ACD'$
4. Pair (10,11) → $AB'C$
5. All four are EPIs (minterms 1, 2, 14, 11 decide).

**∴ $F=A'C'+B'D'+ACD'+AB'C$.**

**Circuit (shown above):**

1. 4 NOT gates give $A'$, $B'$, $C'$, $D'$.
2. 2-input AND gates make $A'C'$ and $B'D'$.
3. 3-input AND gates make $ACD'$ and $AB'C$.
4. One 4-input OR gives F. Total: 4 NOT + 4 AND + 1 OR = 9 gates.

**Check:** 1011 (minterm 11): $AB'C=1$, so F = 1. Correct.

### Q20. Simplify $F(x,y,z)$ $=\Sigma m(0,1,2,4,5)+\Sigma d(3,6,7)$

| x \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 1 | 1 | X | 1 |
| 1 | 1 | 1 | X | X |

1. Every cell is either 1 or X (don't care).
2. Take all X as 1: all 8 cells form one group of 8.
3. A group of $2^3$ cells removes all 3 variables.

**∴ $F=1$.**

### Q21. Simplify $F(w,x,y,z)$ $=\Sigma m(0,6,8,13,14)+\Sigma d(2,4,10)$

| wx \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 1 | 0 | 0 | X |
| 01 | X | 0 | 0 | 1 |
| 11 | 0 | 1 | 0 | 1 |
| 10 | 1 | 0 | 0 | X |

1. Four corners (0, 2, 8, 10) with X at 2 and 10 → $x'z'$.
2. Quad (2, 6, 10, 14) last column with X at 2, 10 → $yz'$.
3. 13 has no neighbour 1 → $wxy'z$.

**∴ $F=x'z'+yz'+wxy'z$.**

### Q22. Simplify $F(w,x,y,z)$ $=\Sigma m(0,1,3,5,7)+\Sigma d(4,8,10)$ with minimum gates

<img src="images/lst/u2_q22_circuit.png" alt="F = w'(y' + z)" width="380">

*Fig: F = w'(y' + z)*

| wx \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 1 | 1 | 1 | 0 |
| 01 | X | 1 | 1 | 0 |
| 11 | 0 | 0 | 0 | 0 |
| 10 | X | 0 | 0 | X |

1. Quad (1, 3, 5, 7) → $w'z$.
2. Quad (0, 1, 4, 5) with X at 4 → $w'y'$.
3. X at 8 and 10 are not needed (taken as 0).
4. $F=w'z+w'y'=w'(y'+z)$.

5. Factoring saves a gate: $w'z+w'y'$ needs 2 AND + 1 OR, but $w'(y'+z)$ needs 1 OR + 1 AND.

**∴ $F=w'(y'+z)$: one OR gate, one AND gate and NOT gates for w and y** (4 gates in all).

### Q23. Simplify $F(w,x,y,z)$ $=\Sigma m(0,1,2,3,7,8,10)+\Sigma d(5,6,11,15)$ in SOP and POS

<img src="images/lst/u2_kmap_example.png" alt="K-map example" width="380">

*Fig: K-map of the function*

| wx \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 1 | 1 | 1 | 1 |
| 01 | 0 | X | 1 | X |
| 11 | 0 | 0 | X | 0 |
| 10 | 1 | 0 | X | 1 |

**(i) SOP:**

1. Four corners (0, 2, 8, 10) → $x'z'$.
2. Quad (1, 3, 5, 7) with X at 5 → $w'z$.
3. These two cover 0, 1, 2, 3, 7, 8, 10.

**∴ SOP: $F=x'z'+w'z$.** (Also correct but longer: $w'x'+x'z'+yz$.)

**(ii) POS (group the 0s: 4, 9, 12, 13, 14):**

1. Quad (4, 6, 12, 14) with X at 6 → $xz'$.
2. Quad (9, 11, 13, 15) with X at 11, 15 → $wz$.
3. $F'=xz'+wz$

**∴ POS: $F=(x'+z)(w'+z')$.** Check: $(x'+z)(w'+z')=w'x'+x'z'+w'z$, same as SOP.

### Q24. Minimize $F(A,B,C,D,E)$ $=\Sigma m(0,2,3,4,5,6,7,11,15,$ $16,18,19,23,27,31)$ using K-maps

**5-variable map:** two 4-variable maps, A = 0 (m0 to m15) and A = 1 (m16 to m31). The same cell in both maps is adjacent.

**A = 0:**

| BC \ DE | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 1 | 0 | 1 | 1 |
| 01 | 1 | 1 | 1 | 1 |
| 11 | 0 | 0 | 1 | 0 |
| 10 | 0 | 0 | 1 | 0 |

**A = 1:**

| BC \ DE | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 1 | 0 | 1 | 1 |
| 01 | 0 | 0 | 1 | 0 |
| 11 | 0 | 0 | 1 | 0 |
| 10 | 0 | 0 | 1 | 0 |

1. **Octet:** column DE = 11 in both maps (3, 7, 11, 15, 19, 23, 27, 31) → $DE$.
2. **Quad:** row BC = 01 of map A = 0 (4, 5, 6, 7) → $A'B'C$.
3. **Quad:** row BC = 00, columns DE = 00 and 10, in both maps (0, 2, 16, 18) → $B'C'E'$.
4. All 1s are covered.

**∴ $F=DE+A'B'C+B'C'E'$.**

### Q25. Simplify $F(A,B,C,D)$ $=\Sigma m(0,1,2,4,6,10,13,14)$ in SOP and POS

| AB \ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 1 | 1 | 0 | 1 |
| 01 | 1 | 0 | 0 | 1 |
| 11 | 0 | 1 | 0 | 1 |
| 10 | 0 | 0 | 0 | 1 |

**SOP:**

1. Quad (2, 6, 10, 14), column CD = 10 → $CD'$.
2. Quad (0, 2, 4, 6), rows 00, 01 with columns 00 and 10 → $A'D'$.
3. Pair (0, 1) → $A'B'C'$.
4. 13 alone → $ABC'D$.

**∴ SOP: $F=CD'+A'D'+A'B'C'+ABC'D$.**

**POS (0s at 3, 5, 7, 8, 9, 11, 12, 15):**

1. Quad (3, 7, 11, 15), column CD = 11 → $CD$.
2. Pair (8, 12) → $AC'D'$; pair (8, 9) → $AB'C'$; pair (5, 7) → $A'BD$.
3. $F'=CD+AC'D'+AB'C'+A'BD$

**∴ POS: $F$ $=(C'+D')(A'+C+D)$ $(A'+B+C)(A+B'+D')$.**

### Q26. Find all prime implicants of $F(w,x,y,z)$ $=\Sigma m(0,1,2,3,4,8,9,11)+d(10,13)$

| wx \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 1 | 1 | 1 | 1 |
| 01 | 1 | 0 | 0 | 0 |
| 11 | 0 | X | 0 | 0 |
| 10 | 1 | 1 | 1 | X |

1. **Octet** (0, 1, 2, 3, 8, 9, 10, 11), rows 00 and 10 with X at 10 → $x'$.
2. **Pair** (0, 4) → $w'y'z'$. It cannot be made bigger (12 and 5 are 0).
3. **Pair** (9, 13) with X at 13 → $wy'z$.

**Prime implicants: $x'$, $w'y'z'$, $wy'z$.**

4. EPIs: $x'$ (only PI covering 2, 3) and $w'y'z'$ (only PI covering 4).
5. $wy'z$ is not essential because 9 is already covered by $x'$.

**∴ Minimal $F=x'+w'y'z'$.**

### Q27. Simplify $F(A,B,C,D)$ $=\Sigma m(0,1,2,8,10,11,14,15)$ by tabulation and draw the logic diagram

<img src="images/lst/u2_q27_circuit.png" alt="F = A'B'C' + B'D' + AC" width="380">

*Fig: F = A'B'C' + B'D' + AC*

**Step 1, group by number of 1s:**

| 1s | Minterms |
|---|---|
| 0 | 0 (0000) |
| 1 | 1 (0001), 2 (0010), 8 (1000) |
| 2 | 10 (1010) |
| 3 | 11 (1011), 14 (1110) |
| 4 | 15 (1111) |

**Step 2, pairs (differ in one bit):** (0,1) 000–, (0,2) 00–0, (0,8) –000, (2,10) –010, (8,10) 10–0, (10,11) 101–, (10,14) 1–10, (11,15) 1–11, (14,15) 111–. (0,1) cannot combine further.

**Step 3, quads:** (0,2,8,10) –0–0 and (10,11,14,15) 1–1–.

**Prime implicants:** (0,1) = $A'B'C'$, (0,2,8,10) = $B'D'$, (10,11,14,15) = $AC$.

**PI chart:**

| PI | 0 | 1 | 2 | 8 | 10 | 11 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|
| $A'B'C'$ | x | x | | | | | | |
| $B'D'$ | x | | x | x | x | | | |
| $AC$ | | | | | x | x | x | x |

1. 1 is covered only by $A'B'C'$; 2, 8 only by $B'D'$; 11, 14, 15 only by $AC$.
2. All three are EPIs.

**∴ $F=A'B'C'+B'D'+AC$.**

**Logic diagram (shown above):**

1. NOT gates give $A'$, $B'$, $C'$, $D'$.
2. 3-input AND gives $A'B'C'$; 2-input ANDs give $B'D'$ and $AC$.
3. One 3-input OR gives F. Total: 4 NOT + 3 AND + 1 OR = 8 gates.

**Check:** 1010 (minterm 10): $B'D'=1$, so F = 1. Correct.

### Q28. Simplify $F(v,w,x,y,z)$ $=\Sigma m(2,3,7,9,11,18,23,31)$ by tabulation and realize using NAND gates

<img src="images/lst/u2_q28_nand.png" alt="NAND-NAND realization of F" width="380">

*Fig: NAND-NAND realization of F*

**Step 1:**

| 1s | Minterms |
|---|---|
| 1 | 2 (00010) |
| 2 | 3 (00011), 9 (01001), 18 (10010) |
| 3 | 7 (00111), 11 (01011) |
| 4 | 23 (10111) |
| 5 | 31 (11111) |

**Step 2, pairs:**

| Pair | Code | Term |
|---|---|---|
| (2,3) | 0001– | $v'w'x'y$ |
| (2,18) | –0010 | $w'x'yz'$ |
| (3,7) | 00–11 | $v'w'yz$ |
| (3,11) | 0–011 | $v'x'yz$ |
| (7,23) | –0111 | $w'xyz$ |
| (9,11) | 010–1 | $v'wx'z$ |
| (23,31) | 1–111 | $vxyz$ |

No two pairs differ in one bit with the same dash position, so no quads. **All 7 pairs are PIs.**

**PI chart:**

| PI | 2 | 3 | 7 | 9 | 11 | 18 | 23 | 31 |
|---|---|---|---|---|---|---|---|---|
| $v'w'x'y$ | x | x | | | | | | |
| $w'x'yz'$ | x | | | | | x | | |
| $v'w'yz$ | | x | x | | | | | |
| $v'x'yz$ | | x | | | x | | | |
| $w'xyz$ | | | x | | | | x | |
| $v'wx'z$ | | | | x | x | | | |
| $vxyz$ | | | | | | | x | x |

1. 18 → only $w'x'yz'$ (EPI). 9 → only $v'wx'z$ (EPI). 31 → only $vxyz$ (EPI).
2. These cover 2, 9, 11, 18, 23, 31. Left: 3 and 7.
3. $v'w'yz$ covers both 3 and 7, so choose it.

**∴ $F=w'x'yz'+v'wx'z+vxyz+v'w'yz$.**

**NAND realization (NAND-NAND, shown above):**

1. Double complement and DeMorgan: $F$ $=((w'x'yz')'\,(v'wx'z)'\,(vxyz)'\,(v'w'yz)')'$.
2. NAND gates with tied inputs give $v'$, $w'$, $x'$, $z'$.
3. Level 1: four 4-input NAND gates, one per product term.
4. Level 2: one 4-input NAND gives F. Total: 4 + 4 + 1 = 9 NAND gates.

**Check:** 11111 (minterm 31): $vxyz=1$, its NAND is 0, so the output NAND gives F = 1.

### Q29. Simplify $F(w,x,y,z)$ $=\Sigma m(0,1,2,4,5,6,8,9,12,13,14)$ by tabulation

**Step 1:**

| 1s | Minterms |
|---|---|
| 0 | 0 |
| 1 | 1, 2, 4, 8 |
| 2 | 5, 6, 9, 12 |
| 3 | 13, 14 |

**Step 2, pairs (all get ticked):** (0,1) (0,2) (0,4) (0,8) (1,5) (1,9) (2,6) (4,5) (4,6) (4,12) (5,13) (6,14) (8,9) (8,12) (9,13) (12,13) (12,14).

**Step 3, quads:** (0,1,4,5) 0–0–, (0,1,8,9) –00–, (0,2,4,6) 0––0, (0,4,8,12) ––00, (1,5,9,13) ––01, (4,5,12,13) –10–, (4,6,12,14) –1–0, (8,9,12,13) 1–0–.

**Step 4, octet:** (0,1,4,5,8,9,12,13) ––0– = $y'$. Quads not used in the octet: (0,2,4,6) and (4,6,12,14).

**Prime implicants:** $y'$, $w'z'$ (0,2,4,6), $xz'$ (4,6,12,14).

| PI | 0 | 1 | 2 | 4 | 5 | 6 | 8 | 9 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $y'$ | x | x | | x | x | | x | x | x | x | |
| $w'z'$ | x | | x | x | | x | | | | | |
| $xz'$ | | | | x | | x | | | x | | x |

1. 1, 5, 8, 9, 13 only in $y'$; 2 only in $w'z'$; 14 only in $xz'$. All are EPIs.

**∴ $F=y'+w'z'+xz'$** (same as Q17 by K-map).

### Q30. Simplify $F(A,B,C,D)$ $=\Sigma m(0,2,8,9,10,11,14,15)$ by tabulation

**Step 1:**

| 1s | Minterms |
|---|---|
| 0 | 0 (0000) |
| 1 | 2 (0010), 8 (1000) |
| 2 | 9 (1001), 10 (1010) |
| 3 | 11 (1011), 14 (1110) |
| 4 | 15 (1111) |

**Step 2, pairs:** (0,2) 00–0, (0,8) –000, (2,10) –010, (8,9) 100–, (8,10) 10–0, (9,11) 10–1, (10,11) 101–, (10,14) 1–10, (11,15) 1–11, (14,15) 111–. All ticked.

**Step 3, quads:** (0,2,8,10) –0–0 = $B'D'$, (8,9,10,11) 10–– = $AB'$, (10,11,14,15) 1–1– = $AC$.

| PI | 0 | 2 | 8 | 9 | 10 | 11 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|
| $B'D'$ | x | x | x | | x | | | |
| $AB'$ | | | x | x | x | x | | |
| $AC$ | | | | | x | x | x | x |

1. 0, 2 only in $B'D'$; 9 only in $AB'$; 14, 15 only in $AC$. All are EPIs.

**∴ $F=B'D'+AB'+AC$.**

### Q31. Simplify $F(A,B,C,D)$ $=\Sigma m(0,3,5,7,8,11,15)$ by tabulation and realize it

<img src="images/lst/u2_q31_circuit.png" alt="F = CD + B'C'D' + A'BD" width="380">

*Fig: F = CD + B'C'D' + A'BD*

**Step 1:**

| 1s | Minterms |
|---|---|
| 0 | 0 (0000) |
| 1 | 8 (1000) |
| 2 | 3 (0011), 5 (0101) |
| 3 | 7 (0111), 11 (1011) |
| 4 | 15 (1111) |

**Step 2, pairs:** (0,8) –000, (3,7) 0–11, (3,11) –011, (5,7) 01–1, (7,15) –111, (11,15) 1–11.

**Step 3, quads:** (3,7,11,15) ––11 = $CD$. (0,8) and (5,7) are not ticked.

**Prime implicants:** $B'C'D'$ (0,8), $A'BD$ (5,7), $CD$ (3,7,11,15).

| PI | 0 | 3 | 5 | 7 | 8 | 11 | 15 |
|---|---|---|---|---|---|---|---|
| $B'C'D'$ | x | | | | x | | |
| $A'BD$ | | | x | x | | | |
| $CD$ | | x | | x | | x | x |

All three are EPIs.

**∴ $F=CD+B'C'D'+A'BD$.**

**Circuit (shown above):**

1. NOT gates give $A'$, $B'$, $C'$, $D'$.
2. AND gates make $CD$, $B'C'D'$ and $A'BD$.
3. A 3-input OR gives F. Total: 4 NOT + 3 AND + 1 OR = 8 gates.

**Check:** 0101 (minterm 5): $A'BD=1$, so F = 1. Correct.

### Q32. Simplify $F(A,B,C,D)$ $=\Sigma m(1,2,3,5,7,9,10,11,13,15)$ by tabulation

**Step 1:**

| 1s | Minterms |
|---|---|
| 1 | 1 (0001), 2 (0010) |
| 2 | 3 (0011), 5 (0101), 9 (1001), 10 (1010) |
| 3 | 7 (0111), 11 (1011), 13 (1101) |
| 4 | 15 (1111) |

**Step 2, pairs (all ticked):** (1,3) (1,5) (1,9) (2,3) (2,10) (3,7) (3,11) (5,7) (5,13) (7,15) (9,11) (9,13) (10,11) (11,15) (13,15).

**Step 3, quads:** (1,3,5,7) 0––1, (1,3,9,11) –0–1, (1,5,9,13) ––01, (2,3,10,11) –01–, (3,7,11,15) ––11, (5,7,13,15) –1–1, (9,11,13,15) 1––1.

**Step 4, octet:** (1,3,5,7,9,11,13,15) –––1 = $D$. Quad (2,3,10,11) is not used, so it is a PI = $B'C$.

| PI | 1 | 2 | 3 | 5 | 7 | 9 | 10 | 11 | 13 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|
| $D$ | x | | x | x | x | x | | x | x | x |
| $B'C$ | | x | x | | | | x | x | | |

**∴ $F=D+B'C$.**

### Unit 2 - Concepts in short

#### Why minimize, and methods
**Def:** Minimization is reducing a Boolean function to the form with the fewest terms and literals.

1. Fewer gates and fewer gate inputs, so **less cost and size**.
2. Less propagation delay, so **more speed**; less power.
3. Methods: Boolean laws, **K-map**, **tabulation (Quine-McCluskey)**.

#### K-map rules
1. An n-variable map has $2^n$ cells, numbered in **Gray code**, so adjacent cells differ in one variable.
2. Make groups of 1, 2, 4, 8, 16 cells (rectangles), as **large** as possible; groups may overlap and wrap around edges and corners.
3. A group of $2^k$ cells removes k variables (pair 1, quad 2, octet 3).
4. Group 1s for **SOP**; group 0s to get $F'$ and then DeMorgan for **POS**.
5. **Don't care (X):** input that never occurs; use it as 1 only if it makes a bigger group.
6. **5-variable map:** two 4-variable maps (MSB = 0 and MSB = 1); the same cell of both maps is adjacent.
7. Steps: plot 1s and Xs → circle EPIs first → larger groups → cover all 1s with fewest groups → write terms.

#### Tabulation (Quine-McCluskey) steps
1. Group the minterms (and don't cares) by the number of 1s.
2. Compare neighbouring groups; combine terms differing in one bit, put a dash, tick both.
3. Repeat with pairs to get quads, quads to get octets (dashes must be in the same place).
4. Unticked terms are the **prime implicants**.
5. Make the PI chart (only minterms, not don't cares). A column with one x gives an **EPI**.
6. Cover the remaining minterms with the fewest PIs.
7. Advantage: works for any number of variables and can be programmed; K-map is hard above 5 variables.

#### NAND and NOR implementation
<img src="images/lst/u2_alternate_gate_symbols.png" alt="Alternate gate symbols" width="380">

*Fig: Alternate (bubbled) gate symbols*

1. NAND = AND-invert = invert-OR; NOR = OR-invert = invert-AND.
2. **SOP (AND-OR) → NAND-NAND.** **POS (OR-AND) → NOR-NOR.**
3. A single literal going straight to the second level must be complemented.
4. **Multilevel NAND:** draw AND-OR circuit, change AND → NAND and OR → invert-OR; two bubbles on one line cancel; a single bubble needs an inverter.

<img src="images/lst/u2_nand_multilevel_steps.png" alt="AND-OR to NAND conversion" width="380">

*Fig: AND-OR to multilevel NAND conversion*

#### Exclusive-OR and odd function
> $X\oplus Y$ $=XY'+X'Y,$ $X\odot Y$ $=XY+X'Y'$

1. XOR is 1 when the inputs are different; XNOR is 1 when they are equal.
2. $X\oplus0=X$, $X\oplus1=X'$, $X\oplus X=0$, $X\oplus X'=1$; XOR is commutative and associative.
3. **Odd function:** multi-input XOR is 1 when an odd number of inputs are 1. 3 variables: Σ(1,2,4,7).
4. **Even function** is its complement (XNOR).
5. Uses: parity generator and checker, adder sum bit, comparator, controlled inverter.

### Unit 2 - 2 mark answers
1. **Why Gray code in K-map?** Adjacent cells differ in one variable, so it can be removed.
2. **Cells in 4 and 5 variable K-map?** 16 and 32.
3. **Pair, quad, octet remove?** 1, 2 and 3 variables.
4. **Implicant?** A product term for which the function is 1.
5. **Prime implicant?** A group that cannot be combined with another to make a bigger group.
6. **Essential prime implicant?** A PI covering a minterm that no other PI covers.
7. **Don't care condition?** Input combination that never occurs; can be taken as 0 or 1.
8. **Why tabulation method?** Works for any number of variables and on computer.
9. **NAND-NAND and NOR-NOR implement?** SOP and POS respectively.
10. **Odd function?** Function that is 1 when an odd number of inputs are 1 (XOR).
11. **Even parity bit for 3 bits?** $P=x\oplus y\oplus z$.
12. **Parity checker output for even parity?** $C=x\oplus y\oplus z\oplus P$; C = 1 means error.
13. **Consensus theorem?** $XY+X'Z+YZ=XY+X'Z$.
14. **Minimal function?** Expression with fewest terms, then fewest literals; may not be unique.
15. **XOR using NAND?** 4 NAND gates.

## Unit 3 - Combinational Logic Design

### Q1. Realize half adder using basic gates

<img src="images/lst/u3_half_adder.png" alt="Half adder" width="380">

*Fig: Half adder*

**Half adder:** a combinational circuit that adds **two 1-bit numbers** A and B and gives two outputs, **sum S** and **carry C**.

| A | B | S | C |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

1. S = 1 in rows 01 and 10: $S=A'B+AB'=A\oplus B$.
2. C = 1 only in row 11: $C=AB$.

> $S=A\oplus B,\qquad C=AB$

3. Circuit: one **XOR** gate for S and one **AND** gate for C.
4. With basic gates only: $S=A'B+AB'$ needs 2 NOT, 2 AND and 1 OR.
5. **Drawback:** it cannot add the carry from the previous column, so it is used only for the LSB; the full adder solves this.

### Q2. Design a half adder using NAND gates

<img src="images/lst/u3_half_adder_nand.png" alt="Half adder using NAND gates" width="380">

*Fig: Half adder using 5 NAND gates*

1. Gate 1: $P=(AB)'$.
2. Gate 2: $Q=(A\cdot P)'=(A(AB)')'$; Gate 3: $R=(B\cdot P)'=(B(AB)')'$.
3. Gate 4: $S$ $=(QR)'$ $=A(AB)'+B(AB)'$ $=A(A'+B')+B(A'+B')$ $=AB'+A'B$ $=A\oplus B$.
4. Gate 5: $C=(P\cdot P)'=((AB)')'=AB$ (NAND used as inverter).
5. Truth table is the same as the half adder (Q1).

**∴ Half adder needs 5 NAND gates.**

### Q3. Realize half subtractor

<img src="images/lst/u3_half_subtractor.png" alt="Half subtractor" width="380">

*Fig: Half subtractor*

**Half subtractor:** a combinational circuit that subtracts one bit B from another bit A and gives **difference d** and **borrow b**.

| A | B | d | b |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |

1. d = 1 in rows 01, 10: $d=A'B+AB'=A\oplus B$.
2. b = 1 only when 0 − 1: $b=A'B$.

> $d=A\oplus B,\qquad b=A'B$

3. Circuit: one XOR, one NOT (on A) and one AND.
4. Difference is the same as the sum of a half adder; only the borrow differs (A' instead of A).
5. With NAND only it also needs 5 gates.

### Q4. Design a full subtractor

<img src="images/lst/u3_full_subtractor.png" alt="Full subtractor" width="380">

*Fig: Full subtractor*

**Full subtractor:** subtracts three bits: A (minuend), B (subtrahend) and $b_i$ (borrow from the previous stage). Outputs: difference d and borrow $b_o$.

| A | B | $b_i$ | d | $b_o$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 |

**K-map for d** = Σ(1,2,4,7): checkerboard, no groups.

1. $d$ $=A'B'b_i+A'Bb_i'+AB'b_i'+ABb_i$ $=A\oplus B\oplus b_i$

**K-map for $b_o$** = Σ(1,2,3,7):

| A \ $Bb_i$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |

2. Pairs: (1,3) = $A'b_i$, (2,3) = $A'B$, (3,7) = $Bb_i$.

> $d$ $=A\oplus B\oplus b_i,$ $b_o$ $=A'B+A'b_i+Bb_i$

3. Circuit: two XOR gates for d; one NOT, three AND and one OR gate for $b_o$.

### Q5. Realize full subtractor using half subtractors

<img src="images/lst/u3_full_subtractor_two_half_subtractors.png" alt="Full subtractor using two half subtractors" width="380">

*Fig: Full subtractor using two half subtractors and an OR gate*

1. **HS-1** inputs A, B: $d_1=A\oplus B$, $b_1=A'B$.
2. **HS-2** inputs $d_1$, $b_i$: $d$ $=d_1\oplus b_i$ $=A\oplus B\oplus b_i$, $b_2=(A\oplus B)'b_i$.
3. **OR gate:** $b_o=b_1+b_2=A'B+(A\oplus B)'b_i$.
4. Proof: $(A\oplus B)'b_i$ $=(AB+A'B')b_i$ $=ABb_i+A'B'b_i$, so $b_o=A'B+ABb_i+A'B'b_i$.
5. This gives minterms 1, 2, 3, 7, the same as $A'B+A'b_i+Bb_i$.

**∴ Full subtractor = 2 half subtractors + 1 OR gate.**

### Q6. Design a full adder circuit using NAND gates

<img src="images/lst/u3_full_adder_nand.png" alt="Full adder using NAND gates" width="380">

*Fig: Full adder using 9 NAND gates*

**Full adder:** adds three bits A, B, $C_{in}$ and gives sum S and carry $C_{out}$.

> $S$ $=A\oplus B\oplus C_{in},$ $C_{out}$ $=AB+(A\oplus B)C_{in}$

1. Gates 1 to 4 make $X=A\oplus B$ (same as the half adder): G1 = $(AB)'$, G2 = $(A\cdot G1)'$, G3 = $(B\cdot G1)'$, G4 = $X=(G2\cdot G3)'$.
2. Gates 5 to 8 make $S=X\oplus C_{in}$ in the same way: G5 = $(XC_{in})'$, G6 = $(X\cdot G5)'$, G7 = $(C_{in}\cdot G5)'$, G8 = $S=(G6\cdot G7)'$.
3. Gate 9: $C_{out}$ $=(G1\cdot G5)'$ $=((AB)'(XC_{in})')'$ $=AB+XC_{in}$.
4. $AB+(A\oplus B)C_{in}$ $=AB+AC_{in}+BC_{in}$, the normal carry.

**∴ Full adder needs 9 NAND gates.**

### Q7. Draw a circuit diagram of a full adder using half adders

<img src="images/lst/u3_full_adder_two_half_adders.png" alt="Full adder using two half adders" width="380">

*Fig: Full adder using two half adders and an OR gate*

1. **HA-1** adds A and B: $S_1=A\oplus B$, $C_1=AB$.
2. **HA-2** adds $S_1$ and $C_{in}$: $S$ $=S_1\oplus C_{in}$ $=A\oplus B\oplus C_{in}$, $C_2=(A\oplus B)C_{in}$.
3. **OR gate:** $C_{out}$ $=C_1+C_2$ $=AB+(A\oplus B)C_{in}$.
4. Proof: $(A\oplus B)C_{in}$ $=AB'C_{in}+A'BC_{in}$, so $C_{out}$ $=AB+AB'C_{in}+A'BC_{in}$ $=AB+AC_{in}+BC_{in}$.
5. This matches the full adder truth table (minterms 3, 5, 6, 7).

**∴ Full adder = 2 half adders + 1 OR gate.**

### Q8. Design full adder using a universal gate and also using 4×1 multiplexer

<img src="images/lst/u3_full_adder.png" alt="Full adder logic circuit" width="380">

*Fig: Full adder with basic gates*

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

1. S = Σ(1,2,4,7): checkerboard → $S=A\oplus B\oplus C_{in}$.
2. $C_{out}$ = Σ(3,5,6,7): pairs (6,7) = AB, (5,7) = $AC_{in}$, (3,7) = $BC_{in}$.

> $S$ $=A\oplus B\oplus C_{in},$ $C_{out}$ $=AB+AC_{in}+BC_{in}$

**(a) Using NAND (universal gate):** 9 NAND gates as in Q6 ($C_{out}$ $=((AB)'((A\oplus B)C_{in})')'$).

<img src="images/lst/u3_full_adder_nor.png" alt="Full adder using NOR gates" width="380">

*Fig: Full adder using NOR gates (the other universal gate)*

**(b) Using 4×1 MUX:**

<img src="images/lst/u3_full_adder_mux.png" alt="Full adder using 4x1 MUX" width="380">

*Fig: Full adder using two 4×1 MUX*

1. Put A and B on the select lines $S_1S_0$.
2. For each value of AB write S and $C_{out}$ in terms of $C_{in}$:

| A B | S | $C_{out}$ |
|---|---|---|
| 0 0 | $C_{in}$ | 0 |
| 0 1 | $C_{in}'$ | $C_{in}$ |
| 1 0 | $C_{in}'$ | $C_{in}$ |
| 1 1 | $C_{in}$ | 1 |

3. **MUX for S:** $I_0=C_{in}$, $I_1=C_{in}'$, $I_2=C_{in}'$, $I_3=C_{in}$.
4. **MUX for $C_{out}$:** $I_0=0$, $I_1=C_{in}$, $I_2=C_{in}$, $I_3=1$.

**∴ Two 4×1 MUX and one NOT gate make a full adder.**

### Q9. Design a full adder circuit using carry look-ahead and draw the circuit

<img src="images/lst/u3_carry_lookahead_adder.png" alt="4-bit look-ahead carry adder" width="380">

*Fig: 4-bit adder with look-ahead carry*

1. Write the full adder in terms of two new signals:
   - **Carry generate:** $G_i=A_iB_i$ (a carry is made when both bits are 1).
   - **Carry propagate:** $P_i=A_i\oplus B_i$ (the input carry is passed on).
2. Then $S_i=P_i\oplus C_i$ and $C_{i+1}=G_i+P_iC_i$.
3. Expand the carries so that each depends only on G, P and $C_0$:

> $C_1=G_0+P_0C_0$
>
> $C_2=G_1+P_1G_0+P_1P_0C_0$
>
> $C_3$ $=G_2+P_2G_1+P_2P_1G_0+P_2P_1P_0C_0$
>
> $C_4$ $=G_3+P_3G_2+P_3P_2G_1$ $+P_3P_2P_1G_0+P_3P_2P_1P_0C_0$

4. Each carry is a **two-level AND-OR** circuit, so all carries come at the same time.

<img src="images/lst/u3_carry_lookahead_generator.png" alt="Look-ahead carry generator" width="380">

*Fig: Look-ahead carry generator*

5. **Circuit:** XOR and AND gates make P and G for each bit; the look-ahead carry generator makes $C_1$ to $C_4$; XOR gates make $S_i=P_i\oplus C_i$.
6. Delay is fixed (about 3 gate levels) for any number of bits, but more gates are needed.

### Q10. Write short notes on ripple carry adder

<img src="images/lst/u3_ripple_carry_adder_4bit.png" alt="4-bit parallel adder" width="380">

*Fig: 4-bit ripple carry (parallel) adder*

**Ripple carry adder:** an n-bit parallel adder made by cascading **n full adders**, where the carry-out of each stage is the carry-in of the next stage.

1. Inputs: $A_3A_2A_1A_0$, $B_3B_2B_1B_0$ and input carry $C_0$.
2. FA0 adds $A_0$, $B_0$, $C_0$ and gives $S_0$ and carry $C_1$.
3. $C_1$ goes to FA1, which gives $S_1$ and $C_2$, and so on.
4. The last full adder gives $S_3$ and the output carry $C_4$.
5. The carry **ripples** from stage to stage, hence the name.
6. **Drawback:** each stage must wait for the carry of the previous stage. Total delay ≈ n × (carry delay of one FA), so it is **slow** for large n.
7. Advantage: simple and needs fewer gates. IC 7483 is a 4-bit adder; two can be cascaded for 8 bits.
8. The carry look-ahead adder removes the ripple delay.

### Q11. Write short notes on carry look-ahead adder

**Carry look-ahead adder (CLA):** a fast adder in which the carries of all stages are generated **at the same time** directly from the inputs, instead of waiting for the ripple.

1. **Carry generate** $G_i=A_iB_i$: the stage makes a carry by itself.
2. **Carry propagate** $P_i=A_i\oplus B_i$: the stage passes the incoming carry.
3. $C_{i+1}=G_i+P_iC_i$ and $S_i=P_i\oplus C_i$.
4. Substituting again and again: $C_2=G_1+P_1G_0+P_1P_0C_0$, $C_3$ $=G_2+P_2G_1+P_2P_1G_0+P_2P_1P_0C_0$.
5. Every carry is a sum of products of P, G and $C_0$, so it needs only **two gate levels**.
6. All carries and sums are ready after a fixed delay, so it is much **faster** than the ripple carry adder.
7. Drawback: number of gates and gate inputs grows fast with n; so it is used in groups of 4 bits (IC 74182).

| Ripple carry adder | Carry look-ahead adder |
|---|---|
| Carry passes stage by stage | All carries generated together |
| Slow, delay grows with n | Fast, delay almost constant |
| Simple, fewer gates | Complex, more gates |

### Q12. Design a circuit whose input is a 4-bit number and output is its 2's complement

<img src="images/lst/u3_twos_complement.png" alt="4-bit 2's complement circuit" width="380">

*Fig: 4-bit 2's complement circuit*

**2's complement** = 1's complement + 1. Let input = ABCD (A = MSB), output = wxyz.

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

From the four K-maps:

1. $z=D$
2. $y=C'D+CD'=C\oplus D$
3. $x=B'C+B'D+BC'D'=B\oplus(C+D)$
4. $w$ $=A'B+A'C+A'D+AB'C'D'$ $=A\oplus(B+C+D)$

> $z$ $=D,$ $y$ $=C\oplus D,$ $x$ $=B\oplus(C+D),$ $w$ $=A\oplus(B+C+D)$

5. Rule behind it: keep bits up to and including the first 1 from the right; complement every bit after it.
6. Circuit (shown above): OR-1 makes $C+D$; OR-2 makes $B+C+D$.
7. XOR gates give $y=C\oplus D$, $x=B\oplus(C+D)$, $w=A\oplus(B+C+D)$; z is D directly. Total: 3 XOR + 2 OR.

Check: input 0110 (6): z = 0, y = 1⊕0 = 1, x = 1⊕1 = 0, w = 0⊕1 = 1 → 1010 (−6).

### Q13. Draw the functional diagram of a 3-to-8 line decoder

<img src="images/lst/u3_decoder_3to8.png" alt="3 to 8 line decoder" width="380">

*Fig: 3-to-8 line decoder*

**Decoder:** a combinational circuit that converts n input lines into a maximum of $2^n$ output lines; only one output is active for each input combination.

| x y z | $D_0$ | $D_1$ | $D_2$ | $D_3$ | $D_4$ | $D_5$ | $D_6$ | $D_7$ |
|---|---|---|---|---|---|---|---|---|
| 000 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 001 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| 010 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| 011 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| 100 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| 101 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 110 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| 111 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |

1. $D_0=x'y'z'$, $D_1=x'y'z$, $D_2=x'yz'$, $D_3=x'yz$, $D_4=xy'z'$, $D_5=xy'z$, $D_6=xyz'$, $D_7=xyz$.
2. Circuit: 3 NOT gates and 8 three-input AND gates.
3. Each output is one **minterm**, so it is also called a **minterm generator** or binary to octal decoder.
4. Any 3-variable function = 3-to-8 decoder + an OR gate. Ex: full adder S = $D_1+D_2+D_4+D_7$, $C_{out}=D_3+D_5+D_6+D_7$.

<img src="images/lst/u3_full_adder_using_decoder.png" alt="Full adder using 3 to 8 decoder" width="380">

*Fig: Full adder using a 3-to-8 decoder*

### Q14. Design a 3-to-8 decoder using 2-to-4 decoders

<img src="images/lst/u3_decoder_3to8_from_2to4.png" alt="3 to 8 decoder using two 2 to 4 decoders" width="380">

*Fig: 3-to-8 decoder using two 2-to-4 decoders*

1. Number of 2-to-4 decoders = 8 / 4 = **2**, each must have an **enable (E)** input.
2. Inputs A (MSB), B, C. B and C go to the inputs of **both** decoders.
3. A goes through a NOT gate to E of decoder-1, and directly to E of decoder-2.
4. **A = 0:** decoder-1 is enabled and gives $D_0$ to $D_3$ (000 to 011).
5. **A = 1:** decoder-2 is enabled and gives $D_4$ to $D_7$ (100 to 111).

| A | Enabled | Outputs |
|---|---|---|
| 0 | Decoder-1 | $D_0$ to $D_3$ |
| 1 | Decoder-2 | $D_4$ to $D_7$ |

<img src="images/lst/u3_decoder_2to4_enable.png" alt="2 to 4 decoder with enable" width="380">

*Fig: 2-to-4 decoder with enable (the building block)*

### Q15. Design a 4-to-16 decoder using 2-to-4 decoders

<img src="images/lst/u3_decoder_4to16_from_2to4.png" alt="4 to 16 decoder using 2 to 4 decoders" width="380">

*Fig: 4-to-16 decoder using five 2-to-4 decoders*

1. Outputs needed = 16, each 2-to-4 gives 4, so **4 decoders** for outputs + **1 decoder** to select them = **5 decoders**.
2. Inputs A, B (MSBs) go to the **first** decoder; its 4 outputs drive the enables of the other four.
3. Inputs C, D (LSBs) go to all four output decoders.
4. AB = 00 enables decoder-1 ($D_0$ to $D_3$), 01 enables decoder-2 ($D_4$ to $D_7$), 10 enables decoder-3 ($D_8$ to $D_{11}$), 11 enables decoder-4 ($D_{12}$ to $D_{15}$).
5. Inside the selected decoder, CD chooses one of the 4 outputs.

| AB | Enabled decoder | Outputs |
|---|---|---|
| 00 | 1 | $D_0$–$D_3$ |
| 01 | 2 | $D_4$–$D_7$ |
| 10 | 3 | $D_8$–$D_{11}$ |
| 11 | 4 | $D_{12}$–$D_{15}$ |

### Q16. Design a 4-to-16 decoder using 3-to-8 decoders

<img src="images/lst/u3_decoder_4to16_from_3to8.png" alt="4 to 16 decoder using 3 to 8 decoders" width="380">

*Fig: 4-to-16 decoder using two 3-to-8 decoders*

1. 16 / 8 = **2** decoders with enable inputs are needed.
2. Inputs B, C, D (3 LSBs) go to both decoders.
3. A (MSB) goes through NOT to the enable of decoder-1 and directly to the enable of decoder-2.
4. **A = 0:** decoder-1 works and gives $D_0$ to $D_7$ (0000 to 0111).
5. **A = 1:** decoder-2 works and gives $D_8$ to $D_{15}$ (1000 to 1111).
6. Only one output among the 16 is 1 at a time.

### Q17. Design a BCD to 7-segment decoder with minimum number of gates

<img src="images/lst/u3_bcd_7segment_block.png" alt="BCD to 7 segment decoder block diagram" width="380">

*Fig: BCD to 7-segment decoder, block diagram*

**BCD to 7-segment decoder:** takes a BCD digit ABCD (0 to 9) and gives 7 outputs a to g that light the segments of a display. 1010 to 1111 are **don't cares**.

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

**K-maps (X at 10 to 15):**

1. $a=\Sigma(0,2,3,5,6,7,8,9)$ → $a=A+C+BD+B'D'$
2. $b=\Sigma(0,1,2,3,4,7,8,9)$ → $b=B'+CD+C'D'$
3. $c=\Sigma(0,1,3,4,5,6,7,8,9)$ → $c=B+C'+D$
4. $d=\Sigma(0,2,3,5,6,8,9)$ → $d=A+B'C+B'D'+CD'+BC'D$
5. $e=\Sigma(0,2,6,8)$ → $e=B'D'+CD'$
6. $f=\Sigma(0,4,5,6,8,9)$ → $f=A+C'D'+BC'+BD'$
7. $g=\Sigma(2,3,4,5,6,8,9)$ → $g=A+B'C+BC'+CD'$

Ex K-map of a:

| AB \ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 1 | 0 | 1 | 1 |
| 01 | 0 | 1 | 1 | 1 |
| 11 | X | X | X | X |
| 10 | 1 | 1 | X | X |

Groups: A (rows 11, 10), C (columns 11, 10), BD (5, 7, 13, 15), B'D' (0, 2, 8, 10).

<img src="images/lst/u3_bcd_7segment_logic.png" alt="BCD to 7 segment decoder logic circuit" width="380">

*Fig: BCD to 7-segment decoder, logic circuit*

Common terms (B'D', CD', BC', B'C) are shared between outputs, which gives the minimum number of gates.

### Q18. Write short notes on priority encoder

<img src="images/lst/u3_priority_encoder_4to2.png" alt="4 to 2 priority encoder" width="380">

*Fig: 4-to-2 priority encoder*

**Priority encoder:** an encoder in which, if two or more inputs are 1 at the same time, the input with the **highest priority** is encoded.

1. **Encoder:** $2^n$ inputs, n outputs; gives the binary code of the active input. It is the reverse of a decoder.
2. **Problem of a normal encoder:** if two inputs are 1 together the output is wrong (ex: $D_3$ and $D_5$ give 111). Also all inputs 0 gives 000, the same as $D_0=1$.
3. The priority encoder solves both: it gives the code of the highest priority input and has a **valid output V**.
4. **V = 0** when no input is active (outputs are don't care); V = 1 otherwise.
5. Inputs with lower priority are don't cares (X) when a higher input is 1.
6. Uses: interrupt controllers, keyboard encoders. IC 74148 is an 8-to-3 priority encoder.

### Q19. Design a 4-bit priority encoder circuit

**Inputs** $D_0$ to $D_3$ ($D_3$ = highest priority). **Outputs** $Y_1Y_0$ and valid bit V.

| $D_3$ | $D_2$ | $D_1$ | $D_0$ | $Y_1$ | $Y_0$ | V |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X | X | 0 |
| 0 | 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 0 | 1 | X | 0 | 1 | 1 |
| 0 | 1 | X | X | 1 | 0 | 1 |
| 1 | X | X | X | 1 | 1 | 1 |

**K-map of $Y_1$** (rows $D_3D_2$, columns $D_1D_0$):

| $D_3D_2$ \ $D_1D_0$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | X | 0 | 0 | 0 |
| 01 | 1 | 1 | 1 | 1 |
| 11 | 1 | 1 | 1 | 1 |
| 10 | 1 | 1 | 1 | 1 |

1. $Y_1=D_3+D_2$

**K-map of $Y_0$:**

| $D_3D_2$ \ $D_1D_0$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | X | 0 | 1 | 1 |
| 01 | 0 | 0 | 0 | 0 |
| 11 | 1 | 1 | 1 | 1 |
| 10 | 1 | 1 | 1 | 1 |

2. $Y_0=D_3+D_1D_2'$
3. $V=D_0+D_1+D_2+D_3$

> $Y_1$ $=D_2+D_3,$ $Y_0$ $=D_3+D_1D_2',$ $V$ $=D_0+D_1+D_2+D_3$

4. Circuit: one NOT, one AND, two 2-input OR and one 4-input OR (figure in Q18).

### Q20. Distinguish between a decoder and encoder

| Decoder | Encoder |
|---|---|
| n inputs, $2^n$ outputs | $2^n$ (or fewer) inputs, n outputs |
| Converts binary code into one active line | Converts one active line into binary code |
| Output is a minterm of the inputs | Output is the code of the input |
| Built mainly with AND gates | Built mainly with OR gates |
| Has enable input to expand | Priority type needs valid output |
| Ex: 3-to-8, BCD to 7-segment | Ex: octal to binary, priority encoder |
| Used in memory address decoding | Used in keyboards, interrupts |

### Q21. Define multiplexer with diagram

<img src="images/lst/u3_mux_2x1.png" alt="2x1 multiplexer" width="380">

*Fig: 2×1 multiplexer*

**Multiplexer (MUX):** a combinational circuit that selects binary information from **one of many input lines** and directs it to a **single output line**. The selection is done by the **select lines**.

1. $2^n$ data inputs, n select lines and 1 output: a **$2^n\times1$ MUX**.
2. It is also called a **data selector** (many to one).
3. **2×1 MUX:** S = 0 gives $Y=I_0$, S = 1 gives $Y=I_1$.

> $Y=S'I_0+SI_1$

4. It works like a rotary switch controlled by the select bits.
5. Uses: data selection, parallel to serial conversion, implementing Boolean functions, communication (time division multiplexing).

### Q22. Draw the logic diagram of a 4×1 line multiplexer

<img src="images/lst/u3_mux_4x1.png" alt="4x1 multiplexer" width="380">

*Fig: 4×1 multiplexer*

| $S_1$ | $S_0$ | Y |
|---|---|---|
| 0 | 0 | $I_0$ |
| 0 | 1 | $I_1$ |
| 1 | 0 | $I_2$ |
| 1 | 1 | $I_3$ |

> $Y$ $=S_1'S_0'I_0+S_1'S_0I_1+S_1S_0'I_2+S_1S_0I_3$

1. 4 data inputs, 2 select lines ($2^2=4$), 1 output.
2. Two NOT gates make $S_1'$ and $S_0'$.
3. Four 3-input AND gates: each AND has one data input and one combination of select lines.
4. One 4-input OR gate adds the four AND outputs.
5. Only the AND gate whose select combination is true passes its input to Y.

<img src="images/lst/u3_mux_4x1_from_2x1.png" alt="4x1 MUX using 2x1 MUX" width="380">

*Fig: 4×1 MUX using three 2×1 MUX*

### Q23. Implement $F(A,B,C,D)$ $=\Sigma m(0,1,3,4,8,9,15)$ with a multiplexer

<img src="images/lst/u3_mux_function_example.png" alt="F using 8x1 MUX" width="380">

*Fig: F using an 8×1 MUX*

**Method:** n = 4 variables, so use a $2^{n-1}=8$ input MUX. B, C, D go to the select lines; A is used at the inputs.

1. Write minterms 0 to 7 in the first row (A' row) and 8 to 15 in the second row (A row).
2. Circle the minterms of F.
3. For each column: both circled → 1; none → 0; only upper → A'; only lower → A.

| Input | $I_0$ | $I_1$ | $I_2$ | $I_3$ | $I_4$ | $I_5$ | $I_6$ | $I_7$ |
|---|---|---|---|---|---|---|---|---|
| A' row | **0** | **1** | 2 | **3** | **4** | 5 | 6 | 7 |
| A row | **8** | **9** | 10 | 11 | 12 | 13 | 14 | **15** |
| Connect | 1 | 1 | 0 | A' | A' | 0 | 0 | A |

4. $I_0=1$ (0, 8), $I_1=1$ (1, 9), $I_3=A'$ (3 only), $I_4=A'$ (4 only), $I_7=A$ (15 only).
5. $I_2=I_5=I_6=0$.

**∴ 8×1 MUX with $S_2S_1S_0=BCD$; $I_0=I_1=1$, $I_3=I_4=A'$, $I_7=A$, others 0, plus one NOT gate.**

Check: minterm 3 = 0011: A = 0, BCD = 011 selects $I_3=A'=1$.

### Q24. Distinguish between decoder and multiplexer

| Decoder | Multiplexer |
|---|---|
| n inputs, $2^n$ outputs | $2^n$ data inputs, 1 output |
| No separate select lines | n select lines |
| Each output is a minterm of the inputs | Output is one of the data inputs |
| One-to-many (code to line) | Many-to-one (data selector) |
| Made of AND gates (and NOT) | Made of AND gates and one OR gate |
| Function needs decoder + OR gate | Function needs only the MUX |
| Used in memory addressing | Used in data routing, P to S conversion |

### Q25. Explain about demultiplexer

<img src="images/lst/u3_demux_1x4.png" alt="1x4 demultiplexer" width="380">

*Fig: 1×4 demultiplexer*

**Demultiplexer (DEMUX):** a combinational circuit that takes data from a **single input line** and sends it to **one of many output lines**, selected by the select lines.

1. 1 input, n select lines, $2^n$ outputs: **$1\times2^n$ DEMUX**. Also called **data distributor**.
2. It is the reverse of a multiplexer.

| $S_1$ | $S_0$ | $Y_0$ | $Y_1$ | $Y_2$ | $Y_3$ |
|---|---|---|---|---|---|
| 0 | 0 | I | 0 | 0 | 0 |
| 0 | 1 | 0 | I | 0 | 0 |
| 1 | 0 | 0 | 0 | I | 0 |
| 1 | 1 | 0 | 0 | 0 | I |

> $Y_0$ $=S_1'S_0'I,$ $Y_1$ $=S_1'S_0I,$ $Y_2$ $=S_1S_0'I,$ $Y_3$ $=S_1S_0I$

3. Circuit: 2 NOT gates and 4 three-input AND gates.
4. A decoder with enable works as a DEMUX: enable = data input, decoder inputs = select lines.
5. 1×8 DEMUX has 3 select lines; it can also be made with seven 1×2 DEMUX.
6. Uses: serial to parallel conversion, sending data to many devices, communication receivers.

<img src="images/lst/u3_demux_1x8.png" alt="1x8 demultiplexer" width="380">

*Fig: 1×8 demultiplexer*

### Q26. Distinguish between a decoder and demultiplexer

| Decoder | Demultiplexer |
|---|---|
| n inputs, $2^n$ outputs | 1 data input, n select lines, $2^n$ outputs |
| Has no data input | Has one data input |
| Inputs decide which output is 1 | Select lines decide where data goes |
| Selected output is always 1 | Selected output = data input (0 or 1) |
| Detects / converts a code | Distributes data |
| Ex: 3-to-8 decoder | Ex: 1×8 DEMUX |

Note: a decoder **with enable** can be used as a DEMUX by applying data at the enable.

### Q27. Explain the concept of design hierarchy with a suitable example

**Design hierarchy:** breaking a large digital circuit into smaller blocks (modules), which are again broken into smaller blocks, till each block is simple enough to design with gates.

1. A big circuit is hard to design as one piece, so it is **divided** into functional blocks.
2. The blocks form a **tree**: the whole system at the top, simple gates at the bottom.
3. **Top-down design:** start from the specification of the whole system and divide it into lower blocks.
4. **Bottom-up design:** design small blocks first and join them to build bigger blocks.
5. **Reuse:** a block (ex: full adder) is designed once and used many times; this reduces effort and errors.
6. Each block can be tested separately, so finding faults is easy.
7. HDLs support hierarchy: a module can contain instances of other modules.

**Example: 4-bit ripple carry adder**

1. Top: 4-bit adder.
2. Level 2: 4 full adders.
3. Level 3: each full adder = 2 half adders + 1 OR gate.
4. Level 4: each half adder = 1 XOR + 1 AND gate.

So the whole adder is built from only XOR, AND and OR gates, but designed block by block.

### Q28. What is logic simulation?

**Logic simulation:** using a computer program (simulator) to predict how a digital circuit described in HDL or schematic will behave, **before** it is built in hardware.

1. The simulator reads the HDL description and applies input values.
2. The input signals are given by a **test bench** (stimulus program).
3. It computes the outputs and shows them as a **timing diagram (waveform)** or a table.
4. The designer compares the output with the expected truth table to check the **function**.
5. **Timing simulation** also includes gate delays, to check speed and glitches.
6. Errors are found and corrected early, without making the hardware, so time and cost are saved.
7. Ex tools: ModelSim, Xilinx ISim, Icarus Verilog.

### Q29. Write short notes on logic synthesis

**Logic synthesis:** automatic conversion of a circuit description in HDL (RTL or behavioral) into an optimized **gate-level netlist** (list of gates and their connections).

1. Input: HDL description + design constraints (speed, area, power) + cell library.
2. **Translation:** HDL is converted into a generic Boolean (unoptimized) form.
3. **Optimization:** Boolean expressions are minimized to reduce gates, area and delay.
4. **Technology mapping:** the optimized logic is mapped to the gates or cells of the target technology (ASIC library or FPGA LUTs).
5. Output: netlist that can be placed and routed to make the chip.
6. Advantage: designer works at a high level; tool does the gate-level work quickly and correctly.
7. Only **synthesizable** HDL can be converted (delays like `#5` and `initial` blocks are ignored).

### Q30. Write the VHDL code for full adder

**Logic:** $S=A\oplus B\oplus C_{in}$, $C_{out}=AB+AC_{in}+BC_{in}$. Data flow style.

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

1. `library` and `use` lines give the std_logic type.
2. **entity** declares the ports: three inputs and two outputs.
3. **architecture** gives the behaviour; `<=` is signal assignment.
4. Both statements run in parallel (concurrent).

Sample: A = 1, B = 1, Cin = 0 gives S = 0, Cout = 1.

### Q31. Write a Verilog data flow description for 2-to-4 decoder

<img src="images/lst/u3_decoder_2to4.png" alt="2-to-4 line decoder" width="380">

*Fig: 2-to-4 line decoder*

**Logic:** $D_0=E\,A'B'$, $D_1=E\,A'B$, $D_2=E\,AB'$, $D_3=E\,AB$ (E = enable).

```verilog
module decoder2to4(input A, B, E, output [3:0] D);
  assign D[0] = E & ~A & ~B;
  assign D[1] = E & ~A &  B;
  assign D[2] = E &  A & ~B;
  assign D[3] = E &  A &  B;
endmodule
```

1. **Data flow** style uses continuous `assign` statements with Boolean equations.
2. `~` is NOT, `&` is AND.
3. `output [3:0] D` is a 4-bit vector.
4. E = 0 makes all outputs 0.

| E A B | D3 D2 D1 D0 |
|---|---|
| 0 x x | 0000 |
| 1 0 0 | 0001 |
| 1 0 1 | 0010 |
| 1 1 0 | 0100 |
| 1 1 1 | 1000 |

### Q32. Write a VHDL code for 2-to-4 line decoder

<img src="images/lst/u3_decoder_2to4.png" alt="2-to-4 line decoder" width="380">

*Fig: 2-to-4 line decoder*

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity decoder2to4 is
  port (A : in std_logic_vector(1 downto 0);
        Y : out std_logic_vector(3 downto 0));
end decoder2to4;

architecture dataflow of decoder2to4 is
begin
  with A select
    Y <= "0001" when "00",
         "0010" when "01",
         "0100" when "10",
         "1000" when others;
end dataflow;
```

1. Input A is a 2-bit vector, output Y is a 4-bit vector.
2. `with ... select` is a selected signal assignment (like a truth table).
3. Exactly one bit of Y is 1 for each input.
4. `when others` covers the last case and any unknown values.

Sample: A = "10" gives Y = "0100".

### Q33. Write a VHDL code for 4×1 multiplexer

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity mux4 is
  port (I : in std_logic_vector(3 downto 0);
        S : in std_logic_vector(1 downto 0);
        Y : out std_logic);
end mux4;

architecture behav of mux4 is
begin
  process (I, S)
  begin
    case S is
      when "00" => Y <= I(0);
      when "01" => Y <= I(1);
      when "10" => Y <= I(2);
      when others => Y <= I(3);
    end case;
  end process;
end behav;
```

1. Behavioral style using a **process** with a sensitivity list (I, S).
2. `case` checks the select lines and passes the selected input to Y.
3. Equivalent equation: $Y$ $=S_1'S_0'I_0+S_1'S_0I_1+S_1S_0'I_2+S_1S_0I_3$.

Sample: S = "11", I = "1000" gives Y = 1.

### Q34. Write a VHDL code to realize 4×1 MUX using 2×1 MUX

**Logic:** two 2×1 MUX select with $S_0$ (between $I_0,I_1$ and $I_2,I_3$); a third 2×1 MUX selects between their outputs with $S_1$.

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity mux2 is
  port (A, B, Sel : in std_logic;
        Y : out std_logic);
end mux2;

architecture dataflow of mux2 is
begin
  Y <= A when Sel = '0' else B;
end dataflow;

library ieee;
use ieee.std_logic_1164.all;

entity mux4 is
  port (I : in std_logic_vector(3 downto 0);
        S : in std_logic_vector(1 downto 0);
        Y : out std_logic);
end mux4;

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

1. **Structural** style: the 2×1 MUX is declared as a **component** and used three times.
2. `port map` connects the component ports to signals.
3. w1 and w2 are internal signals (outputs of the first level).
4. Sample: S = "10": w1 = I(0), w2 = I(2), Y = w2 = I(2).

### Q35. Write a VHDL code to perform binary multiplication

<img src="images/lst/u3_multiplier_2x2.png" alt="2-bit by 2-bit multiplier" width="380">

*Fig: 2-bit × 2-bit binary multiplier (4 AND + 2 half adders)*

**Logic:** partial products are made by AND gates and added by adders. For $A_1A_0\times B_1B_0$: $P_0=A_0B_0$, $P_1=A_1B_0\oplus A_0B_1$, $c_1=A_1B_0A_0B_1$, $P_2=A_1B_1\oplus c_1$, $P_3=A_1B_1c_1$.

**(a) 2-bit multiplier, data flow:**

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity mult2 is
  port (A, B : in std_logic_vector(1 downto 0);
        P : out std_logic_vector(3 downto 0));
end mult2;

architecture dataflow of mult2 is
  signal c1 : std_logic;
begin
  P(0) <= A(0) and B(0);
  P(1) <= (A(1) and B(0)) xor (A(0) and B(1));
  c1   <= (A(1) and B(0)) and (A(0) and B(1));
  P(2) <= (A(1) and B(1)) xor c1;
  P(3) <= (A(1) and B(1)) and c1;
end dataflow;
```

**(b) 4-bit multiplier, behavioral:**

```vhdl
library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity mult4 is
  port (A, B : in std_logic_vector(3 downto 0);
        P : out std_logic_vector(7 downto 0));
end mult4;

architecture behav of mult4 is
begin
  P <= std_logic_vector(unsigned(A) * unsigned(B));
end behav;
```

1. n-bit × n-bit gives a **2n-bit** product.
2. `numeric_std` gives the `unsigned` type and the `*` operator.
3. Sample: A = 11 (3), B = 10 (2) gives P = 0110 (6).

### Unit 3 - Concepts in short

#### Combinational circuits, analysis and design
**Def:** A combinational circuit is a logic circuit whose outputs at any time depend **only on the present inputs**; it has no memory and no feedback.

1. **Design procedure:** find inputs and outputs → truth table → K-map for each output → logic diagram → verify.
2. **Analysis procedure:** label gate outputs → write equations level by level → truth table → state the function.
3. Examples: adders, subtractors, MUX, DEMUX, decoder, encoder, comparator, code converters.

#### HDL and Verilog basics
1. **HDL:** language that describes hardware in text form; statements run in parallel. IEEE standards: **VHDL** and **Verilog**.
2. Verilog **module ... endmodule**; ports `input`, `output`; `wire` for connections, `reg` for values set inside `always`.
3. Styles: **gate-level** (`and`, `or`), **data flow** (`assign`), **behavioral** (`always`, `if`, `case`), **structural** (module instances).
4. Four logic values: 0, 1, x (unknown), z (high impedance).
5. Blocking `=` for combinational code; non-blocking `<=` for clocked code.
6. VHDL has **entity** (ports) and **architecture** (behaviour); `process` with sensitivity list for behavioral code.

```verilog
module fulladder(input A, B, Cin, output S, Cout);
  assign S = A ^ B ^ Cin;
  assign Cout = (A & B) | (A & Cin) | (B & Cin);
endmodule
```

#### Code converters
<img src="images/lst/u3_binary_to_gray.png" alt="Binary to Gray code converter" width="380">

*Fig: Binary to Gray code converter*

> $G_3$ $=B_3,$ $G_2$ $=B_3\oplus B_2,$ $G_1$ $=B_2\oplus B_1,$ $G_0$ $=B_1\oplus B_0$

<img src="images/lst/u3_gray_to_binary.png" alt="Gray to binary code converter" width="380">

*Fig: Gray to binary code converter*

> $B_3$ $=G_3,$ $B_2$ $=B_3\oplus G_2,$ $B_1$ $=B_2\oplus G_1,$ $B_0$ $=B_1\oplus G_0$

1. **BCD to Excess-3** (output = input + 3, 10 to 15 don't care): $w=A+BC+BD$, $x=B'C+B'D+BC'D'$, $y=(C\oplus D)'$, $z=D'$.
2. **Excess-3 to BCD:** subtract 3.
3. **9's complement of BCD digit:** $w=A'B'C'$, $x=B\oplus C$, $y=C$, $z=D'$.

#### Encoders
<img src="images/lst/u3_octal_to_binary_encoder.png" alt="Octal to binary encoder" width="380">

*Fig: Octal to binary (8-to-3) encoder*

> $Y_2$ $=D_4+D_5+D_6+D_7,$ $Y_1$ $=D_2+D_3+D_6+D_7,$ $Y_0$ $=D_1+D_3+D_5+D_7$

#### Multiplexer extras
<img src="images/lst/u3_mux_8x1.png" alt="8x1 multiplexer" width="380">

*Fig: 8×1 multiplexer*

1. 8×1 MUX = seven 2×1 MUX, or two 4×1 + one 2×1.
2. **Shannon's expansion:** $F=A'F(0,\dots)+AF(1,\dots)$, so any function can be made with a 2×1 MUX.
3. Gates with 2×1 MUX (B on select): AND ($I_0=0,I_1=A$), OR ($A,1$), XOR ($A,A'$), NOT (A on select, $I_0=1,I_1=0$).

#### 4-bit adder-subtractor
<img src="images/lst/u3_adder_subtractor_4bit.png" alt="4-bit adder subtractor" width="380">

*Fig: 4-bit adder / subtractor*

1. Four full adders and four XOR gates controlled by mode M.
2. M = 0: XOR passes B, $C_0=0$ → A + B.
3. M = 1: XOR gives B', $C_0=1$ → A + B' + 1 = A − B.
4. Overflow $V=C_4\oplus C_3$.

#### Magnitude comparator
<img src="images/lst/u3_comparator_1bit.png" alt="1-bit comparator" width="380">

*Fig: 1-bit magnitude comparator*

> $(A>B)$ $=AB',$ $(A=B)$ $=A\odot B,$ $(A<B)$ $=A'B$

1. 2-bit: $(A=B)=x_1x_0$ with $x_i=A_i\odot B_i$; $(A>B)=A_1B_1'+x_1A_0B_0'$; $(A<B)=A_1'B_1+x_1A_0'B_0$.
2. 4-bit: compare from MSB; $(A=B)=x_3x_2x_1x_0$.

#### Static hazard
1. **Hazard:** unwanted short glitch at the output due to unequal gate delays.
2. **Static-1:** output should stay 1 but dips to 0; **static-0:** should stay 0 but rises to 1.
3. Removal: add the consensus group covering adjacent 1s in different groups. Ex: $AB+A'C$ → $AB+A'C+BC$.

### Unit 3 - 2 mark answers
1. **Combinational circuit?** Output depends only on present inputs; no memory.
2. **Half adder equations?** $S=A\oplus B$, $C=AB$.
3. **Full adder equations?** $S=A\oplus B\oplus C_{in}$, $C_{out}=AB+AC_{in}+BC_{in}$.
4. **Half subtractor equations?** $d=A\oplus B$, $b=A'B$.
5. **Full subtractor borrow?** $b_o=A'B+A'b_i+Bb_i$.
6. **NAND gates for HA and FA?** 5 and 9.
7. **Carry generate and propagate?** $G_i=A_iB_i$, $P_i=A_i\oplus B_i$.
8. **Why look-ahead carry adder?** All carries are generated together, so no ripple delay.
9. **Decoder?** n inputs, $2^n$ outputs; only one output is active for each input.
10. **Encoder?** $2^n$ inputs, n outputs; gives the code of the active input.
11. **Priority encoder?** Encodes the highest priority active input; V shows a valid input.
12. **Multiplexer?** Selects one of $2^n$ inputs to one output using n select lines (data selector).
13. **Demultiplexer?** Sends one input to one of $2^n$ outputs (data distributor).
14. **Select lines in a 16×1 MUX?** 4.
15. **2-to-4 decoders for a 4-to-16 decoder?** 5.
16. **HDL?** Language describing hardware in text form; ex: VHDL, Verilog.
17. **Logic simulation?** Predicting circuit behaviour (waveforms) by a simulator before making hardware.
18. **Logic synthesis?** Converting HDL into an optimized gate-level netlist.
19. **Test bench?** HDL program that applies inputs to test a design.
20. **Design hierarchy?** Dividing a big design into smaller reusable modules.

## Unit 4 - Sequential Circuits

### Q1. Distinguish between combinational and sequential circuits

| Combinational circuit | Sequential circuit |
|---|---|
| Output depends only on **present inputs** | Output depends on present inputs and **past outputs (state)** |
| No memory element | Has memory (latches / flip-flops) |
| No feedback path | Has feedback from output to input |
| No clock needed | Clock is used (synchronous type) |
| Faster and easy to design | Slower and harder to design |
| Described by a truth table | Described by state table / state diagram |
| Ex: adder, MUX, decoder, encoder | Ex: flip-flops, registers, counters, serial adder |

**Sequential circuit** = combinational circuit + memory elements with feedback. The stored information is called the **state**.

### Q2. Distinguish between latch and flip-flop

| Latch | Flip-flop |
|---|---|
| No clock; may have an enable input | Has a clock input |
| **Level triggered** (works while enable is high) | **Edge triggered** (works only at the clock edge) |
| Output changes any time the input changes while enabled | Output changes only at the rising or falling edge |
| Asynchronous | Synchronous |
| Fewer gates, less power, faster | More gates, more power |
| Transparent, so timing problems | No transparency, timing is easy |
| Used in asynchronous circuits | Used in registers, counters |
| Ex: SR latch, D latch | Ex: SR, JK, D, T flip-flops |

**Both** store one bit and have two stable states (bistable multivibrator).

<img src="images/lst/u4_sr_latch_nor.png" alt="SR latch using NOR gates" width="380">

*Fig: SR latch using NOR gates*

### Q3. Define characteristic equation, characteristic table and excitation table

1. **Characteristic table:** a table that gives the **next state** $Q_{n+1}$ of a flip-flop for every combination of its **inputs and present state** $Q_n$. It is used for **analysis**.
2. **Characteristic equation:** the Boolean expression of the next state $Q_{n+1}$ in terms of the inputs and $Q_n$, obtained from the K-map of the characteristic table. Ex: JK: $Q_{n+1}=JQ_n'+K'Q_n$.
3. **Excitation table:** a table that gives the **inputs required** to make a flip-flop go from a present state $Q_n$ to a desired next state $Q_{n+1}$. It is used for **design** (counters, sequential circuits).
4. Characteristic table: inputs → next state. Excitation table: state change → inputs (reverse).

Ex for D flip-flop: characteristic table D = 0 → $Q_{n+1}=0$, D = 1 → 1; equation $Q_{n+1}=D$; excitation: for any change, D = $Q_{n+1}$.

### Q4. Obtain characteristic equations and excitation tables for RS, JK, T and D flip-flops

<img src="images/lst/u4_ff_state_diagrams.png" alt="State diagrams of SR, JK, D, T flip-flops" width="380">

*Fig: State diagrams of SR, JK, D and T flip-flops*

**1. SR flip-flop**

| S | R | $Q_n$ | $Q_{n+1}$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | X |
| 1 | 1 | 1 | X |

K-map ($Q_{n+1}$ = Σ(1,4,5) + d(6,7)): S covers 4, 5, 6, 7 and $R'Q_n$ covers 1, 5.

> $Q_{n+1}=S+R'Q_n$ with $SR=0$

**2. JK flip-flop:** same as SR but J = K = 1 toggles. $Q_{n+1}$ = Σ(1,4,5,6): $JQ_n'$ covers 4, 6 and $K'Q_n$ covers 1, 5.

> $Q_{n+1}=JQ_n'+K'Q_n$

**3. T flip-flop:** T = 0 no change, T = 1 toggle.

> $Q_{n+1}=TQ_n'+T'Q_n=T\oplus Q_n$

**4. D flip-flop:** output follows D.

> $Q_{n+1}=D$

**Excitation tables:**

| $Q_n$ | $Q_{n+1}$ | S R | J K | T | D |
|---|---|---|---|---|---|
| 0 | 0 | 0 X | 0 X | 0 | 0 |
| 0 | 1 | 1 0 | 1 X | 1 | 1 |
| 1 | 0 | 0 1 | X 1 | 1 | 0 |
| 1 | 1 | X 0 | X 0 | 0 | 1 |

How to read: for 0 → 1 in JK, either J = 1, K = 0 (set) or J = 1, K = 1 (toggle) works, so J = 1, K = X.

### Q5. Draw the JK flip-flop and write its characteristic table and excitation table

<img src="images/lst/u4_jk_flipflop.png" alt="JK flip-flop" width="380">

*Fig: JK flip-flop, symbol and NAND circuit*

**JK flip-flop:** an improved SR flip-flop in which the invalid state S = R = 1 is removed by **feedback** from the outputs: the J gate also gets $Q'$ and the K gate also gets Q.

1. J = 0, K = 0: both gates closed → **no change**.
2. J = 0, K = 1: **reset**, Q = 0.
3. J = 1, K = 0: **set**, Q = 1.
4. J = 1, K = 1: if Q = 0 only the J gate works → Q = 1; if Q = 1 only the K gate works → Q = 0. So it **toggles**.

**Characteristic table:**

| J | K | $Q_n$ | $Q_{n+1}$ | Action |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | No change |
| 0 | 0 | 1 | 1 | No change |
| 0 | 1 | 0 | 0 | Reset |
| 0 | 1 | 1 | 0 | Reset |
| 1 | 0 | 0 | 1 | Set |
| 1 | 0 | 1 | 1 | Set |
| 1 | 1 | 0 | 1 | Toggle |
| 1 | 1 | 1 | 0 | Toggle |

> $Q_{n+1}=JQ_n'+K'Q_n$

**Excitation table:**

| $Q_n$ | $Q_{n+1}$ | J | K |
|---|---|---|---|
| 0 | 0 | 0 | X |
| 0 | 1 | 1 | X |
| 1 | 0 | X | 1 |
| 1 | 1 | X | 0 |

<img src="images/lst/u4_jk_timing.png" alt="JK flip-flop timing diagram" width="380">

*Fig: JK flip-flop timing diagram*

### Q6. Draw the excitation table of JK flip-flop and specify a method to convert JK flip-flop to D flip-flop

**JK excitation table:** 0 → 0: 0X; 0 → 1: 1X; 1 → 0: X1; 1 → 1: X0 (as in Q5).

**General method of flip-flop conversion:**

1. Identify the **required** FF (D) and the **available** FF (JK).
2. Write the characteristic table of the required FF.
3. Add columns for the available FF inputs using its **excitation table**.
4. Draw K-maps for each input of the available FF.
5. Get the equations and draw the circuit.

**JK to D:**

| D | $Q_n$ | $Q_{n+1}$ | J | K |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X |
| 0 | 1 | 0 | X | 1 |
| 1 | 0 | 1 | 1 | X |
| 1 | 1 | 1 | X | 0 |

1. K-map of J: 1 at (D=1, Q=0), X at Q = 1 → $J=D$.
2. K-map of K: 1 at (D=0, Q=1), X at Q = 0 → $K=D'$.

**∴ J = D and K = D'**: connect D to J directly and through a NOT gate to K.

### Q7. Design a D type flip-flop using JK flip-flop

<img src="images/lst/u4_d_flipflop.png" alt="D flip-flop" width="380">

*Fig: D flip-flop symbol and circuit*

1. Required: D flip-flop ($Q_{n+1}=D$). Available: JK flip-flop.
2. Conversion table:

| D | $Q_n$ | $Q_{n+1}$ | J | K |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X |
| 0 | 1 | 0 | X | 1 |
| 1 | 0 | 1 | 1 | X |
| 1 | 1 | 1 | X | 0 |

3. K-map for J (rows D, columns $Q_n$): 1 at D = 1, $Q_n$ = 0; X in the $Q_n$ = 1 column → $J=D$.
4. K-map for K: 1 at D = 0, $Q_n$ = 1; X in the $Q_n$ = 0 column → $K=D'$.
5. Circuit: D goes to J; D through a NOT gate goes to K; same clock.
6. Check: D = 1 → J = 1, K = 0 → set; D = 0 → J = 0, K = 1 → reset. So Q follows D.

**∴ D flip-flop = JK flip-flop with J = D, K = D'.**

### Q8. Convert JK flip-flop to SR flip-flop and write Verilog code for JK flip-flop

**Required:** SR. **Available:** JK.

| S | R | $Q_n$ | $Q_{n+1}$ | J | K |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | X |
| 0 | 0 | 1 | 1 | X | 0 |
| 0 | 1 | 0 | 0 | 0 | X |
| 0 | 1 | 1 | 0 | X | 1 |
| 1 | 0 | 0 | 1 | 1 | X |
| 1 | 0 | 1 | 1 | X | 0 |
| 1 | 1 | 0 | invalid | X | X |
| 1 | 1 | 1 | invalid | X | X |

1. K-map of J: 1 at 100; 0 at 000, 010; rest X → $J=S$.
2. K-map of K: 1 at 011; 0 at 001, 101; rest X → $K=R$.

**∴ J = S and K = R** (connect S to J and R to K directly; S = R = 1 must not be applied).

**Verilog code for JK flip-flop:**

```verilog
module jkff(input J, K, clk, output reg Q, output Qbar);
  initial Q = 0;
  assign Qbar = ~Q;
  always @(posedge clk)
    case ({J, K})
      2'b00: Q <= Q;
      2'b01: Q <= 1'b0;
      2'b10: Q <= 1'b1;
      2'b11: Q <= ~Q;
    endcase
endmodule
```

1. `always @(posedge clk)` makes it positive edge triggered.
2. `{J, K}` joins J and K into a 2-bit value for the `case`.
3. 00 no change, 01 reset, 10 set, 11 toggle.
4. `<=` (non-blocking) is used for clocked circuits.

### Q9. What is race-around condition? How is it overcome?

<img src="images/lst/u4_race_around.png" alt="Race around condition" width="380">

*Fig: Race-around condition in JK flip-flop (J = K = 1)*

**Race-around condition:** in a level-triggered JK flip-flop with **J = K = 1**, if the clock pulse width $t_p$ is **greater than** the propagation delay Δt, the output toggles many times (0 → 1 → 0 → 1 ...) during one clock pulse. At the end of the pulse the output is **uncertain**.

1. Cause: the outputs Q and Q' are **fed back** to the inputs; while the clock is still high, every new output causes another toggle.
2. It occurs when $J=K=1$ and $t_p>\Delta t$.

> Race-around occurs if $J=K=1$ and $t_p>\Delta t$

**Methods to overcome:**

1. **Keep $t_p<\Delta t$:** the clock pulse ends before the output changes. Not practical, because Δt is only a few ns.
2. **Edge triggering:** the FF responds only at the clock edge, which is very short.
3. **Master-slave JK flip-flop** (best method):

<img src="images/lst/u4_master_slave_jk_block.png" alt="Master slave JK block diagram" width="380">

*Fig: Master-slave JK flip-flop*

4. Two JK FFs in series; the clock goes to the master and through a NOT gate to the slave.
5. Clock = 1: master takes the input; slave is disabled, so Q does not change.
6. Clock = 0: master is disabled; slave copies the master.
7. The feedback reaches the master only when it is disabled, so the output changes **only once per clock pulse**.

### Q10. Write short notes on shift registers

**Register:** a group of flip-flops with a common clock that stores binary data; an n-bit register has n flip-flops.

**Shift register:** a register in which the stored data **moves (shifts) one position** left or right at every clock pulse. D flip-flops are connected in a chain, Q of one to D of the next.

**Types (by input and output):**

1. **SISO** (serial in, serial out): one bit in and one bit out per clock. Used as a **time delay**.
2. **SIPO** (serial in, parallel out): serial data in, all bits read together. **Serial to parallel** conversion.
3. **PISO** (parallel in, serial out): all bits loaded together, shifted out one by one. **Parallel to serial** conversion.
4. **PIPO** (parallel in, parallel out): load and read all bits in one clock. Used for **storage (buffer)**.
5. **Bidirectional:** can shift left or right (mode control M).
6. **Universal shift register:** shift left, shift right, parallel load and hold (selected by $S_1S_0$).

| Type | Clocks to load n bits | Clocks to load and read |
|---|---|---|
| SISO | n | 2n − 1 |
| SIPO | n | n |
| PISO | 1 | n |
| PIPO | 1 | 1 |

**Applications:** delay line, serial ↔ parallel conversion, ring and Johnson counters, sequence generators, multiply / divide by 2 (shift left / right).

### Q11. What are shift registers? Explain with diagram

<img src="images/lst/u4_siso.png" alt="SISO shift register" width="380">

*Fig: SISO shift register*

<img src="images/lst/u4_sipo.png" alt="SIPO shift register" width="380">

*Fig: SIPO shift register*

<img src="images/lst/u4_piso.png" alt="PISO shift register" width="380">

*Fig: PISO shift register*

<img src="images/lst/u4_pipo.png" alt="PIPO shift register" width="380">

*Fig: PIPO shift register*

**Shift register:** a group of flip-flops connected in a chain with a common clock, in which data shifts by one position at every clock pulse.

1. **SISO:** data enters at the first FF and leaves at the last FF; n clocks to store, n − 1 more to read.
2. **SIPO:** data enters serially; all FF outputs are available as parallel outputs after n clocks.
3. **PISO:** Shift/Load' = 0 loads all bits at once through gates; Shift/Load' = 1 shifts them out at the last FF.
4. **PIPO:** each FF has its own input and output; all bits are stored and read in one clock.
5. Common clock makes all FFs shift together; a clear input resets all bits to 0.

**Ex: storing 1011 in a 4-bit SIPO** (LSB first, shift right): 0000 → 1000 → 1100 → 0110 → 1011 after 4 clocks.

<img src="images/lst/u4_universal_shift_register.png" alt="4-bit universal shift register" width="380">

*Fig: 4-bit universal shift register*

| $S_1S_0$ | Operation |
|---|---|
| 00 | No change |
| 01 | Shift right |
| 10 | Shift left |
| 11 | Parallel load |

### Q12. Draw the diagram of a 3-bit shift register and explain its operation

<img src="images/lst/u4_sipo.png" alt="SIPO shift register" width="380">

*Fig: Shift register (use the first 3 flip-flops for 3 bits)*

**Circuit:** three D flip-flops $FF_2$, $FF_1$, $FF_0$ with a common clock. Serial input goes to $D_2$; $Q_2\to D_1$, $Q_1\to D_0$. Outputs $Q_2Q_1Q_0$ (parallel) and $Q_0$ (serial out).

**Operation (shift right):** at every clock edge each FF takes the value of the FF on its left:

> $Q_2^+$ $=D_{in},$ $Q_1^+$ $=Q_2,$ $Q_0^+$ $=Q_1$

**Ex: enter 110** (LSB 0 first, then 1, 1):

| Clock | Input | $Q_2$ | $Q_1$ | $Q_0$ |
|---|---|---|---|---|
| start | – | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 |
| 2 | 1 | 1 | 0 | 0 |
| 3 | 1 | 1 | 1 | 0 |

1. After **3 clocks** the word 110 is stored ($Q_2Q_1Q_0$ = 110), read in parallel (SIPO).
2. For serial output (SISO) the bits come out at $Q_0$; 2 more clocks are needed to get the last bit out.
3. Data moves one place per clock, so a 3-bit register delays data by 3 clock periods.
4. Shifting left multiplies by 2 and shifting right divides by 2.

### Q13. Differentiate between synchronous and asynchronous counters

| Synchronous counter | Asynchronous (ripple) counter |
|---|---|
| Same clock to **all** flip-flops | Clock only to the first FF; each FF output clocks the next |
| All FFs change together | FFs change one after another (ripple) |
| **Faster**, delay = one FF delay | **Slower**, delay = n × FF delay |
| No decoding glitches | Glitches (false states) during ripple |
| Needs extra gates (design by excitation table) | Simple, no extra gates for basic count |
| Any sequence can be designed | Mostly binary up / down, mod-N by reset |
| Also called parallel counter | Also called serial counter |
| Ex: ring, Johnson, mod-10 synchronous | Ex: ripple up / down counter |

<img src="images/lst/u4_ripple_up_counter_3bit.png" alt="3-bit ripple up counter" width="380">

*Fig: 3-bit asynchronous (ripple) up counter*

<img src="images/lst/u4_sync_up_counter_3bit.png" alt="3-bit synchronous up counter" width="380">

*Fig: 3-bit synchronous up counter*

### Q14. Design mod-8 counter with JK flip-flops

<img src="images/lst/u4_sync_up_counter_3bit.png" alt="3-bit synchronous up counter" width="380">

*Fig: Mod-8 synchronous counter with JK flip-flops*

**Step 1:** mod-8 has 8 states (0 to 7), so $2^n\ge8$ gives **n = 3** flip-flops A (MSB), B, C (LSB).

**Step 2: state diagram:** 000 → 001 → 010 → 011 → 100 → 101 → 110 → 111 → 000.

**Step 3: excitation table** (JK: 0→0 = 0X, 0→1 = 1X, 1→0 = X1, 1→1 = X0):

| ABC | Next | $J_AK_A$ | $J_BK_B$ | $J_CK_C$ |
|---|---|---|---|---|
| 000 | 001 | 0X | 0X | 1X |
| 001 | 010 | 0X | 1X | X1 |
| 010 | 011 | 0X | X0 | 1X |
| 011 | 100 | 1X | X1 | X1 |
| 100 | 101 | X0 | 0X | 1X |
| 101 | 110 | X0 | 1X | X1 |
| 110 | 111 | X0 | X0 | 1X |
| 111 | 000 | X1 | X1 | X1 |

**Step 4: K-maps:**

1. $J_C$ = 1 or X everywhere → $J_C=1$; $K_C=1$.
2. $J_B$ = Σ(1,5) + d(2,3,6,7) → $J_B=C$; $K_B$ = Σ(3,7) + d(0,1,4,5) → $K_B=C$.
3. $J_A$ = Σ(3) + d(4,5,6,7) → $J_A=BC$; $K_A$ = Σ(7) + d(0,1,2,3) → $K_A=BC$.

> $J_C$ $=K_C$ $=1,$ $J_B$ $=K_B$ $=C,$ $J_A$ $=K_A$ $=BC$

**Step 5: circuit:** three JK FFs with a common clock; C FF has J = K = 1; B FF gets Q_C; one AND gate gives BC for the A FF.

### Q15. Design mod-8 synchronous up counter using D flip-flops

<img src="images/lst/u4_q15_mod8_d.png" alt="Mod-8 counter with D flip-flops" width="380">

*Fig: Mod-8 counter with D flip-flops*

1. 8 states, so 3 D flip-flops A (MSB), B, C.
2. For a D flip-flop, **D = next state**.

| ABC | Next | $D_A$ | $D_B$ | $D_C$ |
|---|---|---|---|---|
| 000 | 001 | 0 | 0 | 1 |
| 001 | 010 | 0 | 1 | 0 |
| 010 | 011 | 0 | 1 | 1 |
| 011 | 100 | 1 | 0 | 0 |
| 100 | 101 | 1 | 0 | 1 |
| 101 | 110 | 1 | 1 | 0 |
| 110 | 111 | 1 | 1 | 1 |
| 111 | 000 | 0 | 0 | 0 |

**K-maps:**

1. $D_C$ = Σ(0,2,4,6) → $D_C=C'$.
2. $D_B$ = Σ(1,2,5,6) → $D_B=B'C+BC'=B\oplus C$.
3. $D_A$ = Σ(3,4,5,6) → $D_A=AB'+AC'+A'BC=A\oplus BC$.

| A \ BC | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 | 1 |

(K-map of $D_A$)

> $D_C$ $=C',$ $D_B$ $=B\oplus C,$ $D_A$ $=A\oplus BC$

**Circuit (shown above):**

1. Three D flip-flops share one clock (synchronous).
2. $D_C=C'$ is taken from $Q'$ of FF C.
3. $D_B=B\oplus C$: one XOR gate.
4. $D_A=A\oplus BC$: AND(B, C) feeding an XOR with A.
5. Count 000 → 001 → … → 111 → 000, so the clock is divided by 8.

### Q16. Design a synchronous mod-5 counter using D flip-flops

<img src="images/lst/u4_q16_mod5_d.png" alt="Mod-5 counter with D flip-flops" width="380">

*Fig: Mod-5 counter with D flip-flops*

1. 5 states (0 to 4), $2^3\ge5$, so **3 D flip-flops** A (MSB), B, C.
2. Sequence: 000 → 001 → 010 → 011 → 100 → 000. States 5, 6, 7 are unused (X).

| ABC | Next | $D_A$ | $D_B$ | $D_C$ |
|---|---|---|---|---|
| 000 | 001 | 0 | 0 | 1 |
| 001 | 010 | 0 | 1 | 0 |
| 010 | 011 | 0 | 1 | 1 |
| 011 | 100 | 1 | 0 | 0 |
| 100 | 000 | 0 | 0 | 0 |

**K-maps (X at 5, 6, 7):**

1. $D_A$ = Σ(3) + d(5,6,7) → pair (3,7) → $D_A=BC$.
2. $D_B$ = Σ(1,2) + d(5,6,7) → (1,5) = $B'C$, (2,6) = $BC'$ → $D_B=B\oplus C$.
3. $D_C$ = Σ(0,2) + d(5,6,7) → (0,2) → $D_C=A'C'$.

| A \ BC | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 1 | 0 | 0 | 1 |
| 1 | 0 | X | X | X |

(K-map of $D_C$)

> $D_A$ $=BC,$ $D_B$ $=B\oplus C,$ $D_C$ $=A'C'$

**Self-starting check:** 101 → 010, 110 → 010, 111 → 100. All unused states enter the main count, so it is **self-starting**.

**Circuit (shown above):** three D flip-flops with a common clock; AND(B, C) for $D_A$; XOR(B, C) for $D_B$; AND($A'$, $C'$) for $D_C$.

### Q17. Design a synchronous mod-10 counter with JK flip-flops

<img src="images/lst/u4_mod10_sync_counter.png" alt="Mod-10 synchronous counter" width="380">

*Fig: Mod-10 synchronous counter*

1. 10 states (0 to 9), $2^4\ge10$, so **4 JK flip-flops** A (MSB), B, C, D (LSB).
2. Count 0000 to 1001 then back to 0000. States 10 to 15 are don't cares.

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

**K-maps (X at 10 to 15):**

1. $J_D=K_D=1$.
2. $J_C$ = Σ(1,5) + d → $J_C=A'D$; $K_C$ = Σ(3,7) + d → $K_C=D$.
3. $J_B$ = Σ(3) + d → $J_B=CD$; $K_B$ = Σ(7) + d → $K_B=CD$.
4. $J_A$ = Σ(7) + d → $J_A=BCD$; $K_A$ = Σ(9) + d → $K_A=D$.

> $J_D$ $=K_D$ $=1,$ $J_C$ $=A'D,$ $K_C$ $=D,$ $J_B$ $=K_B$ $=CD,$ $J_A$ $=BCD,$ $K_A$ $=D$

<img src="images/lst/u4_mod10_sync_timing.png" alt="Mod-10 counter timing diagram" width="380">

*Fig: Mod-10 counter timing diagram*

**Self-starting:** 1010 → 1011 → 0100, 1100 → 1101 → 0100, 1110 → 1111 → 0000. So it is self-starting.

### Q18. Design a BCD counter with JK flip-flops

**BCD (decade) counter** counts 0000 to 1001 (0 to 9) and then resets to 0000, so it is the **same as the mod-10 counter**.

1. 4 JK flip-flops A (MSB), B, C, D; states 1010 to 1111 are don't cares.
2. The excitation table and K-maps are exactly as in Q17.

> $J_D$ $=K_D$ $=1,$ $J_C$ $=A'D,$ $K_C$ $=D,$ $J_B$ $=K_B$ $=CD,$ $J_A$ $=BCD,$ $K_A$ $=D$

3. $Q_D$ toggles at every clock.
4. $Q_C$ toggles when D = 1, but not when the count is 9 (A = 1 blocks $J_C$).
5. $Q_B$ toggles when C = D = 1 (at 3 and 7).
6. $Q_A$ sets at 7 → 8 (BCD = 111) and resets at 9 → 0 (D = 1).
7. Output frequency of $Q_A$ = clock / 10, so it is also a **divide-by-10** counter.

### Q19. Design a synchronous mod-10 counter using D flip-flops

<img src="images/lst/u4_q19_mod10_d.png" alt="Mod-10 counter with D flip-flops" width="380">

*Fig: Mod-10 counter with D flip-flops*

1. 4 D flip-flops A (MSB), B, C, D. D input = next state. States 10 to 15 are X.

| ABCD | Next | $D_A$ | $D_B$ | $D_C$ | $D_D$ |
|---|---|---|---|---|---|
| 0000 | 0001 | 0 | 0 | 0 | 1 |
| 0001 | 0010 | 0 | 0 | 1 | 0 |
| 0010 | 0011 | 0 | 0 | 1 | 1 |
| 0011 | 0100 | 0 | 1 | 0 | 0 |
| 0100 | 0101 | 0 | 1 | 0 | 1 |
| 0101 | 0110 | 0 | 1 | 1 | 0 |
| 0110 | 0111 | 0 | 1 | 1 | 1 |
| 0111 | 1000 | 1 | 0 | 0 | 0 |
| 1000 | 1001 | 1 | 0 | 0 | 1 |
| 1001 | 0000 | 0 | 0 | 0 | 0 |

**K-maps (X at 10 to 15):**

1. $D_D$ = Σ(0,2,4,6,8) → $D_D=D'$.
2. $D_C$ = Σ(1,2,5,6) → $D_C=CD'+A'C'D$.
3. $D_B$ = Σ(3,4,5,6) → $D_B=BC'+BD'+B'CD$.
4. $D_A$ = Σ(7,8) → $D_A=AD'+BCD$.

> $D_D$ $=D',$ $D_C$ $=CD'+A'C'D,$ $D_B$ $=BC'+BD'+B'CD,$ $D_A$ $=AD'+BCD$

**Self-starting:** 1010 → 1011 → 0100, 1100 → 1101 → 0100, 1110 → 1111 → 1000. Yes, self-starting.

**Circuit (shown above):** four D flip-flops with a common clock; each D input is driven by the AND-OR gates of its equation, and $D_D$ comes from $Q_D'$.

### Q20. Design a mod-12 synchronous counter using JK flip-flops

<img src="images/lst/u4_q20_mod12_jk.png" alt="Mod-12 counter with JK flip-flops" width="380">

*Fig: Mod-12 counter with JK flip-flops*

1. 12 states (0 to 11), $2^4\ge12$, so 4 JK flip-flops A (MSB), B, C, D. States 12 to 15 are X.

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
| 1001 | 1010 | X0 | 0X | 1X | X1 |
| 1010 | 1011 | X0 | 0X | X0 | 1X |
| 1011 | 0000 | X1 | 0X | X1 | X1 |

**K-maps (X at 12 to 15):**

1. $J_D=K_D=1$.
2. $J_C$ = Σ(1,5,9) + d → $J_C=D$; $K_C$ = Σ(3,7,11) + d → $K_C=D$.
3. $J_B$ = Σ(3) + d(4–7, 12–15) → $J_B=A'CD$; $K_B$ = Σ(7) + d → $K_B=CD$.
4. $J_A$ = Σ(7) + d(8–15) → $J_A=BCD$; $K_A$ = Σ(11) + d(0–7, 12–15) → $K_A=CD$.

> $J_D$ $=K_D$ $=1,$ $J_C$ $=K_C$ $=D,$ $J_B$ $=A'CD,$ $K_B$ $=CD,$ $J_A$ $=BCD,$ $K_A$ $=CD$

**Check 11 → 0:** at 1011, $J_A$=0, $K_A$=1 → A = 0; $J_B$ = 0 → B stays 0; C, D toggle → 0000.

**Circuit (shown above):** four JK flip-flops with a common clock. FF D has J = K = 1; FF C has J = K = D; FF B and FF A use AND gates for their J and K.

### Q21. Use JK flip-flops to design a counter with the repeated sequence 0, 1, 2, 3, 4, 5

<img src="images/lst/u4_q21_mod6_jk.png" alt="Counter 0 to 5 with JK flip-flops" width="380">

*Fig: Counter 0 to 5 with JK flip-flops*

1. 6 states, so 3 JK flip-flops A (MSB), B, C. States 110 and 111 are X.

| ABC | Next | $J_AK_A$ | $J_BK_B$ | $J_CK_C$ |
|---|---|---|---|---|
| 000 | 001 | 0X | 0X | 1X |
| 001 | 010 | 0X | 1X | X1 |
| 010 | 011 | 0X | X0 | 1X |
| 011 | 100 | 1X | X1 | X1 |
| 100 | 101 | X0 | 0X | 1X |
| 101 | 000 | X1 | 0X | X1 |

**K-maps (X at 6, 7):**

1. $J_C=K_C=1$.
2. $J_B$ = Σ(1) + d(2,3,6,7) → $J_B=A'C$; $K_B$ = Σ(3) + d(0,1,4,5,6,7) → $K_B=C$.
3. $J_A$ = Σ(3) + d(4,5,6,7) → $J_A=BC$; $K_A$ = Σ(5) + d(0,1,2,3,6,7) → $K_A=C$.

| A \ BC | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 0 | 1 | X | X |
| 1 | 0 | 0 | X | X |

(K-map of $J_B$: 1 at 001, so $J_B=A'C$)

> $J_C$ $=K_C$ $=1,$ $J_B$ $=A'C,$ $K_B$ $=C,$ $J_A$ $=BC,$ $K_A$ $=C$

**Self-starting:** 110 → 111 → 000. (mod-6 counter)

**Circuit (shown above):** three JK flip-flops with a common clock. FF C has J = K = 1; FF B has $J=A'C$, K = C; FF A has J = BC, K = C.

### Q22. Write a Verilog code for JK flip-flop

**Logic:** $Q_{n+1}=JQ_n'+K'Q_n$; 00 hold, 01 reset, 10 set, 11 toggle at the positive clock edge.

```verilog
module jkff(input J, K, clk, rst, output reg Q, output Qbar);
  assign Qbar = ~Q;
  always @(posedge clk or posedge rst)
    if (rst)
      Q <= 1'b0;
    else
      case ({J, K})
        2'b00: Q <= Q;
        2'b01: Q <= 1'b0;
        2'b10: Q <= 1'b1;
        2'b11: Q <= ~Q;
      endcase
endmodule
```

1. **Behavioral** style; Q is `reg` because it is assigned inside `always`.
2. `posedge rst` in the list gives an **asynchronous reset**.
3. Non-blocking `<=` is used for sequential logic.
4. Test: rst = 1 → Q = 0; J K = 10 → Q = 1; 11 → Q = 0; 11 → Q = 1; 00 → Q = 1.

### Q23. Write VHDL code for D-type flip-flop

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity dff is
  port (D, clk : in std_logic;
        Q : out std_logic);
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

1. **Characteristic equation:** $Q_{n+1}=D$.
2. `process (clk)` runs whenever the clock changes.
3. `rising_edge(clk)` makes it **positive edge triggered**.
4. Q is not assigned at other times, so it **holds** its value (memory).

### Q24. Write VHDL code to construct D flip-flop

(D flip-flop with asynchronous reset and both outputs.)

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity dff_r is
  port (D, clk, rst : in std_logic;
        Q, Qbar : out std_logic);
end dff_r;

architecture behav of dff_r is
  signal t : std_logic;
begin
  process (clk, rst)
  begin
    if rst = '1' then
      t <= '0';
    elsif clk'event and clk = '1' then
      t <= D;
    end if;
  end process;
  Q <= t;
  Qbar <= not t;
end behav;
```

1. `rst` is in the sensitivity list and checked first, so reset works **without the clock** (asynchronous).
2. `clk'event and clk = '1'` detects the rising edge (same as `rising_edge(clk)`).
3. Internal signal t is used because an `out` port cannot be read back for Qbar.
4. Truth: rst = 1 → Q = 0; at the rising edge Q = D; otherwise no change.

### Q25. Write VHDL code to design mod-10 counter using JK flip-flops

**Equations (from Q17):** $J_D=K_D=1$, $J_C=A'D$, $K_C=D$, $J_B=K_B=CD$, $J_A=BCD$, $K_A=D$.

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity jkff is
  port (J, K, clk, rst : in std_logic;
        Q : out std_logic);
end jkff;

architecture behav of jkff is
  signal t : std_logic;
begin
  process (clk, rst)
  begin
    if rst = '1' then
      t <= '0';
    elsif rising_edge(clk) then
      if J = '1' and K = '1' then
        t <= not t;
      elsif J = '1' then
        t <= '1';
      elsif K = '1' then
        t <= '0';
      end if;
    end if;
  end process;
  Q <= t;
end behav;

library ieee;
use ieee.std_logic_1164.all;

entity mod10 is
  port (clk, rst : in std_logic;
        Q : out std_logic_vector(3 downto 0));
end mod10;

architecture struct of mod10 is
  component jkff
    port (J, K, clk, rst : in std_logic; Q : out std_logic);
  end component;
  signal A, B, C, D, jc, jb, ja : std_logic;
begin
  jc <= (not A) and D;
  jb <= C and D;
  ja <= B and C and D;
  ffD : jkff port map ('1', '1', clk, rst, D);
  ffC : jkff port map (jc, D, clk, rst, C);
  ffB : jkff port map (jb, jb, clk, rst, B);
  ffA : jkff port map (ja, D, clk, rst, A);
  Q <= A & B & C & D;
end struct;
```

1. First a **JK flip-flop entity** is written (behavioral).
2. The counter uses it **four times** as a component (structural style).
3. The J and K inputs are connected using the equations of Q17.
4. `A & B & C & D` joins the four bits into the output vector.
5. Output counts 0000 to 1001 and then 0000 again.

### Unit 4 - Concepts in short

#### Sequential circuits and triggering
**Def:** A sequential circuit is a combinational circuit + memory with feedback; outputs depend on present inputs and the present state.

1. **Synchronous:** state changes only at clock edges (clocked FFs). **Asynchronous:** changes whenever inputs change (latches, delays).
2. **Level triggering:** responds while the clock is HIGH (or LOW). **Edge triggering:** only at the rising (+ve) or falling (−ve) edge.
3. Symbol: > at the clock input = edge triggered; a bubble = negative edge.
4. **Setup time:** data must be stable before the edge. **Hold time:** stable after the edge.
5. **Preset / clear:** asynchronous inputs that force Q = 1 / Q = 0 without the clock.

#### Latches
<img src="images/lst/u4_sr_latch_nand.png" alt="SR latch using NAND gates" width="380">

*Fig: SR latch using NAND gates (active-low inputs)*

| S | R | $Q_{n+1}$ |
|---|---|---|
| 0 | 0 | $Q_n$ |
| 0 | 1 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | invalid |

1. **SR latch:** two cross-coupled NOR (or NAND) gates; basic memory cell.
2. **Gated SR latch:** works only when enable E = 1.

<img src="images/lst/u4_gated_sr_latch_nand.png" alt="Gated SR latch using NAND gates" width="380">

*Fig: Gated SR latch using NAND gates*

<img src="images/lst/u4_gated_sr_latch_and_nor.png" alt="Gated SR latch using AND and NOR gates" width="380">

*Fig: Gated SR latch using AND and NOR gates*

3. **D latch:** $Q=D$ while E = 1 (transparent latch); removes the invalid state since S = D, R = D'.

<img src="images/lst/u4_gated_d_latch_nand.png" alt="Gated D latch using NAND gates" width="380">

*Fig: Gated D latch*

<img src="images/lst/u4_gated_d_latch_and_nor.png" alt="Gated D latch using AND and NOR gates" width="380">

*Fig: Gated D latch using AND and NOR gates*

#### SR, D and T flip-flops
<img src="images/lst/u4_sr_flipflop.png" alt="SR flip-flop" width="380">

*Fig: SR flip-flop*

<img src="images/lst/u4_t_flipflop.png" alt="T flip-flop" width="380">

*Fig: T flip-flop (JK with J = K = T)*

1. **SR FF:** S = R = 1 is invalid, the main drawback.
2. **D FF:** data / delay flip-flop, $Q_{n+1}=D$; used in registers.
3. **T FF:** toggle flip-flop, $Q_{n+1}=T\oplus Q_n$; used in counters; divides frequency by 2.

#### Master-slave JK
<img src="images/lst/u4_master_slave_jk_circuit.png" alt="Master slave JK NAND circuit" width="380">

*Fig: Master-slave JK flip-flop circuit*

<img src="images/lst/u4_master_slave_jk_timing.png" alt="Master slave JK timing diagram" width="380">

*Fig: Master-slave JK timing*

1. Master is active when clock = 1, slave when clock = 0.
2. Output changes only once per clock, so race-around is removed.

#### Flip-flop conversion table
| Required ← available | Equations |
|---|---|
| D ← JK | $J=D,\ K=D'$ |
| T ← JK | $J=K=T$ |
| SR ← JK | $J=S,\ K=R$ |
| JK ← SR | $S=JQ',\ R=KQ$ |
| D ← SR | $S=D,\ R=D'$ |
| T ← SR | $S=TQ',\ R=TQ$ |
| T ← D | $D=T\oplus Q$ |
| JK ← D | $D=JQ'+K'Q$ |
| D ← T | $T=D\oplus Q$ |
| JK ← T | $T=JQ'+KQ$ |

#### Analysis and design of sequential circuits
1. **Analysis:** write FF input equations and output equations → next state equations → state table → state diagram.
2. **Design:** state diagram → state table → number of FFs ($2^n\ge$ states) → excitation table → K-maps → circuit → self-start check.
3. Counter FFs: $2^{n-1}<N\le2^n$ (mod-5: 3, mod-10: 4, mod-12: 4).

#### Ripple counters
<img src="images/lst/u4_ripple_counter_2bit.png" alt="2-bit ripple counter (divide by 4)" width="380">

*Fig: 2-bit ripple counter (divide by 4)*

<img src="images/lst/u4_ripple_up_counter_3bit_timing.png" alt="3-bit ripple up counter timing" width="380">

*Fig: 3-bit ripple up counter timing*

1. All FFs in toggle mode; clock to the LSB FF only; each Q drives the next FF clock.
2. −ve edge FFs: Q to next clock = up counter; Q' to next clock = down counter.
3. Outputs are f/2, f/4, f/8 (frequency divider).
4. **Mod-N ripple:** NAND gate detects N and clears all FFs. Mod-6: NAND($Q_2,Q_1$); mod-10: NAND($Q_3,Q_1$).

<img src="images/lst/u4_mod6_async_counter.png" alt="Mod-6 asynchronous counter" width="380">

*Fig: Mod-6 asynchronous counter*

<img src="images/lst/u4_async_up_down_counter.png" alt="3-bit asynchronous up/down counter" width="380">

*Fig: 3-bit asynchronous up / down counter*

#### Ring and Johnson counters
<img src="images/lst/u4_ring_counter.png" alt="4-bit ring counter" width="380">

*Fig: 4-bit ring counter*

<img src="images/lst/u4_ring_counter_timing.png" alt="Ring counter timing diagram" width="380">

*Fig: Ring counter timing diagram*

<img src="images/lst/u4_johnson_counter.png" alt="4-bit Johnson counter" width="380">

*Fig: 4-bit Johnson counter*

<img src="images/lst/u4_johnson_counter_timing.png" alt="Johnson counter timing diagram" width="380">

*Fig: Johnson counter timing diagram*

| Ring counter | Johnson counter |
|---|---|
| Q of last FF fed back to first | Q' of last FF fed back |
| n FFs give n states | n FFs give 2n states |
| Preset to 1000 | Cleared to 0000 |
| 1000 → 0100 → 0010 → 0001 | 0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 |

#### Bidirectional shift register
<img src="images/lst/u4_bidirectional_shift_register.png" alt="Bidirectional shift register" width="380">

*Fig: Bidirectional shift register (M = 1 right, M = 0 left)*

### Unit 4 - 2 mark answers
1. **Sequential circuit?** Output depends on present inputs and past outputs; has memory.
2. **Latch vs flip-flop?** Latch is level triggered without clock; FF is edge triggered with clock.
3. **Characteristic equation of SR, JK, D, T?** $S+R'Q$; $JQ'+K'Q$; $D$; $T\oplus Q$.
4. **Excitation table?** Gives the inputs needed for a required change of state.
5. **JK excitation for 1 → 0?** J = X, K = 1.
6. **JK to D?** J = D, K = D'.
7. **JK to T?** J = K = T.
8. **Why SR = 11 is not allowed?** Both outputs try to become equal; next state is undetermined.
9. **Race-around condition?** Repeated toggling of JK FF when J = K = 1 and $t_p>\Delta t$.
10. **How to avoid race-around?** Master-slave JK or edge triggering.
11. **Why D FF is called delay FF?** Output follows input after one clock pulse.
12. **Register?** Group of FFs with common clock; n-bit register has n FFs.
13. **Shift register types?** SISO, SIPO, PISO, PIPO.
14. **Clock pulses to load and read 4 bits in SISO?** 2n − 1 = 7.
15. **Counter and modulus?** Circuit that counts clock pulses; modulus = number of states.
16. **FFs for mod-12?** 4, since $2^3<12\le2^4$.
17. **Synchronous vs asynchronous counter?** Common clock (fast) / ripple clock (slow).
18. **States of 4-bit ring and Johnson counters?** 4 and 8.
19. **Self-starting counter?** Unused states lead back to the main count sequence.
20. **Setup and hold time?** Time data must be stable before / after the clock edge.

## Unit 5 - Design of Sequential Circuits

### Q1. Explain finite state machine, state diagram, state table and state assignment

1. **Finite state machine (FSM):** a sequential circuit whose behaviour can be described by a **finite number of states**, the transitions between them and the outputs. A clocked synchronous sequential circuit is an FSM. Types: **Mealy** and **Moore**.
2. **State:** the binary information stored in the flip-flops at a given time.
3. **State diagram:** the **pictorial** representation of an FSM. Each state is a **circle**, each transition is an **arrow** labelled with the input (and output). An arrow returning to the same circle means the state does not change.
   - Mealy: arrow labelled **input/output** (ex: 1/0).
   - Moore: arrow labelled with input only; output written **inside the circle** (ex: S2/1).
4. **State table:** the **tabular** form of the state diagram with three parts: **present state**, **next state** (for each input) and **output**.
5. **State assignment:** giving a unique **binary code** to each state. m flip-flops give up to $2^m$ codes ($2^m\ge$ number of states).
6. Rules of good state assignment (to reduce gates):
   - States having the **same next state** for an input get adjacent codes.
   - States that are **next states of the same state** get adjacent codes.
   - States with the same output get adjacent codes.

Ex state table:

| PS | NS X = 0 | NS X = 1 | Z X = 0 | Z X = 1 |
|---|---|---|---|---|
| a | a | b | 0 | 0 |
| b | c | b | 0 | 0 |
| c | a | b | 0 | 1 |

### Q2. Explain the Mealy and Moore models with suitable diagrams

**Moore model:** the output depends **only on the present state** of the flip-flops.

<img src="images/lst/u5_moore_model_block.png" alt="Moore model block diagram" width="380">

*Fig: Moore model*

<img src="images/lst/u5_moore_model_output_decoder.png" alt="Moore model with output decoder" width="380">

*Fig: Moore model with output decoder*

1. Blocks: next-state logic (combinational) → memory (flip-flops) → output logic that gets **only the state**.
2. Output changes only after a clock edge, so it is synchronized with the clock.
3. Output is written inside the state circle.

> Moore: $Z=f(\text{present state})$

<img src="images/lst/u5_moore_state_diagram.png" alt="Moore circuit state diagram" width="380">

*Fig: Moore state diagram*

**Mealy model:** the output depends on the **present state and the present inputs**.

<img src="images/lst/u5_mealy_model_block.png" alt="Mealy model block diagram" width="380">

*Fig: Mealy model*

4. The output logic gets both the state and the external input.
5. Output can change when the input changes, even between clock edges.
6. Output is written on the arrow as input/output.

> Mealy: $Z$ $=f(\text{present state},\ \text{input})$

<img src="images/lst/u5_mealy_state_diagram.png" alt="Mealy circuit state diagram" width="380">

*Fig: Mealy state diagram*

### Q3. Differentiate Mealy and Moore models

| Mealy model | Moore model |
|---|---|
| Output depends on present state **and input** | Output depends on **present state only** |
| Output written on the arrow (X/Z) | Output written inside the circle |
| Needs **fewer states** (n states for n-bit sequence) | Needs **more states** (n + 1) |
| Output can change when input changes (asynchronous output) | Output changes only at the clock (synchronous output) |
| Faster response (same clock cycle) | Response delayed by one clock |
| Glitches possible at the output | Glitch-free output |
| Two output columns in the state table | One output column in the state table |
| ASM chart uses conditional boxes for outputs | ASM chart shows output in the state box |

### Q4. Explain the basic design steps of synchronous sequential circuits

1. **Word description → state diagram:** understand the problem and draw the state diagram.
2. **State table:** convert the state diagram into a state table.
3. **State reduction:** remove equivalent states (same outputs and same next states).
4. **State assignment:** give binary codes to the states.
5. **Number of flip-flops:** m such that $2^m\ge$ number of states; name them A, B, ...
6. **Choose the flip-flop type** (D, JK, T or SR).
7. **Excitation and output table:** from the state table and the excitation table of the chosen flip-flop, find the flip-flop inputs for every present state and input.
8. **K-maps:** simplify the flip-flop input equations and the output equations (unused states = X).
9. **Logic diagram:** draw the flip-flops with the combinational logic.
10. **Verify:** check unused states (self-starting) and simulate.

> Number of flip-flops: $2^m\ge$ number of states

### Q5. Reduce the state table and draw the minimized state diagram

| PS | NS x = 0 | NS x = 1 | z x = 0 | z x = 1 |
|---|---|---|---|---|
| A | A | B | 0 | 0 |
| B | D | C | 0 | 1 |
| C | F | E | 0 | 0 |
| D | D | F | 0 | 0 |
| E | B | G | 0 | 0 |
| F | G | C | 0 | 1 |
| G | A | F | 0 | 0 |

**Equivalent states:** two states are equivalent if for every input they give the **same output** and go to the **same or equivalent next states**.

**Partition method:**

1. **$P_0$ (by outputs):** outputs 00 → (A C D E G); outputs 01 → (B F).
   $P_0$ = (A C D E G) (B F). Call them group 1 and group 2.
2. **Check next states of each state** (group of NS for x = 0, x = 1):

| State | x = 0 | x = 1 |
|---|---|---|
| A | A (1) | B (2) |
| C | F (2) | E (1) |
| D | D (1) | F (2) |
| E | B (2) | G (1) |
| G | A (1) | F (2) |
| B | D (1) | C (1) |
| F | G (1) | C (1) |

3. A, D, G have pattern (1, 2); C, E have (2, 1). So split:
   $P_1$ = (A D G) (C E) (B F).
4. **Check again with $P_1$** groups (ADG = 1, CE = 2, BF = 3):
   - A → (A, B) = (1, 3); D → (D, F) = (1, 3); G → (A, F) = (1, 3). Same.
   - C → (F, E) = (3, 2); E → (B, G) = (3, 1). **Different**, so C and E split.
   - B → (D, C) = (1, 2); F → (G, C) = (1, 2). Same.
   $P_2$ = (A D G) (C) (E) (B F).
5. **Check with $P_2$:** A, D, G → (ADG, BF) for all; B, F → (ADG, C) for both. No change, so $P_3=P_2$. Stop.

**Result:** A ≡ D ≡ G (call A), B ≡ F (call B), C, E. **7 states reduced to 4.**

Replace D, G by A and F by B:

| PS | NS x = 0 | NS x = 1 | z x = 0 | z x = 1 |
|---|---|---|---|---|
| A | A | B | 0 | 0 |
| B | A | C | 0 | 1 |
| C | B | E | 0 | 0 |
| E | B | A | 0 | 0 |

**Minimized state diagram (Mealy, arrow = x/z):**

1. A: on 0/0 to A (self loop); on 1/0 to B.
2. B: on 0/0 to A; on 1/1 to C.
3. C: on 0/0 to B; on 1/0 to E.
4. E: on 0/0 to B; on 1/0 to A.

4 states need only **2 flip-flops** instead of 3.

### Q6. Draw the state diagram of 3-bit binary counter

<img src="images/lst/u5_state_diagram_3bit_counter.png" alt="State diagram of 3-bit binary counter" width="380">

*Fig: State diagram of 3-bit binary counter*

1. A 3-bit counter needs **3 flip-flops** and has $2^3=$ **8 states**, 000 to 111.
2. Each circle is one state $Q_2Q_1Q_0$.
3. At every clock pulse the state goes to the next count: 000 → 001 → 010 → 011 → 100 → 101 → 110 → 111.
4. After 111 it returns to 000, so it is a **mod-8** counter.
5. There is no external input, so arrows have no labels (or only the clock). The output is the state itself (Moore type).
6. If a count enable input X is used: X = 0 → self loop (stay); X = 1 → go to next state.

| PS | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| NS | 001 | 010 | 011 | 100 | 101 | 110 | 111 | 000 |

### Q7. Two D flip-flops, input X, output Y: $D_A=AX+BX$, $D_B=A'X$, $Y=(A+B)X'$. Draw logic diagram, state table and state diagram

<img src="images/lst/u5_q7_logic.png" alt="Logic diagram with two D flip-flops" width="380">

*Fig: Logic diagram with two D flip-flops*

**(a) Logic diagram:**

1. Two D flip-flops A and B with a common clock.
2. $D_A$: AND(A, X) and AND(B, X) into an OR gate → $D_A=AX+BX=(A+B)X$.
3. $D_B$: AND(A', X) → $D_B=A'X$.
4. Output: OR(A, B) and NOT X into an AND gate → $Y=(A+B)X'$.

**(b) State table:** for a D flip-flop next state = D, so $A^+=AX+BX$, $B^+=A'X$.

| A | B | X | $A^+$ | $B^+$ | Y |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 | 0 |

Compact form:

| AB | X = 0: $A^+B^+$ / Y | X = 1: $A^+B^+$ / Y |
|---|---|---|
| 00 | 00 / 0 | 01 / 0 |
| 01 | 00 / 1 | 11 / 0 |
| 10 | 00 / 1 | 10 / 0 |
| 11 | 00 / 1 | 10 / 0 |

**(c) State diagram:**

<img src="images/lst/u4_state_diagram_analysis.png" alt="State diagram" width="380">

*Fig: State diagram (arrow = X/Y)*

1. With X = 1 the circuit goes 00 → 01 → 11 → 10 → 10 (stays), output 0.
2. With X = 0 every state goes to 00; output Y = 1 from 01, 10, 11 and 0 from 00.
3. Output depends on X, so it is a **Mealy** circuit.

### Q8. Design a Mealy type sequence detector for the sequence 1001

<img src="images/lst/u5_mealy_1001_detector.png" alt="Mealy 1001 sequence detector" width="380">

*Fig: Mealy 1001 sequence detector (overlapping)*

**Step 1, states:** S0 = reset (nothing matched), S1 = "1", S2 = "10", S3 = "100". Mealy needs 4 states for a 4-bit sequence.

**Step 2, state diagram:**

1. S0: input 1 → S1 (0); input 0 → S0 (0).
2. S1: input 0 → S2 (0); input 1 → S1 (0) (a new "1").
3. S2: input 0 → S3 (0); input 1 → S1 (0).
4. S3: input 1 → S1 with **output 1** (1001 found; the last 1 starts a new sequence); input 0 → S0 (0).

**Step 3, state table:**

| PS | x = 0 | x = 1 |
|---|---|---|
| S0 | S0 / 0 | S1 / 0 |
| S1 | S2 / 0 | S1 / 0 |
| S2 | S3 / 0 | S1 / 0 |
| S3 | S0 / 0 | S1 / 1 |

**Step 4, state assignment:** 4 states → 2 D flip-flops A, B. S0 = 00, S1 = 01, S2 = 10, S3 = 11.

**Step 5, excitation table (D = next state):**

| A B x | $A^+B^+$ | $D_A$ | $D_B$ | z |
|---|---|---|---|---|
| 0 0 0 | 00 | 0 | 0 | 0 |
| 0 0 1 | 01 | 0 | 1 | 0 |
| 0 1 0 | 10 | 1 | 0 | 0 |
| 0 1 1 | 01 | 0 | 1 | 0 |
| 1 0 0 | 11 | 1 | 1 | 0 |
| 1 0 1 | 01 | 0 | 1 | 0 |
| 1 1 0 | 00 | 0 | 0 | 0 |
| 1 1 1 | 01 | 0 | 1 | 1 |

**Step 6, K-maps:**

1. $D_A$ = Σ(2,4) = $A'Bx'+AB'x'=x'(A\oplus B)$.
2. $D_B$ = Σ(1,3,4,5,7): all x = 1 cells + 4 → $D_B=x+AB'$.
3. z = Σ(7) → $z=ABx$.

> $D_A$ $=x'(A\oplus B),$ $D_B$ $=x+AB',$ $z$ $=ABx$

**Step 7, circuit:** 2 D flip-flops; XOR + AND for $D_A$; AND + OR for $D_B$; 3-input AND for z.

Check: x = 1001001 gives z = 0001001 (overlapping).

### Q9. Design the Moore type sequence detector for the serial input sequence 101

<img src="images/lst/u5_moore_101_detector.png" alt="Moore 101 sequence detector" width="380">

*Fig: Moore 101 sequence detector (overlapping)*

**Step 1, states:** Moore needs n + 1 = 4 states. a = reset, b = "1", c = "10", d = "101" (output 1).

**Step 2, state diagram:**

1. a/0: 1 → b, 0 → a.
2. b/0: 0 → c, 1 → b.
3. c/0: 1 → d, 0 → a.
4. d/1: 0 → c (the last "1" + "0" = "10"), 1 → b.

**Step 3, state table:**

| PS | NS X = 0 | NS X = 1 | Z |
|---|---|---|---|
| a | a | b | 0 |
| b | c | b | 0 |
| c | a | d | 0 |
| d | c | b | 1 |

**Step 4:** 4 states → 2 D flip-flops. a = 00, b = 01, c = 10, d = 11.

**Step 5, excitation table:**

| A B X | $A^+B^+$ | $D_A$ | $D_B$ | Z |
|---|---|---|---|---|
| 0 0 0 | 00 | 0 | 0 | 0 |
| 0 0 1 | 01 | 0 | 1 | 0 |
| 0 1 0 | 10 | 1 | 0 | 0 |
| 0 1 1 | 01 | 0 | 1 | 0 |
| 1 0 0 | 00 | 0 | 0 | 0 |
| 1 0 1 | 11 | 1 | 1 | 0 |
| 1 1 0 | 10 | 1 | 0 | 1 |
| 1 1 1 | 01 | 0 | 1 | 1 |

**Step 6, K-maps:**

1. $D_A$ = Σ(2,5,6): (2,6) = $BX'$, 5 = $AB'X$ → $D_A=BX'+AB'X$.
2. $D_B$ = Σ(1,3,5,7) → $D_B=X$.
3. Z = 1 in state d only → $Z=AB$.

> $D_A$ $=BX'+AB'X,$ $D_B$ $=X,$ $Z$ $=AB$

**Step 7, circuit:** 2 D FFs; $D_B$ = X directly; AND-OR for $D_A$; AND gate for Z (depends only on the state).

Check: X = 10101101 gives Z = 00101001 (Z appears one clock after the last bit).

### Q10. Design the Mealy type sequence detector for the serial input sequence 101

<img src="images/lst/u5_mealy_101_detector.png" alt="Mealy 101 sequence detector" width="380">

*Fig: Mealy 101 sequence detector (overlapping)*

**Step 1, states:** Mealy needs n = 3 states. a = reset, b = "1", c = "10".

**Step 2, state diagram:**

1. a: 1/0 → b; 0/0 → a.
2. b: 0/0 → c; 1/0 → b.
3. c: 1/**1** → b (101 found; last 1 is the start of the next); 0/0 → a.

**Step 3, state table:**

| PS | NS X = 0 | NS X = 1 | Z X = 0 | Z X = 1 |
|---|---|---|---|---|
| a | a | b | 0 | 0 |
| b | c | b | 0 | 0 |
| c | a | b | 0 | 1 |

**Step 4:** 3 states → 2 D flip-flops. a = 00, b = 01, c = 10; 11 unused (X).

**Step 5, excitation table:**

| A B X | $A^+B^+$ | $D_A$ | $D_B$ | Z |
|---|---|---|---|---|
| 0 0 0 | 00 | 0 | 0 | 0 |
| 0 0 1 | 01 | 0 | 1 | 0 |
| 0 1 0 | 10 | 1 | 0 | 0 |
| 0 1 1 | 01 | 0 | 1 | 0 |
| 1 0 0 | 00 | 0 | 0 | 0 |
| 1 0 1 | 01 | 0 | 1 | 1 |
| 1 1 x | XX | X | X | X |

**Step 6, K-maps (X at 6, 7):**

1. $D_A$ = Σ(2) + d(6,7) → $D_A=BX'$.
2. $D_B$ = Σ(1,3,5) + d(7) → $D_B=X$.
3. Z = Σ(5) + d(7) → $Z=AX$.

> $D_A=BX',\quad D_B=X,\quad Z=AX$

**Step 7, circuit:** 2 D FFs, one NOT and two AND gates.

Check: X = 0011011100101011 gives Z = 0000010000001010. (Mealy gives Z in the same clock as the last bit.)

### Q11. Design a pulse train generator for 110011... using D flip-flops

**Direct logic method:** output is taken from one flip-flop; states are chosen so that this flip-flop gives the sequence.

1. Sequence length N = 6 (1, 1, 0, 0, 1, 1). Four 1s and two 0s.
2. Number of FFs: $\max(4,2)\le2^{n-1}$ → $4\le2^{n-1}$ → **n = 3**.
3. Output from $Q_A$ (MSB). Write the sequence in the A column and choose B, C to make all states different:

| Clock | $Q_A$ | $Q_B$ | $Q_C$ | State |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 7 |
| 2 | 1 | 1 | 0 | 6 |
| 3 | 0 | 0 | 1 | 1 |
| 4 | 0 | 0 | 0 | 0 |
| 5 | 1 | 0 | 0 | 4 |
| 6 | 1 | 0 | 1 | 5 |

4. Sequence of states: 7 → 6 → 1 → 0 → 4 → 5 → 7. States 2 and 3 are unused (X).

**Excitation table (D = next state):**

| $Q_AQ_BQ_C$ | Next | $D_A$ | $D_B$ | $D_C$ |
|---|---|---|---|---|
| 111 | 110 | 1 | 1 | 0 |
| 110 | 001 | 0 | 0 | 1 |
| 001 | 000 | 0 | 0 | 0 |
| 000 | 100 | 1 | 0 | 0 |
| 100 | 101 | 1 | 0 | 1 |
| 101 | 111 | 1 | 1 | 1 |

**K-maps (X at 2, 3):**

1. $D_A$ = Σ(0,4,5,7) + d(2,3) → $D_A=Q_B'Q_C'+Q_AQ_C$.
2. $D_B$ = Σ(5,7) + d(2,3) → $D_B=Q_AQ_C$.
3. $D_C$ = Σ(4,5,6) + d(2,3) → $D_C=Q_AQ_B'+Q_AQ_C'$.

> $D_A$ $=Q_B'Q_C'+Q_AQ_C,$ $D_B$ $=Q_AQ_C,$ $D_C$ $=Q_A(Q_B'+Q_C')$

5. Circuit: 3 D flip-flops; AND-OR gates as above; output **$Q_A$** gives 110011 110011 ...

### Q12. Generate the sequence 10110101101011010... using shift registers

**Shift register method:** the sequence is taken from one end of a shift register; a combinational circuit feeds the next bit back to the input.

1. The sequence 10110 10110 10110 10... repeats every **N = 5** bits (10110).
2. **Find number of FFs n:** take groups of n bits; all N groups must be different.
   - n = 3: 101, 011, 110, 101 – 101 repeats, so not enough.
   - n = 4: 1011, 0110, 1101, 1010, 0101 – all different. So **n = 4**.
3. Shift left: $Q_1\leftarrow Q_2\leftarrow Q_3\leftarrow Q_4\leftarrow D$. Output at $Q_1$. Start state 1011.
4. Next bit D for each state = the bit that follows the 4-bit group:

| $Q_1Q_2Q_3Q_4$ | Next state | D (next bit) |
|---|---|---|
| 1011 | 0110 | 0 |
| 0110 | 1101 | 1 |
| 1101 | 1010 | 0 |
| 1010 | 0101 | 1 |
| 0101 | 1011 | 1 |

5. **K-map of D** (states 11, 6, 13, 10, 5; other 11 states X):
   - D = 0 at 1011 and 1101, where $Q_1=Q_4=1$.
   - D = 1 at 0110, 1010, 0101.
   - So $D=Q_1'+Q_4'=(Q_1Q_4)'$.

> $D=(Q_1Q_4)'$, a single NAND gate

6. Circuit: 4-bit shift register (shift left) preset to 1011; NAND($Q_1$, $Q_4$) to the serial input; output at $Q_1$ gives 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, ...

### Q13. Design a synchronous counter for the sequence 0, 1, 3, 6, 7, 5, 4, 2

1. 8 states, so **n = 3** flip-flops A (MSB), B, C. Using **D flip-flops** (D = next state).

| PS ABC | NS | $D_A$ | $D_B$ | $D_C$ |
|---|---|---|---|---|
| 000 (0) | 001 (1) | 0 | 0 | 1 |
| 001 (1) | 011 (3) | 0 | 1 | 1 |
| 011 (3) | 110 (6) | 1 | 1 | 0 |
| 110 (6) | 111 (7) | 1 | 1 | 1 |
| 111 (7) | 101 (5) | 1 | 0 | 1 |
| 101 (5) | 100 (4) | 1 | 0 | 0 |
| 100 (4) | 010 (2) | 0 | 1 | 0 |
| 010 (2) | 000 (0) | 0 | 0 | 0 |

**K-maps:**

1. $D_A$ = Σ(3,5,6,7) → $D_A=AB+AC+BC$.
2. $D_B$ = Σ(1,3,4,6) → $D_B=A'C+AC'=A\oplus C$.
3. $D_C$ = Σ(0,1,6,7) → $D_C=A'B'+AB=A\odot B$.

| A \ BC | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 1 | 1 |

(K-map of $D_A$: pairs (3,7) BC, (5,7) AC, (6,7) AB)

> $D_A$ $=AB+BC+CA,$ $D_B$ $=A\oplus C,$ $D_C$ $=A\odot B$

**With JK flip-flops** (same table with JK excitation): $J_A=BC$, $K_A=B'C'$; $J_B=A\oplus C$, $K_B=A\odot C$; $J_C=A\odot B$, $K_C=A\oplus B$.

4. Circuit: 3 FFs with common clock, a majority circuit for $D_A$, XOR for $D_B$, XNOR for $D_C$.
5. All 8 states are used, so there are no unused states (always self-starting).

### Q14. Draw ASM chart for JK flip-flop

<img src="images/lst/u5_asm_jk_flipflop.png" alt="ASM chart of JK flip-flop" width="380">

*Fig: ASM chart of JK flip-flop*

1. A JK flip-flop has **two states**: $S_0$ (Q = 0) and $S_1$ (Q = 1). Each is a **state box** with output Q written inside (Moore type).
2. **In $S_0$** (Q = 0): a **decision box** tests J.
   - J = 0 (JK = 00 or 01): stay in $S_0$.
   - J = 1 (JK = 10 or 11): go to $S_1$. K does not matter.
3. **In $S_1$** (Q = 1): a decision box tests K.
   - K = 0 (JK = 00 or 10): stay in $S_1$.
   - K = 1 (JK = 01 or 11): go to $S_0$. J does not matter.
4. Each ASM block = one state box + its decision box = one clock period.
5. This matches the excitation table: 0 → 1 needs J = 1, K = X; 1 → 0 needs J = X, K = 1.
6. No conditional box is needed because the output depends only on the state.

### Q15. Write short notes on ASM charts

<img src="images/lst/u5_asm_symbols.png" alt="ASM chart symbols" width="380">

*Fig: ASM chart symbols*

**ASM (Algorithmic State Machine) chart:** a special flowchart used to describe the **sequence of operations and the timing** of a digital system (its control unit).

**Three elements:**

1. **State box (rectangle):** one state. State name on the top left, binary code on the top right. Register operations and **Moore outputs** are written inside.
2. **Decision box (diamond):** tests an input or condition; has two exits, 1 (true) and 0 (false).
3. **Conditional box (oval / rounded rectangle):** **Mealy outputs** or operations that happen only when a condition is true. It always comes after a decision box.

**ASM block:**

4. One state box with all the decision and conditional boxes connected to it.
5. It has **one entrance** and one or more exits; **one ASM block = one state = one clock period**.
6. Rules: every input combination must lead to exactly one exit path; no feedback loop inside a block.

**Uses and points:**

7. A digital system = **control logic** + **datapath**. The ASM chart describes the control logic.

<img src="images/lst/u5_control_datapath.png" alt="Control logic and datapath" width="380">

*Fig: Control logic and datapath*

8. **ASM chart vs flowchart:** a flowchart shows only the order of steps; an ASM chart also shows the **clock timing** (all operations of a block happen in the same clock).
9. It is easy to convert an ASM chart into a state diagram, state table and then a circuit or HDL code.

<img src="images/lst/u5_asm_chart_mealy_example.png" alt="ASM chart for a Mealy state diagram" width="380">

*Fig: ASM chart for a Mealy state diagram*

<img src="images/lst/u5_asm_3bit_counter.png" alt="ASM chart of 3-bit binary counter" width="380">

*Fig: ASM chart of a 3-bit binary counter (8 state boxes, no decision box)*

### Unit 5 - Concepts in short

#### State assignment example
| PS | NS X = 0 | NS X = 1 | Z X = 0 | Z X = 1 |
|---|---|---|---|---|
| a | b | c | 0 | 0 |
| b | d | e | 0 | 0 |
| c | e | d | 0 | 0 |
| d | a | a | 0 | 1 |
| e | a | a | 1 | 0 |

1. Random codes (a = 000, b = 001, c = 010, d = 011, e = 100) need about 12 gates.
2. By the rules, b–c and d–e are adjacent: a = 000, b = 001, c = 011, d = 101, e = 111.
3. Then $D_A=A'C$, $D_B=A'B'X+A'BX'$, $D_C=A'$, $Z=ABX'+AB'X$: only 7 gates.

#### Same table with D, T, SR, JK flip-flops
| AB | NS X = 0 | NS X = 1 | Y X = 0 | Y X = 1 |
|---|---|---|---|---|
| 00 | 00 | 10 | 0 | 1 |
| 01 | 11 | 00 | 0 | 0 |
| 10 | 10 | 01 | 1 | 0 |
| 11 | 00 | 10 | 1 | 0 |

1. **D:** $D_A=A\oplus B\oplus X$, $D_B=A'BX'+AB'X$.
2. **T:** $T_A=B\oplus X$, $T_B=AB+AX+BX$.
3. **SR:** $S_A=A'BX'+A'B'X$, $R_A=ABX'+AB'X$, $S_B=AB'X$, $R_B=AB+BX$.
4. **JK:** $J_A=K_A=B\oplus X$, $J_B=AX$, $K_B=A+X$.
5. Output in all cases: $Y=AX'+A'B'X$.

#### Simple state reduction (row matching)
If two rows have the same next states and the same outputs, they are equivalent: remove one and replace it by the other everywhere. Ex: rows c (c, d / 0, 1) and e (c, d / 0, 1) are equal, so e is replaced by c.

#### More sequence detectors
1. **Mealy 110 (JK):** a = start, b = "1", c = "11"; c on 1 stays in c. $J_A=BX$, $K_A=X'$, $J_B=A'X$, $K_B=1$, $Y=AX'$.
2. **Moore 1101 (D):** 5 states a to e (3 FFs). $D_A=BCX$, $D_B=BC'+B'CX+AX$, $D_C=A'B'C'X+BC'X'$, $Y=A$.
3. Rule: n-bit sequence → Mealy n states, Moore n + 1 states. In overlapping, after detection go to the state of the longest matching suffix.

```verilog
module seq101(input clk, rst, X, output Z);
  reg [1:0] state;
  parameter A = 2'b00, B = 2'b01, C = 2'b10;
  assign Z = (state == C) & X;
  always @(posedge clk or posedge rst)
    if (rst) state <= A;
    else
      case (state)
        A: state <= X ? B : A;
        B: state <= X ? B : C;
        C: state <= X ? B : A;
        default: state <= A;
      endcase
endmodule
```

(Mealy 101 detector in Verilog.)

#### Sequence generator methods
1. **Direct logic:** output from one FF; FFs: $\max(\text{1s},\text{0s})\le2^{n-1}$. Ex: 1101011 → 5 ≤ $2^{n-1}$ → n = 4.
2. **Indirect logic:** mod-N counter + combinational circuit. Ex: $f_1$ = 10011000 with mod-8 counter ABC → $f_1=B'C'+A'BC$.
3. **Shift register:** shift register + feedback logic giving the next bit (Q12).

#### Symmetric functions
**Def:** A function is **symmetric** if it does not change when its variables are interchanged; its value depends only on the **number of 1s** in the input.

> $S_{a_1,a_2,\dots}(x_1,\dots,x_n)$ $=1$ when the number of 1s is $a_1$ or $a_2$ or ...

1. Test: group minterms by the number of 1s; each group must be fully present or fully absent.
2. Ex: Σ(0,1,2,4,7) = $S_{0,1,3}(x,y,z)$. Full adder: $S=S_{1,3}$, $C_{out}=S_{2,3}$.
3. $S_A+S_B=S_{A\cup B}$, $S_A\cdot S_B=S_{A\cap B}$, complement = remaining a-numbers.
4. Σ(0,2,3,4,5,7) is symmetric in x, y, z': $S_{1,2}(x,y,z')$.

<img src="images/lst/u5_symmetric_network.png" alt="Contact network of symmetric function" width="380">

*Fig: Contact network for $S_{1,2}(x_1,x_2,x_3)$*

### Unit 5 - 2 mark answers
1. **FSM?** Sequential circuit with a finite number of states, transitions and outputs.
2. **State diagram?** Graph of states (circles) and transitions (arrows with input/output).
3. **State table?** Table of present state, next state and output.
4. **State assignment?** Giving binary codes to the states.
5. **Mealy vs Moore output?** Present state and input / present state only.
6. **States for n-bit sequence detector?** Mealy n, Moore n + 1.
7. **Equivalent states?** Same outputs and equivalent next states for every input.
8. **Why state reduction?** Fewer states → fewer flip-flops and gates.
9. **Number of FFs for m states?** Smallest n with $2^n\ge m$.
10. **Overlapping sequence detection?** The last bits of one sequence are used as the start of the next.
11. **FFs to generate 110011 (direct logic)?** 3, since $4\le2^{n-1}$.
12. **ASM chart?** Flowchart of a digital algorithm that also shows timing.
13. **Three boxes of ASM chart?** State box, decision box, conditional box.
14. **ASM block?** One state box with its decision and conditional boxes; one clock period.
15. **Conditional box?** Shows Mealy outputs; it follows a decision box.
16. **Self-starting circuit?** Unused states return to the main sequence.
17. **Symmetric function?** Function unchanged by interchanging variables; depends only on number of 1s.

