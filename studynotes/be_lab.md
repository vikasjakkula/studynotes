# Basic Electronics Lab - External Exam Notes

Writing order for every experiment: 1. Aim 2. Components 3. Equipment 4. Specifications 5. Theory 6. Circuit diagram and pin configuration 7. Procedure 8. Tabular column 9. Expected graphs and calculations 10. Precautions 11. Result.

## Exp 2 - V-I characteristics of Silicon and Germanium diodes

#### 1. Aim

1. To plot the V-I characteristics of Silicon and Germanium P-N junction diodes.
2. To find the cut-in voltage of Silicon and Germanium diodes.
3. To find the static and dynamic resistances in forward and reverse bias.

#### 2. Components

| Name | Quantity |
|---|---|
| Diode 1N4007 (Si) | 1 |
| Diode DR-25 (Ge) | 1 |
| Resistor 1 kΩ | 1 |

#### 3. Equipment

| Name | Range | Quantity |
|---|---|---|
| Breadboard | - | 1 |
| Regulated power supply | 0-30 V | 1 |
| Digital ammeter | 0-200 µA / 200 mA | 1 |
| Digital voltmeter | 0-20 V | 1 |
| Connecting wires | - | as required |

#### 4. Specifications

| Silicon diode 1N4007 | Germanium diode DR-25 |
|---|---|
| Max forward current = 1 A | Max forward current = 250 mA |
| Max reverse current = 5 µA | Max reverse current = 200 µA |
| Max forward voltage = 0.8 V | Max forward voltage = 1 V |
| Max reverse voltage = 1000 V | Max reverse voltage = 25 V |
| Max power dissipation = 30 mW | Max power dissipation = 250 mW |
| Temperature = −65 to 200 °C | Temperature = −55 to 75 °C |

#### 5. Theory

1. A P-N diode is formed by adding pentavalent (donor) impurity on one side and trivalent (acceptor) impurity on the other side of a pure semiconductor.
2. At the junction a **depletion region** forms, which gives a potential barrier.
3. **Cut-in voltage:** the voltage at which the diode starts conducting heavily. Si = 0.7 V, Ge = 0.3 V.
4. **Forward bias:** P-side to +ve and N-side to −ve. The barrier reduces and a large current flows. The diode acts like a closed switch.
5. **Reverse bias:** P-side to −ve and N-side to +ve. The barrier increases and only a small **reverse saturation current** flows. The diode acts like an open switch.
6. Ge diode has a **smaller cut-in voltage** and a **larger reverse current** than Si diode.
7. Diode current equation:

> $I=I_0\left(e^{V/\eta V_T}-1\right)$

where $I_0$ = reverse saturation current, $V_T=kT/q\approx26$ mV at room temperature, η = 1 for Ge and 2 for Si.

#### 6. Circuit diagram

<img src="images/be_lab/e2_fb.png" alt="Forward bias circuit" width="380">

*Fig: Forward bias condition*

<img src="images/be_lab/e2_rb.png" alt="Reverse bias circuit" width="380">

*Fig: Reverse bias condition*

#### 7. Procedure

**Forward bias:**

1. Connect the circuit as shown in the forward bias figure.
2. Vary the supply so that the voltage across the Si diode varies from 0 to 0.6 V in steps of 0.1 V, and from 0.6 to 0.75 V in steps of 0.05 V.
3. Note the forward current $I_f$ in each step.
4. Repeat for the Ge diode, varying the voltage in steps of 0.05 V from 0.1 to 0.3 V.

**Reverse bias:**

1. Connect the diode in reverse bias as shown.
2. Vary the voltage across the diode from 0 to 10 V in steps of 1 V and note the reverse current $I_r$.
3. Repeat for the Ge diode.
4. Plot $V$ against $I$ for forward and reverse bias for both diodes, and find the resistances.

#### 8. Tabular column

**Forward bias (Si and Ge separately):**

| S. No. | $V_f$ (V) | $I_f$ (mA) |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |

**Reverse bias (Si and Ge separately):**

| S. No. | $V_r$ (V) | $I_r$ (µA) |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |

#### 9. Expected graph and calculations

<img src="images/be_lab/e2_graph.png" alt="V-I characteristics of Si and Ge diodes" width="380">

*Fig: V-I characteristics of Si and Ge diodes*

1. Divide the graph sheet into 4 parts with origin at the centre.
2. +ve X-axis = $V_f$, −ve X-axis = $V_R$, +ve Y-axis = $I_f$, −ve Y-axis = $I_R$.
3. Forward readings go in the 1st quadrant and reverse readings in the 3rd quadrant.

> $\text{Static resistance } R=\dfrac{V}{I},\qquad \text{Dynamic resistance } r=\dfrac{\Delta V}{\Delta I}$

Find both in forward and in reverse bias from the graph.

#### 10. Precautions

1. Do not exceed the ratings of the diode; it may get damaged.
2. Connect the voltmeter and ammeter in correct polarities as in the circuit diagram.
3. Do not switch ON the supply before checking the circuit connections.

#### 11. Result

V-I characteristics of Silicon and Germanium P-N junction diodes are studied.

| Quantity | Si | Ge |
|---|---|---|
| Cut-in voltage | | |
| Static forward resistance | | |
| Dynamic forward resistance | | |
| Static reverse resistance | | |
| Dynamic reverse resistance | | |

## Exp 2(A) - Zener diode characteristics

#### 1. Aim

To plot the V-I characteristics of a Zener diode and find its breakdown voltage.

#### 2. Components

| Name | Quantity |
|---|---|
| Zener diode 1N4735A / FZ5.1 | 1 |
| Resistor 1 kΩ | 1 |

#### 3. Equipment

| Name | Range | Quantity |
|---|---|---|
| Breadboard | - | 1 |
| Regulated power supply | 0-30 V | 1 |
| Digital ammeter | 200 mA | 1 |
| Digital voltmeter | 0-20 V | 1 |
| Connecting wires | - | as required |

#### 4. Specifications

1. Breakdown voltage = 5.1 V
2. Power dissipation = 0.75 W
3. Max forward current = 1 A

#### 5. Theory

