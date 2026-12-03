# Applied Operations Research (ES301ME) — Exam-Ready Notes

**bold** = must-write keywords · 🔍 = google it for diagram/example · 🧮 = worked numerical · 📝 = remark where teacher's notes and textbook differ

> B.E. CSE Sem-3 (OU-affiliated). Primary source: teacher's notes in `studynotes/AOR/` (Unit-1 study material, Big-M & simplex handwritten notes, U2 Duality theory, U2 PERT & CPM notes); Unit-3/4/5 notes in `2-1/AOR/` used as secondary. Every number below was re-checked with a Python script (exact fractions / linprog / brute force). PYQ answers are my own worked answers, not official keys.

---

## Unit 1 — Introduction to OR & Linear Programming

### Definition of OR
**Def (OR Society of Great Britain):** **Operations Research** is the **application of scientific methods** to complex problems arising in the direction and management of large systems of **men, machines, materials and money** in industry, business, government and defence.
- **ORSA def:** OR is concerned with **scientifically deciding how to best design and operate man–machine systems**, usually under conditions requiring **allocation of scarce resources**. (Also: Morse & Kimball — "scientific method of providing executives with a **quantitative basis for decisions**".)
- **Characteristics (notes):** **decision making**, **inter-disciplinary team approach**, **scientific approach**, **wholistic (system) approach**, **objective approach** (optimal solution).
- **Origin:** pre-WW II (F.W. **Taylor**), **World War II** (military teams, Britain), post-war industry; **OR Society of India 1959**, journal **OPSEARCH 1963**.
- **Phases:** **formulate problem → construct model → solve model → test/validate → establish controls → implement**.

### OR Models
**Def:** An **OR model** is an **idealised (simplified) representation** of a real-life problem or situation.
- By **structure:** **iconic (physical)**, **analogue**; by **abstraction:** **language**, **mathematical/symbolic**; by **function:** **descriptive**, **prescriptive**.
- By **method:** **analytical**, **simulation**, **heuristic**; by **time:** **static**, **dynamic**; by **nature:** **deterministic**, **probabilistic**.
- **Good model:** **simple and coherent**, **few variables**, quick to build, open to new formulations; **principles:** don't over-complicate, don't take a model too literally, deduce carefully.
- **Basic OR models:** **allocation** (LPP, TP, AP), **waiting line (queuing)**, **competitive (game theory)**, **replacement**, **inventory (EOQ)**.

### Scope / Applications of OR
**Def:** OR is applied wherever **limited resources** must be allocated for **best results**.
- **Finance** (budgeting, cash flow), **marketing** (product selection, media, no. of salesmen), **manufacturing** (production scheduling).
- **Facilities planning** (no. of facilities, transport schedule), **maintenance** (crew size), **personnel** (recruitment), **defence**, **projects (PERT/CPM)**.
- **Layman example:** choosing the **shortest route** to college, planning a **monthly budget**, choosing the **shortest queue** at a counter.
- **Advantages:** clear direction for decisions, scientific, objective, computer-compatible. **Disadvantages:** **absence of quantification** of some factors, needs **computers**, **money and time cost**.

### Linear Programming — Introduction
**Def:** **LPP** deals with **optimisation (max or min) of a linear function** of decision variables (**objective function**) subject to a set of **linear equations/inequalities (constraints)**.
- **Components:** **decision variables** (continuous, controllable, non-negative), **objective function**, **constraints** — **supply (≤)**, **demand (≥)**, **equality (=)**.
- **Assumptions:** **proportionality**, **additivity**, **divisibility**, **certainty**.
- **Limitations:** only **linear** relations, **sensitive to data errors**, needs **accurate data**, limited scope (single objective).
- **Canonical form:** Max, **all constraints ≤**, all $x_j\ge0$. **Standard form:** all constraints are **equations** (via slack/surplus), $b_i\ge0$, $x_j\ge0$.

### Formulation of LPP
**Def:** Converting a word problem into the **mathematical model** of an LPP.
1. Identify the **decision variables** ($x_1,x_2,\dots$).
2. Identify the **constraints** and write them as linear (in)equations; add **non-negativity**.
3. Write the **objective function** (profit → **maximise**, cost → **minimise**).
4. Optimise **graphically** (2 variables) or by **simplex**.
(🔍 search: LPP formulation product mix example)

### Graphical Method (2 variables)
**Def:** Method to solve an LPP with **only two decision variables** by plotting constraints and checking the **corner points** of the **feasible region**.
- **Feasible solution:** satisfies all constraints **and** non-negativity; **infeasible solution:** does not satisfy the constraints.
- **Basic solution:** set $n$ variables (of $m+n$) to zero and solve for remaining $m$; **BFS:** basic solution with all basic variables **≥ 0**; **optimum BFS:** BFS that optimises $Z$.
- **Cases:** **unique optimum**, **infinite (multiple) optima**, **unbounded solution**, **no (infeasible) solution**.
- **Advantages:** easy, pictorial, less time; **disadvantage:** limited to **2 variables**.
1. Plot each constraint as an equation using **intercepts** ($x_1=0$, $x_2=0$).
2. Shade the **feasible region** common to all constraints.
3. Find all **corner points**.
4. Evaluate $Z$ at each corner → max/min value = **optimum** (**corner point theorem**).
(🔍 search: graphical method LPP feasible region corner points)

🧮 **PYQ [H10461 Q2a, 2026]:** Max $Z=15x_1+10x_2$; $4x_1+6x_2\le360$, $3x_1\le180$, $5x_2\le200$.
- Lines: $4x_1+6x_2=360$ → (90, 0), (0, 60); $x_1=60$; $x_2=40$.
- $x_1=60$ on line 1: $6x_2=120 \Rightarrow x_2=20$ → (60, 20). $x_2=40$ on line 1: $4x_1=120 \Rightarrow x_1=30$ → (30, 40).

| Corner | $Z=15x_1+10x_2$ |
|---|---|
| O (0, 0) | 0 |
| A (60, 0) | 900 |
| B (60, 20) | **1100** |
| C (30, 40) | 850 |
| D (0, 40) | 400 |

- **Ans:** $x_1=60,\ x_2=20,\ Z_{\max}=1100$ (unique optimum).

### Simplex Method
**Def:** **Iterative procedure** (G.B. **Dantzig, 1947**) that moves from one **basic feasible solution** to a better one, improving $Z$ at each step, until the **optimum** is reached.
- **Slack** (added to ≤), **surplus** (subtracted from ≥), **artificial** (added to ≥ and = to get initial basis).
- **Table notation (teacher):** $C_j$ (objective coefficients), $C_B$ (costs of basic variables), $Y_B$/BV (basic variables), $X_B$ (their values), $Z_j=\sum C_B a_{ij}$, **$\Delta_j = Z_j - C_j$ = net evaluation / index row**.
- **Key column** = most negative $Z_j - C_j$ (**entering vector**); **key row** = minimum **replacement ratio** $X_B/a_{ik}$ over $a_{ik}>0$ (**leaving vector**); **key element** = intersection.
- 📝 Notes once say "largest positive number in the $Z-C_j$ row"; the notes' own algorithm and solved table pick the **most negative $Z_j-C_j$** (e.g. −10). Write "most negative $Z_j-C_j$" (= largest positive $C_j-Z_j$). Notes also print "1974" once — the correct year is **1947**.

**Algorithm (notes):**
1. If Min, convert: **Min Z = −Max(−Z)**; make all $b_i\ge0$ (multiply by −1 if needed).
2. Add **slack/surplus** variables → **standard form**; find **initial BFS** (slacks = basis).
3. Compute $\Delta_j = Z_j - C_j$. If **all $\Delta_j \ge 0$** → current solution **optimal**.
4. Else **entering** = most negative $\Delta_j$ (key column).
5. **Leaving** = minimum positive ratio $X_B/a_{ik}$ (key row); no positive ratio → **unbounded**.
6. Divide key row by key element; make other key-column entries zero (**row operations**); go to 3.
(🔍 search: simplex method table example maximization)

🧮 **PYQ [H26461 Q2, 2026]:** Max $Z=15x_1+10x_2$; $4x_1+6x_2\le360$, $3x_1\le180$, $5x_2\le200$.
- Standard form: $4x_1+6x_2+s_1=360$, $3x_1+s_2=180$, $5x_2+s_3=200$; basis $(s_1,s_2,s_3)=(360,180,200)$, $Z=0$.
- **Table I:** $\Delta_j$: $x_1=-15$, $x_2=-10$ → **$x_1$ enters**. Ratios: $360/4=90$, $180/3=60$, $s_3$: — → **$s_2$ leaves**, key element 3.
- **Table II:** $s_1=120$, $x_1=60$, $s_3=200$, $Z=900$; $\Delta_j$: $x_2=-10$, $s_2=5$ → **$x_2$ enters**.
- Ratios: $s_1$: $120/6=20$, $s_3$: $200/5=40$ → **$s_1$ leaves**, key element 6.
- **Table III:** $x_2=20$, $x_1=60$, $s_3=100$, $Z=1100$; $\Delta_j$: $s_1=5/3$, $s_2=25/9$, rest 0 → all ≥ 0 → **optimal**.
- **Ans:** $x_1=60,\ x_2=20,\ Z_{\max}=1100$ (same as the graphical answer ✓; dual check $360(5/3)+180(25/9)=1100$ ✓).

