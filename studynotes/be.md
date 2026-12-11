# Basic Electronics (ES301EC) — Exam Notes (from college notes)
**bold** = must-write keywords · 🔍 = google it for diagram · ★ = in teacher's important-question list · ⚠ = error in the college notes (correct version given) · *(textbook)* = not in the notes, added for completeness

> Sources (only `studynotes/BE/`): `CIE 2 important Questions.docx`, `UNIT-3.docx.pdf`, `UNIT-4.docx-1-16.pdf`, `UNIT 4 TOTAL.pdf`, `unit 4 Precition Rectifier.docx`, `Schmit Trigger.docx`, `UNIT-5.docx.pdf`, `BE UNIT-1.pdf`, `BE UNIT-2.pdf.pdf`, `BE unit1& 2.txt`, `Diode current Eq problems.docx`, `be_all_units.pdf`. Where the notes differ from textbook values, the notes are followed and a one-line remark is added.

---

## ⭐ CIE-2 / Unit Test 2 Important Questions
(Every question in "CIE 2 important Questions.docx", in the same order. All are ★.)

### Unit 3 — Feedback Amplifiers & Oscillators (20)

**Q1. Explain negative feedback with block diagram and obtain expression for its closed-loop gain.** (🔍 search: feedback amplifier block diagram source mixer sampler)

![Negative Feedback Amplifier — Block Diagram](images/be/u3_q1_negative_feedback_block.png)

*Fig: Negative Feedback Amplifier — Block Diagram*

1. **Feedback** = injecting a fraction of the output energy back to the input. In **negative feedback** the feedback voltage/current is **out of phase** with the input and **opposes** it.
2. **Blocks:** **signal source** ($V_s$ with $R_s$, or $I_s$ with $R_s$) → **mixer/comparator** (series or shunt) → **basic amplifier** (open-loop gain $A=V_o/V_i$) → **sampling network** (voltage or current) → **feedback network** (β = $V_f/V_o$, made of R, L, C) → back to the mixer.
3. The feedback network gives $V_f=\beta V_o$. For negative feedback the mixer subtracts it: $V_i=V_s-V_f=V_s-\beta V_o$.
4. The output is $V_o=AV_i=A(V_s-\beta V_o)$, so $V_o(1+A\beta)=AV_s$.
5. **Closed-loop gain:** $A_f=\frac{V_o}{V_s}=\frac{A}{1+A\beta}$; **loop gain** $=A\beta$.
6. Since $1+A\beta>1$, $A_f<A$: the gain falls, but it becomes **stable** (if $A\beta\gg1$, $A_f\approx1/\beta$).

**Q2. Explain positive feedback with block diagram and obtain expression for its closed-loop gain.** (🔍 search: positive feedback amplifier block diagram)

![Positive Feedback Amplifier — Block Diagram](images/be/u3_q2_positive_feedback_block.png)

*Fig: Positive Feedback Amplifier — Block Diagram*

1. In **positive feedback** the fed-back voltage/current is **in phase** with the input and **aids** it.
2. **Blocks:** the same as Q1 (source, mixer, basic amplifier A, sampler, feedback network β).
3. The mixer adds: $V_i=V_s+V_f=V_s+\beta V_o$.
4. $(V_s+\beta V_o)A=V_o$, so $AV_s+A\beta V_o=V_o$ and $AV_s=V_o(1-A\beta)$.
5. **Closed-loop gain:** $A_f=\frac{V_o}{V_s}=\frac{A}{1-A\beta}$, where $A\beta$ is the **loop gain**; $A_f>A$.
6. If $A\beta=1$, $A_f=\infty$: there is output without any input, so the amplifier works as an **oscillator**.

**Q3. Explain the term negative feedback. What are the advantages of negative feedback?**
1. **Negative feedback:** the feedback energy (voltage or current) is **out of phase** with the input and opposes it; $A_f=\frac{A}{1+A\beta}$.
2. **Need:** every high-gain amplifier also amplifies **noise/hum** (caused by temperature changes and stray electric and magnetic fields). Feeding back part of the output in **phase opposition** reduces this noise.
3. **Advantages (notes):** **stability of gain improved**, **reduction in distortion**, **reduction in noise**.
4. **Increase in input impedance** and **decrease in output impedance**. *(This is true for voltage-series feedback; in general it depends on the topology, see Q5.)*
5. **Increase in bandwidth** and **increase in the range of uniform operation**.
6. **Only drawback:** the **gain is reduced** by the factor $(1+A\beta)$.

**Q4. Differentiate positive feedback and negative feedback.**

| Parameter | Positive feedback | Negative feedback |
|---|---|---|
| Feedback vs input signal | **In phase** | **Out of phase** |
| Overall phase shift | 0° or 360° | 180° |
| Gain | $A/(1-A\beta)$, increases | $A/(1+A\beta)$, decreases |
| Output voltage, noise | Increase | Decrease |
| Stability | Becomes **poor** | Becomes **better** |
| Applications | **Oscillators** | **Amplifiers** |

**Q5. Classify negative feedback amplifiers. Compare their performance in a tabular column.**
1. **Basic amplifiers (4 types):** **voltage amplifier** (ideal $R_i=\infty$, $R_o=0$); **current amplifier** ($R_i=0$, $R_o=\infty$); **transconductance amplifier** ($R_i=\infty$, $R_o=\infty$, output current ∝ input voltage); **transresistance amplifier** ($R_i=0$, $R_o=0$, output voltage ∝ input current).
2. **Negative feedback topologies (4 types):** **voltage-series**, **voltage-shunt**, **current-series**, **current-shunt**.
3. The first word is the **sampling** at the output: voltage = shunt connection; current = series connection.
4. The second word is the **mixing** at the input: series or shunt.
5. **Comparison (from notes):**

| Characteristic | V-series | V-shunt | I-series | I-shunt |
|---|---|---|---|---|
| Voltage gain | Decreases | Decreases | Decreases | Decreases |
| Bandwidth | Increases | Increases | Increases | Increases |
| Input resistance | **Increases** | **Decreases** | **Increases** | **Decreases** |
| Output resistance | **Decreases** | **Decreases** | **Increases** | **Increases** |
| Harmonic distortion | Decreases | Decreases | Decreases | Decreases |
| Noise | Decreases | Decreases | Decreases | Decreases |

**Q6. Draw negative feedback topology block diagrams.** (🔍 search: voltage series voltage shunt current series current shunt feedback block diagrams)

![Voltage-Series Feedback](images/be/u3_q6_voltage_series.png)

*Fig: Voltage-Series Feedback*

![Voltage-Shunt Feedback](images/be/u3_q6_voltage_shunt.png)

*Fig: Voltage-Shunt Feedback*

![Current-Series Feedback](images/be/u3_q6_current_series.png)

*Fig: Current-Series Feedback*

![Current-Shunt Feedback](images/be/u3_q6_current_shunt.png)

*Fig: Current-Shunt Feedback*

1. **Voltage-series** (**shunt-driven series-fed**, parallel-series): the feedback network is in **shunt with the output** and in **series with the input**, so $R_o$↓ and $R_i$↑.
2. **Voltage-shunt** (**shunt-driven shunt-fed**, parallel-parallel): **shunt** at the output and **shunt** at the input, so $R_o$↓ and $R_i$↓.
3. **Current-series** (**series-driven series-fed**, series-series): **series** at the output and **series** at the input, so $R_o$↑ and $R_i$↑.
4. **Current-shunt** (**series-driven shunt-fed**, series-parallel): **series** at the output and **shunt** at the input, so $R_o$↑ and $R_i$↓.
5. Each block diagram shows: source → mixer (Σ) → amplifier A → output sampled by network β → fed back to the mixer.
- ⚠ The notes say "a fraction of the **output voltage**" for the current-series and current-shunt types. In these types the **output current** is sampled.

**Q7. Differentiate amplifier and oscillator.**

| Amplifier | Oscillator |
|---|---|
| **Increases the strength** of the input signal | **Generates** a signal **without any ac input** |
| Needs an external ac input | Needs only **dc** supply (converts **dc → ac**) |
| Frequency, waveform and magnitude set by the **input signal** | Set by the **circuit components** themselves |
| Uses **negative** feedback | Uses **positive** feedback |
| Loop gain $\lvert A\beta\rvert<1$ | $\lvert A\beta\rvert=1$ (Barkhausen) |

**Q8. State Barkhausen criterion for oscillation (conditions for oscillations).**
1. Positive feedback alone is **not sufficient** to give oscillations of constant amplitude; two conditions are needed.
2. **Condition 1 (magnitude):** the loop gain must be **unity**, $\lvert A\beta\rvert=1$ (amplifier gain × feedback-network gain = 1).
3. **Condition 2 (phase):** the **phase shift around the loop** must be **0° or 360°** (an integral multiple of 2π).
4. If $\lvert A\beta\rvert>1$ the oscillations grow; if $\lvert A\beta\rvert<1$ they are **damped** (die out).
5. In practice $\lvert A\beta\rvert$ is kept slightly above 1; noise and switch-on transients start the oscillation.

**Q9. Draw the circuit of Colpitts oscillator and explain the working.** (🔍 search: Colpitts oscillator transistor circuit)

![Colpitts Oscillator](images/be/u3_q9_colpitts_oscillator.png)

*Fig: Colpitts Oscillator*

1. **Construction:** $R_1$, $R_2$, $R_e$ give the **bias**; $C_e$ gives an ac ground and temperature stabilisation; $C_c$, $C_b$ block dc; the **RFC** passes dc and blocks RF.
2. **Tank circuit:** two capacitors **$C_1$, $C_2$** in series with an inductor **L** across them; the $C_1$–$C_2$ junction is earthed. The voltage across $C_1$ gives the **regenerative feedback**.
3. **Operation:** at switch-on a transient current starts **oscillations** in the tank; the ac voltage across $C_1$ is applied to the base–emitter and appears amplified at the collector, supplying the tank losses.
4. Because the $C_1$–$C_2$ junction is grounded, the two ends of the tank are **180°** out of phase. The CE transistor adds **180°**, so the loop totals **360°**. Oscillations are sustained when $\lvert\beta A\rvert\ge1$.
5. **Frequency:** $f=\frac{1}{2\pi\sqrt{LC_T}}$, with $C_T=\frac{C_1C_2}{C_1+C_2}$.
6. **Advantages:** very high frequencies, **high frequency stability**, few components. **Applications:** RF oscillator, local oscillator in radio receivers, mobile applications.
- **Example (be_all_units):** $C_1$=30 pF, $C_2$=60 pF, L=10 µH → $C_T$=20 pF → $f=\frac{1}{2\pi\sqrt{10\mu\times20\text{p}}}=$ **11.25 MHz**.

**Q10. Describe the construction of RC phase-shift oscillator and explain its working.** (🔍 search: RC phase shift oscillator using transistor)

![RC Phase-Shift Oscillator](images/be/u3_q10_rc_phase_shift.png)

*Fig: RC Phase-Shift Oscillator*

1. **Principle:** in one RC section, the output across R **leads** the input by an angle φ (90° if R → 0). In practice R is chosen to give **60°** per section.
2. **Construction:** a **single-transistor CE amplifier** plus an **RC phase-shift network of three RC sections** ($R_1=R_2=R_3=R$, $C_1=C_2=C_3=C$).
3. **Operation:** at $f_o$ each section shifts by **60°**, so the network gives **180°**. The CE amplifier gives another **180°**, so the loop totals **360°** (positive feedback).
4. **Frequency (notes):** $f_o=\frac{1}{2\pi RC\sqrt6}$.
5. **Advantages:** no transformers or inductors, very low frequencies possible, good frequency stability. **Disadvantages:** hard to start (small feedback), small output.
- *Remark (textbook): for the transistor circuit the exact result is $f=\frac{1}{2\pi RC\sqrt{6+4k}}$ with $k=R_C/R$, and it needs $h_{fe}\ge44.5$. The formula $\frac{1}{2\pi RC\sqrt6}$ (gain ≥ 29) is for the ideal or op-amp version. Write the notes' formula in the exam.*

**Q11. Explain about crystal oscillator.** (🔍 search: transistor crystal oscillator circuit)

![Crystal Oscillator](images/be/u3_q11_crystal_oscillator.png)

*Fig: Crystal Oscillator*

1. **Need:** in RC and LC oscillators, R, L and C change with temperature, supply and load, so the frequency drifts. **Piezo-electric crystals** give high **frequency stability**.
2. **Piezo-electric effect:** mechanical stress across one pair of crystal faces produces a potential difference across the opposite faces, and vice versa. Shown by **quartz, Rochelle salt, tourmaline**; quartz is the most used (cheap, strong).
3. **Circuit:** $R_1$, $R_2$, $R_E$ form the **voltage-divider bias**; the **RFC** keeps oscillations out of the supply; the crystal works with $C_1$, $C_2$.
4. **Working:** at switch-on, noise increases $I_C$ and charges $C_1$, $C_2$; the discharge current makes the crystal **vibrate at its resonant frequency**. The crystal, $C_1$ and $C_2$ give **180°** and the transistor **180°**, so the loop totals **360°**.
5. **Frequency:** $f=\frac{1}{2\pi\sqrt{LC_T}}$, with $C_T=\frac{CC_m}{C+C_m}$.
6. **Advantages:** very high **frequency stability**, very **high Q**, compact and low cost. **Disadvantages:** fragile, low power only, frequency cannot be changed much. **Applications:** clocks, microprocessors, communication, GPS, phones.

