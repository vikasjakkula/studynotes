# Basic Electronics

## Unit 1 - PN Diode, Rectifiers, Zener, CRO

### Q1. Explain the V-I characteristics of p-n junction diode.

<img src="images/be/u1_pn_diode_vi.png" alt="PN Junction Diode - V-I Characteristics" width="380">

*Fig: PN Junction Diode - V-I Characteristics*

1. **Forward bias** (anode +, cathode −): the external voltage cancels the **potential barrier**.
2. Below the **cut-in voltage** (Si 0.7 V, Ge 0.3 V) the current is very small; above it the current rises **rapidly (exponentially)**.
3. **Reverse bias** (anode −): the depletion region widens; only **minority carriers** flow, giving a constant reverse saturation current (µA, larger in Ge).
4. At the **breakdown voltage** the reverse current rises suddenly (**Zener/avalanche breakdown**) and can damage a normal diode.
5. Graph: forward curve in the 1st quadrant, reverse curve in the 3rd; $I=I_0(e^{V/\eta V_T}-1)$.

### Q2. Define forward static and dynamic resistances of diode.

1. **Static (DC) resistance:** ratio of the DC voltage across the diode to the DC current, $R_F=\frac{V_F}{I_F}$.
2. It is measured at a single **operating point (Q-point)** on the characteristic.
3. **Dynamic (AC) resistance:** ratio of a change in voltage to the change in current, $r_f=\frac{\Delta V_F}{\Delta I_F}$.
4. It equals the inverse of the **slope** of the V-I curve, $r_f=\frac{\eta V_T}{I_F}$, so it falls as the current rises.
5. **Reverse resistance** is very large (MΩ) because the depletion region blocks current.

> $R_F=\dfrac{V_F}{I_F}\qquad r_f=\dfrac{\Delta V_F}{\Delta I_F}=\dfrac{\eta V_T}{I_F}$

**Q.** Find the static and dynamic resistance of a Si diode at 0.7 V, 10 mA (η = 2).

**Sol:** $R_F=\dfrac{0.7}{10\times10^{-3}}=$ **70 Ω**

$r_f=\dfrac{2\times26}{10}=$ **5.2 Ω**

### Q3. The reverse saturation current of a silicon diode is 10 µA. Calculate the diode current for the forward bias voltage of 0.6 V at room temperature.

**Sol:** Given $I_0=10$ µA, V = 0.6 V. For silicon η = 2, $V_T$ = 26 mV at room temperature.

$I=I_0(e^{V/\eta V_T}-1)$

$\dfrac{V}{\eta V_T}=\dfrac{0.6}{2\times0.026}=11.54$

$e^{11.54}=1.025\times10^5$

$I=10\times10^{-6}(1.025\times10^5-1)$

**∴ I = 1.03 A**

### Q4. Write the applications of diode.

1. **Rectifiers:** convert AC to DC in power supplies.
2. **Clippers and clampers:** wave shaping.
3. **Switches** in digital and logic circuits.
4. **Voltage multipliers**, **detectors** (radio demodulation) and reverse-polarity protection.
5. **Special diodes:** **Zener** (voltage regulator), LED (display), photodiode (light sensor).

### Q5. Draw and explain the circuit diagram of half wave rectifier. Find ripple factor and efficiency.

<img src="images/be/u1_half_wave_rectifier.png" alt="Half Wave Rectifier - Circuit and Waveforms" width="380">

*Fig: Half Wave Rectifier - Circuit and Waveforms*

**Circuit:** step down transformer, one diode and $R_L$ in series. Input $v=V_m\sin\omega t$.

**Operation:**

1. **Positive half cycle:** diode is forward biased and conducts. Output follows the input.
2. **Negative half cycle:** diode is reverse biased and does not conduct. Output is 0.

**Average (dc) voltage:**

$V_{dc}=\dfrac{1}{2\pi}\displaystyle\int_0^\pi V_m\sin\omega t\,d(\omega t)=\dfrac{V_m}{2\pi}\left[-\cos\omega t\right]_0^\pi=\dfrac{V_m}{\pi}$

Similarly $I_{dc}=\dfrac{I_m}{\pi}$, where $I_m=\dfrac{V_m}{r_f+R_L}$

**RMS voltage:**

$V_{rms}=\sqrt{\dfrac{1}{2\pi}\displaystyle\int_0^\pi V_m^2\sin^2\omega t\,d(\omega t)}=\sqrt{\dfrac{V_m^2}{2\pi}\cdot\dfrac\pi2}=\dfrac{V_m}{2}$

Similarly $I_{rms}=\dfrac{I_m}{2}$

**Ripple factor:**

$\gamma=\sqrt{\left(\dfrac{V_m/2}{V_m/\pi}\right)^2-1}=\sqrt{\left(\dfrac\pi2\right)^2-1}$

> $\gamma=1.21$

**Efficiency:**

$\eta=\dfrac{P_{dc}}{P_{ac}}=\dfrac{I_{dc}^2R_L}{I_{rms}^2(r_f+R_L)}=\dfrac{(I_m/\pi)^2R_L}{(I_m/2)^2(r_f+R_L)}=\dfrac{4}{\pi^2}\cdot\dfrac{R_L}{r_f+R_L}$

> $\eta=\dfrac{0.406}{1+r_f/R_L},\quad\eta_{max}=40.6\%$

**TUF:**

$TUF=\dfrac{P_{dc}}{P_{ac(rated)}}=\dfrac{V_m^2/\pi^2R_L}{\frac{V_m}{\sqrt2}\cdot\frac{V_m}{2R_L}}=\dfrac{2\sqrt2}{\pi^2}=0.287$

**PIV** $=V_m$

**Disadvantages:** ripple is high, efficiency is low, TUF is low.

**Q.** A half wave rectifier has $r_f=R_L$ = 1 kΩ and the input is 310 V rms. Find $I_{dc}$, $I_{rms}$, $P_{dc}$ and efficiency.

**Sol:** $V_m=310\sqrt2=438.4$ V

$I_m=\dfrac{V_m}{r_f+R_L}=\dfrac{438.4}{2000}=219.2$ mA

$I_{dc}=\dfrac{I_m}{\pi}=$ **69.8 mA**

$I_{rms}=\dfrac{I_m}{2}=$ **109.6 mA**

$P_{dc}=I_{dc}^2R_L=$ **4.87 W**

$P_{ac}=I_{rms}^2(r_f+R_L)=24.03$ W

$\eta=\dfrac{4.87}{24.03}\times100=$ **20.3%**

### Q6. Describe the working of full wave rectifier and derive (a) ripple factor (b) efficiency (c) TUF (d) % regulation (e) PIV.

<img src="images/be/u1_full_wave_waveforms.png" alt="Full Wave Rectifier - Waveforms" width="380">

*Fig: Full Wave Rectifier - Waveforms*

**Working:** both half cycles are used. One diode (or one pair) conducts in each half cycle, so the load current flows in the same direction always.

**Average value:**

$V_{dc}=\dfrac1\pi\displaystyle\int_0^\pi V_m\sin\omega t\,d(\omega t)=\dfrac{2V_m}{\pi}=0.637V_m$, and $I_{dc}=\dfrac{2I_m}{\pi}$

**RMS value:**

$V_{rms}=\sqrt{\dfrac1\pi\displaystyle\int_0^\pi V_m^2\sin^2\omega t\,d(\omega t)}=\dfrac{V_m}{\sqrt2}$, and $I_{rms}=\dfrac{I_m}{\sqrt2}$

**a) Ripple factor:**

$\gamma=\sqrt{\left(\dfrac{V_m/\sqrt2}{2V_m/\pi}\right)^2-1}=\sqrt{\dfrac{\pi^2}{8}-1}$

> $\gamma=0.482$

**b) Efficiency:**

$\eta=\dfrac{(2I_m/\pi)^2R_L}{(I_m/\sqrt2)^2(r_f+R_L)}=\dfrac{8}{\pi^2}\cdot\dfrac{R_L}{r_f+R_L}$

> $\eta=\dfrac{0.812}{1+r_f/R_L},\quad\eta_{max}=81.2\%$

**c) TUF:**

Secondary: 2 × TUF of HWR = 2 × 0.287 = 0.574

Primary: 0.812

Average $=\dfrac{0.574+0.812}{2}=$ **0.693** (centre tap). For bridge **0.812**.

**d) % Regulation:**

$V_{NL}=\dfrac{2V_m}{\pi}$ and $V_{FL}=\dfrac{2V_m}{\pi}-I_{dc}r_f$

> $\%R=\dfrac{V_{NL}-V_{FL}}{V_{FL}}\times100=\dfrac{r_f}{R_L}\times100$

(For bridge $\dfrac{2r_f}{R_L}\times100$.)

**e) PIV:** centre tap $2V_m$, bridge $V_m$. Ripple frequency $=2f$.

**Q.** A centre tapped FWR has $V_m$ = 100 V (each half), $r_f$ = 20 Ω, $R_L$ = 1 kΩ. Find $I_{dc}$, $V_{dc}$, efficiency and regulation.

**Sol:** $I_m=\dfrac{100}{1020}=98.04$ mA

$I_{dc}=\dfrac{2I_m}{\pi}=$ **62.4 mA**

$V_{dc}=I_{dc}R_L=$ **62.4 V**

$\eta=\dfrac{0.812}{1+20/1000}=$ **79.5%**

$\%R=\dfrac{20}{1000}\times100=$ **2%**, PIV = $2V_m$ = **200 V**

### Q7. Draw the circuit diagram of a centre tapped full wave rectifier and explain its working.

<img src="images/be/u1_centre_tap_fwr.png" alt="Centre-Tapped Full Wave Rectifier" width="380">

*Fig: Centre-Tapped Full Wave Rectifier*

1. **Circuit:** a **centre-tapped transformer**, two diodes D1 and D2, and $R_L$ connected between the centre tap and the joined cathodes.
2. **Positive half:** the anode of D1 is +ve and of D2 is −ve, so **D1 conducts** and D2 is OFF.
3. **Negative half:** **D2 conducts** and D1 is OFF; the current through $R_L$ is in the same direction.
4. **Output:** full-wave pulsating DC, $V_{dc}=\frac{2V_m}{\pi}$, ripple frequency $2f$.
5. **Each diode's PIV is $2V_m$**. Drawback: needs a centre-tapped transformer.

### Q8. With neat circuit diagram explain the operation of bridge full wave rectifier and sketch the waveforms.

<img src="images/be/u1_bridge_rectifier.png" alt="Bridge Rectifier" width="380">

*Fig: Bridge Rectifier*

1. **Circuit:** four diodes D1–D4 in a closed-loop **bridge**; the AC goes to one diagonal and $R_L$ to the other. No centre tap is needed.
2. **Positive half:** **D1 and D2 conduct in series**; D3 and D4 are reverse biased.
3. **Negative half:** **D3 and D4 conduct**; D1 and D2 are OFF. The load current keeps the same direction.
4. **Output:** $V_{dc}=0.637V_m$, ripple frequency $2f$ (100 Hz for 50 Hz); output peak is 1.4 V lower (2 diode drops).
5. **PIV $=V_m$**, **TUF 0.812**; a smaller, cheaper transformer.

### Q9. Compare half wave rectifier with full wave rectifier.

| Parameter | HWR | FWR-CT | Bridge |
|---|---|---|---|
| Diodes | 1 | 2 | 4 |
| $V_{dc}$ | $V_m/\pi$ | $2V_m/\pi$ | $2V_m/\pi$ |
| γ | 1.21 | 0.482 | 0.482 |
| η max | 40.6% | 81.2% | 81.2% |
| TUF | 0.287 | 0.693 | 0.812 |
| PIV | $V_m$ | $2V_m$ | $V_m$ |
| Ripple freq | $f$ | $2f$ | $2f$ |

### Q10. Advantages and disadvantages of all three rectifiers.

| Rectifier | Advantages | Disadvantages |
|---|---|---|
| HWR | Simple, cheap, 1 diode | γ high, η low, TUF low, core saturation |
| CT-FWR | γ 0.482, η 81.2%, no core saturation | Needs a centre tap, PIV $2V_m$ |
| Bridge | No centre tap, PIV $V_m$, best TUF | 4 diodes, 2 diode drops |

| Centre tapped FWR | Bridge rectifier |
|---|---|
| 2 diodes | 4 diodes |
| Centre tapped transformer needed | Not needed |
| One diode conducts in each half cycle | Two diodes conduct in each half cycle |
| PIV = $2V_m$ | PIV = $V_m$ |
| TUF 0.693 | TUF 0.812 |

### Q11. Explain the operation of a capacitor filter with full wave rectifier.

<img src="images/be/u1_capacitor_filter_fwr.png" alt="Capacitor Filter with Full Wave Rectifier" width="380">

*Fig: Capacitor Filter with Full Wave Rectifier*

1. A large **C** is connected **across $R_L$** at the rectifier output.
2. **Charging:** while the diodes conduct, C charges almost to $V_m$ quickly (only the small $r_f$ is in the path).
3. **Discharging:** between peaks C discharges slowly through $R_L$ (discharge is about **100× longer** than charging), so the output stays high.
4. The ripple is **triangular**: $V_{r,pp}=\frac{I_{dc}}{2fC}$, $V_{r,rms}=\frac{V_{r,pp}}{2\sqrt3}$.
5. **$\gamma=\frac{1}{4\sqrt3fCR_L}$** (HWR: $\frac{1}{2\sqrt3fCR_L}$). Gives high $V_{dc}$ at light load but **poor regulation**.

**Ripple factor derivation:**

Let $V_r$ = peak to peak ripple, $T_1$ = charging time, $T_2$ = discharging time of C.

For a triangular wave, $V_{r,rms}=\dfrac{V_r}{2\sqrt3}$

Charge lost during $T_2$: $Q=CV_r=I_{dc}T_2$, so $V_r=\dfrac{I_{dc}T_2}{C}$

Since $T_1\ll T_2$ and $T_1+T_2=\dfrac T2$, we get $T_2=\dfrac T2=\dfrac{1}{2f}$

$V_r=\dfrac{I_{dc}}{2fC}=\dfrac{V_{dc}}{2fCR_L}$

$\gamma=\dfrac{V_{r,rms}}{V_{dc}}=\dfrac{V_r}{2\sqrt3V_{dc}}$

> $\gamma=\dfrac{1}{4\sqrt3fCR_L}$

For half wave rectifier, $\gamma=\dfrac{1}{2\sqrt3fCR_L}$.

**Q.** Find the ripple factor of FWR with C = 100 µF, $R_L$ = 1 kΩ, f = 50 Hz.

**Sol:** $\gamma=\dfrac{1}{4\sqrt3\times50\times100\times10^{-6}\times1000}=$ **0.0289 (2.89%)**

### Q12. Distinguish between Zener breakdown and avalanche breakdown mechanism in reverse biased PN junctions.

| Zener breakdown | Avalanche breakdown |
|---|---|
| Heavily doped, thin depletion | Lightly doped, wide depletion |
| Strong electric field pulls valence electrons | Collisions (impact ionisation) multiply carriers |
| Low voltage ($V_Z$ < ~6 V) | High voltage (> ~6 V) |
| −ve temperature coefficient | +ve temperature coefficient |
| Sharp knee | Gradual |

### Q13. Write short notes on Zener diode as voltage regulator. (Also: explain how a Zener diode acts as voltage regulator.)

<img src="images/be/u1_zener_regulator.png" alt="Zener Diode Voltage Regulator" width="380">

*Fig: Zener Diode Voltage Regulator*

1. **Voltage regulator** keeps the load voltage constant; the Zener is **reverse biased in parallel with $R_L$**, with a series $R_S$.
2. In breakdown, $V_o=V_Z$; $I_S=I_Z+I_L$ and $R_S=\frac{V_{in}-V_Z}{I_Z+I_L}$.
3. **Line regulation** ($R_L$ fixed, $V_{in}$ varies): $V_{in}$↑ → $I_Z$↑ → extra drop across $R_S$ → $V_o$ stays constant.
4. **Load regulation** ($V_{in}$ fixed, $R_L$ varies): $I_L$↑ → $I_Z$↓ by the same amount → $V_o$ stays constant.
5. Valid while $I_{Z,min}<I_Z<I_{Z,max}$; $R_S$ also **limits current** under load faults.

> $I_S=I_Z+I_L\qquad R_S=\dfrac{V_{in}-V_Z}{I_Z+I_L}$

**Q.** In a Zener regulator $V_{in}$ = 24 V, $V_Z$ = 12 V, $R_S$ = 400 Ω, $R_L$ = 1.2 kΩ. Find $I_S$, $I_L$, $I_Z$ and power in Zener.

**Sol:** $I_S=\dfrac{V_{in}-V_Z}{R_S}=\dfrac{24-12}{400}=$ **30 mA**

$I_L=\dfrac{V_Z}{R_L}=\dfrac{12}{1200}=$ **10 mA**

$I_Z=I_S-I_L=30-10=$ **20 mA**

$P_Z=V_ZI_Z=12\times20=$ **240 mW**

### Q14. Write short notes on breakdown mechanisms.

1. **Breakdown:** when reverse voltage is raised a lot, a **sudden rise in reverse current** occurs at the breakdown (Zener) voltage.
2. **Avalanche breakdown:** minority carriers gain high energy, **collide with atoms** and knock out more electrons; this chain reaction multiplies carriers.
3. Avalanche occurs at **high reverse voltage** in lightly doped junctions.
4. **Zener breakdown:** in **heavily doped** junctions the thin depletion region gives a strong electric field that breaks covalent bonds directly.
5. Zener occurs at **low voltage (< 6 V)**. Normal diodes are damaged by breakdown; Zener diodes are designed to work in it.

### Q15. What are the differences between rectifier and regulator?

| Rectifier | Regulator |
|---|---|
| Converts AC → pulsating DC | Keeps DC output constant |
| Uses PN diodes | Uses a Zener diode or IC |
| Output has ripple | Output is steady |
| Placed first in a power supply | Placed after the filter |
| Rated by γ, η, TUF | Rated by line/load regulation |

### Q16. Explain the construction of CRT.

<img src="images/be/u1_crt_construction.png" alt="CRT Construction" width="380">

*Fig: CRT Construction*

1. **Electron gun** = **heater, cathode, control grid, accelerating anode, focusing anode**; the heated cathode emits electrons (thermionic emission).
2. **Control grid** controls the electron flow, and therefore the **brightness** of the spot.
3. **Accelerating anode** (high +ve voltage, up to ~20 kV) speeds up the electrons; the **focusing anode** makes a narrow beam.
4. **Vertical and horizontal deflection plates** move the beam up/down and left/right with their electric fields.
5. **Fluorescent screen** coated with **phosphor** (zinc silicate) glows where the beam strikes (fluorescence); everything is inside an evacuated glass tube.