### Maximisation vs Minimisation — Big-M (Penalty) Method
**Def:** Method for LPPs with **≥ or = constraints**: **artificial variables** are added and given a very large **penalty M** in the objective so they are forced out of the final solution.
- ≤ → **+ slack**; ≥ → **− surplus + artificial**; = → **+ artificial**.
- In the **Max** objective artificial variables get **−M** (a Min problem is first converted to Max by multiplying by −1).
- An artificial variable that **leaves** the basis can be **dropped** from later tables.
- **Artificial variable still in final basis at positive value** → **no feasible solution**.
1. If Min, convert to Max (multiply objective by −1).
2. Make all $b_i \ge 0$.
3. Add **slack/surplus** variables where needed.
4. Add **artificial variables** to ≥ and = constraints; objective gets $-MA_i$.
5. Solve by **simplex**; continue till optimum or unbounded.
6. Check final basis for artificials (infeasible if positive).
(🔍 search: Big M method example)

🧮 **PYQ [E-5648 Q2, 2023]:** Max $Z=3x_1-x_2$; $2x_1+x_2\le2$, $x_1+3x_2\ge3$, $x_2\le4$.
- Equations: $2x_1+x_2+s_1=2$; $x_1+3x_2-s_2+A_1=3$; $x_2+s_3=4$; Max $Z=3x_1-x_2-MA_1$.
- **Table I:** basis $(s_1, A_1, s_3)=(2,3,4)$; $\Delta_j$: $x_1=-M-3$, $x_2=-3M+1$ → **$x_2$ enters** (most negative).
- Ratios $2/1=2$, $3/3=1$, $4/1=4$ → **$A_1$ leaves** (drop its column), key element 3.
- **Table II:** $s_1=1$, $x_2=1$, $s_3=3$, $Z=-1$; $\Delta_j$: $x_1=-10/3$, $s_2=1/3$ → **$x_1$ enters**.
- Ratios $s_1$: $1/(5/3)=3/5$, $x_2$: $1/(1/3)=3$ → **$s_1$ leaves**.
- **Table III:** $x_1=3/5$, $x_2=4/5$, $s_3=16/5$; $\Delta_j$: $s_1=2$, $s_2=1$ → optimal.
- **Ans:** $x_1=3/5,\ x_2=4/5,\ Z_{\max}=9/5-4/5=1$.

### Degeneracy in LPP
**Def:** A BFS is **degenerate** if one or more **basic variables are zero**; it arises from a **tie in the minimum ratio** (or a zero ratio).
- Non-degenerate BFS: exactly **m positive** basic variables.
- Danger: **cycling** (same tables repeat, no improvement).
- Resolve tie: divide rows by key-column element and compare **unit-matrix (slack) columns** in order; or **perturbation** $\varepsilon$.

### Unbounded and Infeasible Solutions
**Def:** **Unbounded** = $Z$ can be increased/decreased **indefinitely**; **infeasible** = **no solution satisfies all constraints**.
- Unbounded in simplex: **no positive replacement ratio** (all key-column entries ≤ 0) → no outgoing variable; graph region **open**.
- Infeasible: **artificial variable positive** in final table; graph has **no common region**.
- **Alternate (infinite) optima:** $\Delta_j = 0$ for a **non-basic** variable in the optimal table.

🧮 **How each is detected (one line each):**
- **Degenerate (PYQ [G-5049/F-13947 Q2]):** Max $4x_1+6x_2+3x_3$ → optimum $x_1=16, x_2=4, x_3=0$, $Z=88$; all three constraints pass through this point → one **basic slack = 0** → degenerate.
- **Unbounded:** Max $x_1+x_2$, $x_1-x_2\le1$ → after $x_1$ enters, $x_2$ has $\Delta=-2$ but column entry $-1$ (no positive ratio) → **unbounded**.
- **Infeasible:** Max $x_1+x_2$, $x_1+x_2\le2$, $x_1+x_2\ge4$ → Big-M ends with **$A_2=2>0$** in basis → **no feasible solution**.

#### 2-mark quick hits
- **Feasible solution?** → Satisfies all constraints and non-negativity restrictions.
- **Basic feasible solution?** → Basic solution with all basic variables ≥ 0 (a corner point).
- **Slack vs surplus?** → Slack: added to ≤ (unused resource); surplus: subtracted from ≥ (excess over minimum).
- **Key element?** → Intersection of key row and key column.
- **Degeneracy?** → Basic variable = 0; due to tie in minimum ratio; may cause cycling.
- **Unbounded solution?** → $Z$ increases indefinitely; no positive replacement ratio.
- **When Big-M?** → When ≥ or = constraints exist (artificial variables needed).
- **When graphical method?** → Only when the LPP has two decision variables.

---

## Unit 2 — Duality & Network Analysis (PERT/CPM)

### Duality — Definition
**Def (notes):** Every LPP (max or min) has an associated **"mirror image" problem** based on the **same data**; the original is the **primal**, the other is the **dual**. There is a **unique dual** for every primal.
- **Main idea:** **reduce the number of constraints** (and iterations) — solve the easier one.
- When primal is solved by simplex, its **dual is solved simultaneously**.
- **Characteristics:** **dual of the dual is primal**; if either has a solution, the other also has one.
- **Advantages:** fewer computations when primal has **many constraints, few variables**; **checks accuracy** of primal; **economic interpretation** (shadow prices) helps future decisions; gives powerful theorems.

**Procedure of formulation (notes):**
1. **Max primal:** convert all constraints to **≤**; (**Min primal:** all to **≥**) — multiply wrong-way constraints by −1.
2. Objective changes **Max ↔ Min**.
3. Primal **RHS constants** become dual **objective coefficients**; primal **objective coefficients** become dual **RHS**.
4. **No. of dual variables = no. of primal constraints**; **no. of dual constraints = no. of primal variables**.
5. Coefficient matrix is **transposed** (rows ↔ columns); constraint signs reverse (≤ ↔ ≥); dual variables ≥ 0 (**unrestricted** for an "=" primal constraint).
(🔍 search: primal to dual conversion example)

🧮 **PYQ [E-5648 Q3a, 2023]:** Min $Z=20x_1+30x_2$; $x_1+2x_2\le20$, $x_1+x_2\le12$, $5x_1+x_2\le4$.
- Min primal → all **≥**: $-x_1-2x_2\ge-20$, $-x_1-x_2\ge-12$, $-5x_1-x_2\ge-4$.
- Dual variables $y_1,y_2,y_3$ (3 constraints → 3 variables; 2 variables → 2 dual constraints).
- **Dual:** Max $W=-20y_1-12y_2-4y_3$
  - $-y_1-y_2-5y_3\le20$
  - $-2y_1-y_2-y_3\le30$
  - $y_1,y_2,y_3\ge0$.
- Check: primal optimum $x_1=x_2=0$, $Z=0$; dual optimum $y=0$, $W=0$ → $Z^*=W^*$ ✓.
- With an "=" constraint (e.g. [F-13648 Q3a]: $x_1-x_2+3x_3=4$) the matching dual variable is **unrestricted in sign**.

### Relationship between Primal and Dual Solutions
**Def:** Primal and dual are **two sides of the same coin** — the optimal table of one gives the solution of the other.
- **Weak duality:** $Z_{\max}(\text{primal}) \le W_{\min}(\text{dual})$; **strong (fundamental) duality:** finite optimum for one → **$Z^*=W^*$**.
- **Existence theorem:** primal **unbounded** → dual **infeasible**; **complementary slackness:** primal variable $>0$ → dual constraint is equality (and slack constraint → dual variable 0).
- Dual values = **$\Delta_j$ of slack columns** in the final primal table = **shadow prices** (simplex PYQ above: $y_1=5/3$, $y_2=25/9$, $y_3=0$).

### Dual Simplex Method
**Def:** Simplex variant that starts from a solution that is **optimal but infeasible** (some $X_B<0$) and moves to **feasibility**, **without artificial variables**.
1. Convert to **Max**; convert all ≥ to **≤** (multiply by −1); add slacks.
2. Initial table must satisfy **optimality**: all $\Delta_j = Z_j - C_j \ge 0$.
3. If all $X_B \ge 0$ → **optimal & feasible**, stop.
4. **Leaving variable (key row)** = row with **most negative $X_B$**.
5. **Entering variable (key column)** = min $\left|\dfrac{Z_j - C_j}{a_{rj}}\right|$ over $a_{rj} < 0$; if no $a_{rj}<0$ → **no feasible solution**.
6. Pivot by row operations; go to 3.
- **Simplex vs dual simplex:** simplex: feasible → optimal, **entering chosen first**; dual simplex: optimal → feasible, **leaving chosen first**.
(🔍 search: dual simplex method example)