1. A Zener diode is a **heavily doped silicon diode** made to work in reverse breakdown.
2. In forward bias it behaves like a normal P-N diode.
3. In reverse bias it conducts at a fixed voltage called the **breakdown (Zener) voltage** $V_Z$.
4. **Avalanche breakdown:** in lightly doped diodes, carriers get high energy from the large field, hit atoms and free more carriers; this repeats and the current rises.
5. **Zener breakdown:** in heavily doped diodes the depletion region is thin, so a strong field breaks covalent bonds even at small voltage, and current rises suddenly.
6. After breakdown the voltage stays nearly constant, so it is used as a **voltage regulator**.

#### 6. Circuit diagram

<img src="images/be_lab/e2a_fb.png" alt="Zener forward bias" width="380">

*Fig: Forward bias condition*

<img src="images/be_lab/e2a_rb.png" alt="Zener reverse bias" width="380">

*Fig: Reverse bias condition*

#### 7. Procedure

**Forward bias:**

1. Connect the circuit as in the forward bias figure.
2. Vary $V_F$ from 0 to 0.6 V in steps of 0.1 V and from 0.6 to 0.76 V in steps of 0.05 V.
3. Note the forward current $I_F$ in each step.

**Reverse bias:**

1. Connect the Zener diode in reverse bias as shown.
2. Vary the voltage from 0 to 6 V in steps of 1 V, and then in steps of 0.5 V till breakdown is reached.
3. Note the reverse current in each step.
4. Plot V against I and find the breakdown voltage from the graph.

#### 8. Tabular column

| S. No. | $V_f$ (V) | $I_f$ (mA) |
|---|---|---|
| 1 | | |
| 2 | | |

| S. No. | $V_r$ (V) | $I_r$ (mA) |
|---|---|---|
| 1 | | |
| 2 | | |

#### 9. Expected graph

<img src="images/be_lab/e2a_graph.png" alt="V-I characteristics of Zener diode" width="380">

*Fig: V-I characteristics of Zener diode*

1. Origin at the centre; forward readings in the 1st quadrant, reverse readings in the 3rd quadrant.
2. The point where the reverse current rises sharply gives the breakdown voltage $V_Z$.

#### 10. Precautions

1. Do not exceed the ratings of the diode.
2. Connect the meters in correct polarities.
3. Check the connections before switching ON the supply.

#### 11. Result

1. The Zener diode characteristics are studied.
2. Breakdown voltage of the Zener diode in reverse bias = ______ V.

## Exp 3 - Static characteristics of BJT in common base

#### 1. Aim

To study the input and output characteristics of a transistor in common base (CB) configuration.

#### 2. Components

| Name | Quantity |
|---|---|
| Transistor BC107 | 1 |
| Resistor 1 kΩ | 2 |

#### 3. Equipment

| Name | Range | Quantity |
|---|---|---|
| Breadboard | - | 1 |
| Dual regulated power supply | 0-30 V | 1 |
| Digital ammeter | 0-200 mA | 2 |
| Digital voltmeter | 0-20 V | 2 |
| Connecting wires | - | as required |

#### 4. Specifications

Transistor BC107: max collector current = 0.1 A, $V_{CEO}$ max = 50 V.

#### 5. Theory

1. A BJT is a three terminal device (emitter, base, collector) with two P-N junctions; types are NPN and PNP.
2. In **CB configuration** the input is between emitter and base, output between collector and base; the base is common.
3. **Input characteristics:** $I_E$ against $V_{EB}$ at constant $V_{CB}$.
4. **Output characteristics:** $I_C$ against $V_{CB}$ at constant $I_E$.
5. In the active region $I_C\approx I_E$, so the current gain α is slightly less than 1.
6. CB has low input resistance and very high output resistance.

#### 6. Circuit diagram and pin configuration

<img src="images/be_lab/e3_circuit.png" alt="CB circuit" width="380">

*Fig: Common base circuit*

<img src="images/be_lab/bjt_pins.png" alt="BC107 pins" width="380">

*Fig: Pin assignment of transistor (view from pins side)*

#### 7. Procedure

**Input characteristics:**

1. Connect the circuit as shown.
2. Keep $V_{CB}$ = 0 V by varying $V_{CC}$.
3. Vary $V_{EE}$ gradually and note $I_E$ and $V_{EB}$.
4. Vary $V_{EE}$ in steps of 0.1 V first; once current starts rising, in steps of 0.5 V up to 5 V.
5. Repeat for $V_{CB}$ = 4 V.

**Output characteristics:**

1. Keep $I_E$ = 5 mA by varying $V_{EE}$.
2. Vary $V_{CC}$ from 0 to 10 V in steps of 1 V and note $I_C$ and $V_{CB}$.
3. Repeat for $I_E$ = 10 mA.

#### 8. Tabular column

| $V_{CB}$ = 0 V: $V_{EB}$ (V) | $I_E$ (mA) | $V_{CB}$ = 4 V: $V_{EB}$ (V) | $I_E$ (mA) |
|---|---|---|---|
| | | | |
| | | | |

| $I_E$ = 5 mA: $V_{CB}$ (V) | $I_C$ (mA) | $I_E$ = 10 mA: $V_{CB}$ (V) | $I_C$ (mA) |
|---|---|---|---|
| | | | |
| | | | |

#### 9. Expected graphs and calculations

<img src="images/be_lab/e3_input.png" alt="CB input characteristics" width="380">

*Fig: Input characteristics ($I_E$ vs $V_{EB}$)*

<img src="images/be_lab/e3_output.png" alt="CB output characteristics" width="380">

*Fig: Output characteristics ($I_C$ vs $V_{CB}$)*

> $h_{ib}=R_i=\dfrac{\Delta V_{EB}}{\Delta I_E}\ (V_{CB}\text{ constant}),\qquad h_{rb}=\dfrac{\Delta V_{EB}}{\Delta V_{CB}}\ (I_E\text{ constant})$

> $\dfrac{1}{h_{ob}}=R_o=\dfrac{\Delta V_{CB}}{\Delta I_C}\ (I_E\text{ constant}),\qquad h_{fb}=\dfrac{\Delta I_C}{\Delta I_E}\ (V_{CB}\text{ constant})$