**Q12. Draw the circuit of Hartley oscillator and explain the working.** (🔍 search: Hartley oscillator transistor circuit)

![Hartley Oscillator](images/be/u3_q12_hartley_oscillator.png)

*Fig: Hartley Oscillator*

1. **Construction:** $R_1$, $R_2$, $R_e$ give the bias; $C_e$ gives ac ground; $C_c$, $C_b$ block dc; the **RFC** gives a dc load and keeps ac out of the supply. It is a popular **local oscillator in radio receivers**.
2. **Tank circuit:** inductors **$L_1$, $L_2$** (inductively coupled, forming an **auto-transformer**) with a variable capacitor **C**; the $L_1$–$L_2$ junction is earthed.
3. **Operation:** at switch-on a transient current starts oscillations in the tank; the ac voltage across the coil is fed back to the base.
4. The **CE transistor gives 180°** and the **auto-transformer gives another 180°**, so the loop totals **360°** (positive feedback). Oscillations are sustained when $\lvert\beta A\rvert\ge1$ (be_all_units: $h_{fe}\ge L_1/L_2$).
5. **Frequency:** $f=\frac{1}{2\pi\sqrt{L_TC}}$, with $L_T=L_1+L_2+2M$ (M = mutual inductance).
6. **Advantages:** one coil serves as an auto-transformer; frequency is variable with C or L; few parts. **Disadvantages:** cannot be a low-frequency oscillator; has harmonic distortion.
- **Example (be_all_units):** $L_2$=0.04 mH, C=0.004 µF, f=150 kHz → $L_T=\frac{1}{(2\pi f)^2C}=281.44$ µH → $L_1=L_T-L_2=$ **241.44 µH**. ⚠ The printed question says $L_2$=0.4 mH, but the solution uses 0.04 mH (0.4 mH would make $L_1$ negative).

**Q13. Draw the circuit of Wien bridge oscillator and explain the working.** (🔍 search: Wien bridge oscillator two transistor circuit)

![Wien Bridge Oscillator (two-transistor)](images/be/u3_q13_wien_bridge.png)

*Fig: Wien Bridge Oscillator (two-transistor)*

1. **Construction:** a **two-stage amplifier** with an **RC bridge**; the bridge arms are **$R_1C_1$ (series)**, **$R_3$**, **$R_2C_2$ (parallel)** and a **tungsten lamp $L_p$**.
2. **Transistor T1** works as the oscillator and amplifier; **T2** works as an **inverter** (180°). Together they give **360°**.
3. **Positive feedback** goes through $R_1C_1$ and $C_2R_2$ to T1; **negative feedback** goes through the voltage divider ($R_3$, $L_p$) to T2.
4. **Amplitude stabilisation:** the lamp's resistance rises with current. If the output grows, negative feedback rises and pulls the output back.
5. **Frequency:** $f=\frac{1}{2\pi\sqrt{R_1C_1R_2C_2}}$; with $R_1=R_2=R$ and $C_1=C_2=C$, $f=\frac{1}{2\pi RC}$.
6. **Advantages:** good frequency stability, constant output, easy tuning, high gain. **Disadvantages:** no very high frequencies; needs two transistors and more parts.
- *(textbook) In the op-amp version the network gives β = 1/3 at $f_0$, so the gain must be ≥ 3.*

**Q14. Draw equivalent circuit diagram of crystal.** (🔍 search: quartz crystal symbol and equivalent circuit reactance curve)

![Crystal — Symbol and Equivalent Circuit](images/be/u3_q14_crystal_symbol_equivalent.png)

*Fig: Crystal — Symbol and Equivalent Circuit*

![Crystal — Reactance vs Frequency Curve](images/be/u3_q14_crystal_reactance_curve.png)

*Fig: Crystal — Reactance vs Frequency Curve*

1. **Equivalent circuit:** a **series R-L-C** branch in **parallel with $C_m$** (mounting capacitance). When the crystal is not vibrating, it is just $C_m$.
2. **Significance:** **R** = internal friction losses, **L** = inertia (mass), **C** = stiffness (elasticity).
3. **Series resonance** ($X_L=X_C$, impedance = R): $f_s=\frac{1}{2\pi\sqrt{LC}}$.
4. **Parallel resonance** (R-L-C branch reactance = reactance of $C_m$, very high impedance): $f_p=\frac{1}{2\pi\sqrt{LC_T}}$, with $C_T=\frac{CC_m}{C+C_m}$.
5. $C_m\gg C$, so $C_T\approx C$ and $f_s\approx f_p$: two **closely spaced** resonant frequencies.

**Q15. How many types of feedback are there? In detail explain the types of negative feedback.** (🔍 search: four types of negative feedback block diagrams)
1. **Two types of feedback:** **positive** (feedback in phase, aids the input, used in oscillators) and **negative** (out of phase, opposes the input, used in amplifiers).
2. **Voltage-series:** a fraction of the **output voltage** is applied **in series with the input** (shunt-driven series-fed); $R_i$↑, $R_o$↓; a stable **voltage amplifier**.
3. **Voltage-shunt:** a fraction of the **output voltage** is applied **in parallel with the input** (shunt-driven shunt-fed); $R_i$↓, $R_o$↓; a **transresistance amplifier**.
4. **Current-series:** the **output current** is sampled (in series) and a voltage is fed **in series with the input** (series-driven series-fed); $R_i$↑, $R_o$↑; a **transconductance amplifier**.
5. **Current-shunt:** the **output current** is sampled and fed **in parallel with the input** (series-driven shunt-fed); $R_i$↓, $R_o$↑; a **current amplifier**.
6. **All four** reduce gain, distortion and noise, and increase bandwidth. **Applications:** regulated power supplies, wide-band amplifiers.

**Q16. Derive an expression for the overall gain of a voltage-series feedback amplifier.** (🔍 search: voltage series feedback amplifier Thevenin model)

![Voltage-Series Feedback Amplifier — Equivalent Circuit](images/be/u3_q16_voltage_series_model.png)

*Fig: Voltage-Series Feedback Amplifier — Equivalent Circuit*

1. **Circuit:** the amplifier is modelled as $R_i$ at the input and source $A_vV_i$ with $R_o$ at the output; the feedback network samples $V_o$ (shunt) and puts $V_f=\beta V_o$ **in series** with $V_s$.
2. **Gain without feedback** (including the load): $V_o=\frac{A_vV_iR_L}{R_o+R_L}=A_VV_i$, so $A_V=\frac{A_vR_L}{R_o+R_L}$.
3. **KVL at the input:** $V_s=V_i+V_f=V_i+\beta V_o$.
4. Substitute $V_i=V_o/A_V$: $V_s=V_o\left(\frac{1}{A_V}+\beta\right)=V_o\frac{1+\beta A_V}{A_V}$.
5. **Overall gain:** $A_{Vf}=\frac{V_o}{V_s}=\frac{A_V}{1+\beta A_V}$.
6. If $\beta A_V\gg1$, $A_{Vf}\approx\frac{1}{\beta}$, independent of transistor parameters (**stable gain**).

**Q17. Derive the expression for $R_i$ and $R_o$ of voltage-series feedback amplifier.** (🔍 search: voltage series feedback input output resistance derivation)
1. **$R_{if}$:** $R_{if}=V_s/I_i$. KVL at the input: $V_s=I_iR_i+V_f=I_iR_i+\beta V_o$.
2. $V_o=A_VV_i=A_VI_iR_i$, so $V_s=I_iR_i+\beta A_VI_iR_i$ and **$R_{if}=R_i(1+\beta A_V)$** (increases).
3. **$R_{of}$:** remove $R_L$ ($R_L=\infty$), set $V_s=0$, apply V at the output; then $I=\frac{V-A_vV_i}{R_o}$.
4. With $V_s=0$, $V_i=-V_f=-\beta V$, so $I=\frac{V(1+\beta A_v)}{R_o}$ and **$R_{of}=\frac{V}{I}=\frac{R_o}{1+\beta A_v}$** (decreases).
5. **Including $R_L$:** $R'_{of}=R_{of}\parallel R_L=\frac{R_oR_L}{R_o+R_L+\beta A_vR_L}$.
6. Divide by $(R_o+R_L)$: **$R'_{of}=\frac{R'_o}{1+\beta A_V}$**, where $R'_o=\frac{R_oR_L}{R_o+R_L}$ and $A_V=\frac{A_vR_L}{R_o+R_L}$.

**Q18. Derive the expression for $R_i$ and $R_o$ of voltage-shunt feedback amplifier.** (🔍 search: voltage shunt feedback amplifier input output resistance)

![Voltage-Shunt Feedback — Circuits for Ri and Ro](images/be/u3_q18_voltage_shunt_ri_ro.png)

*Fig: Voltage-Shunt Feedback — Circuits for Ri and Ro*

1. **Transresistance amplifier:** $V_o$ ∝ $I_s$; the input current is $I_i=I_s-I_f$. **$R_{if}=V_i/I_s$**.
2. KCL at the input: $I_s=I_i+I_f=I_i+\beta V_o$; and $V_o=R_MI_i$, where $R_M$ is the transresistance with the load.
3. So $I_s=I_i(1+\beta R_M)$ and **$R_{if}=\frac{V_i}{I_i(1+\beta R_M)}=\frac{R_i}{1+\beta R_M}$** (decreases).
4. **$R_{of}$:** set $I_s=0$, remove $R_L$, apply V. KVL: $R_mI_i+IR_o-V=0$, so $I=\frac{V-R_mI_i}{R_o}$, with $I_i=-I_f=-\beta V$.
5. $I=\frac{V(1+\beta R_m)}{R_o}$, so **$R_{of}=\frac{R_o}{1+\beta R_m}$** (decreases); $R_m$ = open-circuit transresistance.
6. **With load:** $R'_{of}=R_{of}\parallel R_L=\frac{R'_o}{1+\beta R_M}$, with $R'_o=\frac{R_oR_L}{R_o+R_L}$ and $R_M=\frac{R_mR_L}{R_o+R_L}$.
- ⚠ The notes write $R_M=\frac{R_mR_o}{R_o+R_L}$ and "$R'_{of}=R'_o(1+\beta R_M)$". The correct forms are $R_M=\frac{R_mR_L}{R_o+R_L}$ (voltage divider of $R_o$ and $R_L$) and $R'_{of}=\frac{R'_o}{1+\beta R_M}$.

**Q19. Derive the expression for $R_i$ and $R_o$ of current-series feedback amplifier.** (🔍 search: current series feedback amplifier input output resistance)

![Current-Series Feedback — Circuits for Ri and Ro](images/be/u3_q19_current_series_ri_ro.png)

*Fig: Current-Series Feedback — Circuits for Ri and Ro*

1. **Transconductance amplifier:** $I_o$ ∝ $V_s$; $V_f=\beta I_o$ is added in series at the input. **$R_{if}=V_s/I_i$**.
2. KVL at the input: $V_s-I_iR_i-V_f=0$, so $V_s=I_iR_i+\beta I_o$. With $I_o=G_MV_i=G_MI_iR_i$, where $G_M=\frac{G_mR_o}{R_o+R_L}$.
3. $V_s=I_iR_i(1+\beta G_M)$, so **$R_{if}=R_i(1+\beta G_M)$** (increases).
4. **$R_{of}$:** set $V_s=0$, remove $R_L$, apply V. KCL: $I=\frac{V}{R_o}-G_mV_i$, with $V_i=-V_f=-\beta I_o=\beta I$ (since $I_o=-I$).
5. $\frac{V}{R_o}=I(1+\beta G_m)$, so **$R_{of}=R_o(1+\beta G_m)$** (increases).
6. **With load:** $R'_{of}=R_{of}\parallel R_L=\frac{R'_o(1+\beta G_m)}{1+\beta G_M}$, with $R'_o=\frac{R_oR_L}{R_o+R_L}$.
- ⚠ The notes' intermediate step "$R_oR_L/(R_o+R_L+\beta A_vR_L)$" is copied from the voltage-series case. The correct step is $R'_{of}=\frac{R_o(1+\beta G_m)R_L}{R_o(1+\beta G_m)+R_L}$; the final result above is correct.

**Q20. Derive the expression for $R_i$ and $R_o$ of current-shunt feedback amplifier.** *(not derived in the notes; standard textbook (Millman) method, same steps as Q18/Q19)* (🔍 search: current shunt feedback amplifier input output resistance)
1. **Current amplifier:** $I_o$ ∝ $I_s$; $I_f=\beta I_o$ is fed **in shunt** at the input, so $I_s=I_i+I_f$. **$R_{if}=V_i/I_s$**.
2. With the load, $I_o=A_II_i$, where $A_I=\frac{A_iR_o}{R_o+R_L}$ ($A_i$ = short-circuit current gain).
3. $I_s=I_i+\beta A_II_i=I_i(1+\beta A_I)$, so **$R_{if}=\frac{R_i}{1+\beta A_I}$** (decreases).
4. **$R_{of}$:** set $I_s=0$, remove $R_L$, apply V. KCL: $I=\frac{V}{R_o}-A_iI_i$, with $I_i=-I_f=-\beta I_o=\beta I$.
5. $\frac{V}{R_o}=I(1+\beta A_i)$, so **$R_{of}=R_o(1+\beta A_i)$** (increases).
6. **With load:** $R'_{of}=R_{of}\parallel R_L=\frac{R'_o(1+\beta A_i)}{1+\beta A_I}$, with $R'_o=\frac{R_oR_L}{R_o+R_L}$.