### Q17. Draw the block diagram of CRO and explain.

<img src="images/be/u1_cro_block_diagram.png" alt="CRO Block Diagram" width="380">

*Fig: CRO Block Diagram*

1. **CRT:** produces the focused beam and displays the trace.
2. **Vertical amplifier:** a wide-band amplifier for the input signal; its output drives the **vertical plates** through the delay line (which delays the signal so no part is lost).
3. **Trigger circuit:** converts the input into uniform trigger pulses to **synchronise** the sweep with the signal.
4. **Time-base (sweep) generator:** makes the **sawtooth** voltage; the horizontal amplifier amplifies it for the horizontal plates.
5. **Power supply:** **negative high voltage** (−1000 to −1500 V) for the CRT and positive low voltage (300–400 V) for the amplifiers.

### Q18. Explain the applications of CRO.

1. **Voltage measurement:** $V_{p-p}=$ (vertical p-p divisions) × (volts/div).
2. **Period & frequency:** $T=$ (horizontal divisions per cycle) × (time/div), $f=1/T$.
3. **Phase difference:** $\phi=$ (phase difference in divisions) × (degrees/div), or by **Lissajous figures**.
4. **Waveform display** and **current** measurement (as the voltage across a known resistor).
5. **Testing** of circuits, TV and radar, and medical uses (ECG).

> $V_{p-p}=\text{vertical div}\times\text{volts/div}\qquad T=\text{horizontal div}\times\text{time/div}$

**Q.** A wave has 4.6 vertical divisions at 100 mV/div. Find $V_{p-p}$.

**Sol:** $V_{p-p}=4.6\times100=$ **460 mV**

**Q.** One cycle is 8 divisions and the two waves are 1.4 divisions apart. Find the phase difference.

**Sol:** 8 div = 360°, so 1 div = 45°

$\phi=1.4\times45=$ **63°**

**Q.** Wave A: 6 vertical div at 200 mV/div, wave B: 2.4 vertical div. One cycle = 6 div at 0.1 ms/div. They are 1 div apart. Find amplitude, frequency and phase difference.

**Sol:** $V_A=6\times200=$ **1.2 V**, $V_B=2.4\times200=$ **480 mV**

$T=6\times0.1=0.6$ ms, $f=\dfrac1T=$ **1667 Hz**

6 div = 360°, so 1 div = 60°. **∴ φ = 60°**

**Lissajous patterns:**

<img src="images/be/u1_lissajous.png" alt="Lissajous patterns for equal frequencies" width="380">

*Fig: Lissajous patterns for equal frequencies and different phase angles*

When signals are applied to both horizontal and vertical plates (time base disconnected), the pattern formed on the screen is called a Lissajous pattern. It is used to measure frequency and phase.

> $\dfrac{f_y}{f_x}=\dfrac{\text{no. of horizontal tangencies}}{\text{no. of vertical tangencies}}\qquad\phi=\sin^{-1}\left(\dfrac{Y_1}{Y_2}\right)$

### PN junction diode

**Diode:** a two terminal device which conducts current in only one direction. It has low resistance in forward bias and high resistance in reverse bias.

| P-type | N-type |
|---|---|
| Trivalent impurity added | Pentavalent impurity added |
| B, Ga, In, Al | P, As, Sb |
| Acceptor impurity | Donor impurity |
| Majority: holes | Majority: electrons |
| Minority: electrons | Minority: holes |

**Doping:** adding impurity to a pure (intrinsic) semiconductor to increase its conductivity. Impure semiconductor is called extrinsic.

**Formation of PN junction:**

1. When P-type is joined with N-type, holes from P side and electrons from N side move towards the junction and recombine.
2. This leaves negative ions on P side and positive ions on N side. This region has no free charge carriers, so it is called **depletion region**.
3. The voltage across it is called **potential barrier**. It stops further movement of holes and electrons.

**Diode current equation:**

> $I=I_0\left(e^{V/\eta V_T}-1\right)$

$I_0$ = reverse saturation current, V = voltage across diode, η = 1 for Ge and 2 for Si

$V_T=\dfrac{kT}{q}=\dfrac{T}{11600}$ = 26 mV at 300 K, where $k=1.38\times10^{-23}$ J/K and $q=1.6\times10^{-19}$ C

**Q. What is an ideal diode? Show it as a switch.**

<img src="images/be/u1_ideal_diode.png" alt="Ideal diode as a switch" width="380">

*Fig: Ideal diode as a switch*

A diode which acts as a perfect conductor in forward bias and a perfect insulator in reverse bias is called an ideal diode.

1. **Forward bias:** R = 0, acts as a **closed switch**.
2. **Reverse bias:** R = ∞, acts as an **open switch**.

**More problems on diode current** ($V_T$ = 26 mV at 300 K)

**Q1.** $I_S=10^{-12}$ A, V = 0.65 V, η = 2. Find I.

**Sol:** $\dfrac{0.65}{0.052}=12.5$, so $I=10^{-12}\times e^{12.5}=$ **0.268 µA**

**Q2.** $I_S=5\times10^{-14}$ A, η = 1. Find V for I = 2 mA.

**Sol:** $V=\eta V_T\ln\dfrac{I}{I_S}=0.026\ln(4\times10^{10})=0.026\times24.41=$ **0.635 V**

**Q3.** A diode conducts 1 mA at 0.6 V, η = 2. Find $I_S$.

**Sol:** $I_S=I\,e^{-V/\eta V_T}=10^{-3}e^{-11.54}=$ **9.7 nA**

**Q4.** $I_S=10^{-15}$ A, η = 1. Find I at 0.2 V, 0.4 V, 0.6 V.

**Sol:** 0.2 V: $10^{-15}e^{7.69}=$ **2.2 pA**; 0.4 V: $10^{-15}e^{15.38}=$ **4.8 nA**; 0.6 V: $10^{-15}e^{23.08}=$ **10.5 µA**. Current increases exponentially.

**Q5.** $I_S=2\times10^{-13}$ A, reverse bias of −0.1 V.

**Sol:** In reverse bias $I\approx-I_S=$ **−0.2 pA**

**Q6.** A diode carries 5 mA at 0.7 V. Find I at 0.72 V (η = 2).

**Sol:** $\dfrac{I_2}{I_1}=e^{\Delta V/\eta V_T}=e^{0.02/0.052}$, so $I_2=5\times1.469=$ **7.35 mA**

**Q7.** Two diodes have the same $I_S$, $\eta_1=1$ and $\eta_2=2$. Compare the currents at 0.6 V.

**Sol:** η = 1 gives $e^{23.08}$ and η = 2 gives $e^{11.54}$. **∴ lower η gives much higher current.**

**Q8.** $I_S=10^{-12}$ A. Find V for 10 mA.

**Sol:** η = 1: $0.026\ln(10^{10})=$ **0.60 V**; η = 2: **1.20 V**

**Q9.** Find the % error if the −1 term is neglected at 0.6 V (η = 2).

**Sol:** % error $=\dfrac{1}{e^x-1}\times100$ with x = 11.54. **∴ error = 0.001%**, so it can be neglected.

**Q10.** $I_S=10^{-15}$ A, V = 0.65 V, η = 2. Compare I when $V_T$ changes from 26 mV to 30 mV.

**Sol:** 26 mV: $10^{-15}e^{12.5}=$ **2.68×10⁻¹⁰ A**; 30 mV: $10^{-15}e^{10.83}=$ **5.05×10⁻¹¹ A**. I decreases if $I_S$ is constant. (Really $I_S$ rises with temperature, so I increases.)

### Rectifiers

**Rectifier:** a circuit which converts ac into pulsating dc using one or more diodes. Types: half wave, full wave (centre tapped), bridge.

**Important terms:**

1. **Ripple factor (γ):** ratio of rms value of ac component to the dc component in the output.

> $\gamma=\dfrac{V_{r,rms}}{V_{dc}}=\sqrt{\left(\dfrac{V_{rms}}{V_{dc}}\right)^2-1}$

2. **Efficiency (η):** ratio of dc output power to ac input power, $\eta=\dfrac{P_{dc}}{P_{ac}}\times100$
3. **TUF (Transformer Utilization Factor):** ratio of dc power delivered to load to the ac rating of the transformer, $TUF=\dfrac{P_{dc}}{P_{ac(rated)}}$
4. **PIV (Peak Inverse Voltage):** maximum reverse voltage a diode can withstand without destroying the junction.
5. **Form factor:** $\dfrac{V_{rms}}{V_{dc}}$. It is 1.57 for HWR and 1.11 for FWR.
6. **Regulation:** variation of dc output voltage with dc load current. Ideal value is 0%.

> $\%Regulation=\dfrac{V_{NL}-V_{FL}}{V_{FL}}\times100$

### Filters

**Filter:** a circuit which removes the ac component (ripple) from the rectifier output and gives only dc to the load.

<img src="images/be/u1_filters.png" alt="Inductor, LC and pi filters" width="380">

*Fig: Inductor, LC and π filters*

1. **Inductor filter:** L in series with load. It opposes any change in current. High impedance to ac, zero resistance to dc. $\gamma=\dfrac{R_L}{3\sqrt2\,\omega L}$. Used for high load current.
2. **Capacitor filter:** C across load. Low impedance to ac, blocks dc. $\gamma=\dfrac{1}{4\sqrt3fCR_L}$. Used for low load current.
3. **LC (L-section, choke input) filter:** L in series, C across load. Ripple factor does not depend on load, $\gamma=\dfrac{1}{6\sqrt2\,\omega^2LC}$. Regulation is improved by a bleeder resistance.
4. **CLC (π-section, capacitor input) filter:** $C_1$, then L, then $C_2$. Gives high output voltage and very low ripple, but regulation is poor. It can be used with half wave rectifier also.

| Filter | Ripple | Used for |
|---|---|---|
| Capacitor | Decreases with $R_L$ | Low load current |
| Inductor | Increases with $R_L$ | High load current |
| LC | Independent of load | Varying load |
| π | Least | High voltage, low current |

### Zener diode

**Zener diode:** a heavily doped PN diode with a thin depletion region, designed to work in the **reverse breakdown** region at a constant voltage $V_Z$.

**V-I characteristics of Zener diode:**

<img src="images/be/u1_zener_vi.png" alt="V-I characteristics of Zener diode" width="380">

*Fig: V-I characteristics of Zener diode*

1. **Forward bias:** same as a normal diode.
2. **Reverse bias, below $V_Z$:** only a small leakage current flows.
3. **At $V_Z$:** reverse current increases rapidly but the voltage across it remains constant. This is Zener breakdown.
4. Heavily doped diode breaks down at low voltage, lightly doped at high voltage. $V_Z$ range is 1.8 V to 400 V.

**Advantages:** high accuracy, small size, low cost, high power dissipation.

**Applications:** voltage reference, voltage regulator (shunt), clipping and clamping circuits, switching, protection circuits.

### CRT and CRO

**CRO (Cathode Ray Oscilloscope):** an instrument which displays waveforms, i.e. voltage against time. **CRT (Cathode Ray Tube)** is the heart of CRO, it produces the electron beam and the spot on the screen.

### 2 mark questions

1. **What is doping?** Adding impurity to a pure semiconductor to increase conductivity.
2. **What is depletion region?** The region near the junction which has no free charge carriers, only ions.
3. **What is potential barrier?** The voltage across the depletion region which stops further movement of carriers. Si 0.7 V, Ge 0.3 V.
4. **What is cut-in (knee) voltage?** The forward voltage at which current starts increasing rapidly. Si 0.7 V, Ge 0.3 V.
5. **What is reverse saturation current?** Small constant current in reverse bias due to minority carriers. It increases with temperature.
6. **Write the diode current equation.** $I=I_0(e^{V/\eta V_T}-1)$
7. **What is breakdown voltage?** The reverse voltage at which the reverse current increases suddenly.
8. **Define ripple factor.** Ratio of rms value of ac component to dc component of output. HWR 1.21, FWR 0.482.
9. **Define TUF.** Ratio of dc power to load to the ac rating of transformer.
10. **Define PIV. Values?** Maximum reverse voltage a diode can withstand. HWR $V_m$, centre tap $2V_m$, bridge $V_m$.
11. **Define form factor.** $V_{rms}/V_{dc}$. HWR 1.57, FWR 1.11.
12. **Define regulation. Ideal value?** $\frac{V_{NL}-V_{FL}}{V_{FL}}\times100$. Ideal value 0%.
13. **What is a filter? Types?** It removes ripple. Inductor, capacitor, LC, π.
14. **Advantages of FWR over HWR?** More efficiency (81.2%), less ripple (0.482), more TUF, no core saturation.
15. **Function of time base circuit in CRO?** It generates saw-tooth voltage to move the beam horizontally at constant rate.
16. **Function of delay line?** It delays the signal so that no part of it is lost.
17. **Function of control grid?** Controls the number of electrons, i.e. brightness of the spot.
18. **Why graphite (aquadag) coating in CRT?** It collects the secondary electrons.
19. **Difference between CRT and CRO?** CRT is the display tube only. CRO is the full instrument (CRT + amplifiers + time base + trigger + supply).

---


## Unit 2 - BJT and JFET

### Q1. Justify the name transistor for BJT.

<img src="images/be/u2_bjt_jfet_symbols.png" alt="BJT and JFET Symbols" width="380">

*Fig: BJT and JFET Symbols*

1. **Transistor = "transfer" + "resistor"**.
2. The input (E-B junction) is **forward biased**, so the input resistance is **low**.
3. The output (C-B junction) is **reverse biased**, so the output resistance is **high**.
4. The signal current is **transferred** from the low-resistance input circuit to the high-resistance output circuit ($I_C\approx I_E$).
5. Because $V=IR$ and R is larger at the output, the signal is **amplified**. Hence "transfer of resistance" gives the name transistor.

### Q2. The current gain of a transistor in CE mode is 49. Calculate its common base current gain. Also find the base current when emitter current is 3 mA.

**Sol:** Given β = 49, $I_E$ = 3 mA

$\alpha=\dfrac{\beta}{1+\beta}=\dfrac{49}{50}=$ **0.98**

$I_B=\dfrac{I_E}{1+\beta}=\dfrac{3}{50}=0.06$ mA

**∴ $I_B$ = 60 µA** ($I_C=3-0.06=2.94$ mA)

### Q3. A transistor has α = 0.98. If the emitter current is 1 mA, determine base current and β.

**Sol:** Given α = 0.98, $I_E$ = 1 mA

$I_C=\alpha I_E=0.98\times1=0.98$ mA

$I_B=I_E-I_C=1-0.98=0.02$ mA $=$ **20 µA**

$\beta=\dfrac{\alpha}{1-\alpha}=\dfrac{0.98}{0.02}=$ **49**

### Q4. Draw the circuit of CE transistor configuration. Explain its input and output characteristics.

<img src="images/be/u2_ce_configuration.png" alt="CE Configuration - Circuit and Characteristics" width="380">

*Fig: CE Configuration - Circuit and Characteristics*

1. **Circuit:** the emitter is common; input between **B–E** ($V_{BB}$), output between C–E ($V_{CC}$), with meters for $I_B$, $V_{BE}$, $I_C$, $V_{CE}$.
2. **Input characteristics:** $I_B$ vs $V_{BE}$ at constant $V_{CE}$. They look like a forward-biased diode (cut-in 0.7 V).
3. As $V_{CE}$ rises the input curve **shifts right** (**Early effect**: base width shrinks).
4. **Output characteristics:** $I_C$ vs $V_{CE}$ at constant $I_B$, with **active** (flat, $I_C=\beta I_B$), saturation ($V_{CE}$ < 0.2 V) and cut-off ($I_B=0$) regions.
5. **Emitter hybrid parameters** (from the slopes): $h_{ie}=\frac{\Delta V_{BE}}{\Delta I_B}$ (500–2000 Ω), $h_{re}=\frac{\Delta V_{BE}}{\Delta V_{CE}}$ ($10^{-5}$–$10^{-4}$), $h_{fe}=\frac{\Delta I_C}{\Delta I_B}$ (20–200), $h_{oe}=\frac{\Delta I_C}{\Delta V_{CE}}$. DC gain is $\beta=I_C/I_B$.

### Q5. How does a transistor act as an amplifier in common emitter configuration?

<img src="images/be/u2_ce_amplifier.png" alt="Single-Stage CE Amplifier" width="380">

*Fig: Single-Stage CE Amplifier*

1. **Circuit elements:** $R_1$, $R_2$, $R_E$ provide **biasing & stabilisation** (Q-point in the active region); $C_{in}$ couples only the AC input; $C_E$ is the emitter bypass (low-reactance AC path); the output coupling C passes only AC.
2. A small AC input changes $V_{BE}$, which changes $I_B$.
3. $I_C=\beta I_B$, so $I_C$ changes **β times** more.
4. $V_{CE}=V_{CC}-I_CR_C$ swings widely, giving a **large output voltage**.
5. The output is **180° out of phase**, with $A_V\approx-\frac{h_{fe}R_L}{h_{ie}}$. **Frequency response:** gain is flat at mid frequencies and falls at the low and high ends; $f_L$ and $f_H$ are where gain $=A_M/\sqrt2$, and BW $=f_H-f_L$.

<img src="images/be/u2_freq_response.png" alt="Frequency response of CE amplifier" width="380">

*Fig: Frequency response of CE amplifier*

### Q6. Compare CE, CB, CC configurations.

| Property | CB | CE | CC |
|---|---|---|---|
| Common terminal | Base | Emitter | Collector |
| $R_i$ | Low (~50 Ω) | Medium (~1 kΩ) | High (~500 kΩ) |
| $R_o$ | High | Medium | Low |
| $A_I$ | α < 1 | β (high) | 1+β (high) |
| $A_V$ | High | High | ≈ 1 |
| Phase shift | 0° | 180° | 0° |
| Use | HF amplifier | Amplifier | Buffer |

### Q7. Draw the circuit of CB transistor configuration. Explain its input and output characteristics.

<img src="images/be/u2_cb_configuration.png" alt="CB Configuration - Circuit and Characteristics" width="380">

*Fig: CB Configuration - Circuit and Characteristics*

