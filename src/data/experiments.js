// AUTO-GENERATED list of every experiment inside the 3D labs (ids = lab-index). Keep in sync with labs-src/*.html
export const LABS = {
  elec: { key: 'elec', name: 'Electric Lab', icon: 'flash', color: '#FFC247', mode: 'electric' },
  chem: { key: 'chem', name: 'Chemistry Lab', icon: 'flask', color: '#35D6C4', mode: 'chem' },
  phy: { key: 'phy', name: 'Physics Lab', icon: 'atom', color: '#8B7CFF', mode: 'physics' },
};
export const EXPERIMENTS = [
 {
  "id": "elec-0",
  "lab": "elec",
  "index": 0,
  "name": "Simple circuit",
  "goal": "Two 1.5V cells in series make 3V. Tap the switch: the bulb glows.",
  "classes": [
   6,
   7,
   8,
   10
  ]
 },
 {
  "id": "elec-1",
  "lab": "elec",
  "index": 1,
  "name": "LED needs a resistor",
  "goal": "Switch ON. Select the resistor and press − Value down to 10 Ω: the LED can burn!",
  "classes": [
   8,
   10,
   12
  ]
 },
 {
  "id": "elec-2",
  "lab": "elec",
  "index": 2,
  "name": "Series bulbs",
  "goal": "Two bulbs share the voltage, so each glows less than a single bulb.",
  "classes": [
   8,
   10
  ]
 },
 {
  "id": "elec-3",
  "lab": "elec",
  "index": 3,
  "name": "Parallel bulbs",
  "goal": "Each bulb gets the full 3V and stays bright. Both are fed from the same switch.",
  "classes": [
   8,
   10
  ]
 },
 {
  "id": "elec-4",
  "lab": "elec",
  "index": 4,
  "name": "Ohm's law",
  "goal": "Select the resistor, press + / − Value and watch the ammeter and voltmeter: V = I × R.",
  "classes": [
   10,
   12
  ]
 },
 {
  "id": "elec-5",
  "lab": "elec",
  "index": 5,
  "name": "Voltage divider",
  "goal": "Two equal resistors split 9V in half. Change one resistor and see the reading change.",
  "classes": [
   12
  ]
 },
 {
  "id": "elec-6",
  "lab": "elec",
  "index": 6,
  "name": "Diode: one-way valve",
  "goal": "Current flows only one way. Select the diode and press ↻ Rotate: the LED goes off.",
  "classes": [
   12
  ]
 },
 {
  "id": "elec-7",
  "lab": "elec",
  "index": 7,
  "name": "Capacitor charging",
  "goal": "Switch ON: the capacitor charges slowly through the resistor. Switch OFF: it stays charged.",
  "classes": [
   12
  ]
 },
 {
  "id": "elec-8",
  "lab": "elec",
  "index": 8,
  "name": "Electric motor",
  "goal": "Switch ON: current makes the motor spin. More current = faster.",
  "classes": [
   10
  ]
 },
 {
  "id": "elec-9",
  "lab": "elec",
  "index": 9,
  "name": "Fuse protects a circuit",
  "goal": "Switch ON: a low resistor draws too much current and the fuse blows.",
  "classes": [
   8,
   10
  ]
 },
 {
  "id": "elec-10",
  "lab": "elec",
  "index": 10,
  "name": "Lemon battery",
  "goal": "Three lemon cells in series give 2.7V: enough to dimly light a red LED.",
  "classes": [
   6,
   7,
   8
  ]
 },
 {
  "id": "elec-11",
  "lab": "elec",
  "index": 11,
  "name": "Light sensor (LDR)",
  "goal": "Move the Light slider: the LDR resistance changes and so does the current.",
  "classes": [
   12
  ]
 },
 {
  "id": "elec-12",
  "lab": "elec",
  "index": 12,
  "name": "Dimmer with rheostat",
  "goal": "Select the rheostat and press ± Value: more resistance = dimmer bulb.",
  "classes": [
   10,
   12
  ]
 },
 {
  "id": "chem-0",
  "lab": "chem",
  "index": 0,
  "name": "Acid, water & base with indicator",
  "goal": "Three beakers with universal indicator. Select the NaOH beaker, press ↪ Pour into, tap the acid beaker: it turns green.",
  "classes": [
   7,
   8,
   10
  ]
 },
 {
  "id": "chem-1",
  "lab": "chem",
  "index": 1,
  "name": "Litmus test",
  "goal": "Acids turn litmus red, bases turn it blue.",
  "classes": [
   7,
   8,
   10
  ]
 },
 {
  "id": "chem-2",
  "lab": "chem",
  "index": 2,
  "name": "Baking-soda volcano",
  "goal": "Pick Baking soda and tap the beaker 2–3 times: CO₂ fizz.",
  "classes": [
   6,
   7,
   8,
   10
  ]
 },
 {
  "id": "chem-3",
  "lab": "chem",
  "index": 3,
  "name": "Test for CO₂ with lime water",
  "goal": "Add Baking soda: the CO₂ turns lime water milky.",
  "classes": [
   10
  ]
 },
 {
  "id": "chem-4",
  "lab": "chem",
  "index": 4,
  "name": "Magnesium + acid",
  "goal": "Add Magnesium ribbon: fast hydrogen bubbles and the beaker warms up.",
  "classes": [
   10
  ]
 },
 {
  "id": "chem-5",
  "lab": "chem",
  "index": 5,
  "name": "Zinc + acid (hydrogen)",
  "goal": "Add Zinc granules: steady hydrogen bubbles.",
  "classes": [
   10
  ]
 },
 {
  "id": "chem-6",
  "lab": "chem",
  "index": 6,
  "name": "Starch test with iodine",
  "goal": "Add Iodine to both tubes: only the starch tube turns blue-black.",
  "classes": [
   9,
   12
  ]
 },
 {
  "id": "chem-7",
  "lab": "chem",
  "index": 7,
  "name": "Metal displacement",
  "goal": "Add an Iron nail to the first tube and Zinc to the second, then press ⏩ +1 min.",
  "classes": [
   8,
   10
  ]
 },
 {
  "id": "chem-8",
  "lab": "chem",
  "index": 8,
  "name": "Elephant-toothpaste foam",
  "goal": "Add Yeast: oxygen foam rises.",
  "classes": [
   9,
   11
  ]
 },
 {
  "id": "chem-9",
  "lab": "chem",
  "index": 9,
  "name": "Permanganate + peroxide",
  "goal": "Add H₂O₂: the purple KMnO₄ fades while oxygen bubbles.",
  "classes": [
   11,
   12
  ]
 },
 {
  "id": "chem-10",
  "lab": "chem",
  "index": 10,
  "name": "Blue solid & deep-blue complex",
  "goal": "Add NaOH to the first tube (pale-blue solid) and Ammonia to the second (deep blue).",
  "classes": [
   11,
   12
  ]
 },
 {
  "id": "chem-11",
  "lab": "chem",
  "index": 11,
  "name": "Chloride test (AgCl)",
  "goal": "Add Salt solution: white curdy precipitate.",
  "classes": [
   11,
   12
  ]
 },
 {
  "id": "chem-12",
  "lab": "chem",
  "index": 12,
  "name": "Sulphate test (BaSO₄)",
  "goal": "Add H₂SO₄: white precipitate.",
  "classes": [
   11,
   12
  ]
 },
 {
  "id": "chem-13",
  "lab": "chem",
  "index": 13,
  "name": "Golden rain",
  "goal": "Add Potassium iodide: golden-yellow precipitate.",
  "classes": [
   10,
   11
  ]
 },
 {
  "id": "chem-14",
  "lab": "chem",
  "index": 14,
  "name": "Iron(III) tests",
  "goal": "Add NaOH to the first tube (brown solid) and KSCN to the second (blood red).",
  "classes": [
   12
  ]
 },
 {
  "id": "chem-15",
  "lab": "chem",
  "index": 15,
  "name": "Chalk from two solutions",
  "goal": "Add Calcium chloride: white CaCO₃ forms.",
  "classes": [
   10
  ]
 },
 {
  "id": "chem-16",
  "lab": "chem",
  "index": 16,
  "name": "Hypo + acid (turns cloudy)",
  "goal": "Add HCl, then press ⏩ +1 min: the clear liquid turns cloudy yellow.",
  "classes": [
   11,
   12
  ]
 },
 {
  "id": "chem-17",
  "lab": "chem",
  "index": 17,
  "name": "Benedict's test for sugar",
  "goal": "Select the first tube and press 🔥 Heat: brick-red. The second tube (no sugar) stays blue.",
  "classes": [
   12
  ]
 },
 {
  "id": "chem-18",
  "lab": "chem",
  "index": 18,
  "name": "Biuret test for protein",
  "goal": "Violet colour appears only where egg white (protein) is present.",
  "classes": [
   12
  ]
 },
 {
  "id": "chem-19",
  "lab": "chem",
  "index": 19,
  "name": "Electrolysis of water",
  "goal": "Watch the gas collect: hydrogen is double the oxygen. (Press ⚡ Electrolyse to switch off/on.)",
  "classes": [
   8,
   9,
   10
  ]
 },
 {
  "id": "chem-20",
  "lab": "chem",
  "index": 20,
  "name": "Boiling water",
  "goal": "Select the beaker and press 🔥 Heat. At 100 °C it boils and the level drops.",
  "classes": [
   6,
   7,
   9
  ]
 },
 {
  "id": "chem-21",
  "lab": "chem",
  "index": 21,
  "name": "Density tower",
  "goal": "Honey, water and oil stay in separate layers because of different densities.",
  "classes": [
   6,
   7,
   9
  ]
 },
 {
  "id": "chem-22",
  "lab": "chem",
  "index": 22,
  "name": "Egg: sink or float",
  "goal": "Fresh water: the egg sinks. Very salty water: the egg floats.",
  "classes": [
   6,
   7,
   9
  ]
 },
 {
  "id": "chem-23",
  "lab": "chem",
  "index": 23,
  "name": "Egg in vinegar",
  "goal": "Press ⏩ +1 min a few times: bubbles cover the egg and the shell dissolves.",
  "classes": [
   8,
   9
  ]
 },
 {
  "id": "chem-24",
  "lab": "chem",
  "index": 24,
  "name": "Diffusion",
  "goal": "The purple spreads slowly. Press 🌀 Stir or ⏩ +1 min to speed it up.",
  "classes": [
   6,
   7,
   9
  ]
 },
 {
  "id": "chem-25",
  "lab": "chem",
  "index": 25,
  "name": "Grow alum crystals",
  "goal": "Press 🔥 Heat until it dissolves (70 °C+), press 🔥 again to stop, then ⏩ +1 min a few times.",
  "classes": [
   6,
   7,
   8
  ]
 },
 {
  "id": "chem-26",
  "lab": "chem",
  "index": 26,
  "name": "Rusting of iron",
  "goal": "Press ⏭ +1 day several times: salt water rusts fastest, oil prevents rust.",
  "classes": [
   6,
   7,
   8,
   10
  ]
 },
 {
  "id": "chem-27",
  "lab": "chem",
  "index": 27,
  "name": "Phenolphthalein turns pink",
  "goal": "Add NaOH: pink! Then add HCl until it turns colourless again.",
  "classes": [
   10
  ]
 },
 {
  "id": "chem-28",
  "lab": "chem",
  "index": 28,
  "name": "Red-cabbage pH rainbow",
  "goal": "Red cabbage juice changes colour with pH: pink, purple, green, yellow.",
  "classes": [
   7,
   8
  ]
 },
 {
  "id": "chem-29",
  "lab": "chem",
  "index": 29,
  "name": "Turmeric and a base",
  "goal": "Add NaOH: yellow turmeric turns red-brown.",
  "classes": [
   7,
   8
  ]
 },
 {
  "id": "chem-30",
  "lab": "chem",
  "index": 30,
  "name": "Dissolving",
  "goal": "Add Salt to one beaker and Sugar to the other. Both dissolve.",
  "classes": [
   6,
   7
  ]
 },
 {
  "id": "chem-31",
  "lab": "chem",
  "index": 31,
  "name": "Neutralisation gives heat",
  "goal": "Select the NaOH beaker, press ↪ Pour into, tap the HCl beaker: the temperature rises.",
  "classes": [
   10
  ]
 },
 {
  "id": "phy-0",
  "lab": "phy",
  "index": 0,
  "name": "Free fall",
  "goal": "Drop a heavy ball and a feather. Air drag slows the feather; in a vacuum both land together. Try other planets!",
  "classes": [
   9,
   11
  ]
 },
 {
  "id": "phy-1",
  "lab": "phy",
  "index": 1,
  "name": "Projectile motion",
  "goal": "Aim the cannon to hit the target. 45° gives the longest range. Press Run to fire.",
  "classes": [
   11
  ]
 },
 {
  "id": "phy-2",
  "lab": "phy",
  "index": 2,
  "name": "Simple pendulum",
  "goal": "The period depends on length and gravity, not on mass. Measured period vs the formula T = 2π√(L/g).",
  "classes": [
   9,
   11
  ]
 },
 {
  "id": "phy-3",
  "lab": "phy",
  "index": 3,
  "name": "Inclined plane & friction",
  "goal": "A block on a slope: weight, normal force and friction. It slides only when tan θ > μ. Press Run to release.",
  "classes": [
   9,
   11
  ]
 },
 {
  "id": "phy-4",
  "lab": "phy",
  "index": 4,
  "name": "Spring & mass (SHM)",
  "goal": "A mass on a spring oscillates with T = 2π√(m/k). Stiffer spring = faster. Add damping to see it fade.",
  "classes": [
   11
  ]
 },
 {
  "id": "phy-5",
  "lab": "phy",
  "index": 5,
  "name": "Collisions & momentum",
  "goal": "Two carts collide. Momentum is always conserved; kinetic energy only when bounciness = 1.",
  "classes": [
   9,
   11
  ]
 },
 {
  "id": "phy-6",
  "lab": "phy",
  "index": 6,
  "name": "Atwood machine (pulley)",
  "goal": "Two masses over a pulley. a = (m₂−m₁)g/(m₁+m₂). Equal masses balance. Press Run to release.",
  "classes": [
   11
  ]
 },
 {
  "id": "phy-7",
  "lab": "phy",
  "index": 7,
  "name": "Lever & balance",
  "goal": "Balance the seesaw: it is level when weight₁×distance₁ = weight₂×distance₂ (moments).",
  "classes": [
   8,
   9,
   11
  ]
 },
 {
  "id": "phy-8",
  "lab": "phy",
  "index": 8,
  "name": "Buoyancy (Archimedes)",
  "goal": "A block floats if its density is less than the liquid. Submerged fraction = ρ(object)/ρ(liquid). Press Run to drop it.",
  "classes": [
   9
  ]
 },
 {
  "id": "phy-9",
  "lab": "phy",
  "index": 9,
  "name": "Newton's cradle",
  "goal": "Momentum and energy pass through the balls: lift n balls on one side and n balls fly out the other side.",
  "classes": [
   9,
   11
  ]
 },
 {
  "id": "phy-10",
  "lab": "phy",
  "index": 10,
  "name": "Reflection of light",
  "goal": "Angle of incidence = angle of reflection (measured from the normal). Tilt the mirror: the beam turns twice as much.",
  "classes": [
   8,
   10
  ]
 },
 {
  "id": "phy-11",
  "lab": "phy",
  "index": 11,
  "name": "Refraction & total internal reflection",
  "goal": "Light bends entering glass (Snell: sin i = n sin r). Mode 1: inside glass beyond the critical angle all light reflects back!",
  "classes": [
   10,
   12
  ]
 },
 {
  "id": "phy-12",
  "lab": "phy",
  "index": 12,
  "name": "Convex lens & image",
  "goal": "Three rays locate the image: 1/v = 1/f − 1/u. Beyond 2F the image is small & inverted; inside F it is virtual & upright.",
  "classes": [
   10,
   12
  ]
 },
 {
  "id": "phy-13",
  "lab": "phy",
  "index": 13,
  "name": "Prism dispersion",
  "goal": "White light splits into a rainbow because violet bends more than red. Change the beam angle or the prism angle.",
  "classes": [
   10,
   12
  ]
 },
 {
  "id": "phy-14",
  "lab": "phy",
  "index": 14,
  "name": "Magnetic field (iron filings)",
  "goal": "Iron filings show the field lines: they leave N and enter S. Drag the magnet. 2nd magnet: 1 = attract, 2 = repel.",
  "classes": [
   6,
   7,
   10,
   12
  ]
 },
 {
  "id": "phy-15",
  "lab": "phy",
  "index": 15,
  "name": "Standing waves on a string",
  "goal": "Fixed ends only allow whole half-wavelengths: L = nλ/2, f = n·v/2L. Nodes stay still, antinodes swing most. (Slowed down.)",
  "classes": [
   11,
   12
  ]
 },
 {
  "id": "chem-32",
  "lab": "chem",
  "index": 32,
  "name": "Iodide tests (NaI)",
  "goal": "Add AgNO₃ to the first beaker (pale-yellow AgI). In the second add H₂O₂ (brown iodine), then Starch (blue-black).",
  "classes": [
   11,
   12
  ]
 },
 {
  "id": "chem-33",
  "lab": "chem",
  "index": 33,
  "name": "Cold pack: ammonium chloride",
  "goal": "Add Ammonium chloride to the water and watch the temperature fall: dissolving can absorb heat.",
  "classes": [
   9,
   10
  ]
 },
 {
  "id": "chem-34",
  "lab": "chem",
  "index": 34,
  "name": "Oxygen from a MnO₂ catalyst",
  "goal": "Add Manganese dioxide to hydrogen peroxide: oxygen foam forms but the MnO₂ is not used up.",
  "classes": [
   9,
   10,
   11
  ]
 }
];
export const EXP_BY_ID = EXPERIMENTS.reduce((a, e) => { a[e.id] = e; return a; }, {});
// classes are only a suggestion (boards and schools differ)
export const CLASS_PACKS = [
  { id: 'c6-8', title: 'Class 6-8 basics', classes: [6, 7, 8] },
  { id: 'c9', title: 'Class 9', classes: [9] },
  { id: 'c10', title: 'Class 10', classes: [10] },
  { id: 'c11', title: 'Class 11', classes: [11] },
  { id: 'c12', title: 'Class 12', classes: [12] },
];
export const packExperiments = (pack) => EXPERIMENTS.filter((e) => e.classes.some((c) => pack.classes.includes(c)));
