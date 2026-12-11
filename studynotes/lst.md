# Logic and Switching Theory (PC304CS) — Exam-Ready Notes

> B.E. CSE Sem-3 · Text: Mano & Kime, *Logic and Computer Design Fundamentals* (class notes also call it **DE**)
> **Legend:** **bold** = must-write keywords · 🔍 = google it for the diagram · ★ = repeated in question bank + previous paper / unit-test list
> *Supp.* = standard textbook point added because the scanned notes were unreadable or silent on it.

## Unit 3 — Combinational Logic Design

### Combinational circuits
**Def (notes):** A **combinational logic circuit** is a digital circuit whose **outputs at any instant of time depend on the inputs present at that instant only** (no memory, no feedback).
- Any digital circuit is either **combinational** or **sequential**; block diagram = **'n' inputs → combinational logic circuit → 'm' outputs**.
- **Logic gates** are the building blocks of combinational logic circuits.
- Examples: **half adder, half subtractor, full adder, full subtractor, parallel adder, multiplexer, demultiplexer, decoder, encoder, comparator**.
- **Sequential logic circuit (notes):** a digital circuit whose outputs depend **not only on the present inputs but also on the previous outputs**; needs **gates and flip-flops** (e.g. serial adder, shift registers, counters).

### Design hierarchy & top-down design
**Def:** **Design hierarchy** breaks a big circuit into smaller reusable **blocks (modules)**.
- **Top-down (notes):** a very **high-level description of the entire system** is specified (e.g. in an HDL), then **refined and partitioned into lower-level descriptions**; **bottom-up:** build small blocks first and combine them.
- Example: **4-bit ripple adder → full adder → half adder → gates**.

### CAD, HDLs, logic synthesis
**Def:** **CAD** (Computer-Aided Design) tools automate design: **schematic capture, HDL, simulation, synthesis**.
- **HDL (notes):** a language that **describes the hardware of digital systems in a textual form**; it resembles a programming language but represents **extensive parallel operations** (traditional languages are mostly serial). Used as an **alternative to schematics** (structural description) and as a **documentation language**.
- **Two IEEE-standard HDLs:** **VHDL** (VHSIC HDL, from the US Dept. of Defense) and **Verilog HDL** (Cadence, later OVI).
- Verilog: the **module** is the building block — declared with **`module`**, ended with **`endmodule`** (no semicolon after it); ports `input`, `output`, `wire`; `//` comment; names are case-sensitive. Notes' three styles: **gate-level** (`and(Y, A, B);`), **data flow** (`assign Y = A & B;`), **behavioral** (`always @ (A or B) …`). Delay: `#` with `` `timescale 1ns/100ps ``.
- **Two applications of HDL processing: simulation and synthesis.**
- **Logic simulation (notes):** a **simulator interprets the HDL description** and produces a readable output, such as a **timing diagram**, that predicts how the hardware will behave **before it is fabricated**; it detects functional errors without building the circuit. The stimulus that tests the design is called a **test bench**.
- **Logic synthesis** converts HDL into an optimized **gate-level netlist** (**translation → optimization → technology mapping**) (Supp.).

### Analysis procedure
**Def:** Given a circuit, find its **Boolean functions / truth table**.
- **Label gate outputs** → write each function level by level → **substitute** to get the outputs → form the **truth table** / verify by **logic simulation**.

### Design procedure
**Def:** Going from a word specification to a logic diagram.
- Find the **inputs & outputs** → **truth table** → simplify with a **K-map** → **logic diagram** → **verify**.
- **Code converters (notes):** logic circuits whose **inputs are bit patterns representing numbers in one code** and whose **outputs are the corresponding representations in a different code** — binary-to-Gray, Gray-to-binary, binary-to-BCD, BCD-to-Excess-3, Excess-3-to-BCD.
- **4-bit binary to Gray (notes):** $G_3 = B_3$, $G_2 = B_3\oplus B_2$, $G_1 = B_2\oplus B_1$, $G_0 = B_1\oplus B_0$.

<img src="images/lst/u3_binary_to_gray.png" alt="Binary to Gray Code Converter" width="380">

*Fig: Binary to Gray Code Converter*

<img src="images/lst/u3_gray_to_binary.png" alt="Gray to Binary Code Converter" width="380">

*Fig: Gray to Binary Code Converter*


**Example — BCD to Excess-3 code converter:**
1. Inputs ABCD (BCD 0–9); outputs wxyz = input + 3; 1010–1111 are don't-cares.

| Dec | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| ABCD | 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 |
| wxyz | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 | 1010 | 1011 | 1100 |

2. Draw four 4-variable K-maps with X at 10–15.
3. $z = D'$; $y = CD + C'D' = (C \oplus D)'$.
4. $x = B'C + B'D + BC'D'$; $w = A + BC + BD$.
5. Check one row: 0101 → w = BD = 1, x = 0, y = 0, z = 0 ⇒ 1000 ✔.

### Decoders
**Def (notes):** A **decoder** is a **combinational circuit that converts binary information from 'n' input lines to a maximum of 'm' ($\le 2^n$) output lines**; for each possible input combination **only one output line is activated**.
- A decoder provides the **$2^n$ minterms** of n input variables ⇒ any combinational circuit with n inputs and m outputs = **n-to-$2^n$ line decoder + m OR gates**.
- **Applications:** binary-to-octal conversion, BCD-to-decimal conversion, **memory address decoder**.
- **2-to-4 line decoder** (inputs x, y): $Y_0 = x'y'$, $Y_1 = x'y$, $Y_2 = xy'$, $Y_3 = xy$. **Active-low output** decoder: one output is **low** for each input combination and all others are **high**.

<img src="images/lst/u3_decoder_2to4.png" alt="2-to-4 Line Decoder" width="380">

*Fig: 2-to-4 Line Decoder*

<img src="images/lst/u3_decoder_2to4_enable.png" alt="2-to-4 Decoder with Enable" width="380">

*Fig: 2-to-4 Decoder with Enable*

- The **enable** input allows **expansion**: 3-to-8 from two 2-to-4; 4-to-16 from two 3-to-8 or five 2-to-4.

<img src="images/lst/u3_decoder_3to8.png" alt="3-to-8 Line Decoder" width="380">

*Fig: 3-to-8 Line Decoder*

<img src="images/lst/u3_decoder_3to8_from_2to4.png" alt="3-to-8 Decoder using two 2-to-4 Decoders" width="380">

*Fig: 3-to-8 Decoder using two 2-to-4 Decoders*

- **BCD-to-7-segment decoder:** a 7-segment display (LED segments a–g) shows decimal numerals 0–9 (calculators, watches); 4 BCD inputs ABCD, 7 outputs a–g, 1010–1111 as don't-cares. (🔍 search: BCD to seven segment decoder K-map)

<img src="images/lst/u3_bcd_7segment_block.png" alt="BCD to 7-Segment Decoder — Block Diagram" width="380">

*Fig: BCD to 7-Segment Decoder — Block Diagram*

<img src="images/lst/u3_bcd_7segment_logic.png" alt="BCD to 7-Segment Decoder — Logic Circuit" width="380">

*Fig: BCD to 7-Segment Decoder — Logic Circuit*


**Example — full adder with a 3-to-8 decoder (decoder + OR gates implement any function):**
1. A, B, Cin drive the decoder inputs; its outputs $D_0..D_7$ are the minterms.
2. $S = \Sigma(1,2,4,7)$ ⇒ S = OR of $D_1, D_2, D_4, D_7$; $C_{out} = \Sigma(3,5,6,7)$ ⇒ Cout = OR of $D_3, D_5, D_6, D_7$.
3. Hardware: one 3-to-8 decoder + two 4-input OR gates.

<img src="images/lst/u3_full_adder_using_decoder.png" alt="Full Adder using 3-to-8 Decoder" width="380">

*Fig: Full Adder using 3-to-8 Decoder*


### Encoders
**Def (notes):** An **encoder** is a digital circuit with **m ($\le 2^n$) input lines and n output lines**; the **output lines generate the binary code corresponding to the input value** (inverse of a decoder).
- **8-to-3 encoder (octal-to-binary):** it is **assumed that only one input has a value of 1 at any given time**; $Y_0 = D_1+D_3+D_5+D_7$, $Y_1 = D_2+D_3+D_6+D_7$, $Y_2 = D_4+D_5+D_6+D_7$.

<img src="images/lst/u3_octal_to_binary_encoder.png" alt="Octal-to-Binary (8-to-3) Encoder" width="380">

*Fig: Octal-to-Binary (8-to-3) Encoder*

- **Decimal-to-BCD encoder:** 10 input lines (one per decimal digit) and 4 outputs giving the BCD code of the input that is 1.
- **Priority encoder (notes):** if **two or more inputs are equal to 1 at the same time, the input having the highest priority takes precedence**.
- **4-to-2 line priority encoder** ($D_3$ highest): $Y_1 = D_2 + D_3$, $Y_0 = D_3 + D_1D_2'$, **V (valid output indicator)** $= D_0+D_1+D_2+D_3$ (V = 0 ⇒ no input active, outputs X).

<img src="images/lst/u3_priority_encoder_4to2.png" alt="4-to-2 Priority Encoder — Logic Circuit" width="380">

*Fig: 4-to-2 Priority Encoder — Logic Circuit*


### Multiplexers (and demux)
**Def (notes):** A **multiplexer** is a **combinational circuit that selects binary information from one of many input lines and directs it to a single output line**; the selection is **controlled by a set of selection lines**.
- **$2^n$ input lines, n selection lines, 1 output line** ⇒ named a **$2^n \times 1$ multiplexer**; also called a **data selector** (it selects one of many inputs and steers it to the output).
- 4×1 (4 inputs, 2 select lines): $Y = S_1'S_0'I_0 + S_1'S_0I_1 + S_1S_0'I_2 + S_1S_0I_3$.

<img src="images/lst/u3_mux_4x1.png" alt="4×1 Multiplexer" width="380">

*Fig: 4×1 Multiplexer*

<img src="images/lst/u3_mux_8x1.png" alt="8×1 Multiplexer" width="380">

*Fig: 8×1 Multiplexer*

- **Function on a MUX:** an n-variable function on a $2^{n-1}\times1$ MUX — n−1 variables drive the selects; each data input is 0, 1, A or A′ of the remaining variable (notes also show gates, e.g. XNOR on a 4×1 MUX with inputs 1, 0, 0, 1).

**Example ★ (notes) — $F(A,B,C,D) = \Sigma m(0,1,3,4,8,9,15)$ on an 8×1 MUX (selects B C D, A as input):**
1. 4-variable function ⇒ use $2^{4-1}\times1 = 8\times1$ MUX. Draw the **implementation table**: columns $I_0..I_7$, row A′ holds $m_0..m_7$, row A holds $m_8..m_{15}$; circle the minterms of F.
2. Rule per column: both circled → 1; neither → 0; only the A′-row one → A′; only the A-row one → A.

| Input | $I_0$ | $I_1$ | $I_2$ | $I_3$ | $I_4$ | $I_5$ | $I_6$ | $I_7$ |
|---|---|---|---|---|---|---|---|---|
| A′ row | **0** | **1** | 2 | **3** | **4** | 5 | 6 | 7 |
| A row | **8** | **9** | 10 | 11 | 12 | 13 | 14 | **15** |
| Connect | 1 | 1 | 0 | A′ | A′ | 0 | 0 | A |

3. Connect B, C, D to $S_2S_1S_0$; tie the data inputs as in the last row (A′ via an inverter).

<img src="images/lst/u3_mux_function_example.png" alt="F = Σm(0,1,3,4,8,9,15) using an 8×1 MUX" width="380">

*Fig: F = Σm(0,1,3,4,8,9,15) using an 8×1 MUX*