1. **Circuit:** the base is common; input between **E–B** ($V_{EE}$), output between C–B ($V_{CC}$).
2. **Input characteristics:** $I_E$ vs $V_{EB}$ at constant $V_{CB}$ (first $V_{CB}=0$, then higher values). The E-B junction is FB, so it acts as a **diode** and $I_E$ rises rapidly.
3. **Output characteristics:** $I_C$ vs $V_{CB}$ at constant $I_E$. $I_C$ is **independent of $V_{CB}$**, so the curves are parallel to the $V_{CB}$ axis ($I_C\approx\alpha I_E$).
4. **Regions:** **active** (C-B reverse), saturation (C-B forward, $I_C$ falls to 0), cut-off ($I_E=0$, only $I_{CBO}$). Base-width change with $V_{CB}$ is the Early effect.
5. DC gain is $\alpha=I_C/I_E$ (<1). **Base hybrid parameters** come from the slopes: $h_{ib}$ (20–50 Ω), $h_{fb}$ (0.9–1.0), $h_{rb}$ ($10^{-5}$–$10^{-4}$), $h_{ob}$.

### Q8. Draw the circuit of CC transistor configuration. Explain its input and output characteristics.

<img src="images/be/u2_cc_configuration.png" alt="CC Configuration - Circuit and Characteristics" width="380">

*Fig: CC Configuration - Circuit and Characteristics*

1. **Circuit:** the collector is common; input between **B–C**, output between E–C (load in the emitter), also called an emitter follower.
2. **Input characteristics:** $I_B$ vs $V_{BC}$ at constant $V_{CE}$ (repeated for higher $V_{CE}$).
3. **Output characteristics:** $I_E$ vs $V_{EC}$ at constant $I_B$. $I_E$ is nearly independent of the output voltage, so the curves are **parallel to the $V_{EC}$ axis** (similar to CE). $h_{ic},h_{fc},h_{rc},h_{oc}$ come from the slopes.
4. **DC gain:** $\gamma=\frac{I_E}{I_B}=1+\beta$ (high); voltage gain ≈ 1.
5. **High $R_i$, low $R_o$** → used as a **buffer** for impedance matching.

### Q9. Why is BJT a current controlled device?

1. The **output current $I_C$** is controlled by the **input base current $I_B$**: $I_C=\beta I_B$.
2. The input junction is **forward biased** (low input resistance), so the input draws an **appreciable current**.
3. A small $\Delta I_B$ causes a large $\Delta I_C$ (current gain β).
4. Without base current ($I_B=0$) the transistor is in **cut-off** ($I_C\approx0$).
5. FET, by contrast, is **voltage-controlled**: $V_{GS}$ controls $I_D$ with almost no gate current.

### Q10. What are the modes of transistor?

| Mode | E-B junction | C-B junction | Use |
|---|---|---|---|
| Active | Forward | Reverse | Amplifier |
| Saturation | Forward | Forward | Closed switch, $I_C=I_E$ (max) |
| Cut-off | Reverse | Reverse | Open switch, $I_C=I_E=I_B=0$ |
| Inverse active | Reverse | Forward | Not used |

### Q11. What are the biasing conditions for transistor in active region?

1. **Emitter-base junction: forward biased** ($V_{BE}\approx0.7$ V for Si).
2. **Collector-base junction: reverse biased** (NPN: collector more +ve than base).
3. The emitter **injects** majority carriers into the thin base.
4. Few carriers recombine in the base ($I_B$ small); most are **swept into the collector** by the reverse-bias field.
5. So $I_C=\beta I_B$ (≈ $\alpha I_E$), and the transistor works as a **linear amplifier**.

### Q12. Relation between α, β, γ.

**Def:** the ratio of change in output current to change in input current is called current amplification factor.

$\alpha=\dfrac{\Delta I_C}{\Delta I_E}$ (CB), $\beta=\dfrac{\Delta I_C}{\Delta I_B}$ (CE), $\gamma=\dfrac{\Delta I_E}{\Delta I_B}$ (CC)

**Relation between α and β:**

We know that $I_E=I_B+I_C$, so $\Delta I_B=\Delta I_E-\Delta I_C$

$\beta=\dfrac{\Delta I_C}{\Delta I_E-\Delta I_C}$

Dividing by $\Delta I_E$,

> $\beta=\dfrac{\alpha}{1-\alpha}\qquad\alpha=\dfrac{\beta}{1+\beta}$

**Relation between γ and α:**

$\gamma=\dfrac{\Delta I_E}{\Delta I_E-\Delta I_C}$

Dividing by $\Delta I_E$, $\gamma=\dfrac{1}{1-\alpha}$

And $1+\beta=1+\dfrac{\alpha}{1-\alpha}=\dfrac{1}{1-\alpha}=\gamma$

> $\gamma=\dfrac{1}{1-\alpha}=1+\beta$

Typical values: α = 0.95 to 0.99, β = 20 to 500.

### BJT basics

**BJT (Bipolar Junction Transistor):** a three terminal device whose operation depends on both majority and minority carriers, so the name bipolar. Types: NPN and PNP.

| Terminal | Doping | Size | Work |
|---|---|---|---|
| Emitter | Heavy | Medium | Injects charge carriers |
| Base | Light | Very thin | Passes the carriers |
| Collector | Moderate | Large | Collects the carriers |

**Working of NPN transistor:**

1. E-B junction is forward biased and C-B junction is reverse biased.
2. Due to forward bias, electrons from the emitter cross to the base. This forms $I_E$.
3. The base is thin and lightly doped, so only few electrons combine with holes. This forms $I_B$.
4. The remaining electrons (more than 95%) cross into the collector. This forms $I_C$.

> $I_E=I_B+I_C$

(PNP works in the same way, with holes in place of electrons and opposite polarity.)

**Expression for collector current:**

$I_C=\alpha I_E+I_{CBO}$ ($I_{CBO}$ = leakage current, collector to base with emitter open)

$I_C=\alpha(I_B+I_C)+I_{CBO}$

$I_C(1-\alpha)=\alpha I_B+I_{CBO}$

$I_C=\dfrac{\alpha}{1-\alpha}I_B+\dfrac{1}{1-\alpha}I_{CBO}$

> $I_C=\beta I_B+(1+\beta)I_{CBO}=\beta I_B+I_{CEO}$

Here $I_{CEO}=(1+\beta)I_{CBO}$ is the leakage current in CE with base open.

**More problems on BJT:**

**Q1.** A CB amplifier has $R_{in}$ = 20 Ω, $R_{out}$ = 100 kΩ, $R_C$ = 1 kΩ. Signal is 500 mV. Find voltage amplification (α ≈ 1).

**Sol:** $I_E=\dfrac{500\text{ mV}}{20}=25$ mA. Since α ≈ 1, $I_C$ = 25 mA.

$V_{out}=I_CR_C=25\text{ mA}\times1\text{ k}\Omega=25$ V

$A_v=\dfrac{25}{0.5}=$ **50**

**Q2.** $I_E$ = 1 mA, $I_C$ = 0.95 mA. Find $I_B$ and α.

**Sol:** $I_B=1-0.95=$ **0.05 mA**, $\alpha=\dfrac{0.95}{1}=$ **0.95**

**Q3.** α = 0.9, $I_E$ = 1 mA. Find $I_B$.

**Sol:** $I_C=0.9\times1=0.9$ mA, $I_B=1-0.9=$ **0.1 mA**

**Q4.** In CB, $I_E$ = 1 mA, α = 0.92, $I_{CBO}$ = 50 µA. Find total collector current.

**Sol:** $I_C=\alpha I_E+I_{CBO}=0.92\times1+0.05=$ **0.97 mA**

**Q5.** In CB, α = 0.95 and the drop across 2 kΩ in the collector is 2 V. Find $I_B$.

**Sol:** $I_C=\dfrac{2}{2}=1$ mA, $I_E=\dfrac{I_C}{\alpha}=\dfrac{1}{0.95}=1.05$ mA

$I_B=1.05-1=$ **0.05 mA**

**Q6.** Find β if α = 0.9, 0.98, 0.99.

**Sol:** $\beta=\dfrac{\alpha}{1-\alpha}$ = **9, 49, 99**

**Q7.** $I_B$ = 30 µA, $I_C$ = 3 mA. Find β and α.

**Sol:** $\beta=\dfrac{3\times10^{-3}}{30\times10^{-6}}=$ **100**, $\alpha=\dfrac{100}{101}=$ **0.99**

**Q8.** β = 100, $I_B$ = 20 µA. Find $I_C$ and $I_E$.

**Sol:** $I_C=\beta I_B=$ **2 mA**, $I_E=I_C+I_B=$ **2.02 mA**

**Q9.** β = 51. Find α and γ.

**Sol:** $\alpha=\dfrac{51}{52}=$ **0.981**, $\gamma=1+51=$ **52**

**Q. Construction of PNP transistor with biasing; mention configurations.**

<img src="images/be/u2_pnp_construction_biasing.png" alt="PNP Transistor - Construction and Biasing" width="380">

*Fig: PNP Transistor - Construction and Biasing*

1. A thin **N-base** sits between the **P-emitter** and P-collector, forming junctions $J_E$ and $J_C$.
2. **Biasing:** E-B **forward**, C-B reverse.
3. Holes go from the emitter into the base; ~2–5% recombine (this is $I_B$) and the rest form $I_C$.
4. $I_E=I_B+I_C$ and $I_C=\alpha I_E+I_{CBO}$.
5. **Configurations:** **CB, CE, CC**.

**Current components:** $I_E=I_{hE}+I_{eE}$ (holes from emitter to base + electrons from base to emitter). As the emitter is heavily doped, $I_{eE}$ is negligible, so $I_E\approx I_{hE}$. The holes which reach the collector form $I_{hC}$. The collector also has reverse saturation current $I_{CBO}$ due to minority carriers.

> $I_C=\alpha I_E+I_{CBO}$

### Configurations (CB, CE, CC)

**Definition:** A transistor has three terminals, so one terminal is made common to the input and output. Depending on the common terminal there are three configurations: common base (CB), common emitter (CE) and common collector (CC).

### h-parameter model

**Two port network:** a transistor has input port ($V_1,I_1$) and output port ($V_2,I_2$). It can be described by Z (impedance), Y (admittance) or h (hybrid) parameters.

> $V_1=h_{11}I_1+h_{12}V_2\qquad I_2=h_{21}I_1+h_{22}V_2$

| Parameter | Definition | Unit |
|---|---|---|
| $h_{11}=h_i$ | $V_1/I_1$ at $V_2=0$, input impedance (output shorted) | Ω |
| $h_{12}=h_r$ | $V_1/V_2$ at $I_1=0$, reverse voltage ratio (input open) | no unit |
| $h_{21}=h_f$ | $I_2/I_1$ at $V_2=0$, forward current gain (output shorted) | no unit |
| $h_{22}=h_o$ | $I_2/V_2$ at $I_1=0$, output admittance (input open) | mho |

They are called **hybrid** parameters because their units are not the same. For CE they are written $h_{ie},h_{re},h_{fe},h_{oe}$.

For CE: $V_b=h_{ie}I_b+h_{re}V_c$ and $I_c=h_{fe}I_b+h_{oe}V_c$

**Advantages of h-parameters:**

1. They are real numbers up to radio frequencies.
2. Easy to measure.
3. Can be found from the static characteristic curves.
4. Convenient for circuit analysis and design.
5. Easily converted from one configuration to other.
6. Supplied by the manufacturers.

### Transistor biasing

<img src="images/be/u2_biasing.png" alt="Types of transistor biasing" width="380">

*Fig: Types of transistor biasing*

**Biasing:** applying proper dc voltages so that E-B junction is forward biased and C-B junction is reverse biased, i.e. the transistor works in the active region.

**Faithful amplification:** raising the strength of a weak signal without any change in its shape.

**Q-point (operating point):** the dc values of $I_C$ and $V_{CE}$ when no signal is applied. It should be at the centre of the active region.

**Need of biasing:** without it the transistor works inefficiently and gives distortion in the output. It keeps proper zero signal $I_C$, keeps $V_{CE}$ above 1 V (Si) or 0.5 V (Ge), and stabilises $I_C$ against temperature.

| Method | Circuit | Stability factor S |
|---|---|---|
| Fixed (base) bias | $R_B$ from $V_{CC}$ to base | $\beta+1$ (very poor) |
| Collector to base bias | $R_B$ from collector to base | less than $\beta+1$ (better) |
| Voltage divider (self) bias | $R_1,R_2$ and $R_E$ | nearly 1, best (practically about 10) |

Voltage divider bias is mostly used because its Q-point does not depend on β.

### CE amplifier

**Definition:** A CE amplifier is a single stage BJT amplifier in which the emitter is common to the input and output. It gives high voltage and current gain with a 180° phase shift.

**Q. CE amplifier - derive $A_I$, $R_i$, $A_V$, $R_o$ using hybrid model.**

<img src="images/be/u2_h_parameter_models.png" alt="h-Parameter Models (CE, CB, CC)" width="380">

*Fig: h-Parameter Models (CE, CB, CC)*

Replace the transistor by its h-model. $R_s$ = source resistance, $R_L$ = load.

$V_b=h_{ie}I_b+h_{re}V_c$ ...(1) and $I_c=h_{fe}I_b+h_{oe}V_c$ ...(2)

**1. Current gain:**

$A_I=\dfrac{I_L}{I_b}=-\dfrac{I_c}{I_b}$ and $V_c=I_LR_L=-I_cR_L$

Putting in (2), $I_c=h_{fe}I_b-h_{oe}I_cR_L$

$I_c(1+h_{oe}R_L)=h_{fe}I_b$

> $A_I=\dfrac{-h_{fe}}{1+h_{oe}R_L}$

**2. Input resistance:**

$R_i=\dfrac{V_b}{I_b}=h_{ie}+h_{re}\dfrac{V_c}{I_b}$ and $V_c=-I_cR_L=A_II_bR_L$

> $R_i=h_{ie}+h_{re}A_IR_L$

**3. Voltage gain:**

$A_V=\dfrac{V_c}{V_b}=\dfrac{A_II_bR_L}{I_bR_i}$

> $A_V=\dfrac{A_IR_L}{R_i}$

With source resistance, $A_{VS}=\dfrac{A_VR_i}{R_i+R_s}=\dfrac{A_IR_L}{R_i+R_s}$

**4. Output admittance:**

$Y_o=\dfrac{I_c}{V_c}$ with $V_s=0$. From (2), $Y_o=h_{fe}\dfrac{I_b}{V_c}+h_{oe}$

With $V_s=0$: $R_sI_b+h_{ie}I_b+h_{re}V_c=0$, so $\dfrac{I_b}{V_c}=-\dfrac{h_{re}}{R_s+h_{ie}}$

> $Y_o=h_{oe}-\dfrac{h_{fe}h_{re}}{h_{ie}+R_s},\qquad R_o=\dfrac{1}{Y_o}$

**Approximate (if $h_{oe}R_L<0.1$):** $A_I\approx-h_{fe}$, $R_i\approx h_{ie}$, $A_V\approx-\dfrac{h_{fe}R_L}{h_{ie}}$

**Q.** $h_{ie}$ = 1.1 kΩ, $h_{re}=2.5\times10^{-4}$, $h_{fe}$ = 50, $h_{oe}=25\times10^{-6}$ mho, $R_L$ = 10 kΩ, $R_s$ = 1 kΩ. Find $A_I,R_i,A_V,A_{VS},R_o$.

**Sol:** $A_I=\dfrac{-50}{1+25\times10^{-6}\times10^4}=\dfrac{-50}{1.25}=$ **−40**

$R_i=1100+2.5\times10^{-4}\times(-40)\times10^4=1100-100=$ **1 kΩ**

$A_V=\dfrac{-40\times10^4}{1000}=$ **−400**

$A_{VS}=\dfrac{-400\times1000}{1000+1000}=$ **−200**

$Y_o=25\times10^{-6}-\dfrac{50\times2.5\times10^{-4}}{1100+1000}=19.05\times10^{-6}$ mho, so $R_o=$ **52.5 kΩ**

### JFET

**FET (Field Effect Transistor):** a three terminal, **unipolar, voltage controlled** device. The output current $I_D$ is controlled by the gate voltage (electric field). JFET has two types: N-channel and P-channel.

1. **Source (S):** majority carriers enter through it.
2. **Drain (D):** majority carriers leave through it.
3. **Gate (G):** controls the flow of carriers. It is always reverse biased, so $R_i$ is very high.
4. **Channel:** region between source and drain.

N-channel is preferred because electrons move faster than holes.

**Q. Construction & working of N-channel (P-channel) JFET with drain and transfer characteristics.**

<img src="images/be/u2_jfet_characteristics.png" alt="N-Channel JFET - Drain and Transfer Characteristics" width="380">

*Fig: N-Channel JFET - Drain and Transfer Characteristics*

<img src="images/be/u2_jfet_construction.png" alt="Construction of N-channel JFET" width="380">

*Fig: Construction of N-channel JFET*

**Construction:** a bar of N-type material is taken. Its two ends are S and D. P-type regions are diffused on both sides and joined together as the gate. In P-channel JFET, the bar is P-type and the gates are N-type.

**Principle:** the width (so the resistance) of the channel is changed by the reverse voltage $V_{GS}$. More reverse voltage, wider depletion layer, narrower channel, less $I_D$.

**Working:**

1. **$V_{GS}=0$:** the channel is widest. As $V_{DS}$ is increased $I_D$ rises and reaches its maximum $I_{DSS}$.
2. **$V_{GS}$ negative:** depletion layers become wider, the channel becomes narrow and $I_D$ decreases.
3. **$V_{GS}=V_{GS(off)}$:** the two depletion layers touch each other and $I_D=0$.

**Drain characteristics ($I_D$ vs $V_{DS}$ at constant $V_{GS}$):**

1. **Ohmic region:** left of the knee point, $I_D$ rises linearly. JFET acts as a resistor.
2. **Saturation (pinch-off) region:** $I_D$ remains constant. Used as amplifier.
3. **Breakdown region:** $V_{DS}$ is too high and $I_D$ increases suddenly.
4. **Cut-off region:** $I_D=0$.

**Pinch-off voltage ($V_P$):** the value of $V_{DS}$ at which $I_D$ becomes constant.

**Transfer characteristics ($I_D$ vs $V_{GS}$ at constant $V_{DS}$):** $I_D=I_{DSS}$ at $V_{GS}=0$. It decreases with negative $V_{GS}$ and becomes 0 at $V_{GS(off)}$. The curve is parabolic.

