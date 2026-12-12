# Applied Operations Research

## Unit 1 - Introduction to OR and LPP

### Operations Research (OR)

<img src="images/aor/u1_or_phases.png" alt="Phases of OR" width="380">

*Fig: Phases of OR*

**Definition:** OR is the application of **scientific methods** to complex problems arising in the direction and management of large systems of **men, machines, materials and money** in industry, business, government and defence. (OR Society of Great Britain)

**Other definitions:**

1. **Morse and Kimball:** OR is the scientific method of providing executive departments with a quantitative basis for decisions regarding the operations under their control.
2. **H.A. Taha:** OR is the scientific knowledge through inter-disciplinary team effort for the purpose of determining the best utilisation of limited resources.
3. **Wagner:** OR is a scientific approach to problem solving for executive management.
4. **Saaty:** OR is the art of giving bad answers to problems to which otherwise worse answers are given.
5. **ORSA (America):** OR is concerned with scientifically deciding how to best design and operate man-machine systems, usually with scarce resources.

**History:** F.W. Taylor first used scientific analysis. In **World War II** Britain formed a team of scientists (Blackett's circus) to use scarce military resources. OR Society of India was formed in **1959** and its journal OPSEARCH started in **1963**.

**Basic terms:**

1. **Operation:** a set of activities carried out to get a desired result.
2. **Research:** a systematic search for new facts and the best way of doing a thing.
3. **Model:** a simplified representation of a real problem.
4. **Decision variable:** an unknown quantity whose value we have to decide.
5. **Objective:** the goal to be achieved, like maximum profit or minimum cost.
6. **Constraint:** a limit on the resources (time, money, material).
7. **Optimal solution:** the best solution among all the possible solutions.

**Characteristics (features) of OR:**

1. **Decision making:** OR helps the manager to take better decisions.
2. **Inter-disciplinary team:** engineers, mathematicians, statisticians and economists work together.
3. **Scientific approach:** uses scientific methods and data, not guess work.
4. **Wholistic (system) approach:** sees the effect of a decision on the whole organisation.
5. **Objective approach:** always tries to find the best (optimal) solution.
6. **Uses computers:** big problems need computers to solve.
7. **Quantitative answers:** gives the answer in numbers, so it is easy to compare.

**Phases (steps) of OR study:**

1. **Formulate the problem:** define the objective, the decision variables and the limits.
2. **Collect data:** collect the costs, times and capacities needed.
3. **Construct a model:** write the problem as a mathematical model.
4. **Solve the model:** use a suitable method like simplex, TP, queuing.
5. **Test (validate) the model:** check if the model gives correct results for past data.
6. **Establish controls:** decide when the solution must be changed if the data changes.
7. **Implement the solution:** put the result into practice and take feedback.

**Models in OR:**

| Based on | Types |
|---|---|
| Structure | Iconic (map, photo), analogue (graph), mathematical (equation) |
| Function | Descriptive, predictive, prescriptive |
| Nature | Deterministic, probabilistic |
| Time | Static, dynamic |
| Method of solving | Analytical, iterative, simulation, heuristic |

**Basic OR models (techniques):**

1. Allocation models: LPP, transportation, assignment
2. Waiting line (queuing) model
3. Game theory
4. Inventory model (EOQ)
5. Replacement model
6. Job sequencing model
7. Network model: PERT and CPM

**Scope (applications) of OR:**

| Area | Use |
|---|---|
| Finance | Budgeting, cash flow planning |
| Marketing | Product selection, advertising, number of salesmen |
| Manufacturing | Production scheduling and smoothing |
| Facilities planning | Location of plant, warehouses, transport |
| Personnel | Recruitment, assigning jobs, manpower planning |
| R & D | Project selection and control |
| Defence | Use of men and weapons |

**Advantages of OR:**

1. Better decisions based on numbers.
2. Scientific approach, so less guess work.
3. Considers all the factors and alternatives.
4. Better control and coordination.
5. Saves cost and time.

**Limitations of OR:**

1. Intangible factors (human feelings) cannot be measured, so they are ignored.
2. It is costly and time consuming.
3. Needs computers and experts.
4. Results are only as good as the data.
5. Gap between the manager and the OR expert.

### Linear Programming Problem (LPP)

**Definition:** LPP is the optimisation (maximisation or minimisation) of a **linear objective function** of decision variables, subject to a set of **linear constraints** and non-negativity restrictions.

**Basic terms:**

1. **Decision variables:** the unknowns $x_1, x_2, \ldots$ whose values are to be found. Ex: units of product A and B.
2. **Objective function:** the linear function (profit or cost) to be maximised or minimised.
3. **Constraints:** the restrictions on resources, written as $\le$, $=$ or $\ge$.
4. **Non-negativity:** all variables must be $\ge 0$, since we cannot produce negative quantities.
5. **Feasible solution:** values of variables that satisfy all the constraints.
6. **Optimal solution:** the feasible solution that gives the best value of Z.

**General form:**

> $\text{Max or Min } Z=c_1x_1+c_2x_2+\cdots+c_nx_n$

subject to $a_{i1}x_1+a_{i2}x_2+\cdots+a_{in}x_n\ (\le,=,\ge)\ b_i$ for $i=1,\ldots,m$ and $x_j\ge0$.

**Assumptions of LPP:**

1. **Proportionality:** profit and resource used are proportional to the quantity.
2. **Additivity:** total profit (or resource) = sum of the individual parts.
3. **Divisibility:** variables can take fractional values.
4. **Certainty:** all the coefficients are known and constant.
5. **Finiteness:** the number of variables and constraints is finite.

**Advantages of LPP:**

1. Best use of limited resources.
2. Helps in better decision making.
3. Shows the bottlenecks (scarce resources).
4. Can be re-solved easily when the data changes.
5. Easy to apply to many areas.

**Limitations of LPP:**

1. Works only for **linear** relations.
2. Only one objective can be handled.
3. All data must be known exactly (certainty).
4. Answers may come in fractions (like 2.5 machines).
5. Large problems need computers.

**Applications:** production planning, product mix, marketing, manpower planning, transportation, assignment, agriculture, military, plant location.

**Canonical and standard form:**

| Canonical form | Standard form |
|---|---|
| Constraints are all ≤ (for Max) or all ≥ (for Min) | All constraints are **=** |
| No extra variables | Slack, surplus variables are added |
| Used for writing the dual | Used for simplex method |

Ex: $2x_1+x_2\le10$ becomes $2x_1+x_2+s_1=10$. And $x_1+3x_2\ge6$ becomes $x_1+3x_2-s_2=6$.

**Slack, surplus and artificial variables:**

| Slack | Surplus | Artificial |
|---|---|---|
| Added to ≤ | Subtracted from ≥ | Added to ≥ and = |
| Shows unused resource | Shows excess over the minimum | No meaning, only to get the first basis |
| Cost 0 in Z | Cost 0 in Z | Cost −M (Max), +M (Min) |

**Procedure for formulation of LPP:**

1. Read the problem and put the data in a table.
2. Identify the **decision variables** and name them $x_1, x_2$.
3. Decide the objective: profit means Max, cost means Min.
4. Write the **objective function** $Z$ in terms of the variables.
5. Write one **constraint** for each limited resource.
6. Use ≤ for availability (capacity) and ≥ for requirement (demand).
7. Add the **non-negativity** condition $x_1,x_2\ge0$.
8. Write the complete LPP.

#### Problem: Formulation of LPP (imp)

**Q.** A company produces products A and B with profit ₹40 and ₹30 per unit. A needs 2 hours of machine time and 1 hour of labour. B needs 1 hour of machine time and 2 hours of labour. Machine time available is 100 hours and labour is 80 hours. Formulate the LPP.

**Sol:** Let $x_1$ = number of units of A, $x_2$ = number of units of B.

| | A | B | Available |
|---|---|---|---|
| Machine (hrs) | 2 | 1 | 100 |
| Labour (hrs) | 1 | 2 | 80 |
| Profit | 40 | 30 | |

Total profit: $Z=40x_1+30x_2$, to be maximised.

Machine time: $2x_1+x_2\le100$

Labour time: $x_1+2x_2\le80$

∴ The LPP is

> $\text{Max } Z=40x_1+30x_2$

subject to $2x_1+x_2\le100$, $x_1+2x_2\le80$, $x_1,x_2\ge0$.

(If asked to solve: $x_1=40$, $x_2=20$, Z = 2200.)

### Graphical method

**Definition:** The graphical method solves an LPP having **only two decision variables** by drawing the constraints on a graph and finding the best corner point of the feasible region.

**Basic terms:**

1. **Feasible region:** the common region that satisfies all the constraints and $x_1,x_2\ge0$.
2. **Corner (extreme) point:** a vertex of the feasible region.
3. **Iso-profit (iso-cost) line:** a line on which every point gives the same Z.
4. **Bounded region:** closed region. **Unbounded region:** open on one side.
5. **Redundant constraint:** a constraint that does not affect the feasible region.

**Algorithm:**

1. Write the LPP and change each inequality into an equation.
2. For each line put $x_1=0$ to get $x_2$, and $x_2=0$ to get $x_1$.
3. Draw the axes with a suitable scale and plot each line.
4. For ≤ shade **towards the origin** (below the line); for ≥ shade **away from the origin**.
5. The region common to all the constraints in the first quadrant is the **feasible region**.
6. Find the coordinates of all the **corner points** (solve two lines for a meeting point).
7. Find Z at every corner point.
8. For Max, the corner with the **highest Z** is optimal; for Min, the corner with the **lowest Z**.
9. Write the answer: values of $x_1$, $x_2$ and Z.

**Formula:** corner point theorem

> $Z_{opt}\ \text{occurs at a corner point of the feasible region}$

#### Problem: Graphical method (imp)

**Q.** Max $Z=15x_1+10x_2$; $4x_1+6x_2\le360$, $3x_1\le180$, $5x_2\le200$, $x_1,x_2\ge0$.

<img src="images/aor/u1_graphical_method.png" alt="Graphical solution" width="380">

*Fig: Graphical solution*

**Sol:**

Step 1 (Convert the constraints to equations and find the intercepts):

- $4x_1+6x_2=360$ → (90, 0), (0, 60)
- $3x_1=180$ → $x_1=60$ (vertical line)
- $5x_2=200$ → $x_2=40$ (horizontal line)

Step 2: plot the lines. The feasible region is the area common to all three lines (towards the origin) in the first quadrant.

Step 3 (Corner points): O(0, 0), A(60, 0), B: $x_1=60$ on line 1 gives $6x_2=120$, so $x_2=20$ → (60, 20); C: $x_2=40$ on line 1 gives $4x_1=120$, so $x_1=30$ → (30, 40); D(0, 40).

Step 4 (Evaluate Z):

| Corner | $(x_1,x_2)$ | $Z=15x_1+10x_2$ |
|---|---|---|
| O | (0, 0) | 0 |
| A | (60, 0) | 900 |
| B | (60, 20) | **1100** |
| C | (30, 40) | 850 |
| D | (0, 40) | 400 |

**∴** $x_1=60$, $x_2=20$, **$Z_{max}=1100$** (unique optimum at corner B).

### Types of solutions in graphical method (imp)

<img src="images/aor/u1_lpp_cases.png" alt="Four graphical cases of an LPP" width="380">

*Fig: Four graphical cases of an LPP*

| Type | Example | What happens |
|---|---|---|
| **Unique** | Max $Z=4x_1+x_2$, $x_1+x_2\le50$, $3x_1+x_2\le90$ | One corner is best: (30, 0), Z = 120 |
| **Multiple (alternate)** | Max $Z=4x_1+3x_2$, $4x_1+3x_2\le24$, $x_1\le4.5$, $x_2\le6$ | Z = 24 at both (1.5, 6) and (4.5, 2), so every point on that line is optimal |
| **Unbounded** | Max $Z=3x_1+5x_2$, $2x_1+x_2\ge7$, $x_1+x_2\ge6$, $x_1+3x_2\ge9$ | Region is open on one side, Z goes to infinity |
| **Infeasible** | Max $Z=3x_1+2x_2$, $x_1+x_2\le1$, $x_1+x_2\ge3$ | No common region, no solution |

**Minimisation Ex:** Min $Z=200x_1+500x_2$, $x_1+2x_2\ge10$, $3x_1+4x_2\le24$.

Corner points (0, 5), (0, 6), (4, 3). Z = 2500, 3000, 2300.

**∴ Min Z = 2300 at (4, 3).**

**Practice:**

- Max $45x_1+80x_2$, $5x_1+20x_2\le400$, $10x_1+15x_2\le450$ → (24, 14), Z = **2200**
- Min $20x_1+10x_2$, $x_1+2x_2\le40$, $3x_1+x_2\ge30$, $4x_1+3x_2\ge60$ → (6, 12), Z = **240**. Note: if (4, 18) is read from a rough graph you get 260, which is wrong.
- Max $50x_1+60x_2$, $4x_1+6x_2\le12$, $8x_1+4x_2\le16$ → (1.5, 1), Z = **135**
- Max $5x_1+8x_2$, $15x_1+10x_2\le180$, $10x_1+20x_2\le200$, $15x_1+20x_2\le210$ → (2, 9), Z = **82**

### Simplex method

<img src="images/aor/u1_simplex_flow.png" alt="Simplex method flowchart" width="380">

*Fig: Simplex method flowchart*

**Definition:** The simplex method (G.B. Dantzig, 1947) is an **iterative method** that moves from one basic feasible solution (corner point) to a better one, till the optimal solution is reached. It is used for LPP with any number of variables.

**Basic terms:**

1. **Slack variable:** added to a ≤ constraint to make it an equation; shows unused resource.
2. **Basic variables:** the variables in the basis (BV column); m variables for m equations.
3. **Basic feasible solution (BFS):** a basic solution with all values ≥ 0.
4. **Key column:** column of the most negative $Z_j-C_j$; its variable **enters**.
5. **Key row:** row with the minimum positive ratio $X_B\div$ key column; its variable **leaves**.
6. **Key (pivot) element:** the element where the key row and key column meet.
7. **Net evaluation:** $\Delta_j=Z_j-C_j$, used to test optimality.

**Algorithm:**

1. If the problem is Min, change it to Max: Min Z = − Max (−Z).
2. Make all $b_i\ge0$ (multiply the constraint by −1 if needed).
3. Add a **slack** variable to each ≤ constraint and write the standard form.
4. Get the IBFS: put decision variables = 0, so the slacks are basic.
5. Write the initial simplex table ($C_B$, BV, $X_B$, coefficients).
6. Find $Z_j=\sum C_B a_{ij}$ and $\Delta_j=Z_j-C_j$ for every column.
7. If **all $\Delta_j\ge0$**, the solution is optimal. Stop.
8. Else take the **most negative $\Delta_j$**: that column is the key column (entering variable).
9. Find the ratio $X_B\div$ key column element (only positive elements). If no positive element, the solution is **unbounded**.
10. Minimum ratio row is the key row (leaving variable). Mark the key element.
11. Divide the key row by the key element to get the new key row.
12. Make other elements of the key column zero using the formula below.
13. Write the new table and go to step 6.

**Formulas:**

> $\Delta_j=Z_j-C_j,\qquad Z_j=\sum C_B\,a_{ij}$

> $\text{Ratio}=\dfrac{X_B}{\text{key column element}}$

> $\text{New row}=\text{Old row}-(\text{key column element})\times\text{New key row}$

#### Problem: Simplex method (imp)

**Q.** Max $Z=15x_1+10x_2$; $4x_1+6x_2\le360$, $3x_1\le180$, $5x_2\le200$, $x_1,x_2\ge0$.

**Sol:**

Step 1: the given objective function is of **maximisation type** and all constraints are ≤, so add slack variables $s_1,s_2,s_3$:

- $4x_1+6x_2+s_1=360$
- $3x_1+s_2=180$
- $5x_2+s_3=200$
- Max $Z=15x_1+10x_2+0s_1+0s_2+0s_3$

Step 2 (IBFS): $x_1=x_2=0$ gives $s_1=360$, $s_2=180$, $s_3=200$.

**Table I** ($C_j$ shown in brackets)

| $C_B$ | BV | $X_B$ | $x_1$ (15) | $x_2$ (10) | $s_1$ (0) | $s_2$ (0) | $s_3$ (0) | Ratio |
|---|---|---|---|---|---|---|---|---|
| 0 | $s_1$ | 360 | 4 | 6 | 1 | 0 | 0 | 360/4 = 90 |
| 0 | $s_2$ | 180 | **[3]** | 0 | 0 | 1 | 0 | 180/3 = **60** ← |
| 0 | $s_3$ | 200 | 0 | 5 | 0 | 0 | 1 | – |
| | $Z_j-C_j$ | Z = 0 | **−15** ↑ | −10 | 0 | 0 | 0 | |

Most negative $\Delta_j=-15$ → **$x_1$ enters**; min ratio 60 → $s_2$ leaves; key element 3.

**Row operations (Table I → Table II):**

1. **New key row** $R_2$ ($x_1$) $=R_2\div3$: $X_B$ 180/3 = 60; $x_1$ 3/3 = 1; $x_2$ 0/3 = 0; $s_1$ 0; $s_2$ 1/3; $s_3$ 0.
2. **New $R_1$ = $R_1-4\times$ New $R_2$:** $X_B$ 360 − 4(60) = 120; $x_1$ 4 − 4(1) = 0; $x_2$ 6 − 4(0) = 6; $s_1$ 1 − 4(0) = 1; $s_2$ 0 − 4(1/3) = −4/3; $s_3$ 0 − 0 = 0.
3. **New $R_3$ = $R_3-0\times$ New $R_2$** = $R_3$ (key column element is 0, so no change).
4. **$Z_j-C_j$** with $C_B$ = (0, 15, 0): $x_2$: 0(6) + 15(0) + 0(5) − 10 = −10; $s_2$: 0(−4/3) + 15(1/3) + 0(0) − 0 = 5; Z = 0(120) + 15(60) + 0(200) = 900.

**Table II**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $s_3$ | Ratio |
|---|---|---|---|---|---|---|---|---|
| 0 | $s_1$ | 120 | 0 | **[6]** | 1 | −4/3 | 0 | 120/6 = **20** ← |
| 15 | $x_1$ | 60 | 1 | 0 | 0 | 1/3 | 0 | – |
| 0 | $s_3$ | 200 | 0 | 5 | 0 | 0 | 1 | 200/5 = 40 |
| | $Z_j-C_j$ | Z = 900 | 0 | **−10** ↑ | 0 | 5 | 0 | |

**$x_2$ enters**, $s_1$ leaves, key element 6.

**Row operations (Table II → Table III):**

1. **New key row** $R_1$ ($x_2$) $=R_1\div6$: $X_B$ 120/6 = 20; $x_1$ 0; $x_2$ 6/6 = 1; $s_1$ 1/6; $s_2$ (−4/3)/6 = −2/9; $s_3$ 0.
2. **New $R_2$ = $R_2-0\times$ New $R_1$** = $R_2$ (no change).
3. **New $R_3$ = $R_3-5\times$ New $R_1$:** $X_B$ 200 − 5(20) = 100; $x_1$ 0 − 0 = 0; $x_2$ 5 − 5(1) = 0; $s_1$ 0 − 5(1/6) = −5/6; $s_2$ 0 − 5(−2/9) = 10/9; $s_3$ 1 − 0 = 1.
4. **$Z_j-C_j$** with $C_B$ = (10, 15, 0): $s_1$: 10(1/6) + 15(0) + 0 − 0 = 5/3; $s_2$: 10(−2/9) + 15(1/3) + 0 − 0 = −20/9 + 45/9 = 25/9; Z = 10(20) + 15(60) + 0(100) = 1100.

**Table III**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $s_3$ |
|---|---|---|---|---|---|---|---|
| 10 | $x_2$ | 20 | 0 | 1 | 1/6 | −2/9 | 0 |
| 15 | $x_1$ | 60 | 1 | 0 | 0 | 1/3 | 0 |
| 0 | $s_3$ | 100 | 0 | 0 | −5/6 | 10/9 | 1 |
| | $Z_j-C_j$ | **Z = 1100** | 0 | 0 | 5/3 | 25/9 | 0 |

All $\Delta_j\ge0$, so the solution is **optimal**.

**∴** $x_1=60$, $x_2=20$, **$Z_{max}=1100$** (same as the graphical answer).

Practice answers:

- Paper Q2b → (200, 600), Z = 2600
- Paper Q11 → (3, 3), Z = 15
- Paper Q2 → (16, 4, 0), Z = 88 (degenerate)
- Paper Q2 → Z ≈ 9944
- Max $3x_1+2x_2$, $2x_1+x_2\le40$, $x_1+x_2\le24$, $2x_1+3x_2\le60$ → (16, 8), Z = **64**
- Max $3x_1+10x_2$, $2x_1+x_2\le50$, $2x_1+5x_2\le100$, $2x_1+3x_2\le90$ → (0, 20), Z = **200**
- Max $15x_1+6x_2+9x_3+2x_4$, $2x_1+x_2+5x_3+6x_4\le20$, $3x_1+x_2+3x_3+25x_4\le24$, $7x_1+x_4\le70$ → (4, 12, 0, 0), Z = **132**
- Max $x_1+x_2+3x_3$, $3x_1+2x_2+x_3\le3$, $2x_1+x_2+2x_3\le2$ → (0, 0, 1), Z = **3**

### Big-M (Penalty) method

**Definition:** The Big-M method is a simplex method used when the LPP has **≥ or =** constraints. Artificial variables are added to get the starting basis and a very large **penalty M** is given to them in the objective, so that they leave the basis.

**Basic terms:**

1. **Surplus variable:** subtracted from a ≥ constraint; shows the excess over the minimum.
2. **Artificial variable:** a dummy variable added to ≥ and = constraints only to get the first basic solution.
3. **Penalty M:** a very large positive number. Cost of artificial variable is −M in Max (+M in Min).
4. **Infeasible solution:** an artificial variable stays in the final basis with a positive value.

**Algorithm:**

1. If the objective is **Min**, convert it to **Max** by multiplying by −1.
2. Check that all **$b_i\ge0$**.
3. Add **slack** to ≤ constraints.
4. Subtract **surplus** and add **artificial** variable to ≥ constraints.
5. Add **artificial** variable to = constraints.
6. Give cost 0 to slack and surplus, and **−M** to artificial variables in the Max objective.
7. IBFS: slack and artificial variables are basic.
8. Write the simplex table; find $\Delta_j=Z_j-C_j$ (in terms of M).
9. Choose the most negative $\Delta_j$ (compare the M part first).
10. Do the simplex iterations; an artificial variable that **leaves** is dropped.
11. If all $\Delta_j\ge0$ and no artificial variable is in the basis: **optimal**.
12. If all $\Delta_j\ge0$ but an artificial variable is in the basis with positive value: **no feasible solution**.

**Formula:**

> $\text{Max } Z=\sum c_jx_j+0\cdot s_i-M\sum A_i$

#### Problem: Big-M method, maximisation (imp)

**Q.** Max $Z=3x_1-x_2$; $2x_1+x_2\le2$, $x_1+3x_2\ge3$, $x_2\le4$, $x_1,x_2\ge0$.

<img src="images/aor/u1_bigm_graph.png" alt="Graph check of the Big-M answer" width="380">

*Fig: Graph check of the Big-M answer*

**Sol:**

Step 1: the given objective function is of **maximisation type**, and all $b_i\ge0$.

Step 2: constraint 2 is **≥**, so subtract a surplus variable $s_2$ and add an artificial variable $A_1$; constraints 1 and 3 get slacks $s_1$, $s_3$:

- $2x_1+x_2+s_1=2$
- $x_1+3x_2-s_2+A_1=3$
- $x_2+s_3=4$
- Max $Z=3x_1-x_2+0s_1+0s_2+0s_3-MA_1$

Step 3 (IBFS): $s_1=2$, $A_1=3$, $s_3=4$.

**Table I**

| $C_B$ | BV | $X_B$ | $x_1$ (3) | $x_2$ (−1) | $s_1$ (0) | $s_2$ (0) | $s_3$ (0) | $A_1$ (−M) | Ratio |
|---|---|---|---|---|---|---|---|---|---|
| 0 | $s_1$ | 2 | 2 | 1 | 1 | 0 | 0 | 0 | 2/1 = 2 |
| −M | $A_1$ | 3 | 1 | **[3]** | 0 | −1 | 0 | 1 | 3/3 = **1** ← |
| 0 | $s_3$ | 4 | 0 | 1 | 0 | 0 | 1 | 0 | 4/1 = 4 |
| | $Z_j-C_j$ | Z = −3M | −M−3 | **−3M+1** ↑ | 0 | M | 0 | 0 | |

−3M + 1 is the most negative → **$x_2$ enters**; $A_1$ leaves (drop its column); key element 3.

**How Table I $Z_j-C_j$ is found ($C_B$ = 0, −M, 0):**

1. $x_1$: 0(2) − M(1) + 0(0) − 3 = −M − 3.
2. $x_2$: 0(1) − M(3) + 0(1) − (−1) = −3M + 1.
3. $s_2$: 0 − M(−1) + 0 − 0 = M. Z = 0(2) − M(3) + 0(4) = −3M.

**Row operations (Table I → Table II):**

1. **New key row** $R_2$ ($x_2$) $=R_2\div3$: $X_B$ 3/3 = 1; $x_1$ 1/3; $x_2$ 1; $s_1$ 0; $s_2$ −1/3; $s_3$ 0.
2. **New $R_1$ = $R_1-1\times$ New $R_2$:** $X_B$ 2 − 1 = 1; $x_1$ 2 − 1/3 = 5/3; $x_2$ 1 − 1 = 0; $s_1$ 1 − 0 = 1; $s_2$ 0 − (−1/3) = 1/3; $s_3$ 0.
3. **New $R_3$ = $R_3-1\times$ New $R_2$:** $X_B$ 4 − 1 = 3; $x_1$ 0 − 1/3 = −1/3; $x_2$ 1 − 1 = 0; $s_1$ 0; $s_2$ 0 − (−1/3) = 1/3; $s_3$ 1.
4. **$Z_j-C_j$** with $C_B$ = (0, −1, 0): $x_1$: 0(5/3) − 1(1/3) + 0(−1/3) − 3 = −10/3; $s_2$: 0(1/3) − 1(−1/3) + 0(1/3) − 0 = 1/3; Z = −1(1) = −1.

**Table II**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $s_3$ | Ratio |
|---|---|---|---|---|---|---|---|---|
| 0 | $s_1$ | 1 | **[5/3]** | 0 | 1 | 1/3 | 0 | 1 ÷ 5/3 = **3/5** ← |
| −1 | $x_2$ | 1 | 1/3 | 1 | 0 | −1/3 | 0 | 1 ÷ 1/3 = 3 |
| 0 | $s_3$ | 3 | −1/3 | 0 | 0 | 1/3 | 1 | – |
| | $Z_j-C_j$ | Z = −1 | **−10/3** ↑ | 0 | 0 | 1/3 | 0 | |

**$x_1$ enters**, $s_1$ leaves, key element 5/3.

**Row operations (Table II → Table III):**

1. **New key row** $R_1$ ($x_1$) $=R_1\div\tfrac53=R_1\times\tfrac35$: $X_B$ 1(3/5) = 3/5; $x_1$ 1; $x_2$ 0; $s_1$ 3/5; $s_2$ (1/3)(3/5) = 1/5; $s_3$ 0.
2. **New $R_2$ = $R_2-\tfrac13\times$ New $R_1$:** $X_B$ 1 − (1/3)(3/5) = 4/5; $x_1$ 1/3 − 1/3 = 0; $x_2$ 1; $s_1$ 0 − 1/5 = −1/5; $s_2$ −1/3 − 1/15 = −2/5; $s_3$ 0.
3. **New $R_3$ = $R_3-(-\tfrac13)\times$ New $R_1$** $=R_3+\tfrac13$ New $R_1$: $X_B$ 3 + 1/5 = 16/5; $x_1$ −1/3 + 1/3 = 0; $x_2$ 0; $s_1$ 0 + 1/5 = 1/5; $s_2$ 1/3 + 1/15 = 2/5; $s_3$ 1.
4. **$Z_j-C_j$** with $C_B$ = (3, −1, 0): $s_1$: 3(3/5) − 1(−1/5) + 0 − 0 = 2; $s_2$: 3(1/5) − 1(−2/5) + 0 − 0 = 1; Z = 3(3/5) − 1(4/5) = 1.

**Table III**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $s_3$ |
|---|---|---|---|---|---|---|---|
| 3 | $x_1$ | 3/5 | 1 | 0 | 3/5 | 1/5 | 0 |
| −1 | $x_2$ | 4/5 | 0 | 1 | −1/5 | −2/5 | 0 |
| 0 | $s_3$ | 16/5 | 0 | 0 | 1/5 | 2/5 | 1 |
| | $Z_j-C_j$ | **Z = 1** | 0 | 0 | 2 | 1 | 0 |

All $\Delta_j\ge0$ and no artificial variable remains in the basis, so the solution is **optimal**.

**∴** $x_1=3/5$, $x_2=4/5$, **$Z_{max}=3(3/5)-4/5=1$**.

Practice: Paper Q3, Min $20x_1+10x_2$ (convert to Max −Z; two ≥ constraints → two surplus + two artificial variables) → **Z = 100** at (5/3, 20/3); alternate optimum (0, 10).

#### Problem: Big-M method, minimisation (imp)

**Q.** Min $Z=2x_1+3x_2$, $x_1+x_2\ge5$, $x_1+2x_2\ge6$, $x_1,x_2\ge0$.

**Sol:** Min problem, so change to Max: Max $Z'=-2x_1-3x_2$.

Both constraints are ≥, so subtract surplus and add artificial variables:

$x_1+x_2-s_1+A_1=5$

$x_1+2x_2-s_2+A_2=6$

Max $Z'=-2x_1-3x_2+0s_1+0s_2-MA_1-MA_2$

IBFS: $A_1=5$, $A_2=6$.

**Table I**

| $C_B$ | BV | $X_B$ | $x_1$ (−2) | $x_2$ (−3) | $s_1$ (0) | $s_2$ (0) | $A_1$ (−M) | $A_2$ (−M) | Ratio |
|---|---|---|---|---|---|---|---|---|---|
| −M | $A_1$ | 5 | 1 | 1 | −1 | 0 | 1 | 0 | 5 |
| −M | $A_2$ | 6 | 1 | **[2]** | 0 | −1 | 0 | 1 | **3** ← |
| | $Z_j-C_j$ | −11M | −2M+2 | **−3M+3** ↑ | M | M | 0 | 0 | |

$x_2$ enters, $A_2$ leaves (drop it).

**How Table I $Z_j-C_j$ is found ($C_B$ = −M, −M):**

1. $x_1$: −M(1) − M(1) − (−2) = −2M + 2; $x_2$: −M(1) − M(2) − (−3) = −3M + 3.
2. $s_1$: −M(−1) − M(0) − 0 = M; $s_2$: M. Z = −M(5) − M(6) = −11M.

**Row operations (Table I → Table II):**

1. **New key row** $R_2$ ($x_2$) $=R_2\div2$: $X_B$ 3; $x_1$ 1/2; $x_2$ 1; $s_1$ 0; $s_2$ −1/2.
2. **New $R_1$ = $R_1-1\times$ New $R_2$:** $X_B$ 5 − 3 = 2; $x_1$ 1 − 1/2 = 1/2; $x_2$ 1 − 1 = 0; $s_1$ −1 − 0 = −1; $s_2$ 0 − (−1/2) = 1/2; $A_1$ 1.
3. **$Z_j-C_j$** with $C_B$ = (−M, −3): $x_1$: −M(1/2) − 3(1/2) − (−2) = −M/2 + 1/2; $s_1$: −M(−1) − 3(0) = M; $s_2$: −M(1/2) − 3(−1/2) = −M/2 + 3/2; Z = −M(2) − 3(3) = −2M − 9.

**Table II**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $A_1$ | Ratio |
|---|---|---|---|---|---|---|---|---|
| −M | $A_1$ | 2 | **[1/2]** | 0 | −1 | 1/2 | 1 | **4** ← |
| −3 | $x_2$ | 3 | 1/2 | 1 | 0 | −1/2 | 0 | 6 |
| | $Z_j-C_j$ | −2M−9 | **−M/2+1/2** ↑ | 0 | M | −M/2+3/2 | 0 | |

$x_1$ enters, $A_1$ leaves.

**Row operations (Table II → Table III):**

1. **New key row** $R_1$ ($x_1$) $=R_1\div\tfrac12=2R_1$: $X_B$ 4; $x_1$ 1; $x_2$ 0; $s_1$ −2; $s_2$ 1.
2. **New $R_2$ = $R_2-\tfrac12\times$ New $R_1$:** $X_B$ 3 − 2 = 1; $x_1$ 1/2 − 1/2 = 0; $x_2$ 1; $s_1$ 0 − (−1) = 1; $s_2$ −1/2 − 1/2 = −1.
3. **$Z_j-C_j$** with $C_B$ = (−2, −3): $s_1$: −2(−2) − 3(1) = 1; $s_2$: −2(1) − 3(−1) = 1; Z′ = −2(4) − 3(1) = −11.

**Table III**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ |
|---|---|---|---|---|---|---|
| −2 | $x_1$ | 4 | 1 | 0 | −2 | 1 |
| −3 | $x_2$ | 1 | 0 | 1 | 1 | −1 |
| | $Z_j-C_j$ | −11 | 0 | 0 | 1 | 1 |

All $\Delta_j\ge0$ and no artificial variable in the basis. Optimal. $Z'=-11$.

**∴ $x_1=4$, $x_2=1$, Min Z = 11.**

**Practice:**

- Min $4x_1+3x_2$, $2x_1+x_2\ge10$, $-3x_1+2x_2\le6$, $x_1+x_2\ge6$ → (4, 2), Z = **22**
- Max $3x_1+2x_2$, $x_1+x_2\ge4$, $x_1+2x_2\le6$ → (6, 0), Z = **18**

### Special cases in simplex (imp)

| Case | How to detect in simplex | Graph |
|---|---|---|
| **Degeneracy** | A **basic variable = 0**; **tie in min ratio** | 3+ lines through one corner |
| **Unbounded** | **No positive ratio** in the key column | Region open in the improving direction |
| **Infeasible** | **Artificial variable > 0** in the final table | No common region |
| **Alternate optima** | **$\Delta_j=0$ for a non-basic** variable | Objective line parallel to a constraint edge |

**(i) Degeneracy:** a tie in the minimum ratio, so a basic variable becomes 0.

Ex: Max $Z=3x_1+9x_2$, $x_1+4x_2\le8$, $x_1+2x_2\le4$.

$x_2$ enters. Ratios: 8/4 = 2 and 4/2 = 2. It is a **tie**, so it is degenerate.

Answer: $x_1=0$, $x_2=2$, Z = 18 and one slack in the basis = 0.

- **Degeneracy cure:** divide the tied rows by the key-column element and compare the **unit-matrix columns** in order (or perturb with ε); the danger is cycling.

**(ii) Unbounded:** no positive element in the key column, so no ratio and no leaving variable.

Ex: Max $Z=3x_1+2x_2$, $-x_1+x_2\le2$, $x_2\le5$.

| BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ |
|---|---|---|---|---|---|
| $s_1$ | 2 | −1 | 1 | 1 | 0 |
| $s_2$ | 5 | 0 | 1 | 0 | 1 |
| $Z_j-C_j$ | 0 | **−3** ↑ | −2 | 0 | 0 |

$x_1$ enters, but its column has −1 and 0, no positive element. **∴ Unbounded solution.**

**(iii) Infeasible:** all $\Delta_j\ge0$ but an **artificial variable is still in the basis** with a positive value.

Ex: Max $Z=3x_1-2x_2$, $x_1+x_2\le1$, $2x_1+2x_2\ge4$.

| $C_B$ | BV | $X_B$ | $x_1$ (3) | $x_2$ (−2) | $s_1$ (0) | $s_2$ (0) | $A_1$ (−M) | Ratio |
|---|---|---|---|---|---|---|---|---|
| 0 | $s_1$ | 1 | **[1]** | 1 | 1 | 0 | 0 | **1** ← |
| −M | $A_1$ | 4 | 2 | 2 | 0 | −1 | 1 | 2 |
| | $Z_j-C_j$ | −4M | **−2M−3** ↑ | −2M+2 | 0 | M | 0 | |

$x_1$ enters, $s_1$ leaves.

**Row operations:**

1. New $R_1=R_1\div1$ = (1 | 1, 1, 1, 0, 0).
2. New $R_2=R_2-2\times$ New $R_1$: $X_B$ 4 − 2 = 2; $x_1$ 0; $x_2$ 0; $s_1$ −2; $s_2$ −1; $A_1$ 1.
3. $Z_j-C_j$ with $C_B$ = (3, −M): $x_2$: 3(1) − M(0) + 2 = 5; $s_1$: 3(1) − M(−2) = 3 + 2M; $s_2$: M; Z = 3 − 2M.

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $A_1$ |
|---|---|---|---|---|---|---|---|
| 3 | $x_1$ | 1 | 1 | 1 | 1 | 0 | 0 |
| −M | $A_1$ | **2** | 0 | 0 | −2 | −1 | 1 |
| | $Z_j-C_j$ | 3−2M | 0 | 5 | 3+2M | M | 0 |

All $\Delta_j\ge0$ but $A_1=2$ is still in the basis. **∴ Infeasible, no solution.** (Do not write Z = 3.)

**(iv) Alternate optimum:** $\Delta_j=0$ for a non-basic variable in the final table.

### Two mark questions (Unit 1)

1. **Define OR.** (Application of **scientific methods** to complex problems of managing large systems of men, machines, materials and money, to give a quantitative basis for decisions.)
2. **Give a layman example of OR.** (Choosing the **shortest route** to college, planning a monthly budget, choosing the shortest queue.)
3. **Applications of OR.** (**Finance, marketing, production scheduling, transportation, inventory, personnel, defence, project management (PERT/CPM)**.)
4. **What is an LPP? When is the graphical method used?** (**Optimisation of a linear objective function** subject to linear constraints and non-negativity. Graphical method: only when there are two decision variables.)
5. **Objective function and feasible region.** (Objective function: the **linear function (profit/cost) to be optimised**. Feasible region: the common region satisfying all constraints and non-negativity.)
6. **Standard form of LPP.** (All constraints are **equations** (using slack/surplus), all $b_i\ge0$, all $x_j\ge0$.)
7. **Feasible, optimal, unbounded and infeasible solutions.** (Feasible: satisfies all constraints. Optimal: feasible and gives the **best Z**. Unbounded: Z can increase indefinitely. Infeasible: no point satisfies all constraints.)
8. **Degeneracy in LPP.** (A **basic variable takes the value zero**; caused by a tie in the minimum ratio; may lead to cycling.)
9. **Slack vs surplus vs artificial variable.** (Slack: **added to ≤**. Surplus: subtracted from ≥. Artificial: added to ≥ and = to get the initial basis, with penalty −M.)
10. **What is the role of OR in decision making?** (OR gives the manager a **quantitative (numerical) basis** for decisions. Steps: define the problem, find the alternatives, choose the best one, review it.)
11. **Give applications of OR in aviation industry.** (Crew scheduling, **flight scheduling**, gate and runway allotment, fuel planning, ticket pricing and seat booking, aircraft maintenance and spares.)
12. **Characteristics of OR.** (Decision making, **inter-disciplinary team**, scientific approach, wholistic (system) approach, objective approach.)
13. **Scope of OR in business and industry.** (Finance: budgeting. Marketing: product selection, advertising. **Manufacturing:** production scheduling. Personnel: recruitment, assigning jobs. R & D: project selection and control.)
14. **Limitations of OR.** (Factors that cannot be measured (**intangible**) are ignored, costly and time consuming, needs experts and computers, gap between the manager and the OR team.)
15. **Define operation.** (A set of **activities** involved in achieving a desired outcome.)
16. **What is an OR model?** (A **simplified representation** of a real life problem or situation. Ex: map (iconic), graph (analogue), equation (mathematical).)
17. **Define decision variables.** (The variables **whose values are to be found**, like $x_1, x_2$. Ex: number of units of product A and B.)
18. **What are constraints? Give an example.** (The **restrictions or limits** on the objective function. Ex: only 100 hours of machine time is available: $2x_1+x_2\le100$.)
19. **Types of constraints.** (Demand (requirement) constraint: **≥**. Supply (availability) constraint: **≤**. Equality constraint: **=**.)
20. **Assumptions of LPP.** (**Proportionality, additivity, divisibility, certainty**.)
21. **Limitations of LPP.** (Works only for **linear** relations, all data must be known exactly, answer may come in fractions, only one objective.)
22. **Infeasible and unbounded solution, difference.** (Infeasible: **no common region**, no point satisfies all constraints. Unbounded: a region exists but it is **open**, so Z can increase without limit.)
23. **Feasible and optimal solution, difference.** (Feasible: satisfies all the constraints, there can be many. Optimal: the feasible solution having the **best value of Z**.)
24. **Basic solution and basic feasible solution (BFS).** (m equations in n variables: put **n − m variables = 0** and solve the rest. If all the values are ≥ 0 it is a BFS.)
25. **Degenerate and non-degenerate BFS.** (Degenerate: one or more **basic variables are zero**. Non-degenerate: all m basic variables are positive.)
26. **Key column, key row, key element.** (Key column: most negative $Z_j-C_j$ (entering variable). Key row: **minimum ratio** (leaving variable). Key element: where they meet.)
27. **What is Big-M method?** (Simplex method for ≥ or = constraints. Artificial variables are added and given a very big penalty **−M** (Max) or +M (Min) so that they leave the basis.)
28. **What is two-phase method?** (Phase I: make the **sum of artificial variables zero**. Phase II: use that table to optimise the given Z.)
29. **What is sensitivity analysis?** (Studying how the **optimal solution changes** when the data ($c_j$, $b_i$, $a_{ij}$) change a little. Also called post-optimal analysis.)
30. **Sketch an impossible (infeasible) LPP.** ($x_1+x_2\le1$ and $x_1+x_2\ge3$: two parallel lines with regions on opposite sides, so **no common region**.)
31. **What is genetic algorithm?** (A search method based on **natural evolution**. Steps: population, fitness, selection, crossover, mutation, repeat till the best solution.)
32. **What is MPSO and NSGA?** (MPSO: **Modified Particle Swarm Optimisation**, particles move towards their own best and the group best position. NSGA: **Non-dominated Sorting Genetic Algorithm**, used when there are two or more objectives.)

### Important questions (Unit 1)

1. Simplex method (imp)
2. Graphical method and types of solutions (imp)
3. Big-M method (imp)
4. Formulation of LPP
5. Theory: OR definition, characteristics, phases, models, scope and limitations (imp)
6. Theory: advantages, limitations and applications of LP
7. Theory: degeneracy, unbounded and infeasible solutions with example
8. Theory: role of slack, surplus and artificial variables

### Question bank answers (Unit 1)

| No. | Problem | Answer |
|---|---|---|
| 1 | Max $90x_1+40x_2$, $10x_1+10x_2\le200$, $20x_2+30x_3\le450$ | (20, 0), Z = **1800** ($x_3$ is a misprint, answer is same) |
| 2 | Max $4x_1+6x_2$, $x_1+3x_2\le240$, $3x_1+4x_2\le270$, $2x_1+x_2\le180$ | (0, 67.5), Z = **405** |
| 3 | Max $3x_1+2x_2$, $x_1-x_2\le-1$, $-0.5x_1+x_2\le2$ | (2, 3), Z = **12** |
| 4 | Min $3x_1+2x_2$, $-2x_1+x_2\le1$, $x_1\le2$, $x_1+x_2\le3$ | (0, 0), Z = **0** |
| 5 | Max $6x_1+8x_2$, $5x_1+10x_2\le60$, $4x_1+4x_2\le40$ | (8, 2), Z = **64** |
| 6 | Max $60x_1+70x_2$, $2x_1+x_2\le300$, $3x_1+4x_2\le509$, $4x_1+7x_2\le812$ | (138.2, 23.6), Z = **9944** |
| 7 | Formulation, products A and B | Done above |
| 8 | Max $5x+4y$, $6x+4y\le24$, $x+2y\le6$ | (3, 1.5), Z = **21** |
| 9 | Min $3x+5y$, $x+2y\ge8$, $3x+2y\ge12$ | (2, 3), Z = **21** |
| 10 | Max $3x+5y$, $x\le4$, $2y\le12$, $3x+2y\le18$ | (2, 6), Z = **36** |
| 11 | Max $4x_1+3x_2$, $2x_1+x_2\le8$, $x_1+2x_2\le8$ | (8/3, 8/3), Z = **56/3** |
| 12 | Max $50x+40y$, $2x+y\le40$, $x+2y\le50$ | (10, 20), Z = **1300** |

## Unit 2 - Duality and Network Analysis

### Duality

<img src="images/aor/u2_duality.png" alt="Primal to dual conversion" width="380">

*Fig: Primal to dual conversion*

**Definition:** Every LPP has another mirror-image LPP built from the **same data**. The given problem is called the **primal** and the other is called the **dual**. The optimal value of both is the same.

**Basic terms:**

1. **Primal:** the original LPP.
2. **Dual:** the LPP formed from the primal by the rules below.
3. **Dual variables ($y_i$):** one for each primal constraint.
4. **Shadow price:** the value of one extra unit of a resource = optimal value of its dual variable.
5. **Unrestricted variable:** a variable that can be positive, negative or zero.

**Rules (algorithm) to write the dual:**

1. If the primal is **Max**, make all the constraints **≤**; if **Min**, make all **≥** (multiply by −1 if needed).
2. Max becomes **Min** and Min becomes Max.
3. Number of dual variables = number of primal **constraints**.
4. Number of dual constraints = number of primal **variables**.
5. RHS of the primal becomes the **coefficients of the dual objective**.
6. Objective coefficients of the primal become the **RHS of the dual**.
7. Rows of the coefficient matrix become columns (**transpose**).
8. ≤ becomes ≥ (and ≥ becomes ≤). All dual variables ≥ 0.
9. If a primal constraint is "**=**", its dual variable is **unrestricted** in sign.

**Primal-dual relation:**

| Primal | Dual |
|---|---|
| Max Z | Min W |
| n variables | n constraints |
| m constraints | m variables |
| RHS $b_i$ | coefficients of objective |
| coefficients $c_j$ | RHS |
| ≤ | ≥ |
| "=" constraint | unrestricted variable |
| Unbounded | Infeasible |

**Theorems:**

1. Dual of the dual is the primal.
2. **Weak duality:** $Z\le W$ for any feasible solutions.
3. **Strong duality:** if one has an optimal solution, the other also has, and the values are equal.
4. **Complementary slackness:** if a constraint has slack > 0, its dual variable is 0.
5. Dual values = $\Delta_j$ of the slack columns in the final simplex table (**shadow prices**). In the Unit 1 simplex example: $y_1=5/3$, $y_2=25/9$, $y_3=0$ and $360(5/3)+180(25/9)=1100=Z$.

**Formula:**

> $\text{Max } Z=\text{Min } W$

**Advantages of duality:**

1. Less calculation when the primal has many constraints and few variables.
2. Checks the accuracy of the primal answer.
3. Gives shadow prices (economic meaning) of resources.
4. Helps the management in decisions.
5. Basis for the dual simplex method and sensitivity analysis.

#### Problem: Write the dual (imp)

**Q.** Min $Z=20x_1+30x_2$; $x_1+2x_2\le20$, $x_1+x_2\le12$, $5x_1+x_2\le4$, $x_1,x_2\ge0$.

**Sol:**

Step 1: the given problem is of **minimisation type**, so all constraints must be ≥. Multiply each by −1:

- $-x_1-2x_2\ge-20$
- $-x_1-x_2\ge-12$
- $-5x_1-x_2\ge-4$

Step 2: 3 constraints → **3 dual variables** $y_1,y_2,y_3$; 2 variables → 2 dual constraints.

Step 3 (Dual): Max $W=-20y_1-12y_2-4y_3$ subject to:

- $-y_1-y_2-5y_3\le20$
- $-2y_1-y_2-y_3\le30$
- $y_1,y_2,y_3\ge0$

(Check: both optima are 0 → $Z^*=W^*$.)

#### Problem: Dual with "=" constraint

**Q.** Min $Z=2x_2+5x_3$, $x_1+x_2\le2$, $2x_1+x_2+6x_3\le6$, $x_1-x_2+3x_3=4$, all $x\ge0$.

**Sol:** It is Min, so make ≤ into ≥:

$-x_1-x_2\ge-2$

$-2x_1-x_2-6x_3\ge-6$

$x_1-x_2+3x_3=4$ (keep as it is)

3 constraints, so dual variables are $y_1,y_2,y_3$. The third is "=", so $y_3$ is unrestricted.

**∴ Dual:** Max $W=-2y_1-6y_2+4y_3$

subject to $-y_1-2y_2+y_3\le0$

$-y_1-y_2-y_3\le2$

$-6y_2+3y_3\le5$

$y_1,y_2\ge0$, $y_3$ unrestricted.

#### Problem: Dual of a Max problem

**Q.** Max $Z=4x_1+2x_2$, $-x_1-x_2\le-3$, $-x_1+x_2\le-2$, $x_1,x_2\ge0$.

**Sol:** It is Max and all constraints are already ≤.

**∴ Dual:** Min $W=-3y_1-2y_2$

subject to $-y_1-y_2\ge4$

$-y_1+y_2\ge2$

$y_1,y_2\ge0$.

### Dual simplex method

**Definition:** The dual simplex method starts from a table that is **optimal but infeasible** (some $X_B<0$) and moves towards feasibility while keeping optimality. It is used for Min problems with ≥ constraints, without artificial variables.

**Basic terms:**

1. **Optimal table:** all $\Delta_j=Z_j-C_j\ge0$.
2. **Infeasible table:** some $X_B<0$.
3. **Leaving variable:** the basic variable with the most negative $X_B$ (chosen first).
4. **Entering variable:** chosen by the minimum ratio rule below.

**Algorithm:**

1. Convert the problem to **maximisation**.
2. Write all constraints in **≤ form** (multiply ≥ by −1).
3. Add **slack variables** and write the initial table.
4. Check that all **$\Delta_j\ge0$**; otherwise the method cannot be used.
5. If all **$X_B\ge0$**, the solution is optimal and feasible. Stop.
6. **Leaving variable:** the row with the **most negative $X_B$** (key row).
7. **Entering variable:** for the negative elements of the key row find the ratio below; the minimum gives the key column.
8. If the key row has no negative element, the problem is **infeasible**.
9. Make the key element 1 and other elements of the key column 0.
10. Go to step 5.

**Formula:**

> $\min\left|\dfrac{\Delta_j}{a_{rj}}\right|,\quad a_{rj}<0$

#### Problem: Dual simplex (imp)

**Q.** Min $Z=3x_1+x_2$; $x_1+x_2\ge1$, $2x_1+3x_2\ge2$, $x_1,x_2\ge0$.

**Sol:**

Step 1: the given objective function is of **minimisation type**; convert to Max: Max $Z'=-3x_1-x_2$.

Step 2: constraints are **≥**, so multiply by −1:

- $-x_1-x_2\le-1$
- $-2x_1-3x_2\le-2$

Step 3: **add slack variables:** $-x_1-x_2+s_1=-1$; $-2x_1-3x_2+s_2=-2$.

**Table I**

| $C_B$ | BV | $X_B$ | $x_1$ (−3) | $x_2$ (−1) | $s_1$ (0) | $s_2$ (0) |
|---|---|---|---|---|---|---|
| 0 | $s_1$ | −1 | −1 | −1 | 1 | 0 |
| 0 | $s_2$ | **−2** ← | −2 | **[−3]** | 0 | 1 |
| | $Z_j-C_j$ | Z′ = 0 | 3 | 1 | 0 | 0 |
| | Ratio $\lvert\Delta_j/a_{2j}\rvert$ | | 3/2 | **1/3** ↑ | – | – |

All $\Delta_j\ge0$ (optimal) but $X_B<0$ (infeasible). Most negative $X_B=-2$ → **$s_2$ leaves**; min ratio 1/3 → $x_2$ enters; key element −3.

**How Table I is found ($C_B$ = 0, 0):**

1. $Z_j=0$ for every column, so $\Delta_j=0-C_j$: $x_1$: 0 − (−3) = 3; $x_2$: 0 − (−1) = 1; $s_1$, $s_2$: 0.
2. Key row = $R_2$ ($X_B=-2$ is most negative). Negative elements in $R_2$: −2 ($x_1$), −3 ($x_2$).
3. Ratios: $x_1$: |3 ÷ (−2)| = 3/2; $x_2$: |1 ÷ (−3)| = 1/3. Minimum 1/3, so $x_2$ enters.

**Row operations (Table I → Table II):**

1. **New key row** $R_2$ ($x_2$) $=R_2\div(-3)$: $X_B$ −2/−3 = 2/3; $x_1$ −2/−3 = 2/3; $x_2$ 1; $s_1$ 0; $s_2$ 1/−3 = −1/3.
2. **New $R_1$ = $R_1-(-1)\times$ New $R_2$** $=R_1+$ New $R_2$: $X_B$ −1 + 2/3 = −1/3; $x_1$ −1 + 2/3 = −1/3; $x_2$ −1 + 1 = 0; $s_1$ 1 + 0 = 1; $s_2$ 0 + (−1/3) = −1/3.
3. **$Z_j-C_j$** with $C_B$ = (0, −1): $x_1$: 0(−1/3) − 1(2/3) − (−3) = 7/3; $s_2$: 0(−1/3) − 1(−1/3) − 0 = 1/3; Z′ = 0(−1/3) − 1(2/3) = −2/3.

**Table II**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ |
|---|---|---|---|---|---|---|
| 0 | $s_1$ | **−1/3** ← | −1/3 | 0 | 1 | **[−1/3]** |
| −1 | $x_2$ | 2/3 | 2/3 | 1 | 0 | −1/3 |
| | $Z_j-C_j$ | Z′ = −2/3 | 7/3 | 0 | 0 | 1/3 |
| | Ratio | | 7 | – | – | **1** ↑ |

**$s_1$ leaves**; ratios 7 and 1 → $s_2$ enters; key element −1/3.

**Ratios in Table II (key row $R_1$, $X_B=-1/3$):**

1. Negative elements in $R_1$: −1/3 ($x_1$), −1/3 ($s_2$).
2. $x_1$: |(7/3) ÷ (−1/3)| = 7; $s_2$: |(1/3) ÷ (−1/3)| = 1. Minimum 1, so $s_2$ enters.

**Row operations (Table II → Table III):**

1. **New key row** $R_1$ ($s_2$) $=R_1\div(-\tfrac13)=-3R_1$: $X_B$ −3(−1/3) = 1; $x_1$ −3(−1/3) = 1; $x_2$ 0; $s_1$ −3(1) = −3; $s_2$ 1.
2. **New $R_2$ = $R_2-(-\tfrac13)\times$ New $R_1$** $=R_2+\tfrac13$ New $R_1$: $X_B$ 2/3 + 1/3 = 1; $x_1$ 2/3 + 1/3 = 1; $x_2$ 1 + 0 = 1; $s_1$ 0 + (−1) = −1; $s_2$ −1/3 + 1/3 = 0.
3. **$Z_j-C_j$** with $C_B$ = (0, −1): $x_1$: 0(1) − 1(1) − (−3) = 2; $s_1$: 0(−3) − 1(−1) − 0 = 1; Z′ = 0(1) − 1(1) = −1.

**Table III**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ |
|---|---|---|---|---|---|---|
| 0 | $s_2$ | 1 | 1 | 0 | −3 | 1 |
| −1 | $x_2$ | 1 | 1 | 1 | −1 | 0 |
| | $Z_j-C_j$ | Z′ = −1 | 2 | 0 | 1 | 0 |

All $X_B\ge0$ and all $\Delta_j\ge0$, so the solution is **optimal and feasible**.

**∴** $x_1=0$, $x_2=1$, **Min Z = −(−1) = 1**.

Practice:

- Paper Q3: Max $-2x_1-3x_2$ → one iteration → **(5, 0), Z = −10**.
- Paper Q3b → **(2, 0), Z = 2**.
- Paper Q3 (mixed ≥/≤) → after one dual-simplex step the table is not optimal, so continue with the ordinary simplex → **(7, 0), Z = 21**.
- Max $-4x_1-6x_2-18x_3$, $x_1+3x_3\ge3$, $x_2+2x_3\ge5$ → (0, 3, 1), Z = **−36**
- Max $-2x_1-x_3$, $x_1+x_2-x_3\ge5$, $x_1-2x_2+4x_3\ge8$ → (0, 14, 9), Z = **−9**
- Min $2x_1+3x_3$, $2x_1-x_2-x_3\ge3$, $x_1-x_2+x_3\ge2$ → (2, 0, 0), Z = **4**
- Min $2x_1+2x_2+4x_3$, $2x_1+3x_2+5x_3\ge2$, $3x_1+x_2+7x_3\le3$, $x_1+4x_2+6x_3\le5$ → (0, 2/3, 0), Z = **4/3**
- Max $-3x_1-2x_2$, $x_1+x_2\ge1$, $x_1+x_2\le7$, $x_1+2x_2\ge10$, $x_2\le3$ → (4, 3), Z = **−18**. Note: (0, 5), Z = −10 is wrong because $x_2\le3$ fails.

### Simplex and dual simplex, difference

| Simplex | Dual simplex |
|---|---|
| Starts feasible but not optimal | Starts optimal but infeasible |
| First choose the **entering** variable | First choose the **leaving** variable |
| All $X_B\ge0$ always | All $Z_j-C_j\ge0$ always |
| Artificial variables may be needed | Not needed |

### Network analysis

<img src="images/aor/u2_network_terms.png" alt="Merge, burst and dummy activities" width="380">

*Fig: Merge, burst and dummy activities*

**Definition:** Network analysis is a technique for **planning, scheduling and controlling** large projects by drawing them as a network of activities (arrows) and events (nodes). PERT and CPM are network techniques.

**Basic terms:**

1. **Activity:** a work that takes time and resources. Shown by an arrow.
2. **Event (node):** start or finish of an activity. Shown by a circle. Takes no time.
3. **Merge event:** many activities end at it. **Burst event:** many activities start from it.
4. **Predecessor / successor:** activity that comes before / after.
5. **Concurrent (parallel) activities:** can be done at the same time.
6. **Dummy activity:** takes **zero time**, dotted arrow, only to show dependency.
7. **Dangling activity:** has no successor. Join it to the last node by a dummy.
8. **Path:** continuous chain of activities from start to end.
9. **Critical path:** the **longest path**; it gives the minimum time to complete the project. Its activities have TF = 0.

**Rules for drawing a network:**

1. Each activity is shown by **one arrow** only.
2. Arrows go from left to right; time flows along the arrow.
3. No two activities can have the same start and end events (use a dummy).
4. There is only one start event and one end event.
5. No **looping** (cycle), no **dangling**, no **redundancy**.

**Dummy is used when:** two activities have the same start and end nodes, to show the dependency correctly, and to connect dangling activities.

**Numbering of events (Fulkerson's rule):**

1. Number the starting event (only outgoing arrows) as 1.
2. Delete all arrows going out of it. New starting events appear.
3. Number them 2, 3, ... from top to bottom.
4. Repeat till the last event is numbered.

### CPM (Critical Path Method)

**Definition:** CPM is a **deterministic** network method (one time estimate per activity) used to find the **critical path**, the project duration and the floats of activities. It is used for known projects like construction.

**Basic terms:**

1. **ES / EF:** earliest start / earliest finish of an activity.
2. **LS / LF:** latest start / latest finish without delaying the project.
3. **E (earliest event time):** found by the forward pass.
4. **L (latest event time):** found by the backward pass.
5. **Total float:** delay possible without delaying the project.
6. **Free float:** delay possible without delaying the next activity.
7. **Independent float:** delay possible even if the previous activity finishes late and the next one starts early.

**Algorithm:**

1. List the activities with their predecessors and times.
2. Draw the network and number the events (Fulkerson's rule).
3. **Forward pass:** $E_1=0$; $E_j=\max(E_i+t_{ij})$ (take **maximum** at a merge event).
4. **Backward pass:** $L_{last}=E_{last}$; $L_i=\min(L_j-t_{ij})$ (take **minimum** at a burst event).
5. For each activity find ES, EF, LS, LF.
6. Find total float, free float and independent float.
7. Activities with **TF = 0** are critical.
8. Join the critical activities to get the critical path.
9. Project duration = length of the critical path = $E_{last}$.

**Formulas:**

> $EF=ES+t,\qquad LS=LF-t$

> $TF=LS-ES=LF-EF$

> $FF=E_j-E_i-t_{ij}$

> $IF=E_j-L_i-t_{ij}\ (\text{if negative take }0)$

Interfering float = TF − FF.

#### Problem: CPM with floats (imp)

**Q.** A(1-2, 3), B(1-3, 4), C(2-4, 6), D(3-4, 2), E(3-5, 5), F(4-5, 4) days.

<img src="images/aor/u2_cpm_network.png" alt="CPM network with E and L values" width="380">

*Fig: CPM network with E and L values*

**Sol:**

**Forward pass:** $E_1=0$, $E_2=3$, $E_3=4$, $E_4=\max(3+6,\ 4+2)=9$, $E_5=\max(9+4,\ 4+5)=13$.

**Backward pass:** $L_5=13$, $L_4=9$, $L_3=\min(9-2,\ 13-5)=7$, $L_2=3$, $L_1=0$.

| Act | t | ES | EF | LS | LF | TF | FF | IF |
|---|---|---|---|---|---|---|---|---|
| A | 3 | 0 | 3 | 0 | 3 | **0** | 0 | 0 |
| B | 4 | 0 | 4 | 3 | 7 | 3 | 0 | 0 |
| C | 6 | 3 | 9 | 3 | 9 | **0** | 0 | 0 |
| D | 2 | 4 | 6 | 7 | 9 | 3 | 3 | 0 |
| E | 5 | 4 | 9 | 8 | 13 | 4 | 4 | 1 |
| F | 4 | 9 | 13 | 9 | 13 | **0** | 0 | 0 |

**∴** critical path **A → C → F (1-2-4-5)**; **project duration = 13 days**.

**Practice:**

- 1-2: 1, 2-3: 4, 2-4: 5, 3-4: 3, 4-5: 1.5, 3-6: 1.5, 4-7: 3.5, 5-7: 2.5, 6-7: 1, 7-8: 4 months → critical path **1-2-3-4-5-7-8, 16 months**
- 1-2: 2.5, 2-3: 2.5, 2-4: 1.5, 3-4: 1, 3-5: 1, 4-5: 2, 5-6: 3, 6-7: 1.5, 5-7: 1.5 → **1-2-3-4-5-6-7, 12.5**
- A 6, B 3, C 5 (after A), D 4 (A), E 3 (A), F 3 (C), G 5 (D), H 5 (B, E), I 2 (D, H), J 3 (F, G, I) → **A-E-H-I-J, 19 days**
- 0-1: 2, 1-2: 8, 1-3: 10, 2-4: 6, 2-5: 3, 3-4: 3, 3-6: 7, 4-7: 5, 5-7: 2, 6-7: 8 → **0-1-3-6-7, 27**

### PERT

**Definition:** PERT (Programme Evaluation and Review Technique) is a **probabilistic** network method used when activity times are **uncertain** (R & D, defence projects). Three time estimates are taken for each activity.

**Basic terms:**

1. **Optimistic time ($t_o$):** shortest time if everything goes well.
2. **Most likely time ($t_m$):** time under normal conditions.
3. **Pessimistic time ($t_p$):** longest time if everything goes wrong.
4. **Expected time ($t_e$):** weighted average of the three times (beta distribution).
5. **Variance ($\sigma^2$):** measure of uncertainty of the activity time.
6. **Scheduled time ($T_S$):** the due date given for the project.

**Algorithm:**

1. Draw the network.
2. Find the expected time $t_e$ of every activity.
3. Find the variance $\sigma^2$ of every activity.
4. Using $t_e$, find the critical path and the expected project time $T_E$.
5. Add the variances of the critical activities only.
6. Find $\sigma$ = square root of that sum.
7. Find Z (standard normal variate).
8. Read the probability from the normal table: $P(T\le T_S)=P(z\le Z)$.

**Formulas:**

> $t_e=\dfrac{t_o+4t_m+t_p}{6}$

> $\sigma=\dfrac{t_p-t_o}{6},\qquad \sigma^2=\left(\dfrac{t_p-t_o}{6}\right)^2$

> $Z=\dfrac{T_S-T_E}{\sigma}$

Ex: (4, 7, 10) days gives $t_e=\dfrac{4+28+10}{6}=7$ days, $\sigma=\dfrac{10-4}{6}=1$ day.

**Advantages:** used when time is uncertain, gives the probability of finishing in time, shows the critical activities.

**Limitations:** the three times are only guesses, large networks become complicated, the critical path may change.

#### Problem: PERT probability (imp)

**Q.** Critical activities A(1, 3, 5), C(3, 6, 9), F(2, 4, 6) as $(t_o,t_m,t_p)$. Find the probability of finishing in 15 days.

<img src="images/aor/u2_pert_curve.png" alt="Normal curve for PERT probability" width="380">

*Fig: Normal curve for PERT probability*

**Sol:**

$t_e=\dfrac{t_o+4t_m+t_p}{6}$: A = 18/6 = 3, C = 36/6 = 6, F = 24/6 = 4 → **$T_E=13$**.

$\sigma^2=\left(\dfrac{t_p-t_o}{6}\right)^2$: A = 0.444, C = 1, F = 0.444 → sum = 1.889 → **$\sigma=1.374$**.

$Z=\dfrac{T_S-T_E}{\sigma}=\dfrac{15-13}{1.374}=1.46$ → normal table Φ(1.46) = 0.9279 → **P ≈ 92.8%**.

### PERT and CPM, difference: (imp)

| PERT | CPM |
|---|---|
| Probabilistic | Deterministic |
| Three time estimates | One time estimate |
| Event oriented | Activity oriented |
| New, uncertain projects (R & D, defence) | Known projects (construction, maintenance) |
| Time and probability | Time and cost |
| Crashing is not used | Crashing is used |

### Crashing (time-cost trade off)

**Definition:** Crashing is reducing the project duration by putting **extra resources** on critical activities, with the **least increase in cost**.

**Basic terms:**

1. **Normal time (NT) / normal cost (NC):** time and cost under normal working.
2. **Crash time (CT) / crash cost (CC):** minimum possible time and its cost.
3. **Cost slope:** extra cost for reducing one day.
4. **Direct cost:** labour, material; it **increases** on crashing.
5. **Indirect cost:** overheads, rent; it **decreases** on crashing.
6. **Optimum duration:** the duration with the least total cost.

**Algorithm:**

1. Draw the network and find the critical path with normal times.
2. Find the normal total cost = direct cost + indirect cost.
3. Find the cost slope of each activity.
4. Crash the **critical activity having the lowest cost slope** by one (or more) day.
5. Do not crash below its crash time.
6. Find the new critical path(s) and the new duration.
7. If there are two critical paths, crash both together.
8. Find the total cost each time.
9. Stop when the total cost starts **increasing**; the previous duration is the optimum.

**Formulas:**

> $\text{Cost slope}=\dfrac{CC-NC}{NT-CT}$

> $\text{Total cost}=\text{Direct cost}+\text{Indirect cost}$

Ex: NT = 8 days, CT = 6 days, NC = ₹4000, CC = ₹5000. Cost slope = (5000 − 4000)/(8 − 6) = **₹500 per day**.

#### Problem: Crashing (imp)

**Q.** Paths A–C and B–D. (Normal time / crash time in days, cost slope in ₹/day): A 4/2, 100; C 5/3, 150; B 3/2, 80; D 4/3, 60. Normal direct cost ₹2000; indirect cost ₹200/day.

<img src="images/aor/u2_crashing.png" alt="Crashing – cost against duration" width="380">

*Fig: Crashing – cost against duration*

**Sol:**

**Cost slope** $=\dfrac{CC-NC}{NT-CT}$ (given).

**Normal:** A–C = 9 days (critical); B–D = 7. Total = 2000 + 9 × 200 = ₹3800.

| Step | Crash | Duration | Direct | Indirect | Total |
|---|---|---|---|---|---|
| 0 | – | 9 | 2000 | 1800 | 3800 |
| 1 | A by 1 (₹100 < ₹200) | 8 | 2100 | 1600 | 3700 |
| 2 | A by 1 → both paths critical | 7 | 2200 | 1400 | **3600** |
| 3 | C + D together (₹210 > ₹200) | 6 | 2410 | 1200 | 3610 ↑ |

**∴ optimum duration = 7 days**, **minimum total cost = ₹3600** (stop, because further crashing raises the total cost).

**Rules:** crash only critical activities, the lowest slope first, never below the crash time, and crash all parallel critical paths together.

### Two mark questions (Unit 2)

10. **What is duality / features of duality?** (Every LPP (**primal**) has a mirror dual built from the same data; dual of dual = primal; $Z^*_{primal}=W^*_{dual}$; dual variables = shadow prices.)
11. **Differentiate primal and dual.** (Max ↔ Min; constraints ↔ variables; RHS ↔ objective coefficients; matrix **transposed**; ≤ ↔ ≥.)
12. **How does dual simplex differ from simplex?** (Simplex: **feasible → optimal**, entering variable chosen first. Dual simplex: optimal but infeasible → feasible, leaving variable chosen first, no artificial variables.)
13. **Critical path.** (The **longest path** in the network; its activities have zero total float; its length = project duration.)
14. **Total float.** ($TF=LS-ES=LF-EF$; how long an activity can be delayed **without delaying the project**.)
15. **PERT vs CPM.** (PERT: **probabilistic**, 3 time estimates, R&D projects. CPM: deterministic, 1 time estimate, time–cost trade-off/crashing.)
16. **Cost slope.** ($\dfrac{CC-NC}{NT-CT}$ = **extra cost per unit time saved** by crashing.)
8. **Define primal and dual.** (The given LPP is the **primal**. The other LPP made from the same data is its **dual**.)
9. **State any two rules to convert primal into dual.** (Max becomes **Min**. RHS of primal becomes the objective coefficients of dual. Also: rows become columns, ≤ becomes ≥.)
10. **Relation between primal and dual solutions.** (If both have feasible solutions then **Max Z = Min W**. If one is unbounded, the other is infeasible. Solving one gives the answer of the other.)
11. **Economic interpretation of dual variables.** (A dual variable is the **shadow price** of a resource: the increase in Z if one more unit of that resource is available.)
12. **What is dual simplex method?** (A method to solve an LPP when the starting solution is **optimal ($Z_j-C_j\ge0$) but infeasible** (some $X_B$ negative).)
13. **Conditions to apply dual simplex method.** (1. Objective is Max and all constraints are ≤. 2. **All $Z_j-C_j\ge0$**. 3. At least one $X_B$ is negative.)
14. **How do you select key row and key column in dual simplex?** (Key row: **most negative $X_B$**. Key column: divide $\Delta_j$ by the negative elements of the key row and take the least absolute value. Ex: max(−6, −9) = −6.)
15. **When is dual simplex useful?** (When the constraints are **≥ type** with a minimisation objective. Artificial variables are not needed.)
16. **Expand PERT and CPM.** (PERT: **Programme Evaluation and Review Technique**. CPM: **Critical Path Method**.)
17. **Define a project network.** (A diagram of **arrows (activities) and circles (events)** showing the order of all activities of a project.)
18. **Define activity and event.** (Activity: a work that takes **time and resources**, shown by an arrow. Event: the start or end point of an activity, takes no time, shown by a circle.)
19. **What is a dummy activity? Why is it used?** (An imaginary activity of **zero time**, shown by a dotted arrow. Used to show the dependency, so that two activities do not have the same start and end nodes.)
20. **Predecessor and successor activity.** (Predecessor: must be **completed before** another activity. Successor: comes after it.)
21. **Define slack and float.** (Slack is for an **event** = L − E. Float is for an **activity** = LS − ES.)
22. **Write the formulas of floats.** ($TF=LS-ES$. $FF=TF-$ head slack. $IF=FF-$ tail slack. **Interfering float = TF − FF**.)
23. **Errors in a network.** (**Looping** (arrows form a circle), **dangling** (activity with no successor), **redundancy** (unnecessary dummy or predecessor).)
24. **Three time estimates of PERT.** ($t_o$ = optimistic (**shortest**), $t_m$ = most likely (normal), $t_p$ = pessimistic (longest).)
25. **Find expected time and variance for (2, 5, 8).** ($t_e=\dfrac{2+4(5)+8}{6}=$ **5 days**, $\sigma^2=\left(\dfrac{8-2}{6}\right)^2=1$.)
26. **What is crashing?** (Reducing the project time by using **extra resources** on critical activities with least increase in cost.)
27. **Normal time, crash time, normal cost, crash cost.** (Normal time: time under normal conditions. Crash time: **shortest possible time** with extra resources. Their costs are normal cost and crash cost.)
28. **Direct and indirect cost.** (Direct: labour, material, machine, it **increases on crashing**. Indirect: rent, supervision, office, it decreases when the project time is reduced.)
29. **What is optimum duration?** (The project time at which the **total cost (direct + indirect) is minimum**.)

### Important questions (Unit 2)

1. Dual simplex method (imp)
2. Write the dual of an LPP (imp)
3. CPM: network, critical path and floats
4. PERT: expected time, variance and probability
5. Crashing (time-cost trade off)
6. Theory: duality and rules for the dual; primal-dual relation; compare PERT and CPM; procedure for critical path, crashing

### Question bank answers (Unit 2)

| No. | Problem | Answer |
|---|---|---|
| 1 | Min $12x_1+20x_2$, $6x_1+8x_2\ge100$, $14x_1+24x_2\ge240$ | (15, 5/4), Z = **205** |
| 2 | Max $-2x_1-3x_2$, $x_1+x_2\ge5$, $x_1+2x_2\ge6$ | (4, 1), Z = **−11** |
| 3 | Dual with "=" | Done above |
| 4 | Max $x_1+2x_2+3x_3$, $x_1-x_2+x_3\ge4$, $x_1+2x_3\le8$, $x_2-x_3\ge2$ | (8, 4, 0), Z = **16** |
| 5 | Min $2x_1+x_2$, $3x_1+x_2\ge3$, $4x_1+3x_2\ge6$, $x_1+2x_2\ge3$ | (3/5, 6/5), Z = **12/5** |
| 6 | Dual of Max $4x_1+2x_2$, $-x_1-x_2\le-3$, $x_1+x_2\le-2$ | Min $W=-3y_1-2y_2$, $-y_1+y_2\ge4$, $-y_1+y_2\ge2$, $y\ge0$ |
| 7 | Min $3x_1+x_2$ | Done above, Z = **1** |
| 8 | Dual of Max $3x_1+5x_2$, $x_1+2x_2\le8$, $3x_1+2x_2\le12$ | Min $W=8y_1+12y_2$, $y_1+3y_2\ge3$, $2y_1+2y_2\ge5$, $y\ge0$ |
| 9 | Min $2x_1+3x_2$, $x_1+x_2\ge4$, $2x_1+x_2\ge5$ | (4, 0), Z = **8** |
| 10 | A(1-2) 3, B(1-3) 4, C(2-4) 5, D(3-4) 2, E(4-5) 3 | Critical **A-C-E (1-2-4-5), 11 days** |
| 11 | (2, 5, 8) | $t_e$ = **5 days**, variance = **1** |
| 12 | Cost slope of A, B, C | A = **100**, B = **100**, C = **150** per day |
| 13 | A-C-E = 10, B-D-E = 9 | Critical A-C-E, **10 days**. After C − 2: A-C-E = 8, so B-D-E is critical, **9 days** |

## Unit 3 - Transportation and Assignment

### Transportation problem (TP)

<img src="images/aor/u3_tp_network.png" alt="Transportation network" width="380">

*Fig: Transportation network*

<img src="images/aor/u3_tp_steps.png" alt="Steps to solve a transportation problem" width="380">

*Fig: Steps to solve a transportation problem*

**Definition:** TP is to transport various amounts of a single homogeneous commodity from **m sources** (factories) to **n destinations** (warehouses), so that the total transportation cost is **minimum**. It is a special type of LPP.

**Basic terms:**

1. **Source (origin):** place from where goods are sent; its capacity is the supply $a_i$.
2. **Destination:** place where goods are needed; its requirement is the demand $b_j$.
3. **Unit cost $C_{ij}$:** cost of sending one unit from source i to destination j.
4. **Balanced TP:** total supply = total demand.
5. **Unbalanced TP:** supply ≠ demand; add a **dummy** row or column with 0 cost.
6. **Feasible solution:** allocations that satisfy all supply and demand.
7. **IBFS:** initial basic feasible solution, found by NWCM, LCM or VAM.
8. **Non-degenerate solution:** number of occupied cells = **m + n − 1**. If less, it is **degenerate** and we add ε.
9. **Optimal solution:** the feasible solution with minimum total cost (tested by MODI).

**Mathematical form:**

> $\text{Min } Z=\sum_{i=1}^{m}\sum_{j=1}^{n}C_{ij}x_{ij}$

subject to $\sum_j x_{ij}=a_i$ (supply), $\sum_i x_{ij}=b_j$ (demand), $x_{ij}\ge0$.

**Condition for a feasible solution:**

> $\sum a_i=\sum b_j$

**Steps to solve a TP:**

1. Check whether the TP is balanced; if not, add a dummy row or column.
2. Find the IBFS by NWCM, LCM or VAM.
3. Check occupied cells = m + n − 1 (add ε if degenerate).
4. Test for optimality by MODI method.
5. If not optimal, improve by a closed loop and test again.

**Applications:**

1. Minimising **shipping costs** from plants to warehouses
2. Finding the **least-cost location** for a factory or warehouse
3. **Equipment maintenance** planning
4. **Production smoothing** (minimum-cost production schedule)
5. Maximising **profit** considering production and distribution costs

### North-West Corner Method (NWCM)

**Definition:** NWCM finds the IBFS by starting from the **top-left (north-west) cell** and allocating as much as possible, without looking at the costs.

**Algorithm:**

1. Check that the TP is balanced.
2. Start at the **north-west** cell (row 1, column 1).
3. Allocate $x_{11}=\min(a_1, b_1)$.
4. Reduce the supply and the demand by that amount.
5. If the supply of the row is finished, move **down** to the next row.
6. If the demand of the column is finished, move **right** to the next column.
7. If both are finished together, move diagonally (degenerate case).
8. Repeat till all supply and demand are finished.
9. Total cost = $\sum$ (allocation × unit cost).

### Least Cost Method (LCM)

**Definition:** LCM (matrix minima method) finds the IBFS by allocating first to the cell having the **least unit cost**.

**Algorithm:**

1. Check that the TP is balanced.
2. Select the **cell with the least cost** in the whole table.
3. If there is a **tie**, choose the cell where the **maximum allocation** is possible.
4. Allocate **min(supply, demand)** in that cell.
5. Reduce the supply and demand; **strike off** the satisfied row or column.
6. From the remaining cells again choose the least cost cell.
7. Repeat till all supply and demand are met.
8. Total cost = $\sum$ (allocation × unit cost).

### Vogel's Approximation Method (VAM)

**Definition:** VAM (penalty method) finds the IBFS using **penalties** (difference of the two lowest costs). It gives an IBFS very close to the optimal solution.

**Algorithm:**

1. Check that the TP is balanced.
2. For each row find the **penalty = difference of the two lowest costs**.
3. Do the same for each column.
4. Select the row or column with the **highest penalty**.
5. Tie in penalty: choose the one having the minimum cost, then maximum allocation.
6. Allocate the **maximum possible** in the **least-cost cell** of that row or column.
7. Strike off the satisfied row or column; adjust supply and demand.
8. **Recompute the penalties** for the remaining table.
9. Repeat till all allocations are made.
10. Total cost = $\sum$ (allocation × unit cost).

**Formula:**

> $\text{Penalty}=\text{second lowest cost}-\text{lowest cost}$

#### Problem: IBFS by NWCM, LCM and VAM (imp)

**Q.** Find the IBFS by all three methods.

| | D1 | D2 | D3 | D4 | Supply |
|---|---|---|---|---|---|
| S1 | 1 | 2 | 1 | 4 | 30 |
| S2 | 3 | 3 | 2 | 1 | 50 |
| S3 | 4 | 2 | 5 | 9 | 20 |
| Demand | 20 | 40 | 30 | 10 | 100 |

**Sol:** Supply = 30 + 50 + 20 = 100, demand = 20 + 40 + 30 + 10 = 100. ∴ The given TP is balanced.

**(i) NWCM:**

| | D1 | D2 | D3 | D4 | Supply |
|---|---|---|---|---|---|
| S1 | 1 **(20)** | 2 **(10)** | 1 | 4 | 30 |
| S2 | 3 | 3 **(30)** | 2 **(20)** | 1 | 50 |
| S3 | 4 | 2 | 5 **(10)** | 9 **(10)** | 20 |

Cost = 20(1) + 10(2) + 30(3) + 20(2) + 10(5) + 10(9) = **₹310**

**(ii) LCM:** least cost 1 is in S1-D1, S1-D3, S2-D4. Take S1-D3 first because it can hold the maximum (30).

| | D1 | D2 | D3 | D4 | Supply |
|---|---|---|---|---|---|
| S1 | 1 | 2 | 1 **(30)** | 4 | 30 |
| S2 | 3 **(20)** | 3 **(20)** | 2 | 1 **(10)** | 50 |
| S3 | 4 | 2 **(20)** | 5 | 9 | 20 |

Cost = 30(1) + 20(3) + 20(3) + 10(1) + 20(2) = **₹200**

**(iii) VAM:**

| Round | Row penalties S1, S2, S3 | Column penalties D1 to D4 | Allocation |
|---|---|---|---|
| 1 | 0, 1, 2 | 2, 0, 1, **3** | S2-D4 = **10** |
| 2 | 0, 1, 2 | **2**, 0, 1, - (tie, lower cost) | S1-D1 = **20** |
| 3 | 1, 1, **3** | -, 0, 1, - | S3-D2 = **20** |
| 4 | 1, 1, - | -, 1, 1, - (tie, lower cost) | S1-D3 = **10** |
| 5 | only S2 left | | S2-D2 = **20**, S2-D3 = **20** |

Cost = 10(1) + 20(1) + 20(2) + 10(1) + 20(3) + 20(2) = **₹180**

**∴ NWCM = 310, LCM = 200, VAM = 180.** VAM gives the least.

#### Problem: Degeneracy in TP (use of ε)

**Q.** Test the LCM solution of the above problem (₹200) by MODI.

**Sol:** Occupied cells = 5, but m + n − 1 = 3 + 4 − 1 = 6. Since 5 < 6, the solution is **degenerate**.

Put ε in the least cost independent empty cell: S1-D1 (cost 1). Now there are 6 cells.

Let $u_1=0$. Then $v_1=1$, $v_3=1$, $u_2=2$, $v_2=1$, $v_4=-1$, $u_3=1$.

| Cell | S1-D2 | S1-D4 | S2-D3 | S3-D1 | S3-D3 | S3-D4 |
|---|---|---|---|---|---|---|
| $d_{ij}$ | 1 | 5 | **−1** | 2 | 3 | 9 |

$d_{23}=-1$ is negative, so not optimal.

Loop: S2-D3 (+), S1-D3 (−), S1-D1 (+), S2-D1 (−). θ = min(30, 20) = 20.

New allocations: S2-D3 = 20, S1-D3 = 10, S1-D1 = 20 + ε, S2-D1 = 0, others same. Put ε = 0.

Cost = 200 − 1(20) = 180. Now all $d_{ij}\ge0$.

**∴ Minimum cost = ₹180.** ($d_{12}=0$, so an alternate optimum also exists.)

### MODI method (u-v method)

**Definition:** MODI (modified distribution) method tests the IBFS for **optimality** and improves it till the minimum cost is reached.

**Basic terms:**

1. **$u_i$, $v_j$:** row and column numbers (dual variables).
2. **Occupied (basic) cell:** a cell having an allocation.
3. **Opportunity cost $d_{ij}$:** cost reduction possible by using an empty cell.
4. **Closed loop:** a path of horizontal and vertical lines starting and ending at an empty cell, turning only at occupied cells.
5. **θ:** the quantity shifted round the loop.

**Algorithm:**

1. Get the IBFS (by VAM preferably).
2. Check **occupied cells = m + n − 1**; if not, add ε.
3. For occupied cells write $C_{ij}=u_i+v_j$.
4. Put one $u_i=0$ (the row having most allocations) and find all u and v.
5. For empty cells find $d_{ij}=C_{ij}-(u_i+v_j)$.
6. If **all $d_{ij}\ge0$**, the solution is optimal (some $d_{ij}=0$ means alternate optimum).
7. If some $d_{ij}<0$, take the **most negative** cell as the entering cell.
8. Draw a **closed loop** from it; put + and − alternately at the corners, starting with + at the new cell.
9. θ = smallest allocation in the "−" cells.
10. Add θ to the + cells and subtract θ from the − cells; the cell that becomes 0 leaves.
11. Repeat from step 2 till all $d_{ij}\ge0$, and find the total cost.

**Formulas:**

> $C_{ij}=u_i+v_j\quad(\text{occupied cells})$

> $d_{ij}=C_{ij}-(u_i+v_j)\quad(\text{empty cells})$

#### Problem: TP by VAM and MODI (imp)

**Q.** Obtain the IBFS and optimise.

| | D1 | D2 | D3 | D4 | Supply |
|---|---|---|---|---|---|
| S1 | 3 | 1 | 7 | 4 | 300 |
| S2 | 2 | 6 | 5 | 9 | 400 |
| S3 | 8 | 3 | 3 | 2 | 500 |
| Demand | 250 | 350 | 400 | 200 | |

<img src="images/aor/u3_tp_solution.png" alt="Optimal shipping plan (total ₹2850)" width="380">

*Fig: Optimal shipping plan (total ₹2850)*

**Sol:**

Step 1 (Balance check): total supply = 300 + 400 + 500 = **1200**; total demand = 250 + 350 + 400 + 200 = 1200. Since demand = supply, the given TP is balanced.

Step 2 (IBFS by VAM): Penalty = difference of the two lowest costs in each row/column.

| Round | Row penalties S1, S2, S3 | Column penalties D1, D2, D3, D4 | Highest | Allocation |
|---|---|---|---|---|
| 1 | 2, **3**, 1 | 1, 2, 2, 2 | 3 (S2) | S2-D1 = **250** → D1 done |
| 2 | **3**, 1, 1 | –, 2, 2, 2 | 3 (S1) | S1-D2 = **300** → S1 done |
| 3 | –, 1, 1 | –, 3, 2, **7** | 7 (D4) | S3-D4 = **200** → D4 done |
| 4 | –, 1, 0 | –, **3**, 2, – | 3 (D2) | S3-D2 = **50** → D2 done |
| 5 | only D3 left | | | S2-D3 = **150**, S3-D3 = **250** |

**IBFS table** (allocations in brackets):

| | D1 | D2 | D3 | D4 | Supply |
|---|---|---|---|---|---|
| S1 | 3 | 1 **(300)** | 7 | 4 | 300 |
| S2 | 2 **(250)** | 6 | 5 **(150)** | 9 | 400 |
| S3 | 8 | 3 **(50)** | 3 **(250)** | 2 **(200)** | 500 |
| Demand | 250 | 350 | 400 | 200 | 1200 |

**IBFS cost** $=300(1)+250(2)+150(5)+50(3)+250(3)+200(2)=300+500+750+150+750+400=$ ₹2850.

(If asked by all methods: **NWC = ₹4400**, LCM = ₹2900, VAM = ₹2850.)

Step 3 (Degeneracy test): occupied cells = 6; $m+n-1=3+4-1=6$, so **the TP is non-degenerate** and MODI can be applied.

Step 4 (Find $u_i$, $v_j$ from the basic cells): ($C_{ij}=u_i+v_j$). Row S3 has the most allocations, so take **$u_3=0$**:

- S3-D2: $0+v_2=3 \Rightarrow v_2=3$; S3-D3: $v_3=3$; S3-D4: $v_4=2$
- S1-D2: $u_1+3=1 \Rightarrow u_1=-2$
- S2-D3: $u_2+3=5 \Rightarrow u_2=2$; S2-D1: $2+v_1=2 \Rightarrow v_1=0$

Step 5 (For non-basic cells, $d_{ij}=C_{ij}-(u_i+v_j)$):

| Cell | $C_{ij}$ | $u_i+v_j$ | $d_{ij}$ |
|---|---|---|---|
| S1-D1 | 3 | −2 + 0 = −2 | **5** |
| S1-D3 | 7 | −2 + 3 = 1 | **6** |
| S1-D4 | 4 | −2 + 2 = 0 | **4** |
| S2-D2 | 6 | 2 + 3 = 5 | **1** |
| S2-D4 | 9 | 2 + 2 = 4 | **5** |
| S3-D1 | 8 | 0 + 0 = 0 | **8** |

Step 6 (Optimality): all $d_{ij}>0$, so **the solution is optimal** (and unique, since no $d_{ij}=0$).

**∴** S1→D2 = 300, S2→D1 = 250, S2→D3 = 150, S3→D2 = 50, S3→D3 = 250, S3→D4 = 200. **Minimum transportation cost = ₹2850.**

If any $d_{ij}$ is negative, draw a loop from the most negative cell and shift θ. Practice: from NWC, $d_{21}=-6$, so you would have to iterate.

<img src="images/aor/u3_closed_loop.png" alt="Closed loop in MODI (same problem started from NWCM)" width="380">

*Fig: Closed loop in MODI (same problem started from NWCM)*

Practice: costs (3 6 8 5 / 6 1 2 5 / 7 8 3 9), supply 20, 28, 17, demand 15, 19, 13, 18 → optimal **₹209**; 3×5 (18 12 6 7 9 / …) → optimal ₹1070.

#### Problem: MODI when $d_{ij}$ is negative (loop)

**Q.** Find the optimum solution.

| | D1 | D2 | D3 | D4 | Supply |
|---|---|---|---|---|---|
| S1 | 11 | 30 | 50 | 10 | 7 |
| S2 | 70 | 30 | 40 | 60 | 9 |
| S3 | 40 | 8 | 70 | 20 | 18 |
| Demand | 5 | 8 | 7 | 14 | 34 |

<img src="images/aor/u3_modi_loop.png" alt="Closed loop from S2-D2" width="380">

*Fig: Closed loop from S2-D2*

**Sol:** Supply = demand = 34, balanced.

IBFS by VAM: S1-D1 = 5, S1-D4 = 2, S2-D3 = 7, S2-D4 = 2, S3-D2 = 8, S3-D4 = 10.

Cost = 5(11) + 2(10) + 7(40) + 2(60) + 8(8) + 10(20) = ₹739. (NWCM gives 975.)

Occupied cells = 6 = m + n − 1, non-degenerate.

Let $u_1=0$. Then $v_1=11$, $v_4=10$, $u_2=50$, $u_3=10$, $v_3=-10$, $v_2=-2$.

| Cell | $C_{ij}-(u_i+v_j)$ | $d_{ij}$ |
|---|---|---|
| S1-D2 | 30 − (0 − 2) | 32 |
| S1-D3 | 50 − (0 − 10) | 60 |
| S2-D1 | 70 − (50 + 11) | 9 |
| S2-D2 | 30 − (50 − 2) | **−18** |
| S3-D1 | 40 − (10 + 11) | 19 |
| S3-D3 | 70 − (10 − 10) | 70 |

$d_{22}=-18$ is negative, so not optimal.

Loop: S2-D2 (+), S2-D4 (−), S3-D4 (+), S3-D2 (−). θ = min(2, 8) = 2.

New allocations: S2-D2 = 2, S2-D4 = 0, S3-D4 = 12, S3-D2 = 6.

New cost = 739 − 18(2) = 703.

Check again: $u_1=0$, $u_2=32$, $u_3=10$, $v_1=11$, $v_2=-2$, $v_3=8$, $v_4=10$. Now $d_{ij}$ = 32, 42, 27, 18, 19, 52, all > 0.

**∴ Minimum cost = ₹703** with S1-D1 = 5, S1-D4 = 2, S2-D2 = 2, S2-D3 = 7, S3-D2 = 6, S3-D4 = 12.

### Unbalanced and maximisation TP

**Unbalanced TP:** total supply ≠ total demand.

1. If supply > demand, add a **dummy column** (destination) with demand = excess and cost 0.
2. If demand > supply, add a **dummy row** (source) with supply = shortage and cost 0.
3. Then solve as a balanced TP.

**Maximisation TP (profit):**

1. Find the **largest** profit in the table.
2. Subtract every element from it: this gives the **loss (opportunity cost) matrix**.
3. Solve the loss matrix as a Min TP (VAM + MODI).
4. Find the final profit from the **original** table using the allocations.

#### Problem: Unbalanced TP (imp)

**Q.** Find the IBFS by VAM.

| | D1 | D2 | D3 | D4 | Supply |
|---|---|---|---|---|---|
| S1 | 6 | 1 | 9 | 3 | 70 |
| S2 | 11 | 5 | 2 | 8 | 75 |
| S3 | 10 | 12 | 4 | 8 | 90 |
| Demand | 85 | 85 | 30 | 45 | |

**Sol:** Supply = 235, demand = 245. Demand > supply, so it is unbalanced.

Add a **dummy row S4** with supply 245 − 235 = 10 and cost 0.

| | D1 | D2 | D3 | D4 | Supply |
|---|---|---|---|---|---|
| S1 | 6 **(15)** | 1 **(10)** | 9 | 3 **(45)** | 70 |
| S2 | 11 | 5 **(75)** | 2 | 8 | 75 |
| S3 | 10 **(60)** | 12 | 4 **(30)** | 8 | 90 |
| S4 dummy | 0 **(10)** | 0 | 0 | 0 | 10 |
| Demand | 85 | 85 | 30 | 45 | 245 |

Penalties (highest each time): D1 = 6, D4 = 5, S3 = 6, S2 = 6, then S1 = 5.

Order of allocation: S4-D1 = 10, S1-D4 = 45, S3-D3 = 30, S2-D2 = 75, S1-D2 = 10, S1-D1 = 15, S3-D1 = 60.

Cost = 15(6) + 10(1) + 45(3) + 75(5) + 60(10) + 30(4) + 10(0)

**∴ IBFS cost = ₹1330.** D1 gets 10 units less (dummy). If MODI is done, optimum = ₹1285.

Note: if supply > demand, add a **dummy column** in the same way. Ex: supply 400, demand 380 → dummy column D5 with demand 20 and cost 0.

#### Problem: Maximisation TP (imp)

**Q.** Maximise total profit. Profit matrix: S1 (6, 3, 5, 4), S2 (5, 9, 2, 7), S3 (5, 7, 8, 6); availability 22, 15, 8; demand 7, 12, 17, 9.

**Sol:**

Step 1 (Type): the given problem is of **maximisation type**, so convert it to an equivalent loss matrix by subtracting each profit from the highest profit, 9.

Step 2 (Balance): supply 22 + 15 + 8 = 45 = demand 7 + 12 + 17 + 9 = 45, so it is **balanced**.

| Loss | D1 | D2 | D3 | D4 | Supply |
|---|---|---|---|---|---|
| S1 | 3 | 6 | 4 | 5 | 22 |
| S2 | 4 | 0 | 7 | 2 | 15 |
| S3 | 4 | 2 | 1 | 3 | 8 |
| Demand | 7 | 12 | 17 | 9 | 45 |

Step 3 (VAM on the loss matrix):

| Round | Row pen. S1, S2, S3 | Col pen. D1, D2, D3, D4 | Allocation |
|---|---|---|---|
| 1 | 1, 2, 1 | 1, 2, **3**, 1 | S3-D3 = **8** (S3 done) |
| 2 | 1, 2 | 1, **6**, 3, 3 | S2-D2 = **12** (D2 done) |
| 3 | 1, 2 | 1, –, **3**, **3** (tie → lower cost) | S2-D4 = **3** (S2 done) |
| 4 | only S1 left | | S1-D1 = **7**, S1-D3 = **9**, S1-D4 = **6** |

Step 4 (Check): 6 occupied cells = m + n − 1 = 6 → **non-degenerate**.

Step 5 (MODI on the loss matrix): ($u_1=0$, row S1 has the most allocations): $v_1=3$, $v_3=4$, $v_4=5$; $u_2=2-5=-3$, $v_2=0+3=3$; $u_3=1-4=-3$.

$d_{ij}$: S1-D2 = 6 − 3 = **3**, S2-D1 = 4 − 0 = 4, S2-D3 = 7 − 1 = 6, S3-D1 = 4 − 0 = 4, S3-D2 = 2 − 0 = 2, S3-D4 = 3 − 2 = 1 → all > 0 → optimal.

**Answer (with original profits):** $7(6)+9(5)+6(4)+12(9)+3(7)+8(8)=42+45+24+108+21+64=$ Maximum profit = ₹304.

Note: for a prohibited route put **M** (very large cost) in that cell and solve normally.

### Assignment problem (AP)

<img src="images/aor/u3_hungarian_steps.png" alt="Hungarian method flowchart" width="380">

*Fig: Hungarian method flowchart*

**Definition:** AP is to assign a number of jobs to an **equal number of facilities** (machines, persons), one job to each, so that the total cost (or time) is **minimum** or the profit is maximum.

**Basic terms:**

1. **Cost matrix:** square matrix of $C_{ij}$ = cost of job j on machine i.
2. **Balanced AP:** number of rows = number of columns.
3. **Unbalanced AP:** rows ≠ columns; add a **dummy row or column** with 0 cost.
4. **Assignment:** one zero selected in each row and each column (marked □).
5. **Reduced matrix:** matrix after row and column reduction.

**Mathematical form:**

> $\text{Min } Z=\sum_i\sum_j C_{ij}x_{ij},\quad \sum_j x_{ij}=1,\ \sum_i x_{ij}=1,\ x_{ij}=0\text{ or }1$

**Methods:** 1. Enumeration (all n! ways, not suitable for big n) 2. Simplex 3. Transportation 4. **Hungarian method** (best).

**AP vs TP:** AP is a special TP where every supply and demand is 1 and the matrix is square.

### Hungarian method

**Definition:** The Hungarian method (H.W. Kuhn, 1955) solves the AP by reducing the cost matrix till an assignment of zeros, one in each row and column, is found.

**Algorithm:**

1. Check that the matrix is square; if not, add a dummy row or column.
2. **Row reduction:** subtract the smallest element of each row from that row.
3. **Column reduction:** subtract the smallest element of each column from that column.
4. **Assign:** take a row with exactly one zero, put it in □ and cross (×) the other zeros in its column.
5. Do the same for the columns. Repeat till all zeros are marked.
6. If the number of assignments = number of rows, the solution is **optimal**. Go to step 11.
7. Else draw the **minimum number of lines** to cover all zeros: tick the rows without assignment, tick columns having zeros in ticked rows, tick rows having assignments in ticked columns, repeat.
8. Draw lines through **unticked rows** and **ticked columns**.
9. Take the **smallest uncovered element**: subtract it from all uncovered elements and add it at the intersection of two lines; others on the lines do not change.
10. Go to step 4.
11. Write the assignment and find the total cost from the **original** matrix.

**Maximisation AP:** subtract every element from the **highest element**, then apply the Hungarian method.

**Unbalanced AP:** add a **dummy row or column** with 0 cost.

#### Problem: Hungarian method, minimise time (imp)

**Q.** 5 jobs, 5 operators, processing time (hrs):

| Job | Op1 | Op2 | Op3 | Op4 | Op5 |
|---|---|---|---|---|---|
| 1 | 10 | 12 | 15 | 12 | 8 |
| 2 | 7 | 16 | 14 | 14 | 11 |
| 3 | 13 | 14 | 7 | 9 | 9 |
| 4 | 12 | 10 | 11 | 13 | 10 |
| 5 | 8 | 13 | 15 | 11 | 15 |

**Sol:**

Step 1: the given problem is of **minimisation type**, and the matrix is 5 × 5, i.e. balanced.

Step 2 (Row reduction): (subtract row minima 8, 7, 7, 10, 8):

| Job | Op1 | Op2 | Op3 | Op4 | Op5 |
|---|---|---|---|---|---|
| 1 | 2 | 4 | 7 | 4 | 0 |
| 2 | 0 | 9 | 7 | 7 | 4 |
| 3 | 6 | 7 | 0 | 2 | 2 |
| 4 | 2 | 0 | 1 | 3 | 0 |
| 5 | 0 | 5 | 7 | 3 | 7 |

Step 3 (Column reduction): (column minima 0, 0, 0, **2**, 0 → only Op4 changes), with assignments:

| Job | Op1 | Op2 | Op3 | Op4 | Op5 |
|---|---|---|---|---|---|
| 1 | 2 | 4 | 7 | 2 | **[0]** |
| 2 | **[0]** | 9 | 7 | 5 | 4 |
| 3 | 6 | 7 | **[0]** | ~~0~~ | 2 |
| 4 | 2 | **[0]** | 1 | 1 | ~~0~~ |
| 5 | ~~0~~ | 5 | 7 | 1 | 7 |

Step 4 (Test): J1→Op5, J2→Op1, J4→Op2, J3→Op3; J5 has none → **4 assignments ≠ 5** → not optimal.

Step 5 (Lines): tick J5 → tick Op1 → tick J2. Lines through rows **J1, J3, J4** and column Op1 → 4 lines.

Step 6 (Revise): smallest uncovered element = **1**.

1. Add 1 at the intersections (J1, J3, J4 × Op1).
2. Leave the other lined elements unchanged.
3. Subtract 1 from the uncovered elements.

| Job | Op1 | Op2 | Op3 | Op4 | Op5 |
|---|---|---|---|---|---|
| 1 | 3 | 4 | 7 | 2 | **[0]** |
| 2 | **[0]** | 8 | 6 | 4 | 3 |
| 3 | 7 | 7 | **[0]** | ~~0~~ | 2 |
| 4 | 3 | **[0]** | 1 | 1 | ~~0~~ |
| 5 | ~~0~~ | 4 | 6 | **[0]** | 6 |

Step 7: each row and column has exactly one assignment → **5 = n** → optimal.

**∴** 

| Job | Operator | Time |
|---|---|---|
| 1 | 5 | 8 |
| 2 | 1 | 7 |
| 3 | 3 | 7 |
| 4 | 2 | 10 |
| 5 | 4 | 11 |
| | **Total** | **43 hrs** |

Practice answers:

- Paper Q5 → **17 man-hours** (1-B, 2-C, 3-D, 4-A)
- Paper Q5 → **23**
- 5×5 (160 130 115 190 200 / …) → **500** (R1-C3, R2-C5, R3-C2, R4-C1, R5-C4)
- 4×4 (5 7 11 6 / …) → **23**
- Note: 5×5 (11 21 56 13 19 / …) → **137** (152 is wrong, J4-M3 cost is 28).

#### Problem: Maximisation assignment (imp)

**Q.** Allot batting positions III–VII to batsmen A–E to maximise average runs:

| | III | IV | V | VI | VII |
|---|---|---|---|---|---|
| A | 40 | 40 | 35 | 25 | 50 |
| B | 42 | 30 | 16 | 25 | 27 |
| C | 50 | 48 | 40 | 60 | 50 |
| D | 20 | 19 | 20 | 18 | 25 |
| E | 58 | 60 | 59 | 55 | 53 |

**Sol:**

Step 1 (Type): the given problem is of **maximisation type**. Subtract every element from the highest element of the matrix, 60, to get a loss matrix:

| | III | IV | V | VI | VII |
|---|---|---|---|---|---|
| A | 20 | 20 | 25 | 35 | 10 |
| B | 18 | 30 | 44 | 35 | 33 |
| C | 10 | 12 | 20 | 0 | 10 |
| D | 40 | 41 | 40 | 42 | 35 |
| E | 2 | 0 | 1 | 5 | 7 |

Step 2 (Row reduction): (10, 18, 0, 35, 0), then **column reduction** (only column V has minimum 1), with assignments:

| | III | IV | V | VI | VII |
|---|---|---|---|---|---|
| A | 10 | 10 | 14 | 25 | **[0]** |
| B | **[0]** | 12 | 25 | 17 | 15 |
| C | 10 | 12 | 19 | **[0]** | 10 |
| D | 5 | 6 | 4 | 7 | ~~0~~ |
| E | 2 | **[0]** | ~~0~~ | 5 | 7 |

Step 3: 4 assignments ≠ 5. **Lines:** tick D → tick VII → tick A; lines through rows B, C, E and column VII = 4.

Step 4 (Revise): with the smallest uncovered element **4**: add it at the intersections (B, C, E × VII), leave the other lined elements, subtract it from the uncovered elements:

| | III | IV | V | VI | VII |
|---|---|---|---|---|---|
| A | 6 | 6 | 10 | 21 | **[0]** |
| B | **[0]** | 12 | 25 | 17 | 19 |
| C | 10 | 12 | 19 | **[0]** | 14 |
| D | 1 | 2 | **[0]** | 3 | ~~0~~ |
| E | 2 | **[0]** | ~~0~~ | 5 | 11 |

Step 5: 5 assignments = n → **optimal**.

**∴** A → VII (50), B → III (42), C → VI (60), D → V (20), E → IV (60). **Maximum total runs = 232.**

Practice answers:

- Paper Q7 (salesmen) → **135**
- 4 salesmen × 4 districts (subtract from 18) → **69** (A1, B3, C2, D4)
- professors × courses (subtract from 70) → **210**

#### Problem: Unbalanced assignment (imp)

**Q.** 3 jobs A, B, C and 4 machines. Cost is given. Find the minimum cost assignment.

| | M1 | M2 | M3 | M4 |
|---|---|---|---|---|
| A | 18 | 24 | 28 | 32 |
| B | 8 | 13 | 17 | 18 |
| C | 10 | 15 | 19 | 22 |

**Sol:** Rows = 3, columns = 4. It is unbalanced, so add a dummy row D with zero cost.

Row reduction (subtract 18, 8, 10, 0). Column reduction does not change anything.

| | M1 | M2 | M3 | M4 |
|---|---|---|---|---|
| A | **[0]** | 6 | 10 | 14 |
| B | ~~0~~ | 5 | 9 | 10 |
| C | ~~0~~ | 5 | 9 | 12 |
| D | ~~0~~ | **[0]** | ~~0~~ | ~~0~~ |

Only 2 assignments, 2 ≠ 4. Lines: column M1 and row D. Smallest uncovered = 5. Revise:

| | M1 | M2 | M3 | M4 |
|---|---|---|---|---|
| A | **[0]** | 1 | 5 | 9 |
| B | ~~0~~ | **[0]** | 4 | 5 |
| C | ~~0~~ | ~~0~~ | 4 | 7 |
| D | 5 | ~~0~~ | **[0]** | ~~0~~ |

Only 3 assignments, 3 ≠ 4. Lines: columns M1, M2 and row D. Smallest uncovered = 4. Revise:

| | M1 | M2 | M3 | M4 |
|---|---|---|---|---|
| A | **[0]** | 1 | 1 | 5 |
| B | ~~0~~ | **[0]** | ~~0~~ | 1 |
| C | ~~0~~ | ~~0~~ | **[0]** | 3 |
| D | 9 | 4 | ~~0~~ | **[0]** |

4 assignments = 4, optimal.

A → M1 (18), B → M2 (13), C → M3 (19), M4 gets no job (dummy).

**∴ Minimum cost = 18 + 13 + 19 = 50.**

### Travelling salesman problem (TSP)

**Definition:** A salesman starts from his city, visits **each city exactly once** and **returns to the starting city** with minimum total distance (or cost, time). One complete trip is called a **tour**.

**Basic terms:**

1. **Tour:** a closed route visiting all cities once and returning to the start.
2. **Sub-tour:** a closed route that returns to the start before visiting all cities (not allowed).
3. **$C_{ii}=\infty$:** he cannot go from a city to the same city.

**Algorithm:**

1. Put ∞ in all the diagonal cells.
2. Do row reduction and column reduction.
3. Make the assignment by the Hungarian method.
4. If the number of assignments < n, draw lines and revise as in AP.
5. Write the route from the assignment.
6. If it is **one complete tour**, it is optimal.
7. If there are **sub-tours**, take the next smallest non-zero element (1, 2, ...) of the reduced matrix and join the sub-tours with the least extra cost.
8. Find the total distance from the original matrix.

#### Problem: Travelling salesman, 6 cities (imp)

**Q.** Solve the travelling salesman problem.

| From\To | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| A | – | 5 | 12 | 6 | 4 | 8 |
| B | 6 | – | 10 | 5 | 4 | 3 |
| C | 8 | 7 | – | 6 | 3 | 11 |
| D | 5 | 4 | 11 | – | 5 | 8 |
| E | 5 | 2 | 7 | 8 | – | 4 |
| F | 6 | 3 | 11 | 5 | 4 | – |

<img src="images/aor/u3_tsp_tour.png" alt="Optimal tour of the salesman" width="380">

*Fig: Optimal tour of the salesman*

**Sol:**

Step 1: the problem is of **minimisation type**; put ∞ on the diagonal.

Step 2 (Reduce): **row reduction** (minima 4, 3, 3, 4, 2, 3), then column reduction (column minima 1, 0, 5, 2, 0, 0):

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| A | – | 1 | 3 | **[0]** | ~~0~~ | 4 |
| B | 2 | – | 2 | ~~0~~ | 1 | **[0]** |
| C | 4 | 4 | – | 1 | **[0]** | 8 |
| D | **[0]** | ~~0~~ | 2 | – | 1 | 4 |
| E | 2 | ~~0~~ | **[0]** | 4 | – | 2 |
| F | 2 | **[0]** | 3 | ~~0~~ | 1 | – |

Step 3 (Assignment): A→D, B→F, C→E, D→A, E→C, F→B → **6 assignments** (cost 6 + 3 + 3 + 5 + 7 + 3 = 27).

Step 4 (Tour check): A→D→A, B→F→B and C→E→C are **3 sub-tours**, so this is not a valid route.

Step 5 (Break sub-tours): the next smallest non-zero element is **1**. Use the 1-cells A→B, F→E, C→D with the zeros B→F, E→C, D→A → route A → B → F → E → C → D → A. Extra = 1 + 1 + 1 = 3 → 27 + 3 = 30.

Step 6 (Verify with original costs): A→B 5 + B→F 3 + F→E 4 + E→C 7 + C→D 6 + D→A 5 = **30**.

**∴** optimal tour **A → B → F → E → C → D → A**, **minimum distance = 30**.

Practice:

- 4-city TSP (– 46 16 40 / 41 – 50 40 / 82 32 – 60 / 40 40 36 –) → one revision → **A→C→B→D→A = 128**, a single tour.
- 5-city TSP (6 9 4 6 …): the assignment 29 gives two sub-tours (A-D-B-A and C-E-C), so break them as in Step 5.

### Two mark questions (Unit 3)

1. **What is a transportation problem?** (A **special type of LPP** that finds the minimum-cost plan for shipping a product from m sources to n destinations so that every supply and demand is satisfied. Transportation technique gives a feasible solution which is improved step by step till the optimum (best) feasible solution is reached.)
2. **Give the mathematical formulation of a TP.** (Minimise $Z=\sum_{i=1}^{m}\sum_{j=1}^{n}c_{ij}x_{ij}$ subject to $\sum_j x_{ij}=a_i$ (**supply**), $\sum_i x_{ij}=b_j$ (demand), $x_{ij}\ge 0$; $c_{ij}$ = unit cost, $x_{ij}$ = quantity shipped from $i$ to $j$.)
3. **What is meant by a balanced TP?** (A TP in which **total supply = total demand** (Demand = Supply).)
4. **Define unbalanced TP. How is it converted into a balanced TP?** (**Demand ≠ Supply.** If supply > demand, add a dummy destination (column); if demand > supply, add a dummy source (row). Dummy cells get zero cost, and the dummy quantity = the difference.)
5. **Define an initial basic feasible solution (IBFS).** (A feasible allocation that satisfies all supply and demand with exactly **m + n − 1 positive allocations** in independent cells (no closed loop). Found by NWCM, LCM or VAM.)
6. **Explain the North-West Corner Method.** (Start at the **top-left (north-west) cell**, allocate min(supply, demand), strike off the exhausted row/column, and move right or down; repeat. It ignores costs.)
7. **What is the Least Cost Method?** (Allocate first to the **cell with the least cost**, as much as possible; strike off the exhausted row/column and repeat. Tie in least cost → choose the cell with the maximum possible allocation.)
8. **State the principle of Vogel's Approximation Method.** (**Penalty method:** for each row/column, penalty = difference between the two lowest costs. Allocate in the least-cost cell of the row/column with the highest penalty. Tie → lower cost, then larger allocation. Gives an IBFS near the optimum.)
9. **What is the purpose of the MODI method?** (To **test the optimality** of an IBFS and improve it. Find $u_i+v_j=C_{ij}$ for occupied cells, then $d_{ij}=C_{ij}-(u_i+v_j)$ for unoccupied cells; all $d_{ij}\ge0$ → optimal.)
10. **What is degeneracy in a TP? How is it overcome?** (Degeneracy: number of occupied cells **< m + n − 1**. Cure: put a very small quantity ε in an independent least-cost unoccupied cell, treat it as occupied, and finally put ε = 0.)
11. **When does a TP have multiple optimum solutions?** (When, in the optimal table, some **unoccupied cell has $d_{ij}=0$**; a loop through that cell gives another solution with the same cost.)
12. **What is a closed loop in a TP?** (A path that starts and ends at an **unoccupied cell**, turns only at occupied cells, moves horizontally and vertically, with alternate + and − signs; used to shift θ units.)
13. **How is a maximisation TP solved?** (Subtract every profit from the **largest profit** to get a loss matrix; solve as minimisation; compute the final answer with the original profits.)
14. **What is a prohibited route?** (A route along which shipping is not possible; its cost is taken as **M (very large)** so no allocation is made there.)
15. **Give any four applications of TP.** (Minimising **shipping cost** from plants to warehouses; finding the least-cost location for a factory/warehouse; production smoothing (least-cost production schedule); equipment maintenance scheduling; maximising profit considering production and distribution costs.)
16. **Define an assignment problem.** (Assign **n jobs to n facilities (machines/persons), one to one**, so that total cost/time is minimum or profit is maximum. Each facility does one and only one job.)
17. **Name the methods of solving an AP.** (1. **Enumeration**, 2. Simplex, 3. Transportation, 4. Hungarian method. The Hungarian method is the best.)
18. **What is the Hungarian method?** (The method of solving an AP by **row reduction and column reduction**, making assignments on zeros, checking whether the number of lines = number of rows, and revising the matrix with the smallest uncovered element until an optimal assignment is reached.)
19. **How is an unbalanced AP balanced?** (**Rows ≠ columns.** Add a dummy row or dummy column with zero costs to make the matrix square.)
20. **Differentiate unbalanced TP and unbalanced AP.** (Unbalanced TP: supply ≠ demand; the dummy **absorbs the quantity difference**. Unbalanced AP: rows ≠ columns; the dummy only makes the matrix square.)
21. **How is a maximisation AP solved?** (Subtract every element from the **highest element of the matrix** to get a loss matrix, then apply the Hungarian method.)
22. **Why is an AP called a completely degenerate TP?** (An n × n TP needs **2n − 1** allocations, but an AP has only n.)
23. **What is the travelling salesman problem?** (A salesman must visit **each of n cities exactly once** and return to the starting city at minimum total distance/cost. No assignment is made on the diagonal ($c_{ii}=\infty$).)
24. **Differentiate AP and TSP.** (TSP = AP plus the conditions **no sub-tours** and return to the start; there are $(n-1)!$ possible tours.)
25. **Name the methods of finding IBFS.** (1. **NWCM**. 2. LCM, also called matrix minima or lowest cost entry method. 3. VAM, also called penalty or regret method. For testing the optimum: MODI (u-v) method and stepping stone method.)
26. **Why is VAM better than NWCM and LCM?** (NWCM ignores cost and LCM sees only one cell. VAM uses the **penalty (opportunity cost)** of not choosing the cheapest cell, so its answer is nearest to the optimum.)
27. **What is a non-degenerate solution?** (A basic feasible solution having **exactly m + n − 1** allocations in independent positions.)
28. **What is opportunity cost of a cell?** (The change in total cost when **one unit** is sent through that unoccupied cell: $d_{ij}=C_{ij}-(u_i+v_j)$.)
29. **How many allocations in a 4 × 5 TP?** (m + n − 1 = 4 + 5 − 1 = **8**.)
30. **What is a tour and a sub-tour in TSP?** (Tour: the salesman starts from a city, visits **every city once** and comes back. Sub-tour: he comes back before visiting all the cities, so it is not allowed.)
31. **How many solutions are possible in an n × n AP and TSP?** (AP: **n!**. TSP: (n − 1)!.)
32. **Write any two differences between TP and AP.** (TP: m and n may be different, a cell can carry **any quantity**, needs m + n − 1 allocations. AP: square matrix, each cell is **0 or 1**, needs n assignments.)

### Important questions (Unit 3)

1. IBFS by NWCM, LCM, VAM and optimum by MODI (imp)
2. Unbalanced TP, maximisation TP, prohibited route (imp)
3. Hungarian method, minimisation (imp)
4. Maximisation AP and unbalanced AP (imp)
5. Travelling salesman problem (imp)
6. Theory: NWCM and LCM; VAM with example; MODI method

### Points to remember (Unit 3)

- Always write "**the given TP is balanced / unbalanced**" first, and **check m + n − 1** before MODI.
- In max problems, convert to loss, but **compute the final answer from the original table**.
- In AP revision, **add at the intersections**, leave the other lined elements unchanged, and **subtract from uncovered** elements.

### Question bank answers (Unit 3)

| No. | Problem | Answer |
|---|---|---|
| 1 | VAM + optimum, 3×4 (4 8 8 10 / 16 24 16 30 / 8 16 24 20) | Optimal cost **476** |
| 2 | 3×5 (1 9 13 36 51 / …) | Optimal cost **2700** |
| 3 | 3×4 (11 30 50 10 / 70 30 40 60 / 40 8 70 20) | Optimal cost **703** |
| 4 | Unbalanced: supply 235 > demand 215 | Dummy column 20 → **2424** |
| 5 | VAM + MODI (2 3 11 7 / 1 0 6 1 / 5 8 15 9) | Optimal cost **100** |
| 6 | TSP 5 cities | **1-5-2-3-4-1 = 62** |
| 7 | 5×5 "shortest route" | As an AP: **144** (A-4, B-3, C-2, D-1, E-5); as a TSP tour: **150** |
| 8 | Max efficiency 5×5 | **452** (M1-J4, M2-J2, M3-J1, M4-J5, M5-J3) |
| 9 | NWCM only | IBFS cost **1400** |
| 10 | LCM only | IBFS cost **300** |
| 11 | VAM + MODI, supply 300/400/500 | Optimal cost **3050** |
| 12 | Supply 75 > demand 65 | Add a **dummy column with demand 10**, 0 cost |
| 13 | AP 4×4 min | **13** (1-2, 2-1, 3-3, 4-4) |
| 14 | AP 3×3 max | **35** (1-1, 2-3, 3-2) |
| 15 | TSP 4 cities | **1-2-4-3-1 = 80** |
| 16 | TP 4×3 (2 7 4 / 3 3 1 / 5 4 7 / 1 6 2), supply 5 8 7 14, demand 7 9 18 | Optimal cost **76** |
| 17 | TP (6 2 6 12 / 4 4 2 4 / 13 8 7 2), supply 120 200 80, demand 50 80 90 160 | Dummy column 20. NWCM **1180**, optimum **1060** |
| 18 | TP (40 30 15 12 / 16 19 21 29 / 14 19 21 25), supply 180 100 120, demand 60 80 110 100 | Dummy column 50. LCM **5690**, optimum **5390** |
| 19 | AP 5×5 (8 4 2 6 1 / 0 9 5 5 4 / 3 8 9 2 6 / 4 3 1 0 3 / 9 5 8 9 5) | **9** (1-5, 2-1, 3-4, 4-3, 5-2) |
| 20 | AP 6×6 (31 62 29 42 15 41 / 12 19 39 55 71 40 / 17 29 50 41 22 22 / 35 40 38 42 27 33 / 19 30 29 16 20 23 / 72 30 30 50 41 20) | **125** (1-5, 2-2, 3-1, 4-3, 5-4, 6-6) |
| 21 | 5 managers × 6 zones, max sales (73 91 87 82 78 80 / 81 85 69 76 74 85 / 75 72 83 84 78 91 / 93 96 86 91 83 82 / 90 91 79 89 69 78) | Dummy row. Max **445** (A-3, B-2, C-6, D-1, E-4) |

## Unit 4 - Replacement and Game Theory

### Replacement theory

<img src="images/aor/u4_replacement_curve.png" alt="Replacement, cost curves" width="380">

*Fig: Replacement, cost curves*

**Definition:** With time, the efficiency of a machine falls and its **operating and maintenance cost** increases. Replacement theory tells **when to replace** it so that the average total cost per year is minimum.

**Basic terms:**

1. **Capital (purchase) cost C:** price of the new machine.
2. **Salvage (scrap / resale) value S:** price got by selling the old machine.
3. **Running (maintenance) cost R:** yearly cost of operating the machine.
4. **Depreciation:** C − S, fall in the value of the machine.
5. **Economic life:** the age at which the average total cost is minimum.
6. **Present value (discount) factor v:** today's value of ₹1 paid one year later.

**Need for replacement:**

1. Maintenance and running cost rises with age.
2. Efficiency and quality of output fall.
3. Sudden failure (accident, breakdown).
4. **Obsolescence:** a better machine has come into the market.

**Types of replacement problems:**

1. Items that deteriorate **gradually**: (a) money value constant (b) money value changes
2. Items that fail **suddenly**: (a) individual replacement (b) group replacement

### Replacement when money value is constant

**Algorithm:**

1. Write the years n = 1, 2, 3, ... in column 1.
2. Write the running cost $R_n$ in column 2.
3. Find the cumulative running cost $\sum R_n$ in column 3.
4. Write the depreciation $C-S_n$ in column 4.
5. Find the total cost $TC=(C-S_n)+\sum R_n$ in column 5.
6. Find $ATC=TC/n$ in column 6.
7. The year with the **least ATC** is the best time to replace.
8. Check: $R_{n+1}>ATC(n)$ for that year.

**Formula:**

> $ATC=\dfrac{(C-S_n)+\sum R_n}{n}$

#### Problem: Replacement, money value constant (imp)

**Q.** Purchase price ₹8000. When should the machine be replaced?

| Year | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Maintenance R | 800 | 1200 | 1700 | 2000 | 2600 | 3500 | 4600 | 5800 |
| Resale S | 3500 | 2000 | 1100 | 600 | 600 | 400 | 400 | 400 |

<img src="images/aor/u4_atc_graph.png" alt="Average total cost for each year" width="380">

*Fig: Average total cost for each year*

**Sol:** 

**Given:** C = ₹8000; money value is constant (no interest rate given).

**Formula:** Total cost = (C − S) + ΣR; ATC = Total cost ÷ n.

| Year n | C | S | C − S | R | ΣR | Total cost | ATC |
|---|---|---|---|---|---|---|---|
| 1 | 8000 | 3500 | 4500 | 800 | 800 | 5300 | 5300 |
| 2 | 8000 | 2000 | 6000 | 1200 | 2000 | 8000 | 4000 |
| 3 | 8000 | 1100 | 6900 | 1700 | 3700 | 10600 | 3533.33 |
| 4 | 8000 | 600 | 7400 | 2000 | 5700 | 13100 | 3275 |
| 5 | 8000 | 600 | 7400 | 2600 | 8300 | 15700 | **3140** ← least |
| 6 | 8000 | 400 | 7600 | 3500 | 11800 | 19400 | 3233.33 |
| 7 | 8000 | 400 | 7600 | 4600 | 16400 | 24000 | 3428.57 |
| 8 | 8000 | 400 | 7600 | 5800 | 22200 | 29800 | 3725 |

**Check:** $R_6=3500>$ ATC(5) = 3140; ATC rises after year 5.

**∴** ATC is least (₹3140) in year 5, so **replace the machine at the end of the 5th year**.

Practice answers:

- Paper Q5a (C = 7000) → 5th year, **3020**
- Paper Q14 / QP-15 (C = 8000) → 5th year, **3280**
- truck (C = 5000) → 4th year, **2700**

### Replacement when money value changes

**Definition:** When the interest rate is r %, "today's rupee is worth more than tomorrow's rupee", so all the costs are changed to present value using the discount factor.

**Algorithm:**

1. Find the discount factor $v=\dfrac{1}{1+r/100}$.
2. Find $v^{t-1}$ for each year t.
3. Find $R_tv^{t-1}$ and its cumulative sum.
4. Find $C+\sum R_tv^{t-1}$.
5. Find the cumulative sum $\sum v^{t-1}$.
6. Find the weighted average cost $W(n)$.
7. Replace at the end of the year n when $R_n<W(n-1)$ and $R_{n+1}>W(n)$ (least $W(n)$).

**Formulas:**

> $v=\dfrac{1}{1+\frac{r}{100}},\qquad \text{PV of Re 1 after }n\text{ years}=v^{n}$

> $W(n)=\dfrac{C+\sum R_t v^{t-1}}{\sum v^{t-1}}$

Present value of ₹1 at 10%:

| Year | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| PV | 0.909 | 0.826 | 0.751 | 0.683 | 0.621 | 0.564 | 0.513 | 0.467 |

Note: in the printed NPV table some values are wrong (6%, year 1 must be 0.943). If in doubt calculate $1/(1+r)^n$.

#### Problem: Replacement, money value changes

**Q.** A machine costs ₹5000. Running cost is ₹800 per year up to the 5th year; from the 6th year it increases by ₹200 per year. Money is worth 10% per year. When should it be replaced?

**Sol:**

**Given:** C = 5000; r = 10%; present value factor $v=\dfrac{1}{1+\frac{10}{100}}=\dfrac{1}{1.1}=0.9091$.

Running costs are paid at the **beginning of each year**, so year n is discounted by $v^{n-1}$.

| n | $R_n$ | $v^{n-1}$ | $R_nv^{n-1}$ | $C+\sum R_tv^{t-1}$ | $\sum v^{t-1}$ | W(n) |
|---|---|---|---|---|---|---|
| 1 | 800 | 1.0000 | 800.0 | 5800.0 | 1.0000 | 5800.0 |
| 2 | 800 | 0.9091 | 727.3 | 6527.3 | 1.9091 | 3419.0 |
| 3 | 800 | 0.8264 | 661.2 | 7188.4 | 2.7355 | 2627.8 |
| 4 | 800 | 0.7513 | 601.1 | 7789.5 | 3.4869 | 2234.0 |
| 5 | 800 | 0.6830 | 546.4 | 8335.9 | 4.1699 | 1999.1 |
| 6 | 1000 | 0.6209 | 620.9 | 8956.8 | 4.7908 | 1869.6 |
| 7 | 1200 | 0.5645 | 677.4 | 9634.2 | 5.3553 | 1799.0 |
| 8 | 1400 | 0.5132 | 718.4 | 10352.6 | 5.8684 | 1764.1 |
| 9 | 1600 | 0.4665 | 746.4 | 11099.0 | 6.3349 | **1752.0** ← least |
| 10 | 1800 | 0.4241 | 763.4 | 11862.4 | 6.7590 | 1755.0 |

**Check:** $R_9=1600<W(8)=1764.1$ and $R_{10}=1800>W(9)=1752.0$.

**∴ replace the machine at the end of the 9th year.**

Note: if costs are paid at the year end (year 1 also multiplied by 0.909), the answer becomes **year 10**. Practice: question bank 1 (₹60,000, ₹14,000 for 4 years then +₹1,600 a year, 12%) → 11 years by the same method.

### Individual and group replacement

**Definition:** Used for items that **fail suddenly** (bulbs, resistors, tubes). In **individual replacement** each item is replaced as and when it fails. In **group replacement** all items are replaced at a fixed interval t, and failures in between are replaced individually.

**Basic terms:**

1. **$p_t$:** probability that an item fails in period t.
2. **$N_0$:** total number of items.
3. **$N_t$:** number of failures in period t.
4. **$c_i$:** cost of replacing one item individually.
5. **$c_g$:** cost per item in group replacement (lower).

**Algorithm:**

1. Find $p_t$ from the survival percentages (Ex: 100, 97, 90 gives $p_1=0.03$, $p_2=0.07$).
2. Find the mean life $\sum t\,p_t$.
3. Find the individual replacement cost per period.
4. Find the failures $N_1, N_2, N_3, \ldots$ by the formula below.
5. For t = 1, 2, 3, ... find the cumulative failures.
6. Find the group replacement average cost for each t.
7. Choose t with the minimum average cost.
8. If it is less than the individual cost, group replacement is better.

**Formulas:**

> $\text{Individual cost per period}=\dfrac{N\,c_i}{\sum t\,p_t}$

> $N_1=N_0p_1,\quad N_2=N_0p_2+N_1p_1,\quad N_3=N_0p_3+N_1p_2+N_2p_1$

> $\text{Group average cost}=\dfrac{N c_g+c_i\sum_{k=1}^{t}N_k}{t}$

| Basis | Individual | Group |
|---|---|---|
| When replaced | On failure | All at fixed interval t |
| Cost per item | Higher ($c_i$) | Lower bulk rate ($c_g$) |
| Breakdowns | More | Fewer |
| Planning | Not needed | Scheduled |

#### Problem: Group replacement (imp)

**Q.** 9000 resistors; individual replacement ₹2 each; group replacement ₹0.45 each. Survival %: 100, 97, 90, 70, 30, 15, 0 → $p_1..p_6$ = 0.03, 0.07, 0.20, 0.40, 0.15, 0.15. Find the optimal plan.

<img src="images/aor/u4_group_replacement.png" alt="Group replacement cost per month" width="380">

*Fig: Group replacement cost per month*

**Sol:**

Step 1 (Mean life): $=\sum t\,p_t=1(0.03)+2(0.07)+3(0.20)+4(0.40)+5(0.15)+6(0.15)=$ **4.02 months**.

Step 2 (Individual cost): per month $=\dfrac{9000\times2}{4.02}=$ **₹4477.61**.

Step 3 (Failures per month):

- $N_0=9000$
- $N_1=9000(0.03)=270$
- $N_2=9000(0.07)+270(0.03)=630+8.1=638.1$
- $N_3=9000(0.20)+270(0.07)+638.1(0.03)=1800+18.9+19.14=1838.04$
- $N_4=3600+54+44.67+55.14=3753.81$

Step 4 (Group cost): 9000 × 0.45 = ₹4050 per group replacement.

| t (months) | $N_t$ | $\sum N_t$ | Total = 4050 + 2ΣN | Avg cost/month |
|---|---|---|---|---|
| 1 | 270 | 270 | 4590 | 4590 |
| 2 | 638.1 | 908.1 | 5866.2 | **2933.1** ← min |
| 3 | 1838.04 | 2746.14 | 9542.28 | 3180.76 |
| 4 | 3753.81 | 6499.95 | 17049.9 | 4262.48 |

**∴** minimum average group cost ₹2933.1 (t = 2) **< individual ₹4477.61**, so **replace all resistors every 2 months**, with failures in between replaced individually.

Practice: Question bank 3 (10,000 resistors, ₹10 individual, ₹3.50 group, same survival %) → individual **₹24,875.6**/month; group minimum at t = 3, ₹21,837.6 → group replacement every 3 months.

### Game theory

<img src="images/aor/u4_game_steps.png" alt="How to solve a game" width="380">

*Fig: How to solve a game*

**Definition:** Game theory is a type of **decision theory** in which one's choice of action is determined after considering **all possible alternatives available to an opponent** playing the same game. It was developed by John von Neumann. It is based on the **minimax principle**: each player tries to minimise his maximum loss or maximise his minimum gain.

**Basic terms:**

1. **Game:** a competitive situation between two or more persons.
2. **Player:** an individual, group or organisation taking part.
3. **Play:** one turn of the game, played by its rules.
4. **Strategy:** a rule decided in advance for choosing a course of action.
5. **Pure strategy:** the player always uses the same strategy (probability 1).
6. **Mixed strategy:** the player uses different strategies with fixed probabilities.
7. **Payoff:** the gain of a player at the end of a play.
8. **Payoff matrix:** gains of player A shown as a matrix (rows A, columns B).
9. **Maximin:** largest of the row minima (A's best of the worst).
10. **Minimax:** smallest of the column maxima (B's best of the worst).
11. **Saddle point:** the cell where maximin = minimax.
12. **Value of the game (V):** the expected payoff when both use their optimal strategies. V = 0 is a **fair game**.
13. **Two-person zero-sum game:** two players, gain of one = loss of the other.

**Assumptions:** two players, finite strategies, both know the payoffs, both act rationally, zero sum.

**Applications:** pricing, advertising, bidding, elections, war strategy.

**Methods of solving:**

1. Saddle point (pure strategy)
2. Dominance rule
3. Algebraic (formula) method for 2 × 2
4. Graphical method for 2 × n and m × 2
5. Linear programming method

### Saddle point method

**Algorithm:**

1. Write the payoff matrix of player A.
2. Find the **minimum of each row**; write it at the right.
3. Take the **largest** of them: maximin, put it in □.
4. Find the **maximum of each column**; write it at the bottom.
5. Take the **smallest** of them: minimax, put it in ○.
6. If maximin = minimax, that cell is the **saddle point**.
7. Value of the game V = the saddle point element.
8. Optimal strategies: A plays that row, B plays that column (pure strategies).
9. If maximin ≠ minimax, there is no saddle point: use dominance and mixed strategy.

**Formula:**

> $\text{maximin}\le V\le\text{minimax}$

#### Problem: Game with saddle point (imp)

**Q.** Solve the game.

| A \ B | B1 | B2 | B3 | Row minima |
|---|---|---|---|---|
| A1 | 10 | 5 | −2 | −2 |
| A2 | 6 | 7 | 3 | 3 |
| A3 | 4 | 8 | 4 | **□ 4** (maximin) |
| Column maxima | 10 | 8 | **○ 4** (minimax) | |

**Sol:**

Step 1: row minima are −2, 3, 4 → largest = **4** → maximin = 4 (in □).

Step 2: column maxima are 10, 8, 4 → smallest = **4** → minimax = 4 (in ○).

Step 3: □ = ○ = 4, so the **saddle point is at (A3, B3)**.

**∴** optimal strategies **A3 for A, B3 for B** (pure); **value of the game V = 4** (≠ 0, so an unfair game).

Practice:

- 4×4 game (25 20 17 40 / …) → V = **17**, saddle point (A1, B3)
- 5×5 game → V = **0**, a fair game, saddle point (A2, B3)

### Dominance rule and 2 × 2 algebraic method

**Dominance rules:**

1. **Row:** if all elements of a row are ≤ the elements of another row, delete the **smaller** row (A wants to maximise).
2. **Column:** if all elements of a column are ≥ the elements of another column, delete the **greater** column (B wants to minimise).
3. If no single row or column dominates, compare with the **average of two** rows or two columns.
4. Repeat till a 2 × 2 (or 2 × n, m × 2) matrix is left.

**Algorithm for 2 × 2 game without saddle point:**

1. Check for a saddle point; if present, solve by it.
2. Reduce the matrix by dominance to 2 × 2.
3. Let A play rows with probabilities $(x,\,1-x)$ and B play columns with $(y,\,1-y)$.
4. Find x, y and V by the formulas below.
5. Write the optimal strategies of A and B and the value of the game.

**Formulas:** for $\begin{bmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{bmatrix}$

> $x=\dfrac{a_{22}-a_{21}}{(a_{11}+a_{22})-(a_{12}+a_{21})}$

> $y=\dfrac{a_{22}-a_{12}}{(a_{11}+a_{22})-(a_{12}+a_{21})}$

> $V=\dfrac{a_{11}a_{22}-a_{12}a_{21}}{(a_{11}+a_{22})-(a_{12}+a_{21})}$

#### Problem: Dominance and 2 × 2 mixed strategy (imp)

**Q.** Solve the game.

| A \ B | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 1 | 2 | 5 | 10 | 7 | 2 |
| 2 | 3 | 3 | 6 | 6 | 4 |
| 3 | 4 | 4 | 8 | 12 | 1 |

**Sol:**

Step 1 (Saddle point check): row minima 2, 3, 1 → maximin = 3; column maxima 4, 5, 10, 12, 4 → minimax = 4. Since 3 ≠ 4, there is **no saddle point** → use dominance.

Step 2 (Column dominance (B minimises, delete the larger column)):

- Column 2 (5, 3, 4) ≥ column 1 (2, 3, 4) → **delete column 2**
- Column 3 (10, 6, 8) ≥ column 1 → **delete column 3**
- Column 4 (7, 6, 12) ≥ column 1 → **delete column 4**

| A \ B | 1 | 5 |
|---|---|---|
| 1 | 2 | 2 |
| 2 | 3 | 4 |
| 3 | 4 | 1 |

Step 3 (Row dominance (A maximises, delete the smaller row)): row 1 (2, 2) ≤ row 2 (3, 4) → **delete row 1**.

Reduced 2×2: $\begin{bmatrix}3&4\\4&1\end{bmatrix}$ (rows A2, A3; columns B1, B5); still no saddle point (maximin 3 ≠ minimax 4).

Step 4 (Algebraic method): denominator $=(3+1)-(4+4)=-4$.

- $x=\dfrac{1-4}{-4}=\dfrac34$ (A2), $1-x=\dfrac14$ (A3)
- $y=\dfrac{1-4}{-4}=\dfrac34$ (B1), $1-y=\dfrac14$ (B5)
- $V=\dfrac{3(1)-4(4)}{-4}=\dfrac{-13}{-4}=\dfrac{13}{4}$

**Check:** A's gain against B1 $=3(\tfrac34)+4(\tfrac14)=3.25$.

**∴** A plays $(0,\tfrac34,\tfrac14)$; B plays $(\tfrac34,0,0,0,\tfrac14)$; **V = 13/4 = 3.25**.

Practice:

- Paper Q5b → **V = 15/4**.
- 3×3 (5 7 11 / 2 −1 8 / 18 −6 10): A2 is dominated by A1 and B3 by B2 → $\begin{bmatrix}5&7\\18&-6\end{bmatrix}$ → x = 12/13, y = 1/2, **V = 6**. (The question line prints 8 for $a_{31}$, but the solution uses 18.)

### Graphical method (2 × n and m × 2)

**Algorithm:**

1. Check for a saddle point. Reduce by dominance if possible.
2. **2 × n game (A has 2 rows):** A plays $P_1$ and $P_2=1-P_1$.
3. Write B's expected payoff lines $E_j=a_{1j}P_1+a_{2j}P_2$ for each column.
4. Draw two vertical axes at $P_1=0$ and $P_1=1$ and draw all the lines.
5. A takes the **highest point of the lower envelope** (maximin point).
6. **m × 2 game (B has 2 columns):** B plays $q_1$ and $q_2=1-q_1$.
7. Write A's lines $E_i=a_{i1}q_1+a_{i2}q_2$ and draw them.
8. B takes the **lowest point of the upper envelope** (minimax point).
9. The two lines through that point give a 2 × 2 game.
10. Solve it by the 2 × 2 formulas and write the strategies and V.

**Formula:**

> $E_j(P_1)=a_{1j}P_1+a_{2j}(1-P_1)$

#### Problem: Graphical method, 2×5 game

**Q.** Solve the game graphically.

| A \ B | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 1 | 3 | 0 | 6 | −1 | 7 |
| 2 | −1 | 5 | −2 | 2 | 1 |

<img src="images/aor/u4_graphical_game.png" alt="Graphical solution of the 2×5 game" width="380">

*Fig: Graphical solution of the 2×5 game*

**Sol:**

Step 1: row minima −1, −2 → maximin = −1; column maxima 3, 5, 6, 2, 7 → minimax = 2 → **no saddle point**. A has only 2 strategies, so use the graphical method.

Step 2 (B's lines): (A plays $P_1$, $P_2=1-P_1$):

| B's strategy | Expected payoff | At $P_1=0$ | At $P_1=1$ |
|---|---|---|---|
| 1 | $3P_1-P_2=4P_1-1$ | −1 | 3 |
| 2 | $0P_1+5P_2=5-5P_1$ | 5 | 0 |
| 3 | $6P_1-2P_2=8P_1-2$ | −2 | 6 |
| 4 | $-P_1+2P_2=2-3P_1$ | 2 | −1 |
| 5 | $7P_1+P_2=6P_1+1$ | 1 | 7 |

Step 3: plot the lines; the **highest point of the lower envelope** is where lines 1 and 4 intersect: $4P_1-1=2-3P_1 \Rightarrow P_1=\tfrac37$.

Step 4 (2×2 sub-game): (columns 1 and 4): $\begin{bmatrix}3&-1\\-1&2\end{bmatrix}$, denominator $=(3+2)-(-1-1)=7$.

- $x=P_1=\dfrac{2-(-1)}{7}=\dfrac37$, $P_2=\dfrac47$
- $y=q_1=\dfrac{2-(-1)}{7}=\dfrac37$, $q_4=\dfrac47$
- $V=\dfrac{(3)(2)-(-1)(-1)}{7}=\dfrac{5}{7}$

**Check:** at $P_1=3/7$ the other lines give 20/7, 10/7 and 25/7, all above 5/7.

**∴** A $(\tfrac37,\tfrac47)$; B $(\tfrac37,0,0,\tfrac47,0)$; **V = 5/7**.

Practice: Question bank 14 [[2, 6, 4], [5, 3, 7]] → **V = 4**, A (1/3, 2/3), B (1/2, 1/2, 0).

#### Problem: Graphical method, 6×2 game (m×2)

**Q.** Solve the game graphically.

| A \ B | B1 | B2 |
|---|---|---|
| A1 | 1 | −3 |
| A2 | 3 | 5 |
| A3 | −1 | 6 |
| A4 | 4 | 1 |
| A5 | 2 | 2 |
| A6 | −5 | 0 |

<img src="images/aor/u4_graphical_mx2.png" alt="Graphical solution of the 6x2 game" width="380">

*Fig: Graphical solution of the 6×2 game*

**Sol:** Row minima −3, 3, −1, 1, 2, −5, so maximin = 3. Column maxima 4, 6, so minimax = 4. 3 ≠ 4, no saddle point.

B has only 2 strategies. Let B play B1 with $q_1$ and B2 with $q_2=1-q_1$.

| A's strategy | B's expected loss | At $q_1=0$ | At $q_1=1$ |
|---|---|---|---|
| A1 | $q_1-3q_2=4q_1-3$ | −3 | 1 |
| A2 | $3q_1+5q_2=5-2q_1$ | 5 | 3 |
| A3 | $-q_1+6q_2=6-7q_1$ | 6 | −1 |
| A4 | $4q_1+q_2=1+3q_1$ | 1 | 4 |
| A5 | $2q_1+2q_2=2$ | 2 | 2 |
| A6 | $-5q_1+0q_2=-5q_1$ | 0 | −5 |

Draw the lines. B wants the least loss, so take the **lowest point of the upper envelope**. Lines A2 and A4 meet there:

$5-2q_1=1+3q_1$

$5q_1=4$, so $q_1=\dfrac45$ and $q_2=\dfrac15$

2 × 2 game with rows A2, A4: $\begin{bmatrix}3&5\\4&1\end{bmatrix}$, denominator $=(3+1)-(5+4)=-5$

$x=\dfrac{1-4}{-5}=\dfrac35$ (A2), $1-x=\dfrac25$ (A4)

$V=\dfrac{3(1)-5(4)}{-5}=\dfrac{17}{5}$

**∴ A (0, 3/5, 0, 2/5, 0, 0), B (4/5, 1/5), V = 17/5 = 3.4**

### Two mark questions (Unit 4)

1. **What is a replacement problem?** (Deciding whether to **retain or replace** an asset, and when, so that the average total cost is minimum. With time the operating and maintenance costs increase and service quality falls.)
2. **Why is replacement analysis necessary? / Reasons for replacement.** (**Rising maintenance/operating cost**, falling efficiency/quality, sudden failure, obsolescence (better equipment available).)
3. **Write a note on different replacement models.** (1. Items that **deteriorate gradually**: (a) money value constant, (b) money value changes (time value of money). 2. Items that fail suddenly: (a) individual replacement, (b) group replacement.)
4. **Define depreciation and salvage value.** (**Depreciation:** decrease in the value of an asset by using it, = C − S. Salvage value (residual / scrap / resale value): the estimated amount an asset is worth at the end of its useful life.)
5. **Define economic life of an asset.** (The age at which the **average total cost (ATC) per year is minimum**; the asset should be replaced at the end of this period.)
6. **When should a machine be replaced (money value constant)?** (In the year where **ATC = Total cost ÷ No. of years is minimum**, i.e. when the next year's running cost $R_{n+1}>$ ATC(n).)
7. **What is meant by the time value of money?** ("**Today's rupee is worth more than tomorrow's rupee.**" Future costs are converted to present value using $PV=\left[\dfrac{1}{1+\frac{r}{100}}\right]^{n}$.)
8. **If money carries 10% interest per year, what is ₹1 worth after two years?** ($(1.1)^2=$ **₹1.21**. Conversely, ₹1 due after 2 years is worth $0.826$ today.)
9. **Distinguish individual and group replacement.** (**Individual:** each item is replaced as and when it fails. Group: all items are replaced together at a fixed interval, and failures in between are replaced individually. Group is cheaper because of the bulk rate, and it reduces breakdowns.)
10. **What is game theory? State its applications.** (A type of decision theory in which one's choice of action is made **after considering all possible alternatives available to an opponent**. Father: John von Neumann. Applications: pricing, advertising, bidding, elections, military strategy.)
11. **Define players and strategies.** (**Player:** an individual, group or organisation taking part in the game. Strategy: a set of rules that specifies which course of action a player chooses at each play, decided in advance.)
12. **What is a two-person zero-sum game?** (A game with **only two players**, where the gain of one player = loss of the other, so the sum of payoffs is zero.)
13. **What does each element of the payoff matrix indicate?** (Each element $a_{ij}$ is the **payoff (gain) to the row player A** when A plays strategy $i$ and B plays strategy $j$; a negative value is A's loss, i.e. B's gain.)
14. **Explain the maximin and minimax principle.** (**Maximin:** the row player (maximiser) takes the maximum of the row minima. Minimax: the column player (minimiser) takes the minimum of the column maxima. Each player maximises his minimum gain or minimises his maximum loss.)
15. **What is a saddle point?** (The payoff where **maximin = minimax**, i.e. the element that is the minimum of its row and the maximum of its column; it equals the value of the game, and the players use pure strategies.)
16. **Value of the game; fair and unfair game.** (**Value:** expected payoff when both players adopt their optimal strategies. V = 0 → fair game; V ≠ 0 → unfair game.)
17. **What is a rectangular game? Define pure and mixed strategy.** (**Rectangular game:** a two-person zero-sum game shown by an m × n payoff matrix. Pure strategy: a player always uses one particular course of action. Mixed strategy: the player uses his courses of action with a fixed probability distribution.)
18. **Explain the principle of dominance.** (If every element of a row is **≤** the corresponding element of another row, that row is dominated → delete it (A maximises). If every element of a column is ≥ another column → delete it (B minimises). The matrix becomes smaller.)
19. **How do you solve a game when a saddle point does not exist?** (The game is **unstable**, so use mixed strategies: reduce by dominance, then use the 1. graphical, 2. algebraic (2×2 formula) or 3. linear programming method.)
20. **Write the assumptions made in game theory.** (**Finite** players and strategies; players are rational and intelligent; the payoff matrix is known to both; choices are made simultaneously; it is a zero-sum situation.)
21. **Find the value of the game** with rows (1, 8, 2), (3, 5, 6), (2, 2, 1). (Row minima 1, **3**, 1 → maximin 3; column maxima 3, 8, 6 → minimax 3. Saddle point at (II, I); V = 3.)
22. **What are the two types of failure?** (Gradual failure: efficiency falls and running cost rises slowly. Ex: machines, vehicles. **Sudden failure:** the item stops without warning. Ex: bulbs, tubes.)
23. **What is group replacement?** (Replacing **all items together** after a fixed time t, whether they have failed or not. Items failing in between are replaced one by one.)
24. **What is discount factor (present worth factor)?** (The present value of ₹1 due after n years. $v^n=\dfrac{1}{(1+i)^n}$, where i = interest rate. At 10%, v = **0.909**.)
25. **What is an n-person game?** (A game having **more than two** players. If there are only two players it is a two-person game.)
26. **How is a game decided?** (The **maximiser (row player)** uses the maximin principle and the minimiser (column player) uses the minimax principle.)
27. **What is an optimal strategy?** (The strategy that puts a player in the **best position** whatever the opponent does.)
28. **Write the limitations of game theory.** (Players may not know **all the payoffs**. Both may not be fully rational. Games with many players are difficult to solve.)
29. **Write the 2 × 2 game formula.** ($V=\dfrac{a_{11}a_{22}-a_{12}a_{21}}{(a_{11}+a_{22})-(a_{12}+a_{21})}$, used only when there is **no saddle point**.)

### Important questions (Unit 4)

1. Replacement when money value is constant (imp)
2. Replacement when money value changes with time
3. Individual and group replacement (imp)
4. Game with saddle point (imp)
5. Dominance and 2×2 mixed strategy (imp)
6. Graphical method, 2×n and m×2
7. Theory: need for replacement and factors affecting it; basic concepts and assumptions of game theory; dominance

### Points to remember (Unit 4)

- Replacement: use the **cumulative** maintenance cost (ΣR), not the single-year value.
- Dominance: for **rows delete the smaller** row; for **columns delete the larger** column.
- Always **check for a saddle point first** (□ and ○) and write the sentence.

### Question bank answers (Unit 4)

| No. | Problem | Answer |
|---|---|---|
| 1 | ₹60,000, 12%, running 14,000 then +1,600 | Replace after **11 years** (W = 25,797.9) |
| 2 | 4×4 game | No saddle point; **V = 61/19 ≈ 3.21**; A (0, 0, 5/19, 14/19), B (0, 0, 3/19, 16/19) |
| 3 | 10,000 resistors, ₹10 / ₹3.50 | **Group every 3 months** (₹21,837.6 < ₹24,875.6) |
| 4 | ₹61,000, scrap 10,000 | Replace at end of **6th year** (ATC 14,250) |
| 5 | 4×4 game | **V = 8/3**; A (1/3, 2/3, 0, 0), B (0, 0, 2/3, 1/3) |
| 6 | Machine, C = 7000 | End of **5th year** (3020) |
| 7 | Game (dominance) | **V = 15/4** |
| 8 | ₹5000, running 400…1800 | ATC 5400, 3000, 2300, 2050, **2000** → at least 5 years (still falling where the data ends) |
| 9 | ₹10,000, running 1000…3000 | ATC 11000, 6250, 4900, **4425** → at least 4 years (still falling where the data ends) |
| 10 | ₹8000, 10%, 3 years | W(1) = 9000, W(2) = 5571.4, W(3) = 4703.9 (falling; method only) |
| 11 | 100 bulbs | Method only: compare $\frac{N c_i}{\text{mean life}}$ with min $\frac{N c_g + c_i\sum N_k}{t}$ |
| 12 | [[4, 2], [3, 5]] | **No saddle point** (3 ≠ 4); x = 1/2, y = 3/4, **V = 7/2** |
| 13 | [[3, 1], [2, 4]] | x = 1/2, y = 3/4, **V = 5/2** |
| 14 | [[2, 6, 4], [5, 3, 7]] | **V = 4**; A (1/3, 2/3), B (1/2, 1/2, 0) |

## Unit 5 - Sequencing and Queuing

### Sequencing

**Definition:** The selection of an **appropriate order** for a number of jobs to be done on a finite number of machines, so as to make effective use of the machines and get **minimum total elapsed time**, is called sequencing.

**Basic terms:**

1. **Number of machines:** service facilities through which a job must pass.
2. **Processing time:** time required by each job on each machine.
3. **Processing order:** the order of machines in which each job is done.
4. **Idle time:** time a machine remains idle during the total elapsed time.
5. **Total elapsed time (T):** from the start of the first job on the first machine to the completion of the last job on the last machine.
6. **No passing rule:** all jobs go through the machines in the same order.

**Objectives:** minimum total elapsed time, minimum idle time, full use of machines, completing jobs before the due date.

**Types:** n jobs × 2 machines, n jobs × 3 machines, 2 jobs × m machines, n jobs × m machines.

**Assumptions:**

1. Processing times are known and fixed.
2. A machine does **only one job** at a time.
3. A job once started must be completed.
4. Transfer time between machines is **negligible**.
5. All jobs follow the same order of machines (no passing).
6. All jobs are available at time zero.

### n jobs × 2 machines (Johnson's algorithm)

**Algorithm:**

1. List the processing times of the jobs on machines $M_1$ and $M_2$.
2. Find the **smallest** processing time in the whole list.
3. If it is on **$M_1$**, place that job at the **first** free place (left).
4. If it is on **$M_2$**, place that job at the **last** free place (right).
5. **Tie:** if a job has the same minimum on both machines, place it first or last (any one); if two jobs tie on the same machine, take the smaller job number first.
6. Cross out the placed job.
7. Repeat steps 2 to 6 till all jobs are placed.
8. Draw the **in-out table** for the optimal sequence.
9. Find the total elapsed time T and idle time of each machine.

**Formulas:**

> $\text{Start on }M_2=\max(\text{out time on }M_1,\ \text{previous out time on }M_2)$

> $\text{Idle time of }M_2=T-\sum(\text{processing times on }M_2)$

Idle time of $M_1$ = T − (time the last job finishes on $M_1$).

#### Problem: n jobs × 2 machines (imp)

**Q.** 7 books; printing then binding (hrs):

| Book | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Printing (M₁) | 20 | 90 | 80 | 20 | 120 | 15 | 65 |
| Binding (M₂) | 25 | 60 | 75 | 30 | 90 | 35 | 50 |

<img src="images/aor/u5_gantt_2machines.png" alt="Gantt chart – 2 machines" width="380">

*Fig: Gantt chart – 2 machines*

**Sol:** (Johnson's rule)

Smallest = **15** (book 6, M₁) → left → 6 _ _ _ _ _ _

Next = **20** (books 1 and 4, M₁; tie, either order) → 6 1 4 _ _ _ _

Next = **50** (book 7, M₂) → right → 6 1 4 _ _ _ 7

Next = **60** (book 2, M₂) → 6 1 4 _ _ 2 7

Next = **75** (book 3, M₂) → 6 1 4 _ 3 2 7

Remaining book 5 → **Sequence: 6 – 1 – 4 – 5 – 3 – 2 – 7**

**In–out table:**

| Book | M₁ In | M₁ Out | M₂ In | M₂ Out | M₂ idle |
|---|---|---|---|---|---|
| 6 | 0 | 15 | 15 | 50 | 15 |
| 1 | 15 | 35 | 50 | 75 | 0 |
| 4 | 35 | 55 | 75 | 105 | 0 |
| 5 | 55 | 175 | 175 | 265 | 70 |
| 3 | 175 | 255 | 265 | 340 | 0 |
| 2 | 255 | 345 | 345 | 405 | 5 |
| 7 | 345 | 410 | 410 | **460** | 5 |

**∴** optimal sequence **6-1-4-5-3-2-7**; **total elapsed time T = 460 hrs**.

**Idle time:** M₁ = T − last finish on M₁ = 460 − 410 = 50 hrs; M₂ = 15 + 70 + 5 + 5 = 95 hrs.

Practice:

- Paper Q6b → **3-1-5-6-2-4 (C-A-E-F-B-D), T = 35**, idle A = 2, B = 5
- Paper Q15 → **2-4-3-5-1, T = 30**, idle A = 2, B = 3

### n jobs × 3 machines

**Algorithm:**

1. Let the machines be A, B, C in that order.
2. Check the condition: **min A ≥ max B** or **min C ≥ max B** (at least one must hold).
3. Form two imaginary machines G and H.
4. Apply Johnson's rule to G and H to get the sequence.
5. Draw the in-out table for A, B and C.
6. Find the total elapsed time and the idle times.

**Formula:**

> $G=A+B,\qquad H=B+C$

#### Problem: n jobs × 3 machines (imp)

**Q.** Order A → B → C (hrs):

| Job | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| A | 8 | 3 | 7 | 2 | 5 | 1 |
| B | 3 | 4 | 5 | 2 | 1 | 6 |
| C | 8 | 7 | 6 | 9 | 10 | 9 |

<img src="images/aor/u5_gantt_3machines.png" alt="Gantt chart – 3 machines" width="380">

*Fig: Gantt chart – 3 machines*

**Sol:**

Step 1 (Condition): min A = 1, max B = 6, min C = 6. Since **min C (6) ≥ max B (6)**, the problem can be converted to two imaginary machines G and H.

Step 2: G = A + B, H = B + C:

| Job | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| G = A + B | 11 | 7 | 12 | 4 | 6 | 7 |
| H = B + C | 11 | 11 | 11 | 11 | 11 | 15 |

Step 3 (Johnson on G, H):

- 4 (job 4, G) → left; 6 (job 5, G) → left; 7 (jobs 2, 6, G) → left
- 11: job 3 has H = 11 → **right (last)**; job 1 → the remaining place
- **Sequence: 4 – 5 – 2 – 6 – 1 – 3**

Step 4 (In–out table):

| Job | A In–Out | B In–Out | C In–Out |
|---|---|---|---|
| 4 | 0 – 2 | 2 – 4 | 4 – 13 |
| 5 | 2 – 7 | 7 – 8 | 13 – 23 |
| 2 | 7 – 10 | 10 – 14 | 23 – 30 |
| 6 | 10 – 11 | 14 – 20 | 30 – 39 |
| 1 | 11 – 19 | 20 – 23 | 39 – 47 |
| 3 | 19 – 26 | 26 – 31 | 47 – **53** |

**∴** sequence **4-5-2-6-1-3**; **total elapsed time T = 53 hrs**.

**Idle times:** A = 53 − 26 = 27 hrs; B = 53 − 21 = 32 hrs; C = 53 − 49 = 4 hrs.

Note: 57 hrs is a wrong answer (job 4 must start on B at time 2, not 6). **53** is correct.

Practice: 7 jobs × 3 machines (M1 = 3 8 7 4 9 8 7, M2 = 4 3 2 5 1 4 3, M3 = 6 7 5 11 5 6 12; min M3 5 ≥ max M2 5) → **1-4-7-6-2-3-5, T = 59 hrs**, idle M1 = 13, M2 = 37, M3 = 7. Paper Q7b → 3-2-5-4-1, T = 51.

### n jobs × m machines and 2 jobs × m machines

**n jobs × m machines:**

1. Condition: min of the first machine ≥ max of the middle machines, or min of the last machine ≥ max of the middle machines.
2. Form $G=M_1+M_2+\cdots+M_{m-1}$ and $H=M_2+M_3+\cdots+M_m$.
3. Apply Johnson's rule and draw the in-out table.

For 4 machines A, B, C, D:

> $G=A+B+C,\qquad H=B+C+D$

**2 jobs × m machines (graphical method):**

1. Draw job 1 times on the x-axis and job 2 times on the y-axis in machine order.
2. Shade the rectangles where both jobs need the same machine (not allowed).
3. Draw a path from the origin to the end using horizontal, vertical and 45° lines, avoiding the shaded blocks.
4. Choose the path with the most 45° portion (least idle time).
5. T = processing time of a job + its idle time (horizontal or vertical portions).

#### Problem: 2 jobs × m machines, graphical method

**Q.** Job 1: A(2) → B(3) → C(4) → D(6); Job 2: C(4) → A(5) → D(3) → B(2).

<img src="images/aor/u5_two_jobs_graph.png" alt="Graphical method – 2 jobs, 4 machines" width="380">

*Fig: Graphical method – 2 jobs, 4 machines*

**Steps to write:**

1. Draw **job 1 on the x-axis** (A 0–2, B 2–5, C 5–9, D 9–15) and job 2 on the y-axis (C 0–4, A 4–9, D 9–12, B 12–14).
2. **Shade rectangles** where both jobs need the same machine (A×A, B×B, C×C, D×D), because both cannot be processed together.
3. From the origin, move **at 45°** (both jobs working), horizontally (only job 1) or vertically (only job 2), avoiding shaded areas, to (15, 14).
4. Best path: job 1 goes first on A and B, job 2 first on C and D, so job 1 waits **3 hrs** for machine D.
5. **T = processing time of job 1 + its idle time = 15 + 3 = 18 hrs** (job 2 finishes at 14).

Practice: question bank 11 (both jobs in the same order M1–M2–M3: A (4, 7, 3), B (6, 5, 8)) → do **B first: T = 22 hrs**.

### Sequencing and queuing, difference

| Basis | Sequencing | Queuing |
|---|---|---|
| Objective | Minimise **total elapsed time / idle time** | Balance **waiting cost vs service cost** |
| Inputs | **Known, fixed** processing times | **Random** arrival (λ) and service (μ) rates |
| Nature | Deterministic | Probabilistic |
| Output | Optimal **order of jobs** | $L_s$, $L_q$, $W_s$, $W_Q$, $P_0$, ρ |
| Applications | Job shops, printing/binding, machine shops | Banks, booths, repair shops, railway yards |

### Queuing theory

<img src="images/aor/u5_queue_system.png" alt="Single-server queuing system" width="380">

*Fig: Single-server queuing system*

**Definition:** Queuing theory is the mathematical study of the **formation, function and congestion of waiting lines** (queues). It balances the **cost of service** and the **cost of waiting**.

**Basic terms:**

1. **Arrival (input) source:** population from where customers come (finite or infinite). Arrival rate = λ.
2. **Queue:** customers waiting for service. Size may be finite or infinite.
3. **Queue discipline:** order of service: **FIFO, LIFO, SIRO**, priority.
4. **Service mechanism:** single channel or multi channel. Service rate = μ.
5. **Traffic intensity (ρ):** λ/μ, fraction of time the server is busy.
6. **Balking:** customer does not join seeing the long queue.
7. **Reneging:** joins but leaves after waiting for some time.
8. **Jockeying:** moves from one queue to another shorter queue.
9. **Steady state:** the behaviour does not change with time.

**Kendall's notation:** (a/b/c) : (d/e/f)

| a | b | c | d | e | f |
|---|---|---|---|---|---|
| arrival | service | servers | capacity | population | discipline |

Ex: (M/M/1) : (∞/∞/FIFO)

**Types of models:** deterministic (regular arrivals, constant service time) and probabilistic (random).

### Single channel M/M/1 model

**Assumptions:**

1. Arrivals are **Poisson** (rate λ).
2. Service time is **exponential** (rate μ).
3. Only one server.
4. First come first served (FIFO).
5. Infinite population and infinite queue capacity.
6. **μ > λ** always, otherwise the queue goes on increasing.

**Procedure to solve:**

1. Write the given λ and μ.
2. Convert both to the **same time unit** (per hour or per minute).
3. Check μ > λ.
4. Find ρ = λ/μ.
5. Use the required formula from the table below.
6. Write each answer with its unit.

**Formulas:**

| Measure | Formula |
|---|---|
| Traffic intensity | $\rho=\lambda/\mu$ |
| Avg. queue length | $L_q=\dfrac{\lambda^2}{\mu(\mu-\lambda)}$ |
| Avg. no. in system | $L_s=\dfrac{\lambda}{\mu-\lambda}$ |
| Avg. wait in queue | $W_Q=\dfrac{\lambda}{\mu(\mu-\lambda)}$ |
| Avg. wait in system | $W_s=\dfrac{1}{\mu-\lambda}$ |
| P(system idle) | $P_0=1-\dfrac{\lambda}{\mu}$ |
| P(n arrivals in time t) | $\dfrac{(\lambda t)^n e^{-\lambda t}}{n!}$ |
| P(n in system) | $P_n=\left(\dfrac{\lambda}{\mu}\right)^n\left(1-\dfrac{\lambda}{\mu}\right)$ |
| P(customer has to wait) | $\rho=\lambda/\mu$ |
| P(n or more in system) | $\left(\dfrac{\lambda}{\mu}\right)^n$ |
| Avg. non-empty queue length | $\dfrac{\mu}{\mu-\lambda}$ |

> $L_s=\dfrac{\lambda}{\mu-\lambda},\qquad W_s=\dfrac{1}{\mu-\lambda}$

Note: "average length of queue" means $L_q$, not $L_s$. Idle time = (1 − ρ) × time.

#### Problem: M/M/1 queue (imp)

**Q.** One cashier; on average 9 customers arrive every 5 min; the cashier serves 10 customers in 5 min. Poisson arrivals, exponential service. Find (a) $L_s$, (b) $L_q$, (c) $W_s$, (d) $W_Q$.

**Sol:**

**Given:** model (M/M/1):(∞/∞/FIFO).

- $\lambda=9/5=1.8$ customers/min
- $\mu=10/5=2$ customers/min (same units)
- $\rho=\lambda/\mu=1.8/2=0.9<1$, μ > λ, so the formulas apply

(a) $L_s=\dfrac{\lambda}{\mu-\lambda}=\dfrac{1.8}{2-1.8}=\dfrac{1.8}{0.2}=$ **9 customers**

(b) $L_q=\dfrac{\lambda^2}{\mu(\mu-\lambda)}=\dfrac{3.24}{2(0.2)}=\dfrac{3.24}{0.4}=$ **8.1 customers**

(c) $W_s=\dfrac{1}{\mu-\lambda}=\dfrac{1}{0.2}=$ **5 min**

(d) $W_Q=\dfrac{\lambda}{\mu(\mu-\lambda)}=\dfrac{1.8}{0.4}=$ **4.5 min**

**Check:** $L_s=\lambda W_s=1.8\times5=9$; $W_s=W_Q+\frac1\mu=4.5+0.5=5$.

Practice:

- Question bank 5 (8 customers per 5 min, 10 served per 5 min) → λ = 1.6, μ = 2 per min → **$L_s$ = 4, $L_q$ = 3.2, $W_s$ = 2.5 min, $W_Q$ = 2 min**.
- bank (λ = 30/hr, service 1.5 min → μ = 40/hr) → ρ = **0.75**, $L_s$ = 3, $L_q$ = 2.25, $W_Q$ = 30/400 hr = 4.5 min.
- banking office (one arrival per 10 min, service 6 min) → λ = 6, μ = 10 per hr; ρ = **0.6**; P(idle) = 0.4; idle time = 0.4 × 60 = 24 min per hour, or 0.4 × 8 = 3.2 hrs per 8-hr day.

#### Problem: Telephone booth (imp)

**Q.** Arrivals at a telephone booth are Poisson with an average of 9 min between two arrivals. The call is exponential with an average of 3 min. Find (i) probability that a person has to wait (ii) average queue length (iii) fraction of the day the phone is in use (iv) a second booth will be installed if a customer has to wait at least 4 min. Find the increase in arrivals needed.

**Sol:** Given: $\lambda=\dfrac19$ per min, $\mu=\dfrac13$ per min.

(i) $P(\text{wait})=\rho=\dfrac{\lambda}{\mu}=\dfrac{1/9}{1/3}=\dfrac13=0.33$

(ii) $L_q=\dfrac{\lambda^2}{\mu(\mu-\lambda)}=\dfrac{1/81}{\frac13\left(\frac13-\frac19\right)}=\dfrac{1/81}{2/27}=\dfrac16=0.167$ person

(Some books take the queue that forms from time to time: $\dfrac{\mu}{\mu-\lambda}=\dfrac{1/3}{2/9}=1.5$ persons.)

(iii) Phone in use $=\rho=\dfrac13$ of the day = 8 hrs.

(iv) Let the new arrival rate be $\lambda'$. $W_Q=4$:

$\dfrac{\lambda'}{\mu(\mu-\lambda')}=4$

$\lambda'=4\times\dfrac13\left(\dfrac13-\lambda'\right)=\dfrac49-\dfrac43\lambda'$

$\dfrac73\lambda'=\dfrac49$, so $\lambda'=\dfrac{4}{21}=0.19$ per min

Increase $=\dfrac{4}{21}-\dfrac19=\dfrac{5}{63}=0.079$ per min

**∴ P(wait) = 1/3, $L_q$ = 1/6, phone busy 1/3 of the day, arrivals must increase by 0.079 per min (about 4.8 per hour).**

### Service in random order (SIRO)

**Definition:** Model (M/M/1) : (∞/∞/SIRO). When the server becomes free he picks any waiting customer **at random**; every waiting customer has an equal chance.

1. Arrival rate λ and service rate μ are the same as FIFO.
2. So the number in the system and all averages are **same as FIFO**.
3. Only the **variance of waiting time** is more (FIFO < SIRO < LIFO).
4. A lucky customer is served at once and an unlucky one waits long.

> $P_n=\rho^n(1-\rho),\quad L_s=\dfrac{\lambda}{\mu-\lambda},\quad L_q=\dfrac{\lambda^2}{\mu(\mu-\lambda)}$

> $W_s=\dfrac{1}{\mu-\lambda},\quad W_Q=\dfrac{\lambda}{\mu(\mu-\lambda)}$

### Birth-death process

<img src="images/aor/u5_birth_death.png" alt="Birth-death state transition diagram" width="380">

*Fig: Birth-death state transition diagram*

**Definition:** In a queue, **arrival = birth** and **departure = death**. In state n (n customers in the system) the arrival rate is $\lambda_n$ and the service rate is $\mu_n$.

**Assumptions:**

1. In a very small time only one birth or one death can occur.
2. Births and deaths are independent.
3. The system is in steady state.

**Derivation of M/M/1 from birth-death:**

1. Balance equation (rate in = rate out) for state n is given below.
2. Put all $\lambda_n=\lambda$ and $\mu_n=\mu$.
3. State 0: $\lambda P_0=\mu P_1$, so $P_1=\rho P_0$.
4. State 1: $P_2=\rho^2P_0$, and in general $P_n=\rho^nP_0$.
5. Total probability = 1: $P_0(1+\rho+\rho^2+\cdots)=1$.
6. $P_0\cdot\dfrac{1}{1-\rho}=1$, so $P_0=1-\rho$.
7. $L_s=\sum nP_n=\dfrac{\rho}{1-\rho}=\dfrac{\lambda}{\mu-\lambda}$.

**Formulas:**

> $\lambda_{n-1}P_{n-1}+\mu_{n+1}P_{n+1}=(\lambda_n+\mu_n)P_n$

> $P_n=\dfrac{\lambda_0\lambda_1\cdots\lambda_{n-1}}{\mu_1\mu_2\cdots\mu_n}P_0$

> $P_n=\rho^n(1-\rho)$

**Finite capacity N**, model (M/M/1) : (N/FIFO):

> $P_0=\dfrac{1-\rho}{1-\rho^{N+1}},\qquad P_n=\rho^nP_0\ (n\le N)$

#### Problem: Finite queue, railway yard (imp)

**Q.** One train handled at a time; the yard holds 2 waiting trains. λ = 6/hr, μ = 12/hr. Find the steady-state probabilities and the average number of trains in the system.

<img src="images/aor/u5_finite_queue.png" alt="State diagram of the train yard" width="380">

*Fig: State diagram of the train yard*

**Sol:**

**Given:** maximum in system N = 1 + 2 = 3; $\rho=6/12=0.5$; model (M/M/1):(3/FIFO).

$P_0=\dfrac{1-\rho}{1-\rho^{N+1}}=\dfrac{0.5}{1-0.5^4}=\dfrac{0.5}{0.9375}=\dfrac{8}{15}=$ **0.533**

$P_1=P_0\rho=\dfrac4{15}=$ **0.267**; $P_2=\dfrac2{15}=$ 0.133; $P_3=\dfrac1{15}=$ 0.067 (sum = 1)

$L_s=\sum nP_n=0\left(\tfrac{8}{15}\right)+1\left(\tfrac4{15}\right)+2\left(\tfrac2{15}\right)+3\left(\tfrac1{15}\right)=\dfrac{4+4+3}{15}=\dfrac{11}{15}$

**∴** $P_0=8/15$, $P_1=4/15$, $P_2=2/15$, $P_3=1/15$; **average trains in system ≈ 0.73**.

### Two mark questions (Unit 5)

1. **What is sequencing?** (The selection of an **appropriate order** for a number of tasks performed on a finite number of service facilities, so as to make effective use of the facilities and achieve greater output (minimum total elapsed time).)
2. **What is processing time?** (The time required by **each job on each machine**.)
3. **Define total elapsed time and idle time.** (**Total elapsed time (T):** time from the start of the first job on the first machine to the completion of the last job on the last machine. Idle time: the time for which a machine remains idle during T.)
4. **What is processing order?** (The **sequence in which machines complete** the jobs.)
5. **Write the general assumptions in sequencing models.** (1. Processing times are **known and fixed**. 2. A machine processes only one job at a time. 3. A job once started is completed (no pre-emption). 4. Transfer time between machines is negligible. 5. All jobs follow the same order of machines (no passing). 6. All jobs are available at time zero.)
6. **Classify sequencing problems.** (1. **n jobs through 2 machines**, 2. n jobs through 3 machines, 3. 2 jobs through m machines, 4. n jobs through m machines.)
7. **What is the objective of sequencing n jobs through two machines?** (To find the **optimal sequence** that minimises T, the total elapsed time from the start of the first job on machine 1 to the completion of the last job on machine 2.)
8. **Explain the steps of Johnson's algorithm.** (1. Find the **smallest** processing time on M₁ and M₂. 2. If it is on M₁, write that job on the left (first); if on M₂, on the right (last). 3. Cross the assigned job and repeat till all jobs are assigned. 4. Find T and the idle times from the in–out table.)
9. **State the condition for applying Johnson's rule to three machines.** (**$\min A_i\ge\max B_i$** or $\min C_i\ge\max B_i$; then form imaginary machines G = A + B, H = B + C.)
10. **What is a queue?** (A **waiting line** of customers (people, jobs, objects) waiting for service when the facility is busy.)
11. **Define queuing theory.** (The **mathematical study of the formation, function and congestion of waiting lines (queues)**; it balances the cost of service against the cost of waiting.)
12. **Describe the various elements of a queue.** (**Customers** and server; arrival source/population, arrival rate λ, queue size (capacity), queue discipline, service mechanism (rate μ, channels), customer behaviour.)
13. **Define arrival rate and service rate.** (**Arrival rate λ:** average number of customers arriving per unit time. Service rate μ: average number served per unit time. Both in the same units.)
14. **What is a single-channel queuing model?** (A system with **one server**, e.g. M/M/1; multi-channel has several servers.)
15. **Explain Kendall's notation and the terms used.** (**(a/b/c) : (d/e/f)** → a = arrival distribution, b = service-time distribution, c = number of servers, d = system capacity, e = size of calling source, f = queue discipline; e.g. (M/M/1):(∞/∞/FIFO), M = Markovian (Poisson arrivals, exponential service).)
16. **Write the assumptions made in queuing theory / M/M/1 model.** (**Poisson arrivals** (λ), exponential service (μ), single server, FIFO, infinite population and capacity, μ > λ (steady state).)
17. **Define traffic intensity.** (**Utilisation factor $\rho=\lambda/\mu$**; always $\rho<1$, i.e. μ > λ, otherwise the queue grows without limit and queuing theory fails.)
18. **Define queue discipline.** (The **order in which customers are selected** from the queue: FIFO (first in first out), LIFO (last in first out), SIRO (service in random order), priority.)
19. **Define balking, reneging, jockeying, priorities.** (**Balking:** not joining a long queue. Reneging: leaving after waiting too long. Jockeying: switching to a shorter queue. Priorities: some customers served first regardless of arrival order.)
20. **Deterministic vs probabilistic queuing model.** (**Deterministic:** arrivals at regular intervals and constant, known service time. Probabilistic: arrival and service times are random (probability distributions).)
21. **What is the birth and death process?** (A queuing model where an **arrival = birth** and a departure = death; arrival rate $\lambda_n$ and service rate $\mu_n$ may depend on the number n in the system.)
22. **Write the M/M/1 formulas.** ($\rho=\frac{\lambda}{\mu}$, $L_q=\dfrac{\lambda^2}{\mu(\mu-\lambda)}$, $L_s=\dfrac{\lambda}{\mu-\lambda}$, $W_Q=\dfrac{\lambda}{\mu(\mu-\lambda)}$, $W_s=\dfrac{1}{\mu-\lambda}$, $P_0=1-\frac{\lambda}{\mu}$, $P_n=\left(\frac{\lambda}{\mu}\right)^n\left(1-\frac{\lambda}{\mu}\right)$.)
23. **What is SIRO?** (**Service In Random Order.** The next customer is picked at random from the queue, not by arrival order. Ex: people rushing into a bus. $L_s, L_q, W_s, W_Q$ are the same as FIFO.)
24. **What is "no passing" rule?** (All jobs go through the machines in the **same order**, no job overtakes another.)
25. **Write the formula for idle time of machines.** (First machine A = **T − time the last job finishes on A**. Other machines = T − total processing time on that machine.)
26. **Define steady state and transient state.** (Transient: the behaviour of the system **depends on time**. Steady: it becomes independent of time, needs $\lambda<\mu$.)
27. **What is probability that a customer has to wait in M/M/1?** (He waits if the server is busy. $P(\text{wait})=1-P_0=\rho=\lambda/\mu$.)
28. **What are M/M/1, M/M/C?** (M/M/1: Poisson arrival, exponential service, **one server**. M/M/C: same but C servers.)
29. **Differentiate finite and infinite population.** (Infinite: arrivals do not change the arrival rate. Ex: bank. Finite: **limited customers**. Ex: 5 machines looked after by one mechanic.)
30. **Which distributions are used in M/M/1?** (Number of arrivals follows **Poisson**. Service time follows **exponential**.)

### Important questions (Unit 5)

1. n jobs × 2 machines, Johnson's rule (imp)
2. n jobs × 3 machines (imp)
3. 2 jobs × m machines, graphical method
4. M/M/1 queue problems (imp)
5. Birth-death process, finite queue
6. Theory: assumptions and objectives of sequencing; components of a queue; assumptions of M/M/1; birth-death process; compare sequencing and queuing models

### Points to remember (Unit 5)

- Johnson: a minimum on **M₁ → left (front)**, on **M₂ → right (back)**.
- For 3 machines, **write the condition check** before forming G and H.
- In the in–out table, a job starts on the next machine at **max(its own out-time, that machine's previous out-time)**.
- Queuing: convert λ and μ to the **same time unit** first; queue length uses **$L_q$**, not $L_s$.

### Question bank answers (Unit 5)

| No. | Problem | Answer |
|---|---|---|
| 1 | 6 jobs × 3 machines (A–F) | Condition **not satisfied** (min M1 6 < max M2 14; min M3 8 < 14); best by trial **A-C-D-F-B-E, T = 94** |
| 2 | Done above | **4-5-2-6-1-3, T = 53** |
| 3 | Bank λ = 30, μ = 45 | $P_0$ = **1/3**, $P_8$ = **0.013**, $L_s$ = **2** |
| 4 | 7 jobs, order B-A-C | Condition **not satisfied**; minimum **T = 68 hrs** |
| 5 | Store, 8 per 5 min | $L_s$ **4**, $L_q$ **3.2**, $W_s$ **2.5 min**, $W_Q$ **2 min** |
| 6 | 9 tasks × 2 machines | **A-C-I-B-H-F-D-G-E, T = 61 hrs** |
| 7 | TV repairman (μ = 2/hr, λ = 10/8 hr) | Idle **3 hrs/day**; $L_q$ ≈ **1.04 sets** |
| 8 | Salesmen max | **135** |
| 9 | J1(5,2), J2(3,6), J3(8,4), J4(6,3) | **2-3-4-1, T = 24**; idle A = 2, B = 9 |
| 10 | 5 jobs × 3 machines | **Cannot be reduced** (min M1 3 < max M2 6; min M3 2 < 6); best by trial T = 31 (1-3-4-5-2) |
| 11 | 2 jobs, same order | B then A, **T = 22 hrs** |
| 12 | λ = 6, μ = 10 | ρ = **0.6**, $P_0$ = **0.4**, $L_s$ = **1.5**, $W_s$ = **0.25 hr** |
| 13 | λ = 8, μ = 12 | $L_s$ = **2**, $L_q$ = **4/3**, $W_s$ = **15 min**, $W_Q$ = **10 min** |
| 14 | λ = 4, μ = 6 | $P_0$ = **1/3**, $P_1$ = **2/9**, $P_2$ = **4/27** |
| 15 | λ = 5, μ = 8 | P(idle) = **3/8**, $L_q$ = **25/24 ≈ 1.04** |