🧮 **PYQ [H10461 Q3, 2026]:** Max $Z=-2x_1-3x_2$; $x_1+x_2\ge5$, $x_1+2x_2\ge0$.
- ≤ form: $-x_1-x_2+s_1=-5$, $-x_1-2x_2+s_2=0$; basis $(s_1,s_2)=(-5,0)$.
- $\Delta_j$: $x_1=2$, $x_2=3$ (all ≥ 0 → optimal but infeasible).
- Most negative $X_B=-5$ → **$s_1$ leaves**. Ratios $|2/-1|=2$, $|3/-1|=3$ → **$x_1$ enters**.
- New table: $x_1=5$, $s_2=5$ (all ≥ 0); $\Delta_j$: $x_2=1$, $s_1=2$ → optimal.
- **Ans:** $x_1=5,\ x_2=0,\ Z_{\max}=-10$.
- Two-iteration practice: [F-13725 Q3b] Min $3x_1+x_2$ → $s_2$ leaves ($x_2$ enters), then $s_1$ leaves ($s_2$ enters) → $x_1=0, x_2=1$, $Z=1$.

### Network Analysis — Basics
**Def:** **Network analysis** represents the activities of a project and their relationships as a **network** for **planning, scheduling and control**.
- **Project:** planned undertaking with **definite beginning and end** to achieve an objective within time, cost and resources.
- **Planning** (activities, times, sequence), **scheduling** (start/finish times), **control** (compare actual vs plan, correct).
- **Activity** (consumes time/resources), **event** (start/finish point, no time), **predecessor/successor**, **path**, **dummy** (zero time, shows dependency).
- **Critical path** = **longest-duration path** → gives the **shortest possible project completion time**; **critical activity** has **zero total float**.
(🔍 search: network diagram dummy activity Fulkerson rule)

### CPM (Critical Path Method)
**Def (notes):** **Primarily deterministic** technique (one time estimate) for planning, scheduling and controlling projects; finds the **critical path**, project time, **floats**, and supports **time–cost analysis (crashing)**.
- **ES**, **EF = ES + t**, **LF**, **LS = LF − t**; **forward pass** takes **maximum** at merges, **backward pass** takes **minimum** at bursts.
- **Total float** $TF = LS - ES = LF - EF$; **free float** $FF = E_j - E_i - t_{ij}$; **independent float** $IF = \max[0,\ E_j - L_i - t_{ij}]$.
- **Event slack** = latest event time − earliest event time (zero → critical event).
1. List activities, durations and precedence; draw the **network**.
2. **Forward pass** → ES, EF and project time.
3. **Backward pass** → LF, LS.
4. Compute **floats**; activities with **TF = 0** are critical.
5. Trace the **critical path**; crash if required.

🧮 **Example (own):** A(1-2, 3), B(1-3, 4), C(2-4, 6), D(3-4, 2), E(3-5, 5), F(4-5, 4) days.
- **Forward:** $E_1=0$, $E_2=3$, $E_3=4$, $E_4=\max(3+6,\,4+2)=9$, $E_5=\max(9+4,\,4+5)=13$.
- **Backward:** $L_5=13$, $L_4=9$, $L_3=\min(9-2,\,13-5)=7$, $L_2=3$, $L_1=0$.

| Act | ES | EF | LS | LF | TF | FF | IF |
|---|---|---|---|---|---|---|---|
| A | 0 | 3 | 0 | 3 | 0 | 0 | 0 |
| B | 0 | 4 | 3 | 7 | 3 | 0 | 0 |
| C | 3 | 9 | 3 | 9 | 0 | 0 | 0 |
| D | 4 | 6 | 7 | 9 | 3 | 3 | 0 |
| E | 4 | 9 | 8 | 13 | 4 | 4 | 1 |
| F | 9 | 13 | 9 | 13 | 0 | 0 | 0 |

- **Ans:** critical path **A–C–F (1-2-4-5)**, project duration **13 days**.

### PERT (Programme Evaluation and Review Technique)
**Def (notes):** **Probabilistic** network technique for **new, non-repetitive, research-oriented** projects, using **three time estimates** per activity.
- $t_o$ **optimistic**, $t_m$ **most likely** (weight 4), $t_p$ **pessimistic**.
- $t_e = \dfrac{t_o + 4t_m + t_p}{6}$; $\sigma = \dfrac{t_p - t_o}{6}$; variance $\sigma^2 = \left(\dfrac{t_p - t_o}{6}\right)^2$.
- $T_E = \sum t_e$ (critical path); $\sigma_p = \sqrt{\sum \sigma^2_{\text{critical}}}$; $Z = \dfrac{T_S - T_E}{\sigma_p}$ → normal table.
- **Limitations:** subjective estimates, complex networks, approximate probabilities.

| Basis | PERT | CPM |
|---|---|---|
| Nature | Probabilistic | Primarily deterministic |
| Time estimates | Three ($t_o$, $t_m$, $t_p$) | One |
| Projects | New, non-repetitive, R&D | Well-defined, predictable |
| Emphasis | Time & probability of completion | Critical path, control, time–cost trade-off |
| Crashing | Not its main focus | Important application |

🧮 **Example (own):** critical path A–C–F with $(t_o,t_m,t_p)$: A(1,3,5), C(3,6,9), F(2,4,6). Probability of finishing in 15 days?
- $t_e$: A $=(1+12+5)/6=3$, C $=(3+24+9)/6=6$, F $=(2+16+6)/6=4$ → $T_E=13$.
- $\sigma^2$: A $=(4/6)^2=0.444$, C $=(6/6)^2=1$, F $=0.444$ → $\sum=1.889$, $\sigma_p=1.374$.
- $Z=(15-13)/1.374=1.46$ → from normal table $P\approx0.927$.
- **Ans:** about **92.7 %** chance of completing in 15 days.

### Cost Analysis & Crashing the Network
**Def (notes):** **Crashing** = reducing project time by shortening one or more **critical** activities using **extra resources**, with the **least possible increase in cost**.
- **Direct cost** (labour, material, overtime) **rises** when time is cut; **indirect cost** (supervision, rent, overheads) **falls**; **total cost = direct + indirect**; **optimum duration** = minimum total cost.
- **Normal time/cost** (NT, NC), **crash time/cost** (CT, CC); **cost slope** $= \dfrac{CC - NC}{NT - CT}$ (extra direct cost per unit time saved).
- **Rules:** crash only **critical** activities, never **below crash time**, recompute critical path after each step, crash **all parallel critical paths** together.
1. Draw network with **normal times and costs**; find critical path and normal duration.
2. Compute **cost slope** of each crashable activity.
3. Crash the critical activity with the **lowest cost slope** (not below CT).
4. Recompute paths; if several are critical, crash a **common** activity or one on **each** path.
5. Find revised direct, indirect and **total cost**; stop when total cost starts **rising** or no crashing possible.
(🔍 search: project crashing time cost trade off example)

🧮 **Example (own):** paths A–C and B–D. NT/CT (days) and slope (₹/day): A 4/2, 100; C 5/3, 150; B 3/2, 80; D 4/3, 60. Normal direct cost ₹2000; indirect ₹200/day.
- Normal: A–C = 9 (critical), B–D = 7 → total $=2000+9(200)=₹3800$.
- Crash **A** (lowest slope on critical path, ₹100 < ₹200 saved) by 1 → 8 days: $2000+100+8(200)=₹3700$.
- Crash **A** again → 7 days; now **both paths critical**: $2000+200+7(200)=₹3600$.
- Next day needs C + D together = $150+60=₹210 > ₹200$ saved → 6 days costs ₹3610 → **stop**.
- **Ans:** optimum duration **7 days**, minimum total cost **₹3600**.

#### 2-mark quick hits
- **Dual of dual?** → Primal.
- **Shadow price?** → Value of a dual variable = worth of one extra unit of a resource.
- **Duality theorem?** → If either problem has a finite optimum, both do and $Z^*=W^*$.
- **Advantage of dual simplex?** → No artificial variables needed for ≥ constraints.
- **Critical path?** → Longest path; zero total float; gives project duration.
- **Total float?** → $LS-ES$ = max delay without delaying the project.
- **Event slack?** → Latest event time − earliest event time.
- **Cost slope?** → $(CC-NC)/(NT-CT)$; extra cost per unit time saved.

---

## Unit 3 — Transportation & Assignment Problems

### Transportation Problem (TP)
**Def:** Special type of LPP to find the **most economical way** of distributing a product from **m sources** to **n destinations**, satisfying **supply and demand**, at **minimum total cost** (or maximum profit).
- Min $Z = \sum\sum c_{ij}x_{ij}$, s.t. $\sum_j x_{ij} = a_i$ (**supply**), $\sum_i x_{ij} = b_j$ (**demand**), $x_{ij}\ge0$.
- **Standardise:** maximisation TP → **equivalent cost matrix** (subtract every profit from the **highest** profit, or multiply by −1).
- **Balanced** if total supply = total demand; **non-degenerate** if allocations = **m + n − 1**; else **degenerate** → put **ε** in an independent least-cost cell.
- **Procedure (notes):** formulate → standardise → balance → **IBFS** (NWC/LCM/VAM) → test degeneracy → **optimality test** (stepping stone / **MODI**) → improve.