#### 10. Precautions

1. Do not exceed the ratings of the transistor.
2. Connect the meters in correct polarities.
3. Check the connections before switching ON.
4. Identify the emitter, base and collector correctly.

#### 11. Result

Input and output characteristics of a transistor in CB configuration are studied.

1. Input impedance $h_{ib}$ = ______
2. Reverse voltage gain $h_{rb}$ = ______
3. Output impedance $1/h_{ob}$ = ______
4. Forward current gain $h_{fb}$ = ______

## Exp 4 - Static characteristics of BJT in common emitter

#### 1. Aim

To plot the input and output characteristics of a BJT in common emitter (CE) configuration.

#### 2. Components

| Name | Quantity |
|---|---|
| Transistor BC107 | 1 |
| Resistor 1 kΩ | 1 |

#### 3. Equipment

| Name | Range | Quantity |
|---|---|---|
| Breadboard | - | 1 |
| Regulated power supply | 0-30 V | 2 |
| Digital ammeter | 0-200 mA / 0-200 µA | 1 |
| Digital voltmeter | 0-20 V | 2 |
| Connecting wires | - | as required |

#### 4. Specifications

Transistor BC107:

1. Max collector current = 0.1 A
2. $V_{CEO}$ max = 50 V, $V_{EBO}$ = 6 V, $V_{CBO}$ = 50 V
3. Collector power dissipation = 500 mW
4. Temperature range = −65 to +150 °C
5. $h_{fe}$ = 110 to 220

#### 5. Theory

1. BJT is a **bipolar** device: current is due to both majority and minority carriers.
2. In **CE configuration** the base is the input, the collector is the output and the emitter is common.
3. CE is widely used as an **amplifier** (gives both current and voltage gain, 180° phase shift).
4. **Input characteristics:** $I_B$ against $V_{BE}$ at constant $V_{CE}$.
5. **Output characteristics:** $I_C$ against $V_{CE}$ at constant $I_B$.
6. Regions of operation:

| Emitter junction | Collector junction | Region | Use |
|---|---|---|---|
| RB | RB | Cut-off | OFF switch |
| FB | FB | Saturation | ON switch |
| FB | RB | Active | Amplifier |
| RB | FB | Reverse active | Attenuator |

#### 6. Circuit diagram and pin configuration

<img src="images/be_lab/e4_input_ckt.png" alt="CE input characteristics circuit" width="380">

*Fig: Circuit for input characteristics*

<img src="images/be_lab/e4_output_ckt.png" alt="CE output characteristics circuit" width="380">

*Fig: Circuit for output characteristics*

<img src="images/be_lab/bjt_pins.png" alt="BC107 pins" width="380">

*Fig: Pin assignment of transistor*

#### 7. Procedure

**Input characteristics:**

1. Connect the circuit; keep all knobs at minimum before switching ON.
2. Adjust $V_{CE}$ = 0 V using $V_{CC}$.
3. Vary $V_{BB}$ so that $V_{BE}$ changes from 0 to 0.5 V in steps of 0.1 V, then 0.5 to 0.7 V in steps of 0.02 V. Note $I_B$.
4. Repeat for $V_{CE}$ = 1 V and 2 V.

**Output characteristics:**

1. Connect the circuit; keep knobs at minimum.
2. Adjust $I_B$ = 20 µA using $V_{BB}$.
3. Vary $V_{CE}$ from 0 to 2 V in steps of 0.2 V, then 2 to 10 V in steps of 1 V. Keep $I_B$ constant and note $I_C$.
4. Repeat for $I_B$ = 40 µA and 60 µA.
5. Plot the input and output characteristics.

#### 8. Tabular column

| $V_{CE}$ = 0 V: $V_{BE}$ (V) | $I_B$ (µA) | $V_{CE}$ = 2 V: $V_{BE}$ (V) | $I_B$ (µA) |
|---|---|---|---|
| | | | |
| | | | |

| $I_B$ = 20 µA: $V_{CE}$ (V) | $I_C$ (mA) | $I_B$ = 40 µA: $V_{CE}$ (V) | $I_C$ (mA) | $I_B$ = 60 µA: $V_{CE}$ (V) | $I_C$ (mA) |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |

#### 9. Expected graphs and calculations

<img src="images/be_lab/e4_input_graph.png" alt="CE input characteristics" width="380">

*Fig: Input characteristics ($I_B$ vs $V_{BE}$)*

<img src="images/be_lab/e4_output_graph.png" alt="CE output characteristics" width="380">

*Fig: Output characteristics ($I_C$ vs $V_{CE}$)*

> $h_{ie}=\dfrac{\Delta V_{BE}}{\Delta I_B}\ (V_{CE}\text{ constant}),\qquad h_{re}=\dfrac{\Delta V_{BE}}{\Delta V_{CE}}\ (I_B\text{ constant})$

> $h_{fe}=\beta=\dfrac{\Delta I_C}{\Delta I_B}\ (V_{CE}\text{ constant}),\qquad h_{oe}=\dfrac{\Delta I_C}{\Delta V_{CE}}\ (I_B\text{ constant})$

#### 10. Precautions

1. Do not exceed the ratings of the transistor.
2. Connect the meters in correct polarities.
3. Check the connections before switching ON.
4. Identify the emitter, base and collector correctly.

#### 11. Result

Input and output characteristics of a BJT in CE configuration are studied. $h_{ie}$ = ____, $h_{re}$ = ____, $h_{fe}$ = ____, $h_{oe}$ = ____.

## Exp 5 - Characteristics of JFET in common source

#### 1. Aim

1. To study the drain characteristics and transfer characteristics of a JFET.
2. To measure the drain resistance, trans-conductance and amplification factor.

#### 2. Components

| Name | Quantity |
|---|---|
| JFET BFW11 | 1 |
| Resistor 1 MΩ | 1 |

#### 3. Equipment

| Name | Range | Quantity |
|---|---|---|
| Breadboard | - | 1 |
| Regulated power supply | 0-30 V | 1 |
| Digital ammeter | 0-200 mA | 1 |
| Digital voltmeter | 0-20 V | 2 |
| Connecting wires | - | as required |