> $I_D=I_{DSS}\left(1-\dfrac{V_{GS}}{V_P}\right)^2$ (Shockley's equation)

P-channel JFET works in the same way with holes as carriers and polarities reversed.

**Q. Define the parameters of JFET and prove $\mu=g_mr_d$.**

1. **Transconductance:** $g_m=\dfrac{\Delta I_D}{\Delta V_{GS}}$ at constant $V_{DS}$. Unit: siemens (mho).
2. **Dynamic drain resistance:** $r_d=\dfrac{\Delta V_{DS}}{\Delta I_D}$ at constant $V_{GS}$. Unit: ohm.
3. **Amplification factor:** $\mu=\dfrac{\Delta V_{DS}}{\Delta V_{GS}}$ at constant $I_D$. No unit.

$\mu=\dfrac{\Delta V_{DS}}{\Delta V_{GS}}=\dfrac{\Delta V_{DS}}{\Delta I_D}\times\dfrac{\Delta I_D}{\Delta V_{GS}}$

> $\mu=r_d\times g_m$

**Q. Prove that $g_m=\dfrac{-2}{V_P}\sqrt{I_DI_{DSS}}$**

**Sol:** $I_D=I_{DSS}\left(1-\dfrac{V_{GS}}{V_P}\right)^2$ ...(1)

Differentiating w.r.t. $V_{GS}$,

$g_m=\dfrac{\partial I_D}{\partial V_{GS}}=2I_{DSS}\left(1-\dfrac{V_{GS}}{V_P}\right)\left(-\dfrac{1}{V_P}\right)=\dfrac{-2I_{DSS}}{V_P}\left(1-\dfrac{V_{GS}}{V_P}\right)$ ...(2)

From (1), $1-\dfrac{V_{GS}}{V_P}=\sqrt{\dfrac{I_D}{I_{DSS}}}$

Putting in (2), $g_m=\dfrac{-2I_{DSS}}{V_P}\sqrt{\dfrac{I_D}{I_{DSS}}}$

> $g_m=\dfrac{-2}{V_P}\sqrt{I_DI_{DSS}}$

Hence proved.

**Q.** A JFET has $I_{DSS}$ = 10 mA, $V_P$ = −4 V. Find $I_D$ and $g_m$ at $V_{GS}$ = −2 V.

**Sol:** $I_D=10\left(1-\dfrac{-2}{-4}\right)^2=10\times0.25=$ **2.5 mA**

$g_m=\dfrac{-2}{-4}\sqrt{2.5\times10}=0.5\times5=$ **2.5 mS**

**Q. Differentiate BJT and FET.**

| BJT | FET |
|---|---|
| Bipolar (electrons and holes) | Unipolar (electrons or holes) |
| Current controlled ($I_B$) | Voltage controlled ($V_{GS}$) |
| Types: NPN, PNP | Types: N-channel, P-channel |
| Configurations: CE, CB, CC | CS, CG, CD |
| Low input resistance | Very high input resistance |
| Bigger in size | Smaller, useful in ICs |
| More noise | Less noise |
| Less thermal stability, thermal runaway exists | More thermal stability, no thermal runaway |
| Gain-bandwidth product high | Low |
| $\beta=\Delta I_C/\Delta I_B$ | $g_m=\Delta I_D/\Delta V_{GS}$ |

**Advantages of JFET over BJT:** very high input resistance, less noise, better thermal stability, small size, immune to radiation, no offset voltage (good chopper).

### 2 mark questions

1. **Symbols:** NPN arrow points out of the emitter, PNP arrow points in. N-channel JFET gate arrow points in, P-channel points out. The arrow shows the direction of current when E-B is forward biased.
2. **Why BJT is called bipolar?** Current is due to both electrons and holes.
3. **Why FET is called unipolar?** Current is due to only one type of carriers, electrons or holes.
4. **Why FET is called voltage controlled device?** Input voltage $V_{GS}$ controls the output current $I_D$.
5. **Why BJT is called current controlled device?** Input current $I_B$ controls the output current $I_C$.
6. **What is Early effect?** When $V_{CB}$ increases, the depletion region widens and the effective base width decreases. Also called base width modulation.
7. **Consequences of Early effect?** Less recombination in base, emitter current increases, and at very high voltage punch through (breakdown).
8. **Why CE is mostly used?** It has high current gain, high voltage gain and high power gain.
9. **Which configuration is called emitter follower?** CC. Voltage gain ≈ 1, used as a buffer.
10. **What is thermal runaway?** Temperature increases $I_C$, which again increases the temperature, till the transistor is damaged.
11. **What is Q-point?** The dc operating point ($I_C,V_{CE}$) without any signal.
12. **What is stability factor?** $S=\frac{\Delta I_C}{\Delta I_{CO}}$. Lower S means better stability.
13. **Use of $C_E$ (emitter bypass capacitor)?** Gives a low reactance path to ac, so gain is not reduced.
14. **Use of coupling capacitor?** Passes ac and blocks dc.
15. **What is bandwidth of an amplifier?** $BW=f_H-f_L$, where gain falls to $\frac{1}{\sqrt2}$ of mid gain.
16. **Define pinch-off voltage.** The $V_{DS}$ at which $I_D$ becomes constant.
17. **Define $I_{DSS}$.** Drain current when $V_{GS}=0$ (gate shorted to source).
18. **Define transconductance.** $g_m=\Delta I_D/\Delta V_{GS}$ at constant $V_{DS}$.
19. **Applications of BJT?** Amplifier, switch, oscillator, buffer.
20. **Applications of JFET?** Amplifier, switch, voltage controlled resistor.

---


## Unit 3 - Feedback Amplifiers and Oscillators

### Q1. Explain negative feedback with block diagram and obtain expression for its closed-loop gain.
<img src="images/be/u3_q1_negative_feedback_block.png" alt="Negative Feedback Amplifier - Block Diagram" width="380">

*Fig: Negative Feedback Amplifier - Block Diagram*

**Feedback:** the process of injecting a fraction of the output energy back to the input is called feedback.

**Negative feedback:** if the feedback signal is **out of phase** with the input and opposes it, it is called negative feedback.

**Blocks:**

1. **Signal source:** voltage source $V_s$ with series $R_s$, or current source $I_s$ with parallel $R_s$.
2. **Mixer (comparator):** mixes the source signal and feedback signal. It can be series or shunt.
3. **Basic amplifier:** open loop gain $A=\dfrac{V_o}{V_i}$
4. **Sampling network:** takes a part of the output (voltage sampling or current sampling).
5. **Feedback network:** made of R, L, C. Feedback factor $\beta=\dfrac{V_f}{V_o}$

**Closed loop gain:**

Feedback voltage, $V_f=\beta V_o$

For negative feedback, $V_i=V_s-V_f=V_s-\beta V_o$

Output, $V_o=AV_i=A(V_s-\beta V_o)$

$V_o+A\beta V_o=AV_s$

$V_o(1+A\beta)=AV_s$

> $A_f=\dfrac{V_o}{V_s}=\dfrac{A}{1+A\beta}$

Here $A\beta$ = loop gain and $(1+A\beta)$ = desensitivity factor.

Since $(1+A\beta)>1$, $A_f<A$. So the gain decreases but it becomes stable. If $A\beta\gg1$, $A_f\approx\dfrac1\beta$.

### Q2. Explain positive feedback with block diagram and obtain expression for its closed-loop gain.
<img src="images/be/u3_q2_positive_feedback_block.png" alt="Positive Feedback Amplifier - Block Diagram" width="380">

*Fig: Positive Feedback Amplifier - Block Diagram*

**Positive feedback:** if the feedback signal is **in phase** with the input and aids it, it is called positive feedback.

**Blocks:**

1. **Signal source:** gives the input signal $V_s$.
2. **Mixer:** adds the feedback signal to the input, so $V_i=V_s+V_f$.
3. **Basic amplifier:** open loop gain $A=\dfrac{V_o}{V_i}$.
4. **Sampling network:** takes a part of the output.
5. **Feedback network:** feedback factor $\beta=\dfrac{V_f}{V_o}$, same phase as input.

**Closed loop gain:**

$V_f=\beta V_o$

For positive feedback, $V_i=V_s+V_f=V_s+\beta V_o$

$V_o=A(V_s+\beta V_o)$

$AV_s+A\beta V_o=V_o$

$AV_s=V_o(1-A\beta)$

> $A_f=\dfrac{V_o}{V_s}=\dfrac{A}{1-A\beta}$

**Points:**

1. $A\beta$ is the loop gain. Here $(1-A\beta)<1$, so $A_f>A$: the gain increases.
2. If $A\beta=1$, then $A_f=\infty$. There is output without any input, so the amplifier works as an **oscillator** (Barkhausen criterion).
3. Positive feedback is also called **regenerative** feedback.
4. It reduces stability and bandwidth, and increases noise and distortion.
5. So it is not used in amplifiers; it is used in **oscillators** and multivibrators.

### Q3. Explain the term negative feedback. What are the advantages of negative feedback?
1. **Negative feedback:** the feedback energy (voltage or current) is out of phase with the input and opposes it. $A_f=\dfrac{A}{1+A\beta}$
2. **Need:** every high gain amplifier also amplifies noise (hum) caused by sudden temperature changes and stray electric and magnetic fields. Feeding back a part of the output in phase opposition reduces this noise.

**Advantages:**

1. Stability of gain is improved.
2. Distortion is reduced.
3. Noise is reduced.
4. Bandwidth is increased.
5. Input impedance increases and output impedance decreases (for voltage series).
6. Range of uniform operation is increased.

**Drawback:** gain is reduced by the factor $(1+A\beta)$.

### Q4. Differentiate positive feedback and negative feedback.
| Parameter | Positive feedback | Negative feedback |
|---|---|---|
| Feedback vs input signal | In phase | Out of phase |
| Overall phase shift | 0° or 360° | 180° |
| Gain | $A/(1-A\beta)$, increases | $A/(1+A\beta)$, decreases |
| Output voltage, noise | Increase | Decrease |
| Stability | Becomes poor | Becomes better |
| Applications | Oscillators | Amplifiers |

### Q5. Classify negative feedback amplifiers. Compare their performance in a tabular column.
1. **Basic amplifiers (4 types):** **voltage amplifier** (ideal $R_i=\infty$, $R_o=0$); current amplifier ($R_i=0$, $R_o=\infty$); transconductance amplifier ($R_i=\infty$, $R_o=\infty$, output current ∝ input voltage); transresistance amplifier ($R_i=0$, $R_o=0$, output voltage ∝ input current).
2. **Negative feedback topologies (4 types):** **voltage-series**, voltage-shunt, current-series, current-shunt.
3. The first word is the **sampling** at the output: voltage = shunt connection; current = series connection.
4. The second word is the **mixing** at the input: series or shunt.
5. **Comparison:**

| Characteristic | V-series | V-shunt | I-series | I-shunt |
|---|---|---|---|---|
| Voltage gain | Decreases | Decreases | Decreases | Decreases |
| Bandwidth | Increases | Increases | Increases | Increases |
| Input resistance | Increases | Decreases | Increases | Decreases |
| Output resistance | Decreases | Decreases | Increases | Increases |
| Harmonic distortion | Decreases | Decreases | Decreases | Decreases |
| Noise | Decreases | Decreases | Decreases | Decreases |

**Applications of negative feedback:** regulated power supply (RPS), and amplifiers where large bandwidth is needed.

### Q6. Draw negative feedback topology block diagrams.
<img src="images/be/u3_q6_voltage_series.png" alt="Voltage-Series Feedback" width="380">

*Fig: Voltage-Series Feedback*

<img src="images/be/u3_q6_voltage_shunt.png" alt="Voltage-Shunt Feedback" width="380">

*Fig: Voltage-Shunt Feedback*

<img src="images/be/u3_q6_current_series.png" alt="Current-Series Feedback" width="380">

*Fig: Current-Series Feedback*

<img src="images/be/u3_q6_current_shunt.png" alt="Current-Shunt Feedback" width="380">

*Fig: Current-Shunt Feedback*

1. **Voltage-series** (**shunt-driven series-fed**, parallel-series): the feedback network is in shunt with the output and in series with the input, so $R_o$↓ and $R_i$↑.
2. **Voltage-shunt** (**shunt-driven shunt-fed**, parallel-parallel): shunt at the output and shunt at the input, so $R_o$↓ and $R_i$↓.
3. **Current-series** (**series-driven series-fed**, series-series): series at the output and series at the input, so $R_o$↑ and $R_i$↑.
4. **Current-shunt** (**series-driven shunt-fed**, series-parallel): series at the output and shunt at the input, so $R_o$↑ and $R_i$↓.
5. Each block diagram shows: source → mixer (Σ) → amplifier A → output sampled by network β → fed back to the mixer.
Note: in current series and current shunt, the output **current** is sampled (not voltage).

### Q7. Differentiate amplifier and oscillator.
| Amplifier | Oscillator |
|---|---|
| Increases the strength of the input signal | Generates a signal without any ac input |
| Needs an external ac input | Needs only dc supply (converts dc → ac) |
| Frequency, waveform and magnitude set by the input signal | Set by the circuit components themselves |
| Uses negative feedback | Uses positive feedback |
| Loop gain $\lvert A\beta\rvert<1$ | $\lvert A\beta\rvert=1$ (Barkhausen) |

### Q8. State Barkhausen criterion for oscillation (conditions for oscillations).
1. Positive feedback alone is **not sufficient** to give oscillations of constant amplitude; two conditions are needed.
2. **Condition 1 (magnitude):** the loop gain must be **unity**, $\lvert A\beta\rvert=1$ (amplifier gain × feedback-network gain = 1).
3. **Condition 2 (phase):** the **phase shift around the loop** must be 0° or 360° (an integral multiple of 2π).
4. If $\lvert A\beta\rvert>1$ the oscillations grow; if $\lvert A\beta\rvert<1$ they are **damped** (die out).
5. In practice $\lvert A\beta\rvert$ is kept slightly above 1; noise and switch-on transients start the oscillation.

> $\lvert A\beta\rvert=1\qquad\angle A\beta=0^\circ\text{ or }360^\circ$

### Q9. Draw the circuit of Colpitts oscillator and explain the working.
<img src="images/be/u3_q9_colpitts_oscillator.png" alt="Colpitts Oscillator" width="380">

*Fig: Colpitts Oscillator*

1. **Construction:** $R_1$, $R_2$, $R_e$ give the **bias**; $C_e$ gives an ac ground and temperature stabilisation; $C_c$, $C_b$ block dc; the RFC passes dc and blocks RF.
2. **Tank circuit:** two capacitors **$C_1$, $C_2$** in series with an inductor L across them; the $C_1$–$C_2$ junction is earthed. The voltage across $C_1$ gives the regenerative feedback.
3. **Operation:** at switch-on a transient current starts **oscillations** in the tank; the ac voltage across $C_1$ is applied to the base–emitter and appears amplified at the collector, supplying the tank losses.
4. Because the $C_1$–$C_2$ junction is grounded, the two ends of the tank are **180°** out of phase. The CE transistor adds **180°**, so the loop totals 360°. Oscillations are sustained when $\lvert\beta A\rvert\ge1$.
5. **Frequency:** $f=\frac{1}{2\pi\sqrt{LC_T}}$, with $C_T=\frac{C_1C_2}{C_1+C_2}$.
6. **Advantages:** very high frequencies, **high frequency stability**, few components. Applications: RF oscillator, local oscillator in radio receivers, mobile applications.

> $f=\dfrac{1}{2\pi\sqrt{LC_T}},\quad C_T=\dfrac{C_1C_2}{C_1+C_2}$

**Q.** Find the frequency of a Colpitts oscillator if $C_1$ = 30 pF, $C_2$ = 60 pF and L = 10 µH.

**Sol:** $C_T=\dfrac{30\times60}{30+60}=20$ pF

$f=\dfrac{1}{2\pi\sqrt{10\times10^{-6}\times20\times10^{-12}}}$

**∴ f = 11.25 MHz**

### Q10. Describe the construction of RC phase-shift oscillator and explain its working.
<img src="images/be/u3_q10_rc_phase_shift.png" alt="RC Phase-Shift Oscillator" width="380">

*Fig: RC Phase-Shift Oscillator*

1. **Principle:** in one RC section, the output across R **leads** the input by an angle φ (90° if R → 0). In practice R is chosen to give 60° per section.
2. **Construction:** a **single-transistor CE amplifier** plus an RC phase-shift network of three RC sections ($R_1=R_2=R_3=R$, $C_1=C_2=C_3=C$).
3. **Operation:** at $f_o$ each section shifts by **60°**, so the network gives 180°. The CE amplifier gives another 180°, so the loop totals 360° (positive feedback).
4. **Frequency:** $f_o=\frac{1}{2\pi RC\sqrt6}$.
5. **Advantages:** no transformers or inductors, very low frequencies possible, good frequency stability. **Disadvantages:** hard to start (small feedback), small output.

> $f_o=\dfrac{1}{2\pi RC\sqrt6}$

Note: for the transistor circuit the exact frequency is $f=\frac{1}{2\pi RC\sqrt{6+4k}}$ with $k=R_C/R$, and $h_{fe}\ge44.5$ is needed. The minimum gain of the ideal (op-amp) circuit is 29.

### Q11. Explain about crystal oscillator.
<img src="images/be/u3_q11_crystal_oscillator.png" alt="Crystal Oscillator" width="380">

*Fig: Crystal Oscillator*

1. **Need:** in RC and LC oscillators, R, L and C change with temperature, supply and load, so the frequency drifts. **Piezo-electric crystals** give high frequency stability.
2. **Piezo-electric effect:** mechanical stress across one pair of crystal faces produces a potential difference across the opposite faces, and vice versa. Shown by **quartz, Rochelle salt, tourmaline**; quartz is the most used (cheap, strong).
3. **Circuit:** $R_1$, $R_2$, $R_E$ form the **voltage-divider bias**; the RFC keeps oscillations out of the supply; the crystal works with $C_1$, $C_2$.
4. **Working:** at switch-on, noise increases $I_C$ and charges $C_1$, $C_2$; the discharge current makes the crystal **vibrate at its resonant frequency**. The crystal, $C_1$ and $C_2$ give 180° and the transistor 180°, so the loop totals 360°.
5. **Frequency:** $f=\frac{1}{2\pi\sqrt{LC_T}}$, with $C_T=\frac{CC_m}{C+C_m}$.
6. **Advantages:** very high **frequency stability**, very high Q, compact and low cost. Disadvantages: fragile, low power only, frequency cannot be changed much. Applications: clocks, microprocessors, communication, GPS, phones.

> $f=\dfrac{1}{2\pi\sqrt{LC_T}},\quad C_T=\dfrac{C\,C_m}{C+C_m}$

### Q12. Draw the circuit of Hartley oscillator and explain the working.
<img src="images/be/u3_q12_hartley_oscillator.png" alt="Hartley Oscillator" width="380">

*Fig: Hartley Oscillator*

1. **Construction:** $R_1$, $R_2$, $R_e$ give the bias; $C_e$ gives ac ground; $C_c$, $C_b$ block dc; the **RFC** gives a dc load and keeps ac out of the supply. It is a popular local oscillator in radio receivers.
2. **Tank circuit:** inductors **$L_1$, $L_2$** (inductively coupled, forming an auto-transformer) with a variable capacitor C; the $L_1$–$L_2$ junction is earthed.
3. **Operation:** at switch-on a transient current starts oscillations in the tank; the ac voltage across the coil is fed back to the base.
4. The **CE transistor gives 180°** and the **auto-transformer gives another 180°**, so the loop totals 360° (positive feedback). Oscillations are sustained when $\lvert\beta A\rvert\ge1$, condition $h_{fe}\ge L_1/L_2$.
5. **Frequency:** $f=\frac{1}{2\pi\sqrt{L_TC}}$, with $L_T=L_1+L_2+2M$ (M = mutual inductance).
6. **Advantages:** one coil serves as an auto-transformer; frequency is variable with C or L; few parts. **Disadvantages:** cannot be a low-frequency oscillator; has harmonic distortion.

> $f=\dfrac{1}{2\pi\sqrt{L_TC}},\quad L_T=L_1+L_2+2M$

**Q.** In a Hartley oscillator $L_2$ = 0.04 mH, C = 0.004 µF and f = 150 kHz. Find $L_1$ (neglect M).

**Sol:** $L_T=\dfrac{1}{(2\pi f)^2C}=\dfrac{1}{(2\pi\times150\times10^3)^2\times0.004\times10^{-6}}=281.44$ µH

$L_1=L_T-L_2=281.44-40$

**∴ $L_1$ = 241.44 µH**

Note: the question is printed with $L_2$ = 0.4 mH, but then $L_1$ becomes negative. Take 0.04 mH.

**Q.** Find f of a Hartley oscillator with $L_1$ = 100 µH, $L_2$ = 1 mH, C = 20 pF.

**Sol:** $L_T=0.1+1=1.1$ mH

$f=\dfrac{1}{2\pi\sqrt{1.1\times10^{-3}\times20\times10^{-12}}}$

**∴ f = 1.07 MHz**

### Q13. Draw the circuit of Wien bridge oscillator and explain the working.
<img src="images/be/u3_q13_wien_bridge.png" alt="Wien Bridge Oscillator (two-transistor)" width="380">

*Fig: Wien Bridge Oscillator (two-transistor)*

1. **Construction:** a **two-stage amplifier** with an RC bridge; the bridge arms are $R_1C_1$ (series), $R_3$, $R_2C_2$ (parallel) and a tungsten lamp $L_p$.
2. **Transistor T1** works as the oscillator and amplifier; **T2** works as an inverter (180°). Together they give 360°.
3. **Positive feedback** goes through $R_1C_1$ and $C_2R_2$ to T1; **negative feedback** goes through the voltage divider ($R_3$, $L_p$) to T2.
4. **Amplitude stabilisation:** the lamp's resistance rises with current. If the output grows, negative feedback rises and pulls the output back.
5. **Frequency:** $f=\frac{1}{2\pi\sqrt{R_1C_1R_2C_2}}$; with $R_1=R_2=R$ and $C_1=C_2=C$, $f=\frac{1}{2\pi RC}$.
6. **Advantages:** good frequency stability, constant output, easy tuning, high gain. **Disadvantages:** no very high frequencies; needs two transistors and more parts.
Note: in the op-amp circuit β = 1/3 at $f_0$, so the gain must be ≥ 3.

> $f=\dfrac{1}{2\pi RC}\quad(R_1=R_2=R,\;C_1=C_2=C)$

**Q.** R = 10 kΩ and C = 0.01 µF. Find the frequency of (i) Wien bridge (ii) RC phase shift oscillator.

**Sol:** (i) $f=\dfrac{1}{2\pi\times10^4\times10^{-8}}=$ **1.59 kHz**

(ii) $f=\dfrac{1.59}{\sqrt6}=$ **650 Hz**

### Q14. Draw equivalent circuit diagram of crystal.
<img src="images/be/u3_q14_crystal_symbol_equivalent.png" alt="Crystal - Symbol and Equivalent Circuit" width="380">

*Fig: Crystal - Symbol and Equivalent Circuit*

<img src="images/be/u3_q14_crystal_reactance_curve.png" alt="Crystal - Reactance vs Frequency Curve" width="380">

*Fig: Crystal - Reactance vs Frequency Curve*

1. **Equivalent circuit:** a **series R-L-C** branch in parallel with $C_m$ (mounting capacitance). When the crystal is not vibrating, it is just $C_m$.
2. **Significance:** **R** = internal friction losses, L = inertia (mass), C = stiffness (elasticity).
3. **Series resonance** ($X_L=X_C$, impedance = R): $f_s=\frac{1}{2\pi\sqrt{LC}}$.
4. **Parallel resonance** (R-L-C branch reactance = reactance of $C_m$, very high impedance): $f_p=\frac{1}{2\pi\sqrt{LC_T}}$, with $C_T=\frac{CC_m}{C+C_m}$.
5. $C_m\gg C$, so $C_T\approx C$ and $f_s\approx f_p$: two **closely spaced** resonant frequencies.

> $f_s=\dfrac{1}{2\pi\sqrt{LC}}\qquad f_p=\dfrac{1}{2\pi\sqrt{LC_T}}$

### Q15. How many types of feedback are there? In detail explain the types of negative feedback.
1. **Two types of feedback:** **positive** (feedback in phase, aids the input, used in oscillators) and negative (out of phase, opposes the input, used in amplifiers).
2. **Voltage-series:** a fraction of the **output voltage** is applied in series with the input (shunt-driven series-fed); $R_i$↑, $R_o$↓; a stable voltage amplifier.
3. **Voltage-shunt:** a fraction of the **output voltage** is applied in parallel with the input (shunt-driven shunt-fed); $R_i$↓, $R_o$↓; a transresistance amplifier.
4. **Current-series:** the **output current** is sampled (in series) and a voltage is fed in series with the input (series-driven series-fed); $R_i$↑, $R_o$↑; a transconductance amplifier.
5. **Current-shunt:** the **output current** is sampled and fed in parallel with the input (series-driven shunt-fed); $R_i$↓, $R_o$↑; a current amplifier.
6. **All four** reduce gain, distortion and noise, and increase bandwidth. **Applications:** regulated power supplies, wide-band amplifiers.

### Q16. Derive an expression for the overall gain of a voltage-series feedback amplifier.
<img src="images/be/u3_q16_voltage_series_model.png" alt="Voltage-Series Feedback Amplifier - Equivalent Circuit" width="380">

*Fig: Voltage-Series Feedback Amplifier - Equivalent Circuit*

1. **Circuit:** the amplifier is modelled as $R_i$ at the input and source $A_vV_i$ with $R_o$ at the output; the feedback network samples $V_o$ (shunt) and puts $V_f=\beta V_o$ **in series** with $V_s$.
2. **Gain without feedback** (including the load): $V_o=\frac{A_vV_iR_L}{R_o+R_L}=A_VV_i$, so $A_V=\frac{A_vR_L}{R_o+R_L}$.
3. **KVL at the input:** $V_s=V_i+V_f=V_i+\beta V_o$.
4. Substitute $V_i=V_o/A_V$: $V_s=V_o\left(\frac{1}{A_V}+\beta\right)=V_o\frac{1+\beta A_V}{A_V}$.
5. **Overall gain:** $A_{Vf}=\frac{V_o}{V_s}=\frac{A_V}{1+\beta A_V}$.
6. If $\beta A_V\gg1$, $A_{Vf}\approx\frac{1}{\beta}$, independent of transistor parameters (**stable gain**).

> $A_{Vf}=\dfrac{A_V}{1+\beta A_V}$

### Q17. Derive the expression for $R_i$ and $R_o$ of voltage-series feedback amplifier.
1. **$R_{if}$:** $R_{if}=V_s/I_i$. KVL at the input: $V_s=I_iR_i+V_f=I_iR_i+\beta V_o$.
2. $V_o=A_VV_i=A_VI_iR_i$, so $V_s=I_iR_i+\beta A_VI_iR_i$ and **$R_{if}=R_i(1+\beta A_V)$** (increases).
3. **$R_{of}$:** remove $R_L$ ($R_L=\infty$), set $V_s=0$, apply V at the output; then $I=\frac{V-A_vV_i}{R_o}$.
4. With $V_s=0$, $V_i=-V_f=-\beta V$, so $I=\frac{V(1+\beta A_v)}{R_o}$ and **$R_{of}=\frac{V}{I}=\frac{R_o}{1+\beta A_v}$** (decreases).
5. **Including $R_L$:** $R'_{of}=R_{of}\parallel R_L=\frac{R_oR_L}{R_o+R_L+\beta A_vR_L}$.
6. Divide by $(R_o+R_L)$: **$R'_{of}=\frac{R'_o}{1+\beta A_V}$**, where $R'_o=\frac{R_oR_L}{R_o+R_L}$ and $A_V=\frac{A_vR_L}{R_o+R_L}$.

