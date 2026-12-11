# Applied Operations Research (ES301ME) — Exam-Ready Notes

# PART A — UNITS 3, 4, 5

> **Sources for Part A (updated 2026-12-04):** the teacher's Classroom PDFs (Transportation Problems, VAM and Modi method, Assignment pdf, ASSIGNMENT PROBLEM MAXIMISATION, travelling salesmen unit3, game theory, or replace qp, NPV Tables, sequencing, queueing theory, queueing theory 1), the **question bank "AOR Q.Bank KRLK 301126"** (tag **[QB]**), and the past papers. Definitions, steps and symbols follow the teacher's notes. 📝 notes mark where the teacher's notes are silent, or where a teacher's figure had a slip (checked by script).

## A1. Two-Mark Questions with Answers (Units 3, 4, 5)

Format: **Question** → (answer to write). [code] = past paper; **[QB]** = teacher's question bank; **(2×), (3×), (5×)** = the question bank says it was asked that many times.

### Unit 3 — Transportation & Assignment
1. **What is a transportation problem?** [QB] (A **special type of LPP** that finds the **minimum-cost** plan for shipping a product from **m sources** to **n destinations** so that every **supply** and **demand** is satisfied. Transportation technique gives a feasible solution which is improved step by step till the **optimum (best) feasible solution** is reached.)
2. **Give the mathematical formulation of a TP.** [F-13725, QB (2×)] (Minimise $Z=\sum_{i=1}^{m}\sum_{j=1}^{n}c_{ij}x_{ij}$ subject to $\sum_j x_{ij}=a_i$ (**supply**), $\sum_i x_{ij}=b_j$ (**demand**), $x_{ij}\ge 0$; $c_{ij}$ = unit cost, $x_{ij}$ = quantity shipped from $i$ to $j$.)
3. **What is meant by a balanced TP?** [QB] (A TP in which **total supply = total demand** (Demand = Supply).)
4. **Define unbalanced TP. How is it converted into a balanced TP?** [F-13094, QB (2×)] (**Demand ≠ Supply.** If supply > demand, add a **dummy destination (column)**; if demand > supply, add a **dummy source (row)**. Dummy cells get **zero cost**, and the dummy quantity = the difference.)
5. **Define an initial basic feasible solution (IBFS).** [QB] (A feasible allocation that satisfies all supply and demand with exactly **m + n − 1 positive allocations** in independent cells (no closed loop). Found by **NWCM, LCM or VAM**.)
6. **Explain the North-West Corner Method.** [QB] (Start at the **top-left (north-west) cell**, allocate **min(supply, demand)**, strike off the exhausted row/column, and move **right or down**; repeat. It **ignores costs**.)
7. **What is the Least Cost Method?** [QB] (Allocate first to the **cell with the least cost**, as much as possible; strike off the exhausted row/column and repeat. **Tie** in least cost → choose the cell with the **maximum possible allocation**.)
8. **State the principle of Vogel's Approximation Method.** [QB] (**Penalty method:** for each row/column, penalty = **difference between the two lowest costs**. Allocate in the **least-cost cell of the row/column with the highest penalty**. Tie → lower cost, then larger allocation. Gives an IBFS **near the optimum**.)
9. **What is the purpose of the MODI method?** [QB] (To **test the optimality** of an IBFS and **improve** it. Find $u_i+v_j=C_{ij}$ for occupied cells, then $d_{ij}=C_{ij}-(u_i+v_j)$ for unoccupied cells; **all $d_{ij}\ge0$ → optimal**.)
10. **What is degeneracy in a TP? How is it overcome?** [H10461, QB] (Degeneracy: number of occupied cells **< m + n − 1**. Cure: put a very small quantity **ε** in an **independent least-cost unoccupied cell**, treat it as occupied, and finally put ε = 0.)
11. **When does a TP have multiple optimum solutions?** [E-5648, QB] (When, in the optimal table, some **unoccupied cell has $d_{ij}=0$**; a loop through that cell gives another solution with the same cost.)
12. **What is a closed loop in a TP?** (A path that starts and ends at an **unoccupied cell**, turns only at **occupied cells**, moves horizontally and vertically, with alternate **+ and −** signs; used to shift θ units.)
13. **How is a maximisation TP solved?** (Subtract every profit from the **largest profit** to get a **loss matrix**; solve as minimisation; compute the final answer with the **original profits**.)
14. **What is a prohibited route?** (A route along which shipping is not possible; its cost is taken as **M (very large)** so no allocation is made there.)
15. **Give any four applications of TP.** (Minimising **shipping cost** from plants to warehouses; finding the **least-cost location** for a factory/warehouse; **production smoothing** (least-cost production schedule); **equipment maintenance** scheduling; maximising profit considering production and distribution costs.)
16. **Define an assignment problem.** [QB] (Assign **n jobs to n facilities (machines/persons), one to one**, so that total **cost/time is minimum** or **profit is maximum**. Each facility does **one and only one job**.)
17. **Name the methods of solving an AP.** (1. **Enumeration**, 2. **Simplex**, 3. **Transportation**, 4. **Hungarian method**. The **Hungarian method** is the best.)
18. **What is the Hungarian method?** [QB] (The method of solving an AP by **row reduction and column reduction**, **making assignments on zeros**, checking whether the **number of lines = number of rows**, and **revising** the matrix with the smallest uncovered element until an optimal assignment is reached.)
19. **How is an unbalanced AP balanced?** [H26461, QB] (**Rows ≠ columns.** Add a **dummy row or dummy column** with **zero costs** to make the matrix **square**.)
20. **Differentiate unbalanced TP and unbalanced AP.** [F-13947] (Unbalanced TP: supply ≠ demand; the dummy **absorbs the quantity difference**. Unbalanced AP: rows ≠ columns; the dummy only **makes the matrix square**.)
21. **How is a maximisation AP solved?** (Subtract every element from the **highest element of the matrix** to get a loss matrix, then apply the **Hungarian method**.)
22. **Why is an AP called a completely degenerate TP?** (An n × n TP needs **2n − 1** allocations, but an AP has only **n**.)
23. **What is the travelling salesman problem?** [F-13094, QB (2×)] (A salesman must visit **each of n cities exactly once** and **return to the starting city** at **minimum total distance/cost**. **No assignment is made on the diagonal** ($c_{ii}=\infty$).)
24. **Differentiate AP and TSP.** (TSP = AP plus the conditions **no sub-tours** and **return to the start**; there are $(n-1)!$ possible tours.)