#### 4. Specifications

JFET BFW11:

1. Gate source voltage $V_{GS}$ = −30 V
2. Forward gate current $I_{GF}$ = 10 mA
3. Max power dissipation $P_D$ = 300 mW

#### 5. Theory

1. JFET (Junction Field Effect Transistor) has three terminals: gate, source and drain.
2. It is **unipolar**: current is due to majority carriers only.
3. It is **voltage controlled**: $I_D$ is controlled by $V_{GS}$.
4. The gate-source junction is always reverse biased, so input resistance is very high and $I_G\approx0$.
5. **Pinch-off voltage $V_P$:** the reverse gate-source voltage at which the drain current becomes zero.
6. In CS configuration the gate is the input and the drain is the output; it is used as an amplifier with high input resistance.

#### 6. Circuit diagram and pin configuration

<img src="images/be_lab/e5_circuit.png" alt="JFET circuit" width="380">

*Fig: Circuit for JFET characteristics*

<img src="images/be_lab/jfet_pins.png" alt="JFET pins" width="380">

*Fig: Pin assignment of FET*

#### 7. Procedure

**Transfer characteristics:**

1. Connect the circuit; keep all knobs at minimum.
2. Adjust $V_{DS}$ = 4 V using $V_{DD}$.
3. Vary $V_{GS}$ in steps of −0.25 V from 0 V and note $I_D$ till $I_D$ becomes zero.
4. Repeat for $V_{DS}$ = 8 V.
5. Plot $V_{GS}$ against $I_D$ (2nd quadrant).

**Drain characteristics:**

1. Adjust $V_{GS}$ = 0 V using $V_{GG}$.
2. Vary $V_{DS}$ from 0 to 4 V in steps of 0.5 V, then 4 to 10 V in steps of 1 V. Note $I_D$.
3. Repeat for $V_{GS}$ = −1 V and −2 V.
4. Plot $V_{DS}$ against $I_D$, mark the regions and find $r_d$.

#### 8. Tabular column

| $V_{DS}$ = 2 V: $V_{GS}$ (V) | $I_D$ (mA) | $V_{DS}$ = 4 V: $V_{GS}$ (V) | $I_D$ (mA) |
|---|---|---|---|
| | | | |
| | | | |

| $V_{GS}$ = 0 V: $V_{DS}$ (V) | $I_D$ (mA) | $V_{GS}$ = −1 V: $V_{DS}$ (V) | $I_D$ (mA) | $V_{GS}$ = −2 V: $V_{DS}$ (V) | $I_D$ (mA) |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |

#### 9. Expected graphs and calculations

<img src="images/be_lab/e5_graph.png" alt="JFET transfer and drain characteristics" width="380">

*Fig: Transfer characteristics (left) and drain characteristics (right)*

1. Drain characteristics: $V_{DS}$ on X-axis, $I_D$ on Y-axis at constant $V_{GS}$.
2. Transfer characteristics: $V_{GS}$ on X-axis, $I_D$ on Y-axis at constant $V_{DS}$.

> $r_d=\dfrac{\Delta V_{DS}}{\Delta I_D}\ (V_{GS}\text{ constant}),\qquad g_m=\dfrac{\Delta I_D}{\Delta V_{GS}}\ (V_{DS}\text{ constant})$

> $\mu=\dfrac{\Delta V_{DS}}{\Delta V_{GS}}\ (I_D\text{ constant}),\qquad \mu=g_m\times r_d$

$g_m$ is in mho (siemens).

#### 10. Precautions

1. Do not exceed the ratings of the FET.
2. Connect the meters in correct polarities.
3. Check the connections before switching ON.
4. Identify the source, drain and gate correctly.

#### 11. Result

1. Drain and transfer characteristics of the JFET are studied.
2. Drain resistance $r_d$ = ____, trans-conductance $g_m$ = ____, amplification factor μ = ____.

## Exp 6 - RC phase shift oscillator

#### 1. Aim

To study the given RC phase shift oscillator and calculate its frequency.

#### 2. Components

| Component | Value | Number |
|---|---|---|
| Resistor | 33 kΩ | 1 |
| Resistor | 1 kΩ | 4 |
| Resistor | 6.8 kΩ | 1 |
| Resistor | 4.7 kΩ | 1 |
| Capacitor | 0.01 µF | 3 |
| Capacitor | 0.1 µF | 1 |
| Capacitor | 100 µF | 1 |
| Transistor | BC107 | 1 |

#### 3. Equipment

1. Dual channel DC regulated power supply (0-30 V / 1 A)
2. CRO (20 MHz)
3. Breadboard
4. Connecting wires

#### 4. Specifications

Transistor BC107: max $I_C$ = 0.1 A, $V_{CEO}$ = 50 V, $h_{fe}$ = 110 to 220. Supply $V_{CC}$ = 12 V (as in the circuit).

#### 5. Theory

1. An oscillator gives an AC output without any AC input, using **positive feedback**.
2. The RC phase shift oscillator has a transistor **inverting amplifier** (180°) and an **RC feedback network**.
3. The feedback network uses **three identical RC sections**.
4. Each RC section gives **60°**, so the network gives **180°**.
5. Total phase shift = 180° + 180° = 360°, so the feedback is positive and oscillations are sustained (Barkhausen criterion).
6. It is used at low (audio) frequencies.

> $f_r=\dfrac{1}{2\pi RC\sqrt6}$

#### 6. Circuit diagram

<img src="images/be_lab/e6_circuit.png" alt="RC phase shift oscillator" width="380">

*Fig: RC phase shift oscillator*

#### 7. Procedure

1. Connect the circuit as per the circuit diagram.
2. Keep the voltage minimum and current medium in the RPS; set the required voltage and connect it to the circuit.
3. Switch ON the power supply.
4. Observe the output on the CRO and note the time period T.
5. Find the practical frequency f = 1/T and compare with the theoretical frequency.

#### 8. Tabular column

| R | C | Theoretical $f_r=\dfrac{1}{2\pi RC\sqrt6}$ | T | Practical f = 1/T |
|---|---|---|---|---|
| | | | | |