> $R_{if}=R_i(1+\beta A_V)\qquad R_{of}=\dfrac{R_o}{1+\beta A_v}$

**Q.** A voltage series feedback amplifier has A = 1000, β = 0.01, $R_i$ = 2 kΩ, $R_o$ = 50 Ω, BW = 20 kHz. Find the values with feedback.

**Sol:** $1+A\beta=1+1000\times0.01=11$

$A_f=\dfrac{1000}{11}=$ **90.9**

$R_{if}=2\times11=$ **22 kΩ**

$R_{of}=\dfrac{50}{11}=$ **4.55 Ω**

$BW_f=20\times11=$ **220 kHz**

### Q18. Derive the expression for $R_i$ and $R_o$ of voltage-shunt feedback amplifier.
<img src="images/be/u3_q18_voltage_shunt_ri_ro.png" alt="Voltage-Shunt Feedback - Circuits for Ri and Ro" width="380">

*Fig: Voltage-Shunt Feedback - Circuits for Ri and Ro*

1. **Transresistance amplifier:** $V_o$ ∝ $I_s$; the input current is $I_i=I_s-I_f$. **$R_{if}=V_i/I_s$**.
2. KCL at the input: $I_s=I_i+I_f=I_i+\beta V_o$; and $V_o=R_MI_i$, where $R_M$ is the transresistance with the load.
3. So $I_s=I_i(1+\beta R_M)$ and **$R_{if}=\frac{V_i}{I_i(1+\beta R_M)}=\frac{R_i}{1+\beta R_M}$** (decreases).
4. **$R_{of}$:** set $I_s=0$, remove $R_L$, apply V. KVL: $R_mI_i+IR_o-V=0$, so $I=\frac{V-R_mI_i}{R_o}$, with $I_i=-I_f=-\beta V$.
5. $I=\frac{V(1+\beta R_m)}{R_o}$, so **$R_{of}=\frac{R_o}{1+\beta R_m}$** (decreases); $R_m$ = open-circuit transresistance.
6. **With load:** $R'_{of}=R_{of}\parallel R_L=\frac{R'_o}{1+\beta R_M}$, with $R'_o=\frac{R_oR_L}{R_o+R_L}$ and $R_M=\frac{R_mR_L}{R_o+R_L}$.
Note: $R_M=\frac{R_mR_L}{R_o+R_L}$ because $R_o$ and $R_L$ form a voltage divider.

> $R_{if}=\dfrac{R_i}{1+\beta R_M}\qquad R_{of}=\dfrac{R_o}{1+\beta R_m}$

### Q19. Derive the expression for $R_i$ and $R_o$ of current-series feedback amplifier.
<img src="images/be/u3_q19_current_series_ri_ro.png" alt="Current-Series Feedback - Circuits for Ri and Ro" width="380">

*Fig: Current-Series Feedback - Circuits for Ri and Ro*

1. **Transconductance amplifier:** $I_o$ ∝ $V_s$; $V_f=\beta I_o$ is added in series at the input. **$R_{if}=V_s/I_i$**.
2. KVL at the input: $V_s-I_iR_i-V_f=0$, so $V_s=I_iR_i+\beta I_o$. With $I_o=G_MV_i=G_MI_iR_i$, where $G_M=\frac{G_mR_o}{R_o+R_L}$.
3. $V_s=I_iR_i(1+\beta G_M)$, so **$R_{if}=R_i(1+\beta G_M)$** (increases).
4. **$R_{of}$:** set $V_s=0$, remove $R_L$, apply V. KCL: $I=\frac{V}{R_o}-G_mV_i$, with $V_i=-V_f=-\beta I_o=\beta I$ (since $I_o=-I$).
5. $\frac{V}{R_o}=I(1+\beta G_m)$, so **$R_{of}=R_o(1+\beta G_m)$** (increases).
6. **With load:** $R'_{of}=R_{of}\parallel R_L=\frac{R'_o(1+\beta G_m)}{1+\beta G_M}$, with $R'_o=\frac{R_oR_L}{R_o+R_L}$.

> $R_{if}=R_i(1+\beta G_M)\qquad R_{of}=R_o(1+\beta G_m)$

### Q20. Derive the expression for $R_i$ and $R_o$ of current-shunt feedback amplifier.
<img src="images/be/u3_q20_current_shunt.png" alt="Current shunt feedback amplifier" width="380">

*Fig: Current shunt feedback amplifier*

1. **Current amplifier:** $I_o$ ∝ $I_s$; $I_f=\beta I_o$ is fed **in shunt** at the input, so $I_s=I_i+I_f$. $R_{if}=V_i/I_s$.
2. With the load, $I_o=A_II_i$, where $A_I=\frac{A_iR_o}{R_o+R_L}$ ($A_i$ = short-circuit current gain).
3. $I_s=I_i+\beta A_II_i=I_i(1+\beta A_I)$, so **$R_{if}=\frac{R_i}{1+\beta A_I}$** (decreases).
4. **$R_{of}$:** set $I_s=0$, remove $R_L$, apply V. KCL: $I=\frac{V}{R_o}-A_iI_i$, with $I_i=-I_f=-\beta I_o=\beta I$.
5. $\frac{V}{R_o}=I(1+\beta A_i)$, so **$R_{of}=R_o(1+\beta A_i)$** (increases).
6. **With load:** $R'_{of}=R_{of}\parallel R_L=\frac{R'_o(1+\beta A_i)}{1+\beta A_I}$, with $R'_o=\frac{R_oR_L}{R_o+R_L}$.

> $R_{if}=\dfrac{R_i}{1+\beta A_I}\qquad R_{of}=R_o(1+\beta A_i)$

### Oscillator basics

<img src="images/be/u3_oscillator_block.png" alt="Block diagram of a practical oscillator" width="380">

*Fig: Block diagram of a practical oscillator*

**Oscillator:** a circuit which generates ac output without any ac input. It converts dc into ac. It is an amplifier with positive feedback.

**Classification:**

1. **Sinusoidal (harmonic):** output is a sine wave, 20 Hz to 1 GHz.
2. **Non-sinusoidal (relaxation):** square or saw-tooth output, 0 Hz to 20 MHz.

**Types of sinusoidal oscillators:**

1. Tuned circuit (LC): Hartley, Colpitts. Used at radio frequency.
2. RC: phase shift, Wien bridge. Used at audio frequency.
3. Crystal: highly stable, up to 10 MHz.
4. Negative resistance: tunnel diode.

**Damped oscillations:** amplitude decreases with time because the losses are not compensated.

**Undamped oscillations:** amplitude remains constant with time.

**Tank circuit:** L and C in parallel. Energy changes between the electric field of C and the magnetic field of L, so an oscillatory current flows. It decides the frequency.

**Parts of a practical oscillator:** tank circuit + transistor amplifier + feedback circuit (positive).

**Drawbacks of LC oscillators:** frequency instability, poor waveform, cannot be used for low frequency, inductors are bulky and costly. So RC oscillators are used.

| RC oscillators | LC oscillators |
|---|---|
| Frequency depends on R and C | Frequency depends on L and C |
| Low (audio) frequency | High (radio) frequency |
| Phase shift, Wien bridge | Hartley, Colpitts, Clapp |

| Hartley | Colpitts |
|---|---|
| Two inductors, one capacitor | Two capacitors, one inductor |
| $L_T=L_1+L_2+2M$ | $C_T=\frac{C_1C_2}{C_1+C_2}$ |
| $h_{fe}\ge L_1/L_2$ | $h_{fe}\ge C_2/C_1$ |
| Less stable | More stable |

Note: positive feedback = regenerative feedback. Negative feedback = degenerative feedback.

### Four basic amplifiers

**Definition:** Depending on whether the input and output are voltage or current, amplifiers are of four types: voltage, current, transconductance and transresistance amplifiers.

| Amplifier | Output ∝ input | Ideal $R_i$ | Ideal $R_o$ | Feedback used |
|---|---|---|---|---|
| Voltage | $V_o\propto V_s$ | ∞ | 0 | Voltage series |
| Current | $I_o\propto I_s$ | 0 | ∞ | Current shunt |
| Transconductance | $I_o\propto V_s$ | ∞ | ∞ | Current series |
| Transresistance | $V_o\propto I_s$ | 0 | 0 | Voltage shunt |

### Effect of negative feedback on bandwidth and gain

**Definition:** Negative feedback reduces the gain by the factor $(1+A\beta)$ but increases the bandwidth by the same factor, so the gain-bandwidth product stays constant.

**Q. Prove that negative feedback increases the bandwidth.**

<img src="images/be/u3_bandwidth.png" alt="Bandwidth with and without feedback" width="380">

*Fig: Bandwidth with and without feedback*

**Sol:** Gain at high frequency, $A=\dfrac{A_m}{1+jf/f_H}$

With feedback, $A_f=\dfrac{A}{1+A\beta}$

Substituting A, $A_f=\dfrac{A_m}{1+A_m\beta+jf/f_H}$

Dividing by $(1+A_m\beta)$, $A_f=\dfrac{A_m/(1+A_m\beta)}{1+jf/[f_H(1+A_m\beta)]}$