**Demultiplexer (notes):** a **combinational circuit that takes input from a single input line and transmits it to one of several output lines**; the output line is **controlled by the selection lines**. **$2^n$ outputs, n selection lines, 1 input** ⇒ **$1\times2^n$ demultiplexer**; also called a **data distributor**. **Decoder with enable = demux.**

<img src="images/lst/u3_demux_1x4.png" alt="1×4 Demultiplexer" width="380">

*Fig: 1×4 Demultiplexer*

<img src="images/lst/u3_demux_1x8.png" alt="1×8 Demultiplexer" width="380">

*Fig: 1×8 Demultiplexer*


### Binary adders
**Def (notes):** A **half adder** is a combinational logic circuit that **can add two one-bit numbers and produces two outputs, sum and carry**. A **full adder** is a combinational logic circuit which **adds two bits along with a carry bit, i.e. it adds three bits and produces outputs sum and carry**.
- **HA:** $S = A\overline{B} + \overline{A}B = A\oplus B$, $C_o = AB$ (HA with NAND only = 5 NANDs; with NOR only = 5 NORs).

<img src="images/lst/u3_half_adder.png" alt="Half Adder" width="380">

*Fig: Half Adder*

<img src="images/lst/u3_half_adder_nand.png" alt="Half Adder using NAND Gates only" width="380">

*Fig: Half Adder using NAND Gates only*

- **Drawback of half adder:** in the second and higher columns, the **two bits plus the carry from the previous column** must be added — not possible with a half adder, so a **full adder** is used.
- **FA:** $S = A\oplus B\oplus C_{in}$, $C_{out} = AB+AC_{in}+BC_{in}$; **FA = 2 HA + OR**; NAND-only = **9 gates**.

<img src="images/lst/u3_full_adder.png" alt="Full Adder — Logic Circuit" width="380">

*Fig: Full Adder — Logic Circuit*

<img src="images/lst/u3_full_adder_two_half_adders.png" alt="Full Adder using Two Half Adders" width="380">

*Fig: Full Adder using Two Half Adders*

<img src="images/lst/u3_full_adder_nand.png" alt="Full Adder using NAND Gates only (9 gates)" width="380">

*Fig: Full Adder using NAND Gates only (9 gates)*

<img src="images/lst/u3_full_adder_nor.png" alt="Full Adder using NOR Gates only" width="380">

*Fig: Full Adder using NOR Gates only*

- FA derivation: S = Σ(1,2,4,7) is a K-map **checkerboard** ⇒ 3-input XOR; Cout = Σ(3,5,6,7) has pairs (6,7) = AB, (5,7) = $AC_{in}$, (3,7) = $BC_{in}$.
- **FA on 4×1 MUXes** (selects A, B): S inputs = $C, C', C', C$; Cout inputs = $0, C, C, 1$.
- **Parallel adder (notes):** a digital circuit that **adds two binary numbers at a time and produces sum and carry**; a 4-bit parallel adder is built by **cascading 4 full adders**; the **carry-out of each FA is the carry-in of the next** ⇒ also known as the **ripple carry adder**. Two 4-bit parallel adders cascade to an 8-bit adder.

<img src="images/lst/u3_ripple_carry_adder_4bit.png" alt="4-bit Parallel (Ripple-Carry) Adder" width="380">

*Fig: 4-bit Parallel (Ripple-Carry) Adder*

- **Look-ahead carry adder (notes):** in a parallel adder the speed is governed by the **time for the carries to propagate (ripple) through all stages**; in a look-ahead carry adder the **carry-in bits for all stages are generated simultaneously** by examining all input bits, using **carry propagate $P_i = A_i\oplus B_i$** and **carry generate $G_i = A_iB_i$**: $C_i = G_i + P_iC_{i-1}$, $S_i = P_i\oplus C_{i-1}$ ($C_{-1}$ = input carry). (🔍 search: 4-bit carry look ahead adder)

<img src="images/lst/u3_carry_lookahead_generator.png" alt="Look-Ahead Carry Generator Circuit" width="380">

*Fig: Look-Ahead Carry Generator Circuit*

<img src="images/lst/u3_carry_lookahead_adder.png" alt="4-bit Adder with Look-Ahead Carry" width="380">

*Fig: 4-bit Adder with Look-Ahead Carry*


### Binary subtraction
**Def (notes):** A **half subtractor** is a combinational logic circuit that **subtracts one bit (B) from one bit (A) and produces outputs difference (d) and borrow (b)**. A **full subtractor** **subtracts three 1-bit numbers A, B and $b_i$ (minuend, subtrahend and borrow) and produces outputs difference (d) and borrow ($b_o$)**.
- **Half subtractor:** $d = A\oplus B$, $b = \overline{A}B$; **full subtractor:** $d = A\oplus B\oplus b_i$, $b_o = \overline{A}B + \overline{A}b_i + Bb_i$.

<img src="images/lst/u3_half_subtractor.png" alt="Half Subtractor" width="380">

*Fig: Half Subtractor*

<img src="images/lst/u3_full_subtractor.png" alt="Full Subtractor — Logic Circuit" width="380">

*Fig: Full Subtractor — Logic Circuit*

<img src="images/lst/u3_full_subtractor_two_half_subtractors.png" alt="Full Subtractor using Two Half Subtractors" width="380">

*Fig: Full Subtractor using Two Half Subtractors*

- Subtraction by addition: $A - B = A + (-B) = A + (\text{2's complement of } B) = A + (\text{1's complement of } B + 1)$.
- **4-bit 2's complement parallel adder/subtractor (notes):** an **EX-OR gate with each full adder**, controlled by the signal $\overline{A}/S$. **$\overline{A}/S = 0$ → adder** (XOR outputs = B bits, carry-in = 0, $S = A + B$); **$\overline{A}/S = 1$ → subtractor** (XOR outputs = complemented B bits, carry-in = 1 ⇒ 2's complement of B, $D = A - B$). The **final carry ($C_3$) is neglected**. (Supp.: **overflow** $V = C_n \oplus C_{n-1}$.) (🔍 search: 4-bit adder subtractor circuit)

<img src="images/lst/u3_adder_subtractor_4bit.png" alt="4-bit Binary Adder-Subtractor" width="380">

*Fig: 4-bit Binary Adder-Subtractor*


**Example ★ — full subtractor ($A - B - b_i$):**

| A B $b_i$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| d | 0 | 1 | 1 | 0 | 1 | 0 | 0 | 1 |
| $b_o$ | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

- d = Σ(1,2,4,7) = checkerboard ⇒ $A\oplus B\oplus b_i$; $b_o$ = Σ(1,2,3,7): pairs (1,3) = $A'b_i$, (2,3) = $A'B$, (3,7) = $Bb_i$ ⇒ $b_o = A'B + A'b_i + Bb_i$.

### Binary multipliers
**Def:** Multiplication uses **AND gates** for the partial products and **adders** to sum them.
- **2×2:** $C_0 = A_0B_0$, $C_1 = A_0B_1 \oplus A_1B_0$, with two HAs for $C_1$–$C_3$.
- **J × K bits:** **J·K AND gates** and **(J−1) K-bit adders** give a **(J+K)-bit** product. (🔍 search: 2-bit by 2-bit binary multiplier)

#### 2-mark quick hits
- **Combinational vs sequential?** → Outputs depend on the present inputs only vs on the present inputs **and previous outputs** (memory needed).
- **HDL?** → A language that describes the hardware of digital systems in a textual form (VHDL, Verilog).
- **Logic synthesis?** → Automatic conversion of HDL into an optimized gate netlist.
- **Logic simulation?** → The simulator interprets the HDL description and produces a timing diagram predicting the hardware's behaviour; the stimulus is the **test bench**.
- **Why look-ahead carry?** → Carry-in bits of all stages are generated simultaneously, removing the ripple delay.
- **Data selector / data distributor?** → Multiplexer / demultiplexer.
- **Decoder vs demux?** → A demux is a decoder whose enable acts as the data input.

## Unit 4 — Sequential Circuits

### Definitions
**Def (notes):** A **sequential logic circuit** is a digital circuit **whose outputs depend on the present inputs and the past outputs**; it = **combinational circuit + memory elements (latches & flip-flops)** with feedback. The stored binary information **defines the state** of the circuit.
- Inputs to the combinational logic: **external inputs** (not controlled by the circuit) and **internal inputs** (a function of the previous output state). Secondary inputs = state variables; secondary outputs = excitations for the storage elements.
- **Asynchronous sequential circuits:** **no clock**; the internal state changes **when the input changes**; memory = un-clocked FFs or time-delay elements.
- **Synchronous sequential circuits:** the state of the memory elements is **synchronized by the clock signal** (only +ve or only −ve edges).
- **Clock signal:** a **periodic signal**; ON time = OFF time ⇒ square wave. **Triggering:** **pulse (level) triggering** (+ve / −ve) and **edge triggering** (+ve / −ve).

| Combinational | Sequential |
|---|---|
| Outputs depend on present inputs only | Also on past history of inputs |
| Memory unit not required | Memory unit required |
| Faster, easy to design | Slower, complex to design |
| Parallel adder; adders, MUX, decoders | Serial adder; FFs, registers, counters |

### Latches
**Def (notes):** A **latch** is a sequential logic circuit which **stores 1 bit of information based on the triggering inputs at that instant**; in a latch the inputs are **asynchronous** (no clock). Latches are **level-sensitive**; flip-flops that do not use a clock pulse are referred to as latches.
- **1-bit memory cell (notes):** a logic circuit which **stores one bit of information** — **two inverters connected back to back** store the true value (Q) and the complement value (Q′).
- **SR latch:** 2 cross-coupled NOR (or NAND) gates, inputs S (set) and R (reset), outputs Q, Q′; it is the basic building block of all flip-flops.

<img src="images/lst/u4_sr_latch_nand.png" alt="SR Latch using NAND Gates" width="380">

*Fig: SR Latch using NAND Gates*

<img src="images/lst/u4_sr_latch_nor.png" alt="SR Latch using NOR Gates" width="380">

*Fig: SR Latch using NOR Gates*

- **SR latch:** S = 1, R = 0 → $Q_{n+1}=1$ (set); S = 0, R = 1 → 0 (reset); S = R = 0 → $Q_n$ (no change); **S = R = 1 → undetermined (not valid)**.
- **Gated SR latch:** the output changes with the change in input **only when enable E = 1**; E = 0 → $Q_n$ (no change). **D latch (notes):** a sequential logic circuit **whose output at any instant changes with the change in input D**: $Q_{n+1} = D$ — the output is the same as the input **with the delay of the latch**; **gated D latch** responds only when E = 1. (🔍 search: gated SR latch NAND gates)

<img src="images/lst/u4_gated_sr_latch_nand.png" alt="Gated SR Latch using NAND Gates" width="380">

*Fig: Gated SR Latch using NAND Gates*

<img src="images/lst/u4_gated_sr_latch_and_nor.png" alt="Gated SR Latch using AND & NOR Gates" width="380">

*Fig: Gated SR Latch using AND & NOR Gates*

<img src="images/lst/u4_gated_d_latch_nand.png" alt="Gated D Latch using NAND Gates" width="380">

*Fig: Gated D Latch using NAND Gates*

<img src="images/lst/u4_gated_d_latch_and_nor.png" alt="Gated D Latch using AND & NOR Gates" width="380">

*Fig: Gated D Latch using AND & NOR Gates*