### Unit 4 — Replacement & Game Theory
1. **What is a replacement problem?** [QB] (Deciding whether to **retain or replace** an asset, and **when**, so that the **average total cost is minimum**. With time the operating and maintenance costs increase and service quality falls.)
2. **Why is replacement analysis necessary? / Reasons for replacement.** [F-13947, QB (2×)] (**Rising maintenance/operating cost**, **falling efficiency/quality**, **sudden failure**, **obsolescence** (better equipment available).)
3. **Write a note on different replacement models.** [H26461, E-5648, QB] (1. Items that **deteriorate gradually**: (a) **money value constant**, (b) **money value changes** (time value of money). 2. Items that **fail suddenly**: (a) **individual replacement**, (b) **group replacement**.)
4. **Define depreciation and salvage value.** (**Depreciation:** decrease in the value of an asset by using it, = C − S. **Salvage value** (residual / scrap / resale value): the estimated amount an asset is worth at the end of its useful life.)
5. **Define economic life of an asset.** [QB] (The age at which the **average total cost (ATC) per year is minimum**; the asset should be replaced at the end of this period.)
6. **When should a machine be replaced (money value constant)?** (In the year where **ATC = Total cost ÷ No. of years is minimum**, i.e. when the next year's running cost **$R_{n+1}>$ ATC(n)**.)
7. **What is meant by the time value of money?** [QB] ("**Today's rupee is worth more than tomorrow's rupee.**" Future costs are converted to **present value** using $PV=\left[\dfrac{1}{1+\frac{r}{100}}\right]^{n}$.)
8. **If money carries 10% interest per year, what is ₹1 worth after two years?** [F-13094] ($(1.1)^2=$ **₹1.21**. Conversely, ₹1 due after 2 years is worth $0.826$ today.)
9. **Distinguish individual and group replacement.** [E-5648, F-13947, H10461, QB (3×)] (**Individual:** each item is replaced **as and when it fails**. **Group:** **all items are replaced together at a fixed interval**, and failures in between are replaced individually. Group is cheaper because of the **bulk rate**, and it reduces breakdowns.)
10. **What is game theory? State its applications.** [F-13947, QB] (A type of decision theory in which one's choice of action is made **after considering all possible alternatives available to an opponent**. Father: **John von Neumann**. Applications: **pricing, advertising, bidding, elections, military strategy**.)
11. **Define players and strategies.** [QB (2×)] (**Player:** an individual, group or organisation taking part in the game. **Strategy:** a set of rules that specifies **which course of action a player chooses** at each play, decided in advance.)
12. **What is a two-person zero-sum game?** [H26461, E-5648, QB (2×)] (A game with **only two players**, where the **gain of one player = loss of the other**, so the sum of payoffs is zero.)
13. **What does each element of the payoff matrix indicate?** [QB] (Each element $a_{ij}$ is the **payoff (gain) to the row player A** when A plays strategy $i$ and B plays strategy $j$; a negative value is A's loss, i.e. B's gain.)
14. **Explain the maximin and minimax principle.** [F-13725, QB (2×)] (**Maximin:** the row player (maximiser) takes the **maximum of the row minima**. **Minimax:** the column player (minimiser) takes the **minimum of the column maxima**. Each player **maximises his minimum gain or minimises his maximum loss**.)
15. **What is a saddle point?** [QB] (The payoff where **maximin = minimax**, i.e. the element that is the **minimum of its row and the maximum of its column**; it equals the **value of the game**, and the players use pure strategies.)
16. **Value of the game; fair and unfair game.** (**Value:** expected payoff when both players adopt their **optimal strategies**. **V = 0 → fair game**; **V ≠ 0 → unfair game**.)
17. **What is a rectangular game? Define pure and mixed strategy.** [QB] (**Rectangular game:** a two-person zero-sum game shown by an **m × n payoff matrix**. **Pure strategy:** a player **always uses one particular course of action**. **Mixed strategy:** the player uses his courses of action with a **fixed probability distribution**.)
18. **Explain the principle of dominance.** [H10461, QB (2×)] (If every element of a row is **≤** the corresponding element of another row, that row is **dominated** → delete it (A maximises). If every element of a column is **≥** another column → delete it (B minimises). The matrix becomes smaller.)
19. **How do you solve a game when a saddle point does not exist?** [H10461] (The game is **unstable**, so use **mixed strategies**: reduce by **dominance**, then use the 1. **graphical**, 2. **algebraic (2×2 formula)** or 3. **linear programming** method.)
20. **Write the assumptions made in game theory.** [QB] (**Finite** players and strategies; players are **rational and intelligent**; the payoff matrix is **known** to both; choices are made **simultaneously**; it is a **zero-sum** situation.) 📝 Not listed in the teacher's notes; this is the standard textbook list.
21. **Find the value of the game** with rows (1, 8, 2), (3, 5, 6), (2, 2, 1). [F-13094] (Row minima 1, **3**, 1 → maximin 3; column maxima **3**, 8, 6 → minimax 3. Saddle point at (II, I); **V = 3**.)

### Unit 5 — Sequencing & Queuing
1. **What is sequencing?** [QB] (The selection of an **appropriate order** for a number of tasks performed on a finite number of service facilities, so as to make effective use of the facilities and achieve **greater output** (minimum total elapsed time).)
2. **What is processing time?** [QB] (The time required by **each job on each machine**.)
3. **Define total elapsed time and idle time.** [F-13648, QB] (**Total elapsed time (T):** time from the **start of the first job on the first machine** to the **completion of the last job on the last machine**. **Idle time:** the time for which a **machine remains idle** during T.)
4. **What is processing order?** (The **sequence in which machines complete** the jobs.)
5. **Write the general assumptions in sequencing models.** [H10461, F-13725, F-13094, QB (5×)] (1. Processing times are **known and fixed**. 2. A machine processes **only one job at a time**. 3. A job once started is **completed** (no pre-emption). 4. **Transfer time** between machines is **negligible**. 5. All jobs follow the **same order of machines** (no passing). 6. All jobs are **available at time zero**.) 📝 The teacher's notes give no list; this is the standard one.
6. **Classify sequencing problems.** [E-5648, QB] (1. **n jobs through 2 machines**, 2. **n jobs through 3 machines**, 3. **2 jobs through m machines**, 4. **n jobs through m machines**.)
7. **What is the objective of sequencing n jobs through two machines?** [QB] (To find the **optimal sequence** that **minimises T**, the total elapsed time from the start of the first job on machine 1 to the completion of the last job on machine 2.)
8. **Explain the steps of Johnson's algorithm.** [H26461, F-13947, QB] (1. Find the **smallest** processing time on M₁ and M₂. 2. If it is on **M₁**, write that job on the **left (first)**; if on **M₂**, on the **right (last)**. 3. **Cross** the assigned job and **repeat** till all jobs are assigned. 4. Find **T** and the **idle times** from the in–out table.)
9. **State the condition for applying Johnson's rule to three machines.** [QB] (**$\min A_i\ge\max B_i$** or **$\min C_i\ge\max B_i$**; then form imaginary machines **G = A + B**, **H = B + C**.)
10. **What is a queue?** [QB] (A **waiting line** of customers (people, jobs, objects) waiting for service when the facility is busy.)
11. **Define queuing theory.** (The **mathematical study of the formation, function and congestion of waiting lines (queues)**; it balances the **cost of service** against the **cost of waiting**.)
12. **Describe the various elements of a queue.** [F-13725, QB (2×)] (**Customers** and **server**; **arrival source/population**, **arrival rate λ**, **queue size (capacity)**, **queue discipline**, **service mechanism (rate μ, channels)**, **customer behaviour**.)
13. **Define arrival rate and service rate.** [QB] (**Arrival rate λ:** average number of customers arriving per unit time. **Service rate μ:** average number served per unit time. Both in the **same units**.)
14. **What is a single-channel queuing model?** [QB] (A system with **one server**, e.g. M/M/1; **multi-channel** has several servers.)
15. **Explain Kendall's notation and the terms used.** [H10461, F-13947, QB (2×)] (**(a/b/c) : (d/e/f)** → a = **arrival distribution**, b = **service-time distribution**, c = **number of servers**, d = **system capacity**, e = **size of calling source**, f = **queue discipline**; e.g. **(M/M/1):(∞/∞/FIFO)**, M = Markovian (Poisson arrivals, exponential service).)
16. **Write the assumptions made in queuing theory / M/M/1 model.** [E-5648, QB (2×)] (**Poisson arrivals** (λ), **exponential service** (μ), **single server**, **FIFO**, **infinite population and capacity**, **μ > λ** (steady state).)
17. **Define traffic intensity.** [F-13094] (**Utilisation factor $\rho=\lambda/\mu$**; always $\rho<1$, i.e. μ > λ, otherwise the queue grows without limit and queuing theory fails.)
18. **Define queue discipline.** [F-13094] (The **order in which customers are selected** from the queue: **FIFO** (first in first out), **LIFO** (last in first out), **SIRO** (service in random order), **priority**.)
19. **Define balking, reneging, jockeying, priorities.** [QB] (**Balking:** not joining a long queue. **Reneging:** leaving after waiting too long. **Jockeying:** switching to a shorter queue. **Priorities:** some customers served first regardless of arrival order.)
20. **Deterministic vs probabilistic queuing model.** (**Deterministic:** arrivals at **regular intervals** and **constant, known service time**. **Probabilistic:** arrival and service times are **random** (probability distributions).)
21. **What is the birth and death process?** [QB] (A queuing model where an **arrival = birth** and a **departure = death**; arrival rate $\lambda_n$ and service rate $\mu_n$ may depend on the number n in the system.)
22. **Write the M/M/1 formulas.** ($\rho=\frac{\lambda}{\mu}$, $L_q=\dfrac{\lambda^2}{\mu(\mu-\lambda)}$, $L_s=\dfrac{\lambda}{\mu-\lambda}$, $W_Q=\dfrac{\lambda}{\mu(\mu-\lambda)}$, $W_s=\dfrac{1}{\mu-\lambda}$, $P_0=1-\frac{\lambda}{\mu}$, $P_n=\left(\frac{\lambda}{\mu}\right)^n\left(1-\frac{\lambda}{\mu}\right)$.)

---

## A2. Long-Answer (7 / 14-mark) Important Topics — Units 3, 4, 5

★ = in 2 or more past papers. **[QB-E]** = question-bank essay question. The solved example for each topic is in A3–A5; answers to every question-bank practical problem are in **A6**.

**Unit 3**
1. ★ **TP: IBFS (VAM/LCM/NWC) + optimal by MODI.** Every paper; [QB-E 1, 2, 3]. → 🧮 Example 3.1
2. ★ **Unbalanced / maximisation / prohibited-route TP.** E-5648 Q4, H10461 Q4b; [QB-E 4]. → 🧮 Example 3.2
3. ★ **Hungarian method (minimisation).** H26461 Q5, E-5648 Q5, F-13947 Q5; [QB-E 5]. → 🧮 Example 3.3
4. ★ **Maximisation and unbalanced AP.** H10461 Q4a, F-13725 Q7; [QB-E 6]. → 🧮 Example 3.4
5. ★ **Travelling salesman problem.** E-5648 Q6; [QB-E 7]. → 🧮 Example 3.5

**Unit 4**
6. ★ **Replacement, money value constant.** H10461 Q5a, F-13725 Q5a, F-13094 Q14; [QB-E 1, 2]. → 🧮 Example 4.1
7. **Replacement, money value changes.** [QB-E 3]. → 🧮 Example 4.2 (the teacher's own problem)
8. ★ **Individual vs group replacement.** F-13947 Q6, H10461 Q7a; [QB-E 4]. → 🧮 Example 4.3
9. ★ **Game with a saddle point.** H10461 Q5b, F-13094 Q8. → 🧮 Example 4.4
10. ★ **Dominance + 2×2 mixed strategy.** H26461 Q6, F-13725 Q5b; [QB-E 5, 6]. → 🧮 Example 4.5
11. **Graphical method, 2×n / m×2.** [QB-E 7]. → 🧮 Example 4.6 (the teacher's own problem)

**Unit 5**
12. ★ **n jobs × 2 machines (Johnson).** H26461 Q7, H10461 Q6b, F-13094 Q15; [QB-E 2]. → 🧮 Example 5.1
13. ★ **n jobs × 3 machines.** F-13947 Q7 = F-13725 Q6a = QB practical 2; E-5648 Q7b. → 🧮 Example 5.2
14. **2 jobs × m machines.** F-13094 Q17b; [QB-E 3]. → 🧮 Example 5.3
15. ★ **M/M/1 queue.** F-13094 Q16, E-5648 Q7a, F-13725 Q6b; [QB-E 4, 5]. → 🧮 Example 5.4
16. **Birth–death / finite queue.** H10461 Q6a; [QB-E 6]. → 🧮 Example 5.5

**Theory essays to prepare (write 5–7 points)**
- NWCM and LCM; VAM with illustration; MODI method [QB-E U3 1–3]
- Need for replacement and the factors affecting it; individual vs group policies [QB-E U4 1, 4; H10461 Q7a]
- Basic concepts and assumptions of game theory; dominance; mixed strategy and the graphical method [QB-E U4 5–7]
- Assumptions and objectives of sequencing; Johnson's procedure; 2 jobs × m machines [QB-E U5 1–3]
- Queuing components; M/M/1 assumptions and characteristics; birth–death process [QB-E U5 4–6]
- **Compare sequencing models and queuing models** [QB-E U5 7]:

| Basis | Sequencing | Queuing |
|---|---|---|
| Objective | Minimise **total elapsed time / idle time** | Balance **waiting cost vs service cost** |
| Inputs | **Known, fixed** processing times | **Random** arrival (λ) and service (μ) rates |
| Nature | Deterministic | Probabilistic |
| Output | Optimal **order of jobs** | $L_s$, $L_q$, $W_s$, $W_Q$, $P_0$, ρ |
| Applications | Job shops, printing/binding, machine shops | Banks, booths, repair shops, railway yards |

- 📝 Out of syllabus but asked once: genetic algorithm, sensitivity analysis, MPSO [H10461 Q7b]; NSGA [F-13094].

---

## A3. Unit 3 — Transportation & Assignment Problems

### 3.0 Transportation Problem — Theory (teacher's notes)

<img src="images/aor/u3_tp_network.png" alt="Transportation network" width="380">

*Fig: Transportation network*

<img src="images/aor/u3_tp_steps.png" alt="Steps to solve a transportation problem" width="380">

*Fig: Steps to solve a transportation problem*

**Def:** A **special LPP** that finds the **most economical way** of distributing a product from **m sources** (supply $a_i$) to **n destinations** (demand $b_j$) at **minimum total cost**. Transportation technique gives a feasible solution, which is improved in subsequent steps till the **optimum (best) feasible solution** is reached.
- **Applications:**
  1. Minimising **shipping costs** from plants to warehouses/distribution centres
  2. Finding the **least-cost location** for a factory, warehouse or sales office
  3. **Equipment maintenance**
  4. **Production smoothing** (minimum-cost production schedule)
  5. Maximising **profit** considering production and distribution costs
  6. **Alternative solutions** that give flexibility in decision making
- **Mathematical expression:** Minimise $Z=\sum_{i=1}^{m}\sum_{j=1}^{n}C_{ij}x_{ij}$, subject to supply and demand constraints, $x_{ij}\ge0$.
- **Types:** **balanced** [Demand = Supply], **unbalanced** [Demand ≠ Supply → add a **dummy** row/column with 0 cost].
- **Methods for IBFS:** 1. **NWCM**, 2. **LCM**, 3. **VAM** ("penalty method").
- **Non-degenerate** if occupied cells = **m + n − 1**; otherwise **degenerate** → add **ε**.

**LCM (teacher's steps):**
1. Select the **cell with the least cost**; allocate **min(supply, demand)**.
2. **Tie** in least cost → choose the cell where the **maximum allocation** is possible.
3. Adjust supply/demand; **strike off** the satisfied row/column.
4. Repeat until all supply and demand are met; total cost = Σ allocation × cost.

**VAM (steps):**
1. For each row and column, **penalty = difference of the two lowest costs**.
2. Select the row/column with the **highest penalty** (tie → the one with the minimum cost, then maximum allocation).
3. Allocate the **maximum possible** in its **least-cost cell**.
4. Strike off the satisfied row/column; adjust supply/demand.
5. **Recompute penalties** and repeat until all allocations are made.

**MODI method (steps):**
1. Get the IBFS; check **occupied cells = m + n − 1** (non-degenerate).
2. For occupied (basic) cells, **$C_{ij}=u_i+v_j$**. "Consider any one value as 0", preferably the $u_i$ of the **row with the most allocations**.
3. For **non-basic (unoccupied) cells**, find the opportunity cost **$d_{ij}=C_{ij}-(u_i+v_j)$**.
4. **All $d_{ij}\ge0$ → optimal**; some $d_{ij}=0$ → **alternate optimum**.
5. Else take the **most negative $d_{ij}$**, form a **closed loop** (+ − + −), shift **θ = least allocation in the "−" cells**, and repeat from step 2.

### 🧮 Example 3.1 — TP: VAM + MODI [H26461 Q4, 2026] ★
**Q.** Obtain the IBFS and optimise.

| | D1 | D2 | D3 | D4 | Supply |
|---|---|---|---|---|---|
| S1 | 3 | 1 | 7 | 4 | 300 |
| S2 | 2 | 6 | 5 | 9 | 400 |
| S3 | 8 | 3 | 3 | 2 | 500 |
| Demand | 250 | 350 | 400 | 200 | |

<img src="images/aor/u3_tp_solution.png" alt="Optimal shipping plan (total ₹2850)" width="380">

*Fig: Optimal shipping plan (total ₹2850)*

✍️ **Solution (write like this):**
- **Step 1 — Balance check:** total supply = 300 + 400 + 500 = **1200**; total demand = 250 + 350 + 400 + 200 = **1200**. Since demand = supply, **the given TP is balanced**.
- **Step 2 — IBFS by VAM.** Penalty = difference of the two lowest costs in each row/column.

| Round | Row penalties S1, S2, S3 | Column penalties D1, D2, D3, D4 | Highest | Allocation |
|---|---|---|---|---|
| 1 | 2, **3**, 1 | 1, 2, 2, 2 | 3 (S2) | S2-D1 = **250** → D1 done |
| 2 | **3**, 1, 1 | –, 2, 2, 2 | 3 (S1) | S1-D2 = **300** → S1 done |
| 3 | –, 1, 1 | –, 3, 2, **7** | 7 (D4) | S3-D4 = **200** → D4 done |
| 4 | –, 1, 0 | –, **3**, 2, – | 3 (D2) | S3-D2 = **50** → D2 done |
| 5 | only D3 left | | | S2-D3 = **150**, S3-D3 = **250** |

- **IBFS table** (allocations in brackets):

| | D1 | D2 | D3 | D4 | Supply |
|---|---|---|---|---|---|
| S1 | 3 | 1 **(300)** | 7 | 4 | 300 |
| S2 | 2 **(250)** | 6 | 5 **(150)** | 9 | 400 |
| S3 | 8 | 3 **(50)** | 3 **(250)** | 2 **(200)** | 500 |
| Demand | 250 | 350 | 400 | 200 | 1200 |

- **IBFS cost** $=300(1)+250(2)+150(5)+50(3)+250(3)+200(2)=300+500+750+150+750+400=$ **₹2850**.
- (If asked by all methods: **NWC = ₹4400**, **LCM = ₹2900**, **VAM = ₹2850**.)
- **Step 3 — Degeneracy test:** occupied cells = 6; $m+n-1=3+4-1=6$, so **the TP is non-degenerate** and MODI can be applied.
- **Step 4 — Find $u_i$, $v_j$ from the basic cells** ($C_{ij}=u_i+v_j$). Row S3 has the most allocations, so take **$u_3=0$**:
  - S3-D2: $0+v_2=3 \Rightarrow v_2=3$; S3-D3: $v_3=3$; S3-D4: $v_4=2$
  - S1-D2: $u_1+3=1 \Rightarrow u_1=-2$
  - S2-D3: $u_2+3=5 \Rightarrow u_2=2$; S2-D1: $2+v_1=2 \Rightarrow v_1=0$
- **Step 5 — For non-basic cells, $d_{ij}=C_{ij}-(u_i+v_j)$:**

| Cell | $C_{ij}$ | $u_i+v_j$ | $d_{ij}$ |
|---|---|---|---|
| S1-D1 | 3 | −2 + 0 = −2 | **5** |
| S1-D3 | 7 | −2 + 3 = 1 | **6** |
| S1-D4 | 4 | −2 + 2 = 0 | **4** |
| S2-D2 | 6 | 2 + 3 = 5 | **1** |
| S2-D4 | 9 | 2 + 2 = 4 | **5** |
| S3-D1 | 8 | 0 + 0 = 0 | **8** |

- **Step 6 — Optimality:** all $d_{ij}>0$, so **the solution is optimal** (and **unique**, since no $d_{ij}=0$).
- **Answer:** S1→D2 = 300, S2→D1 = 250, S2→D3 = 150, S3→D2 = 50, S3→D3 = 250, S3→D4 = 200. **Minimum transportation cost = ₹2850.**
- ⚠️ If any $d_{ij}$ is negative, draw a loop from the most negative cell and shift θ. Practice: from NWC, $d_{21}=-6$, so you would have to iterate.

<img src="images/aor/u3_closed_loop.png" alt="Closed loop in MODI – Example 3.1 started from NWC" width="380">

*Fig: Closed loop in MODI – Example 3.1 started from NWC*

- Teacher's own VAM + MODI problems (checked): costs (3 6 8 5 / 6 1 2 5 / 7 8 3 9), supply 20, 28, 17, demand 15, 19, 13, 18 → optimal **₹209**; 3×5 (18 12 6 7 9 / …) → optimal **₹1070**.

### 🧮 Example 3.2 — Maximisation TP [E-5648 Q4, 2023]
**Q.** Maximise total profit. Profit matrix: S1 (6, 3, 5, 4), S2 (5, 9, 2, 7), S3 (5, 7, 8, 6); availability 22, 15, 8; demand 7, 12, 17, 9.

✍️ **Solution:**
- **Step 1 — Type:** the given problem is of **maximisation type**, so convert it to an **equivalent loss matrix** by subtracting each profit from the **highest profit, 9**.
- **Step 2 — Balance:** supply 22 + 15 + 8 = 45 = demand 7 + 12 + 17 + 9 = 45, so it is **balanced**.

| Loss | D1 | D2 | D3 | D4 | Supply |
|---|---|---|---|---|---|
| S1 | 3 | 6 | 4 | 5 | 22 |
| S2 | 4 | 0 | 7 | 2 | 15 |
| S3 | 4 | 2 | 1 | 3 | 8 |
| Demand | 7 | 12 | 17 | 9 | 45 |

- **Step 3 — VAM on the loss matrix:**

| Round | Row pen. S1, S2, S3 | Col pen. D1, D2, D3, D4 | Allocation |
|---|---|---|---|
| 1 | 1, 2, 1 | 1, 2, **3**, 1 | S3-D3 = **8** (S3 done) |
| 2 | 1, 2 | 1, **6**, 3, 3 | S2-D2 = **12** (D2 done) |
| 3 | 1, 2 | 1, –, **3**, **3** (tie → lower cost) | S2-D4 = **3** (S2 done) |
| 4 | only S1 left | | S1-D1 = **7**, S1-D3 = **9**, S1-D4 = **6** |

- **Step 4 — Check:** 6 occupied cells = m + n − 1 = 6 → **non-degenerate**.
- **Step 5 — MODI on the loss matrix** ($u_1=0$, row S1 has the most allocations): $v_1=3$, $v_3=4$, $v_4=5$; $u_2=2-5=-3$, $v_2=0+3=3$; $u_3=1-4=-3$.
- $d_{ij}$: S1-D2 = 6 − 3 = **3**, S2-D1 = 4 − 0 = **4**, S2-D3 = 7 − 1 = **6**, S3-D1 = 4 − 0 = **4**, S3-D2 = 2 − 0 = **2**, S3-D4 = 3 − 2 = **1** → all > 0 → **optimal**.
- **Answer (with original profits):** $7(6)+9(5)+6(4)+12(9)+3(7)+8(8)=42+45+24+108+21+64=$ **Maximum profit = ₹304.**
- 📝 **Unbalanced TP** (teacher's style): demand 380 < supply 400 → add a **dummy column D5 with demand 20** and **0 cost**, then solve normally. **Prohibited route** (H10461 Q4b): put **M** in that cell; that paper's demand row is blank, so assume the data.

### 3.3 Assignment Problem — Theory (teacher's notes)

<img src="images/aor/u3_hungarian_steps.png" alt="Hungarian method flowchart" width="380">

*Fig: Hungarian method flowchart*

**Def:** The objective is to **assign a number of jobs to an equal number of facilities** (machines, persons or destinations) at **minimum cost or maximum profit**; each facility is assigned **one and only one job**.
- **Methods:** 1. **Enumeration**, 2. **Simplex**, 3. **Transportation**, 4. **Hungarian**. The **Hungarian method is the best**; enumeration checks all **n!** assignments, which is unsuitable when n is not small.

**Hungarian method (teacher's steps):**
1. **Step 1 — Reduce:** subtract the **smallest number in each row** from that row, then the **smallest number in each column** of the resulting table.
2. **Step 2 — Make assignments:** examine a row with **exactly one unmarked zero**, put it in a **square ☐** (assignment) and **cross (×)** all other zeros in its column (and row). Repeat column-wise. One assignment in each row and column.
3. **Step 3 — Test:** if the number of **assignments (lines drawn) = number of rows/columns**, the solution is **optimal**. Otherwise go to Step 4.
4. **Step 4 — Revise the opportunity cost matrix:** draw the **minimum number of lines** covering all zeros, and take the **smallest uncovered element**:
   1. **Add** it to the elements at the **intersection** of two lines.
   2. **Do not change** the other elements lying on the lines.
   3. **Subtract** it from all **uncovered** elements.
   Then go back to Step 2.
- **Maximisation:** subtract every element from the **highest element in the matrix**, then apply the Hungarian method.
- **Unbalanced:** add a **dummy row/column with 0 cost**.
- 📝 **Drawing the minimum lines (tick method, standard textbook):** ✓ rows without an assignment → ✓ columns that have zeros in ticked rows → ✓ rows that have assignments in ticked columns → repeat; draw lines through **unticked rows** and **ticked columns**.

### 🧮 Example 3.3 — Hungarian Method (minimise time) [H26461 Q5, 2026] ★
**Q.** 5 jobs, 5 operators, processing time (hrs):

| Job | Op1 | Op2 | Op3 | Op4 | Op5 |
|---|---|---|---|---|---|
| 1 | 10 | 12 | 15 | 12 | 8 |
| 2 | 7 | 16 | 14 | 14 | 11 |
| 3 | 13 | 14 | 7 | 9 | 9 |
| 4 | 12 | 10 | 11 | 13 | 10 |
| 5 | 8 | 13 | 15 | 11 | 15 |

✍️ **Solution:**
- **Step 1:** the given problem is of **minimisation type**, and the matrix is **5 × 5, i.e. balanced**.
- **Step 2 — Row reduction** (subtract row minima 8, 7, 7, 10, 8):

| Job | Op1 | Op2 | Op3 | Op4 | Op5 |
|---|---|---|---|---|---|
| 1 | 2 | 4 | 7 | 4 | 0 |
| 2 | 0 | 9 | 7 | 7 | 4 |
| 3 | 6 | 7 | 0 | 2 | 2 |
| 4 | 2 | 0 | 1 | 3 | 0 |
| 5 | 0 | 5 | 7 | 3 | 7 |

- **Step 3 — Column reduction** (column minima 0, 0, 0, **2**, 0 → only Op4 changes), with assignments:

| Job | Op1 | Op2 | Op3 | Op4 | Op5 |
|---|---|---|---|---|---|
| 1 | 2 | 4 | 7 | 2 | **[0]** |
| 2 | **[0]** | 9 | 7 | 5 | 4 |
| 3 | 6 | 7 | **[0]** | ~~0~~ | 2 |
| 4 | 2 | **[0]** | 1 | 1 | ~~0~~ |
| 5 | ~~0~~ | 5 | 7 | 1 | 7 |

- **Step 4 — Test:** J1→Op5, J2→Op1, J4→Op2, J3→Op3; J5 has none → **4 assignments ≠ 5** → not optimal.
- **Step 5 — Lines:** ✓ J5 → ✓ Op1 → ✓ J2. Lines through rows **J1, J3, J4** and column **Op1** → **4 lines**.
- **Step 6 — Revise:** smallest uncovered element = **1**.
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

- **Step 7:** each row and column has exactly one assignment → **5 = n** → **optimal**.
- **Answer:**

| Job | Operator | Time |
|---|---|---|
| 1 | 5 | 8 |
| 2 | 1 | 7 |
| 3 | 3 | 7 |
| 4 | 2 | 10 |
| 5 | 4 | 11 |
| | **Total** | **43 hrs** |

- Practice answers:
  - E-5648 Q5 → **17 man-hours** (1-B, 2-C, 3-D, 4-A)
  - F-13947 Q5 → **23**
  - Teacher's QP-14 5×5 (160 130 115 190 200 / …) → **500** (R1-C3, R2-C5, R3-C2, R4-C1, R5-C4)
  - Teacher's 4×4 (5 7 11 6 / …) → **23**
  - 📝 Teacher's 5×5 (11 21 56 13 19 / …): the notes write 152, but J4-M3 costs **28**, not 43, so the **correct total is 137**.

### 🧮 Example 3.4 — Maximisation Assignment [H10461 Q4a, 2026] ★
**Q.** Allot batting positions III–VII to batsmen A–E to **maximise** average runs:

| | III | IV | V | VI | VII |
|---|---|---|---|---|---|
| A | 40 | 40 | 35 | 25 | 50 |
| B | 42 | 30 | 16 | 25 | 27 |
| C | 50 | 48 | 40 | 60 | 50 |
| D | 20 | 19 | 20 | 18 | 25 |
| E | 58 | 60 | 59 | 55 | 53 |

✍️ **Solution:**
- **Step 1 — Type:** the given problem is of **maximisation type**. Subtract every element from the **highest element of the matrix, 60**, to get a loss matrix:

| | III | IV | V | VI | VII |
|---|---|---|---|---|---|
| A | 20 | 20 | 25 | 35 | 10 |
| B | 18 | 30 | 44 | 35 | 33 |
| C | 10 | 12 | 20 | 0 | 10 |
| D | 40 | 41 | 40 | 42 | 35 |
| E | 2 | 0 | 1 | 5 | 7 |

- **Step 2 — Row reduction** (10, 18, 0, 35, 0), then **column reduction** (only column V has minimum 1), with assignments:

| | III | IV | V | VI | VII |
|---|---|---|---|---|---|
| A | 10 | 10 | 14 | 25 | **[0]** |
| B | **[0]** | 12 | 25 | 17 | 15 |
| C | 10 | 12 | 19 | **[0]** | 10 |
| D | 5 | 6 | 4 | 7 | ~~0~~ |
| E | 2 | **[0]** | ~~0~~ | 5 | 7 |

- **Step 3:** 4 assignments ≠ 5. **Lines:** ✓D → ✓VII → ✓A; lines through rows **B, C, E** and column **VII** = 4.
- **Step 4 — Revise** with the smallest uncovered element **4**: add it at the intersections (B, C, E × VII), leave the other lined elements, subtract it from the uncovered elements:

| | III | IV | V | VI | VII |
|---|---|---|---|---|---|
| A | 6 | 6 | 10 | 21 | **[0]** |
| B | **[0]** | 12 | 25 | 17 | 19 |
| C | 10 | 12 | 19 | **[0]** | 14 |
| D | 1 | 2 | **[0]** | 3 | ~~0~~ |
| E | 2 | **[0]** | ~~0~~ | 5 | 11 |

- **Step 5:** 5 assignments = n → **optimal**.
- **Answer:** A → VII (50), B → III (42), C → VI (60), D → V (20), E → IV (60). **Maximum total runs = 232.**
- Practice answers:
  - F-13725 Q7 / QB practical 8 (salesmen) → **135**
  - Teacher's 4 salesmen × 4 districts (subtract from 18) → **69** (A1, B3, C2, D4)
  - Teacher's professors × courses (subtract from 70) → **210**
  - **Unbalanced** (teacher's 3 jobs × 4 machines: 18 24 28 32 / 8 13 17 18 / 10 15 19 22): add a **dummy row of zeros** → **50** (A-1, B-2, C-3, dummy-4)

### 3.5 Travelling Salesman Problem — Theory
**Def:** A salesman must visit **each city exactly once** and **return to the starting city** at **minimum total distance**.
1. Put **∞ on the diagonal**: no assignment is made from a city to itself.
2. Solve as an **assignment problem** (Hungarian method).
3. If the assignment forms **one complete tour** → optimal.
4. If it gives **sub-tours**, use the **next smallest non-zero element(s)** of the reduced matrix to join them into one tour at the **least extra cost**. 📝 The teacher's notes do not show sub-tour breaking; this is the standard method.

### 🧮 Example 3.5 — TSP (6 cities) [E-5648 Q6, 2023]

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

✍️ **Solution:**
- **Step 1:** the problem is of **minimisation type**; put ∞ on the diagonal.
- **Step 2 — Reduce:** **row reduction** (minima 4, 3, 3, 4, 2, 3), then **column reduction** (column minima 1, 0, 5, 2, 0, 0):

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| A | – | 1 | 3 | **[0]** | ~~0~~ | 4 |
| B | 2 | – | 2 | ~~0~~ | 1 | **[0]** |
| C | 4 | 4 | – | 1 | **[0]** | 8 |
| D | **[0]** | ~~0~~ | 2 | – | 1 | 4 |
| E | 2 | ~~0~~ | **[0]** | 4 | – | 2 |
| F | 2 | **[0]** | 3 | ~~0~~ | 1 | – |

- **Step 3 — Assignment:** A→D, B→F, C→E, D→A, E→C, F→B → **6 assignments** (cost 6 + 3 + 3 + 5 + 7 + 3 = 27).
- **Step 4 — Tour check:** A→D→A, B→F→B and C→E→C are **3 sub-tours**, so this is **not a valid route**.
- **Step 5 — Break sub-tours:** the next smallest non-zero element is **1**. Use the 1-cells **A→B, F→E, C→D** with the zeros **B→F, E→C, D→A** → route **A → B → F → E → C → D → A**. Extra = 1 + 1 + 1 = 3 → 27 + 3 = **30**.
- **Step 6 — Verify with original costs:** A→B 5 + B→F 3 + F→E 4 + E→C 7 + C→D 6 + D→A 5 = **30**.
- **Answer:** optimal tour **A → B → F → E → C → D → A**, **minimum distance = 30**. (Checked against all 120 tours.)
- Practice:
  - Teacher's 4-city TSP (– 46 16 40 / 41 – 50 40 / 82 32 – 60 / 40 40 36 –) → one revision → **A→C→B→D→A = 128**, a single tour.
  - 📝 Teacher's 5-city TSP (6 9 4 6 …): the notes stop at an assignment of 29 that is actually two sub-tours (A-D-B-A and C-E-C); break them as in Step 5 above.

#### Unit 3 — mistakes to avoid
- Always write "**the given TP is balanced / unbalanced**" first, and **check m + n − 1** before MODI.
- In max problems, convert to loss, but **compute the final answer from the original table**.
- In AP revision, **add at the intersections**, leave the other lined elements unchanged, and **subtract from uncovered** elements.

---

## A4. Unit 4 — Replacement Models & Game Theory

### 4.0 Replacement — Theory (teacher's notes)

<img src="images/aor/u4_replacement_curve.png" alt="Replacement – cost curves" width="380">

*Fig: Replacement – cost curves*

**Def:** Organisations must decide whether to **retain or replace** assets. With time, the **quality of service falls** and the **operating and maintenance costs increase**. Replacement theory finds **when** to replace so that the **average total cost is minimum**.
1. **Need/reasons:** rising **maintenance/running cost**, falling **efficiency**, **sudden failure**, **obsolescence**.
2. **Terms:** **C** = capital (purchase) cost; **S** = salvage/residual/scrap/resale value; **depreciation = C − S**; **R** = running/maintenance cost.
3. **Money value constant:** **Average Total Cost (ATC) $=\dfrac{\text{Total cost}}{\text{No. of years}}=\dfrac{(C-S_n)+\sum R_n}{n}$**; the **year with the least ATC** is the replacement year (= **economic life**). Check: $R_{n+1}>$ ATC(n).
4. **Money value changes (time value of money):** $PV=\left[\dfrac{1}{1+\frac{r}{100}}\right]^n$ (at 10%: 0.909, 0.826, 0.751, 0.683 …). Weighted average cost $W(n)=\dfrac{C+\sum R_t v^{t-1}}{\sum v^{t-1}}$; replace when **$R_n<W(n-1)$ and $R_{n+1}>W(n)$**.
5. **Sudden failure:** **individual** vs **group** replacement (see 4.3).
- 📝 **NPV Tables.pdf** (from the teacher) gives printed **present value of ₹1** factors (5%–30%, years 1–20) and annuity factors. Use them to read $v^n$ in the exam. A few printed cells look misprinted (e.g. 6%, year 1 shows 0.913; the correct value is 0.943), so compute $1/(1+r)^n$ if in doubt.

### 🧮 Example 4.1 — Replacement, money value constant [H10461 Q5a, 2026] ★
**Q.** Purchase price ₹8000. When should the machine be replaced?

| Year | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Maintenance R | 800 | 1200 | 1700 | 2000 | 2600 | 3500 | 4600 | 5800 |
| Resale S | 3500 | 2000 | 1100 | 600 | 600 | 400 | 400 | 400 |

<img src="images/aor/u4_atc_graph.png" alt="Average total cost for each year" width="380">

*Fig: Average total cost for each year*

✍️ **Solution (teacher's table format):**
- **Given:** C = ₹8000; money value is **constant** (no interest rate given).
- **Formula:** Total cost = (C − S) + ΣR; ATC = Total cost ÷ n.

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

- **Check:** $R_6=3500>$ ATC(5) = 3140; ATC rises after year 5.
- **Answer:** ATC is least (₹3140) in year 5, so **replace the machine at the end of the 5th year**.
- Practice answers:
  - F-13725 Q5a / QB practical 6 (C = 7000) → 5th year, **3020**
  - F-13094 Q14 / teacher's QP-15 (C = 8000) → 5th year, **3280**
  - Teacher's truck (C = 5000) → 4th year, **2700**

### 🧮 Example 4.2 — Money value changes (teacher's problem; the notes stop after v = 0.909, completed here)
**Q.** A machine costs ₹5000. Running cost is ₹800 per year up to the 5th year; from the 6th year it increases by ₹200 per year. Money is worth **10%** per year. When should it be replaced?

✍️ **Solution:**
- **Given:** C = 5000; r = 10%; present value factor $v=\dfrac{1}{1+\frac{10}{100}}=\dfrac{1}{1.1}=0.9091$.
- Running costs are paid at the **beginning of each year**, so year n is discounted by $v^{n-1}$.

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

- **Check:** $R_9=1600<W(8)=1764.1$ and $R_{10}=1800>W(9)=1752.0$.
- **Answer:** **replace the machine at the end of the 9th year.**
- 📝 If your teacher discounts year-1 cost by 0.909 too (costs paid at year end), the minimum moves to **year 10**. Follow the convention used in class. QB practical 1 (₹60,000, ₹14,000 for 4 years then +₹1,600 a year, 12%) → **11 years** by the same method.

### 4.3 Individual vs Group Replacement — Theory [H10461 Q7a, QB-E 4]
1. Applies to items that **fail suddenly** (bulbs, resistors, tubes).
2. **Individual policy:** replace each item **as and when it fails**; cost per period $=\dfrac{N\times c_i}{\text{mean life}}$, where mean life $=\sum t\,p_t$.
3. **Group policy:** replace **all items at a fixed interval t**, and replace failures in between individually.
4. Failures: $N_1=N_0p_1$, $N_2=N_0p_2+N_1p_1$, $N_3=N_0p_3+N_1p_2+N_2p_1$, …; $p_t$ comes from the survival % (e.g. 100, 97, 90 → $p_1=0.03$, $p_2=0.07$).
5. Average group cost $=\dfrac{N c_g+c_i\sum_{k=1}^{t}N_k}{t}$; choose the **t with minimum cost**; group is better if that cost **< individual cost**.

| Basis | Individual | Group |
|---|---|---|
| When replaced | On failure | All at fixed interval t |
| Cost per item | Higher ($c_i$) | Lower bulk rate ($c_g$) |
| Breakdowns | More | Fewer |
| Planning | Not needed | Scheduled |

### 🧮 Example 4.3 — Group Replacement [F-13947 Q6, 2024 = G-5049 Q6, 2025] ★
**Q.** 9000 resistors; individual replacement ₹2 each; group replacement ₹0.45 each. Survival %: 100, 97, 90, 70, 30, 15, 0 → $p_1..p_6$ = 0.03, 0.07, 0.20, 0.40, 0.15, 0.15. Find the optimal plan.

<img src="images/aor/u4_group_replacement.png" alt="Group replacement cost per month" width="380">

*Fig: Group replacement cost per month*

✍️ **Solution:**
- **Step 1 — Mean life** $=\sum t\,p_t=1(0.03)+2(0.07)+3(0.20)+4(0.40)+5(0.15)+6(0.15)=$ **4.02 months**.
- **Step 2 — Individual cost** per month $=\dfrac{9000\times2}{4.02}=$ **₹4477.61**.
- **Step 3 — Failures per month:**
  - $N_0=9000$
  - $N_1=9000(0.03)=270$
  - $N_2=9000(0.07)+270(0.03)=630+8.1=638.1$
  - $N_3=9000(0.20)+270(0.07)+638.1(0.03)=1800+18.9+19.14=1838.04$
  - $N_4=3600+54+44.67+55.14=3753.81$
- **Step 4 — Group cost:** 9000 × 0.45 = ₹4050 per group replacement.

| t (months) | $N_t$ | $\sum N_t$ | Total = 4050 + 2ΣN | Avg cost/month |
|---|---|---|---|---|
| 1 | 270 | 270 | 4590 | 4590 |
| 2 | 638.1 | 908.1 | 5866.2 | **2933.1** ← min |
| 3 | 1838.04 | 2746.14 | 9542.28 | 3180.76 |
| 4 | 3753.81 | 6499.95 | 17049.9 | 4262.48 |

- **Answer:** minimum average group cost ₹2933.1 (t = 2) **< individual ₹4477.61**, so **replace all resistors every 2 months**, with failures in between replaced individually.
- Practice: QB practical 3 (10,000 resistors, ₹10 individual, ₹3.50 group, same survival %) → individual **₹24,875.6**/month; group minimum at **t = 3, ₹21,837.6** → **group replacement every 3 months**.

### 4.4 Game Theory — Theory (teacher's notes)

<img src="images/aor/u4_game_steps.png" alt="How to solve a game" width="380">

*Fig: How to solve a game*

**Def:** "Game theory is a type of **decision theory** in which one's choice of action is determined **after taking into consideration all possible alternatives available to an opponent** playing the same game." **Father: John von Neumann.** It is based on the **minimax principle**: each competitor acts to **minimise his maximum loss or maximise his minimum gain**.
- **Terminology:**
  1. **Game:** an activity between two or more persons.
  2. **Player:** an individual, group or organisation taking part.
  3. **Play:** the set of rules followed by the players.
  4. **Strategy:** rules, decided in advance, for choosing a course of action.
  5. **Payoff:** the quantitative measure of satisfaction a player gets at the end of each play.
  6. **Payoff matrix:** the gains and losses shown as a matrix.
  7. **Value of the game:** the expected payoff when all players adopt their optimal strategies.
  - V = 0 → **fair game**; V ≠ 0 → **unfair game**.
- **Two-person zero-sum game:** two players; the **gain of one = loss of the other**.
- **Pure strategy:** a decision rule **always used** by a player. **Mixed strategy:** courses of action chosen with a **fixed probability distribution**.
- **Saddle-point algorithm:**
  1. Find the **row minima**; enclose the **largest** of them in a **□ (maximin)**.
  2. Find the **column maxima**; enclose the **smallest** of them in a **○ (minimax)**.
  3. If □ = ○, that cell is the **saddle point** and its element is the **value of the game**.
- **No saddle point:** the game is **unstable**, so use **mixed strategies**, by the 1. **graphical**, 2. **algebraic**, or 3. **linear programming** method (after **dominance**).

**2×2 algebraic formulas (teacher's symbols)** for $\begin{bmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{bmatrix}$:
- $x\ (=P_1)=\dfrac{a_{22}-a_{21}}{(a_{11}+a_{22})-(a_{12}+a_{21})}$, $1-x$ (A's probabilities)
- $y\ (=q_1)=\dfrac{a_{22}-a_{12}}{(a_{11}+a_{22})-(a_{12}+a_{21})}$, $1-y$ (B's probabilities)
- $V=\dfrac{a_{11}a_{22}-a_{12}a_{21}}{(a_{11}+a_{22})-(a_{12}+a_{21})}$

### 🧮 Example 4.4 — Game with a Saddle Point [H10461 Q5b, 2026]

| A \ B | B1 | B2 | B3 | Row minima |
|---|---|---|---|---|
| A1 | 10 | 5 | −2 | −2 |
| A2 | 6 | 7 | 3 | 3 |
| A3 | 4 | 8 | 4 | **□ 4** (maximin) |
| Column maxima | 10 | 8 | **○ 4** (minimax) | |

✍️ **Solution:**
- **Step 1:** row minima are −2, 3, 4 → largest = **4** → **maximin = 4** (in □).
- **Step 2:** column maxima are 10, 8, 4 → smallest = **4** → **minimax = 4** (in ○).
- **Step 3:** □ = ○ = 4, so the **saddle point is at (A3, B3)**.
- **Answer:** optimal strategies **A3 for A, B3 for B** (pure); **value of the game V = 4** (≠ 0, so an unfair game).
- Practice (teacher's notes):
  - 4×4 game (25 20 17 40 / …) → V = **17**, saddle point (A1, B3)
  - 5×5 game → V = **0**, a fair game, saddle point (A2, B3)

### 🧮 Example 4.5 — Dominance + 2×2 Mixed Strategy [H26461 Q6, 2026] ★

| A \ B | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 1 | 2 | 5 | 10 | 7 | 2 |
| 2 | 3 | 3 | 6 | 6 | 4 |
| 3 | 4 | 4 | 8 | 12 | 1 |

✍️ **Solution:**
- **Step 1 — Saddle point check:** row minima 2, 3, 1 → maximin = 3; column maxima 4, 5, 10, 12, 4 → minimax = 4. Since 3 ≠ 4, there is **no saddle point** → use **dominance**.
- **Step 2 — Column dominance (B minimises, delete the larger column):**
  - Column 2 (5, 3, 4) ≥ column 1 (2, 3, 4) → **delete column 2**
  - Column 3 (10, 6, 8) ≥ column 1 → **delete column 3**
  - Column 4 (7, 6, 12) ≥ column 1 → **delete column 4**

| A \ B | 1 | 5 |
|---|---|---|
| 1 | 2 | 2 |
| 2 | 3 | 4 |
| 3 | 4 | 1 |

- **Step 3 — Row dominance (A maximises, delete the smaller row):** row 1 (2, 2) ≤ row 2 (3, 4) → **delete row 1**.
- Reduced 2×2: $\begin{bmatrix}3&4\\4&1\end{bmatrix}$ (rows A2, A3; columns B1, B5); still no saddle point (maximin 3 ≠ minimax 4).
- **Step 4 — Algebraic method:** denominator $=(3+1)-(4+4)=-4$.
  - $x=\dfrac{1-4}{-4}=\dfrac34$ (A2), $1-x=\dfrac14$ (A3)
  - $y=\dfrac{1-4}{-4}=\dfrac34$ (B1), $1-y=\dfrac14$ (B5)
  - $V=\dfrac{3(1)-4(4)}{-4}=\dfrac{-13}{-4}=\dfrac{13}{4}$
- **Check:** A's gain against B1 $=3(\tfrac34)+4(\tfrac14)=3.25$ ✓.
- **Answer:** A plays $(0,\tfrac34,\tfrac14)$; B plays $(\tfrac34,0,0,0,\tfrac14)$; **V = 13/4 = 3.25**.
- Practice:
  - F-13725 Q5b / QB practical 7 → **V = 15/4**.
  - Teacher's 3×3 (5 7 11 / 2 −1 8 / 18 −6 10): A2 is dominated by A1 and B3 by B2 → $\begin{bmatrix}5&7\\18&-6\end{bmatrix}$ → x = 12/13, y = 1/2, **V = 6**. (The question line prints 8 for $a_{31}$, but the solution uses 18.)

### 4.6 Graphical Method (2×n and m×2)
1. Check for a **saddle point**; reduce by **dominance** if possible.
2. **2×n:** A plays $P_1$ and $P_2=1-P_1$; write B's expected-payoff lines $E_j=a_{1j}P_1+a_{2j}P_2$; draw them between two vertical axes ($P_1=0$ and $P_1=1$).
3. A chooses the **highest point of the lower envelope** (maximin point).
4. **m×2:** draw A's lines; B chooses the **lowest point of the upper envelope** (minimax point).
5. The **two lines** through that point give a **2×2 sub-game** → solve it by the algebraic formula.
(🔍 search: graphical method 2xn game theory lower envelope)

### 🧮 Example 4.6 — Graphical 2×5 Game (teacher's problem)

| A \ B | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 1 | 3 | 0 | 6 | −1 | 7 |
| 2 | −1 | 5 | −2 | 2 | 1 |

<img src="images/aor/u4_graphical_game.png" alt="Graphical solution of the 2×5 game" width="380">

*Fig: Graphical solution of the 2×5 game*

✍️ **Solution:**
- **Step 1:** row minima −1, −2 → maximin = −1; column maxima 3, 5, 6, 2, 7 → minimax = 2 → **no saddle point**. A has only 2 strategies, so use the **graphical method**.
- **Step 2 — B's lines** (A plays $P_1$, $P_2=1-P_1$):

| B's strategy | Expected payoff | At $P_1=0$ | At $P_1=1$ |
|---|---|---|---|
| 1 | $3P_1-P_2=4P_1-1$ | −1 | 3 |
| 2 | $0P_1+5P_2=5-5P_1$ | 5 | 0 |
| 3 | $6P_1-2P_2=8P_1-2$ | −2 | 6 |
| 4 | $-P_1+2P_2=2-3P_1$ | 2 | −1 |
| 5 | $7P_1+P_2=6P_1+1$ | 1 | 7 |

- **Step 3:** plot the lines; the **highest point of the lower envelope** is where **lines 1 and 4 intersect**: $4P_1-1=2-3P_1 \Rightarrow P_1=\tfrac37$.
- **Step 4 — 2×2 sub-game** (columns 1 and 4): $\begin{bmatrix}3&-1\\-1&2\end{bmatrix}$, denominator $=(3+2)-(-1-1)=7$.
  - $x=P_1=\dfrac{2-(-1)}{7}=\dfrac37$, $P_2=\dfrac47$
  - $y=q_1=\dfrac{2-(-1)}{7}=\dfrac37$, $q_4=\dfrac47$
  - $V=\dfrac{(3)(2)-(-1)(-1)}{7}=\dfrac{5}{7}$
- **Check:** at $P_1=3/7$ the other lines give 20/7, 10/7 and 25/7, all above 5/7 ✓.
- **Answer:** A $(\tfrac37,\tfrac47)$; B $(\tfrac37,0,0,\tfrac47,0)$; **V = 5/7**.
- Practice: QB practical 14 [[2, 6, 4], [5, 3, 7]] → **V = 4**, A (1/3, 2/3), B (1/2, 1/2, 0).

#### Unit 4 — mistakes to avoid
- Replacement: use the **cumulative** maintenance cost (ΣR), not the single-year value.
- Dominance: for **rows delete the smaller** row; for **columns delete the larger** column.
- Always **check for a saddle point first** (□ and ○) and write the sentence.

---

## A5. Unit 5 — Sequencing & Queuing Theory

### 5.0 Sequencing — Theory (teacher's notes)
**Def:** "The selection of an **appropriate order** for a number of tasks to be performed on a **finite number of service facilities**, in order to make effective use of the available facilities and achieve **greater output**, is called **sequencing**."
1. **Terminology:**
   - **Processing time:** time required by each job on each machine.
   - **Idle time:** time a machine remains idle during the total elapsed time.
   - **Total elapsed time:** from the start of the first job on the first machine to the completion of the last job on the last machine.
   - **Processing order:** the sequence in which machines complete the jobs.
2. **Models:** n jobs × 2 machines; n jobs × 3 machines; 2 jobs × m machines; n jobs × m machines.
3. **Assumptions** (📝 standard list; the teacher's notes have none): known, fixed times; one job per machine at a time; no pre-emption; negligible transfer time; same order for all jobs (no passing); all jobs available at t = 0.
4. **Johnson's algorithm:**
   - **Step 1:** examine the processing times on M₁ and M₂ and find the **smallest value**.
   - **Step 2:** if the smallest is on **M₁**, write that job on the **left side**; if on **M₂**, on the **right side**.
   - **Step 3:** **cross** the jobs already assigned and repeat till all jobs are assigned.
   - **Step 4:** calculate the **idle time** of each machine. Idle time A = T − (time the last job finishes on A).
5. **n jobs × 3 machines:** create **imaginary machines G = A + B, H = B + C** and apply Johnson's rule. For 4 machines: G = A + B + C, H = B + C + D. 📝 The rule is exact only when **min A ≥ max B or min C ≥ max B**, so write this check in the exam.

### 🧮 Example 5.1 — n Jobs × 2 Machines [H26461 Q7, 2026] ★
**Q.** 7 books; printing then binding (hrs):

| Book | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Printing (M₁) | 20 | 90 | 80 | 20 | 120 | 15 | 65 |
| Binding (M₂) | 25 | 60 | 75 | 30 | 90 | 35 | 50 |

<img src="images/aor/u5_gantt_2machines.png" alt="Gantt chart – 2 machines" width="380">

*Fig: Gantt chart – 2 machines*

✍️ **Solution (Johnson's rule):**
- Smallest = **15** (book 6, M₁) → **left** → **6** _ _ _ _ _ _
- Next = **20** (books 1 and 4, M₁; tie, either order) → 6 **1 4** _ _ _ _
- Next = **50** (book 7, M₂) → **right** → 6 1 4 _ _ _ **7**
- Next = **60** (book 2, M₂) → 6 1 4 _ _ **2** 7
- Next = **75** (book 3, M₂) → 6 1 4 _ **3** 2 7
- Remaining book 5 → **Sequence: 6 – 1 – 4 – 5 – 3 – 2 – 7**
- **In–out table:**

| Book | M₁ In | M₁ Out | M₂ In | M₂ Out | M₂ idle |
|---|---|---|---|---|---|
| 6 | 0 | 15 | 15 | 50 | 15 |
| 1 | 15 | 35 | 50 | 75 | 0 |
| 4 | 35 | 55 | 75 | 105 | 0 |
| 5 | 55 | 175 | 175 | 265 | 70 |
| 3 | 175 | 255 | 265 | 340 | 0 |
| 2 | 255 | 345 | 345 | 405 | 5 |
| 7 | 345 | 410 | 410 | **460** | 5 |

- **Answer:** optimal sequence **6-1-4-5-3-2-7**; **total elapsed time T = 460 hrs**.
- **Idle time:** M₁ = T − last finish on M₁ = 460 − 410 = **50 hrs**; M₂ = 15 + 70 + 5 + 5 = **95 hrs**.
- Practice:
  - H10461 Q6b → **3-1-5-6-2-4 (C-A-E-F-B-D), T = 35**, idle A = 2, B = 5 (the teacher's notes solve this same problem)
  - F-13094 Q15 → **2-4-3-5-1, T = 30**, idle A = 2, B = 3 (also in the teacher's notes)

### 🧮 Example 5.2 — n Jobs × 3 Machines [F-13947 Q7 = F-13725 Q6a = QB practical 2] ★ (asked 3 times)
**Q.** Order A → B → C (hrs):

| Job | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| A | 8 | 3 | 7 | 2 | 5 | 1 |
| B | 3 | 4 | 5 | 2 | 1 | 6 |
| C | 8 | 7 | 6 | 9 | 10 | 9 |

<img src="images/aor/u5_gantt_3machines.png" alt="Gantt chart – 3 machines" width="380">

*Fig: Gantt chart – 3 machines*

✍️ **Solution:**
- **Step 1 — Condition:** min A = 1, max B = 6, min C = 6. Since **min C (6) ≥ max B (6)**, the problem can be converted to two **imaginary machines G and H**.
- **Step 2:** G = A + B, H = B + C:

| Job | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| G = A + B | 11 | 7 | 12 | 4 | 6 | 7 |
| H = B + C | 11 | 11 | 11 | 11 | 11 | 15 |

- **Step 3 — Johnson on G, H:**
  - 4 (job 4, G) → left; 6 (job 5, G) → left; 7 (jobs 2, 6, G) → left
  - 11: job 3 has H = 11 → **right (last)**; job 1 → the remaining place
  - **Sequence: 4 – 5 – 2 – 6 – 1 – 3**
- **Step 4 — In–out table:**

| Job | A In–Out | B In–Out | C In–Out |
|---|---|---|---|
| 4 | 0 – 2 | 2 – 4 | 4 – 13 |
| 5 | 2 – 7 | 7 – 8 | 13 – 23 |
| 2 | 7 – 10 | 10 – 14 | 23 – 30 |
| 6 | 10 – 11 | 14 – 20 | 30 – 39 |
| 1 | 11 – 19 | 20 – 23 | 39 – 47 |
| 3 | 19 – 26 | 26 – 31 | 47 – **53** |

- **Answer:** sequence **4-5-2-6-1-3**; **total elapsed time T = 53 hrs**.
- **Idle times:** A = 53 − 26 = **27 hrs**; B = 53 − 21 = **32 hrs**; C = 53 − 49 = **4 hrs**.
- 📝 The teacher's solution of this same question (QP-16) writes **57 hrs**: there, job 4 starts on B at time 6 instead of 2 (its A-out time), and the error carries through. **53 is correct** (checked against all 720 sequences).
- Practice: the teacher's 7 jobs × 3 machines (M1 = 3 8 7 4 9 8 7, M2 = 4 3 2 5 1 4 3, M3 = 6 7 5 11 5 6 12; min M3 5 ≥ max M2 5 ✓) → **1-4-7-6-2-3-5, T = 59 hrs**, idle M1 = 13, M2 = 37, M3 = 7. E-5648 Q7b → **3-2-5-4-1, T = 51**.

### 🧮 Example 5.3 — 2 Jobs × m Machines, Graphical (own example) [F-13094 Q17b, QB-E 3]
**Q.** Job 1: A(2) → B(3) → C(4) → D(6); Job 2: C(4) → A(5) → D(3) → B(2).

<img src="images/aor/u5_two_jobs_graph.png" alt="Graphical method – 2 jobs, 4 machines" width="380">

*Fig: Graphical method – 2 jobs, 4 machines*

✍️ **Steps to write:**
1. Draw **job 1 on the x-axis** (A 0–2, B 2–5, C 5–9, D 9–15) and **job 2 on the y-axis** (C 0–4, A 4–9, D 9–12, B 12–14).
2. **Shade rectangles** where both jobs need the **same machine** (A×A, B×B, C×C, D×D), because both cannot be processed together.
3. From the origin, move **at 45°** (both jobs working), **horizontally** (only job 1) or **vertically** (only job 2), **avoiding shaded areas**, to (15, 14).
4. Best path: job 1 goes first on A and B, job 2 first on C and D, so job 1 waits **3 hrs** for machine D.
5. **T = processing time of job 1 + its idle time = 15 + 3 = 18 hrs** (job 2 finishes at 14).
- 📝 This method is not in the teacher's notes; it is the standard textbook method. QB practical 11 (both jobs in the same order M1–M2–M3: A (4, 7, 3), B (6, 5, 8)) → do **B first: T = 22 hrs**.

(🔍 search: 2 jobs m machines graphical method sequencing)

### 5.4 Queuing Theory — Theory (teacher's notes)

<img src="images/aor/u5_queue_system.png" alt="Single-server queuing system" width="380">

*Fig: Single-server queuing system*

**Def:** Queuing theory is the **mathematical study of the formation, function and congestion of waiting lines (queues)**. Waiting cannot be eliminated, because service facilities are costly, so we **strike a balance between the cost of offering service and the cost of waiting**. Measures used: **average queue length, average waiting time, facility utilisation**.
1. **Elements:** **customers** and **server**. Customers arrive from a **source**; on arrival they are served at once or **wait in the queue**; when service ends, the facility pulls the next customer; an empty queue means the facility is **idle**.
2. **Queue size:** may be finite. **Queue discipline:** **FIFO, LIFO, SIRO** (and priority).
3. **Customer behaviour:** **balking, reneging, jockeying, priorities**.
4. **Channels:** **single channel** (one server), **multi-channel** (several servers). **Types:** **deterministic** (regular arrivals, constant service) and **probabilistic** (random).
5. **Kendall's notation** (a/b/c):(d/e/f), e.g. **(M/M/1):(∞/∞/FIFO)**. Rule: **μ > λ** always (ρ < 1), otherwise queuing theory fails.

**Teacher's formula list (M/M/1)** — λ and μ must be in the **same units** (hrs or mins).

| No. | Measure | Formula |
|---|---|---|
| 3 | Utilisation factor / traffic intensity | $\rho=\lambda/\mu$ |
| 4 | Average queue length | $L_q=\dfrac{\lambda^2}{\mu(\mu-\lambda)}$ |
| 5 | Avg. no. of customers in system | $L_s=\dfrac{\lambda}{\mu-\lambda}$ |
| 6 | Avg. waiting time in queue | $W_Q=\dfrac{\lambda}{\mu(\mu-\lambda)}$ |
| 7 | Avg. waiting time in system | $W_s=\dfrac{1}{\mu-\lambda}$ |
| 8 / 11 | P(system / facility idle) | $P_0=1-\dfrac{\lambda}{\mu}$ |
| 9 | P(n arrivals in time t) | $\dfrac{(\lambda t)^n e^{-\lambda t}}{n!}$ |
| 10 | P(n customers in system) | $P_n=\left(\dfrac{\lambda}{\mu}\right)^n\left(1-\dfrac{\lambda}{\mu}\right)$ |

- 📝 **Watch the teacher's two slips:**
  - In the bank example, "average length of queue" is computed with the $L_s$ formula; use **$L_q$** for queue length.
  - Average idle time = **(1 − ρ) × time period**, not ρ × time.

### 🧮 Example 5.4 — M/M/1 Queue [F-13094 Q16, 2024] ★
**Q.** One cashier; on average 9 customers arrive every 5 min; the cashier serves 10 customers in 5 min. Poisson arrivals, exponential service. Find (a) $L_s$, (b) $L_q$, (c) $W_s$, (d) $W_Q$.

✍️ **Solution:**
- **Given:** model **(M/M/1):(∞/∞/FIFO)**.
  - $\lambda=9/5=1.8$ customers/min
  - $\mu=10/5=2$ customers/min (same units)
  - $\rho=\lambda/\mu=1.8/2=0.9<1$, μ > λ, so the formulas apply
- (a) $L_s=\dfrac{\lambda}{\mu-\lambda}=\dfrac{1.8}{2-1.8}=\dfrac{1.8}{0.2}=$ **9 customers**
- (b) $L_q=\dfrac{\lambda^2}{\mu(\mu-\lambda)}=\dfrac{3.24}{2(0.2)}=\dfrac{3.24}{0.4}=$ **8.1 customers**
- (c) $W_s=\dfrac{1}{\mu-\lambda}=\dfrac{1}{0.2}=$ **5 min**
- (d) $W_Q=\dfrac{\lambda}{\mu(\mu-\lambda)}=\dfrac{1.8}{0.4}=$ **4.5 min**
- **Check:** $L_s=\lambda W_s=1.8\times5=9$ ✓; $W_s=W_Q+\frac1\mu=4.5+0.5=5$ ✓.
- Practice:
  - QB practical 5 (8 customers per 5 min, 10 served per 5 min) → λ = 1.6, μ = 2 per min → **$L_s$ = 4, $L_q$ = 3.2, $W_s$ = 2.5 min, $W_Q$ = 2 min**.
  - Teacher's bank (λ = 30/hr, service 1.5 min → μ = 40/hr) → ρ = **0.75**, $L_s$ = **3**, $L_q$ = **2.25**, $W_Q$ = 30/400 hr = **4.5 min**.
  - Teacher's banking office (one arrival per 10 min, service 6 min) → λ = 6, μ = 10 per hr; ρ = **0.6**; P(idle) = **0.4**; idle time = 0.4 × 60 = **24 min per hour**, or 0.4 × 8 = **3.2 hrs per 8-hr day**.

### 5.5 Birth–Death Process & Finite Queue

<img src="images/aor/u5_birth_death.png" alt="Birth–death state transition diagram" width="380">

*Fig: Birth–death state transition diagram*

**Def:** **Arrival = birth**, **departure = death**; in state n, the arrival rate is $\lambda_n$ and the service rate is $\mu_n$.
- Steady-state balance: $\lambda_{n-1}P_{n-1}+\mu_{n+1}P_{n+1}=(\lambda_n+\mu_n)P_n$.
- $P_n=\dfrac{\lambda_0\lambda_1\cdots\lambda_{n-1}}{\mu_1\mu_2\cdots\mu_n}P_0$; with constant λ, μ this gives the **M/M/1** model, $P_n=\rho^n(1-\rho)$.
- **Finite capacity N**, (M/M/1):(N/FIFO): $P_0=\dfrac{1-\rho}{1-\rho^{N+1}}$, $P_n=P_0\rho^n$ for $n\le N$.
- 📝 Not in the teacher's notes (only M/M/1 is given), but it is in the syllabus and the QB essays.
(🔍 search: birth death process state transition diagram)

### 🧮 Example 5.5 — Finite Queue [H10461 Q6a, 2026]
**Q.** One train handled at a time; the yard holds 2 waiting trains. λ = 6/hr, μ = 12/hr. Find the steady-state probabilities and the average number of trains in the system.

<img src="images/aor/u5_finite_queue.png" alt="State diagram of the train yard" width="380">

*Fig: State diagram of the train yard*

✍️ **Solution:**
- **Given:** maximum in system **N = 1 + 2 = 3**; $\rho=6/12=0.5$; model **(M/M/1):(3/FIFO)**.
- $P_0=\dfrac{1-\rho}{1-\rho^{N+1}}=\dfrac{0.5}{1-0.5^4}=\dfrac{0.5}{0.9375}=\dfrac{8}{15}=$ **0.533**
- $P_1=P_0\rho=\dfrac4{15}=$ **0.267**; $P_2=\dfrac2{15}=$ **0.133**; $P_3=\dfrac1{15}=$ **0.067** (sum = 1 ✓)
- $L_s=\sum nP_n=0\left(\tfrac{8}{15}\right)+1\left(\tfrac4{15}\right)+2\left(\tfrac2{15}\right)+3\left(\tfrac1{15}\right)=\dfrac{4+4+3}{15}=\dfrac{11}{15}$
- **Answer:** $P_0=8/15$, $P_1=4/15$, $P_2=2/15$, $P_3=1/15$; **average trains in system ≈ 0.73**.

#### Unit 5 — mistakes to avoid
- Johnson: a minimum on **M₁ → left (front)**, on **M₂ → right (back)**.
- For 3 machines, **write the condition check** before forming G and H.
- In the in–out table, a job starts on the next machine at **max(its own out-time, that machine's previous out-time)**.
- Queuing: convert λ and μ to the **same time unit** first; queue length uses **$L_q$**, not $L_s$.

---

## A6. Question-Bank Practical Problems — Final Answers (Units 3, 4, 5)

Checked by script (linprog, enumeration or exact fractions). Solve each yourself using the method of the matching example, then compare.

**Unit 3** (method → Example 3.x)

| QB | Problem | Answer |
|---|---|---|
| 1 | VAM + optimum, 3×4 (4 8 8 10 / 16 24 16 30 / 8 16 24 20) | Optimal cost **476** |
| 2 | 3×5 (1 9 13 36 51 / …) = F-13725 Q4 | Optimal cost **2700** |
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

**Unit 4** (method → Example 4.x)

| QB | Problem | Answer |
|---|---|---|
| 1 | ₹60,000, 12%, running 14,000 then +1,600 | Replace after **11 years** (W = 25,797.9) |
| 2 | 4×4 game | No saddle point; **V = 61/19 ≈ 3.21**; A (0, 0, 5/19, 14/19), B (0, 0, 3/19, 16/19) |
| 3 | 10,000 resistors, ₹10 / ₹3.50 | **Group every 3 months** (₹21,837.6 < ₹24,875.6) |
| 4 | ₹61,000, scrap 10,000 | Replace at end of **6th year** (ATC 14,250) |
| 5 | 4×4 game | **V = 8/3**; A (1/3, 2/3, 0, 0), B (0, 0, 2/3, 1/3) |
| 6 | = F-13725 Q5a | End of **5th year** (3020) |
| 7 | = F-13725 Q5b | **V = 15/4** |
| 8 | ₹5000, running 400…1800 | ATC 5400, 3000, 2300, 2050, **2000** → at least 5 years (still falling where the data ends) |
| 9 | ₹10,000, running 1000…3000 | ATC 11000, 6250, 4900, **4425** → at least 4 years (still falling where the data ends) |
| 10 | ₹8000, 10%, 3 years | W(1) = 9000, W(2) = 5571.4, W(3) = 4703.9 (falling; method only) |
| 11 | 100 bulbs | Method only: compare $\frac{N c_i}{\text{mean life}}$ with min $\frac{N c_g + c_i\sum N_k}{t}$ |
| 12 | [[4, 2], [3, 5]] | **No saddle point** (3 ≠ 4); x = 1/2, y = 3/4, **V = 7/2** |
| 13 | [[3, 1], [2, 4]] | x = 1/2, y = 3/4, **V = 5/2** |
| 14 | [[2, 6, 4], [5, 3, 7]] | **V = 4**; A (1/3, 2/3), B (1/2, 1/2, 0) |

**Unit 5** (method → Example 5.x)

| QB | Problem | Answer |
|---|---|---|
| 1 | 6 jobs × 3 machines (A–F) | Condition **not satisfied** (min M1 6 < max M2 14; min M3 8 < 14); best by trial **A-C-D-F-B-E, T = 94** |
| 2 | = Example 5.2 | **4-5-2-6-1-3, T = 53** |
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

---

# PART B — UNITS 1 & 2

## B1. Two-Mark Questions with Answers (Units 1, 2)
1. **Define OR.** [F-13094] (Application of **scientific methods** to complex problems of managing large systems of **men, machines, materials and money**, to give a **quantitative basis for decisions**.)
2. **Give a layman example of OR.** [H26461] (Choosing the **shortest route** to college, planning a **monthly budget**, choosing the **shortest queue**.)
3. **Applications of OR.** [F-13947] (**Finance, marketing, production scheduling, transportation, inventory, personnel, defence, project management (PERT/CPM)**.)
4. **What is an LPP? When is the graphical method used?** [H26461] (**Optimisation of a linear objective function** subject to **linear constraints** and **non-negativity**. Graphical method: only when there are **two decision variables**.)
5. **Objective function and feasible region.** [F-13725] (Objective function: the **linear function (profit/cost) to be optimised**. Feasible region: the **common region satisfying all constraints** and non-negativity.)
6. **Standard form of LPP.** [F-13725] (All constraints are **equations** (using slack/surplus), all **$b_i\ge0$**, all **$x_j\ge0$**.)
7. **Feasible, optimal, unbounded and infeasible solutions.** [H10461, E-5648] (Feasible: satisfies all constraints. Optimal: feasible and gives the **best Z**. Unbounded: Z can increase **indefinitely**. Infeasible: **no point satisfies all constraints**.)
8. **Degeneracy in LPP.** [F-13094] (A **basic variable takes the value zero**; caused by a **tie in the minimum ratio**; may lead to **cycling**.)
9. **Slack vs surplus vs artificial variable.** (Slack: **added to ≤**. Surplus: **subtracted from ≥**. Artificial: **added to ≥ and =** to get the initial basis, with penalty −M.)
10. **What is duality / features of duality?** [H26461, F-13947] (Every LPP (**primal**) has a mirror **dual** built from the same data; **dual of dual = primal**; **$Z^*_{primal}=W^*_{dual}$**; dual variables = **shadow prices**.)
11. **Differentiate primal and dual.** [F-13094, E-5648, H10461] (Max ↔ Min; constraints ↔ variables; RHS ↔ objective coefficients; matrix **transposed**; ≤ ↔ ≥.)
12. **How does dual simplex differ from simplex?** [F-13094] (Simplex: **feasible → optimal**, entering variable chosen first. Dual simplex: **optimal but infeasible → feasible**, **leaving variable chosen first**, no artificial variables.)
13. **Critical path.** (The **longest path** in the network; its activities have **zero total float**; its length = **project duration**.)
14. **Total float.** ($TF=LS-ES=LF-EF$; how long an activity can be delayed **without delaying the project**.)
15. **PERT vs CPM.** (PERT: **probabilistic**, **3 time estimates**, R&D projects. CPM: **deterministic**, **1 time estimate**, time–cost trade-off/crashing.)
16. **Cost slope.** ($\dfrac{CC-NC}{NT-CT}$ = **extra cost per unit time saved** by crashing.)

## B2. Long-Answer Topics — Units 1, 2
1. ★ **Simplex method** (asked in every paper): H26461 Q2, H10461 Q2b, F-13725 Q2, F-13947 Q2, F-13094 Q11 → 🧮 Example 1.2
2. ★ **Graphical method:** H10461 Q2a → 🧮 Example 1.1
3. ★ **Big-M method:** E-5648 Q2, F-13947 Q3 → 🧮 Example 1.3
4. ★ **Write the dual:** E-5648 Q3a, F-13725 Q3a → 🧮 Example 2.1
5. ★ **Dual simplex:** H26461 Q3, H10461 Q3, E-5648 Q3b, F-13725 Q3b, F-13094 Q12 → 🧮 Example 2.2
6. **CPM / PERT / crashing:** in the syllabus and teacher's notes but not in the papers seen → 🧮 Examples 2.3–2.5
7. Theory: OR definition, characteristics, phases, models, scope; LPP assumptions; degeneracy, unbounded and infeasible solutions.

---

## B3. Unit 1 — Introduction to OR & Linear Programming

### 1.0 OR — Definition, Characteristics, Phases, Models

<img src="images/aor/u1_or_phases.png" alt="Phases of OR" width="380">

*Fig: Phases of OR*

**Def (OR Society of Great Britain):** **Operations Research** is the **application of scientific methods** to complex problems arising in the direction and management of large systems of **men, machines, materials and money** in industry, business, government and defence.
- **ORSA:** scientifically deciding how to **best design and operate man–machine systems**, usually requiring **allocation of scarce resources**.
- **Characteristics:** **decision making**, **inter-disciplinary team**, **scientific approach**, **wholistic (system) approach**, **objective (optimal) approach**.
- **Origin:** F.W. **Taylor**; **World War II** military teams (Britain); OR Society of India **1959**; journal **OPSEARCH 1963**.
- **Phases:** **formulate problem → construct model → solve model → test/validate → establish controls → implement**.
- **Models:** by structure: **iconic, analogue, mathematical**; by function: **descriptive, prescriptive**; by nature: **deterministic, probabilistic**; by time: **static, dynamic**; by method: **analytical, simulation, heuristic**.
- **Basic OR models:** **allocation** (LPP, TP, AP), **queuing**, **game theory**, **replacement**, **inventory (EOQ)**.
- **Scope:** finance, marketing, production, facilities planning, maintenance, personnel, defence, projects.
- **Limitations:** some factors cannot be **quantified**, needs **computers**, **costly and time-consuming**.

### 1.1 Linear Programming — Basics

<img src="images/aor/u1_lpp_cases.png" alt="Four graphical cases of an LPP" width="380">

*Fig: Four graphical cases of an LPP*

**Def:** **LPP** = **optimisation (max/min) of a linear objective function** of decision variables subject to **linear constraints** and **non-negativity**.
- **Components:** **decision variables**, **objective function**, **constraints**, **non-negativity**.
- **Assumptions:** **proportionality, additivity, divisibility, certainty**.
- **Formulation steps:** 1. define **decision variables**; 2. write the **objective** (profit → max, cost → min); 3. write the **constraints**; 4. add **$x_j\ge0$**.
- **Basic solution:** set (no. of variables − no. of equations) variables = 0 and solve; **BFS** = basic solution with all values ≥ 0 (a corner point).
- **Graphical cases:** unique optimum, **multiple optima**, **unbounded**, **infeasible**.

### 🧮 Example 1.1 — Graphical Method [H10461 Q2a, 2026] ★
**Q.** Max $Z=15x_1+10x_2$; $4x_1+6x_2\le360$, $3x_1\le180$, $5x_2\le200$, $x_1,x_2\ge0$.

<img src="images/aor/u1_graphical_method.png" alt="Graphical solution" width="380">

*Fig: Graphical solution*

✍️ **Solution:**
- **Step 1 — Convert the constraints to equations and find the intercepts:**
  - $4x_1+6x_2=360$ → (90, 0), (0, 60)
  - $3x_1=180$ → $x_1=60$ (vertical line)
  - $5x_2=200$ → $x_2=40$ (horizontal line)
- **Step 2:** plot the lines; the **feasible region** is the area common to all three (towards the origin) in the first quadrant. (🔍 search: graphical method LPP feasible region)
- **Step 3 — Corner points:** O(0, 0), A(60, 0), B: $x_1=60$ on line 1 gives $6x_2=120$, so $x_2=20$ → (60, 20); C: $x_2=40$ on line 1 gives $4x_1=120$, so $x_1=30$ → (30, 40); D(0, 40).
- **Step 4 — Evaluate Z:**

| Corner | $(x_1,x_2)$ | $Z=15x_1+10x_2$ |
|---|---|---|
| O | (0, 0) | 0 |
| A | (60, 0) | 900 |
| B | (60, 20) | **1100** |
| C | (30, 40) | 850 |
| D | (0, 40) | 400 |

- **Answer:** $x_1=60$, $x_2=20$, **$Z_{max}=1100$** (unique optimum at corner B).

### 1.2 Simplex Method — Algorithm (Dantzig, 1947)

<img src="images/aor/u1_simplex_flow.png" alt="Simplex method flowchart" width="380">

*Fig: Simplex method flowchart*

1. **Min → Max:** Min Z = −Max(−Z); make all **$b_i\ge0$**.
2. Add **slack** (≤), **surplus** (≥), **artificial** (≥, =) → **standard form**; slacks form the **initial basis**.
3. Compute **$\Delta_j=Z_j-C_j$**; if **all $\Delta_j\ge0$** → **optimal**.
4. **Entering variable (key column):** most negative $\Delta_j$.
5. **Leaving variable (key row):** minimum **ratio $X_B/a_{ik}$** over $a_{ik}>0$; if there is no positive ratio → **unbounded**.
6. **Key element** → make it 1; make the other entries of the key column 0 by row operations; repeat from step 3.
- 📝 The notes say "largest positive in $Z-C_j$" once, but their worked tables use **most negative $Z_j-C_j$**. Write **most negative $Z_j-C_j$**. The notes also print the year as "1974" once; the correct year is **1947**.

### 🧮 Example 1.2 — Simplex Method [H26461 Q2, 2026] ★
**Q.** Max $Z=15x_1+10x_2$; $4x_1+6x_2\le360$, $3x_1\le180$, $5x_2\le200$, $x_1,x_2\ge0$.

✍️ **Solution:**
- **Step 1:** the given objective function is of **maximisation type** and all constraints are **≤**, so **add slack variables** $s_1,s_2,s_3$:
  - $4x_1+6x_2+s_1=360$
  - $3x_1+s_2=180$
  - $5x_2+s_3=200$
  - Max $Z=15x_1+10x_2+0s_1+0s_2+0s_3$
- **Step 2 — IBFS:** $x_1=x_2=0$ gives $s_1=360$, $s_2=180$, $s_3=200$.

**Table I** ($C_j$ shown in brackets)

| $C_B$ | BV | $X_B$ | $x_1$ (15) | $x_2$ (10) | $s_1$ (0) | $s_2$ (0) | $s_3$ (0) | Ratio |
|---|---|---|---|---|---|---|---|---|
| 0 | $s_1$ | 360 | 4 | 6 | 1 | 0 | 0 | 360/4 = 90 |
| 0 | $s_2$ | 180 | **[3]** | 0 | 0 | 1 | 0 | 180/3 = **60** ← |
| 0 | $s_3$ | 200 | 0 | 5 | 0 | 0 | 1 | – |
| | $Z_j-C_j$ | Z = 0 | **−15** ↑ | −10 | 0 | 0 | 0 | |

- Most negative $\Delta_j=-15$ → **$x_1$ enters**; min ratio 60 → **$s_2$ leaves**; key element **3**.

**Table II**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $s_3$ | Ratio |
|---|---|---|---|---|---|---|---|---|
| 0 | $s_1$ | 120 | 0 | **[6]** | 1 | −4/3 | 0 | 120/6 = **20** ← |
| 15 | $x_1$ | 60 | 1 | 0 | 0 | 1/3 | 0 | – |
| 0 | $s_3$ | 200 | 0 | 5 | 0 | 0 | 1 | 200/5 = 40 |
| | $Z_j-C_j$ | Z = 900 | 0 | **−10** ↑ | 0 | 5 | 0 | |

- **$x_2$ enters**, **$s_1$ leaves**, key element **6**.

**Table III**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $s_3$ |
|---|---|---|---|---|---|---|---|
| 10 | $x_2$ | 20 | 0 | 1 | 1/6 | −2/9 | 0 |
| 15 | $x_1$ | 60 | 1 | 0 | 0 | 1/3 | 0 |
| 0 | $s_3$ | 100 | 0 | 0 | −5/6 | 10/9 | 1 |
| | $Z_j-C_j$ | **Z = 1100** | 0 | 0 | 5/3 | 25/9 | 0 |

- All $\Delta_j\ge0$, so the solution is **optimal**.
- **Answer:** $x_1=60$, $x_2=20$, **$Z_{max}=1100$** (same as the graphical answer ✓).
- Practice answers:
  - H10461 Q2b → (200, 600), Z = 2600
  - F-13094 Q11 → (3, 3), Z = 15
  - F-13947 Q2 → (16, 4, 0), Z = 88 (degenerate)
  - F-13725 Q2 → Z ≈ 9944

### 1.3 Big-M (Penalty) Method — Steps (teacher's notes)
1. If the objective is **minimisation**, convert it to **maximisation** (multiply by −1).
2. Check that all **$b_i$ are non-negative**.
3. Introduce **slack** (≤) and **surplus** (≥) variables.
4. Introduce an **artificial variable** in every **≥ and =** constraint; give it **−M** in the Max objective.
5. Solve by simplex; an artificial variable that **leaves can be dropped**.
6. If an artificial variable is **in the final basis with a positive value** → **no feasible solution**.

### 🧮 Example 1.3 — Big-M Method [E-5648 Q2, 2023] ★
**Q.** Max $Z=3x_1-x_2$; $2x_1+x_2\le2$, $x_1+3x_2\ge3$, $x_2\le4$, $x_1,x_2\ge0$.

<img src="images/aor/u1_bigm_graph.png" alt="Graph check of the Big-M answer" width="380">

*Fig: Graph check of the Big-M answer*

✍️ **Solution:**
- **Step 1:** the given objective function is of **maximisation type**, and all $b_i\ge0$.
- **Step 2:** constraint 2 is **≥**, so **subtract a surplus variable $s_2$ and add an artificial variable $A_1$**; constraints 1 and 3 get **slacks** $s_1$, $s_3$:
  - $2x_1+x_2+s_1=2$
  - $x_1+3x_2-s_2+A_1=3$
  - $x_2+s_3=4$
  - Max $Z=3x_1-x_2+0s_1+0s_2+0s_3-MA_1$
- **Step 3 — IBFS:** $s_1=2$, $A_1=3$, $s_3=4$.

**Table I**

| $C_B$ | BV | $X_B$ | $x_1$ (3) | $x_2$ (−1) | $s_1$ (0) | $s_2$ (0) | $s_3$ (0) | $A_1$ (−M) | Ratio |
|---|---|---|---|---|---|---|---|---|---|
| 0 | $s_1$ | 2 | 2 | 1 | 1 | 0 | 0 | 0 | 2/1 = 2 |
| −M | $A_1$ | 3 | 1 | **[3]** | 0 | −1 | 0 | 1 | 3/3 = **1** ← |
| 0 | $s_3$ | 4 | 0 | 1 | 0 | 0 | 1 | 0 | 4/1 = 4 |
| | $Z_j-C_j$ | Z = −3M | −M−3 | **−3M+1** ↑ | 0 | M | 0 | 0 | |

- −3M + 1 is the most negative → **$x_2$ enters**; **$A_1$ leaves** (drop its column); key element **3**.

**Table II**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $s_3$ | Ratio |
|---|---|---|---|---|---|---|---|---|
| 0 | $s_1$ | 1 | **[5/3]** | 0 | 1 | 1/3 | 0 | 1 ÷ 5/3 = **3/5** ← |
| −1 | $x_2$ | 1 | 1/3 | 1 | 0 | −1/3 | 0 | 1 ÷ 1/3 = 3 |
| 0 | $s_3$ | 3 | −1/3 | 0 | 0 | 1/3 | 1 | – |
| | $Z_j-C_j$ | Z = −1 | **−10/3** ↑ | 0 | 0 | 1/3 | 0 | |

- **$x_1$ enters**, **$s_1$ leaves**, key element **5/3**.

**Table III**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $s_3$ |
|---|---|---|---|---|---|---|---|
| 3 | $x_1$ | 3/5 | 1 | 0 | 3/5 | 1/5 | 0 |
| −1 | $x_2$ | 4/5 | 0 | 1 | −1/5 | −2/5 | 0 |
| 0 | $s_3$ | 16/5 | 0 | 0 | 1/5 | 2/5 | 1 |
| | $Z_j-C_j$ | **Z = 1** | 0 | 0 | 2 | 1 | 0 |

- All $\Delta_j\ge0$ and no artificial variable remains in the basis, so the solution is **optimal**.
- **Answer:** $x_1=3/5$, $x_2=4/5$, **$Z_{max}=3(3/5)-4/5=1$**.
- Practice: F-13947 Q3, Min $20x_1+10x_2$ (convert to Max −Z; two ≥ constraints → two surplus + two artificial variables) → **Z = 100** at (5/3, 20/3); alternate optimum (0, 10).

### 1.4 Degeneracy, Unbounded, Infeasible, Alternate Optima

<img src="images/aor/u1_lpp_cases.png" alt="Four graphical cases of an LPP" width="380">

*Fig: Four graphical cases of an LPP*

| Case | How to detect in simplex | Graph |
|---|---|---|
| **Degeneracy** | A **basic variable = 0**; **tie in min ratio** | 3+ lines through one corner |
| **Unbounded** | **No positive ratio** in the key column | Region open in the improving direction |
| **Infeasible** | **Artificial variable > 0** in the final table | No common region |
| **Alternate optima** | **$\Delta_j=0$ for a non-basic** variable | Objective line parallel to a constraint edge |

- **Degeneracy cure:** divide the tied rows by the key-column element and compare the **unit-matrix columns** in order (or perturb with ε); the danger is **cycling**.

---

## B4. Unit 2 — Duality & Network Analysis

### 2.0 Duality — Theory (teacher's notes)

<img src="images/aor/u2_duality.png" alt="Primal to dual conversion" width="380">

*Fig: Primal to dual conversion*

**Def:** Every LPP (**primal**) has an associated **"mirror image"** problem (**dual**) built from the **same data**; the dual is unique.
1. **Max primal:** make all constraints **≤** (Min primal: all **≥**), multiplying by −1 where needed.
2. **Objective:** Max ↔ Min.
3. **RHS of primal → objective coefficients of dual**, and **objective coefficients of primal → RHS of dual**.
4. **No. of dual variables = no. of primal constraints**; **coefficient matrix transposed**.
5. Dual variables ≥ 0; a primal **"=" constraint → dual variable unrestricted**.
- **Features/theorems:** **dual of dual = primal**; **weak duality** $Z\le W$; **strong duality** $Z^*=W^*$; primal **unbounded → dual infeasible**; **complementary slackness**; dual values = **$\Delta_j$ of the slack columns** in the final primal table = **shadow prices** (Example 1.2: $y_1=5/3$, $y_2=25/9$, $y_3=0$; $360(5/3)+180(25/9)=1100$ ✓).
- **Advantages:** fewer computations when the primal has **many constraints**; **checks** the primal answer; **economic interpretation**.

### 🧮 Example 2.1 — Write the Dual [E-5648 Q3a, 2023]
**Q.** Min $Z=20x_1+30x_2$; $x_1+2x_2\le20$, $x_1+x_2\le12$, $5x_1+x_2\le4$, $x_1,x_2\ge0$.

✍️ **Solution:**
- **Step 1:** the given problem is of **minimisation type**, so all constraints must be **≥**. Multiply each by −1:
  - $-x_1-2x_2\ge-20$
  - $-x_1-x_2\ge-12$
  - $-5x_1-x_2\ge-4$
- **Step 2:** 3 constraints → **3 dual variables** $y_1,y_2,y_3$; 2 variables → **2 dual constraints**.
- **Step 3 — Dual:** Max $W=-20y_1-12y_2-4y_3$ subject to:
  - $-y_1-y_2-5y_3\le20$
  - $-2y_1-y_2-y_3\le30$
  - $y_1,y_2,y_3\ge0$
- (Check: both optima are 0 → $Z^*=W^*$ ✓.)

### 2.1 Dual Simplex Method — Steps (teacher's notes)
1. Convert to **maximisation**.
2. Write all constraints in **≤ form** (multiply ≥ by −1).
3. Add **slack variables**; write the initial table.
4. Initial table must be **optimal**: all **$\Delta_j=Z_j-C_j\ge0$** (otherwise the method is not applicable).
5. If all **$X_B\ge0$** → optimal and feasible, **stop**.
6. **Leaving variable** = row with the **most negative $X_B$**.
7. **Entering variable** = **min $\left|\dfrac{\Delta_j}{a_{rj}}\right|$ over $a_{rj}<0$** (no $a_{rj}<0$ → **infeasible**).
8. Pivot (key element → 1, rest of the column → 0); repeat.

### 🧮 Example 2.2 — Dual Simplex [F-13725 Q3b, 2024] ★ (two iterations, good practice)
**Q.** Min $Z=3x_1+x_2$; $x_1+x_2\ge1$, $2x_1+3x_2\ge2$, $x_1,x_2\ge0$.

✍️ **Solution:**
- **Step 1:** the given objective function is of **minimisation type**; convert to Max: **Max $Z'=-3x_1-x_2$**.
- **Step 2:** constraints are **≥**, so **multiply by −1**:
  - $-x_1-x_2\le-1$
  - $-2x_1-3x_2\le-2$
- **Step 3:** **add slack variables:** $-x_1-x_2+s_1=-1$; $-2x_1-3x_2+s_2=-2$.

**Table I**

| $C_B$ | BV | $X_B$ | $x_1$ (−3) | $x_2$ (−1) | $s_1$ (0) | $s_2$ (0) |
|---|---|---|---|---|---|---|
| 0 | $s_1$ | −1 | −1 | −1 | 1 | 0 |
| 0 | $s_2$ | **−2** ← | −2 | **[−3]** | 0 | 1 |
| | $Z_j-C_j$ | Z′ = 0 | 3 | 1 | 0 | 0 |
| | Ratio $\lvert\Delta_j/a_{2j}\rvert$ | | 3/2 | **1/3** ↑ | – | – |

- All $\Delta_j\ge0$ (optimal) but $X_B<0$ (infeasible). Most negative $X_B=-2$ → **$s_2$ leaves**; min ratio 1/3 → **$x_2$ enters**; key element **−3**.

**Table II**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ |
|---|---|---|---|---|---|---|
| 0 | $s_1$ | **−1/3** ← | −1/3 | 0 | 1 | **[−1/3]** |
| −1 | $x_2$ | 2/3 | 2/3 | 1 | 0 | −1/3 |
| | $Z_j-C_j$ | Z′ = −2/3 | 7/3 | 0 | 0 | 1/3 |
| | Ratio | | 7 | – | – | **1** ↑ |

- **$s_1$ leaves**; ratios 7 and 1 → **$s_2$ enters**; key element **−1/3**.

**Table III**

| $C_B$ | BV | $X_B$ | $x_1$ | $x_2$ | $s_1$ | $s_2$ |
|---|---|---|---|---|---|---|
| 0 | $s_2$ | 1 | 1 | 0 | −3 | 1 |
| −1 | $x_2$ | 1 | 1 | 1 | −1 | 0 |
| | $Z_j-C_j$ | Z′ = −1 | 2 | 0 | 1 | 0 |

- All $X_B\ge0$ and all $\Delta_j\ge0$, so the solution is **optimal and feasible**.
- **Answer:** $x_1=0$, $x_2=1$, **Min Z = −(−1) = 1**.
- Practice:
  - H10461 Q3: Max $-2x_1-3x_2$ → one iteration → **(5, 0), Z = −10**.
  - E-5648 Q3b → **(2, 0), Z = 2**.
  - H26461 Q3 (mixed ≥/≤) → after one dual-simplex step the table is not optimal, so continue with the ordinary simplex → **(7, 0), Z = 21**.
- **Simplex vs dual simplex:** simplex goes feasible → optimal and **chooses the entering variable first**; dual simplex goes optimal → feasible and **chooses the leaving variable first**.

### 2.2 Network Analysis — Terms (teacher's notes)

<img src="images/aor/u2_network_terms.png" alt="Merge, burst and dummy activities" width="380">

*Fig: Merge, burst and dummy activities*

- **Activity** (consumes time, arrow), **event/node** (start/finish point, no time), **merge event** (several activities end), **burst event** (several start).
- **Dummy activity:** **zero time**, **dotted arrow**; used so that no two activities share both start and end nodes, and to show **logical dependency**.
- **Dangling activity:** has no successor; join it to the end node with a dummy.
- **Critical path:** the **longest path** = **minimum project duration**; critical activities have **TF = 0**.
- **Forward pass** (ES, EF; take the **max** at merges); **backward pass** (LF, LS; take the **min** at bursts).
- **Floats:** $TF=LS-ES$; $FF=E_j-E_i-t_{ij}$; $IF=\max(0,\ E_j-L_i-t_{ij})$.
(🔍 search: network diagram dummy activity Fulkerson rule)

### 🧮 Example 2.3 — CPM (own example)
**Q.** A(1-2, 3), B(1-3, 4), C(2-4, 6), D(3-4, 2), E(3-5, 5), F(4-5, 4) days.

<img src="images/aor/u2_cpm_network.png" alt="CPM network with E and L values" width="380">

*Fig: CPM network with E and L values*

✍️ **Solution:**
- **Forward pass:** $E_1=0$, $E_2=3$, $E_3=4$, $E_4=\max(3+6,\ 4+2)=9$, $E_5=\max(9+4,\ 4+5)=13$.
- **Backward pass:** $L_5=13$, $L_4=9$, $L_3=\min(9-2,\ 13-5)=7$, $L_2=3$, $L_1=0$.

| Act | t | ES | EF | LS | LF | TF | FF | IF |
|---|---|---|---|---|---|---|---|---|
| A | 3 | 0 | 3 | 0 | 3 | **0** | 0 | 0 |
| B | 4 | 0 | 4 | 3 | 7 | 3 | 0 | 0 |
| C | 6 | 3 | 9 | 3 | 9 | **0** | 0 | 0 |
| D | 2 | 4 | 6 | 7 | 9 | 3 | 3 | 0 |
| E | 5 | 4 | 9 | 8 | 13 | 4 | 4 | 1 |
| F | 4 | 9 | 13 | 9 | 13 | **0** | 0 | 0 |

- **Answer:** critical path **A → C → F (1-2-4-5)**; **project duration = 13 days**.

### 🧮 Example 2.4 — PERT Probability (own example)
**Q.** Critical activities A(1, 3, 5), C(3, 6, 9), F(2, 4, 6) as $(t_o,t_m,t_p)$. Find the probability of finishing in 15 days.

<img src="images/aor/u2_pert_curve.png" alt="Normal curve for PERT probability" width="380">

*Fig: Normal curve for PERT probability*

✍️ **Solution:**
- $t_e=\dfrac{t_o+4t_m+t_p}{6}$: A = 18/6 = 3, C = 36/6 = 6, F = 24/6 = 4 → **$T_E=13$**.
- $\sigma^2=\left(\dfrac{t_p-t_o}{6}\right)^2$: A = 0.444, C = 1, F = 0.444 → sum = 1.889 → **$\sigma=1.374$**.
- $Z=\dfrac{T_S-T_E}{\sigma}=\dfrac{15-13}{1.374}=1.46$ → normal table Φ(1.46) = 0.9279 → **P ≈ 92.8%**.

### 🧮 Example 2.5 — Crashing (own example)
**Q.** Paths A–C and B–D. (Normal time / crash time in days, cost slope in ₹/day): A 4/2, 100; C 5/3, 150; B 3/2, 80; D 4/3, 60. Normal direct cost ₹2000; indirect cost ₹200/day.

<img src="images/aor/u2_crashing.png" alt="Crashing – cost against duration" width="380">

*Fig: Crashing – cost against duration*

✍️ **Solution:**
- **Cost slope** $=\dfrac{CC-NC}{NT-CT}$ (given).
- **Normal:** A–C = 9 days (critical); B–D = 7. Total = 2000 + 9 × 200 = **₹3800**.

| Step | Crash | Duration | Direct | Indirect | Total |
|---|---|---|---|---|---|
| 0 | – | 9 | 2000 | 1800 | 3800 |
| 1 | A by 1 (₹100 < ₹200) | 8 | 2100 | 1600 | 3700 |
| 2 | A by 1 → both paths critical | 7 | 2200 | 1400 | **3600** |
| 3 | C + D together (₹210 > ₹200) | 6 | 2410 | 1200 | 3610 ↑ |

- **Answer:** **optimum duration = 7 days**, **minimum total cost = ₹3600** (stop, because further crashing raises the total cost).
- **Rules:** crash only **critical** activities, the **lowest slope first**, never below the **crash time**, and crash **all parallel critical paths** together.

---

## Syllabus Checklist
**Unit 3:** [x] TP formulation · [x] IBFS NWC/LCM/VAM · [x] MODI · [x] unbalanced/max/prohibited TP · [x] degeneracy in TP · [x] Hungarian method · [x] max and unbalanced AP · [x] TSP
**Unit 4:** [x] replacement intro · [x] money value constant · [x] money value changing · [x] individual and group replacement · [x] game theory intro, zero-sum · [x] maximin–minimax, saddle point · [x] dominance · [x] 2×2 mixed · [x] graphical 2×n / m×2
**Unit 5:** [x] sequencing assumptions and types · [x] n × 2 Johnson · [x] n × 3 · [x] 2 × m graphical · [x] queuing elements, Kendall · [x] M/M/1 · [x] birth–death, finite queue
**Unit 1:** [x] OR definition, scope, phases, models · [x] LPP formulation · [x] graphical · [x] simplex · [x] Big-M · [x] degeneracy, unbounded, infeasible
**Unit 2:** [x] duality, primal–dual relations · [x] dual simplex · [x] PERT and CPM · [x] crashing