∴ the new upper cut-off frequency is $f_H(1+A_m\beta)$. Similarly the lower one is $\dfrac{f_L}{1+A_m\beta}$

> $f_{Hf}=f_H(1+A\beta)\qquad f_{Lf}=\dfrac{f_L}{1+A\beta}$

So bandwidth increases by $(1+A\beta)$ and gain decreases by $(1+A\beta)$. Hence gain × bandwidth = constant.

**Q. Show that negative feedback improves the stability of gain.**

**Sol:** $A_f=\dfrac{A}{1+A\beta}$

Differentiating w.r.t. A, $\dfrac{dA_f}{dA}=\dfrac{1}{(1+A\beta)^2}$

Dividing by $A_f$,

> $\dfrac{dA_f}{A_f}=\dfrac{1}{1+A\beta}\cdot\dfrac{dA}{A}$

So the change in gain is reduced by $(1+A\beta)$ times. $(1+A\beta)$ is called **desensitivity**.

### Problems

**Q.** A negative feedback amplifier has A = 100 and $A_f$ = 30. The upper cut-off frequency is 10 kHz. Find the bandwidth with feedback.

**Sol:** $A_f=\dfrac{A}{1+A\beta}$

$1+A\beta=\dfrac{100}{30}=3.33$

$\beta=\dfrac{2.33}{100}=0.0233$

$BW_f=f_H(1+A\beta)=10\times3.33$

**∴ $BW_f$ = 33.3 kHz**

**Q.** An amplifier with feedback has gain 100. If the gain without feedback changes by 20%, the gain with feedback should not change more than 2%. Find A and β.

**Sol:** $1+A\beta=\dfrac{20}{2}=10$

$A=A_f(1+A\beta)=100\times10=$ **1000**

$\beta=\dfrac{10-1}{1000}=$ **0.009**

### General equation of LC oscillator

**Definition:** An LC oscillator uses a tank circuit of inductors and capacitors ($Z_1, Z_2, Z_3$) as the feedback network to produce sine waves of high frequency (RF range).

**Points:**

1. $Z_1$ and $Z_2$ are of the same type and $Z_3$ is of the opposite type.
2. $Z_1, Z_2$ = L and $Z_3$ = C gives the **Hartley** oscillator.
3. $Z_1, Z_2$ = C and $Z_3$ = L gives the **Colpitts** oscillator.
4. The transistor amplifier gives 180° and the tank circuit gives another 180°, so total 360°.
5. Gain $A=-\dfrac{h_{fe}Z_L}{h_{ie}}$; putting $A\beta=1$ gives the general equation:

> $h_{ie}(Z_1+Z_2+Z_3)+Z_1Z_2(1+h_{fe})+Z_1Z_3=0$

Here the imaginary part gives $X_1+X_2+X_3=0$ (frequency).

1. **Hartley:** $\omega L_1+\omega L_2-\dfrac{1}{\omega C}=0$, so $\omega^2=\dfrac{1}{(L_1+L_2)C}$ and $f=\dfrac{1}{2\pi\sqrt{(L_1+L_2)C}}$
2. **Colpitts:** $-\dfrac{1}{\omega C_1}-\dfrac{1}{\omega C_2}+\omega L=0$, so $\omega^2=\dfrac1L\left(\dfrac1{C_1}+\dfrac1{C_2}\right)$ and $f=\dfrac{1}{2\pi\sqrt{LC_T}}$

The real part gives the condition $h_{fe}=\dfrac{X_1}{X_2}$.

### Formulas

| | $R_{if}$ | $R_{of}$ |
|---|---|---|
| Voltage series | $R_i(1+\beta A_V)$ | $\frac{R_o}{1+\beta A_v}$ |
| Voltage shunt | $\frac{R_i}{1+\beta R_M}$ | $\frac{R_o}{1+\beta R_m}$ |
| Current series | $R_i(1+\beta G_M)$ | $R_o(1+\beta G_m)$ |
| Current shunt | $\frac{R_i}{1+\beta A_I}$ | $R_o(1+\beta A_i)$ |

1. Gain: $A_f=\frac{A}{1+A\beta}$ (negative), $A_f=\frac{A}{1-A\beta}$ (positive)
2. Bandwidth: $f_{Hf}=f_H(1+A\beta)$, $f_{Lf}=\frac{f_L}{1+A\beta}$
3. Hartley: $f=\frac{1}{2\pi\sqrt{(L_1+L_2+2M)C}}$
4. Colpitts: $f=\frac{1}{2\pi\sqrt{LC_T}}$, $C_T=\frac{C_1C_2}{C_1+C_2}$
5. RC phase shift: $f=\frac{1}{2\pi RC\sqrt6}$, gain ≥ 29
6. Wien bridge: $f=\frac{1}{2\pi RC}$, gain ≥ 3
7. Crystal: $f_s=\frac{1}{2\pi\sqrt{LC}}$, $f_p=\frac{1}{2\pi\sqrt{LC_T}}$

### 2 mark questions

1. **What is feedback? What is its purpose?** Injecting a fraction of output energy back to the input. Purpose: to reduce noise and make the amplifier stable.
2. **Define open loop gain, closed loop gain and loop gain.** $A=V_o/V_i$ (without feedback), $A_f=V_o/V_s$ (with feedback), loop gain $=A\beta$.
3. **What is feedback factor?** $\beta=V_f/V_o$
4. **What is desensitivity?** The factor $(1+A\beta)$ by which the gain change is reduced.
5. **State Barkhausen criterion.** $\lvert A\beta\rvert=1$ and total phase shift of the loop = 0° or 360°.
6. **What is sampling and mixing?** Sampling is taking a part of the output (voltage or current). Mixing is combining it with the input (series or shunt).
7. **Name the four feedback topologies.** Voltage series, voltage shunt, current series, current shunt.
8. **Which feedback increases $R_i$ and decreases $R_o$?** Voltage series.
9. **What is piezo-electric effect?** When mechanical stress is applied on one face of a crystal, a voltage develops across the opposite faces, and vice versa. Ex: quartz, Rochelle salt, tourmaline.
10. **Advantages of crystal oscillator?** Excellent frequency stability, high Q, high frequency, automatic amplitude control.
11. **Why LC oscillators are not used at low frequency?** The value of L needed becomes very large, so size and cost increase.
12. **Condition for sustained oscillations in Hartley?** $h_{fe}\ge L_1/L_2$
13. **What are damped and undamped oscillations?** Damped: amplitude decreases with time. Undamped: amplitude remains constant.
14. **Why three RC sections in phase shift oscillator?** Each gives 60°, three give 180°, and the CE amplifier gives another 180°. Total 360°.
15. **Use of RFC?** It passes dc and blocks high frequency ac from going to the supply.
16. **Use of the tungsten lamp in Wien bridge?** To keep the output amplitude constant.
17. **What factors change the frequency of an oscillator?** Supply variation, temperature, load variation.

---

## Unit 4 - Operational Amplifier

### Q1. Define op-amp and draw its circuit diagram.
<img src="images/be/u4_q1_opamp_symbol.png" alt="Op-Amp Symbol" width="380">

*Fig: Op-Amp Symbol*

<img src="images/be/u4_q1_ic741_pin_diagram.png" alt="IC 741 Pin Diagram" width="380">

*Fig: IC 741 Pin Diagram*

1. **Op-amp:** a **direct-coupled, high-gain amplifier** made of one or more differential amplifiers, followed by a level translator and an output stage.
2. It was designed to perform **mathematical operations**: addition, subtraction, multiplication, integration, differentiation.
3. An op-amp is basically a **differential amplifier**: it amplifies the voltage difference between its two inputs, **inverting (−)** and non-inverting (+). It has a differential input, single-ended output.
4. **Symbol:** a triangle with − and + inputs, one output, and supplies $+V_{CC}$, $-V_{EE}$. Open-loop $V_o=A_{OL}(V_+-V_-)$.
5. **IC 741 pins:** 2 inverting input, 3 non-inverting input, 6 output, 7 $+V_{CC}$, 4 $-V_{EE}$, 1 and 5 offset null, 8 NC.

### Q2. Draw the block diagram of operational amplifier and explain each block.
<img src="images/be/u4_q2_opamp_block_diagram.png" alt="Op-Amp Block Diagram" width="380">

*Fig: Op-Amp Block Diagram*

1. **Input stage:** a **dual-input, balanced-output differential amplifier** (inverting and non-inverting inputs). It provides most of the voltage gain and decides the input resistance $R_i$.
2. **Intermediate stage:** another differential amplifier, driven by the input stage: **dual-input, unbalanced-output**.
3. **Level-shifting stage:** because of **direct coupling**, the signal has a non-zero dc level; this stage brings the dc level back to zero volts with respect to ground.
4. **Output stage:** a **complementary output stage**. It increases the voltage swing, raises the current-supplying capability, and keeps the output resistance low.
5. **Signal flow:** input stage → intermediate stage → level shifter → output stage.

### Q3. List the ideal characteristics of an op-amp.
1. **Infinite input resistance**, $R_i=\infty$.
2. **Zero output resistance**, $R_o=0$.
3. **Infinite voltage gain** ($A_V=\infty$) and **infinite bandwidth** ($BW=\infty$).
4. **Infinite CMRR** and **infinite slew rate**.
5. **Zero offset:** $V_o=0$ when $V_1=V_2$.
6. Characteristics **do not drift with temperature**.

### Q4. Explain/define AC and DC characteristics of op-amp.
**DC characteristics:**

1. **Input offset voltage ($V_{io}$):** the small voltage applied between the two input terminals of op-amp to make the output zero ($V_o=0$). It is 2 mV or less, ideal value 0. Cause: slight mismatch of $V_{BE}$ in the input stage. It drifts by 5 to 50 µV/°C.
2. **Output offset voltage:** if $V_1=V_2$ then ideally $V_o=0$. Practically $V_o\ne0$. This voltage, caused by the mismatching of the two input terminals, is called output offset voltage.
3. **Input offset current ($I_{io}$):** the difference between the two bias currents. It is about 10 times smaller than $I_B$.

> $I_{io}=\lvert I_{B1}-I_{B2}\rvert$

4. **Input bias current ($I_B$):** the average of the currents flowing through the inverting and non-inverting terminals.

> $I_B=\dfrac{I_{B1}+I_{B2}}{2}$

5. **Output voltage swing ($V_{omax}$):** the parameter which represents the positive and negative saturation voltages ($+V_{sat}$ to $-V_{sat}$).

**AC characteristics:**

1. **CMRR (Common Mode Rejection Ratio):** ratio of differential gain to common mode gain.

> $CMRR=\dfrac{A_d}{A_{cm}}$

2. **PSRR (Power Supply Rejection Ratio):** ratio of change in input offset voltage to the change in power supply.

> $PSRR=\dfrac{\Delta V_{io}}{\Delta V}$

3. **Slew rate (SR):** maximum rate of change of output voltage per unit time. Unit: V/µs.

> $SR=\dfrac{dV_o}{dt}\Big\vert_{max}$

4. **Gain bandwidth product:** the bandwidth of op-amp when the gain is 1. It is also called unity gain bandwidth.

**Other parameters:**

1. **Differential input impedance:** resistance between the inverting and non-inverting inputs. **Common mode input impedance:** resistance between each input and ground.
2. **Output impedance:** resistance seen from the output terminal.
3. **Common mode input voltage range:** range of voltage which, applied to both inputs, gives no clipping. It is ±10 V for ±15 V supply.
4. **Open loop voltage gain ($A_{OL}$):** gain without any external components. It is up to 2,00,000.

### Q5. Define CMRR, slew rate.
**CMRR:** the ratio of differential voltage gain to the common mode voltage gain. It is the ability of op-amp to reject common mode signals (noise, 50 Hz ripple).

> $CMRR=\dfrac{A_d}{A_{cm}}\qquad CMRR(dB)=20\log_{10}\dfrac{A_d}{A_{cm}}$

Here $A_d=\dfrac{V_o}{V_d}$ and $A_{cm}=\dfrac{V_{ocm}}{V_{cm}}$. Ideal CMRR = ∞, i.e. output is zero for equal inputs.

**Q.** Open loop gain is 100,000 and common mode gain is 0.25. Find CMRR in dB.

**Sol:** $CMRR=\dfrac{100000}{0.25}=400000$

$20\log_{10}(400000)=$ **112 dB**

**Slew rate:** the maximum rate of change of output voltage in response to a step input. Unit: V/µs. It is measured with a unity gain non-inverting connection.

> $SR=\dfrac{\Delta V_{out}}{\Delta t}\qquad \Delta V_{out}=+V_{max}-(-V_{max})$

**Q.** Output goes from −9 V to +9 V in 1 µs. Find the slew rate.

**Sol:** $SR=\dfrac{9-(-9)}{1}=$ **18 V/µs**

**Q.** Output goes from −8 V to +7 V in 0.75 µs.

**Sol:** $SR=\dfrac{7-(-8)}{0.75}=\dfrac{15}{0.75}=$ **20 V/µs**

Highest frequency without distortion: $f_{max}=\dfrac{SR}{2\pi V_m}$. For IC 741, SR = 0.5 V/µs.

### Q6. Draw the inverting, non-inverting and differential amplifier circuits of op-amp in closed-loop configuration. Obtain the closed-loop gain.
<img src="images/be/u4_q6_inverting_amplifier.png" alt="Inverting Amplifier" width="380">

*Fig: Inverting Amplifier*

<img src="images/be/u4_q6_non_inverting_amplifier.png" alt="Non-Inverting Amplifier" width="380">

*Fig: Non-Inverting Amplifier*

<img src="images/be/u4_q6_q7_differential_subtractor.png" alt="Differential Amplifier / Subtractor" width="380">

*Fig: Differential Amplifier / Subtractor*

1. **Inverting:** $V_i$ enters (−) through $R_i$, $R_f$ is from output to (−), and (+) is grounded. By the **virtual short**, $V_-=V_+=0$. KCL: $\frac{0-V_i}{R_i}+\frac{0-V_o}{R_f}=0$, so $A_v=-\frac{R_f}{R_i}$ (output 180° out of phase).
2. **Non-inverting:** $V_i$ goes to (+); $R_1$ is from output to (−) and $R_2$ from (−) to ground. By the virtual short, $V_-=V_i$.
3. KCL at (−): $\frac{V_i-V_o}{R_1}+\frac{V_i-0}{R_2}=0$, so **$A_v=1+\frac{R_1}{R_2}$** (in phase).
4. **Differential (subtractor):** $v_1$ goes through $R_1$ to (−) with $R_2$ feedback; $v_2$ goes through $R_3$ to (+) with $R_4$ to ground. KCL at node 1: $v_0=\left(1+\frac{R_2}{R_1}\right)v-\frac{R_2}{R_1}v_1$.
5. At node 2: $v'=v_2\frac{R_4}{R_3+R_4}$; with $v=v'$: $v_0=\left(1+\frac{R_2}{R_1}\right)\frac{R_4}{R_3+R_4}v_2-\frac{R_2}{R_1}v_1$.
6. **Common-mode rejection** needs $R_1=R_3$ and $R_2=R_4$, giving **$v_0=\frac{R_2}{R_1}(v_2-v_1)$**.
7. With **all resistors equal**, $v_0=v_2-v_1$.

> Inverting: $A_v=-\dfrac{R_f}{R_i}$ $\quad$ Non-inverting: $A_v=1+\dfrac{R_1}{R_2}$

**Q.** $R_i$ = 1 kΩ, $R_f$ = 10 kΩ, $V_i$ = 0.5 V. Find $V_o$ for both amplifiers.

**Sol:** Inverting: $V_o=-\dfrac{10}{1}\times0.5=$ **−5 V**

Non-inverting: $V_o=\left(1+\dfrac{10}{1}\right)\times0.5=$ **5.5 V**

### Q7. Explain with a neat circuit diagram the application of op-amp as adder and subtractor, and obtain the expression.
<img src="images/be/u4_q7_adder.png" alt="Adder (Inverting Summing Amplifier)" width="380">

*Fig: Adder (Inverting Summing Amplifier)*

<img src="images/be/u4_q6_q7_differential_subtractor.png" alt="Differential Amplifier / Subtractor" width="380">

*Fig: Differential Amplifier / Subtractor*

1. **Adder (summing amplifier):** $V_1$, $V_2$ enter (−) through $R_1$, $R_2$; $R_f$ is the feedback; (+) is grounded. By the virtual short, $V_-=0$.
2. KCL at (−): $\frac{0-V_1}{R_1}+\frac{0-V_2}{R_2}+\frac{0-V_0}{R_f}=0$, so **$V_0=-R_f\left(\frac{V_1}{R_1}+\frac{V_2}{R_2}\right)$**.
3. With $R_f=R_1=R_2=R$: **$V_0=-(V_1+V_2)$**. The minus sign means a **180°** phase difference (inverting summer). With $R_f=R/n$ for n inputs it is an averager.
4. **Non-inverting summer:** inputs go to (+) through equal R; the output = average of inputs × $(1+R_f/R_1)$. If $(1+R_f/R_1)=3$ for 3 inputs, $V_o=V_a+V_b+V_c$.
5. **Subtractor:** see Q6 steps 4–7: $v_0=\frac{R_2}{R_1}(v_2-v_1)$ for $R_1=R_3$, $R_2=R_4$; all equal gives $v_0=v_2-v_1$.

> Adder: $V_0=-(V_1+V_2)$ $\quad$ Subtractor: $V_0=V_2-V_1$

### Q8. Sketch the circuit of a summer using op-amp to get $V_o=-(-V_1+2V_2-3V_3)$.
<img src="images/be/u4_q8_summer.png" alt="Two stage summer for Vo = V1 - 2V2 + 3V3" width="380">

*Fig: Two stage summer for Vo = V1 - 2V2 + 3V3*