### Unit 4 — Operational Amplifier (14)

**Q1. Define op-amp and draw its circuit diagram.** (🔍 search: op amp symbol and IC 741 pin diagram)

![Op-Amp Symbol](images/be/u4_q1_opamp_symbol.png)

*Fig: Op-Amp Symbol*

![IC 741 Pin Diagram](images/be/u4_q1_ic741_pin_diagram.png)

*Fig: IC 741 Pin Diagram*

1. **Op-amp:** a **direct-coupled, high-gain amplifier** made of one or more **differential amplifiers**, followed by a **level translator** and an **output stage**.
2. It was designed to perform **mathematical operations**: addition, subtraction, multiplication, integration, differentiation.
3. An op-amp is basically a **differential amplifier**: it amplifies the voltage difference between its two inputs, **inverting (−)** and **non-inverting (+)**. It has a **differential input, single-ended output**.
4. **Symbol:** a triangle with − and + inputs, one output, and supplies $+V_{CC}$, $-V_{EE}$. Open-loop $V_o=A_{OL}(V_+-V_-)$.
5. **IC 741 pins:** 2 inverting input, 3 non-inverting input, 6 output, 7 $+V_{CC}$, 4 $-V_{EE}$, 1 and 5 offset null, 8 NC.

**Q2. Draw the block diagram of operational amplifier and explain each block.** (🔍 search: op amp block diagram four stages)

![Op-Amp Block Diagram](images/be/u4_q2_opamp_block_diagram.png)

*Fig: Op-Amp Block Diagram*

1. **Input stage:** a **dual-input, balanced-output differential amplifier** (inverting and non-inverting inputs). It provides **most of the voltage gain** and **decides the input resistance $R_i$**.
2. **Intermediate stage:** another differential amplifier, driven by the input stage: **dual-input, unbalanced-output**.
3. **Level-shifting stage:** because of **direct coupling**, the signal has a **non-zero dc level**; this stage brings the dc level back to **zero volts** with respect to ground.
4. **Output stage:** a **complementary output stage**. It increases the voltage swing, raises the **current-supplying capability**, and keeps the **output resistance low**.
5. **Signal flow:** input stage → intermediate stage → level shifter → output stage.

**Q3. List the ideal characteristics of an op-amp.**
1. **Infinite input resistance**, $R_i=\infty$.
2. **Zero output resistance**, $R_o=0$. (⚠ be_all_units misprints this as "$R_O=\infty$".)
3. **Infinite voltage gain** ($A_V=\infty$) and **infinite bandwidth** ($BW=\infty$).
4. **Infinite CMRR** and **infinite slew rate**.
5. **Zero offset:** $V_o=0$ when $V_1=V_2$.
6. Characteristics **do not drift with temperature**.

**Q4. Explain/define AC and DC characteristics of op-amp.**
1. **Input offset voltage $V_{OS}$:** the differential dc voltage needed between the inputs to force the output to **zero** ($V_{OS}=V_{B1}-V_{B2}$; ≤ 2 mV, ideal 0). It is caused by mismatch of $V_{BE}$ in the input stage. **Drift:** 5–50 µV/°C.
2. **Input bias current:** the average of the two input currents, $I_B=\frac{I_1+I_2}{2}$. **Input offset current:** $I_{OS}=\lvert I_1-I_2\rvert$ (about 10× smaller than $I_B$; drift ≈ 0.5 nA/°C).
3. **Input impedance:** **differential** (between the two inputs) and **common-mode** (each input to ground). **Output impedance:** the resistance seen from the output terminal.
4. **Common-mode input voltage range:** the range of input voltage on both inputs that causes no clipping (±10 V for a ±15 V supply). **Open-loop gain $A_{OL}$:** internal gain with no external components, up to **200,000**.
5. **CMRR** $=A_{OL}/A_{cm}$: the ability to **reject common-mode signals** (50 Hz ripple, noise).
6. **Slew rate:** the maximum rate of change of output voltage (V/µs); it depends on the high-frequency response.

**Q5. Define CMRR, slew rate.**
1. **CMRR:** the ratio of the **differential (open-loop) voltage gain** to the **common-mode gain**: $\text{CMRR}=\frac{A_d}{A_{cm}}=\frac{A_{OL}}{A_{cm}}$, where $A_{cm}=\frac{V_{ocm}}{V_{cm}}$.
2. In dB: $\text{CMRR}=20\log_{10}\frac{A_{OL}}{A_{cm}}$. Infinite CMRR means zero output for equal inputs. **Example (notes):** $A_{OL}$=100,000, $A_{cm}$=0.25 → CMRR = 400,000 = **112 dB**.
3. **Slew rate:** the **maximum rate of change of output voltage** in response to a **step input**: $SR=\frac{\Delta V_{out}}{\Delta t}$, in **V/µs**, where $\Delta V_{out}=+V_{max}-(-V_{max})$.
4. It is measured with a **unity-gain non-inverting** connection (worst case).
5. **Example (notes):** −9 V → +9 V in 1 µs → SR = **18 V/µs**. Exercise: −8 V → +7 V in 0.75 µs → SR = 15/0.75 = **20 V/µs**.

**Q6. Draw the inverting, non-inverting and differential amplifier circuits of op-amp in closed-loop configuration. Obtain the closed-loop gain.** (🔍 search: op amp inverting non inverting difference amplifier circuits)

![Inverting Amplifier](images/be/u4_q6_inverting_amplifier.png)

*Fig: Inverting Amplifier*

![Non-Inverting Amplifier](images/be/u4_q6_non_inverting_amplifier.png)

*Fig: Non-Inverting Amplifier*

![Differential Amplifier / Subtractor](images/be/u4_q6_q7_differential_subtractor.png)

*Fig: Differential Amplifier / Subtractor*