#### 9. Expected waveform and calculation

<img src="images/be_lab/e6_wave.png" alt="RC oscillator output" width="380">

*Fig: Expected output waveform (sine wave)*

Calculation: R = 10 kΩ, C = 1 nF (from the circuit):

$f_r=\dfrac{1}{2\pi\times10\times10^3\times1\times10^{-9}\times\sqrt6}=\dfrac{1}{1.539\times10^{-4}}\approx6.5$ kHz

#### 10. Precautions

1. Check the connections before switching ON.
2. Keep the supply voltage at minimum while switching ON.
3. Connect the CRO probe and ground correctly.

#### 11. Result

The RC phase shift oscillator is studied. Theoretical frequency = ______, practical frequency = ______.

## Exp 7 - Hartley and Colpitts oscillators

#### 1. Aim

To study the operation of Hartley and Colpitts oscillator circuits and determine their frequency of oscillations.

#### 2. Components

Hartley oscillator trainer and Colpitts oscillator trainer (HI-Q Electronics), with the transistor, resistors, capacitors and inductors fixed on the panel.

#### 3. Equipment

1. CRO
2. CRO probe
3. Connecting patch cords

#### 4. Specifications

From the circuit diagrams: supply = +12 V; Hartley $L_1$ = 2 mH, $L_2$ = 15 mH; Colpitts L = 2 mH; capacitors $C_1$ to $C_4$ are given on the trainer panel.

#### 5. Theory

1. An oscillator gives an AC output without an AC input, using **positive feedback**.
2. It must satisfy the **Barkhausen criterion**: loop gain $|A\beta|=1$ and phase shift = 0° or 360°.
3. **Hartley oscillator:** the tank circuit has **two inductors** $L_1$, $L_2$ and one capacitor C.
4. **Colpitts oscillator:** the tank circuit has **two capacitors** $C_1$, $C_2$ and one inductor L.
5. The transistor gives 180° and the tank circuit gives another 180°.
6. They are LC oscillators used at **high (radio) frequencies**, like in radio and TV receivers.

> $\text{Hartley: } f=\dfrac{1}{2\pi\sqrt{(L_1+L_2)C}}\qquad \text{Colpitts: } f=\dfrac{1}{2\pi\sqrt{LC_T}},\ C_T=\dfrac{C_1C_2}{C_1+C_2}$

#### 6. Circuit diagram

<img src="images/be_lab/e7_hartley.png" alt="Hartley oscillator" width="380">

*Fig: Hartley oscillator*

<img src="images/be_lab/e7_colpitts.png" alt="Colpitts oscillator" width="380">

*Fig: Colpitts oscillator*

#### 7. Procedure

**Hartley oscillator:**

1. Complete the circuit by connecting capacitor $C_1$ on the trainer panel.
2. Switch ON the trainer.
3. Connect the CRO to the output and vary $R_C$ till stable oscillations appear.
4. Measure the time period and find the practical frequency.
5. Repeat for capacitors $C_2$, $C_3$ and $C_4$, and draw the waveform.

**Colpitts oscillator:**

1. Complete the circuit by connecting capacitors $C_1$ and $C_2$.
2. Switch ON the trainer and connect the CRO to the output.
3. Measure the frequency of oscillations.
4. Repeat for another pair of $C_1$ and $C_2$, and draw the waveform.

#### 8. Tabular column

**Hartley:**

| S. No. | C | $L_1$ | $L_2$ | Theoretical f | T | Practical f = 1/T |
|---|---|---|---|---|---|---|
| 1 | | | | | | |

**Colpitts:**

| S. No. | $C_1$ | $C_2$ | L | Theoretical f | T | Practical f = 1/T |
|---|---|---|---|---|---|---|
| 1 | | | | | | |

#### 9. Expected waveform and calculations

<img src="images/be_lab/e6_wave.png" alt="Sine wave output" width="380">

*Fig: Expected output: a sine wave*

1. Hartley: $L_1+L_2$ = 17 mH; for the given C, $f=\dfrac{1}{2\pi\sqrt{17\times10^{-3}\,C}}$.
2. Colpitts: find $C_T=\dfrac{C_1C_2}{C_1+C_2}$, then $f=\dfrac{1}{2\pi\sqrt{2\times10^{-3}\,C_T}}$.
3. Practical f = 1/T, where T = (number of horizontal divisions) × (time/div).

#### 10. Precautions

1. Connect the patch cords firmly.
2. Adjust $R_C$ slowly to get a stable waveform.
3. Switch OFF the trainer before changing capacitors.

#### 11. Result

The operation of Hartley and Colpitts oscillators is studied and their frequency of oscillations is verified with the theoretical values.

## Exp 10(A) - Half wave and full wave rectifier without filter

#### 1. Aim

1. To study the operation of half wave and full wave rectifiers without filter.
2. To find the ripple factor, efficiency and percentage regulation.

#### 2. Components

| Name | Quantity |
|---|---|
| Diode 1N4007 (Si) | 2 |
| Resistor 1 kΩ | 1 |

#### 3. Equipment

| Name | Range | Quantity |
|---|---|---|
| CRO | 0-20 MHz | 1 |
| CRO probes | - | 2 |
| Digital ammeter, voltmeter | 0-200 µA / 200 mA, 0-20 V | 1 |
| Transformer | 220 V / 9 V, 50 Hz | 1 |
| Connecting wires | - | as required |

#### 4. Specifications

Silicon diode 1N4007: max forward current 1 A, max reverse current 5 µA, max forward voltage 0.8 V, max reverse voltage 1000 V, power dissipation 30 mW, temperature −65 to 200 °C.

#### 5. Theory

1. A **rectifier** converts AC into pulsating DC.
2. **Half wave rectifier (HWR):** one diode. It conducts only in the positive half cycle; in the negative half cycle it is reverse biased and output is zero.
3. **Full wave rectifier (FWR):** two diodes with a centre-tap transformer. D1 conducts in the positive half and D2 in the negative half, so current flows through the load in both halves.
4. **Ripple factor (γ):** ratio of rms value of AC component to the DC value.
5. **Efficiency (η):** ratio of DC output power to AC input power.
6. **Regulation:** change of DC output voltage from no load to full load; ideal = 0 %.
7. **PIV:** maximum reverse voltage across the diode: HWR = $V_m$, FWR = $2V_m$.