### Flip-flops
**Def (notes):** A **flip-flop** is a sequential logic circuit **in which the output changes with the inputs in synchronous with the clock signal**; its inputs are **synchronous** — the output changes only when the clock signal is present (the clock acts as the **trigger input**). It is a **1-bit memory element** with **two stable states** used to store binary data.
- **Triggering:** **level trigger** (+ve level: output changes while the clock is HIGH; −ve level: while LOW) and **edge trigger** (+ve / −ve edge).
- **JK FF:** an **improved version of the SR FF** in which the **undefined state of SR is eliminated by providing feedback**. **T FF:** single-input version of JK (**J and K connected together**); named **Toggle** FF because it complements its state. **D FF:** also called **data / delay** FF.

<img src="images/lst/u4_sr_flipflop.png" alt="SR Flip-Flop — Symbol and NAND Logic Diagram" width="380">

*Fig: SR Flip-Flop — Symbol and NAND Logic Diagram*

<img src="images/lst/u4_jk_flipflop.png" alt="JK Flip-Flop — Symbol and NAND Logic Diagram" width="380">

*Fig: JK Flip-Flop — Symbol and NAND Logic Diagram*

<img src="images/lst/u4_jk_timing.png" alt="JK Flip-Flop — Timing Diagram" width="380">

*Fig: JK Flip-Flop — Timing Diagram*

<img src="images/lst/u4_d_flipflop.png" alt="D Flip-Flop — Symbol and Logic Diagram" width="380">

*Fig: D Flip-Flop — Symbol and Logic Diagram*

<img src="images/lst/u4_t_flipflop.png" alt="T Flip-Flop — Symbol and NAND Logic Diagram" width="380">

*Fig: T Flip-Flop — Symbol and NAND Logic Diagram*

- Notation in the notes: $Q_n$ = present state, $Q_{n+1}$ = next state (written $Q^+$ below).

| S | R | $Q^+$ | | J | K | $Q^+$ |
|---|---|---|---|---|---|---|
| 0 | 0 | Q (hold) | | 0 | 0 | Q (hold) |
| 0 | 1 | 0 | | 0 | 1 | 0 |
| 1 | 0 | 1 | | 1 | 0 | 1 |
| 1 | 1 | invalid | | 1 | 1 | Q′ (toggle) |

| D | $Q^+$ | | T | $Q^+$ |
|---|---|---|---|---|
| 0 | 0 | | 0 | Q |
| 1 | 1 | | 1 | Q′ |