1. **Required:** $V_o=-(-V_1+2V_2-3V_3)=V_1-2V_2+3V_3$. A single inverting summer gives only negative coefficients, so **two op-amps** are used.
2. **Stage 1 (inverting summer):** $V'=-(V_1+3V_3)$. Choose $R_f=30$ kΩ, $V_1$ through **30 kΩ** (gain 1), $V_3$ through 10 kΩ (gain 3).
3. **Stage 2 (inverting summer):** $R_f=20$ kΩ; $V'$ through **20 kΩ** (gain 1), $V_2$ through 10 kΩ (gain 2).
4. **Output:** $V_o=-(V'+2V_2)=-(-V_1-3V_3+2V_2)=V_1-2V_2+3V_3$.
5. **Check:** coefficient of $V_1$ = (30/30)(20/20) = +1; $V_2$ = −20/10 = −2; $V_3$ = (30/10)(20/20) = +3.
6. **Alternative:** invert $V_1$ and $V_3$ with unity-gain inverters (R = $R_f$ = 10 kΩ), then one inverting summer with $R_f$=30 kΩ and inputs $-V_1$ (30 kΩ), $V_2$ (15 kΩ), $-V_3$ (10 kΩ). This gives $-(-V_1+2V_2-3V_3)$ (3 op-amps).

### Q9. Sketch the circuit of a summer using op-amp to get $V_o=3V_1-2V_2+4V_3$.
<img src="images/be/u4_q9_summer.png" alt="Two stage summer for Vo = 3V1 - 2V2 + 4V3" width="380">

*Fig: Two stage summer for Vo = 3V1 - 2V2 + 4V3*

1. **Plan:** positive terms ($3V_1$, $4V_3$) need two inversions; the negative term ($-2V_2$) needs one. So use **two cascaded inverting summers**.
2. **Stage 1:** $V'=-(3V_1+4V_3)$. Choose $R_f=12$ kΩ, $V_1$ through **4 kΩ** (12/4 = 3), $V_3$ through 3 kΩ (12/3 = 4).
3. **Stage 2:** $R_f=20$ kΩ; $V'$ through **20 kΩ** (gain 1), $V_2$ through 10 kΩ (gain 2).
4. **Output:** $V_o=-(V'+2V_2)=3V_1+4V_3-2V_2$.
5. **Check:** $V_1$: (12/4)(20/20) = +3; $V_2$: −20/10 = −2; $V_3$: (12/3)(20/20) = +4. 

### Q10. With the help of neat circuit diagram, explain the application of op-amp as a differentiator. Derive the output voltage.
<img src="images/be/u4_q10_differentiator.png" alt="Differentiator - Circuit and Waveforms" width="380">

*Fig: Differentiator - Circuit and Waveforms*

1. **Differentiator:** the output is proportional to the **time derivative** of the input. It has a capacitor C from $V_{in}$ to (−) and a resistor R from output to (−); (+) is grounded.
2. The inverting node is at 0 V (virtual ground), so the current through C equals the current through R: $I_1=I_f$, with $I_f=-\frac{V_{out}}{R}$.
3. The charge on C is $Q=CV_{in}$, so $I_1=\frac{dQ}{dt}=C\frac{dV_{in}}{dt}$.
4. Equate: $-\frac{V_{out}}{R}=C\frac{dV_{in}}{dt}$, so **$V_{out}=-RC\frac{dV_{in}}{dt}$**. The minus sign means 180° phase shift (input at the inverting terminal).
5. **Waveforms:** a cosine input gives a sine output; a **square** input gives spikes.
6. **Practical differentiator:** the gain rises with frequency, so it picks up high-frequency noise. A series R with C and a C across $R_f$ are added; works properly for $T\ge R_fC$.

> $V_{out}=-RC\dfrac{dV_{in}}{dt}$

### Q11. With the help of neat circuit diagram, explain the application of op-amp as an integrator. Derive the output voltage.
<img src="images/be/u4_q11_integrator.png" alt="Integrator - Circuit and Waveforms" width="380">

*Fig: Integrator - Circuit and Waveforms*

1. **Integrator:** the output is proportional to the **time integral** of the input. It has a resistor $R_1$ from $V_{in}$ to (−) and a capacitor C from output to (−); (+) is grounded.
2. KCL at node $V_2$: $I_1=I_f$, i.e. $\frac{V_{in}-V_2}{R_1}=C\frac{d}{dt}(V_2-V_o)$.
3. With $V_1=V_2=0$ (virtual ground): $\frac{V_{in}}{R_1}=-C\frac{dV_o}{dt}$.
4. Integrate from 0 to t: **$V_o=-\frac{1}{R_1C}\int_0^tV_{in}\,dt+C$** (C = initial output voltage).
5. The output is ∝ the **negative integral** of the input and inversely ∝ the **time constant RC**. A sine input gives a cosine output; a square input gives a triangular output.
6. For accurate integration the input period must satisfy **$T\ge RC$**.

> $V_o=-\dfrac{1}{RC}\displaystyle\int_0^tV_{in}\,dt$

### Q12. Explain the working of precision rectifier with the help of neat sketch.
**Def:** a precision rectifier (**super diode**) is a rectifier using op-amp and diode which can rectify very small ac signals, even below the diode drop of 0.7 V.

**Need:** a normal diode needs about 0.7 V to conduct, so signals in mV are not rectified. The op-amp compensates the diode drop, because the diode is inside the feedback loop.

**1. Half wave precision rectifier:**

<img src="images/be/u4_q12_precision_hw.png" alt="Half wave precision rectifier" width="380">

*Fig: Half wave precision rectifier*

1. **Positive half cycle:** op-amp output is positive, diode D is forward biased and the feedback path is closed. So the output follows the input exactly, $V_o=V_{in}$ (no 0.7 V loss).
2. **Negative half cycle:** op-amp output is negative, D is reverse biased and the loop is open. So $V_o=0$.
3. Only the positive halves appear at the output.

**2. Full wave precision rectifier:** uses two op-amps and diodes.

<img src="images/be/u4_q12_precision_fw.png" alt="Full wave precision rectifier" width="380">

*Fig: Full wave precision rectifier*

1. **Positive half cycle:** $D_2$ conducts and first op-amp gives $V'=-V_{in}$. Second op-amp gives $V_o=-(V_{in}+2V')=-(V_{in}-2V_{in})=+V_{in}$
2. **Negative half cycle:** $D_1$ conducts and $V'=0$. So $V_o=-V_{in}$, which is positive.
3. Both halves become positive.

> $V_o=\lvert V_{in}\rvert$

| | Half wave | Full wave |
|---|---|---|
| Output | Only one half | Both halves positive |
| Efficiency | Low | High |
| Circuit | Simple (1 op-amp) | Complex (2 op-amps) |
| Output smoothness | Less | More |

**Applications:** ac voltmeters, peak detectors, signal demodulation, audio processing, medical instruments (ECG).

### Q13. Explain the operation of Schmitt trigger using op-amp with the help of neat sketch.
<img src="images/be/u4_q13_schmitt_trigger_circuit.png" alt="Schmitt Trigger (Inverting) - Circuit" width="380">

*Fig: Schmitt Trigger (Inverting) - Circuit*

<img src="images/be/u4_q13_hysteresis_curve.png" alt="Schmitt Trigger - Hysteresis (Transfer) Curve" width="380">

*Fig: Schmitt Trigger - Hysteresis (Transfer) Curve*

**Def:** Schmitt trigger is a **comparator with hysteresis**. It applies positive feedback to the non-inverting input and converts a noisy or slow input into a clean square wave.

**Inverting Schmitt trigger:** $V_{in}$ is given to (−). $R_1$ is from (+) to ground and $R_2$ from output to (+).

KCL at (+): $\dfrac{V}{R_1}+\dfrac{V-V_{out}}{R_2}=0$

$V=\dfrac{R_1}{R_1+R_2}V_{out}$

The output is either $+V_{sat}$ or $-V_{sat}$, so there are two threshold voltages:

> $V_{UT}=\dfrac{R_1}{R_1+R_2}(+V_{sat})\qquad V_{LT}=\dfrac{R_1}{R_1+R_2}(-V_{sat})$

> $V_H=V_{UT}-V_{LT}=\dfrac{2R_1V_{sat}}{R_1+R_2}$

**Operation:**

1. When $V_{in}>V_{UT}$ the output goes LOW ($-V_{sat}$).
2. When $V_{LT}<V_{in}<V_{UT}$ the output remains in the previous state.
3. When $V_{in}<V_{LT}$ the output goes HIGH ($+V_{sat}$).

**Non-inverting Schmitt trigger:** input is given to (+) terminal. Action is opposite: output becomes HIGH when $V_{in}$ crosses $V_{UT}$ and LOW when it crosses $V_{LT}$.

<img src="images/be/u4_schmitt_noninv.png" alt="Non-inverting Schmitt trigger" width="300">

*Fig: Non-inverting Schmitt trigger*

**Characteristics:** hysteresis, noise rejection, bistable operation (two stable states).

| Comparator | Schmitt trigger |
|---|---|
| No feedback (open loop) | Positive feedback |
| Upper and lower trigger levels are same | Two different trigger levels |
| Output between $+V_{sat}$ and $-V_{sat}$ | Output between HIGH and LOW |
| Hysteresis is zero | $V_H=V_{UT}-V_{LT}$, not zero |
| Zero crossing, window detector | Converts noisy signal to square wave |

**Advantages:** noise immunity, edge detection, thresholds set by resistor ratio, clean square output.

**Disadvantages:** more components, slower response, thresholds drift with temperature, more power.

**Applications:** wave shaping (sine to square), noise removal, switch debouncing, square wave generator (with RC), pulse shaping, level detector, zero crossing detector, analog to digital interface.

**Q.** $R_1$ = 10 kΩ, $R_2$ = 90 kΩ, $V_{sat}$ = ±15 V. Find $V_{UT}$, $V_{LT}$ and $V_H$.

**Sol:** $V_{UT}=\dfrac{10}{100}\times15=$ **+1.5 V**, $V_{LT}=$ **−1.5 V**

$V_H=1.5-(-1.5)=$ **3 V**

### Q14. List the applications of op-amp and explain any two applications. Derive the necessary equations.
1. **Applications:** **voltage follower, inverting amplifier, non-inverting amplifier, difference amplifier, log/antilog amplifier, current-to-voltage converter, precision rectifier, integrator, differentiator, active filter, comparator, Schmitt trigger, adder**.
2. **Application 1 - Inverting summer:** inputs $V_a$, $V_b$, $V_c$ through $R_a$, $R_b$, $R_c$ to (−), with $R_f$ feedback.
3. KCL at the virtual ground gives **$V_o=-\left(\frac{R_f}{R_a}V_a+\frac{R_f}{R_b}V_b+\frac{R_f}{R_c}V_c\right)$**; with all equal to R, $V_o=-(V_a+V_b+V_c)$ (summing, scaling or averaging amplifier).
4. **Application 2 - Integrator:** R input, C feedback; $\frac{V_{in}}{R}=-C\frac{dV_o}{dt}$, so **$V_o=-\frac{1}{RC}\int V_{in}dt$** (square → triangle).
5. Both derivations use the ideal op-amp: **virtual short** ($V_-=V_+$) and **zero input current**.

### Voltage follower and comparator

<img src="images/be/u4_follower_comparator.png" alt="Voltage follower and comparator" width="380">

*Fig: Voltage follower and comparator*

**Definition:** A voltage follower is an op-amp circuit whose output follows the input with unity gain; a comparator is an op-amp circuit that compares an input voltage with a reference voltage and gives a saturated high or low output.

1. **Voltage follower (unity gain buffer):** output is joined directly to (−), so $V_o=V_{in}$ and $A_v=1$. It has high $R_i$ and low $R_o$, used for impedance matching.
2. **Comparator:** op-amp in open loop. If $V_{in}>V_{ref}$ the output is $+V_{sat}$, otherwise $-V_{sat}$.
3. **Virtual short:** since $A_{OL}=\infty$, $V_+-V_-=V_o/A_{OL}=0$, so $V_-=V_+$. If (+) is grounded, (−) is also at 0 V, this is called **virtual ground**.
4. **Why open loop op-amp is not used as amplifier:** the gain is very high, so even small noise drives the output to saturation.

| | Ideal | IC 741 |
|---|---|---|
| Open loop gain | ∞ | $2\times10^5$ |
| Input resistance | ∞ | 2 MΩ |
| Output resistance | 0 | 75 Ω |
| CMRR | ∞ | 90 dB |
| Slew rate | ∞ | 0.5 V/µs |
| Unity gain bandwidth | ∞ | 1 MHz |

### Formulas

1. Inverting: $A_v=-\frac{R_f}{R_i}$
2. Non-inverting: $A_v=1+\frac{R_1}{R_2}$ ($R_1$ = feedback resistor)
3. Difference amplifier: $v_0=\frac{R_2}{R_1}(v_2-v_1)$
4. Adder: $V_0=-R_f\left(\frac{V_1}{R_1}+\frac{V_2}{R_2}\right)$
5. Integrator: $V_o=-\frac{1}{RC}\int V_{in}dt$
6. Differentiator: $V_o=-RC\frac{dV_{in}}{dt}$
7. Schmitt: $V_{UT},V_{LT}=\pm\frac{R_1}{R_1+R_2}V_{sat}$, $V_H=\frac{2R_1V_{sat}}{R_1+R_2}$
8. $CMRR=\frac{A_d}{A_{cm}}$, $PSRR=\frac{\Delta V_{io}}{\Delta V}$, $SR=\frac{\Delta V_o}{\Delta t}$
9. $I_B=\frac{I_{B1}+I_{B2}}{2}$, $I_{io}=\lvert I_{B1}-I_{B2}\rvert$

### 2 mark questions

1. **Define op-amp.** A direct coupled high gain amplifier with one or more differential amplifiers, followed by a level translator and output stage.
2. **Why it is called operational amplifier?** It performs mathematical operations like addition, subtraction, integration, differentiation.
3. **What is virtual short?** In an ideal op-amp $V_-=V_+$ and no current enters the inputs.
4. **Define input offset voltage.** The small voltage applied between the inputs to make $V_o=0$.
5. **Define output offset voltage.** The output voltage present when both inputs are equal ($V_1=V_2$).
6. **Define input bias current.** Average of the two input currents, $I_B=\frac{I_{B1}+I_{B2}}{2}$
7. **Define input offset current.** Difference of the two input currents, $I_{io}=\lvert I_{B1}-I_{B2}\rvert$
8. **Define output voltage swing.** The range of output between $+V_{sat}$ and $-V_{sat}$.
9. **Define PSRR.** Ratio of change in input offset voltage to change in supply voltage.
10. **Define gain bandwidth product.** The bandwidth of op-amp when the gain is 1 (unity gain bandwidth).
11. **Use of level shifter?** To bring the dc level to zero volts with respect to ground.
12. **What is hysteresis?** $V_H=V_{UT}-V_{LT}$. It gives noise immunity.
13. **What is a precision rectifier?** Op-amp + diode, it rectifies signals below 0.7 V.
14. **What is an integrator output for a square wave?** Triangular wave. For a sine wave it is cosine.
15. **What is a differentiator output for a square wave?** Spikes. For a cosine wave it is sine.
16. **What is an averaging amplifier?** An adder with $R_f=R/n$.
17. **Full forms:** CMRR - Common Mode Rejection Ratio, PSRR - Power Supply Rejection Ratio, SR - Slew Rate, UTP/LTP - Upper/Lower Threshold (Trip) Point.

---

## Unit 5 - Data Acquisition Systems and Data Converters

### Q1. Define transducer.
<img src="images/be/u5_q1_transducer_block.png" alt="Transducer - Block Diagram" width="380">

*Fig: Transducer - Block Diagram*

1. An **electrical transducer** is a device that converts a **physical quantity** (pressure, level, temperature, displacement, …) into a proportional electrical quantity (voltage or current).
2. Its output is electrical and **equivalent to the measured quantity**.
3. **Two main parts:** the **sensing element (sensor)**, which gives a measurable response to a physical change, and the transduction element, which converts the sensor output into electrical form.
4. Sometimes one element does both, e.g. a **thermocouple** (heat at the junction of two dissimilar metals → voltage).
5. A transducer is more than a sensor: it is a **sensor plus signal conditioning**, and its output is always meaningful.

### Q2. Explain classification of transducers.
<img src="images/be/u5_q2_transducer_classification.png" alt="Classification of Transducers" width="380">

*Fig: Classification of Transducers*

1. **By principle of transduction:** **resistive, inductive, capacitive**, depending on whether the input is converted into a change of R, L or C.
2. **Primary and secondary:** a **primary** transducer (mechanical device) changes the physical input into a mechanical signal; a secondary transducer converts that mechanical signal into an electrical signal.
3. **Active and passive:** **passive** needs an external power supply (R, L, C transducers); active is self-generating (piezoelectric crystal, photovoltaic cell, tacho-generator, thermocouple).
4. **Analog and digital:** **analog** gives a continuous output (strain gauge, LVDT, thermocouple, thermistor); digital gives a digital/pulse output.
5. **Transducer and inverse transducer:** a transducer converts **non-electrical → electrical**; an inverse transducer converts electrical → physical quantity.

### Q3. Define gauge factor.
1. The **gauge factor G** describes the **sensitivity** of a strain gauge.
2. **Definition:** the **unit change in resistance per unit change in length**.
3. **Formula:** $G=\frac{\Delta R/R}{\Delta l/l}=\frac{\Delta R/R}{S}$, where strain $S=\frac{\Delta l}{l}$.
4. When a wire is stretched from l to l + Δl, its R rises from R to R + ΔR, because of the change in **length, area and resistivity** (**piezo-resistive effect**).
5. G = 2 for metal wire gauges and 100 to 200 for semiconductor gauges. Higher G means more sensitive.

> $G=\dfrac{\Delta R/R}{\Delta l/l}$

Also $G=1+2\mu+\dfrac{\Delta\rho/\rho}{\Delta l/l}$, where µ = Poisson's ratio and ρ = resistivity (since $R=\rho l/A$).

**Q.** A 120 Ω strain gauge with G = 2 has a strain of $1000\times10^{-6}$. Find ΔR.

**Sol:** $\Delta R=G\times S\times R=2\times1000\times10^{-6}\times120$

**∴ ΔR = 0.24 Ω**

### Q4. What are the types of strain gauges?
1. **Wire strain gauges**, divided into **unbonded** and bonded.
2. **Unbonded:** a resistance wire is **stretched between two frames** (insulated rigid pins). Force causes relative motion of the frames, strain and a change in R.
3. **Bonded wire:** a grid of fine wire (~25 µm) is **cemented to a base** (thin paper or Bakelite) and bonded to the structure with adhesive.
4. **Foil strain gauges:** a bonded type made of thin **metal foil** on a paper or plastic backing.
5. **Semiconductor strain gauges** (use the **piezo-resistive** effect). Rosettes combine two or more gauge elements to measure strain in several directions.

### Q5. What are the advantages of flash type ADC?
1. **Fastest type of ADC:** conversion happens **simultaneously** in a set of comparators, hence "flash". Typical conversion time is 100 ns or less.
2. **Simple construction**, easy to design.
3. Conversion is done in one step; no clock or counting sequence is needed.
4. **Disadvantage:** not suitable for a large number of bits; it needs **$2^n-1$ comparators**.
5. The comparator count **doubles for each added bit**, so it becomes bulky and expensive.

### Q6. What is resolution and step size?
**Resolution:** the smallest increment of output that the converter can produce. It is given by the number of bits n.

> $Resolution=\dfrac{V_{Ref}}{2^n-1}$

**Step size:** the change in analog voltage for a change of 1 LSB, i.e. the gap between two adjacent output levels. (Many books write it as $\frac{V_{FS}}{2^n}$.)

More bits give finer resolution. A 3-bit converter has 7 steps.

**Q.** Find the resolution of (i) 4-bit DAC with $V_{Ref}$ = 15 V (ii) 8-bit DAC with $V_{Ref}$ = 10 V.

**Sol:** (i) $\dfrac{15}{2^4-1}=\dfrac{15}{15}=$ **1 V**

(ii) $\dfrac{10}{2^8-1}=\dfrac{10}{255}=$ **39.2 mV**

### Q7. Explain construction and working of LVDT.
<img src="images/be/u5_q7_lvdt.png" alt="LVDT - Construction and Output vs Displacement" width="380">

*Fig: LVDT - Construction and Output vs Displacement*

1. **LVDT (Linear Variable Differential Transformer):** the most widely used **inductive transducer**; it converts linear motion into an electrical signal. The output is the difference of two secondary voltages.
2. **Construction:** one **primary** and two secondary windings (equal turns, one on each side of the primary) on a hollow cylindrical former. A movable soft-iron core (high permeability) is attached to the object being measured. The secondaries are in series opposition. A stainless-steel housing gives shielding.
3. **Principle (mutual inductance):** AC on the primary induces $e_1$ in $S_1$ and $e_2$ in $S_2$; the output is **$e_{out}=e_1-e_2$**.
4. **Null position:** equal flux linkage, so $e_1=e_2$ and $e_{out}=0$. **Core moved up (towards $S_1$):** $e_1>e_2$, so $e_{out}$ is positive. Core moved down: $e_2>e_1$, so $e_{out}$ is negative.
5. The output varies **linearly** with core displacement; the magnitude gives the **amount** of motion and the sign gives the direction.
6. **Advantages:** high range (**1.25–250 mm**), no frictional loss, high sensitivity (~40 V/mm), low hysteresis, low power (~1 W). Disadvantages: sensitive to stray magnetic fields, affected by vibration and temperature.

### Q8. Explain how thermocouple is used for temperature measurement.
<img src="images/be/u5_q8_thermocouple.png" alt="Thermocouple Circuit" width="380">

*Fig: Thermocouple Circuit*

1. **Thermocouple:** a junction of **two dissimilar metals (or semiconductors)** that produces a small voltage (mV range), about 50 µV/°C. It is an active transducer.
2. **Circuit:** **two junctions**, each made by welding the two metals: a sensing (hot) junction and a reference (cold) junction kept at a fixed temperature, usually 0 °C.
3. The **output voltage depends on the temperature of the sensing junction** relative to the reference. This is called **Seebeck effect**.
4. The output is only about 50 µV/°C, so it is **amplified** for calibration and measurement. **Types:** iron-constantan (up to 760 °C), chromel-alumel (up to 1370 °C).
5. **Advantages:** cheaper than other temperature sensors, **fast response**, wide range. Disadvantages: low accuracy, recalibration is difficult.

**Q.** A thermocouple gives 50 µV/°C. Find the output at 100 °C with reference junction at 0 °C.

**Sol:** $V=50\times10^{-6}\times100=$ **5 mV**

### Q9. Explain the operation of R-2R ladder DAC.
<img src="images/be/u5_q9_r2r_ladder_dac.png" alt="3-bit R-2R Ladder DAC" width="380">

*Fig: 3-bit R-2R Ladder DAC*

1. **R-2R ladder DAC:** produces an analog output almost equal to the digital input, using an **R-2R ladder** in an inverting adder circuit.
2. **3-bit input $b_2b_1b_0$** ($b_2$ = MSB, $b_0$ = LSB). Each switch connects to **ground** for bit 0 and to $-V_R$ for bit 1.
3. By **Thevenin's theorem and superposition**, each bit contributes a binary-weighted voltage: $b_2$ → $V_R/2$, $b_1$ → $V_R/4$, $b_0$ → $V_R/8$.
4. **Output:** **$V_0=V_R\left[\frac{b_2}{2^1}+\frac{b_1}{2^2}+\frac{b_0}{2^3}\right]$**; e.g. 101 → $V_R(1/2+1/8)=0.625V_R$. 
5. **Advantages:** only **two resistor values (R and 2R)**, so accurate resistors are easy to choose; more bits just need more R-2R sections. (R is typically 2.5–10 kΩ.)

> $V_0=V_R\left[\dfrac{b_2}{2}+\dfrac{b_1}{4}+\dfrac{b_0}{8}\right]$

| $b_2$ | $b_1$ | $b_0$ | $V_0$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | $V_R/8$ |
| 0 | 1 | 0 | $2V_R/8$ |
| 0 | 1 | 1 | $3V_R/8$ |
| 1 | 0 | 0 | $4V_R/8$ |
| 1 | 0 | 1 | $5V_R/8$ |
| 1 | 1 | 0 | $6V_R/8$ |
| 1 | 1 | 1 | $7V_R/8$ |

**Q.** Find the output of a 4-bit R-2R DAC for 1011 if $V_R$ = 10 V.

**Sol:** $V_0=10\left[\dfrac12+0+\dfrac18+\dfrac1{16}\right]=10\times\dfrac{11}{16}$

**∴ $V_0$ = 6.875 V**

### Q10. Write about successive approximation method ADC.
<img src="images/be/u5_q10_sar_adc.png" alt="Successive Approximation ADC" width="380">

*Fig: Successive Approximation ADC*

1. **Principle:** the unknown analog input is approximated against an n-bit digital value **one bit at a time, starting with the MSB**, halving the range at each step. It is the most widely used ADC; conversion time is constant and ∝ number of bits.
2. **Blocks:** **successive approximation register (SAR)**, n-bit DAC and comparator. The DAC output $V_D$ goes to the comparator's (+) input and the unknown $V_A$ to the other input; the comparator output drives the SAR logic.
3. **Steps:** on start, the SAR sets **MSB = 1** and the others 0 (trial code 1000). If $V_A>V_D$ the bit is kept, otherwise it is reset to 0. The next bit is then set to 1 and compared.
4. **Example (4-bit, $V_A$ = 11 V):** 1000 (8 V) keep → 1100 (12 V) reset → 1010 (10 V) keep → **1011 (11 V)** = $V_A$, so conversion stops.
5. **Advantages:** small, **constant conversion time** independent of $V_A$; faster than counter type; good speed/power; compact and cheap compared with flash. Disadvantages: complex circuit; slower than flash. Use: data acquisition at > 10 kHz sampling.

| Trial code | $V_D$ | Compare with 11 V | Bit |
|---|---|---|---|
| 1000 | 8 V | $V_A>V_D$ | keep 1 |
| 1100 | 12 V | $V_A<V_D$ | reset to 0 |
| 1010 | 10 V | $V_A>V_D$ | keep 1 |
| 1011 | 11 V | $V_A=V_D$ | keep 1 |

**∴ Digital output = 1011**

### Q11. Explain flash type ADC.
<img src="images/be/u5_q11_flash_adc.png" alt="2-bit Flash ADC" width="380">

*Fig: 2-bit Flash ADC*

1. **Principle:** **compares the analog input with a set of reference voltages** at the same time. It is also called a parallel ADC. An n-bit output needs $2^n-1$ comparators.
2. **2-bit circuit:** **3 op-amp comparators**. $V_A$ goes to all non-inverting inputs; the inverting inputs get V/4, 2V/4, 3V/4 from a resistive divider on +V.
3. A comparator gives **logic 1** (positive saturation) when $V_A$ exceeds its reference, else 0. E.g. $V_A<V/4$ → $C_1C_2C_3=000$ → coding circuit/**encoder** → $B_1B_0=00$.
4. **3-bit example (0–10 V):** 7 comparators; $V_A$ = 5 V gives comparator outputs 1111000, which the encoder turns into **100**.
5. **Advantages:** **fastest** (≤ 100 ns), simple. Disadvantages: not suitable for many bits; comparators double per added bit.

| Input $V_A$ | $C_1$ | $C_2$ | $C_3$ | $B_1$ | $B_0$ |
|---|---|---|---|---|---|
| 0 to V/4 | 0 | 0 | 0 | 0 | 0 |
| V/4 to 2V/4 | 1 | 0 | 0 | 0 | 1 |
| 2V/4 to 3V/4 | 1 | 1 | 0 | 1 | 0 |
| 3V/4 to V | 1 | 1 | 1 | 1 | 1 |

> $\text{No. of comparators}=2^n-1$

**3-bit flash ADC (0 to 10 V):**

| Input (V) | Comparators on | Output |
|---|---|---|
| 0 to 0.625 | 0 | 000 |
| 0.625 to 1.875 | 1 | 001 |
| 1.875 to 3.125 | 2 | 010 |
| 3.125 to 4.375 | 3 | 011 |
| 4.375 to 5.625 | 4 | 100 |
| 5.625 to 6.875 | 5 | 101 |
| 6.875 to 8.125 | 6 | 110 |
| 8.125 to 10 | 7 | 111 |

### Q12. Explain the construction and operation of strain gauge.
<img src="images/be/u5_q12_strain_gauge.png" alt="Strain Gauge - Unbonded and Bonded Types" width="380">

*Fig: Strain Gauge - Unbonded and Bonded Types*

1. **Principle:** when a metal conductor is **stretched or compressed**, its resistance changes because of changes in length, cross-section and resistivity (piezo-resistive effect). It is a passive transducer; sensitivity is given by the gauge factor $G=\frac{\Delta R/R}{\Delta l/l}$.
2. **Unbonded gauge:** **four equal resistance wires** on a platform, moved by a force rod. Under force, elements A and D lengthen and B and C shorten.
3. The four wires form a **Wheatstone bridge** (balanced when $R_AR_C=R_BR_D$). The force unbalances the bridge and gives an output voltage **∝ pressure/force**.
4. **Bonded wire gauge:** a grid of fine wire (~25 µm) **cemented** to a thin paper or Bakelite base and covered for protection. The base is bonded to the structure with adhesive, which transfers the strain well to the wires.
5. **Applications:** residual stress, vibration, torque, bending/deflection, compression/tension and strain measurement.

### Q13. Write the block diagram of instrumentation system.
<img src="images/be/u5_q13_instrumentation_block.png" alt="Instrumentation System - Block Diagram" width="380">

*Fig: Instrumentation System - Block Diagram*

1. **Instrumentation system:** instruments used to **record, monitor, indicate and control** physical parameters (pressure, temperature, …).
2. **Primary sensing element (sensor):** a transducer senses the physical quantity and converts it into an analog signal. **Variable conversion element:** converts it into a suitable form without changing the information (secondary transducer).
3. **Variable manipulation element:** **changes the numerical value** (amplifies/attenuates) to bring the signal into a suitable range.
4. **Data transmission element:** carries data to a distant place, e.g. a furnace, by **pneumatic pipe, electrical cable or radio link**. With a radio link the system is a telemetry system.
5. **Data presentation / controlling element:** **indicating, recording or controlling**; the output may also go to a controller.

### Q14. What are the types of analog to digital converters (ADC)?
1. **Flash (parallel) ADC:** $2^n-1$ comparators work simultaneously; the **fastest**.
2. **Successive approximation ADC:** SAR + DAC + comparator, bit by bit from the MSB; **constant conversion time**; most widely used.
3. **Counter type (digital ramp) ADC:** a counter drives a DAC until $V_D$ reaches $V_A$; conversion time depends on $V_A$; slower than SAR.
4. **Continuous (tracking) type ADC:** an up/down counter follows the input continuously.
5. **Dual-slope (integrating) ADC:** high accuracy and noise rejection, but slow (used in digital voltmeters).

| | Flash | SAR | Counter type |
|---|---|---|---|
| Speed | Fastest | Medium | Slow |
| Conversion time | 1 step | n clocks | up to $2^n$ clocks |
| Comparators | $2^n-1$ | 1 | 1 |
| Cost | High | Medium | Low |

### Q15. Define (or differentiate) active and passive transducers with examples.
| Active transducer | Passive transducer |
|---|---|
| Does not need an external power source | Needs external power supply |
| Self-generating: develops its own voltage/current | Also called externally powered |
| Output comes directly from the physical input | Output is a change in R, L or C, read by an excitation circuit |
| e.g. thermocouple, piezoelectric crystal, photovoltaic cell, tacho-generator | e.g. strain gauge (resistive), LVDT (inductive), capacitive transducers, thermistor |

---

### Electronic instrumentation system

**Definition:** An electronic instrumentation system measures a physical quantity (temperature, pressure, displacement) by converting it into an electrical signal, processing it and displaying or recording it.

1. **Input unit (transducer):** converts the measured quantity into an electrical signal.
2. **Signal conditioning unit:** amplifies, filters and modifies the weak signal (amplifiers, filters, ADC).
3. **Output unit:** indicates or stores the result (meter, CRO, chart recorder, computer).

| Sensor | Transducer |
|---|---|
| Only senses the physical change | Senses and converts it into electrical form |
| Output may not be directly useful | Output is always meaningful |
| Part of a transducer | Sensor + signal conditioning |

| Resistive | Inductive | Capacitive |
|---|---|---|
| Change in R | Change in L | Change in C |
| Strain gauge, thermistor | LVDT | Capacitive pressure sensor |

| ADC | DAC |
|---|---|
| Converts analog to digital | Converts digital to analog |
| Flash, SAR, counter type | R-2R ladder, weighted resistor |
| Uses comparators | Uses op-amp adder |

**Limitations of LVDT:** large displacement is needed for high output, must be shielded from magnetic fields, affected by vibration and temperature.

### Formulas

1. Gauge factor: $G=\frac{\Delta R/R}{\Delta l/l}$, strain $S=\frac{\Delta l}{l}$
2. LVDT: $e_{out}=e_1-e_2$
3. Thermocouple: about 50 µV/°C
4. R-2R DAC: $V_0=V_R\left[\frac{b_2}{2}+\frac{b_1}{4}+\frac{b_0}{8}\right]$
5. Resolution $=\frac{V_{Ref}}{2^n-1}$
6. Flash ADC: $2^n-1$ comparators. SAR ADC: n clock pulses.

### 2 mark questions

1. **Full form of LVDT?** Linear Variable Differential Transformer.
2. **What is sensor? What is transduction element?** Sensor gives a measurable response to a physical change. Transduction element converts it into electrical form.
3. **What is primary and secondary transducer?** Primary changes the physical quantity to a mechanical signal. Secondary changes the mechanical signal to electrical.
4. **What is an inverse transducer?** It converts an electrical quantity into a physical quantity.
5. **Applications of strain gauge?** Residual stress, vibration, torque, bending and deflection, compression and tension.
6. **What is piezo-resistive effect?** Change in resistivity of a conductor when it is strained.
7. **What is a rosette?** Combination of two or more strain gauges to measure strain in more than one direction.
8. **Null position of LVDT?** Core at the centre, $e_1=e_2$, so $e_{out}=0$.
9. **Why LVDT secondaries are in series opposition?** To get the difference output $e_1-e_2$, which gives both amount and direction of motion.
10. **What is Seebeck effect?** When two dissimilar metals are joined and the junctions are at different temperatures, an emf is produced.
11. **What is a telemetry system?** Instrumentation system which uses a radio link for data transmission.
12. **Advantage of R-2R ladder DAC?** Only two resistor values R and 2R are needed.
13. **How many comparators for 2-bit, 3-bit and 4-bit flash ADC?** 3, 7, 15 ($2^n-1$).
14. **Full form of SAR, MSB, LSB, ADC, DAC?** Successive Approximation Register, Most Significant Bit, Least Significant Bit, Analog to Digital Converter, Digital to Analog Converter.
15. **Why SAR ADC is popular?** Conversion time is constant and small, and it does not depend on the input.
16. **What is a data acquisition system?** A system which collects physical data using transducers, conditions it and converts it into digital form for display or storage.

---

## Logic gates (extra)

1. **Basic gates:** AND $AB$, OR $A+B$, NOT $\bar A$
2. NAND $\overline{AB}$, NOR $\overline{A+B}$, XOR $A\oplus B$
3. **Universal gates:** NAND and NOR, because all other gates can be made from them. NOT = inputs tied together, AND = NAND + NOT, OR = inverted inputs to NAND.

**Half adder:** $S=A\oplus B$, $C=AB$

**Full adder:** $S=A\oplus B\oplus C_{in}$, $C_{out}=AB+C_{in}(A\oplus B)$. It is made from two half adders and an OR gate.

| A | B | Sum | Carry |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

---

## Important questions

**Unit 3:** negative feedback and gain, positive feedback and gain, advantages of negative feedback, positive vs negative, classify and compare topologies, topology diagrams, amplifier vs oscillator, Barkhausen criterion, Colpitts, RC phase shift, crystal, Hartley, Wien bridge, crystal equivalent circuit, types of feedback, gain of voltage series, $R_i$ and $R_o$ of all four types, bandwidth proof.

**Unit 4:** op-amp definition, block diagram, ideal characteristics, AC and DC characteristics, CMRR and slew rate, inverting / non-inverting / differential amplifier, adder and subtractor, summer $-(-V_1+2V_2-3V_3)$, summer $3V_1-2V_2+4V_3$, differentiator, integrator, precision rectifier, Schmitt trigger, applications.

**Unit 5:** transducer, classification, gauge factor, types of strain gauges, advantages of flash ADC, resolution and step size, LVDT, thermocouple, R-2R DAC, SAR ADC, flash ADC, strain gauge, instrumentation block diagram, types of ADC, active vs passive.

**Unit 1:** V-I characteristics, static and dynamic resistance, diode current problem, diode applications, HWR, FWR derivations, centre tap, bridge, HWR vs FWR, advantages and disadvantages, capacitor filter, Zener vs avalanche, breakdown mechanisms, Zener regulator, rectifier vs regulator, CRT, CRO block diagram, CRO applications.

**Unit 2:** justify the name transistor, β = 49 problem, α = 0.98 problem, CE characteristics, CE amplifier, compare CE CB CC, CB characteristics, CC characteristics, current controlled, modes, active region biasing, relation between α β γ, PNP construction, CE hybrid analysis, JFET, BJT vs FET.