| Particular | HWR | FWR |
|---|---|---|
| No. of diodes | 1 | 2 |
| Max efficiency | 40.6 % | 81.2 % |
| $V_{dc}$ | $V_m/\pi$ | $2V_m/\pi$ |
| Ripple factor | 1.21 | 0.48 |
| PIV | $V_m$ | $2V_m$ |
| Output frequency | f | 2f |
| TUF | 0.287 | 0.693 |

#### 6. Circuit diagram

<img src="images/be_lab/e10_hwr.png" alt="Half wave rectifier" width="380">

*Fig: Half wave rectifier*

<img src="images/be_lab/e10_fwr.png" alt="Full wave rectifier" width="380">

*Fig: Full wave rectifier*

#### 7. Procedure

**Half wave rectifier:**

1. Connect the circuit as shown.
2. Connect the multimeter across the 1 kΩ load.
3. Measure the AC and DC voltages by setting the multimeter in AC and DC mode.
4. Calculate the ripple factor.
5. Connect CRO channel-1 across the input and channel-2 across the load; observe the waveforms.
6. Note the peak voltage and frequency of input and output.

**Full wave rectifier:**

1. Connect the circuit as shown.
2. Repeat steps 2 to 6.
3. Draw the waveforms and calculate the ripple factor.

#### 8. Tabular column

| Quantity | HWR | FWR |
|---|---|---|
| $V_{dc}$ (no load) | | |
| $V_{dc}$ (full load) | | |
| $V_{rms}$ output | | |
| $V_{rms}$ input | | |
| Ripple factor γ | | |
| Efficiency η | | |
| % Regulation | | |

#### 9. Expected waveforms and calculations

<img src="images/be_lab/e10_wave.png" alt="HWR and FWR waveforms" width="380">

*Fig: Input, half wave and full wave output waveforms*

> $\gamma=\dfrac{V_{ac}}{V_{dc}}=\sqrt{\left(\dfrac{V_{rms}}{V_{dc}}\right)^2-1}$

> $\eta=\dfrac{P_{dc}}{P_{ac}}\times100,\qquad \%\,\text{Regulation}=\dfrac{V_{NL}-V_{FL}}{V_{FL}}\times100$

Expected: γ ≈ 1.21 (HWR), 0.48 (FWR).

#### 10. Precautions

1. Do not touch the transformer primary (230 V AC).
2. Connect the diodes with correct polarity.
3. Check the connections before switching ON.
4. Set the multimeter to the correct AC / DC mode.

#### 11. Result

1. Half wave and full wave rectifiers are studied.
2. Ripple factor: HWR = ____, FWR = ____.
3. Regulation: HWR = ____, FWR = ____.
4. Efficiency: HWR = ____, FWR = ____.

## Exp 10(B) - Half wave and full wave rectifier with filter

#### 1. Aim

1. To study the operation of half wave and full wave rectifiers with filter.
2. To find the ripple factor and percentage regulation.

#### 2. Components

| Name | Quantity |
|---|---|
| Diode 1N4007 (Si) | 2 |
| Resistor 1 kΩ | 1 |
| Capacitor 100 µF | 2 |
| Inductor 35 mH | 1 |

#### 3. Equipment

| Name | Range | Quantity |
|---|---|---|
| CRO | 0-20 MHz | 1 |
| CRO probes | - | 2 |
| Digital ammeter, voltmeter | 0-200 µA / 200 mA, 0-20 V | 1 |
| Transformer | 220 V / 9 V, 50 Hz | 1 |
| Connecting wires | - | as required |

#### 4. Specifications

Silicon diode 1N4007: max forward current 1 A, max reverse current 5 µA, max forward voltage 0.8 V, max reverse voltage 1000 V, power dissipation 30 mW, temperature −65 to 200 °C.

#### 5. Theory

1. A rectifier gives pulsating DC, which has AC ripple.
2. A **filter** removes the AC component and gives nearly pure DC.
3. **Capacitor (C) filter:** C is connected **in parallel** with the load. It charges to the peak and discharges slowly through the load, so the ripple reduces.
4. **L-section filter:** an inductor and a capacitor in the form of an inverted L.
5. **π-section filter:** two capacitors and one inductor in the form of π.
6. With a filter the ripple factor becomes very small and the DC output increases.

#### 6. Circuit diagram

<img src="images/be_lab/e10b_hwr.png" alt="HWR with C filter" width="380">

*Fig: Half wave rectifier with C filter*

<img src="images/be_lab/e10b_fwr.png" alt="FWR with C filter" width="380">

*Fig: Full wave rectifier with C filter*

#### 7. Procedure

**Half wave rectifier with C filter:**

1. Connect the circuit as shown.
2. Connect the multimeter across the 1 kΩ load.
3. Measure the AC and DC voltages.
4. Calculate the ripple factor.
5. Connect CRO channel-1 to the input and channel-2 to the output; observe the waveforms.
6. Note the peak voltage and frequency.

**Full wave rectifier with C filter:**

1. Connect the circuit as shown.
2. Repeat steps 2 to 6.
3. Draw the waveforms and calculate the ripple factor.

#### 8. Tabular column

| Quantity | HWR with C | FWR with C |
|---|---|---|
| $V_{dc}$ (no load) | | |
| $V_{dc}$ (full load) | | |
| $V_{rms}$ output | | |
| Ripple factor γ | | |
| % Regulation | | |

#### 9. Expected waveforms and calculations

<img src="images/be_lab/e10b_wave.png" alt="Waveforms with C filter" width="380">

*Fig: Input and filtered output waveforms*

> $\gamma=\dfrac{V_{ac}}{V_{dc}},\qquad \%\,\text{Regulation}=\dfrac{V_{NL}-V_{FL}}{V_{FL}}\times100$

> $\text{HWR: }\gamma=\dfrac{1}{2\sqrt3\,fCR_L},\qquad \text{FWR: }\gamma=\dfrac{1}{4\sqrt3\,fCR_L}$