### IBFS — North-West Corner Method (NWCM)
**Def:** Simple allocation starting from the **top-left (north-west) cell**, **ignoring costs**.
1. Formulate, standardise and balance the TP.
2. Allocate $\min(\text{supply}, \text{demand})$ at the **north-west corner** cell.
3. Strike off the exhausted row/column; move right or down; repeat till all are exhausted.
4. Total cost = $\sum$ (allocation × unit cost).

### IBFS — Least Cost Method (LCM / Matrix Minima)
**Def:** Allocation is made first in the **cell with least cost** among all cells.
1. Formulate, standardise and balance the TP.
2. Allocate $\min(\text{supply}, \text{demand})$ in the **least-cost cell** (tie → larger allocation).
3. Strike off exhausted row/column; repeat with remaining cells.
4. Total cost = $\sum$ (allocation × unit cost).

### IBFS — Vogel's Approximation Method (VAM)
**Def:** **Heuristic penalty method**; penalty = extra cost if the least-cost cell is missed; gives an IBFS **very close to (often equal to) the optimum**.
1. Formulate, standardise, balance.
2. **Penalty** of each row/column = **difference of the two smallest costs**.
3. Select the row/column with the **highest penalty**.
4. Allocate maximum possible in its **least-cost cell**.
5. Delete the exhausted row/column; adjust supply/demand.
6. Recompute penalties and repeat; total cost = $\sum$ allocation × cost.
(🔍 search: VAM transportation problem example)

🧮 **PYQ [H26461 Q4, 2026] — all three IBFS methods:**

| | D1 | D2 | D3 | D4 | Supply |
|---|---|---|---|---|---|
| S1 | 3 | 1 | 7 | 4 | 300 |
| S2 | 2 | 6 | 5 | 9 | 400 |
| S3 | 8 | 3 | 3 | 2 | 500 |
| Demand | 250 | 350 | 400 | 200 | 1200 |

- Balanced (1200 = 1200); $m+n-1 = 6$.
- **NWC:** (1,1)=250, (1,2)=50, (2,2)=300, (2,3)=100, (3,3)=300, (3,4)=200 → cost **4400**.
- **LCM:** (1,2)=300 [1], (2,1)=250 [2], (3,4)=200 [2], (3,3)=300 [3], (2,3)=100 [5], (2,2)=50 [6] → cost **2900**.
- **VAM R1:** row pen 2, **3**, 1; col pen 1, 2, 2, 2 → S2 → (2,1)=250 (D1 done).
- **VAM R2:** row pen **3**, 1, 1; col pen 2, 2, 2 → S1 → (1,2)=300 (S1 done).
- **VAM R3:** row pen 1, 1; col pen D2=3, D3=2, **D4=7** → (3,4)=200 (D4 done).
- **VAM R4:** row pen 1, 0; col pen **D2=3**, D3=2 → (3,2)=50 (D2 done); then D3: (2,3)=150, (3,3)=250.
- **VAM cost** $=2(250)+1(300)+5(150)+3(50)+3(250)+2(200)=$ **2850**.
- **Ans:** NWC 4400 > LCM 2900 > **VAM 2850**; 6 allocations = $m+n-1$ → non-degenerate.

### Optimal Solution — MODI (u-v) Method
**Def:** **Modified Distribution method** — based on primal–dual properties; a faster, modified form of the **stepping stone method** (A. Charnes), using **shadow prices** $u_i$, $v_j$.
1. Obtain IBFS (NWC/LCM/VAM); check **m + n − 1** allocations (else add ε).
2. **Shadow prices:** for occupied cells $u_i + v_j = c_{ij}$, taking $u_1 = 0$.
3. **Opportunity cost** of unoccupied cells: $\Delta_{ij} = c_{ij} - (u_i + v_j)$.
4. All $\Delta_{ij} \ge 0$ → **optimal** (minimisation); some $\Delta_{ij}=0$ → **alternate (multiple) optimum**.
5. Else pick the **most negative $\Delta_{ij}$**; form a **closed loop** (+, −, +, −) through occupied cells; shift $\theta$ = least allocation in "−" cells.
6. Repeat steps 2–5; compute final cost (profit for a max TP).
(🔍 search: MODI method closed loop transportation)

🧮 **MODI on the VAM solution above** (occupied (1,2), (2,1), (2,3), (3,2), (3,3), (3,4)):
- $u_1=0$ → (1,2): $v_2=1$. (3,2): $u_3=3-1=2$ → (3,3): $v_3=1$; (3,4): $v_4=0$.
- (2,3): $u_2=5-1=4$ → (2,1): $v_1=2-4=-2$.
- $\Delta_{11}=3-(0-2)=5$, $\Delta_{13}=7-1=6$, $\Delta_{14}=4-0=4$, $\Delta_{22}=6-5=1$, $\Delta_{24}=9-4=5$, $\Delta_{31}=8-0=8$.
- **Ans:** all $\Delta_{ij}>0$ → **optimal**, unique; **minimum cost ₹2850**. (On the NWC solution, $\Delta_{21}=-6$ → not optimal.)

### Unbalanced Transportation Problem
**Def:** Total supply ≠ total demand.
- Supply > demand → add **dummy destination (column)**; demand > supply → add **dummy source (row)**; dummy costs **zero**.
- **Prohibited route** (e.g. [H10461 Q4b] warehouse 4 → plant 4) → cost **M** (very large).
- 🧮 **One line [E-5648 Q4]:** supply 22+15+8 = 45, demand 7+12+17+9 = 45 → balanced; if supply were 50, add a dummy column with demand 5 and cost 0.

### Assignment Problem — Hungarian Method
**Def:** Special case of TP: assign **n jobs to n workers (one-to-one)** at **minimum cost** (or maximum profit); every supply and demand = 1 (**completely degenerate TP**).
1. **Standardise** (minimisation) and **balance** (square matrix).
2. **Opportunity cost table:** row reduction (subtract row minimum), then column reduction.
3. **Make assignments:** row with a single zero → box it, cross other zeros in its column; then do the same column-wise.
4. **Optimality:** no. of assignments = n → **optimal**.
5. Else draw the **minimum number of lines** covering all zeros.
6. **Revise:** subtract the smallest uncovered element from uncovered cells, **add it at intersections**; repeat from 3.
- 📝 Notes assign first, then draw lines; textbooks often draw lines first — the test is the same (**lines = n ⇔ n assignments possible**).
(🔍 search: Hungarian method assignment problem example)

🧮 **PYQ [H26461 Q5, 2026] (processing time, minimise):** Jobs 1–5 × operators 1–5: (10,12,15,12,8), (7,16,14,14,11), (13,14,7,9,9), (12,10,11,13,10), (8,13,15,11,15).
- Row minima 8, 7, 7, 10, 8 → (2,4,7,4,0), (0,9,7,7,4), (6,7,0,2,2), (2,0,1,3,0), (0,5,7,3,7).
- Column reduction (col 4 min 2) → (2,4,7,2,0), (0,9,7,5,4), (6,7,0,0,2), (2,0,1,1,0), (0,5,7,1,7).
- Assign: J2–Op1, J1–Op5, J4–Op2, J3–Op3; J5 gets none → only 4 → 4 lines (rows 1, 3, 4; column 1).
- Smallest uncovered = **1** → (3,4,7,2,0), (0,8,6,4,3), (7,7,0,0,2), (3,0,1,1,0), (0,4,6,0,6).
- Assign: J2–Op1, J5–Op4, J3–Op3, J1–Op5, J4–Op2 → 5 = n → optimal.
- **Ans:** 1→5, 2→1, 3→3, 4→2, 5→4; **minimum time = 8 + 7 + 7 + 10 + 11 = 43 hrs**.

### Maximisation & Unbalanced Assignment
**Def:** Variants converted to a **square minimisation** matrix before applying the Hungarian method.
- **Maximisation:** subtract every element from the **largest element** (or multiply by −1).
- **Unbalanced** (rows ≠ columns): add **dummy row/column** with **zero cost** to make it square.
- **Restrictions:** forbidden assignment → cost **M (∞)**.

🧮 **PYQ [H10461 Q4a, 2026] (maximise runs):** batsmen A–E × positions III–VII: A (40,40,35,25,50), B (42,30,16,25,27), C (50,48,40,60,50), D (20,19,20,18,25), E (58,60,59,55,53).
- Loss matrix = 60 − runs: A (20,20,25,35,10), B (18,30,44,35,33), C (10,12,20,0,10), D (40,41,40,42,35), E (2,0,1,5,7).
- Row reduction (10, 18, 0, 35, 0) → A (10,10,15,25,0), B (0,12,26,17,15), C (10,12,20,0,10), D (5,6,5,7,0), E (2,0,1,5,7).
- Column reduction (col V min 1) → A (10,10,14,25,0), B (0,12,25,17,15), C (10,12,19,0,10), D (5,6,4,7,0), E (2,0,0,5,7).
- Only 4 lines (rows B, C, E; column VII) → smallest uncovered **4** → A (6,6,10,21,0), B (0,12,25,17,19), C (10,12,19,0,14), D (1,2,0,3,0), E (2,0,0,5,11).
- Assign: A–VII, B–III, C–VI, D–V, E–IV → 5 = n.
- **Ans:** runs $=50+42+60+20+60=$ **232** (maximum).