**Characteristic equations (notes' form):** **SR** $Q_{n+1} = S + Q_nR'$ ($SR=0$) · **D** $Q_{n+1} = D$ · **JK** $Q_{n+1} = JQ_n' + K'Q_n$ · **T** $Q_{n+1} = TQ_n' + T'Q_n = T\oplus Q_n$.

**Excitation tables**

| Q → $Q^+$ | S R | J K | D | T |
|---|---|---|---|---|
| 0 → 0 | 0 X | 0 X | 0 | 0 |
| 0 → 1 | 1 0 | 1 X | 1 | 1 |
| 1 → 0 | 0 1 | X 1 | 0 | 1 |
| 1 → 1 | X 0 | X 0 | 1 | 0 |

- **Characteristic table** = next state $Q_{n+1}$ for given inputs and $Q_n$; **excitation table (notes):** for a given combination of **present state $Q_n$ and next state $Q_{n+1}$**, it tells the **inputs required**.
- **Race-around condition (notes):** in a JK FF with **J = K = 1**, if the clock stays high for a longer time, the output **keeps on toggling** (Q = 0 → 1 → 0 … after every **Δt**, the propagation delay of the gates); at the end of the clock pulse **Q is uncertain**. It occurs because the **inputs change during the clock pulse due to the feedback path**; it exists when $t_p \ge \Delta t$.

<img src="images/lst/u4_race_around.png" alt="Race-Around Condition (J = K = 1)" width="380">

*Fig: Race-Around Condition (J = K = 1)*

- **Avoiding it:** keep the clock pulse width $t_p < \Delta t$ (or make the FF delay greater than the pulse) — not practical (delays are in ns, slows the system); the **most practical way is the master-slave mode**.
- **Master-slave JK (pulse-triggered):** **two JK FFs connected in series** — one **master**, one **slave**; master outputs drive the slave inputs and **slave outputs are fed back to the master inputs**; the clock goes directly to the master and through an **inverter (NOT gate)** to the slave ⇒ master is **positive-level triggered**, slave **negative-level triggered**; the output changes only once per clock ⇒ **eliminates race-around**. (🔍 search: master slave JK flip flop NAND)

<img src="images/lst/u4_master_slave_jk_block.png" alt="Master-Slave JK Flip-Flop — Block Diagram" width="380">

*Fig: Master-Slave JK Flip-Flop — Block Diagram*

<img src="images/lst/u4_master_slave_jk_circuit.png" alt="Master-Slave JK Flip-Flop — NAND Logic Diagram" width="380">

*Fig: Master-Slave JK Flip-Flop — NAND Logic Diagram*

<img src="images/lst/u4_master_slave_jk_timing.png" alt="Master-Slave JK Flip-Flop — Timing Diagram" width="380">

*Fig: Master-Slave JK Flip-Flop — Timing Diagram*

- **Timing parameters:** **setup time** $t_{setup}$ (data stable *before* the triggering edge), **hold time** $t_{hold}$ (data stable *after* the edge), **propagation delay** $t_{PLH}$ (to the LOW→HIGH 50 % output point) and $t_{PHL}$ (HIGH→LOW).
- **Applications of FFs (notes):** **memory (storage) element** (parallel / serial data storage); **data transfer & conversions** (serial-to-parallel, parallel-to-serial); **delay element**; **frequency division** (a single FF divides the input frequency by 2); **basic building block of counters and registers**. **Preset / clear** = direct asynchronous set/reset.

### FF conversion
**Def (notes):** The **required flip-flop** is constructed using the **source (available) flip-flop** plus gates. Steps:
1. Draw the **truth table** of the conversion — the **characteristic table of the required FF** and the **excitation table of the source FF**.
2. Draw **K-maps** in terms of the required FF inputs (and $Q_n$) and obtain the **excitation functions for the source FF inputs**.
3. Construct the **logic diagram** according to the functions obtained.

| Required ← using | Result (notes) |
|---|---|
| D using SR | $S = D,\ R = D'$ |
| JK using SR | $S = JQ_n',\ R = KQ_n$ |
| T using SR | $S = TQ_n',\ R = TQ_n$ |
| T using JK | $J = K = T$ |
| D using JK | $J = D,\ K = D'$ |
| T using D | $D = T\oplus Q_n$ |
| D using T | $T = D\oplus Q_n$ |
| SR using JK | $J = S,\ K = R$ |
| SR using D | $D = S + R'Q_n$ |

**Example ★ — convert JK to SR:**

| S R Q | 000 | 001 | 010 | 011 | 100 | 101 | 11– |
|---|---|---|---|---|---|---|---|
| $Q^+$ | 0 | 1 | 0 | 0 | 1 | 1 | invalid |
| J K | 0X | X0 | 0X | X1 | 1X | X0 | XX |

- K-map J: 1 at 100, 0 at 000 and 010 ⇒ **J = S**; K-map K: 1 at 011, 0 at 001 and 101 ⇒ **K = R** (connect S → J, R → K).

### Sequential circuit analysis
**Def:** Finding the **state table / state diagram** of a given clocked circuit.
- **FF input & output equations** → **next-state equations** (via characteristic equations) → **state table** → **state diagram**.

**Example ★ — $D_A = AX+BX$, $D_B = A'X$, $Y=(A+B)X'$:**
1. With D FFs, $A^+ = D_A$ and $B^+ = D_B$; evaluate every present state AB for X = 0 and X = 1:

| AB | X=0: $A^+B^+$ / Y | X=1: $A^+B^+$ / Y |
|---|---|---|
| 00 | 00 / 0 | 01 / 0 |
| 01 | 00 / 1 | 11 / 0 |
| 10 | 00 / 1 | 10 / 0 |
| 11 | 00 / 1 | 10 / 0 |

2. State diagram in words: on X = 1 the path is 00 → 01 → 11 → 10 → 10 (output 0); on X = 0 every state returns to 00 with Y = 1 (Y = 0 from 00).

### Sequential circuit design (SR, D, T, JK)
**Def:** Going from a specification to a circuit using the FF **excitation tables**.
1. **State diagram** → **state table**.
2. Choose the number of FFs ($2^n \ge$ states) and do the **state assignment**.
3. Write the **excitation** columns for the chosen FF (SR / D / T / JK).
4. **K-map** each FF input and the output (unused states = X).
5. Draw the logic diagram; check it is **self-starting**.

### Registers & shift registers
**Def (notes):** A **register** is a group of FFs sharing a **common clock**, each storing one bit — an **n-bit register** has n FFs; the simplest uses only **D FFs** (no gates), with a common **clear** to reset to all 0s.
- **Buffer register:** simplest register; on the clock edge the stored word becomes the input word, $Q_4Q_3Q_2Q_1 = X_4X_3X_2X_1$ (**Q = X**).
- **Shift register:** shifts bits **left** (extreme left bit lost) or **right** (extreme right bit lost); operations: shift left, shift right, **parallel load**, **no change/hold**. **4 types:** **SISO, SIPO, PISO, PIPO** (PE = parallel-enable AND gates); also rotate left/right.

<img src="images/lst/u4_siso.png" alt="Serial-In Serial-Out (SISO) Shift Register" width="380">

*Fig: Serial-In Serial-Out (SISO) Shift Register*

<img src="images/lst/u4_sipo.png" alt="Serial-In Parallel-Out (SIPO) Shift Register" width="380">

*Fig: Serial-In Parallel-Out (SIPO) Shift Register*

<img src="images/lst/u4_piso.png" alt="Parallel-In Serial-Out (PISO) Shift Register" width="380">

*Fig: Parallel-In Serial-Out (PISO) Shift Register*

<img src="images/lst/u4_pipo.png" alt="Parallel-In Parallel-Out (PIPO) Shift Register" width="380">

*Fig: Parallel-In Parallel-Out (PIPO) Shift Register*

- **Bidirectional shift register:** mode **M = 1 → right shift**, **M = 0 → left shift** (AND-OR gates select). Left shift = **×2** (11 → 110: 3 → 6), right shift = **÷2**.

<img src="images/lst/u4_bidirectional_shift_register.png" alt="Bidirectional Shift Register" width="380">

*Fig: Bidirectional Shift Register*

- **Universal shift register:** shifts both ways **and** parallel load — four D FFs, each fed by a **4×1 MUX**: $S_1S_0$ = **00 no change, 01 shift right, 10 shift left, 11 parallel load**.

<img src="images/lst/u4_universal_shift_register.png" alt="4-bit Universal Shift Register (4×1 MUX)" width="380">

*Fig: 4-bit Universal Shift Register (4×1 MUX)*

- **Applications:** **time delay** $\Delta t = N\times\frac{1}{f_c}$ (SISO, N stages); **serial→parallel** (SIPO), **parallel→serial** (PISO); **ring counter** ($Q_0$ fed back to serial input; n states); **twisted-ring / Johnson / Moebius counter** ($\overline{Q_0}$ fed back; **2n states**); **sequence generator**. (🔍 search: 4-bit universal shift register 4x1 mux)
- **Timing example:** a 4-bit shift-right register (serial in → $Q_3 → Q_2 → Q_1 → Q_0$), cleared to 0000, with 1011 entered LSB first (1, 1, 0, 1): CLK1 = 1000, CLK2 = 1100, CLK3 = 0110, CLK4 = 1011 → the word is stored after **4 clocks** (read in parallel = SIPO); 4 more clocks shift it out serially (SISO).

### Synchronous binary counters
**Counter (notes):** counters are used to **count the number of clock pulses**; every clock pulse is represented by a **unique output sequence**; used to measure **time and frequency**. They are **sequential circuits which change their pre-defined states with the help of clock pulses**, constructed with **flip-flops and logic gates**.
- **Two types:** **1. Asynchronous (ripple) counter** — the external clock is applied **only to the first FF**; the output of the 1st FF acts as the clock for the 2nd, and so on. **2. Synchronous counter** — **all FFs are triggered simultaneously** by the external clock. **Two modes:** up counter and down counter.
- **Mod (modulo) number:** the **number of states a counter owns**; n FFs give at most $2^n$ states (3-bit = mod-8); a mod-n counter is also a **divide-by-n counter**.

| Synchronous | Asynchronous |
|---|---|
| Common clock to all FFs | Clock to the 1st FF only |
| Faster; less propagation delay | Slower; high propagation delay |
| No decoding errors | Produces decoding errors |
| Also called **parallel counter** | Also called **serial counter** |
| Complex design; any count sequence | Easy design; fixed up/down sequence |
| e.g. ring, Johnson counter | e.g. ripple up, ripple down counter |

**Def (synchronous):** All FFs share **one clock**; logic on the FF inputs sets the count sequence.

<img src="images/lst/u4_ring_counter.png" alt="4-bit Ring Counter" width="380">

*Fig: 4-bit Ring Counter*

<img src="images/lst/u4_ring_counter_timing.png" alt="Ring Counter — Timing Diagram" width="380">

*Fig: Ring Counter — Timing Diagram*

<img src="images/lst/u4_johnson_counter.png" alt="4-bit Johnson (Twisted-Ring) Counter" width="380">

*Fig: 4-bit Johnson (Twisted-Ring) Counter*

<img src="images/lst/u4_johnson_counter_timing.png" alt="Johnson Counter — Timing Diagram" width="380">

*Fig: Johnson Counter — Timing Diagram*

- **Up counter (T/JK):** $T_0=1$, $T_1=Q_0$, $T_i = Q_0Q_1\cdots Q_{i-1}$.

<img src="images/lst/u4_sync_up_counter_3bit.png" alt="3-bit Synchronous Up Counter (JK)" width="380">

*Fig: 3-bit Synchronous Up Counter (JK)*

- **Mod-8 up counter with D** ★: $D_0 = Q_0'$, $D_1 = Q_1\oplus Q_0$, $D_2 = Q_2\oplus Q_1Q_0$.
- **Mod-N** (5, 10, 12): $2^n \ge N$, unused states = X; **BCD counter = mod-10**. (🔍 search: 3-bit synchronous counter JK)

<img src="images/lst/u4_mod10_sync_counter.png" alt="Mod-10 (BCD) Synchronous Counter" width="380">

*Fig: Mod-10 (BCD) Synchronous Counter*

<img src="images/lst/u4_mod10_sync_timing.png" alt="Mod-10 Synchronous Counter — Timing Diagram" width="380">

*Fig: Mod-10 Synchronous Counter — Timing Diagram*


**Example ★ — mod-6 counter (0 → 5) with JK FFs:**

| $Q_2Q_1Q_0$ | Next | $J_2K_2$ | $J_1K_1$ | $J_0K_0$ |
|---|---|---|---|---|
| 000 | 001 | 0X | 0X | 1X |
| 001 | 010 | 0X | 1X | X1 |
| 010 | 011 | 0X | X0 | 1X |
| 011 | 100 | 1X | X1 | X1 |
| 100 | 101 | X0 | 0X | 1X |
| 101 | 000 | X1 | 0X | X1 |

- Unused states 110 and 111 = X. The K-maps give $J_0 = K_0 = 1$; $J_1 = Q_2'Q_0$, $K_1 = Q_0$; $J_2 = Q_1Q_0$, $K_2 = Q_0$.
- **Self-starting** check: 110 → 111 → 000 ✔.

### Ripple (asynchronous) counter
**Def:** The clock drives only the **LSB FF**; each FF's output clocks the next one (FFs in **toggle mode**).

<img src="images/lst/u4_ripple_counter_2bit.png" alt="2-bit Ripple (Asynchronous) Counter" width="380">

*Fig: 2-bit Ripple (Asynchronous) Counter*

<img src="images/lst/u4_ripple_up_counter_3bit.png" alt="3-bit Ripple (Asynchronous) Up Counter" width="380">

*Fig: 3-bit Ripple (Asynchronous) Up Counter*

- n FFs give **mod-$2^n$** (2-bit = **divide-by-4 / mod-4 ripple counter**); Q → next clock gives an **up** counter, Q′ gives a **down** counter; for **mod-N**, a NAND detects N and **clears** the FFs.

<img src="images/lst/u4_mod6_async_counter.png" alt="Mod-6 Asynchronous Counter" width="380">

*Fig: Mod-6 Asynchronous Counter*

- **Asynchronous up/down counter (notes):** a **mode control input M** selects up or down counting; a small combinational circuit (AND-OR) passes Q or Q′ to the next FF's clock.

<img src="images/lst/u4_async_up_down_counter.png" alt="3-bit Asynchronous Up/Down Counter" width="380">

*Fig: 3-bit Asynchronous Up/Down Counter*

- **Cumulative delay** $n\,t_{pd}$ makes it slower than a synchronous counter, but it needs less logic. (🔍 search: 4-bit ripple counter JK)
- **Timing example (3-bit, negative-edge, J = K = 1):** $Q_0$ toggles on every clock ↓, $Q_1$ on every ↓ of $Q_0$, $Q_2$ on every ↓ of $Q_1$ → count 000 … 111 → 000; $Q_0, Q_1, Q_2$ run at f/2, f/4, f/8 (**frequency divider**). Going 011 → 100 passes briefly through 010 and 000 (**ripple glitch**, delay $3t_{pd}$).

<img src="images/lst/u4_ripple_up_counter_3bit_timing.png" alt="3-bit Ripple Up Counter — Timing Diagram" width="380">

*Fig: 3-bit Ripple Up Counter — Timing Diagram*


#### 2-mark quick hits
- **Latch vs FF?** → Latch: inputs asynchronous, level-sensitive (no clock); FF: inputs synchronous, output changes only with the clock signal.
- **Counter?** → A sequential circuit that counts clock pulses, changing its pre-defined states with each clock pulse.
- **Mod number?** → The number of states a counter owns (mod-n = divide-by-n).
- **Characteristic equation of JK?** → $Q^+ = JQ' + K'Q$.
- **JK excitation for 1→0?** → J = X, K = 1.
- **JK to D?** → J = D, K = D′.
- **States in a 4-bit Johnson counter?** → 8.
- **Condition for race-around?** → J = K = 1 and $t_p \ge \Delta t$.
- **Universal shift register modes ($S_1S_0$)?** → 00 no change, 01 shift right, 10 shift left, 11 parallel load.

## Unit 5 — Design of Sequential Circuits (FSM)

### Basic design steps (synchronous sequential circuits — notes' 8 steps)
**Synchronous (clocked) sequential circuits (notes):** **clocked FFs are used as memory elements** and change their individual states **in synchronism**; the change of state occurs **at the transition of the clock signal**. They are represented by **2 models — Moore circuit and Mealy circuit**.
**FSM (notes):** sequential circuits are also called **Finite State Machines (FSM)** — the **functional behaviour of the circuit can be represented using a finite number of states**, so it is called an FSM.
1. First obtain the **state table** from the given circuit information such as the **state diagram, timing diagram**.
2. The **number of states may be reduced** by the **state reduction technique** (if the circuit can be characterised by input-output relationships independent of the number of states).
3. **Assign binary values** to each state (**state assignment**).
4. Find the **number of FFs** ($2^m \ge$ states) and give each a letter symbol.
5. **Choose the type of FF**.
6. From the state table derive the **circuit excitation and output tables**.
7. Using the **K-map** (or any other simplification method), derive the **circuit output functions** and **FF input functions**.
8. Draw the **logic diagram**.

### State diagram, state table, state assignment
- **State diagram (notes):** a **pictorial representation of the behaviour of a sequential circuit**; a state is represented by a **circle** and the transition between states by a **directed line** connecting the circles; a directed line connecting a circle with itself means **next state = present state**.
- **Mealy diagram:** directed lines labelled with **two binary numbers, input/output** (e.g. 1/0) — output depends on present state and input. **Moore diagram:** directed lines labelled with **only one binary number — the input** that causes the transition; the **output is written within the circle, below the present state** (e.g. a/0) — output depends only on the present state.
- **State table (notes):** the state-diagram information **translated into tabular form**; it represents the **relationship between input, output and FF states**. **3 sections** — **present state** (before applying the clock pulse), **next state** (after applying the clock pulse) and **output**; next-state and output sections have **2 columns, X = 0 and X = 1**.
- **State assignment:** replace letters by **binary codes** so the FF input functions need **minimum gates**. **Rule 1:** states with the **same next state** for a given input should get **adjacent** codes. **Rule 2:** states that are **next states of the same state** should get adjacent codes. (Notes' example: random codes → 12 gates / 31 inputs; codes by rules 1 & 2 → 7 gates / 18 inputs.)
- **Choice of FF:** **D FF** is most straightforward (next state = D input); SR, JK, T need the excitation tables.

### Worked design example (notes) — same state diagram with D, T, SR, JK FFs
State table (one input X, one output Y, FFs A, B):

| AB | NS X=0 | NS X=1 | Y X=0 | Y X=1 |
|---|---|---|---|---|
| 00 | 00 | 10 | 0 | 1 |
| 01 | 11 | 00 | 0 | 0 |
| 10 | 10 | 01 | 1 | 0 |
| 11 | 00 | 10 | 1 | 0 |

- No equivalent states ⇒ no reduction; 4 states ⇒ **2 FFs**.
- **D FFs:** $D_A = A'B'X + A'BX' + ABX + AB'X'$ (notes leave it unsimplified; it equals $A\oplus B\oplus X$), $D_B = A'BX' + AB'X$.
- **T FFs:** $T_A = BX' + B'X$, $T_B = AB + BX + AX$.
- **RS FFs:** $R_A = ABX' + AB'X$, $S_A = A'BX' + A'B'X$, $R_B = AB + BX$, $S_B = AB'X$.
- **JK FFs:** $J_A = K_A = BX' + B'X$, $J_B = AX$, $K_B = A + X$. Output in every case: **$Y = AX' + A'B'X$** (D, T, JK verified).

**Analysis example (notes) — one T FF:** $Z = \alpha Q$, $T = \alpha Q + \alpha'Q'$ ⇒ $Q^+ = T\oplus Q$ ⇒ Q = 0: α = 0 → 1, α = 1 → 0 (Z = 0, 0); Q = 1: α = 0 → 1, α = 1 → 0 (Z = 0, 1). So $Q^+ = \alpha'$.

### Moore & Mealy models
**Def (notes):** **Moore circuit:** the output **depends only on the present state of the flip-flops** (not on the input). **Mealy circuit:** the output **depends on both the present state of the FFs and on the input(s)**.

<img src="images/lst/u5_moore_model_block.png" alt="Moore Model — Block Diagram" width="380">

*Fig: Moore Model — Block Diagram*

<img src="images/lst/u5_moore_model_output_decoder.png" alt="Moore Model with Output Decoder — Block Diagram" width="380">

*Fig: Moore Model with Output Decoder — Block Diagram*

<img src="images/lst/u5_mealy_model_block.png" alt="Mealy Model — Block Diagram" width="380">

*Fig: Mealy Model — Block Diagram*


| Moore | Mealy |
|---|---|
| Z = f(state) | Z = f(state, input) |
| Output inside the state (S/Z) | Output on the arcs (X/Z) |
| Usually more states | Fewer states |
| Output changes only at the clock | Can glitch with the input |

(🔍 search: Mealy vs Moore state diagram)

<img src="images/lst/u5_mealy_state_diagram.png" alt="Mealy Circuit — State Diagram" width="380">

*Fig: Mealy Circuit — State Diagram*

<img src="images/lst/u5_moore_state_diagram.png" alt="Moore Circuit — State Diagram" width="380">

*Fig: Moore Circuit — State Diagram*


### State minimization (state reduction)
**Def (notes):** Two present states are **equivalent** if, for **both** input combinations (X = 0 and X = 1), they give **exactly the same output and the same next state**; one of them is removed and replaced by the other — this **reduces circuit design and cost**.

**Example (notes) — Step 1 state table → Step 2 find equivalent states → Step 3 reduced table/diagram:**

| PS | NS X=0 | NS X=1 | Out X=0 | Out X=1 |
|---|---|---|---|---|
| a | b | c | 0 | 0 |
| b | d | e | 1 | 0 |
| c | c | d | 0 | 1 |
| d | a | d | 0 | 0 |
| e | c | d | 0 | 1 |

- Rows **c and e** are identical (next states c, d; outputs 0, 1) ⇒ **c ≡ e**; remove e and replace it by c (b's X = 1 entry becomes c).
- Reduced table (4 states): a: b, c / 0, 0 · b: d, **c** / 1, 0 · c: c, d / 0, 1 · d: a, d / 0, 0.
- When rows are not identical but depend on each other (as in the paper question below), use the **partition method** (Supp. — textbook method, not shown in the notes):

**Method steps (partition):**
1. $P_0$: group the states with **identical outputs**.
2. Note the **group** of each state's next state for every input.
3. Split groups whose members go to different groups.
4. Repeat until $P_k = P_{k+1}$.
5. Each final group becomes one state.

**Example ★ (previous paper Q7b, partition method):**

| PS | NS x=0 | NS x=1 | z x=0 | z x=1 |
|---|---|---|---|---|
| A | A | B | 0 | 0 |
| B | D | C | 0 | 1 |
| C | F | E | 0 | 0 |
| D | D | F | 0 | 0 |
| E | B | G | 0 | 0 |
| F | G | C | 0 | 1 |
| G | A | F | 0 | 0 |

- $P_0$ = {A,C,D,E,G}{B,F} → $P_1$ = {A,D,G}{C,E}{B,F} → $P_2$ = {A,D,G}{C}{E}{B,F} = $P_3$.
- Result: **4 states** — A (= A, D, G), B (= B, F), C, E:

| PS | NS x=0 | NS x=1 | z x=0 | z x=1 |
|---|---|---|---|---|
| A | A | B | 0 | 0 |
| B | A | C | 0 | 1 |
| C | B | E | 0 | 0 |
| E | B | A | 0 | 0 |

### FSM for sequence detection
**Def:** A **sequence detector** outputs 1 when a given bit pattern appears in the serial input (**overlapping** or non-overlapping).

**Method steps (Moore/Mealy detector):**
1. Make one state per **prefix matched** — notes: in a **Mealy** design the number of states **= number of bits** in the sequence; **Moore** needs one extra state whose output is 1.
2. Draw the 0/1 arcs; on a mismatch, go to the **longest matching prefix**.
3. Build the state table and assign codes.
4. Write the **excitation table** (D/JK) and solve the **K-maps**.
5. Draw the logic diagram.

**Example (notes) — Mealy 101 detector (overlapping), states a, b, c:**

<img src="images/lst/u5_mealy_101_detector.png" alt="Mealy 101 Sequence Detector (overlapping) — State Diagram" width="380">

*Fig: Mealy 101 Sequence Detector (overlapping) — State Diagram*


| PS | NS X=0 | NS X=1 | Z X=0 | Z X=1 |
|---|---|---|---|---|
| a | a | b | 0 | 0 |
| b | c | b | 0 | 0 |
| c | a | b | 0 | 1 |

- 3 states ⇒ 2 FFs; a = 00, b = 01, c = 10 (11 unused = X); D FFs ⇒ **$A^+ = BX'$, $B^+ = X$, $Z = AX$**.
- e.g. X = 0011011100101011 → Z = 0000010000001010 (overlap allowed).

**Example (notes) — Moore 101 detector, states a/0, b/0, c/0, d/1:**

<img src="images/lst/u5_moore_101_detector.png" alt="Moore 101 Sequence Detector — State Diagram" width="380">

*Fig: Moore 101 Sequence Detector — State Diagram*


| PS | NS X=0 | NS X=1 | Z |
|---|---|---|---|
| a | a | b | 0 |
| b | c | b | 0 |
| c | a | d | 0 |
| d | c | b | 1 |

- a = 00, b = 01, c = 10, d = 11 ⇒ $B^+ = X$, $Z = AB$, and **$A^+ = BX' + AB'X$**.
- ⚠ The notes' K-map gives $A^+ = X'(A\oplus B)$; that does **not** match their own state table (it sends c on X = 1 to 01 instead of d = 11). Verified correct form: $A^+ = BX' + AB'X$.
- Trace: x = 10101101 → Z (after each clock) = 00101001 ✔.

**Example (notes) — Mealy 110 with JK FFs** (a = 00, b = 01, c = 10): notes' result $J_A = XB,\ K_A = 1,\ J_B = X,\ K_B = 1,\ Y = X'A$.
- ⚠ The notes send c on input 1 back to b; for overlapping detection "11" + 1 should **stay in c** (otherwise 1110 is missed). Corrected design: c on 1 → c ⇒ $J_A = XB,\ K_A = X',\ J_B = XA',\ K_B = 1,\ Y = X'A$ (verified).
- Notes also solve a **Moore 1101** detector with 5 states a–e (e/1), a = 000 … e = 100, D FFs.

**Example ★ — Mealy 1001** (paper question; S1 = "1", S2 = "10", S3 = "100"):

| PS | x=0 | x=1 |
|---|---|---|
| S0 | S0 / 0 | S1 / 0 |
| S1 | S2 / 0 | S1 / 0 |
| S2 | S3 / 0 | S1 / 0 |
| S3 | S0 / 0 | S1 / 1 |

- Assign S0 = 00, S1 = 01, S2 = 10, S3 = 11 (AB) and use D FFs ⇒ $D_A = x'(A\oplus B)$, $D_B = x + AB'$, $Z = ABx$.
- Trace (overlapping): x = 1001001 → Z = 0001001 ✔. (🔍 search: 1001 Mealy sequence detector D flip flop)


### FSM for sequence generation
**Def:** A **sequence (pulse) generator** produces a prescribed bit pattern repeatedly, in step with the clock.
- **Direct logic:** the output is taken **directly from an FF's Q (or Q′)** — usually the LSB (or the MSB, as in the 110011 example). List the sequence vertically as that FF's column and give the other FFs values so that **every state is unique**; if not possible, increase n.
- **Number of FFs:** count the 1s and 0s, take the maximum, and choose the smallest n with $\max(\#0s,\#1s) \le 2^{n-1}$ (e.g. 1101011: max(2, 5) = 5 ⇒ **n = 4**).
- ⚠ One page of the notes writes this as $\le 2^n - 1$, but that would give n = 3 for 1101011 while the notes' own answer is n = 4; $2^{n-1}$ (the other page of the notes) is the correct rule — a fixed output bit leaves only $2^{n-1}$ codes for each value.
- **Indirect logic:** any **counter (ripple or synchronous) with N states** + a **combinational decoder** gives the output; n FFs with $N \le 2^n$. Notes' example 10110 (N = 5): mod-5 ripple counter, $f = Q_2 + Q_3'Q_1'$.
- **Shift-register method:** feedback logic feeds the next bit in; increase n until all n-bit **states are distinct**.

**Example (notes) — pulse train 110011… using D FFs (direct logic):**
1. max(4 ones, 2 zeros) = 4 ≤ $2^{n-1}$ ⇒ **n = 3**; the output is taken at $Q_A$ (MSB).
2. States $Q_AQ_BQ_C$ = 111, 110, 001, 000, 100, 101 (7 → 6 → 1 → 0 → 4 → 5 → 7); 010, 011 are don't-cares.
3. D inputs = next state; K-maps ⇒ **$D_A = Q_B'Q_C' + Q_AQ_C$**, **$D_B = Q_AQ_C$**, **$D_C = Q_A(Q_BQ_C)'$**.
4. $Q_A$ then gives 1, 1, 0, 0, 1, 1, … ✔ (verified by simulation).
- ⚠ The notes print $D_A = Q_AQ_B' + Q_B'Q_C'$ and $D_C = Q_A$; those come from a mistake in the row for 111 (it should go to 110, not 011) and make the circuit go 7 → 3. Use the corrected equations above.

**Example ★ — generate 1011010110… with a shift register:**
1. The repeating part is **10110**, so the period N = 5.
2. Try n = 3: the 3-bit windows are 101, 011, 110, 101, 010 — 101 repeats with different next bits ⇒ not enough.
3. n = 4: windows $Q_1Q_2Q_3Q_4$ = 1011, 0110, 1101, 1010, 0101 (all distinct); the next bit fed in = 0, 1, 0, 1, 1.
4. K-map of D (the 11 unused states = X): 1s at 0110, 1010, 0101 ⇒ $D = Q_1' + Q_4' = (Q_1Q_4)'$ — a single NAND.
5. Shift left ($Q_1 \leftarrow Q_2 \leftarrow Q_3 \leftarrow Q_4 \leftarrow D$), preload 1011, and take the output at $Q_1$ ⇒ 1, 0, 1, 1, 0, 1, 0, 1, 1, 0 … ✔.

### ASM charts
**Def (notes):** An **Algorithmic State Machine (ASM) chart** is a flowchart of a **digital hardware algorithm**; it describes the **sequence of events** and the **timing relationship between states**.
- Information in a digital system is **data** (processed by the **datapath**: adders, decoders, MUX, counters, shift registers…) or **control** (command signals from the **control logic**, which receives **status conditions** back) ⇒ design = **datapath subsystem + control subsystem**.
- **3 basic elements:** **state box** (rectangle — state name at the left, FF code at the top right, register operations / Moore outputs inside, e.g. Z = 1); **decision box** (diamond — input condition, two exit paths 0/1); **conditional box** (oval — **Mealy outputs**, entered only from a decision-box exit path).

<img src="images/lst/u5_asm_symbols.png" alt="ASM Chart Symbols — State, Decision and Conditional Boxes" width="380">

*Fig: ASM Chart Symbols — State, Decision and Conditional Boxes*

- **ASM block** = one state box + all decision and conditional boxes on its exit path; **one entrance, any number of exit paths**; it describes the system during **one clock pulse** ⇒ **each block = one state**. A **link path** runs from entrance to exit.
- **Rules:** exactly **one exit path** for every valid input combination; **no internal feedback** inside a block; parallel paths may lead to the same exit. Mealy diagram → use conditional boxes; Moore diagram → outputs in the state boxes, no conditional boxes. (🔍 search: ASM chart state box decision box conditional box)

<img src="images/lst/u5_asm_chart_mealy_example.png" alt="ASM Chart for a Mealy State Diagram" width="380">

*Fig: ASM Chart for a Mealy State Diagram*


**Example ★ — ASM chart of a JK FF (in words):**
1. Two **state boxes**: $S_0$ (Q = 0) and $S_1$ (Q = 1), with the Moore output Q written inside.
2. Below $S_0$: a **decision box** on J — J = 0 → back to $S_0$; J = 1 → to $S_1$ (K does not matter).
3. Below $S_1$: a decision box on K — K = 0 → stay in $S_1$; K = 1 → to $S_0$.
4. Each state box with its decision box = one **ASM block** = one clock period; this reproduces JK hold/reset/set/toggle. (🔍 search: ASM chart JK flip flop)

### Symmetric functions & representation
**Def (notes):** A Boolean function is **symmetric** with respect to a set of variables if the function **remains unchanged under any permutation of those variables** (**totally symmetric** if unchanged for any permutation of all its variables). For a function given by minterms, **all minterms with the same number of 1s must either all be included or all be excluded**. It depends only on the **number of 1 inputs**: $S_{a_1,a_2,\dots}(x_1..x_n)$, where the $a_i$ are the **characteristic counts (characteristic numbers)**; the notes also write $S_n(a_1, a_2, \dots)$, e.g. carry $= S_3(2,3)$.
- **Test:** group the minterms by **weight** (number of 1s); each weight group must be wholly in or wholly out.
- **Full adder (notes: "prove the full adder function is symmetric"):** $S = S_{1,3}(A,B,C)$ (odd number of 1s), $C_{out} = S_{2,3}(A,B,C)$ (two or more 1s); both are unchanged when A, B, $C_{in}$ are permuted. ⚠ The typed Unit-5 notes write the sum as $S_3(1,2)$; it is 1 for **one or three** 1s, so the correct form is $S_{1,3}$.
- $S_A + S_B = S_{A\cup B}$, $S_A S_B = S_{A\cap B}$; n variables have $2^{n+1}$ symmetric functions.

**Example — is $F(x,y,z) = \Sigma(0,1,2,4,7)$ symmetric?**
1. Weights: $m_0$ → 0 ones (in); $m_1, m_2, m_4$ → 1 (all in); $m_3, m_5, m_6$ → 2 (none in); $m_7$ → 3 (in).
2. Every weight group is wholly in or wholly out ⇒ **symmetric**, $F = S_{0,1,3}(x,y,z)$.
3. Counter-example: $\Sigma(0,1,2,4,6,7)$ contains $m_6$ but not $m_3, m_5$ ⇒ **not symmetric**.

#### 2-mark quick hits
- **FSM?** → Sequential circuits are called finite state machines because their functional behaviour can be represented using a finite number of states.
- **Moore vs Mealy output?** → Depends only on the present state of the FFs vs on both the present state and the input(s).
- **State diagram / state table?** → Pictorial representation of a sequential circuit's behaviour / the same information in tabular form (present state, next state, output).
- **State assignment?** → Giving binary codes to the symbolic states.
- **Equivalent states?** → Same outputs and equivalent next states for every input.
- **ASM chart boxes?** → State box, decision box, conditional output box.
- **Rule 1 of state assignment?** → States with the same next state for a given input get adjacent codes.
- **Number of FFs for sequence 1101011?** → max(2, 5) = 5 ≤ $2^{n-1}$ ⇒ 4.

## Unit 1 — Digital Computers, Number Systems, Boolean Algebra

### Information representation
**Def:** A digital system represents information with **discrete values**, usually **0 and 1 (bits)**.
- **Analog** = continuous; **digital** = discrete (**HIGH = 1, LOW = 0**).
- **Bit**, **nibble (4 bits)**, **byte (8 bits)**, **word**; binary gives **noise immunity** with simple **two-state devices**.

### Computer structure
**Def:** A **digital computer** is a programmable digital system that processes binary information.
- Main parts: **CPU (datapath + control unit)**, **memory**, **I/O devices**, linked by a **bus**; support blocks **FPU, MMU, cache**.
- The **datapath** performs operations (ALU, registers); the **control unit** sequences them. (🔍 search: Mano Kime generic computer block diagram)

### Number systems & number ranges
**Def (notes):** The number system **with base (or radix) r** uses r symbols $0 \dots r-1$; it is a **positional (weighted) number system** — each digit has its own **value or weight expressed as a power of r**: $N = \sum a_i r^i$.
- **Binary** (base 2): the number system with base 2; symbols 0 and 1; the symbol 0 or 1 is called a **bit** instead of a binary digit; weights $2^i$ around the **binary point**, MSB ↔ LSB.
- **Octal** (base 8): eight symbols 0–7. **Decimal** (base 10): ten symbols 0–9. **Hexadecimal** (base 16): 16 distinct symbols 0–9, A–F.

**Signed number representations (as in the notes):**

| Representation | n-bit range | 4-bit range | Zeros |
|---|---|---|---|
| **Unsigned** | $0$ to $2^n-1$ | 0 to 15 | one |
| **Sign-magnitude** (MSB = sign) | $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ | −7 to +7 | two (+0, −0) — **ambiguous** |
| **1's complement** | $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ | −7 to +7 | two — **ambiguous** |
| **2's complement** | $-2^{n-1}$ to $+(2^{n-1}-1)$ | −8 to +7 | one — **unambiguous** |

- **MSB 0 = positive, 1 = negative**; **1's complement** = replace every 1 by 0 and 0 by 1; **2's complement** = 1's complement + 1; a result outside the range = **overflow**.
- **2's complement shortcut:** scan from the LSB, keep every bit up to and including the **first 1**, complement all the bits after it (e.g. 01100100 → 10011100).
- **Example (−17)₁₀**, 6 bits since $+17 = 010001$: sign-magnitude **110001**, 1's complement **101110**, 2's complement **101111**.
- 1's complement adds the **end-around carry** back; 2's complement **discards** the end carry.

**Example ★ — $(-69) + (+28)$ in 8 bits:**
1. $+69 = 01000101$, $+28 = 00011100$.
2. **2's complement:** $-69 = 10111010 + 1 = 10111011$.
3. Add: $10111011 + 00011100 = 11010111$; no end carry and MSB = 1 ⇒ negative.
4. Magnitude = 2's complement of $11010111$ = $00101001 = 41$ ⇒ **−41**.
5. **1's complement:** $-69 = 10111010$; $10111010 + 00011100 = 11010110$; no end-around carry ⇒ negative; 1's complement = $00101001$ ⇒ **−41**.
- Positive-result case: $69 - 28 = 01000101 + 11100100 = \mathbf{1}\,00101001$ → discard the carry ⇒ $+41$.

### Conversion between bases
**Def:** Integer part → **repeated division** by r (remainders read bottom-up); fraction → **repeated multiplication** by r (integer parts read top-down).
- Any base → decimal: **positional weights**; binary ↔ octal: group **3 bits**; binary ↔ hex: group **4 bits**.

**Example ★ — $(37.125)_{10}$ to bases 2, 8, 16:**
1. Integer ÷ 2: 37 → 18 r1, 18 → 9 r0, 9 → 4 r1, 4 → 2 r0, 2 → 1 r0, 1 → 0 r1 ⇒ read upward: **100101**.
2. Fraction × 2: 0.125 → 0.25 (0), 0.25 → 0.5 (0), 0.5 → 1.0 (1) ⇒ **.001** ⇒ $(100101.001)_2$.
3. Octal (group 3 bits): 100 101 . 001 = **$(45.1)_8$** (check: 37 ÷ 8 = 4 r5; 0.125 × 8 = 1.0).
4. Hex (group 4 bits): 0010 0101 . 0010 = **$(25.2)_{16}$** (check: 37 ÷ 16 = 2 r5; 0.125 × 16 = 2.0).

**Example ★ — find r: $(365)_r = (194)_{10}$:**
1. Expand with positional weights: $3r^2 + 6r + 5 = 194$.
2. $3r^2 + 6r - 189 = 0 \Rightarrow r^2 + 2r - 63 = 0$.
3. $(r + 9)(r - 7) = 0 \Rightarrow r = 7$ (r must be positive and greater than the largest digit, 6).
4. Check: $3(49) + 6(7) + 5 = 147 + 42 + 5 = 194$ ✔.

### BCD & BCD addition / subtraction
**Def:** **BCD (8421 code)** codes each decimal digit in **4 bits** (0000–1001); 1010–1111 are **invalid**.
- **Addition rule:** add in binary; if a digit sum is **> 9 or gives a carry**, **add 6 (0110)**.
- **Subtraction:** add the **9's / 10's complement** of the subtrahend; with 9's complement, add the end carry back (no carry ⇒ the result is negative).

**Example ★ — $694 + 835$ in BCD:**

| Digit | Binary sum | > 9? | Corrected | Digit, carry |
|---|---|---|---|---|
| Units | 0100 + 0101 = 1001 | No | 1001 | 9, 0 |
| Tens | 1001 + 0011 = 1100 | Yes | 1100 + 0110 = 1 0010 | 2, 1 |
| Hundreds | 0110 + 1000 + 1 = 1111 | Yes | 1111 + 0110 = 1 0101 | 5, 1 |
| Thousands | final carry | — | 0001 | 1 |

Result: $0001\ 0101\ 0010\ 1001 = 1529$ ✔.

### ASCII & parity bit
**Def:** **ASCII** (American Standard Code for Information Interchange) is a **7-bit code (128 characters)**: 94 printable + 34 control.
- 'A' = $41_{16}$, 'a' = $61_{16}$, '0' = $30_{16}$.
- The **parity bit** is an extra bit for **error detection**: **even parity** makes the total number of 1s even, **odd parity** makes it odd; it detects **single-bit errors** but cannot correct them.

### Binary logic & logic gates
**Def:** **Binary logic** uses two-valued variables with the operations **AND (·), OR (+), NOT (′)**, carried out on **Boolean operands (logical values 0 or 1)**; AND/OR need a minimum of two operands, NOT only one.
- **AND (notes):** result is logic 1 **only if all the operands are 1**. **OR:** result is logic 1 **if any one of the operands is 1**. **NOT:** **complements** the input variable.
- **Logic gate (notes):** a **logic circuit with one or more input signals but only one output signal**.
- **Boolean function (notes):** a **logical expression consisting of binary variables, the constants 0 and 1 and the operation symbols**, e.g. $Y = AB + C'$. **Truth table:** a **tabular representation of all outputs for all possible input combinations** ($2^n$ rows for n inputs).
- **Truth-table outputs for AB = 00, 01, 10, 11:** AND 0001 · OR 0111 · NAND 1110 · NOR 1000 · XOR 0110 · XNOR 1001. **EX-NOR (notes):** output is high if an **even number of its inputs are high**; EX-OR is high for an odd number.
- **NAND and NOR are universal gates**: either one alone can build any function.
- NAND-only: NOT = inputs tied; AND = NAND + NOT; OR = NAND with inverted inputs. (🔍 search: basic gates using NAND only)

<img src="images/lst/u1_universal_gates_nand.png" alt="Basic Gates using NAND only" width="380">

*Fig: Basic Gates using NAND only*

<img src="images/lst/u1_universal_gates_nor.png" alt="Basic Gates using NOR only" width="380">

*Fig: Basic Gates using NOR only*

- **XNOR = 5 NAND gates** (4 for XOR + 1 inverter); **propagation delay** = time from an input change to the output change. (🔍 search: XNOR using NAND gates only)

### Boolean algebra — basic identities

| Law | OR form | AND form |
|---|---|---|
| Identity / Null | $X+0=X$, $X+1=1$ | $X\cdot1=X$, $X\cdot0=0$ |
| Idempotent / Complement | $X+X=X$, $X+X'=1$ | $XX=X$, $XX'=0$ |
| Distributive | $X(Y+Z)=XY+XZ$ | $X+YZ=(X+Y)(X+Z)$ |
| Absorption / Simplif. | $X+XY=X$, $X+X'Y=X+Y$ | $X(X+Y)=X$, $X(X'+Y)=XY$ |
| **DeMorgan** | $(X+Y)'=X'Y'$ | $(XY)'=X'+Y'$ |
| **Consensus** | $XY+X'Z+YZ=XY+X'Z$ | dual |

- **Postulate (notes):** anything which is **not proved but assumed to be true**; the **theorems of Boolean algebra are derived from these postulates**. Postulates (set M): **1** closure of · and +; **2** identity $a\cdot1 = a$, $a + 0 = a$; **3** commutative $a\cdot b = b\cdot a$, $a+b = b+a$; **4** distributive $a(b+c) = ab+ac$, $a+bc = (a+b)(a+c)$; complement $a + a' = 1$, $a\cdot a' = 0$.
- **Duality principle:** swap **+ ↔ ·** and **0 ↔ 1**; the dual of a valid identity is also valid.
- DeMorgan is proved by **truth table**; the **dual of XOR** is $XY+X'Y'$, its complement.

### Algebraic manipulation
**Def:** Using the identities to reduce the number of **literals / terms**, which gives a cheaper circuit.

**Example ★ — prove $Y + X'Z + XY' = X + Y + Z$:**
1. Regroup: $(Y + XY') + X'Z$.
2. $Y + XY' = (Y + X)(Y + Y') = X + Y$ (**distributive**, $Y + Y' = 1$).
3. Expression $= X + Y + X'Z$.
4. $X + X'Z = X + Z$ (**simplification**, $X + X'Y = X + Y$).
5. Result $= X + Y + Z$ ✔.
- Also: $ABC + A'B + ABC' = AB(C + C') + A'B = AB + A'B = B(A + A') = B$.

### Complement of a function
**Def:** $F'$ is 1 wherever F is 0; find it with the **generalized DeMorgan** law (or take the dual and complement each literal).
- Minterm form: $F=\Sigma(0,3,6,7) \Rightarrow F'=\Sigma(1,2,4,5)$ (the missing minterms).

**Example ★ — $F = x'y + xyz'$; find $F'$ and show $F\cdot F' = 0$:**
1. Factor: $F = y(x' + xz') = y(x' + z')$ (simplification).
2. **DeMorgan:** $F' = y' + (x' + z')'$.
3. $(x' + z')' = xz$ ⇒ $F' = y' + xz$.
4. $F\cdot F' = y(x'+z')(y' + xz) = y(x'+z')\,xz = y(x'xz + xz'z) = 0$ ✔.

### Minterms, maxterms, SOP & POS
**Def:** A **minterm $m_i$** is an AND term containing every variable (it is 1 for one row); a **maxterm $M_i$** is an OR term containing every variable (it is 0 for one row); $M_i = m_i'$.
- **Canonical SOP** = $\Sigma m$; **canonical POS** = $\Pi M$; $\Sigma(\text{list}) = \Pi(\text{missing indices})$.
- **Expand** a missing variable with $(x+x')$ (SOP) or $xx'$ (POS); in a **standard** form, terms need not contain every variable.

**Example ★ — $F = xy + x'z$ in canonical SOP and POS:**
1. SOP: $xy(z + z') + x'z(y + y') = xyz + xyz' + x'yz + x'y'z$.
2. $= m_7 + m_6 + m_3 + m_1 = \Sigma(1,3,6,7)$.
3. POS: $xy + x'z = (xy + x')(xy + z) = (x' + y)(x + z)(y + z) = (x + z)(x' + y)$ (**consensus** drops $y + z$).
4. Expand: $(x + z + yy')(x' + y + zz') = (x+y+z)(x+y'+z)(x'+y+z)(x'+y+z')$.
5. $= M_0M_2M_4M_5 = \Pi(0,2,4,5)$ — exactly the minterms missing from the SOP ✔.

#### 2-mark quick hits
- **Radix?** → The base of a number system = the number of distinct symbols it uses (binary 2, octal 8, decimal 10, hex 16).
- **Logic gate?** → A logic circuit with one or more input signals but only one output signal.
- **Postulate?** → A statement not proved but assumed to be true; the theorems are derived from it.
- **Range of 8-bit 2's complement?** → −128 to +127.
- **BCD rule?** → If a digit sum is > 9 or produces a carry, add 0110.
- **Significance of the parity bit?** → Detects single-bit errors in transmission.
- **Universal gates?** → NAND and NOR — either one alone can realize any function.

## Unit 2 — Minimization, NAND/NOR, XOR

### K-map method
**Reduction of Boolean expressions (notes):** the simplified expression needs a **lesser number of gates** — this **decreases the complexity, size and cost** of the circuit, **removes redundancy** and **increases the speed**. Methods: **1. Boolean laws, 2. Karnaugh map (K-map), 3. Tabulation (Quine-McCluskey) method**.

**Def (notes):** A **Karnaugh map** contains boxes called **cells**; an n-variable map contains **$2^n$ cells** (2, 4, 8, 16 for 1–4 variables); **Gray code is used for the identification of cells**, so adjacent cells differ in one variable. The information in a **truth table or in SOP/POS form** is represented on the K-map.
- **Grouping (notes):** adjacent 1s/0s are grouped in **square or rectangular form**; group the **maximum number** of 1s/0s; groups are in the order **$2^0, 2^1, 2^2, 2^3, 2^4$**; groups may **wrap around**; a group of $2^k$ cells eliminates **k variables**.
- **Each group of 1s gives a product term of the minimized SOP; each group of 0s gives a sum term of the minimized POS.**
- A **don't-care (X)** is used as 1 only if it makes a bigger group.
- **5-variable map:** two 4-variable maps (A = 0, A = 1); the same cell in both maps is adjacent.

**Method steps (K-map):**
1. Draw the map and mark the 1s (and Xs).
2. Circle 1s that can join only one group (**essential PIs**).
3. Make the **largest** groups (overlap allowed).
4. Cover every 1 with the **minimum number of groups**.
5. Write one product term per group and OR them.

**Example ★ — $F(w,x,y,z) = \Sigma(0,1,2,3,7,8,10) + d(5,6,11,15)$, SOP and POS:**
1. Mark 1s at 0, 1, 2, 3, 7, 8, 10 and X at 5, 6, 11, 15.
2. Top-row quad (0,1,2,3) → $w'x'$.
3. Four-corner quad (0,2,8,10) → $x'z'$.
4. Cell 7 remains: quad (3,7,11,15) using X at 11, 15 → $yz$.
5. **SOP:** $F = w'x' + x'z' + yz$.
6. **POS:** 0s at 4, 9, 12, 13, 14; group them as $xz'$ (4,12,14 + X6) and $wz$ (9,13 + X11, X15) ⇒ $F' = xz' + wz$ ⇒ $F = (x' + z)(w' + z')$.

### Minimal functions & properties
**Def:** A **minimal function** is an SOP (or POS) with the fewest terms, then the fewest literals.
- **Prime implicant (PI)** = an implicant that cannot be enlarged (no literal can be removed).
- **Essential PI (EPI)** = a PI covering a minterm that **no other PI covers**; it must appear in the answer.
- Minimal SOP = all EPIs + the fewest extra PIs; a function may have **more than one minimal form**.

### Tabulation method (Quine-McCluskey)
**Def:** A tabular, **computer-friendly** minimization that combines minterms differing in one bit; it works for **any number of variables**.

**Method steps (QM, notes' step names):**
1. **Step 1 — grouping minterms according to the number of 1s** (write each in binary).
2. **Step 2 — combination of minterm groups of two:** combine terms of adjacent groups differing in **one bit** ('–'), tick them ✔.
3. **Step 3 — combination of minterm groups of four** (repeat); unticked terms = **prime implicants**.
4. **Prime implicant table:** minterms contained in **only one PI** make that PI an **essential prime implicant**.
5. Check whether the other minterms are contained in the EPIs; cover any remaining ones with the fewest PIs ⇒ minimised expression.

**Example ★ (previous paper) — $F(w,x,y,z) = \Sigma(2,3,7,9,11,13) + d(1,10,15)$:**
1. Groups by number of 1s (include the d's): G1 {1, 2} · G2 {3, 9, 10} · G3 {7, 11, 13} · G4 {15}.
2. Pairs: (1,3) (1,9) (2,3) (2,10) (3,7) (3,11) (9,11) (9,13) (10,11) (7,15) (11,15) (13,15) — all of them combine again in step 3.
3. Quads: (1,3,9,11) = –0–1 = $x'z$; (2,3,10,11) = –01– = $x'y$; (3,7,11,15) = ––11 = $yz$; (9,11,13,15) = 1––1 = $wz$ ⇒ 4 **PIs**.
4. **PI chart** (only the true minterms are columns):

| PI | 2 | 3 | 7 | 9 | 11 | 13 |
|---|---|---|---|---|---|---|
| $x'z$ | | ✗ | | ✗ | ✗ | |
| $x'y$ | ✗ | ✗ | | | ✗ | |
| $yz$ | | ✗ | ✗ | | ✗ | |
| $wz$ | | | | ✗ | ✗ | ✗ |

5. **EPIs:** $x'y$ (only cover of 2), $yz$ (only 7), $wz$ (only 13); together they cover all ⇒ $F = x'y + yz + wz$ ($x'z$ is not needed).

### NAND circuits & two-level implementation
**Def:** Any **SOP (AND-OR)** maps directly to a **NAND-NAND** two-level circuit.
- NAND = **AND-invert** = **invert-OR**; **complement** any single literal that feeds the second level.
- $F = AB + CD = ((AB)'(CD)')'$.

**Example ★ — $F = xy + x'y'$ with NAND only:**
1. The SOP is minimal (two AND terms + OR); make $x'$, $y'$ with two NANDs whose inputs are tied.
2. NAND-1 on $x, y$ gives $(xy)'$; NAND-2 on $x', y'$ gives $(x'y')'$.
3. Output NAND-3 on both: $((xy)'(x'y')')' = xy + x'y'$ (**DeMorgan**) ⇒ 5 NAND gates in total.

### Alternate gate symbols (from the notes)
- **AND** = OR with inverted inputs and inverted output (= **NOR with inverted inputs**); **OR** = **NAND with inverted inputs**.
- **NAND** = **invert-OR** (OR with bubbled inputs); **NOR** = **invert-AND** (AND with bubbled inputs).
- These equivalents (DeMorgan) are what make bubble-pushing work. (🔍 search: alternate logic gate symbols bubbled)

<img src="images/lst/u2_alternate_gate_symbols.png" alt="Alternate (Bubbled) Gate Symbols" width="380">

*Fig: Alternate (Bubbled) Gate Symbols*


### Multilevel NAND circuits
**Def:** Convert a multilevel AND-OR circuit to NAND by **bubble pushing**.
- Notes' 4-step method: **Step 1** draw the AND-OR circuit → **Step 2** AND → NAND, OR → invert-OR, insert inverters where a bubble is unmatched → **Step 3** replace every symbol by a NAND → **Step 4** realize inverters/complemented inputs with single-input NANDs.

<img src="images/lst/u2_nand_multilevel_steps.png" alt="AND-OR to NAND-NAND Conversion (Steps 1–3)" width="380">

*Fig: AND-OR to NAND-NAND Conversion (Steps 1–3)*

- Notes' examples: $F = AB + CD$ (3 NANDs); $F = xy' + x'y + z$; $F = A(CD + B) + BC'$; $F = (AB' + A'B)\,E\,(C + D')$.
- Replace AND with **AND-invert** and OR with **invert-OR**; two bubbles on a line cancel.
- Where a single bubble remains, insert a **NOT (1-input NAND)** or complement the literal. (🔍 search: multilevel NAND circuit Mano)

### NOR circuits
**Def:** Any **POS (OR-AND)** maps to a **NOR-NOR** circuit (NOR is the **dual** of NAND).
- NOR = **OR-invert** = **invert-AND**; $F = (A+B)(C+D) = ((A+B)' + (C+D)')'$.
- For an SOP, first get the POS (group the 0s). (🔍 search: implement function using NOR gates only)
- Notes' examples (same 4-step bubble method with NOR): $F = (A+B)(C+D)E$; $F = (AB' + A'B)\,E\,(C + D')$.

**Example ★ — $F = x'y + xy' + z$ with NOR only:**
1. F = 0 only where z = 0 and x = y (rows 000, 110) ⇒ $F' = x'y'z' + xyz'$.
2. DeMorgan ⇒ **POS** $F = (x + y + z)(x' + y' + z)$.
3. NOR-1 on $x, y, z$ gives $(x+y+z)'$; NOR-2 on $x', y', z$ gives $(x'+y'+z)'$ ($x', y'$ come from NOR inverters).
4. Output NOR of NOR-1 and NOR-2 = $(x+y+z)(x'+y'+z) = F$ ✔ (5 NOR gates).

### Exclusive-OR, odd function
**Def:** $X \oplus Y = XY' + X'Y$ — the output is 1 when the inputs **differ**; **XNOR** = $XY + X'Y'$ (**equivalence**).
- $X\oplus0=X$, $X\oplus1=X'$, $X\oplus X=0$; XOR is **commutative & associative**.
- **Odd function:** a multi-input XOR is 1 for an **odd number** of 1s ($\Sigma(1,2,4,7)$ for 3 variables); its complement is the **even function**.

### Parity generation & checking
**Def (notes):** A **parity bit** is an **extra bit included along with the binary information word in the MSB bit to detect the errors that occur during the transmission of information**.
- **Even parity bit:** a parity bit included such that the **total number of 1s in the information word along with the parity bit is even**. **Odd parity bit:** such that the total is **odd** — e.g. word 10001 → even **0**10001, odd **1**10001.
- **Even parity bit generator:** a logic circuit which **generates P = 1 if the information word consists of an odd number of 1s, otherwise P = 0** ⇒ for word ABCD, $P = A\oplus B\oplus C\oplus D$ (three XOR gates). **Odd parity bit generator:** **P = 1 if the word consists of an even number of 1s**, otherwise 0 ⇒ $P = (A\oplus B\oplus C\oplus D)'$.

<img src="images/lst/u2_even_parity_generator.png" alt="Even Parity Generator (4-bit)" width="380">

*Fig: Even Parity Generator (4-bit)*

<img src="images/lst/u2_odd_parity_generator.png" alt="Odd Parity Generator (4-bit)" width="380">

*Fig: Odd Parity Generator (4-bit)*

- **Even parity bit checker:** a logic circuit which **detects whether the information word along with the parity bit consists of an even number of 1s or not**; if not, it detects an **error, C = 1**, otherwise **no error, C = 0** ⇒ $C = P\oplus X\oplus Y\oplus Z$. **Odd parity bit checker:** same test for an **odd** number of 1s (XNOR form), C = 1 ⇒ error. (🔍 search: even parity generator XOR gates)

<img src="images/lst/u2_even_parity_checker.png" alt="Even Parity Checker" width="380">

*Fig: Even Parity Checker*


**Example ★ — 3-bit even-parity generator:**
1. P = 1 when the message has an odd number of 1s (rows 001, 010, 100, 111) ⇒ $P = \Sigma(1,2,4,7)$; the K-map is a **checkerboard**, so nothing groups.
2. $P = x'(y'z + yz') + x(y'z' + yz) = x'(y\oplus z) + x(y\oplus z)'$.
3. ⇒ $P = X \oplus Y \oplus Z$ (two 2-input XOR gates).

#### 2-mark quick hits
- **Why Gray order in a K-map?** → Adjacent cells differ by one bit, so groups eliminate variables.
- **Essential PI?** → A PI that alone covers some minterm; it must be in the minimal SOP.
- **Don't-care?** → An input combination that never occurs; it may be taken as 0 or 1.
- **Why QM over a K-map?** → It handles many variables and can be programmed.
- **NAND-NAND / NOR-NOR realize?** → SOP / POS forms.

## Important Questions (from question bank / previous papers)
*Sources: LST Question Bank, DE Question Bank U1–2, Unit Test-1 list, DE previous paper (Sep/Oct 2023). ★ = in the question bank **and** the previous paper / unit-test list.*

### Unit 3
- ★ Full adder with universal gates and with a 4×1 MUX · ★ BCD-to-7-segment decoder.
- HA/FA, half/full subtractor · ripple-carry & CLA · 4-bit 2's complementer · decoder expansion · priority encoder.
- Implement $\Sigma(0,1,3,4,8,9,15)$ with a MUX · decoder vs encoder vs MUX vs demux · hierarchy, simulation, synthesis · HDL for FA/decoder/MUX.

**Q. Explain the look-ahead carry adder.**

<img src="images/lst/u3_carry_lookahead_adder.png" alt="4-bit Adder with Look-Ahead Carry" width="380">

*Fig: 4-bit Adder with Look-Ahead Carry*

1. In a **parallel (ripple carry) adder**, the speed is governed by the **time required for the carries to propagate or ripple through all the stages**.
2. In a **look-ahead carry adder**, the **carry-in bits for all the stages are generated simultaneously** by examining all the input bits simultaneously.
3. It uses two functions of the full adder: **carry propagate $P_i = A_i\oplus B_i$** (propagates the carry from $C_{i-1}$ to $C_i$) and **carry generate $G_i = A_iB_i$** (a carry is generated when $A_i = B_i = 1$).
4. **$C_i = G_i + P_iC_{i-1}$**, **$S_i = P_i\oplus C_{i-1}$**; e.g. $C_0 = G_0 + P_0C_{-1}$, $C_1 = G_1 + P_1G_0 + P_1P_0C_{-1}$, $C_2 = G_2 + P_2G_1 + P_2P_1G_0 + P_2P_1P_0C_{-1}$.
5. The **look-ahead carry generator** (AND-OR, two-level) produces $C_0..C_3$ in parallel ⇒ much faster, but needs more hardware.

### Unit 4
- ★ Excitation tables of RS & T FFs (and characteristic equations of RS, JK, T, D) · ★ JK → SR + Verilog JK FF.
- ★ MOD-8 synchronous up counter with D FFs · mod-5, mod-10/BCD, mod-12, 0–5 counters.
- Combinational vs sequential · latch vs FF · race-around · JK → D · shift registers · sync vs async counters.

**Q. Explain the race-around condition and how to avoid it.**

<img src="images/lst/u4_race_around.png" alt="Race-Around Condition (J = K = 1)" width="380">

*Fig: Race-Around Condition (J = K = 1)*

1. It occurs in a **JK FF** when **J = K = 1** and the clock pulse stays high for a longer duration.
2. Starting from Q = 0, after a time **Δt** (propagation delay) Q becomes 1, after another Δt it returns to 0 — the output **keeps on toggling** while the clock is present, because the inputs change during the pulse through the **feedback path**.
3. At the end of the clock pulse **Q is uncertain** — this is the **race-around condition**; it exists when $t_p \ge \Delta t$.
4. It can be avoided by keeping **$t_p < \Delta t$** (clock pulse shorter than the FF delay), but this is impractical because the delay is only a few **nanoseconds**, and increasing the delay slows the system.
5. The **most practical method is the master-slave (MS) JK FF**: **two JK FFs in series**, master **positive-level triggered**, slave (clock via an **inverter**) **negative-level triggered**, so the output changes **only once per clock**.

### Unit 5
- ★ Mealy vs Moore · ★ Mealy 1001 detector · ★ state-table reduction · ★ shift-register generator for 10110… · ★ ASM chart for a JK FF.
- FSM terms · design steps · Moore/Mealy 101 detectors · analysis of $D_A=AX+BX$ · 110011 pulse train · 0,1,3,6,7,5,4,2 counter · ASM notes.

**Q. Explain the basic design steps of synchronous sequential circuits.**
1. First obtain the **state table** from the given circuit information such as the **state diagram / timing diagram**.
2. The number of states may be reduced by the **state reduction technique** (equivalent states).
3. **Assign binary values** to the states and find the **number of FFs** ($2^m \ge$ states), giving each a letter symbol.
4. **Choose the FF type** and derive the **circuit excitation and output tables**.
5. Simplify with **K-maps** to get the **FF input functions** and **output functions**, then draw the **logic diagram**.

> Self-added practice: symmetric-function tests, Moore 1001 detector, ring vs Johnson counters. The 2023 paper's PLD/FPGA/LUT questions belong to the **DE** syllabus, not LST, and are omitted.

### Unit 1
- ★ Convert $(37.125)_{10}$ to bases 2, 8, 16; $(52.4)_8$ to binary & decimal (101010.1, 42.5).
- ★ Find r: $(365)_r = (194)_{10}$ (r = 7) · ★ convert $(83.423)_{10}$, $(65.48)_{10}$ to binary.
- ★ DeMorgan's law with proof · ★ $F = xy + x'z$ in SOP & POS · ★ XNOR/AND/OR/NOT with NAND.
- BCD 694 + 835 · hex 59F + E46 (13E5) · parity bit · ASCII · $(-69)+28$ by complements.

**Q. Explain BCD addition with rules and an example.**
1. **BCD** = a 4-bit code per decimal digit (0000–1001).
2. Add the digits in **binary**, from right to left.
3. If a sum is **> 1001** or produces a **carry**, **add 0110** (correction).
4. Pass the **correction carry** to the next digit.
5. Example: **694 + 835 = 0001 0101 0010 1001 = 1529**.

### Unit 2
- ★ K-maps: $\Sigma(0,1,2,4,5,6,8,9,12,13,14)$; $\Sigma(0,1,2,4,5,8,10,11,14)$; $\Sigma(0,1,2,4,6,10,13,14)$ in SOP & POS.
- ★ Don't-care $\Sigma(0,1,2,4,5)+d(3,6,7)$ (F = 1) · ★ 5-variable $\Sigma(0,2,3,4,5,6,7,11,15,16,18,19,23,27,31)$.
- ★ Tabulation $\Sigma(0,1,2,8,10,11,14,15)$; $\Sigma(2,3,7,9,11,18,23,31)$ + NAND; paper: $\Sigma(2,3,7,9,11,13)+d(1,10,15)$.
- ★ PI vs EPI · ★ $xy + x'y'$ with NAND · ★ $x'y+xy'+z$ with NOR · parity generator/checker.

**Q. Explain the Quine-McCluskey (tabulation) method.**
1. It is a **tabulation method** of minimizing Boolean expressions, suitable for **any number of variables** and for computer use.
2. **Step 1:** **group the minterms according to the number of 1s** in their binary form.
3. **Step 2 / Step 3:** **combine minterm groups of two, then of four** — terms of adjacent groups differing in one bit (put –); tick the combined terms.
4. Unticked terms = **prime implicants**; draw the **prime implicant table**.
5. Minterms contained in **only one PI** give the **essential prime implicants**; check the remaining minterms and cover them with the **fewest PIs** → minimised expression.

## Syllabus checklist

- [x] **U3:** combinational circuits, design hierarchy, top-down design · CAD, HDLs, logic synthesis
- [x] **U3:** analysis procedure, logic simulation, design procedure · decoders, encoders, MUX · adders, subtraction, multipliers
- [x] **U4:** definitions, latches, flip-flops · analysis & design with SR, D, T, JK
- [x] **U4:** registers, shift registers · synchronous binary counters, ripple counter
- [x] **U5:** basic design steps, Moore & Mealy FSM · state minimization
- [x] **U5:** sequence generation & detection · ASM charts · symmetric functions & representation
- [x] **U1:** information representation, computer structure · number systems, ranges, conversion · BCD add/sub, ASCII, parity
- [x] **U1:** binary logic, gates · Boolean identities, algebraic manipulation, complement · minterms, maxterms, SOP, POS
- [x] **U2:** K-map, minimal functions & properties · tabulation (QM)
- [x] **U2:** NAND (two-level, multilevel), NOR circuits · XOR, odd function, parity generation & checking