Ex (FWR): f = 50 Hz, C = 100 µF, $R_L$ = 1 kΩ: $\gamma=\dfrac{1}{4\sqrt3\times50\times100\times10^{-6}\times1000}=\dfrac{1}{34.64}=0.029$

#### 10. Precautions

1. Connect the electrolytic capacitor with correct polarity.
2. Do not touch the transformer primary.
3. Check the connections before switching ON.

#### 11. Result

1. Half wave and full wave rectifiers with filter are studied.
2. Ripple factor: HWR with C = ____, FWR with C = ____.
3. Regulation: HWR with C = ____, FWR with C = ____.

## Exp 11 - Op-amp as inverting and non-inverting amplifier

#### 1. Aim

1. To design an inverting amplifier for the given specifications using op-amp IC 741.
2. To design a non-inverting amplifier for the given specifications using op-amp IC 741.

#### 2. Components

| Name | Quantity |
|---|---|
| Op-amp IC 741 | 1 |
| Resistors ($R_1$, $R_f$, $R_L$) | as required |

#### 3. Equipment

| Name | Range | Quantity |
|---|---|---|
| Function generator | 3 MHz | 1 |
| CRO | 30 MHz | 1 |
| Dual RPS | 0-30 V | 1 |
| Breadboard | - | 1 |
| Connecting wires and probes | - | as required |

#### 4. Specifications

IC 741 pins: 2 = inverting input, 3 = non-inverting input, 6 = output, 7 = +$V_{CC}$, 4 = −$V_{CC}$, 1 and 5 = offset null, 8 = no connection.

#### 5. Theory

**Inverting amplifier:**

1. The input $V_i$ is given to the inverting (−) terminal through $R_1$; the (+) terminal is grounded.
2. The output is fed back to the (−) terminal through $R_f$ (negative feedback).
3. Output is **180° out of phase** with the input.

> $A_{CL}=-\dfrac{R_f}{R_1},\qquad V_o=-\dfrac{R_f}{R_1}V_i$

**Non-inverting amplifier:**

1. The input is given to the non-inverting (+) terminal.
2. The output is fed back to the (−) terminal through $R_f$, and $R_1$ goes to ground.
3. Output is **in phase** with the input; gain is always ≥ 1.

> $A_{CL}=1+\dfrac{R_f}{R_1},\qquad V_o=\left(1+\dfrac{R_f}{R_1}\right)V_i$

#### 6. Circuit diagram and pin configuration

<img src="images/be_lab/ic741_pins.png" alt="IC 741 pin diagram" width="380">

*Fig: Pin diagram of IC 741*

<img src="images/be_lab/e11_inv.png" alt="Inverting amplifier" width="380">

*Fig: Inverting amplifier*

<img src="images/be_lab/e11_noninv.png" alt="Non-inverting amplifier" width="380">

*Fig: Non-inverting amplifier*

#### 7. Procedure

1. Give the connections as per the circuit diagram.
2. Give +$V_{CC}$ to pin 7 and −$V_{CC}$ to pin 4 of the IC.
3. Set the amplitude and frequency of the function generator and apply the input to pin 2 (inverting) or pin 3 (non-inverting).
4. Observe the output on the CRO.
5. Measure the output voltage and draw the input and output waveforms on a graph sheet.
6. Compare the practical output with the theoretical output.

#### 8. Tabular column

| Type | $V_{in}$ (V) | $R_1$ (kΩ) | $R_f$ (kΩ) | Gain $A_v$ | Theoretical $V_o=A_vV_{in}$ | Practical $V_o$ |
|---|---|---|---|---|---|---|
| Inverting | | | | $-R_f/R_1$ | | |
| Non-inverting | | | | $1+R_f/R_1$ | | |

#### 9. Expected graphs and design

<img src="images/be_lab/e11_inv_graph.png" alt="Inverting amplifier waveforms" width="380">

*Fig: Inverting amplifier: input and output (180° phase shift)*

<img src="images/be_lab/e11_noninv_graph.png" alt="Non-inverting amplifier waveforms" width="380">

*Fig: Non-inverting amplifier: input and output (in phase)*

**Design:** assume $R_1$ = 10 kΩ.

1. Inverting, gain 10: $R_f=10\times10$ kΩ = 100 kΩ. For $V_i$ = 0.3 V, $V_o=-3$ V.
2. Non-inverting, gain 11: $1+R_f/R_1=11$, so $R_f$ = 100 kΩ. For $V_i$ = 0.3 V, $V_o$ = 3.3 V.

#### 10. Precautions

1. Check the IC pin numbers before giving supply.
2. Give ±$V_{CC}$ with correct polarity; never reverse it.
3. Keep the input small so that the output does not saturate.

#### 11. Result

The inverting and non-inverting amplifiers are designed and tested, and the input and output waveforms are drawn. Gain (inverting) = ____, gain (non-inverting) = ____.

## Exp 12 - 4-bit DAC using op-amp

#### 1. Aim

To construct and study a digital to analog converter (DAC) circuit.

#### 2. Components

| Name | Value | Quantity |
|---|---|---|
| Op-amp IC 741 | - | 2 |
| Resistors | 1 kΩ, 2 kΩ, 4 kΩ, 8 kΩ, 10 kΩ | 5 each |

#### 3. Equipment

| Name | Value | Quantity |
|---|---|---|
| Multimeter | - | 1 |
| CRO | 20 MHz | 1 |
| IC breadboard trainer | - | 1 |
| Connecting wires and probes | - | as required |

#### 4. Specifications

IC 741: +$V_{CC}$ at pin 7, −$V_{CC}$ at pin 4, output at pin 6. R-2R ladder with R = 1 kΩ and 2R = 2 kΩ; 4 digital inputs $D_3D_2D_1D_0$.

#### 5. Theory

1. A DAC converts a **binary (digital) input** into an equivalent **analog voltage**.
2. It uses an op-amp with **binary weighted resistors** or an **R-2R ladder**.
3. Binary weighted DAC needs many different resistor values, which is difficult for more bits.
4. **R-2R ladder DAC** needs only **two values** of resistors (R and 2R), so it is preferred.
5. The inputs $D_0$ to $D_3$ are given by switches; the output is proportional to the binary input.
6. **Resolution:** the smallest change in output for a change of 1 LSB.