### Travelling Salesman Problem (TSP)
**Def:** A salesman must visit **each city exactly once** and **return to the starting city** at **minimum total distance/cost** — a special assignment problem.
- Put $c_{ii}=\infty$ (or "–") — no travel from a city to itself; solve by **Hungarian method**.
- Solution must be **one complete tour**; if the assignment gives **sub-tours**, move to the **next smallest element(s)** to break them.
- Number of possible tours = $(n-1)!$.
(🔍 search: travelling salesman problem Hungarian method example)

🧮 **PYQ [E-5648 Q6, 2023] (6 cities):** rows A–F: A (–,5,12,6,4,8), B (6,–,10,5,4,3), C (8,7,–,6,3,11), D (5,4,11,–,5,8), E (5,2,7,8,–,4), F (6,3,11,5,4,–).
- Row minima 4, 3, 3, 4, 2, 3; then column minima (cols A, C, D) 1, 5, 2 → 6 lines = n.
- Assignment: A→D, D→A, B→F, F→B, C→E, E→C (cost 27) → **three sub-tours** → not a valid route.
- Break sub-tours using next smallest elements → tour **A→B→F→E→C→D→A**.
- **Ans:** $5+3+4+7+6+5=$ **30** (minimum; alternate optimal tours exist, e.g. A→E→C→D→B→F→A = 30 — checked against all 120 tours).

#### 2-mark quick hits
- **Balanced TP?** → Total supply = total demand.
- **How to balance TP?** → Add dummy row/column with zero cost.
- **Degeneracy in TP & cure?** → Allocations < m + n − 1; put ε in an independent least-cost cell.
- **Multiple optimum in TP?** → Some unoccupied cell has $\Delta_{ij}=0$ in the optimal table.
- **Best IBFS method?** → VAM (penalty method, near-optimal).
- **Unbalanced AP & balancing?** → Rows ≠ columns; add dummy row/column of zeros.
- **Unbalanced TP vs AP?** → TP: dummy absorbs quantity gap; AP: dummy only makes matrix square (each = 1).
- **TSP vs AP?** → TSP adds the no-sub-tour, return-to-start condition.

---

## Unit 4 — Replacement Models & Game Theory

### Replacement — Introduction
**Def:** Determining the **best time to replace** equipment (due to wear and tear, accidents, scientific advance) so that **average cost is minimum**.
- **Why:** **rising maintenance/running cost**, **sudden failure**, **obsolescence**, falling efficiency.
- **Types of replacement models:** (i) items that **deteriorate gradually** — money value **constant**; (ii) money value **changes** at a constant rate; (iii) items that **fail suddenly** — **individual** and **group** replacement.
- **Terms:** **capital cost C**, **scrap/resale (salvage) value S**, **running/maintenance cost R**.

### Replacement — Running Cost Increases, Money Value Constant
**Def:** Replace the machine at the age $n$ at which the **average annual cost $A(n)$ is minimum**.
- $A(n) = \dfrac{C - S_n + \sum_{t=1}^{n} R_t}{n}$.
- **Rule:** replace at end of year $n$ when **$R_{n+1} > A(n)$** (and $R_n < A(n-1)$).
1. Tabulate year, $R_t$, cumulative $\sum R_t$, $C - S_n$.
2. Total cost $= C - S_n + \sum R_t$.
3. Divide by $n$ → $A(n)$.
4. Minimum $A(n)$ → **replacement age**.

🧮 **PYQ [H10461 Q5a, 2026]:** $C$ = ₹8000; $R$ = 800, 1200, 1700, 2000, 2600, 3500; $S$ = 3500, 2000, 1100, 600, 600, 400.

| n | ΣR | C − S | Total | A(n) |
|---|---|---|---|---|
| 1 | 800 | 4500 | 5300 | 5300 |
| 2 | 2000 | 6000 | 8000 | 4000 |
| 3 | 3700 | 6900 | 10600 | 3533.3 |
| 4 | 5700 | 7400 | 13100 | 3275 |
| 5 | 8300 | 7400 | 15700 | **3140** |
| 6 | 11800 | 7600 | 19400 | 3233.3 |

- **Ans:** **replace at the end of the 5th year** (check $R_6=3500 > 3140$).

### Replacement — Money Value Changes (Constant Rate)
**Def:** When money carries interest $r$, costs in different years are compared by their **present worth (discounting)**.
- **Present worth factor** $v = \dfrac{1}{1+r}$; ₹1 now grows to $(1+r)^n$ (10 %, 2 yrs → **₹1.21**); ₹1 due after $n$ years is worth $v^n$ now.
- $W(n) = \dfrac{C + \sum_{t=1}^{n} R_t v^{t-1}}{\sum_{t=1}^{n} v^{t-1}}$ (weighted average annual cost).
- **Rule:** replace when **$R_n < W(n-1)$ and $R_{n+1} > W(n)$** (i.e. $W(n)$ minimum).

🧮 **Example (own):** $C$ = ₹3000, $R$ = 500, 600, 800, 1000, 1300, 1600; $v=0.9$.

| n | $v^{n-1}$ | $R_nv^{n-1}$ | $C+\sum R v^{t-1}$ | $\sum v^{t-1}$ | W(n) |
|---|---|---|---|---|---|
| 1 | 1 | 500 | 3500 | 1 | 3500 |
| 2 | 0.9 | 540 | 4040 | 1.9 | 2126.3 |
| 3 | 0.81 | 648 | 4688 | 2.71 | 1729.9 |
| 4 | 0.729 | 729 | 5417 | 3.439 | 1575.2 |
| 5 | 0.6561 | 852.9 | 6269.9 | 4.0951 | **1531.1** |
| 6 | 0.5905 | 944.8 | 7214.7 | 4.6856 | 1539.8 |

- **Ans:** **replace after 5 years** ($R_5=1300<W_4=1575.2$ and $R_6=1600>W_5=1531.1$).

### Individual vs Group Replacement (Sudden Failure)
**Def:** For items that **fail suddenly** (bulbs, resistors): **individual** = replace each item **as and when it fails**; **group** = replace **all items at fixed interval $t$**, failures in between replaced individually.
- Individual cost/period $= \dfrac{N c_i}{\text{mean life}}$, mean life $= \sum t\,p_t$.
- Failures: $N_0=N$, $N_1 = N_0p_1$, $N_2 = N_0p_2 + N_1p_1$, $N_3 = N_0p_3 + N_1p_2 + N_2p_1$, …
- Group cost/period $= \dfrac{N c_g + c_i \sum_{k=1}^{t} N_k}{t}$; group-replace at the $t$ with **minimum average cost**, if it is **less than the individual cost**.
- **Group is better** because bulk replacement is cheaper per unit and failures are prevented.
(🔍 search: group replacement policy resistors example)

🧮 **PYQ [G-5049 Q6, 2025 = F-13947 Q6, 2024]:** 9000 resistors; individual ₹2, group ₹0.45 each; $p_1..p_6$ = 0.03, 0.07, 0.20, 0.40, 0.15, 0.15.
- Mean life $=1(.03)+2(.07)+3(.2)+4(.4)+5(.15)+6(.15)=4.02$ months → individual $=9000\times2/4.02=₹4477.6$/month.
- $N_1=270$; $N_2=9000(.07)+270(.03)=638.1$; $N_3=1800+18.9+19.14=1838.04$.

| t | $\sum N_k$ | Total = 4050 + 2ΣN | Avg/month |
|---|---|---|---|
| 1 | 270 | 4590 | 4590 |
| 2 | 908.1 | 5866.2 | **2933.1** |
| 3 | 2746.14 | 9542.3 | 3180.8 |

- **Ans:** **group replacement every 2 months** (₹2933.1 < ₹4477.6 individual).

### Game Theory — Introduction
**Def:** **Game theory** (competitive strategy model) studies **decision making under competition or conflict** between **players** who choose **strategies**.
- **Two-person zero-sum game:** two players; **gain of one = loss of the other** (sum of payoffs = 0).
- **Pure strategy** (one fixed choice) vs **mixed strategy** (choices with probabilities); **payoff matrix** = gains of row player A.
- **Assumptions:** finite strategies, **rational** players, payoffs **known** to both, choices made **simultaneously**.
- **Applications:** pricing, advertising, bidding, elections, military strategy.

### Maximin–Minimax Principle & Saddle Point
**Def:** A (maximiser) chooses **maximin** = max of **row minima**; B (minimiser) chooses **minimax** = min of **column maxima**.
- **Maximin = minimax** → **saddle point** → **value of game V**; **pure strategies** are optimal (**strictly determined** game).
- **Fair game:** $V = 0$; always maximin ≤ V ≤ minimax.
- **No saddle point** → use **mixed strategies**: **dominance**, **2×2 formula**, **graphical method** (2×n, m×2), or **algebraic/LP** method.