1. **Inverting:** $V_i$ enters (−) through $R_i$, $R_f$ is from output to (−), and (+) is grounded. By the **virtual short**, $V_-=V_+=0$. KCL: $\frac{0-V_i}{R_i}+\frac{0-V_o}{R_f}=0$, so **$A_v=-\frac{R_f}{R_i}$** (output **180°** out of phase).
2. **Non-inverting (notes' labels):** $V_i$ goes to (+); $R_1$ is from output to (−) and $R_2$ from (−) to ground. By the virtual short, $V_-=V_i$.
3. KCL at (−): $\frac{V_i-V_o}{R_1}+\frac{V_i-0}{R_2}=0$, so **$A_v=1+\frac{R_1}{R_2}$** (in phase).
4. **Differential (subtractor):** $v_1$ goes through $R_1$ to (−) with $R_2$ feedback; $v_2$ goes through $R_3$ to (+) with $R_4$ to ground. KCL at node 1: $v_0=\left(1+\frac{R_2}{R_1}\right)v-\frac{R_2}{R_1}v_1$.
5. At node 2: $v'=v_2\frac{R_4}{R_3+R_4}$; with $v=v'$: $v_0=\left(1+\frac{R_2}{R_1}\right)\frac{R_4}{R_3+R_4}v_2-\frac{R_2}{R_1}v_1$.
6. **Common-mode rejection** needs $R_1=R_3$ and $R_2=R_4$, giving **$v_0=\frac{R_2}{R_1}(v_2-v_1)$**.
7. With **all resistors equal**, $v_0=v_2-v_1$.

**Q7. Explain with a neat circuit diagram the application of op-amp as adder and subtractor, and obtain the expression.** (🔍 search: op amp summing amplifier and difference amplifier)

![Adder (Inverting Summing Amplifier)](images/be/u4_q7_adder.png)

*Fig: Adder (Inverting Summing Amplifier)*

![Differential Amplifier / Subtractor](images/be/u4_q6_q7_differential_subtractor.png)

*Fig: Differential Amplifier / Subtractor*

1. **Adder (summing amplifier):** $V_1$, $V_2$ enter (−) through $R_1$, $R_2$; $R_f$ is the feedback; (+) is grounded. By the virtual short, $V_-=0$.
2. KCL at (−): $\frac{0-V_1}{R_1}+\frac{0-V_2}{R_2}+\frac{0-V_0}{R_f}=0$, so **$V_0=-R_f\left(\frac{V_1}{R_1}+\frac{V_2}{R_2}\right)$**.
3. With $R_f=R_1=R_2=R$: **$V_0=-(V_1+V_2)$**. The minus sign means a **180°** phase difference (inverting summer). With $R_f=R/n$ for n inputs it is an **averager**.
4. **Non-inverting summer (be_all_units):** inputs go to (+) through equal R; the output = average of inputs × $(1+R_f/R_1)$. If $(1+R_f/R_1)=3$ for 3 inputs, $V_o=V_a+V_b+V_c$.
5. **Subtractor:** see Q6 steps 4–7: $v_0=\frac{R_2}{R_1}(v_2-v_1)$ for $R_1=R_3$, $R_2=R_4$; all equal gives $v_0=v_2-v_1$.
- ⚠ The notes' adder lines "$\frac{V_1}{R_1}-\frac{V_2}{R_2}=\frac{V_0}{R_f}$" and "$V_0=R_f(\ldots)$" drop the signs. The correct result is $V_0=-R_f\left(\frac{V_1}{R_1}+\frac{V_2}{R_2}\right)$, as the notes' own final $V_0=-(V_1+V_2)$ shows.

**Q8. Sketch the circuit of a summer using op-amp to get $V_o=-(-V_1+2V_2-3V_3)$.** (🔍 search: two stage op amp summing amplifier design)
1. **Required:** $V_o=-(-V_1+2V_2-3V_3)=V_1-2V_2+3V_3$. A single inverting summer gives only negative coefficients, so **two op-amps** are used.
2. **Stage 1 (inverting summer):** $V'=-(V_1+3V_3)$. Choose $R_f=30$ kΩ, $V_1$ through **30 kΩ** (gain 1), $V_3$ through **10 kΩ** (gain 3).
3. **Stage 2 (inverting summer):** $R_f=20$ kΩ; $V'$ through **20 kΩ** (gain 1), $V_2$ through **10 kΩ** (gain 2).
4. **Output:** $V_o=-(V'+2V_2)=-(-V_1-3V_3+2V_2)=V_1-2V_2+3V_3$ ✓.
5. **Check:** coefficient of $V_1$ = (30/30)(20/20) = +1; $V_2$ = −20/10 = −2; $V_3$ = (30/10)(20/20) = +3 ✓.
6. **Alternative:** invert $V_1$ and $V_3$ with unity-gain inverters (R = $R_f$ = 10 kΩ), then one inverting summer with $R_f$=30 kΩ and inputs $-V_1$ (30 kΩ), $V_2$ (15 kΩ), $-V_3$ (10 kΩ). This gives $-(-V_1+2V_2-3V_3)$ ✓ (3 op-amps).

**Q9. Sketch the circuit of a summer using op-amp to get $V_o=3V_1-2V_2+4V_3$.** (🔍 search: op amp adder subtractor design two stage)
1. **Plan:** positive terms ($3V_1$, $4V_3$) need two inversions; the negative term ($-2V_2$) needs one. So use **two cascaded inverting summers**.
2. **Stage 1:** $V'=-(3V_1+4V_3)$. Choose $R_f=12$ kΩ, $V_1$ through **4 kΩ** (12/4 = 3), $V_3$ through **3 kΩ** (12/3 = 4).
3. **Stage 2:** $R_f=20$ kΩ; $V'$ through **20 kΩ** (gain 1), $V_2$ through **10 kΩ** (gain 2).
4. **Output:** $V_o=-(V'+2V_2)=3V_1+4V_3-2V_2$ ✓.
5. **Check:** $V_1$: (12/4)(20/20) = +3; $V_2$: −20/10 = −2; $V_3$: (12/3)(20/20) = +4 ✓. (Optional bias-compensation resistor at (+) = parallel of that stage's resistors.)

**Q10. With the help of neat circuit diagram, explain the application of op-amp as a differentiator. Derive the output voltage.** (🔍 search: op amp differentiator circuit and waveforms)

![Differentiator — Circuit and Waveforms](images/be/u4_q10_differentiator.png)

*Fig: Differentiator — Circuit and Waveforms*

1. **Differentiator:** the output is proportional to the **time derivative** of the input. It has a **capacitor C from $V_{in}$ to (−)** and a **resistor R from output to (−)**; (+) is grounded.
2. The inverting node is at 0 V (virtual ground), so the current through C equals the current through R: $I_1=I_f$, with $I_f=-\frac{V_{out}}{R}$.
3. The charge on C is $Q=CV_{in}$, so $I_1=\frac{dQ}{dt}=C\frac{dV_{in}}{dt}$.
4. Equate: $-\frac{V_{out}}{R}=C\frac{dV_{in}}{dt}$, so **$V_{out}=-RC\frac{dV_{in}}{dt}$**. The minus sign means 180° phase shift (input at the inverting terminal).
5. **Waveforms:** a cosine input gives a sine output; a **square** input gives **spikes**.
6. **Practical differentiator (be_all_units):** the gain rises with frequency, so it picks up high-frequency noise. A series R with C and a C across $R_f$ are added; works properly for $T\ge R_fC$.

**Q11. With the help of neat circuit diagram, explain the application of op-amp as an integrator. Derive the output voltage.** (🔍 search: op amp integrator circuit and waveforms)

![Integrator — Circuit and Waveforms](images/be/u4_q11_integrator.png)

*Fig: Integrator — Circuit and Waveforms*

1. **Integrator:** the output is proportional to the **time integral** of the input. It has a **resistor $R_1$ from $V_{in}$ to (−)** and a **capacitor C from output to (−)**; (+) is grounded.
2. KCL at node $V_2$: $I_1=I_f$, i.e. $\frac{V_{in}-V_2}{R_1}=C\frac{d}{dt}(V_2-V_o)$.
3. With $V_1=V_2=0$ (virtual ground): $\frac{V_{in}}{R_1}=-C\frac{dV_o}{dt}$.
4. Integrate from 0 to t: **$V_o=-\frac{1}{R_1C}\int_0^tV_{in}\,dt+C$** (C = initial output voltage).
5. The output is ∝ the **negative integral** of the input and inversely ∝ the **time constant RC**. A **sine** input gives a **cosine** output; a **square** input gives a **triangular** output.
6. For accurate integration the input period must satisfy **$T\ge RC$**.

**Q12. Explain the working of precision rectifier with the help of neat sketch.** (🔍 search: precision half wave rectifier op amp and full wave precision rectifier)
1. **Precision rectifier (super diode):** an improved rectifier (**op-amp + diode**) that accurately rectifies **very small AC signals**, even below the diode drop (~0.7 V for Si). The op-amp **compensates the diode's forward drop**.
2. **Half-wave circuit:** op-amp (inverting mode), diode D1, resistors. **Positive half:** the op-amp output goes negative, **D1 is forward biased**, the feedback path is complete, and the **output follows the input** with no 0.7 V loss.
3. **Negative half:** the op-amp output goes positive, **D1 is reverse biased**, the circuit is open, and the **output is zero**. So only positive halves appear.
4. **Full-wave circuit:** **two op-amps and four diodes**. On the positive half, D1 conducts and the signal passes through op-amp 2. On the negative half, op-amp 1 inverts it and D3, D4 conduct. **Both halves become positive** ("humps").
5. **Half-wave vs full-wave:** HW passes one half, low efficiency, simple. FW makes both halves positive, high efficiency, complex, smoother output.
6. **Applications:** **AC voltmeters, peak detectors, signal demodulation**, audio processing, **medical instruments (ECG)**.

**Q13. Explain the operation of Schmitt trigger using op-amp with the help of neat sketch.** (🔍 search: inverting Schmitt trigger op amp circuit hysteresis curve)

![Schmitt Trigger (Inverting) — Circuit](images/be/u4_q13_schmitt_trigger_circuit.png)

*Fig: Schmitt Trigger (Inverting) — Circuit*

![Schmitt Trigger — Hysteresis (Transfer) Curve](images/be/u4_q13_hysteresis_curve.png)

*Fig: Schmitt Trigger — Hysteresis (Transfer) Curve*

1. **Schmitt trigger** (Otto H. Schmitt, 1934): a **comparator with hysteresis**, made by applying **positive feedback** to the non-inverting input. It removes **noise/jitter** and gives a clean, stable output.
2. **Inverting Schmitt circuit (notes):** $V_{in}$ goes to (−); $R_1$ is from (+) to ground and $R_2$ from output to (+). KCL at (+): $\frac{V}{R_1}+\frac{V-V_{out}}{R_2}=0$, so $V=\frac{R_1}{R_1+R_2}V_{out}$.
3. **Thresholds:** switching happens when $V_{in}=V$, so **$V_{UT}=\frac{R_1}{R_1+R_2}(+V_{sat})$** and **$V_{LT}=\frac{R_1}{R_1+R_2}(-V_{sat})$**.
4. **Operation:** if $V_{in}>V_{UT}$ the output goes to the opposite (LOW) state; if $V_{LT}<V_{in}<V_{UT}$ it **keeps its previous state**; if $V_{in}<V_{LT}$ it switches back. In the non-inverting type the action is reversed.
5. **Hysteresis** $V_H=V_{UT}-V_{LT}=\frac{2R_1V_{sat}}{R_1+R_2}$. The hysteresis loop gives **noise immunity** and **bistable** operation (two stable states).
6. **Comparator vs Schmitt:** a comparator uses no feedback (open loop), one trigger level and $V_H=0$. A Schmitt trigger uses **positive feedback**, two different trigger levels and $V_H\neq0$.
7. **Applications:** **wave shaping** (sine/noisy → square), **noise elimination**, **switch debouncing**, **square-wave generator** (with RC), pulse shaping, level/threshold detection, zero-crossing detection, analog-to-digital interface.

**Q14. List the applications of op-amp and explain any two applications. Derive the necessary equations.**
1. **Applications (notes):** **voltage follower, inverting amplifier, non-inverting amplifier, difference amplifier, log/antilog amplifier, current-to-voltage converter, precision rectifier, integrator, differentiator, active filter, comparator, Schmitt trigger, adder**.
2. **Application 1 — Inverting summer:** inputs $V_a$, $V_b$, $V_c$ through $R_a$, $R_b$, $R_c$ to (−), with $R_f$ feedback.
3. KCL at the virtual ground gives **$V_o=-\left(\frac{R_f}{R_a}V_a+\frac{R_f}{R_b}V_b+\frac{R_f}{R_c}V_c\right)$**; with all equal to R, $V_o=-(V_a+V_b+V_c)$ (summing, scaling or averaging amplifier).
4. **Application 2 — Integrator:** R input, C feedback; $\frac{V_{in}}{R}=-C\frac{dV_o}{dt}$, so **$V_o=-\frac{1}{RC}\int V_{in}dt$** (square → triangle).
5. Both derivations use the ideal op-amp: **virtual short** ($V_-=V_+$) and **zero input current**. (Differentiator Q10 or Schmitt trigger Q13 may be written instead.)

### Unit 5 — Data Acquisition Systems & Data Converters (15)

**Q1. Define transducer.**

![Transducer — Block Diagram](images/be/u5_q1_transducer_block.png)

*Fig: Transducer — Block Diagram*

1. An **electrical transducer** is a device that converts a **physical quantity** (pressure, level, temperature, displacement, …) into a **proportional electrical quantity** (voltage or current).
2. Its output is electrical and **equivalent to the measured quantity**.
3. **Two main parts:** the **sensing element (sensor)**, which gives a measurable response to a physical change, and the **transduction element**, which converts the sensor output into electrical form.
4. Sometimes one element does both, e.g. a **thermocouple** (heat at the junction of two dissimilar metals → voltage).
5. A transducer is more than a sensor: it is a **sensor plus signal conditioning**, and its output is always meaningful (be_all_units). (🔍 search: transducer block diagram sensing element transduction element)

**Q2. Explain classification of transducers.**

![Classification of Transducers](images/be/u5_q2_transducer_classification.png)

*Fig: Classification of Transducers*

1. **By principle of transduction:** **resistive, inductive, capacitive**, depending on whether the input is converted into a change of R, L or C.
2. **Primary and secondary:** a **primary** transducer (mechanical device) changes the physical input into a **mechanical signal**; a **secondary** transducer converts that mechanical signal into an **electrical signal**.
3. **Active and passive:** **passive** needs an **external power supply** (R, L, C transducers); **active** is **self-generating** (piezoelectric crystal, photovoltaic cell, tacho-generator, thermocouple).
4. **Analog and digital:** **analog** gives a **continuous** output (strain gauge, LVDT, thermocouple, thermistor); **digital** gives a **digital/pulse** output.
5. **Transducer and inverse transducer:** a transducer converts **non-electrical → electrical**; an **inverse transducer** converts **electrical → physical** quantity.

**Q3. Define gauge factor.**
1. The **gauge factor G** describes the **sensitivity** of a strain gauge.
2. **Definition:** the **unit change in resistance per unit change in length**.
3. **Formula:** $G=\frac{\Delta R/R}{\Delta l/l}=\frac{\Delta R/R}{S}$, where strain $S=\frac{\Delta l}{l}$.
4. When a wire is stretched from l to l + Δl, its R rises from R to R + ΔR, because of the change in **length, area and resistivity** (**piezo-resistive effect**).
5. *(textbook) G ≈ 2 for metal-wire gauges and ≈ 100–200 for semiconductor gauges; a higher G means a more sensitive gauge.*

**Q4. What are the types of strain gauges?**
1. **Wire strain gauges**, divided into **unbonded** and **bonded**.
2. **Unbonded:** a resistance wire is **stretched between two frames** (insulated rigid pins). Force causes relative motion of the frames, strain and a change in R.
3. **Bonded wire:** a grid of fine wire (~25 µm) is **cemented to a base** (thin paper or Bakelite) and bonded to the structure with adhesive.
4. **Foil strain gauges:** a bonded type made of thin **metal foil** on a paper or plastic backing.
5. **Semiconductor strain gauges** (use the **piezo-resistive** effect). **Rosettes** combine two or more gauge elements to measure strain in several directions.

**Q5. What are the advantages of flash type ADC?**
1. **Fastest type of ADC:** conversion happens **simultaneously** in a set of comparators, hence "flash". Typical conversion time is **100 ns or less**.
2. **Simple construction**, easy to design.
3. Conversion is done in one step; no clock or counting sequence is needed.
4. **Disadvantage:** not suitable for a large number of bits; it needs **$2^n-1$ comparators**.
5. The comparator count **doubles for each added bit**, so it becomes bulky and expensive.

**Q6. What is resolution and step size?**
1. **Resolution (notes):** the **smallest increment of output** that the converter can produce. It is set by the number of bits N.
2. **Formula (notes):** $\text{Resolution}=\frac{V_{Ref}}{2^n-1}$.
3. More bits give finer resolution, for example a 3-bit converter has 7 steps from 0 to full scale.
4. **Step size:** the change in analog voltage for a change of **1 LSB**, i.e. the gap between adjacent output levels.
5. *(textbook) Many books write step size $=\frac{V_{FS}}{2^n}$ and resolution as $\frac{1}{2^n}$ of full scale. Use the notes' $\frac{V_{Ref}}{2^n-1}$ in the exam.*
- **Example:** n = 4, $V_{Ref}$ = 15 V → resolution = 15/15 = **1 V per step**.

**Q7. Explain construction and working of LVDT.** (🔍 search: LVDT construction and output vs displacement)

![LVDT — Construction and Output vs Displacement](images/be/u5_q7_lvdt.png)

*Fig: LVDT — Construction and Output vs Displacement*

1. **LVDT (Linear Variable Differential Transformer):** the most widely used **inductive transducer**; it converts **linear motion into an electrical signal**. The output is the **difference** of two secondary voltages.
2. **Construction:** one **primary** and **two secondary windings** (equal turns, one on each side of the primary) on a **hollow cylindrical former**. A movable **soft-iron core** (high permeability) is attached to the object being measured. The secondaries are in **series opposition**. A **stainless-steel housing** gives shielding.
3. **Principle (mutual inductance):** AC on the primary induces $e_1$ in $S_1$ and $e_2$ in $S_2$; the output is **$e_{out}=e_1-e_2$**.
4. **Null position:** equal flux linkage, so $e_1=e_2$ and $e_{out}=0$. **Core moved up (towards $S_1$):** $e_1>e_2$, so $e_{out}$ is **positive**. **Core moved down:** $e_2>e_1$, so $e_{out}$ is **negative**.
5. The output varies **linearly** with core displacement; the magnitude gives the **amount** of motion and the sign gives the **direction**.
6. **Advantages:** high range (**1.25–250 mm**), **no frictional loss**, high sensitivity (~40 V/mm), low hysteresis, low power (~1 W). **Disadvantages:** sensitive to **stray magnetic fields**, affected by vibration and temperature.

**Q8. Explain how thermocouple is used for temperature measurement.** (🔍 search: thermocouple temperature measurement circuit)

![Thermocouple Circuit](images/be/u5_q8_thermocouple.png)

*Fig: Thermocouple Circuit*

1. **Thermocouple:** a junction of **two dissimilar metals (or semiconductors)** that produces a small voltage (mV range), about **50 µV/°C**. It is an **active** transducer.
2. **Circuit:** **two junctions**, each made by **welding** the two metals: a **sensing (hot) junction** and a **reference (cold) junction** kept at a fixed temperature, usually **0 °C**.
3. The **output voltage depends on the temperature of the sensing junction** relative to the reference. *(textbook: this is the Seebeck effect.)*
4. The output is only about 50 µV/°C, so it is **amplified** for calibration and measurement. **Types:** **iron-constantan** (up to 760 °C), **chromel-alumel** (up to 1370 °C).
5. **Advantages:** cheaper than other temperature sensors, **fast response**, **wide range**. **Disadvantages:** **low accuracy**, recalibration is difficult.

**Q9. Explain the operation of R-2R ladder DAC.** (🔍 search: 3 bit R-2R ladder DAC op amp circuit)

![3-bit R-2R Ladder DAC](images/be/u5_q9_r2r_ladder_dac.png)

*Fig: 3-bit R-2R Ladder DAC*

1. **R-2R ladder DAC:** produces an analog output almost equal to the digital input, using an **R-2R ladder** in an **inverting adder** circuit.
2. **3-bit input $b_2b_1b_0$** ($b_2$ = MSB, $b_0$ = LSB). Each switch connects to **ground** for bit 0 and to **$-V_R$** for bit 1.
3. By **Thevenin's theorem and superposition**, each bit contributes a binary-weighted voltage: $b_2$ → $V_R/2$, $b_1$ → $V_R/4$, $b_0$ → $V_R/8$.
4. **Output:** **$V_0=V_R\left[\frac{b_2}{2^1}+\frac{b_1}{2^2}+\frac{b_0}{2^3}\right]$**; e.g. 101 → $V_R(1/2+1/8)=0.625V_R$. General (be_all_units, $R_f$ = 2R): $V_0=V_R\frac{R_f}{R}\left[\frac{b_1}{2^1}+\frac{b_2}{2^2}+\dots\right]$.
5. **Advantages:** only **two resistor values (R and 2R)**, so accurate resistors are easy to choose; more bits just need more R-2R sections. (R is typically 2.5–10 kΩ.)

**Q10. Write about successive approximation method ADC.** (🔍 search: successive approximation ADC block diagram)

![Successive Approximation ADC](images/be/u5_q10_sar_adc.png)

*Fig: Successive Approximation ADC*

1. **Principle:** the unknown analog input is approximated against an n-bit digital value **one bit at a time, starting with the MSB**, halving the range at each step. It is the **most widely used** ADC; conversion time is **constant** and ∝ number of bits.
2. **Blocks:** **successive approximation register (SAR)**, **n-bit DAC** and **comparator**. The DAC output $V_D$ goes to the comparator's (+) input and the unknown $V_A$ to the other input; the comparator output drives the SAR logic.
3. **Steps:** on start, the SAR sets **MSB = 1** and the others 0 (trial code 1000). If $V_A>V_D$ the bit is **kept**, otherwise it is **reset to 0**. The next bit is then set to 1 and compared.
4. **Example (4-bit, $V_A$ = 11 V):** 1000 (8 V) keep → 1100 (12 V) reset → 1010 (10 V) keep → **1011 (11 V)** = $V_A$, so conversion stops.
5. **Advantages:** small, **constant conversion time** independent of $V_A$; faster than counter type; good speed/power; compact and cheap compared with flash. **Disadvantages:** complex circuit; slower than flash. **Use:** data acquisition at > 10 kHz sampling.

**Q11. Explain flash type ADC.** (🔍 search: 2 bit and 3 bit flash ADC circuit)

![2-bit Flash ADC](images/be/u5_q11_flash_adc.png)

*Fig: 2-bit Flash ADC*

1. **Principle:** **compares the analog input with a set of reference voltages** at the same time. It is also called a **parallel ADC**. An n-bit output needs **$2^n-1$ comparators**.
2. **2-bit circuit:** **3 op-amp comparators**. $V_A$ goes to all **non-inverting** inputs; the **inverting** inputs get **V/4, 2V/4, 3V/4** from a **resistive divider** on +V.
3. A comparator gives **logic 1** (positive saturation) when $V_A$ exceeds its reference, else 0. E.g. $V_A<V/4$ → $C_1C_2C_3=000$ → coding circuit/**encoder** → $B_1B_0=00$.
4. **3-bit example (0–10 V, be_all_units):** 7 comparators; $V_A$ = 5 V gives comparator outputs 1111000, which the encoder turns into **100**.
5. **Advantages:** **fastest** (≤ 100 ns), simple. **Disadvantages:** not suitable for many bits; comparators double per added bit.

**Q12. Explain the construction and operation of strain gauge.** (🔍 search: unbonded strain gauge Wheatstone bridge and bonded strain gauge)

![Strain Gauge — Unbonded and Bonded Types](images/be/u5_q12_strain_gauge.png)

*Fig: Strain Gauge — Unbonded and Bonded Types*

1. **Principle:** when a metal conductor is **stretched or compressed**, its resistance changes because of changes in **length, cross-section** and **resistivity** (**piezo-resistive effect**). It is a **passive** transducer; sensitivity is given by the **gauge factor** $G=\frac{\Delta R/R}{\Delta l/l}$.
2. **Unbonded gauge:** **four equal resistance wires** on a platform, moved by a **force rod**. Under force, elements **A and D lengthen** and **B and C shorten**.
3. The four wires form a **Wheatstone bridge** (balanced when $R_AR_C=R_BR_D$). The force unbalances the bridge and gives an output voltage **∝ pressure/force**.
4. **Bonded wire gauge:** a grid of fine wire (~25 µm) **cemented** to a thin paper or Bakelite base and covered for protection. The base is **bonded** to the structure with adhesive, which transfers the strain well to the wires.
5. **Applications:** residual stress, vibration, torque, bending/deflection, compression/tension and strain measurement.

**Q13. Write the block diagram of instrumentation system.** (🔍 search: generalized instrumentation system block diagram)

![Instrumentation System — Block Diagram](images/be/u5_q13_instrumentation_block.png)

*Fig: Instrumentation System — Block Diagram*

1. **Instrumentation system:** instruments used to **record, monitor, indicate and control** physical parameters (pressure, temperature, …).
2. **Primary sensing element (sensor):** a transducer senses the physical quantity and converts it into an analog signal. **Variable conversion element:** converts it into a suitable form **without changing the information** (secondary transducer).
3. **Variable manipulation element:** **changes the numerical value** (amplifies/attenuates) to bring the signal into a suitable range.
4. **Data transmission element:** carries data to a distant place, e.g. a furnace, by **pneumatic pipe, electrical cable or radio link**. With a radio link the system is a **telemetry system**.
5. **Data presentation / controlling element:** **indicating, recording or controlling**; the output may also go to a controller.

**Q14. What are the types of analog to digital converters (ADC)?**
1. **Flash (parallel) ADC:** $2^n-1$ comparators work simultaneously; the **fastest**.
2. **Successive approximation ADC:** SAR + DAC + comparator, bit by bit from the MSB; **constant conversion time**; most widely used.
3. **Counter type (digital ramp) ADC:** a counter drives a DAC until $V_D$ reaches $V_A$; conversion time depends on $V_A$; slower than SAR.
4. **Continuous (tracking) type ADC:** an up/down counter follows the input continuously (named in the notes).
5. *(textbook)* **Dual-slope (integrating) ADC:** high accuracy and noise rejection, but slow (used in digital voltmeters).

**Q15. Define (or differentiate) active and passive transducers with examples.**

| Active transducer | Passive transducer |
|---|---|
| Does **not** need an external power source | Needs **external power supply** |
| **Self-generating**: develops its own voltage/current | Also called **externally powered** |
| Output comes directly from the physical input | Output is a change in **R, L or C**, read by an excitation circuit |
| e.g. **thermocouple, piezoelectric crystal, photovoltaic cell, tacho-generator** | e.g. **strain gauge (resistive), LVDT (inductive), capacitive transducers, thermistor** |

---

## Unit 3 — Feedback Amplifiers & Oscillators
> All long answers → **⭐ CIE-2 Unit 3 Q1–Q20** above. This section keeps only what those answers don't cover, plus the formula sheet.

### Oscillator basics (notes)
- **Oscillator:** generates an ac output **without any ac input**; converts **dc → ac**; it is an amplifier with **positive feedback**.
- **Classification:** **sinusoidal** (harmonic, 20 Hz–1 GHz) vs **non-sinusoidal** (relaxation: square/saw-tooth, 0 Hz–20 MHz).
- **Sinusoidal types:** **tuned LC** (RF: Hartley, Colpitts); **RC** (AF: phase-shift, Wien bridge); **crystal** (highly stable, up to 10 MHz); **negative-resistance** (tunnel diode).
- **Damped** oscillations = amplitude decreases with time (losses not compensated). **Undamped** = constant amplitude.
- **Tank circuit:** L ∥ C. Energy swaps between the C's electric field and the L's magnetic field, giving an oscillatory current; losses make the oscillations damped.
- **Practical oscillator** = **tank circuit** (frequency-determining) + **transistor amplifier** + **feedback circuit** (positive feedback in the correct phase).
- **Drawbacks of LC (why RC):** frequency instability, poor waveform, unsuitable for low frequencies, bulky and costly inductors.
- ⚠ The notes say positive feedback is "also called degenerative feedback". Positive feedback is **regenerative**; negative feedback is degenerative.

| RC oscillators | LC oscillators |
|---|---|
| Frequency depends on R, C | Frequency depends on L, C |
| Low/audio frequencies | High (radio) frequencies |
| Phase-shift, Wien bridge | Hartley, Colpitts, Clapp |

### Formula sheet
- **Closed-loop gain:** $A_f=\frac{A}{1+A\beta}$ (negative), $\frac{A}{1-A\beta}$ (positive); **loop gain** $A\beta$; $\beta=V_f/V_o$.
- **Bandwidth with feedback:** $f_{Hf}=f_H(1+A\beta)$, $f_{Lf}=f_L/(1+A\beta)$; **gain × BW = constant**.
- **$R_{if}$ / $R_{of}$:** voltage-series $R_i(1+\beta A_V)$ / $\frac{R_o}{1+\beta A_v}$ · voltage-shunt $\frac{R_i}{1+\beta R_M}$ / $\frac{R_o}{1+\beta R_m}$ · current-series $R_i(1+\beta G_M)$ / $R_o(1+\beta G_m)$ · current-shunt $\frac{R_i}{1+\beta A_I}$ / $R_o(1+\beta A_i)$.
- **Hartley:** $f=\frac{1}{2\pi\sqrt{(L_1+L_2+2M)C}}$, $h_{fe}\ge L_1/L_2$ · **Colpitts:** $f=\frac{1}{2\pi\sqrt{LC_T}}$, $C_T=\frac{C_1C_2}{C_1+C_2}$.
- **RC phase shift:** $f=\frac{1}{2\pi RC\sqrt6}$ · **Wien bridge:** $f=\frac{1}{2\pi RC}$ · **Crystal:** $f_s=\frac{1}{2\pi\sqrt{LC}}$, $f_p=\frac{1}{2\pi\sqrt{LC_T}}$.

### Numericals (be_all_units)
- **BW with feedback:** A = 100, $A_f$ = 30, $f_H$ = 10 kHz. Then $1+A\beta=100/30=3.33$, so $\beta=0.0233$, and $BW_f=f_H(1+A\beta)=$ **33.3 kHz**.
- **Gain stability:** $A_f$ = 100; A changes by 20%, $A_f$ may change by only 2%. Then $1+A\beta=20/2=10$, so **A = 1000** and **β = 0.009**.
- **Hartley:** $L_1$ = **241.44 µH** (see CIE Q12). **Colpitts:** **11.25 MHz** (see CIE Q9).

#### 2-mark quick hits
- **Feedback** → injecting a fraction of the output back to the input; its purpose is to reduce noise and stabilise the amplifier.
- **Barkhausen** → $\lvert A\beta\rvert=1$ and loop phase 0°/360°.
- **Advantages of crystal oscillator** → excellent frequency stability, high frequency, automatic amplitude control.
- **Why LC is not used at low frequency** → the required L becomes very large and costly.
- **Piezo-electric effect** → stress on a crystal face produces a voltage across the opposite faces, and vice versa.
- **Hartley sustained-oscillation condition** → $h_{fe}\ge L_1/L_2$.

## Unit 4 — Operational Amplifier
> All long answers → **⭐ CIE-2 Unit 4 Q1–Q14** above.

### Formula sheet
- **Inverting** $A_v=-\frac{R_f}{R_i}$ · **non-inverting** $A_v=1+\frac{R_1}{R_2}$ (notes: $R_1$ = feedback) · **difference** $v_0=\frac{R_2}{R_1}(v_2-v_1)$ · **follower** $A_v=1$.
- **Adder** $V_0=-R_f\sum\frac{V_k}{R_k}$ · **integrator** $V_o=-\frac{1}{RC}\int V_{in}dt$ · **differentiator** $V_o=-RC\frac{dV_{in}}{dt}$.
- **Schmitt (notes' labels):** $V_{UT,LT}=\pm\frac{R_1}{R_1+R_2}V_{sat}$, $V_H=\frac{2R_1V_{sat}}{R_1+R_2}$.
- **CMRR** $=A_{OL}/A_{cm}$ (dB: $20\log$) · **SR** $=\Delta V_{out}/\Delta t$ (V/µs) · $I_B=\frac{I_1+I_2}{2}$, $I_{OS}=\lvert I_1-I_2\rvert$.

#### 2-mark quick hits
- **Virtual short** → with $A_{OL}=\infty$, $V_-=V_+$ and no current enters the inputs.
- **Input offset voltage** → differential dc input needed to make $V_o$ = 0 (≤ 2 mV).
- **Limitation of open-loop op-amp** → its huge gain drives the output to saturation and amplifies noise, so it is used with feedback.
- **Hysteresis** → $V_H=V_{UT}-V_{LT}$; gives noise immunity.
- **Precision rectifier** → op-amp + diode; rectifies signals below 0.7 V.
- **Slew rate of a step from −9 V to +9 V in 1 µs** → 18 V/µs.

## Unit 5 — Data Acquisition Systems & Data Converters
> All long answers → **⭐ CIE-2 Unit 5 Q1–Q15** above.

- **Electronic instrumentation (be_all_units):** **input unit (transducer) → signal conditioning/processing unit** (amplifiers, filters, ADC) **→ output unit** (meter, CRO, recorder, computer).
- **Limitations of LVDT:** needs large displacement for high output; must be shielded from magnetic fields; affected by vibration and temperature.
- **Formula sheet:** $G=\frac{\Delta R/R}{\Delta l/l}$ · LVDT $e_{out}=e_1-e_2$ · thermocouple ≈ 50 µV/°C · R-2R $V_0=V_R\left[\frac{b_2}{2}+\frac{b_1}{4}+\frac{b_0}{8}\right]$ · resolution $=\frac{V_{Ref}}{2^n-1}$ · flash ADC needs $2^n-1$ comparators · SAR needs n clock steps.

#### 2-mark quick hits
- **Applications of strain gauge** → residual stress, vibration, torque, bending/deflection, tension/compression.
- **Telemetry system** → instrumentation that uses a radio link for data transmission.
- **Rosette** → two or more strain-gauge elements measuring strain in several directions.
- **Comparators for a 3-bit flash ADC** → 7.
- **Inverse transducer** → converts an electrical quantity into a physical one.
- **LVDT null position** → $e_1=e_2$, so $e_{out}=0$.

## Unit 1 — PN Diode, Rectifiers, Zener, CRO
> ★ = teacher's Unit-1 important list (19 questions, all answered below, merged where they overlap).

### PN Junction Diode
- **Def:** **Doping** adds impurity: **P-type** gets a trivalent **acceptor** (majority holes); **N-type** gets a pentavalent **donor** (majority electrons). At the PN junction a **depletion region** forms with a **potential barrier**.
- **Diode equation:** $I=I_0(e^{V/\eta V_T}-1)$, $V_T=T/11600\approx26$ mV; **cut-in voltage** Si 0.7 V, Ge 0.3 V.

**Q. Explain the V-I characteristics of p-n junction diode.** ★ (🔍 search: PN junction diode VI characteristics Si Ge)

![PN Junction Diode — V-I Characteristics](images/be/u1_pn_diode_vi.png)

*Fig: PN Junction Diode — V-I Characteristics*

1. **Forward bias** (anode +, cathode −): the external voltage cancels the **potential barrier**.
2. Below the **cut-in voltage** (Si 0.7 V, Ge 0.3 V) the current is very small; above it the current rises **rapidly (exponentially)**.
3. **Reverse bias** (anode −): the depletion region widens; only **minority carriers** flow, giving a constant **reverse saturation current** (µA, larger in Ge).
4. At the **breakdown voltage** the reverse current rises suddenly (**Zener/avalanche breakdown**) and can damage a normal diode.
5. Graph: forward curve in the 1st quadrant, reverse curve in the 3rd; $I=I_0(e^{V/\eta V_T}-1)$.

**Q. Define forward static and dynamic resistances of diode.** ★
1. **Static (DC) resistance:** ratio of the DC voltage across the diode to the DC current, $R_F=\frac{V_F}{I_F}$.
2. It is measured at a single **operating point (Q-point)** on the characteristic.
3. **Dynamic (AC) resistance:** ratio of a change in voltage to the change in current, $r_f=\frac{\Delta V_F}{\Delta I_F}$.
4. It equals the inverse of the **slope** of the V-I curve, $r_f=\frac{\eta V_T}{I_F}$, so it falls as the current rises.
5. **Reverse resistance** is very large (MΩ) because the depletion region blocks current.

**Q. $I_0=10\ \mu A$ (Si). Find the diode current at $V_F=0.6$ V, room temperature.** ★
1. **Given:** $I_0=10\ \mu A$, $V=0.6$ V, Si so $\eta=2$, $V_T=26$ mV (assumed for room temperature).
2. **Formula:** $I=I_0(e^{V/\eta V_T}-1)$.
3. **Exponent:** $\frac{V}{\eta V_T}=\frac{0.6}{0.052}=11.54$, and $e^{11.54}\approx1.025\times10^5$.
4. $I=10\times10^{-6}\times(1.025\times10^5-1)$.
5. **Answer:** $I\approx$ **1.03 A**. (With $\eta=1$ the result is unrealistically large, so η=2 is used for Si.)
- **Diode-current problem sheet (notes: $V_T$ = 26 mV at 300 K; $I=I_S(e^{V/\eta V_T}-1)$, $V=\eta V_T\ln(I/I_S)$):**
  1. $I_S=10^{-12}$ A, 0.65 V, η=2 → $e^{12.5}$ → **0.268 µA**.
  2. $I_S=5\times10^{-14}$ A, η=1, 2 mA → $V=0.026\ln(4\times10^{10})=$ **0.635 V**.
  3. 1 mA at 0.6 V, η=2 → $I_S=10^{-3}e^{-11.54}=$ **9.7 nA**.
  4. $I_S=10^{-15}$ A, η=1: 0.2 V → **2.2 pA**; 0.4 V → **4.7 nA**; 0.6 V → **10.5 µA** (current rises exponentially).
  5. Reverse bias −0.1 V, $I_S=2\times10^{-13}$ A → $I\approx-I_S=$ **−0.2 pA**.
  6. 5 mA at 0.7 V → 0.72 V, η=2 → $I_2=5e^{0.02/0.052}=$ **7.35 mA**.
  7. Same $I_S$, 0.6 V: η=1 gives $e^{23.08}$, η=2 gives $e^{11.54}$ → **lower η gives much higher current**.
  8. $I_S=10^{-12}$ A, 10 mA → **0.60 V** (η=1), **1.20 V** (η=2).
  9. Neglecting "−1": % error $=\frac{1}{e^x-1}\times100\approx$ **0.001%** at 0.6 V, η=2.
  10. $I_S=10^{-15}$ A, 0.65 V (η=2 used): 26 mV → **2.68×10⁻¹⁰ A**; 30 mV → **5.05×10⁻¹¹ A**. *(The sheet assumes $I_S$ constant; in reality $I_S$ rises with temperature, so current increases.)*

**Q. Write the applications of diode.** ★
1. **Rectifiers:** convert AC to DC in power supplies.
2. **Clippers and clampers:** wave shaping.
3. **Switches** in digital and logic circuits.
4. **Voltage multipliers**, **detectors** (radio demodulation) and **reverse-polarity protection**.
5. **Special diodes:** **Zener** (voltage regulator), **LED** (display), **photodiode** (light sensor).

### Rectifiers — HWR, Centre-tap FWR, Bridge
- **Def:** **Rectifier** converts **AC into pulsating DC**. Types: **half wave, centre-tapped full wave, bridge**.
- **Regulation** $=\frac{V_{NL}-V_{FL}}{V_{FL}}\times100=\frac{r_f}{R_L}\times100\%$. **PIV** = maximum reverse voltage a diode withstands while OFF.

**Q. Draw and explain the half wave rectifier. Find ripple factor and efficiency.** ★ (🔍 search: half wave rectifier circuit and waveforms)

![Half Wave Rectifier — Circuit and Waveforms](images/be/u1_half_wave_rectifier.png)

*Fig: Half Wave Rectifier — Circuit and Waveforms*

1. **Circuit:** step-down transformer, one diode and $R_L$ in series; input $v=V_m\sin\omega t$.
2. **Positive half:** the diode is **forward biased** and conducts, so the output follows the input. **Negative half:** the diode is **reverse biased** and the output is 0.
3. **Averages:** $I_{dc}=\frac{I_m}{\pi}$, $V_{dc}=\frac{V_m}{\pi}$, $I_{rms}=\frac{I_m}{2}$.
4. **Ripple:** $\gamma=\sqrt{(I_{rms}/I_{dc})^2-1}=\sqrt{(\pi/2)^2-1}=$ **1.21**.
5. **Efficiency:** $\eta=\frac{(I_m/\pi)^2R_L}{(I_m/2)^2(r_f+R_L)}=\frac{0.406}{1+r_f/R_L}$, so the maximum is **40.6%** (notes print 40.8% / 0.405; the standard value is 40.6%).
6. **TUF** $=\frac{2\sqrt2}{\pi^2}=$ **0.287** (notes: 0.286); **PIV $=V_m$**. **Disadvantages:** high ripple, low η, low TUF.

**Q. Describe the working of full wave rectifier and derive γ, η, TUF, % regulation, PIV.** ★ (🔍 search: full wave rectifier waveforms)

![Full Wave Rectifier — Waveforms](images/be/u1_full_wave_waveforms.png)

*Fig: Full Wave Rectifier — Waveforms*

1. **Working:** both half cycles are used; one diode (or pair) conducts in each half, so the load current always flows in the same direction.
2. **Averages:** $I_{dc}=\frac{2I_m}{\pi}$, $V_{dc}=\frac{2V_m}{\pi}=0.637V_m$, $I_{rms}=\frac{I_m}{\sqrt2}$.
3. **Ripple:** $\gamma=\sqrt{(\pi/2\sqrt2)^2-1}=$ **0.482**.
4. **Efficiency:** $\eta=\frac{(2I_m/\pi)^2R_L}{(I_m/\sqrt2)^2(r_f+R_L)}=\frac{0.812}{1+r_f/R_L}$, so the maximum is **81.2%**.
5. **TUF:** centre-tap secondary **0.574**, primary 0.812, average **0.693**; bridge **0.812**.
6. **% Regulation** $=\frac{V_{NL}-V_{FL}}{V_{FL}}\times100=\frac{r_f}{R_L}\times100$ (bridge: $\frac{2r_f}{R_L}\times100$).
7. **PIV:** centre-tap **$2V_m$**, bridge **$V_m$**; ripple frequency **$2f$**.

**Q. Draw the centre-tapped full wave rectifier and explain its working.** ★ (🔍 search: centre tapped full wave rectifier circuit)

![Centre-Tapped Full Wave Rectifier](images/be/u1_centre_tap_fwr.png)

*Fig: Centre-Tapped Full Wave Rectifier*

1. **Circuit:** a **centre-tapped transformer**, two diodes D1 and D2, and $R_L$ connected between the centre tap and the joined cathodes.
2. **Positive half:** the anode of D1 is +ve and of D2 is −ve, so **D1 conducts** and D2 is OFF.
3. **Negative half:** **D2 conducts** and D1 is OFF; the current through $R_L$ is in the **same direction**.
4. **Output:** full-wave pulsating DC, $V_{dc}=\frac{2V_m}{\pi}$, ripple frequency $2f$.
5. **Each diode's PIV is $2V_m$**. Drawback: needs a centre-tapped transformer.

**Q. Explain the operation of bridge full wave rectifier with waveforms.** ★ (🔍 search: bridge rectifier circuit and waveforms)

![Bridge Rectifier](images/be/u1_bridge_rectifier.png)

*Fig: Bridge Rectifier*

1. **Circuit:** four diodes D1–D4 in a closed-loop **bridge**; the AC goes to one diagonal and $R_L$ to the other. No centre tap is needed.
2. **Positive half:** **D1 and D2 conduct in series**; D3 and D4 are reverse biased.
3. **Negative half:** **D3 and D4 conduct**; D1 and D2 are OFF. The load current keeps the same direction.
4. **Output:** $V_{dc}=0.637V_m$, ripple frequency $2f$ (100 Hz for 50 Hz); output peak is 1.4 V lower (2 diode drops).
5. **PIV $=V_m$**, **TUF 0.812**; a smaller, cheaper transformer.

**Q. Compare half wave rectifier with full wave rectifier.** ★

| Parameter | HWR | FWR-CT | Bridge |
|---|---|---|---|
| Diodes | 1 | 2 | 4 |
| $V_{dc}$ | $V_m/\pi$ | $2V_m/\pi$ | $2V_m/\pi$ |
| γ | 1.21 | 0.482 | 0.482 |
| η max | 40.6% | 81.2% | 81.2% |
| TUF | 0.287 | 0.693 | 0.812 |
| PIV | $V_m$ | $2V_m$ | $V_m$ |
| Ripple freq | $f$ | $2f$ | $2f$ |

**Q. Advantages and disadvantages of all three rectifiers.** ★

| Rectifier | Advantages | Disadvantages |
|---|---|---|
| **HWR** | Simple, cheap, 1 diode | γ high, η low, TUF low, core saturation |
| **CT-FWR** | γ 0.482, η 81.2%, no core saturation | Needs a centre tap, PIV $2V_m$ |
| **Bridge** | No centre tap, PIV $V_m$, best TUF | 4 diodes, 2 diode drops |


### Filters
- **Def:** a **filter** removes the **AC ripple** so only DC remains. Types: **inductor, capacitor, LC (L-section), CLC (π)**. L-filter: $\gamma=\frac{R_L}{3\sqrt2\omega L}$.

**Q. Explain the operation of a capacitor filter with full wave rectifier.** ★ (🔍 search: capacitor filter full wave rectifier waveform)

![Capacitor Filter with Full Wave Rectifier](images/be/u1_capacitor_filter_fwr.png)

*Fig: Capacitor Filter with Full Wave Rectifier*

1. A large **C** is connected **across $R_L$** at the rectifier output.
2. **Charging:** while the diodes conduct, C charges almost to $V_m$ quickly (only the small $r_f$ is in the path).
3. **Discharging:** between peaks C discharges slowly through $R_L$ (discharge is about **100× longer** than charging), so the output stays high.
4. The ripple is **triangular**: $V_{r,pp}=\frac{I_{dc}}{2fC}$, $V_{r,rms}=\frac{V_{r,pp}}{2\sqrt3}$.
5. **$\gamma=\frac{1}{4\sqrt3fCR_L}$** (HWR: $\frac{1}{2\sqrt3fCR_L}$). Gives high $V_{dc}$ at light load but **poor regulation**.

### Zener Diode & Breakdown
- **Def:** a **Zener diode** is a **heavily doped** diode with a **thin depletion region**, designed to work in **reverse breakdown** at a constant $V_Z$.

**Q. Distinguish between Zener breakdown and avalanche breakdown.** ★

| Zener breakdown | Avalanche breakdown |
|---|---|
| **Heavily doped**, thin depletion | **Lightly doped**, wide depletion |
| Strong **electric field** pulls valence electrons | **Collisions (impact ionisation)** multiply carriers |
| Low voltage ($V_Z$ < ~6 V) | High voltage (> ~6 V) |
| −ve temperature coefficient | +ve temperature coefficient |
| Sharp knee | Gradual |

**Q. Write short notes on breakdown mechanisms.** ★
1. **Breakdown:** when reverse voltage is raised a lot, a **sudden rise in reverse current** occurs at the **breakdown (Zener) voltage**.
2. **Avalanche breakdown:** minority carriers gain high energy, **collide with atoms** and knock out more electrons; this chain reaction multiplies carriers.
3. Avalanche occurs at **high reverse voltage** in lightly doped junctions.
4. **Zener breakdown:** in **heavily doped** junctions the thin depletion region gives a **strong electric field** that breaks covalent bonds directly.
5. Zener occurs at **low voltage (< 6 V)**. Normal diodes are damaged by breakdown; Zener diodes are designed to work in it.

**Q. Zener diode as voltage regulator (short notes / how it acts).** ★ (🔍 search: zener diode voltage regulator circuit)

![Zener Diode Voltage Regulator](images/be/u1_zener_regulator.png)

*Fig: Zener Diode Voltage Regulator*

1. **Voltage regulator** keeps the load voltage constant; the Zener is **reverse biased in parallel with $R_L$**, with a series $R_S$.
2. In breakdown, $V_o=V_Z$; $I_S=I_Z+I_L$ and $R_S=\frac{V_{in}-V_Z}{I_Z+I_L}$.
3. **Line regulation** ($R_L$ fixed, $V_{in}$ varies): $V_{in}$↑ → $I_Z$↑ → extra drop across $R_S$ → $V_o$ stays constant.
4. **Load regulation** ($V_{in}$ fixed, $R_L$ varies): $I_L$↑ → $I_Z$↓ by the same amount → $V_o$ stays constant.
5. Valid while $I_{Z,min}<I_Z<I_{Z,max}$; $R_S$ also **limits current** under load faults.

**Q. Differences between rectifier and regulator.** ★

| Rectifier | Regulator |
|---|---|
| Converts **AC → pulsating DC** | Keeps **DC output constant** |
| Uses PN diodes | Uses a **Zener** diode or IC |
| Output has **ripple** | Output is **steady** |
| Placed first in a power supply | Placed after the filter |
| Rated by γ, η, TUF | Rated by **line/load regulation** |

### CRT & CRO
- **Def:** a **CRO** displays waveforms (voltage vs time); its heart is the **CRT**.

**Q. Explain the construction of CRT.** ★ (🔍 search: CRT construction diagram labelled)

![CRT Construction](images/be/u1_crt_construction.png)

*Fig: CRT Construction*

1. **Electron gun** = **heater, cathode, control grid, accelerating anode, focusing anode**; the heated cathode emits electrons (**thermionic emission**).
2. **Control grid** controls the electron flow, and therefore the **brightness** of the spot.
3. **Accelerating anode** (high +ve voltage, up to ~20 kV) speeds up the electrons; the **focusing anode** makes a **narrow beam**.
4. **Vertical and horizontal deflection plates** move the beam up/down and left/right with their electric fields.
5. **Fluorescent screen** coated with **phosphor** (zinc silicate) glows where the beam strikes (**fluorescence**); everything is inside an **evacuated** glass tube.

**Q. Draw the block diagram of CRO and explain.** ★ (🔍 search: CRO block diagram)

![CRO Block Diagram](images/be/u1_cro_block_diagram.png)

*Fig: CRO Block Diagram*

1. **CRT:** produces the focused beam and displays the trace.
2. **Vertical amplifier:** a wide-band amplifier for the input signal; its output drives the **vertical plates** through the **delay line** (which delays the signal so no part is lost).
3. **Trigger circuit:** converts the input into uniform trigger pulses to **synchronise** the sweep with the signal.
4. **Time-base (sweep) generator:** makes the **sawtooth** voltage; the **horizontal amplifier** amplifies it for the **horizontal plates**.
5. **Power supply:** **negative high voltage** (−1000 to −1500 V) for the CRT and **positive low voltage** (300–400 V) for the amplifiers.

**Q. Explain the applications of CRO.** ★
1. **Voltage measurement:** $V_{p-p}=$ (vertical p-p divisions) × (volts/div).
2. **Period & frequency:** $T=$ (horizontal divisions per cycle) × (time/div), $f=1/T$.
3. **Phase difference:** $\phi=$ (phase difference in divisions) × (degrees/div), or by **Lissajous figures**.
4. **Waveform display** and **current** measurement (as the voltage across a known resistor).
5. **Testing** of circuits, TV and radar, and medical uses (ECG).

#### 2-mark quick hits
- **Doping** → adding impurity to raise conductivity; needed because pure Si has few carriers.
- **Cut-in voltage** → forward voltage at which current rises sharply (Si 0.7 V, Ge 0.3 V).
- **Reverse saturation current** → small, constant reverse current from minority carriers.
- **Ripple factor / TUF** → $V_{r,rms}/V_{dc}$ / $P_{dc}$ ÷ transformer VA rating.
- **Purpose of filter** → remove ripple; C, L, LC, π.
- **FWR over HWR** → η 81.2%, γ 0.482, no core saturation.

## Unit 2 — BJT & JFET
> ★ = teacher's Unit-2 important list (12 questions, all answered below).

### BJT basics
- **Def:** a **BJT** is a 3-terminal device whose operation depends on both **majority and minority carriers** (hence **bipolar**). The **emitter** is heavily doped (injects carriers), the **base** is lightly doped and very thin, and the **collector** is moderately doped.
- In an NPN transistor, more than **95%** of the injected electrons cross into the collector; a few recombine in the base to form $I_B$. $I_E=I_C+I_B$; $I_C=\alpha I_E+I_{CBO}$; $I_C=\beta I_B+(1+\beta)I_{CBO}$.

**Q. Justify the name transistor for BJT.** ★

![BJT and JFET Symbols](images/be/u2_bjt_jfet_symbols.png)

*Fig: BJT and JFET Symbols*

1. **Transistor = "transfer" + "resistor"**.
2. The input (E-B junction) is **forward biased**, so the input resistance is **low**.
3. The output (C-B junction) is **reverse biased**, so the output resistance is **high**.
4. The signal current is **transferred** from the low-resistance input circuit to the high-resistance output circuit ($I_C\approx I_E$).
5. Because $V=IR$ and R is larger at the output, the signal is **amplified**. Hence "transfer of resistance" gives the name transistor.

**Q. Relation between α, β, γ.** ★
1. **Definitions:** $\alpha=\frac{I_C}{I_E}$ (CB), $\beta=\frac{I_C}{I_B}$ (CE), $\gamma=\frac{I_E}{I_B}$ (CC), with $I_E=I_B+I_C$.
2. Divide $I_E=I_B+I_C$ by $I_C$: $\frac{1}{\alpha}=\frac{1}{\beta}+1$, so **$\beta=\frac{\alpha}{1-\alpha}$** and **$\alpha=\frac{\beta}{1+\beta}$**.
3. Divide $I_E=I_B+I_C$ by $I_B$: **$\gamma=1+\beta$**.
4. Substitute for β: **$\gamma=\frac{1}{1-\alpha}$**.
5. **Typical values:** α = 0.95–0.99, β = 20–500, γ = β+1.

**Q. CE current gain β = 49. Find the CB gain α and $I_B$ when $I_E$ = 3 mA.** ★
1. **Given:** β = 49, $I_E$ = 3 mA.
2. **Formula:** $\alpha=\frac{\beta}{1+\beta}$.
3. $\alpha=\frac{49}{50}=$ **0.98**.
4. $I_B=\frac{I_E}{1+\beta}=\frac{3}{50}$ mA.
5. **Answer:** $I_B=$ **60 µA** (and $I_C=I_E-I_B=2.94$ mA).

**Q. α = 0.98 and $I_E$ = 1 mA. Determine $I_B$ and β.** ★
1. **Given:** α = 0.98, $I_E$ = 1 mA.
2. $I_C=\alpha I_E=0.98$ mA.
3. $I_B=I_E-I_C=1-0.98=0.02$ mA = **20 µA**.
4. $\beta=\frac{\alpha}{1-\alpha}=\frac{0.98}{0.02}=$ **49**.
5. **Check:** $\beta=\frac{I_C}{I_B}=\frac{0.98}{0.02}=49$ ✓.

**Q. What are the modes of transistor? (with biasing)** ★

| Mode | E-B junction | C-B junction | Use |
|---|---|---|---|
| **Active** | Forward | Reverse | **Amplifier** |
| **Saturation** | Forward | Forward | **Closed switch**, $I_C=I_E$ (max) |
| **Cut-off** | Reverse | Reverse | **Open switch**, $I_C=I_E=I_B=0$ |
| **Inverse active** | Reverse | Forward | Not used |

**Q. What are the biasing conditions for transistor in active region?** ★
1. **Emitter-base junction: forward biased** ($V_{BE}\approx0.7$ V for Si).
2. **Collector-base junction: reverse biased** (NPN: collector more +ve than base).
3. The emitter **injects** majority carriers into the thin base.
4. Few carriers recombine in the base ($I_B$ small); most are **swept into the collector** by the reverse-bias field.
5. So $I_C=\beta I_B$ (≈ $\alpha I_E$), and the transistor works as a **linear amplifier**.

**Q. Why is BJT a current-controlled device?** ★
1. The **output current $I_C$** is controlled by the **input base current $I_B$**: $I_C=\beta I_B$.
2. The input junction is **forward biased** (low input resistance), so the input draws an **appreciable current**.
3. A small $\Delta I_B$ causes a large $\Delta I_C$ (current gain β).
4. Without base current ($I_B=0$) the transistor is in **cut-off** ($I_C\approx0$).
5. FET, by contrast, is **voltage-controlled**: $V_{GS}$ controls $I_D$ with almost no gate current.

**Q. Construction of PNP transistor with biasing; mention configurations.** (be_all_units) (🔍 search: PNP transistor construction and biasing)

![PNP Transistor — Construction and Biasing](images/be/u2_pnp_construction_biasing.png)

*Fig: PNP Transistor — Construction and Biasing*

1. A thin **N-base** sits between the **P-emitter** and **P-collector**, forming junctions $J_E$ and $J_C$.
2. **Biasing:** E-B **forward**, C-B **reverse**.
3. Holes go from the emitter into the base; ~2–5% recombine (this is $I_B$) and the rest form $I_C$.
4. $I_E=I_B+I_C$ and $I_C=\alpha I_E+I_{CBO}$.
5. **Configurations:** **CB, CE, CC**.

### Configurations CB / CE / CC

**Q. Draw the CE configuration and explain its input and output characteristics.** ★ (🔍 search: CE configuration input output characteristics circuit)

![CE Configuration — Circuit and Characteristics](images/be/u2_ce_configuration.png)

*Fig: CE Configuration — Circuit and Characteristics*

1. **Circuit:** the emitter is common; input between **B–E** ($V_{BB}$), output between **C–E** ($V_{CC}$), with meters for $I_B$, $V_{BE}$, $I_C$, $V_{CE}$.
2. **Input characteristics:** $I_B$ vs $V_{BE}$ at constant $V_{CE}$. They look like a forward-biased diode (cut-in 0.7 V).
3. As $V_{CE}$ rises the input curve **shifts right** (**Early effect**: base width shrinks).
4. **Output characteristics:** $I_C$ vs $V_{CE}$ at constant $I_B$, with **active** (flat, $I_C=\beta I_B$), **saturation** ($V_{CE}$ < 0.2 V) and **cut-off** ($I_B=0$) regions.
5. **Emitter hybrid parameters** (from the slopes): $h_{ie}=\frac{\Delta V_{BE}}{\Delta I_B}$ (500–2000 Ω), $h_{re}=\frac{\Delta V_{BE}}{\Delta V_{CE}}$ ($10^{-5}$–$10^{-4}$), $h_{fe}=\frac{\Delta I_C}{\Delta I_B}$ (20–200), $h_{oe}=\frac{\Delta I_C}{\Delta V_{CE}}$. DC gain is $\beta=I_C/I_B$.

**Q. Draw the CB configuration and explain its input and output characteristics.** ★ (🔍 search: CB configuration input output characteristics circuit)

![CB Configuration — Circuit and Characteristics](images/be/u2_cb_configuration.png)

*Fig: CB Configuration — Circuit and Characteristics*

1. **Circuit:** the base is common; input between **E–B** ($V_{EE}$), output between **C–B** ($V_{CC}$).
2. **Input characteristics:** $I_E$ vs $V_{EB}$ at constant $V_{CB}$ (first $V_{CB}=0$, then higher values). The E-B junction is FB, so it acts as a **diode** and $I_E$ rises rapidly.
3. **Output characteristics:** $I_C$ vs $V_{CB}$ at constant $I_E$. $I_C$ is **independent of $V_{CB}$**, so the curves are **parallel to the $V_{CB}$ axis** ($I_C\approx\alpha I_E$).
4. **Regions:** **active** (C-B reverse), **saturation** (C-B forward, $I_C$ falls to 0), **cut-off** ($I_E=0$, only $I_{CBO}$). Base-width change with $V_{CB}$ is the **Early effect**.
5. DC gain is $\alpha=I_C/I_E$ (<1). **Base hybrid parameters** come from the slopes: $h_{ib}$ (20–50 Ω), $h_{fb}$ (0.9–1.0), $h_{rb}$ ($10^{-5}$–$10^{-4}$), $h_{ob}$.

**Q. Draw the CC configuration and explain its input and output characteristics.** ★ (🔍 search: CC configuration common collector characteristics)

![CC Configuration — Circuit and Characteristics](images/be/u2_cc_configuration.png)

*Fig: CC Configuration — Circuit and Characteristics*

1. **Circuit:** the collector is common; input between **B–C**, output between **E–C** (load in the emitter), also called an **emitter follower**.
2. **Input characteristics:** $I_B$ vs $V_{BC}$ at constant $V_{CE}$ (repeated for higher $V_{CE}$).
3. **Output characteristics:** $I_E$ vs $V_{EC}$ at constant $I_B$. $I_E$ is nearly independent of the output voltage, so the curves are **parallel to the $V_{EC}$ axis** (similar to CE). $h_{ic},h_{fc},h_{rc},h_{oc}$ come from the slopes.
4. **DC gain:** $\gamma=\frac{I_E}{I_B}=1+\beta$ (high); voltage gain ≈ 1.
5. **High $R_i$, low $R_o$** → used as a **buffer** for impedance matching.

**Q. Compare CE, CB, CC configurations.** ★

| Property | CB | CE | CC |
|---|---|---|---|
| Common terminal | Base | Emitter | Collector |
| $R_i$ | Low (~50 Ω) | Medium (~1 kΩ) | High (~500 kΩ) |
| $R_o$ | High | Medium | Low |
| $A_I$ | α < 1 | β (high) | 1+β (high) |
| $A_V$ | High | High | ≈ 1 |
| Phase shift | 0° | 180° | 0° |
| Use | HF amplifier | **Amplifier** | **Buffer** |

### h-parameter model & CE amplifier
- **Def:** **h (hybrid) parameters** form a small-signal model: $V_1=h_iI_1+h_rV_2$, $I_2=h_fI_1+h_oV_2$. Here $h_i$ = **input impedance**, $h_r$ = **reverse voltage gain**, $h_f$ = **forward current gain**, $h_o$ = **output admittance**. Notation: $h_{ie}$ = short-circuit input impedance, $h_{re}$ = open-circuit reverse voltage transfer ratio, $h_{fe}$ = short-circuit forward current gain, $h_{oe}$ = open-circuit output admittance. (🔍 search: h parameter equivalent circuit CE CB)
- **Advantages of h-parameters:** real numbers up to radio frequencies; easy to **measure**; obtainable from the **static characteristics**; convenient for analysis; easily converted between configurations; supplied by manufacturers.

**Q. How does a transistor act as an amplifier in CE configuration?** ★ (🔍 search: CE amplifier voltage divider bias circuit)

![Single-Stage CE Amplifier](images/be/u2_ce_amplifier.png)

*Fig: Single-Stage CE Amplifier*

1. **Circuit elements:** $R_1$, $R_2$, $R_E$ provide **biasing & stabilisation** (Q-point in the **active region**); $C_{in}$ couples only the AC input; $C_E$ is the **emitter bypass** (low-reactance AC path); the output coupling C passes only AC.
2. A small AC input changes $V_{BE}$, which changes $I_B$.
3. $I_C=\beta I_B$, so $I_C$ changes **β times** more.
4. $V_{CE}=V_{CC}-I_CR_C$ swings widely, giving a **large output voltage**.
5. The output is **180° out of phase**, with $A_V\approx-\frac{h_{fe}R_L}{h_{ie}}$. **Frequency response:** gain is flat at mid frequencies and falls at the low and high ends; $f_L$ and $f_H$ are where gain $=A_M/\sqrt2$, and **BW $=f_H-f_L$**.

**Q. CE amplifier — derive $A_I$, $R_i$, $A_V$, $R_o$ using hybrid model.** (be_all_units)

![h-Parameter Models (CE, CB, CC)](images/be/u2_h_parameter_models.png)

*Fig: h-Parameter Models (CE, CB, CC)*

1. Replace the transistor with its **h-model**; load $R_L$, source resistance $R_s$.
2. **$A_I=\frac{-h_{fe}}{1+h_{oe}R_L}$**.
3. **$R_i=h_{ie}+h_{re}A_IR_L$**.
4. **$A_V=\frac{A_IR_L}{R_i}$**; **$Y_o=h_{oe}-\frac{h_{fe}h_{re}}{h_{ie}+R_s}$**, $R_o=1/Y_o$.
5. **Approximation** ($h_{oe}R_L<0.1$): $A_I\approx-h_{fe}$, $R_i\approx h_{ie}$, $A_V\approx-h_{fe}R_L/h_{ie}$.

### JFET
- **Def:** a **JFET** is a **unipolar, voltage-controlled** device; $V_{GS}$ sets the channel width. The gate is reverse-biased, so **$R_i$ is very high**.
- **Shockley:** $I_D=I_{DSS}(1-V_{GS}/V_P)^2$. **Pinch-off $V_P$** is where the channel closes and $I_D$ saturates. $g_m=\frac{\Delta I_D}{\Delta V_{GS}}$, $r_d=\frac{\Delta V_{DS}}{\Delta I_D}$, $\mu=g_mr_d$.

**Q. Construction & working of N-channel (P-channel) JFET with drain and transfer characteristics.** (be_all_units) (🔍 search: N channel JFET drain and transfer characteristics)

![N-Channel JFET — Drain and Transfer Characteristics](images/be/u2_jfet_characteristics.png)

*Fig: N-Channel JFET — Drain and Transfer Characteristics*

1. **Construction:** an N-bar channel with two tied **P+ gates**; contacts **S** and **D**.
2. With $V_{GS}=0$: $I_D$ rises linearly (**ohmic region**), then the channel **pinches off** and $I_D=I_{DSS}$ (**saturation**).
3. As $V_{GS}$ goes more negative the channel narrows; at $V_{GS}=V_P$, $I_D=0$ (**cut-off**).
4. **Drain char.** $I_D$–$V_{DS}$: ohmic, saturation, breakdown regions. **Transfer char.** $I_D$–$V_{GS}$: **parabolic**.
5. **P-channel:** P bar and N gates, reversed polarities; holes carry the current.

**Q. Differentiate BJT and FET.** (be_all_units)

| BJT | FET |
|---|---|
| **Bipolar** | **Unipolar** |
| **Current-controlled** | **Voltage-controlled** |
| Low $R_i$ | Very high $R_i$ |
| More noise | Less noise |
| Higher gain-bandwidth | More thermally stable |

#### 2-mark quick hits
- **Symbols** → NPN arrow points out of the emitter, PNP arrow points in; N-ch JFET gate arrow points in. (🔍 search: NPN PNP JFET symbols)
- **Early effect** → base-width modulation as $V_{CB}$ rises.
- **Applications of BJT** → amplifier, switch, oscillator, buffer.
- **Pinch-off voltage** → $V_{DS}$ at which the channel closes and $I_D$ saturates.
- **Transconductance** → $g_m=\Delta I_D/\Delta V_{GS}$ (siemens).
- **Why FET is voltage-controlled** → the gate draws ~0 current; $V_{GS}$ sets $I_D$.

## Extra — Logic Gates (old syllabus; in be_all_units Unit IV)
- **AND** $AB$ · **OR** $A+B$ · **NOT** $\bar A$ · **NAND** $\overline{AB}$ · **NOR** $\overline{A+B}$ · **XOR** $A\oplus B$. **Universal gates** (NAND, NOR): NOT = tied inputs, AND = NAND + NOT, OR = inverted inputs into a NAND.
- **Half adder:** $S=A\oplus B$, $C=AB$. **Full adder:** $S=A\oplus B\oplus C_{in}$, $C_{out}=AB+C_{in}(A\oplus B)$ (2 HA + OR). (🔍 search: half and full adder using NAND gates)

## Important Questions list
- **Unit 3 (CIE-2, 20):** negative FB & gain · positive FB & gain · negative FB advantages · positive vs negative · classify & compare topologies · topology block diagrams · amplifier vs oscillator · Barkhausen · Colpitts · RC phase shift · crystal oscillator · Hartley · Wien bridge · crystal equivalent circuit · types of feedback · voltage-series overall gain · $R_i$/$R_o$ for voltage-series, voltage-shunt, current-series, current-shunt → **⭐ CIE-2 Unit 3 Q1–Q20**.
- **Unit 4 (CIE-2, 14):** op-amp definition · block diagram · ideal characteristics · AC/DC characteristics · CMRR & slew rate · inverting/non-inverting/differential · adder & subtractor · summer $-(-V_1+2V_2-3V_3)$ · summer $3V_1-2V_2+4V_3$ · differentiator · integrator · precision rectifier · Schmitt trigger · applications → **⭐ CIE-2 Unit 4 Q1–Q14**.
- **Unit 5 (CIE-2, 15):** transducer · classification · gauge factor · strain-gauge types · flash ADC advantages · resolution & step size · LVDT · thermocouple · R-2R DAC · SAR ADC · flash ADC · strain gauge · instrumentation block diagram · ADC types · active vs passive → **⭐ CIE-2 Unit 5 Q1–Q15**.
- **Unit 1 (teacher's list in `BE unit1& 2.txt`, 19, all answered in Unit 1):** V-I characteristics · static & dynamic resistance · diode-current numerical · diode applications · HWR · FWR derivations · centre-tap FWR · bridge FWR · HWR vs FWR · adv/disadv of rectifiers · capacitor filter · Zener vs avalanche · breakdown mechanisms · Zener regulator (×2) · rectifier vs regulator · CRT · CRO block diagram · CRO applications. Plus the diode-current problem sheet.
- **Unit 2 (teacher's list, 12, all answered in Unit 2):** name "transistor" · β=49 numerical · α=0.98 numerical · CE characteristics · CE amplifier · compare CE/CB/CC · CB characteristics · CC characteristics · current-controlled · modes · active-region biasing · α-β-γ relation. Also (be_all_units): PNP construction · CE hybrid analysis · JFET · BJT vs FET.

## Syllabus checklist
- [x] U3: Negative feedback types; effect on gain, BW, $R_i$, $R_o$ (all 4 derivations); applications
- [x] U3: RC phase shift, Wien bridge, LC (Hartley, Colpitts), crystal oscillators
- [x] U4: Op-amp block diagram, ideal op-amp, DC & AC characteristics
- [x] U4: Inverting, non-inverting, adder/subtractor (+ two summer designs)
- [x] U4: Integrator, differentiator
- [x] U4: Precision rectifier, Schmitt trigger & applications
- [x] U5: Transducers — strain gauge, LVDT, thermocouple
- [x] U5: Instrumentation systems
- [x] U5: R-2R ladder DAC, SAR ADC, flash ADC
- [x] U1: PN diode characteristics (+ diode-current problems)
- [x] U1: HWR, FWR (centre-tap, bridge)
- [x] U1: Filters, ripple, regulation, TUF, efficiency
- [x] U1: Zener diode & Zener regulator
- [x] U1: CRT construction, CRO applications
- [x] U2: BJT construction & working, modes
- [x] U2: CB, CE, CC configurations
- [x] U2: h-parameter model of CE, CE amplifier analysis
- [x] U2: JFET construction, working, V-I characteristics
- [x] Extra (old syllabus): logic gates, half/full adder