> $V_o=-V_{ref}\left(\dfrac{D_3}{2}+\dfrac{D_2}{4}+\dfrac{D_1}{8}+\dfrac{D_0}{16}\right)$

#### 6. Circuit diagram and pin configuration

<img src="images/be_lab/e12_circuit.png" alt="4-bit R-2R DAC" width="380">

*Fig: 4-bit R-2R ladder DAC*

<img src="images/be_lab/ic741_pins.png" alt="IC 741 pin diagram" width="380">

*Fig: Pin diagram of IC 741*

#### 7. Procedure

1. Make the connections as per the circuit diagram.
2. Give +$V_{CC}$ at pin 7 and −$V_{CC}$ at pin 4.
3. Take the output between pin 6 and ground.
4. Find the voltage at each bit $D_0$ to $D_3$.
5. Set $D_3D_2D_1D_0$ from 0000 to 1111 and note the output voltage each time.
6. Compare the practical values with the theoretical values.

#### 8. Tabular column

Theoretical values for $V_{ref}$ = 5 V (magnitude, step = 5/16 = 0.3125 V):

| $D_3D_2D_1D_0$ | Theoretical (V) | Practical (V) |
|---|---|---|
| 0000 | 0 | |
| 0001 | 0.3125 | |
| 0010 | 0.625 | |
| 0011 | 0.9375 | |
| 0100 | 1.25 | |
| 0101 | 1.5625 | |
| 0110 | 1.875 | |
| 0111 | 2.1875 | |
| 1000 | 2.5 | |
| 1001 | 2.8125 | |
| 1010 | 3.125 | |
| 1011 | 3.4375 | |
| 1100 | 3.75 | |
| 1101 | 4.0625 | |
| 1110 | 4.375 | |
| 1111 | 4.6875 | |

#### 9. Expected graph and calculation

The output increases in equal steps (staircase) as the input goes from 0000 to 1111. Plot digital input on X-axis and analog output on Y-axis.

Ex: input 1010, $V_{ref}$ = 5 V: $V_o=5\left(\dfrac12+0+\dfrac18+0\right)=5\times0.625=3.125$ V (magnitude).

> $\text{Resolution}=\dfrac{V_{ref}}{2^n}=\dfrac{5}{16}=0.3125\text{ V}$

#### 10. Precautions

1. Check the IC pins and supply polarity before switching ON.
2. Use correct resistor values (R and 2R).
3. Change the input switches only one at a time and note the reading after it settles.

#### 11. Result

The digital to analog converter is constructed and studied; practical outputs are close to the theoretical values.

## Exp 13 - Analog to digital converter (ADC 0808)

#### 1. Aim

To study an 8-bit monolithic analog to digital converter (ADC 0808).

#### 2. Components

ADC 0808 IC (fixed on the trainer kit), DC and bipolar potentiometers on the kit.

#### 3. Equipment

1. Analog to digital trainer kit
2. Patch cords
3. Multimeter

#### 4. Specifications

ADC 0808: 8-bit output (D0 to D7, shown on LEDs), 8 analog input channels IN0 to IN7, channel select pins A, B, C, supply +5 V, conversion by successive approximation.

#### 5. Theory

1. An ADC converts an **analog input** into a **digital output** word.
2. More output bits give **better resolution**: 3 bits give 8 steps, 10 bits give 1024 steps.
3. The maximum input it can accept is called **full scale (FS)**.
4. Ex (3-bit): input = 4/8 FS gives 100; above 4.5/8 FS gives 101.
5. ADC 0808 gives 8-bit output; inputs IN0 to IN7, one channel at a time selected by pins A, B, C.
6. It uses the **successive approximation** method (SAR, DAC and comparator).
7. Steps of A to D conversion: sampling, quantizing and coding.

> $\text{Resolution}=\dfrac{V_{FS}}{2^n},\qquad \text{Digital output}=\dfrac{V_{in}}{V_{FS}}\times(2^n-1)$

#### 6. Circuit diagram

<img src="images/be_lab/e13_block.png" alt="Successive approximation ADC block diagram" width="380">

*Fig: Block diagram of ADC (successive approximation)*

<img src="images/be_lab/e13_circuit.png" alt="ADC 0808 circuit" width="380">

*Fig: Circuit diagram of ADC 0808*

#### 7. Procedure

1. Connect the supply to the trainer.
2. Connect USB/BOB to GND and the DC output to $V_i$; keep the DC pot fully anticlockwise and the switch in Auto.
3. Switch ON; vary the DC pot and observe the digital output on the LEDs.
4. Keep the switch in Manual and Blank; vary the pot, then set Convert. The LEDs show the digital word for the input.
5. Repeat for different DC voltages.
6. For bipolar input: connect USB/BOB to +5 V and bipolar output to $V_i$ (−2.5 V to +2.5 V).
7. Vary the bipolar pot from −2.5 V to +2.5 V in Auto mode and note the outputs.
8. Repeat in Manual mode using the Blank / Convert switch.

#### 8. Tabular column

| Expected $V_{in}$ (V) | Practical $V_{in}$ (V) | A7 | A6 | A5 | A4 | A3 | A2 | A1 | A0 |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |
| | | | | | | | | | |

#### 9. Expected graph and calculation

<img src="images/be_lab/e13_graph.png" alt="ADC input-output characteristic" width="380">

*Fig: (a) ADC (b) input-output characteristic (staircase)*

Ex: $V_{FS}$ = 5 V, 8 bits: resolution = 5/256 = 19.5 mV. For $V_{in}$ = 2.5 V: output = (2.5/5) × 255 = 127.5 ≈ 128 = 1000 0000.

#### 10. Precautions

1. Keep the potentiometer at minimum before switching ON.
2. Use only one input channel at a time.
3. Do not exceed the input range of the trainer.

#### 11. Result

The 8-bit ADC is studied: for the applied DC input it gives the corresponding digital output in 1s and 0s on the LEDs.