🧮 **PYQ [H10461 Q5b, 2026]:** A rows (10, 5, −2), (6, 7, 3), (4, 8, 4).
- Row minima: −2, 3, **4** → maximin = 4. Column maxima: 10, 8, **4** → minimax = 4.
- Equal → saddle point at (A3, B3).
- **Ans:** A plays strategy 3, B plays strategy 3, **V = 4** (not fair).

### Dominance Principle
**Def (notes):** If all elements of one row (column) are **≤ (≥)** the corresponding elements of another, the **dominated** strategy is deleted to **reduce the payoff matrix**.
- **Rows (A, maximiser):** if row $r$ ≤ row $k$ in every column → delete row $r$ (smaller payoffs).
- **Columns (B, minimiser):** if column $c$ ≥ column $k$ in every row → delete column $c$ (larger payoffs).
- A strategy dominated by an **average of two others** can also be deleted; repeat till a saddle point or a **2×2** game remains.

### Mixed Strategy (2×2 without saddle point)
**Def:** Players choose strategies with **probabilities**; for $\begin{bmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{bmatrix}$ with $D = (a_{11}+a_{22}) - (a_{12}+a_{21})$:
- $p_1 = \dfrac{a_{22}-a_{21}}{D}$, $p_2=1-p_1$ (A).
- $q_1 = \dfrac{a_{22}-a_{12}}{D}$, $q_2=1-q_1$ (B).
- $V = \dfrac{a_{11}a_{22} - a_{12}a_{21}}{D}$.

🧮 **PYQ [H26461 Q6, 2026] (3×5 by dominance):** A rows 1 (2,5,10,7,2), 2 (3,3,6,6,4), 3 (4,4,8,12,1).
- Maximin 3 ≠ minimax 4 → **no saddle point**.
- Columns 2 (5,3,4), 3 (10,6,8), 4 (7,6,12) are each **≥ column 1** (2,3,4) → delete them. Left: columns 1, 5.
- Rows now 1 (2,2), 2 (3,4), 3 (4,1): row 1 ≤ row 2 → delete row 1.
- 2×2: $\begin{bmatrix}3&4\\4&1\end{bmatrix}$, $D=(3+1)-(4+4)=-4$.
- $p_2=(1-4)/(-4)=3/4$, $p_3=1/4$; $q_1=(1-4)/(-4)=3/4$, $q_5=1/4$.
- $V=(3-16)/(-4)=13/4$. Check: $3(3/4)+4(1/4)=3.25$ ✓.
- **Ans:** A $(0,\tfrac34,\tfrac14)$, B $(\tfrac34,0,0,0,\tfrac14)$, **V = 13/4 = 3.25**.

### Graphical Method for 2×n and m×2 Games
**Def:** Used when one player has **only two strategies**.
1. Reduce by **dominance** first; check for a saddle point.
2. **2×n:** A plays $p$, $1-p$; plot B's lines $E_j = a_{1j}p + a_{2j}(1-p)$ between axes $p=0$ and $p=1$.
3. A picks the **highest point of the lower envelope** (maximin point).
4. **m×2:** plot A's lines; B picks the **lowest point of the upper envelope** (minimax point).
5. The two lines through that point form a **2×2 sub-game** → solve by formula.
(🔍 search: graphical method 2xn game theory lower envelope)

🧮 **Example (own, 2×4):** A1 (2, 2, 3, −2), A2 (4, 3, 2, 6). Maximin 2 ≠ minimax 3 → no saddle point.
- Column 1 (2,4) ≥ column 2 (2,3) → delete column 1.
- Lines ($p$ = prob. of A1): B2: $3-p$; B3: $2+p$; B4: $6-8p$.
- Lower envelope is highest where **B3 and B4** meet: $2+p=6-8p \Rightarrow p=4/9$, value $22/9$ (B2 there $=23/9$, above ✓).
- Sub-game $\begin{bmatrix}3&-2\\2&6\end{bmatrix}$: $D=9$, $q_3=8/9$, $q_4=1/9$.
- **Ans:** A $(\tfrac49,\tfrac59)$, B $(0,0,\tfrac89,\tfrac19)$, **V = 22/9 ≈ 2.44**.

#### 2-mark quick hits
- **Types of replacement models?** → Gradual deterioration (money value constant / changing) and sudden failure (individual / group).
- **Replace machine when?** → When average annual cost is minimum, i.e. next year's running cost exceeds it.
- **Individual vs group?** → On failure vs all at fixed interval + failures in between.
- **Present worth factor?** → $v = 1/(1+r)$.
- **Zero-sum game?** → Gain of one player equals loss of the other.
- **Saddle point?** → Element that is min of its row and max of its column; maximin = minimax.
- **Fair game?** → Value $V = 0$.
- **No saddle point — how to solve?** → Mixed strategy: dominance, 2×2 formula, graphical or algebraic method.

---

## Unit 5 — Sequencing & Queuing Theory

### Sequencing — Introduction & Assumptions
**Def:** Selecting the **order (sequence)** in which **n jobs** are processed on **m machines** so that the **total elapsed time is minimum**.
- **Total elapsed time T:** from start of the first job to completion of the last job; **idle time:** time a machine waits without work.
- **No passing rule:** all jobs go through machines in the **same order**.
- **Assumptions:** processing times **known & fixed**; a machine does **one job at a time**; **no pre-emption** (a started job is completed); **transfer time negligible**; all jobs available at **time zero**; jobs independent.
- **Classification:** **n jobs × 1 machine**, **n jobs × 2 machines**, **n jobs × 3 machines**, **n jobs × m machines**, **2 jobs × m machines**.

### n Jobs × 2 Machines — Johnson's Algorithm
**Def:** Rule that gives the **optimal sequence** of n jobs on two machines in order A → B.
1. List processing times $A_i$, $B_i$.
2. Find the **smallest time** among all $A_i$ and $B_i$.
3. If it is on **machine A** → place the job **first** (earliest free position).
4. If it is on **machine B** → place the job **last** (latest free position).
5. **Ties:** either order; strike off the placed job and repeat till all are placed.
6. Draw the **in–out table** → total elapsed time and **idle times**.

🧮 **PYQ [H26461 Q7, 2026]:** books 1–7, printing (P) = 20, 90, 80, 20, 120, 15, 65; binding (B) = 25, 60, 75, 30, 90, 35, 50.
- Min 15 (book 6, P) → 1st; 20 (books 1, 4, P) → 2nd, 3rd; 50 (book 7, B) → 7th; 60 (book 2, B) → 6th; 75 (book 3, B) → 5th; book 5 → 4th.
- **Sequence: 6 – 1 – 4 – 5 – 3 – 2 – 7.**
- P out: 15, 35, 55, 175, 255, 345, 410. B out: 50, 75, 105, 265, 340, 405, **460**.
- **Ans: T = 460 hrs**; idle printing = 460 − 410 = 50 hrs; idle binding = 460 − 365 = 95 hrs.

### n Jobs × 3 Machines
**Def:** Converted into a 2-machine problem when **$\min A_i \ge \max B_i$ or $\min C_i \ge \max B_i$** (at least one must hold).
1. Check the condition.
2. Form fictitious machines $G_i = A_i + B_i$, $H_i = B_i + C_i$.
3. Apply **Johnson's rule** to $G, H$.
4. In–out table on **A, B, C** → $T$ and idle times.

🧮 **PYQ [E-5648 Q7b, 2023]:** jobs 1–5: A = 8, 10, 6, 7, 11; B = 5, 6, 2, 3, 4; C = 4, 9, 8, 6, 5.
- Check: min A = 6 ≥ max B = 6 ✓.
- G = A+B: 13, 16, 8, 10, 15. H = B+C: 9, 15, 10, 9, 9.
- Johnson: J3 (G=8) 1st; J1, J4, J5 (H=9) last three (any order); J2 (H=15) 2nd → **3 – 2 – 5 – 4 – 1**.
- Finish times — A: 6, 16, 27, 34, 42; B: 8, 22, 31, 37, 47; C: 16, 31, 36, 43, 51.
- **Ans: T = 51 hrs** (any order of jobs 1, 4, 5 at the end also gives 51).

### 2 Jobs × m Machines — Graphical Method
**Def:** Two jobs, each with its own **machine order**, are scheduled on a graph to minimise total time.
1. Take **job 1 on x-axis**, **job 2 on y-axis**; mark machine times in their order.
2. Shade **rectangles** where both jobs need the **same machine** (blocked).
3. Draw a path from origin to end using **horizontal** (job 1 only), **vertical** (job 2 only) and **45° lines** (both), avoiding shaded areas.
4. $T$ = job 1 time + its idle time (total vertical moves) = job 2 time + total horizontal moves.
(🔍 search: 2 jobs m machines graphical method sequencing)

🧮 **Example (own, brief):** Job 1: A2 → B3 → C4 → D6 (15 h); Job 2: C4 → A5 → D3 → B2 (14 h).
- Best path: job 1 first on A and B; job 2 first on C and D.
- Job 1 waits 3 h for D (vertical move) → **T = 15 + 3 = 18 h** (job 2 finishes at 14).

### Queuing Theory — Introduction
**Def:** **Queuing (waiting line) theory** studies **queues** to predict the **average queue length**, **waiting time** and **utilisation** and to balance **waiting cost** against **service cost**.
- **Elements/characteristics:** **input source** (finite/infinite population), **arrival pattern** (λ, Poisson), **queue discipline** (**FCFS**, **LCFS**, **SIRO**, **priority**), **service mechanism** (μ, single/multi channel), **system capacity**; customer behaviour: **balking**, **reneging**, **jockeying**.
- **Assumptions (M/M/1):** **Poisson arrivals**, **exponential service**, **single server**, **FCFS**, **infinite population & capacity**, **steady state** ($\lambda<\mu$).
- **Kendall's notation** $(a/b/c):(d/e/f)$ = arrival distribution / service distribution / no. of servers : capacity / population / discipline, e.g. **(M/M/1):(∞/∞/FCFS)**; **M** = Markovian (Poisson/exponential).
- **Traffic intensity (utilisation)** $\rho = \lambda/\mu$; steady state needs $\rho<1$.

### M/M/1 — Single Channel, Poisson Arrivals, Exponential Service, Infinite Population
**Def:** One server, **Poisson arrivals** (mean rate λ), **exponential service** (mean rate μ), infinite population, FCFS.
- $P_0 = 1-\rho$; $P_n = (1-\rho)\rho^n$; $P(\text{wait}) = P(n\ge1) = \rho$.
- $L_s = \dfrac{\lambda}{\mu-\lambda}$; $L_q = \dfrac{\lambda^2}{\mu(\mu-\lambda)}$; length of non-empty queue $= \dfrac{\mu}{\mu-\lambda}$.
- $W_s = \dfrac{1}{\mu-\lambda}$; $W_q = \dfrac{\lambda}{\mu(\mu-\lambda)}$; **Little's law** $L_s = \lambda W_s$, $L_q = \lambda W_q$.

🧮 **PYQ [E-5648 Q7a, 2023] (telephone booth):** mean inter-arrival 9 min → λ = 1/9 per min; mean call 3 min → μ = 1/3 per min; ρ = 1/3.
- (i) P(arrival has to wait) $=\rho=1/3 \approx 0.33$.
- (ii) $L_q=\rho^2/(1-\rho)=(1/9)/(2/3)=1/6\approx0.17$ (length of non-empty queue $=\mu/(\mu-\lambda)=1.5$).
- (iii) Fraction of day phone is busy $=\rho=1/3$.
- (iv) Second booth if $W_q\ge4$: $\dfrac{\lambda'}{\frac13(\frac13-\lambda')}=4 \Rightarrow \lambda'=4/21\approx0.19$/min.
- **Ans (iv):** arrival rate must rise by $4/21-1/9=5/63\approx$ **0.08 per min** (≈ 4.8 per hour).

