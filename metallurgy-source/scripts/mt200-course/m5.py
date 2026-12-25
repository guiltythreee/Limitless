from lib import lesson

S = [
("Before the test", r"""
A test cannot be repeated on a broken specimen, so record what you will need **before** loading it:

- initial diameter (or width and thickness), measured at more than one place;
- **gauge marks** and the gauge length;
- material, heat treatment and **orientation** (along or across rolling);
- for hardness: a surface that is flat, clean and square to the indenter.

Without the initial size and marks, stress and strain cannot be calculated afterwards.
"""),
("Checking the machine", r"""
- **Hardness:** read a **certified test block** first; it confirms the machine and indenter.
- **Impact:** swing the pendulum with no specimen and subtract that loss.
- **Tension:** use an **extensometer** for modulus and yield. A modulus far below the handbook value from crosshead data is a measurement problem first.
- **Compression:** centre the specimen, keep end faces parallel, lubricate. A lopsided bulge means the load was not aligned.
"""),
("Reporting results", r"""
State the **method, scale and conditions** with every number: gauge length with elongation, scale with hardness, temperature with impact energy, orientation when properties differ with direction (report the sets separately, do not average them).

Report the **mean** of repeated readings, and no more digits than the measurement supports. If the area is accurate and load is read to ±0.5 kN at 27.6 kN, the relative uncertainty is $0.5/27.6\approx1.8\%$, so 352.417 MPa is reported as about $352\pm6$ MPa.
"""),
]

F = [
("Mean", r"\bar x=\frac1N\sum x_i", ["N — number of readings"]),
("Relative uncertainty of stress", r"\frac{\delta\sigma}{\sigma}\approx\frac{\delta P}{P}", ["when the area error is negligible"]),
]

E = [
("Hardness report", "Readings on one plate: HRB 71, 73, 72, 70, 74.", [
    r"Mean $=360/5=72$.",
    r"Report: 72 HRB, mean of 5, range 70–74, test block checked."]),
("Impact report", "Free swing reads 2 J; the specimen test reads 61 J at −20 °C.", [
    r"Absorbed energy $=61-2=59$ J.",
    r"Report with specimen type, notch and temperature: Charpy V, −20 °C, 59 J."]),
]

M = ["Measure and mark before you break.",
     "Verify the machine: test block, free swing, extensometer.",
     "A number without its conditions is not a result."]

lesson("m5", "Practical Exposure", "Prepare specimens, check machines and report test results honestly.", S, F, E, M)