### Generalisation — Birth and Death Process
**Def:** **Arrival = birth**, **departure = death**; state $n$ = no. in system; arrival rate $\lambda_n$ and service rate $\mu_n$ may **depend on the state**.
- **Balance (steady state):** $\lambda_{n-1}P_{n-1} + \mu_{n+1}P_{n+1} = (\lambda_n + \mu_n)P_n$.
- $P_n = \dfrac{\lambda_0\lambda_1\cdots\lambda_{n-1}}{\mu_1\mu_2\cdots\mu_n}P_0$; $P_0 = \left[1 + \sum_{n\ge1} \dfrac{\lambda_0\cdots\lambda_{n-1}}{\mu_1\cdots\mu_n}\right]^{-1}$.
- $\lambda_n=\lambda$, $\mu_n=\mu$ → $P_n=\rho^n(1-\rho)$ = **M/M/1**; $\lambda_n=0$ for $n\ge N$ → **finite capacity** (M/M/1):(N/FCFS): $P_n=\dfrac{(1-\rho)\rho^n}{1-\rho^{N+1}}$.
(🔍 search: birth death process queuing state transition diagram)

🧮 **PYQ [H10461 Q6a, 2026] (railway yard):** 1 train served + 2 can wait → $N=3$; λ = 6/hr, μ = 12/hr, ρ = 1/2.
- $P_0=\dfrac{1-0.5}{1-0.5^4}=\dfrac{0.5}{0.9375}=8/15=0.533$; $P_1=4/15=0.267$; $P_2=2/15=0.133$; $P_3=1/15=0.067$.
- **Ans:** $L_s=\sum nP_n=(4+4+3)/15=$ **11/15 ≈ 0.73 trains**.

#### 2-mark quick hits
- **Total elapsed time / idle time?** → Start of first job to end of last job / time a machine has no work.
- **No passing rule?** → All jobs follow the same machine order.
- **Johnson's 3-machine condition?** → $\min A \ge \max B$ or $\min C \ge \max B$.
- **Kendall's notation?** → $(a/b/c):(d/e/f)$, e.g. (M/M/1):(∞/∞/FCFS).
- **Traffic intensity?** → $\rho = \lambda/\mu$; fraction of time server is busy.
- **Queue discipline?** → Order of service: FCFS, LCFS, SIRO, priority.
- **Balking / reneging?** → Not joining the queue / leaving it after joining.
- **Little's law?** → $L = \lambda W$.

---

## Important Questions (from PYQs / question banks)

**Papers seen (newest first):** **H26461** = CSE/CME III-sem Backlog, Jul/Aug **2026** ("Applied Operation Research"; file "June 206 reg.pdf") · **H10461** = CS/CSE/CME/CSE(DS) III-sem Backlog, Jul/Aug **2026** · **G-5049** = CSE III-sem, Feb/Mar **2025** · **F-13648** = CSE III-sem, Feb/Mar **2024** · **F-13947** = Mech/Prod/AE VII-sem, Feb/Mar **2024** (file "2024 mar 2.pdf"; **identical questions to G-5049**) · **F-13725** = IT IV-sem (New), **2024** · **F-13094** = IT IV-sem (Old), **2024** · **E-5648** = CSE III-sem, Feb/Mar **2023** · **CIE** = CIE-1 2025 bank. ★ = seen in 2+ sources (papers or CIE bank); G-5049 and F-13947 count as one paper.

### Unit 1
- ★ OR: definition, characteristics, applications, layman example. [H26461, G-5049/F-13947, F-13648, F-13094, CIE]
- ★ Define/illustrate optimal, feasible, unbounded, infeasible solutions; infeasible vs unbounded. [H10461, E-5648, CIE]
- What is LPP; when graphical method applies; limitations; standard form; phases of OR. [H26461, F-13648, F-13725, F-13094]
- ★ Degeneracy in LPP. [F-13094, CIE]
- ★ **Same LP** Max $15x_1+10x_2$ (4x₁+6x₂≤360, 3x₁≤180, 5x₂≤200): simplex [H26461 Q2] and graphical [H10461 Q2a] → **(60, 20), Z = 1100**.
- Simplex [H10461 Q2b] Max $4x_1+3x_2$ → **(200, 600), Z = 2600**.
- ★ Simplex in every older paper: [F-13094] Z = 15 (3, 3); [F-13725] Z = 9944 (138.2, 23.6); [F-13648] Z = 8 (2, 1); [G-5049/F-13947] Z = 88 (16, 4, 0).
- Graphical [F-13648] Max $-x_1+2x_2$ → Z = 4, alternate optima on (0,2)–(2,3).
- ★ Big-M: [E-5648 Q2] Max $3x_1-x_2$ → **(3/5, 4/5), Z = 1**; [G-5049/F-13947 Q3] Min $20x_1+10x_2$ → **Z = 100** at (5/3, 20/3), alternate (0, 10).

### Unit 2
- ★ What is duality / features of duality / primal vs dual. [H26461, H10461, E-5648, G-5049/F-13947, F-13094]
- ★ Explain dual simplex; simplex vs dual simplex; key row & column in dual simplex. [H10461, E-5648, F-13648, F-13094, CIE]
- ★ Write the dual: [E-5648 Q3a] (worked above); [F-13725 Q3a]; [F-13648 Q3a] (has "=" constraint → unrestricted dual variable).
- ★ Dual simplex problems:
  - [H10461 Q3] Max $-2x_1-3x_2$ → **(5, 0), Z = −10**.
  - [H26461 Q3] Max $3x_1+2x_2$ ($x_1+x_2\ge1$, $x_1+x_2\le7$, $x_1+2x_2\le10$, $x_2\le3$) → initial table not optimal, so one dual-simplex step ($s_1$ leaves, $x_2$ enters) then regular simplex → **(7, 0), Z = 21**.
  - [E-5648 Q3b] Min $x_1+2x_2$ → $s_1$ leaves, $x_1$ enters → **(2, 0), Z = 2**.
  - [F-13725 Q3b] Z = 1 at (0, 1); [F-13648 Q3b] and [F-13094 Q12] — practise.
- PERT/CPM and crashing: **not asked** in any paper seen, but in syllabus and in teacher's notes (descriptive questions listed there) — practise.

### Unit 3
- ★ Transportation problem — every paper:
  - [H26461 Q4] IBFS + optimise → **₹2850** (worked above).
  - [H10461 Q4b] LCM + optimum, prohibited cell (4,4) → **demand row is blank in the paper** — assume data before solving.
  - [E-5648 Q4] maximise profit → **max profit 304**.
  - [G-5049/F-13947 Q4] VAM + optimum → **₹12075**.
  - [F-13648 Q4a] VAM + MODI → **₹100**.
  - [F-13725 Q4] → **₹2700**.
  - [F-13094 Q13] → **₹76**.
- ★ Unbalanced TP / unbalanced AP and how to balance; TP formulation; degeneracy in TP; multiple optimum in TP. [H26461, H10461, E-5648, G-5049/F-13947, F-13648, F-13725, F-13094, CIE]
- ★ Assignment:
  - [H26461 Q5] → **43 hrs** (worked above).
  - [H10461 Q4a] batsmen max → **232 runs** (worked above).
  - [E-5648 Q5] → **17 man-hours** (1–B, 2–C, 3–D, 4–A; alternate 1–C, 2–D, 3–B, 4–A).
  - [G-5049/F-13947 Q5] → **23** (A-2, B-1, C-5, D-3, E-4).
  - [F-13725 Q7] max → **135** (1-3, 2-4, 3-1, 4-2).
- ★ TSP: [E-5648 Q6] 6 cities → **30** (worked above); [F-13648 Q4b] 5 cities → **62**, tour 1-5-2-3-4-1; define TSP [F-13094].

### Unit 4
- ★ Types of replacement models / situations; why replacement; individual vs group. [H26461, H10461, E-5648, G-5049/F-13947, F-13648]
- ★ Replacement with maintenance cost and resale value:
  - [H10461 Q5a] → end of **5th year** (A = 3140).
  - [F-13725 Q5a] → end of 5th year (A = 3020).
  - [F-13094 Q14] → end of 5th year (A = 3320).
  - [F-13648 Q5a] → end of 6th year (A = 15750).
- ★ Group replacement: 9000 resistors [G-5049/F-13947 Q6] → **every 2 months**; short note [F-13648].
- Value of ₹1 after 2 years at 10 % → ₹1.21. [F-13094]
- ★ Zero-sum game / what is game theory / assumptions / maximin–minimax. [H26461, E-5648, G-5049/F-13947, F-13648, F-13725]
- ★ Dominance principle; game without saddle point. [H10461, H26461]
- ★ Game problems:
  - [H10461 Q5b] → **V = 4** (saddle point).
  - [H26461 Q6] 3×5 dominance → **V = 13/4**.
  - [F-13725 Q5b] → V = 15/4.
  - [F-13648 Q5b] 4×4 → V = 8/3.
  - [F-13094 Q8] → V = 3.

### Unit 5
- ★ Assumptions in sequencing / classify sequencing problems. [H10461, E-5648, F-13725, F-13094]
- ★ Steps of Johnson's algorithm. [H26461, G-5049/F-13947]
- ★ n jobs × 2 machines:
  - [H26461 Q7] books → **6-1-4-5-3-2-7, T = 460 hrs**.
  - [H10461 Q6b] → **C-A-E-F-B-D, T = 35**.
  - [F-13648 Q6a] 9 tasks — practise.
  - [F-13094 Q15] → 2-4-3-5-1, T = 30.
- ★ n jobs × 3 machines:
  - [E-5648 Q7b] → **3-2-5-4-1, T = 51**.
  - [G-5049/F-13947 Q7] = [F-13725 Q6a] → **4-5-2-6-1-3, T = 53 hrs**.
- Total elapsed time & idle time [F-13648]; 2 jobs × m machines short note [F-13094].
- ★ Kendall's notation; queue elements/characteristics; assumptions of queuing theory; traffic intensity, queue discipline. [H10461, E-5648, G-5049/F-13947, F-13648, F-13725, F-13094]
- ★ Queuing numericals:
  - [H10461 Q6a] finite queue → $P_0$ = 8/15, $L_s$ = 11/15.
  - [E-5648 Q7a] telephone booth (worked above).
  - [F-13725] bank: $P_0$ = 1/3, $P_8$ ≈ 0.013, $L_s$ = 2.
  - [F-13648] TV repairman: idle 3 hrs/day, $L_q$ ≈ 1.04.
  - [F-13094] cashier: $L_s$ = 9, $L_q$ = 8.1, $W_s$ = 5 min, $W_q$ = 4.5 min.
- *Out of syllabus but asked:* genetic algorithms, sensitivity analysis, MPSO [H10461 Q7b]; NSGA [F-13094]; genetic algorithm [F-13648]; sensitivity analysis [F-13725].

### Also practise (my additions, not from papers)
- Network construction, critical path, floats; PERT probability of completion; crashing to optimum duration.
- Money-value (discounting) replacement; graphical 2×n game; 2 jobs × m machines; derivation of birth–death $P_n$.

### Long-answer outlines
**Q. Explain the simplex method algorithm.**
1. Convert Min to Max (**Min Z = −Max(−Z)**); make all $b_i\ge0$.
2. Add **slack/surplus/artificial** variables → **standard form**; initial BFS in the **simplex table** ($C_B$, $Y_B$, $X_B$).
3. Compute **$\Delta_j = Z_j - C_j$**; all ≥ 0 → **optimal**.
4. **Entering vector** = most negative $\Delta_j$; **leaving vector** = **minimum replacement ratio** (no positive ratio → **unbounded**).
5. Divide key row by **key element**, update by row operations; repeat.

**Q. Explain PERT and CPM procedure / network analysis.**
1. List **activities**, precedence and times (PERT: $t_e=(t_o+4t_m+t_p)/6$, $\sigma^2=((t_p-t_o)/6)^2$).
2. Construct the **network** (dummies where needed, no loops).
3. **Forward pass** → ES/EF and project time; **backward pass** → LS/LF.
4. **Floats** ($TF=LS-ES$, FF, IF); zero total float → **critical path**.
5. PERT: $Z=(T_S-T_E)/\sigma_p$ → **probability**; CPM: **cost slope** and **crashing** for time–cost trade-off.

**Q. Explain the Hungarian method of assignment.**
1. **Standardise** (minimisation) and **balance** (square matrix, dummy if needed).
2. **Row reduction** then **column reduction** → opportunity cost table.
3. **Assign** single zeros row-wise and column-wise; n assignments → **optimal**.
4. Else cover zeros with the **minimum number of lines**.
5. Subtract smallest uncovered from uncovered cells, **add at intersections**; repeat.

**Q. Explain individual and group replacement policies.**
1. Applies to items that **fail suddenly** (bulbs, resistors).
2. **Individual:** replace each item on failure; cost $= N c_i / \text{mean life}$, mean life $=\sum t\,p_t$.
3. **Group:** replace **all** items at interval $t$; failures in between replaced individually; $N_k$ from **failure probabilities**.
4. Average group cost $= (N c_g + c_i\sum N_k)/t$; choose $t$ with **minimum** cost.
5. Group policy is better if its minimum cost < individual cost (bulk rate cheaper, fewer breakdowns).

**Q. Explain queuing system characteristics and Kendall's notation.**
1. **Input source** and **arrival pattern** (Poisson, rate λ).
2. **Queue discipline** (FCFS, LCFS, SIRO, priority) and **system capacity**.
3. **Service mechanism** (exponential, rate μ; single/multi channel).
4. **Customer behaviour** — balking, reneging, jockeying; $\rho=\lambda/\mu<1$ for steady state.
5. **Kendall's notation** $(a/b/c):(d/e/f)$, e.g. (M/M/1):(∞/∞/FCFS).

---

## Syllabus checklist
**Unit 1**
- [x] Definition and scope of OR
- [x] LP introduction, formulation of LPP
- [x] Graphical method
- [x] Simplex method — maximisation and minimisation (Big-M)
- [x] Degeneracy in LPP
- [x] Unbounded and infeasible solutions

**Unit 2**
- [x] Duality — definition, primal–dual relationship
- [x] Dual simplex method
- [x] PERT & CPM
- [x] Cost analysis and crashing the network

**Unit 3**
- [x] TP IBFS — NWC, least cost, VAM
- [x] Optimal solution by MODI
- [x] Unbalanced TP
- [x] Assignment — Hungarian method, maximisation, unbalanced
- [x] Travelling salesman problem

**Unit 4**
- [x] Replacement intro; running cost increases, money value constant
- [x] Money value changes at constant rate
- [x] Individual replacement; group replacement
- [x] Game theory intro; two-person zero-sum games
- [x] Maximin–minimax principle, dominance, mixed strategy
- [x] Graphical method for 2×n and m×2

**Unit 5**
- [x] Sequencing intro and assumptions
- [x] n jobs × 2 machines; n jobs × 3 machines; 2 jobs × m machines
- [x] Queuing intro; M/M/1 (Poisson arrivals, exponential service, infinite population)
- [x] Birth and death process (generalisation)
