// Predict question (q/o/a/w) and 2 viva questions (v) for every experiment id. Simple English.
export const QUIZ = {
 "elec-0": {
  "q": "Two 1.5 V cells in series, switch closed: what is the supply voltage?",
  "o": [
   "1.5 V",
   "3 V",
   "0 V"
  ],
  "a": 1,
  "w": "Cells in series add their voltages: 1.5 + 1.5 = 3 V, so the bulb glows.",
  "v": [
   [
    "Why must a circuit be closed for current to flow?",
    "Current needs a complete loop from the + terminal back to the - terminal."
   ],
   [
    "Which way does conventional current flow?",
    "From the positive terminal of the battery, through the circuit, to the negative terminal."
   ]
  ]
 },
 "elec-1": {
  "q": "What happens to a red LED connected straight to 9 V with no resistor?",
  "o": [
   "It glows normally",
   "It burns out",
   "Nothing"
  ],
  "a": 1,
  "w": "Once an LED conducts its resistance is very low, so without a resistor the current is too large and destroys it.",
  "v": [
   [
    "Why use a series resistor with an LED?",
    "To limit the current to a safe value (about 10-20 mA)."
   ],
   [
    "How do you choose that resistor?",
    "R = (supply voltage - LED voltage) / current."
   ]
  ]
 },
 "elec-2": {
  "q": "Two identical bulbs in series: compared with one bulb, each bulb is...",
  "o": [
   "Brighter",
   "The same",
   "Dimmer"
  ],
  "a": 2,
  "w": "In series the voltage is shared and the same current flows, so each bulb gets less voltage and glows dimmer.",
  "v": [
   [
    "In a series circuit what is the same everywhere?",
    "The current."
   ],
   [
    "If one bulb in a series circuit breaks, what happens?",
    "The circuit opens and all bulbs go off."
   ]
  ]
 },
 "elec-3": {
  "q": "Two identical bulbs in parallel on a battery: each bulb is...",
  "o": [
   "Dimmer than one bulb",
   "As bright as one bulb",
   "Off"
  ],
  "a": 1,
  "w": "Each branch is across the full battery voltage, so each bulb glows as it would alone (the battery just gives more total current).",
  "v": [
   [
    "In a parallel circuit what is the same across every branch?",
    "The voltage."
   ],
   [
    "Why are house lights wired in parallel?",
    "So each lamp gets full voltage and one failing lamp does not switch off the others."
   ]
  ]
 },
 "elec-4": {
  "q": "If you double the resistance and keep the voltage the same, the current...",
  "o": [
   "Doubles",
   "Halves",
   "Stays the same"
  ],
  "a": 1,
  "w": "Ohm's law: I = V / R. Doubling R halves I.",
  "v": [
   [
    "State Ohm's law.",
    "At constant temperature the current through a conductor is proportional to the voltage across it: V = I x R."
   ],
   [
    "What is the unit of resistance?",
    "Ohm."
   ]
  ]
 },
 "elec-5": {
  "q": "Two equal resistors on 9 V: the voltage across one of them is about...",
  "o": [
   "9 V",
   "4.5 V",
   "0 V"
  ],
  "a": 1,
  "w": "The same current flows through both, so the voltage divides in the ratio of the resistances: half of 9 V each.",
  "v": [
   [
    "Write the voltage divider formula.",
    "V_out = V_in x R2 / (R1 + R2)."
   ],
   [
    "Where is a voltage divider used?",
    "In sensor circuits (like an LDR) and to get a lower voltage from a higher one."
   ]
  ]
 },
 "elec-6": {
  "q": "If you reverse the diode in the circuit, the LED will...",
  "o": [
   "Glow brighter",
   "Go off",
   "Burn"
  ],
  "a": 1,
  "w": "A diode conducts in one direction only (forward bias). Reversed, it blocks the current.",
  "v": [
   [
    "What is a diode?",
    "A component that lets current flow in one direction only."
   ],
   [
    "Which end of a diode is the cathode?",
    "The end with the band, where the current leaves."
   ]
  ]
 },
 "elec-7": {
  "q": "When the switch is closed, the capacitor voltage will...",
  "o": [
   "Jump to 9 V at once",
   "Rise slowly to 9 V",
   "Stay at 0 V"
  ],
  "a": 1,
  "w": "Charge flows in through the resistor, so the capacitor charges gradually. Bigger R or C means slower charging (time constant RC).",
  "v": [
   [
    "What does a capacitor store?",
    "Electric charge (energy in an electric field)."
   ],
   [
    "What is the time constant of an RC circuit?",
    "tau = R x C."
   ]
  ]
 },
 "elec-8": {
  "q": "If the current through the motor increases, it will spin...",
  "o": [
   "Slower",
   "Faster",
   "The same"
  ],
  "a": 1,
  "w": "More current gives a stronger magnetic force on the coil, so the motor turns faster.",
  "v": [
   [
    "What energy change happens in a motor?",
    "Electrical energy changes to mechanical (kinetic) energy."
   ],
   [
    "What happens if you reverse the battery?",
    "The motor spins the other way."
   ]
  ]
 },
 "elec-9": {
  "q": "A very low resistance draws a huge current. The fuse will...",
  "o": [
   "Get stronger",
   "Melt and cut the circuit",
   "Do nothing"
  ],
  "a": 1,
  "w": "A fuse wire melts when the current is too high, opening the circuit and protecting the other parts.",
  "v": [
   [
    "Why is a fuse placed in series?",
    "So the whole circuit current passes through it and it can break the circuit."
   ],
   [
    "What is a short circuit?",
    "A path of very low resistance that lets a very large current flow."
   ]
  ]
 },
 "elec-10": {
  "q": "Can three lemon cells (about 0.9 V each) light a red LED that needs about 1.9 V?",
  "o": [
   "No, never",
   "Yes, but dimly",
   "Yes, very brightly"
  ],
  "a": 1,
  "w": "In series they give about 2.7 V, above the LED's threshold, but their internal resistance is high, so the current is small and the LED is dim.",
  "v": [
   [
    "What makes a lemon cell work?",
    "Two different metals in an acidic juice form a chemical cell."
   ],
   [
    "Why is the current so small?",
    "The lemon cell has a high internal resistance."
   ]
  ]
 },
 "elec-11": {
  "q": "When the light on an LDR gets dimmer, its resistance...",
  "o": [
   "Decreases",
   "Increases",
   "Stays the same"
  ],
  "a": 1,
  "w": "An LDR has high resistance in the dark and low resistance in bright light, so the current changes with the light.",
  "v": [
   [
    "What does LDR stand for?",
    "Light Dependent Resistor."
   ],
   [
    "Give one use of an LDR.",
    "Automatic street lights that switch on in the dark."
   ]
  ]
 },
 "elec-12": {
  "q": "Increasing the rheostat resistance makes the bulb...",
  "o": [
   "Brighter",
   "Dimmer",
   "No change"
  ],
  "a": 1,
  "w": "More resistance reduces the current, so the bulb gets less power and dims.",
  "v": [
   [
    "What is a rheostat?",
    "A variable resistor used to change the current."
   ],
   [
    "Name an everyday use.",
    "Fan regulators and dimmers."
   ]
  ]
 },
 "chem-0": {
  "q": "Universal indicator in dilute HCl turns...",
  "o": [
   "Red",
   "Green",
   "Blue or violet"
  ],
  "a": 0,
  "w": "Acids give red or orange with universal indicator, neutral is green, and bases are blue or violet.",
  "v": [
   [
    "What is an indicator?",
    "A substance that changes colour in acids and bases."
   ],
   [
    "Which pH is neutral?",
    "pH 7."
   ]
  ]
 },
 "chem-1": {
  "q": "Blue litmus paper dipped in vinegar turns...",
  "o": [
   "Red",
   "Stays blue",
   "Green"
  ],
  "a": 0,
  "w": "Acids turn blue litmus red. Bases turn red litmus blue.",
  "v": [
   [
    "Which litmus change shows a base?",
    "Red litmus turns blue."
   ],
   [
    "Name a natural acid in food.",
    "Citric acid in lemon or acetic acid in vinegar."
   ]
  ]
 },
 "chem-2": {
  "q": "Baking soda added to vinegar gives bubbles of...",
  "o": [
   "Oxygen",
   "Carbon dioxide",
   "Hydrogen"
  ],
  "a": 1,
  "w": "Acid + sodium bicarbonate gives a salt, water and carbon dioxide gas, which makes the fizz.",
  "v": [
   [
    "What type of reaction is it?",
    "Acid + carbonate gives salt + water + carbon dioxide."
   ],
   [
    "How can you test the gas?",
    "Pass it through lime water: it turns milky."
   ]
  ]
 },
 "chem-3": {
  "q": "CO2 passed through lime water makes it...",
  "o": [
   "Milky",
   "Pink",
   "Clear green"
  ],
  "a": 0,
  "w": "CO2 + Ca(OH)2 gives CaCO3 (white, insoluble) + H2O, so the lime water turns milky.",
  "v": [
   [
    "What is lime water?",
    "A solution of calcium hydroxide."
   ],
   [
    "What happens with excess CO2?",
    "The milkiness goes away as soluble calcium bicarbonate forms."
   ]
  ]
 },
 "chem-4": {
  "q": "Magnesium ribbon in hydrochloric acid gives off...",
  "o": [
   "Hydrogen",
   "Oxygen",
   "Chlorine"
  ],
  "a": 0,
  "w": "Mg + 2HCl gives MgCl2 + H2. The gas is hydrogen, and the reaction releases heat.",
  "v": [
   [
    "How do you test hydrogen?",
    "A lit splinter burns with a pop sound."
   ],
   [
    "Is the reaction exothermic or endothermic?",
    "Exothermic: heat is released."
   ]
  ]
 },
 "chem-5": {
  "q": "Compared with magnesium, zinc reacts with dilute acid...",
  "o": [
   "More vigorously",
   "More slowly",
   "Not at all"
  ],
  "a": 1,
  "w": "Magnesium is higher in the reactivity series, so zinc gives hydrogen more slowly.",
  "v": [
   [
    "What is the reactivity series?",
    "A list of metals arranged by how readily they react."
   ],
   [
    "Which common metal does not react with dilute acids?",
    "Copper."
   ]
  ]
 },
 "chem-6": {
  "q": "Iodine solution turns blue-black with...",
  "o": [
   "Sugar",
   "Starch",
   "Salt"
  ],
  "a": 1,
  "w": "Iodine forms a blue-black complex with starch, so it is the test for starch.",
  "v": [
   [
    "Name a food that gives this test.",
    "Potato, rice or bread."
   ],
   [
    "What colour is iodine solution normally?",
    "Brown or yellow-brown."
   ]
  ]
 },
 "chem-7": {
  "q": "An iron nail in blue copper sulphate solution gets coated with...",
  "o": [
   "Zinc",
   "Copper",
   "Carbon"
  ],
  "a": 1,
  "w": "Iron is more reactive than copper so it displaces it: Fe + CuSO4 gives FeSO4 + Cu. The blue colour fades.",
  "v": [
   [
    "What type of reaction is it?",
    "A displacement reaction."
   ],
   [
    "Why does the solution turn pale green?",
    "Green iron(II) sulphate forms as the blue copper sulphate is used up."
   ]
  ]
 },
 "chem-8": {
  "q": "Yeast mixed with hydrogen peroxide makes foam of...",
  "o": [
   "Oxygen gas",
   "Carbon dioxide",
   "Steam only"
  ],
  "a": 0,
  "w": "Yeast contains catalase, an enzyme that breaks 2H2O2 into water and oxygen gas, which makes the foam.",
  "v": [
   [
    "What is a catalyst?",
    "A substance that speeds up a reaction without being used up."
   ],
   [
    "Is the reaction exothermic?",
    "Yes, it gives out some heat."
   ]
  ]
 },
 "chem-9": {
  "q": "Purple potassium permanganate with hydrogen peroxide...",
  "o": [
   "Gets darker",
   "Loses its purple colour",
   "Turns blue"
  ],
  "a": 1,
  "w": "H2O2 reduces permanganate to almost colourless manganese compounds while releasing oxygen.",
  "v": [
   [
    "Why is KMnO4 purple?",
    "The permanganate ion absorbs green light so it looks purple."
   ],
   [
    "What does reduced mean here?",
    "It gains electrons."
   ]
  ]
 },
 "chem-10": {
  "q": "Adding NaOH to copper sulphate gives a...",
  "o": [
   "Pale blue solid",
   "Red gas",
   "Clear colourless liquid"
  ],
  "a": 0,
  "w": "CuSO4 + 2NaOH gives Cu(OH)2 (pale blue precipitate) + Na2SO4. Ammonia instead gives a deep-blue complex.",
  "v": [
   [
    "What is a precipitate?",
    "An insoluble solid formed when two solutions react."
   ],
   [
    "What gives the deep-blue colour with ammonia?",
    "The complex ion Cu(NH3)4 2+."
   ]
  ]
 },
 "chem-11": {
  "q": "Silver nitrate + sodium chloride gives a...",
  "o": [
   "White precipitate",
   "Yellow gas",
   "Blue solution"
  ],
  "a": 0,
  "w": "AgNO3 + NaCl gives AgCl (white curdy precipitate) + NaNO3. This is the test for chloride ions.",
  "v": [
   [
    "What does the white solid show?",
    "That chloride ions are present."
   ],
   [
    "Does AgCl dissolve in water?",
    "No, it is insoluble."
   ]
  ]
 },
 "chem-12": {
  "q": "Barium chloride + sulphuric acid gives a...",
  "o": [
   "White precipitate",
   "Green solution",
   "Brown gas"
  ],
  "a": 0,
  "w": "BaCl2 + H2SO4 gives BaSO4 (white, insoluble) + 2HCl. It is the test for sulphate ions.",
  "v": [
   [
    "Name the white solid.",
    "Barium sulphate."
   ],
   [
    "Are barium compounds safe?",
    "Soluble barium salts are poisonous: only handle them in a real lab with a teacher."
   ]
  ]
 },
 "chem-13": {
  "q": "Lead nitrate + potassium iodide gives yellow crystals of...",
  "o": [
   "Lead iodide",
   "Lead oxide",
   "Iodine"
  ],
  "a": 0,
  "w": "Pb(NO3)2 + 2KI gives PbI2 (yellow precipitate) + 2KNO3. On heating and cooling it makes golden rain crystals.",
  "v": [
   [
    "What type of reaction is it?",
    "A double displacement (precipitation) reaction."
   ],
   [
    "Why must lead nitrate be handled carefully?",
    "Lead compounds are toxic."
   ]
  ]
 },
 "chem-14": {
  "q": "Iron(III) chloride with KSCN gives a...",
  "o": [
   "Blood-red colour",
   "Blue solid",
   "White gas"
  ],
  "a": 0,
  "w": "Fe3+ + SCN- gives a blood-red complex: the test for iron(III). With NaOH it gives a reddish-brown precipitate.",
  "v": [
   [
    "What colour is Fe(OH)3?",
    "Reddish-brown."
   ],
   [
    "What is Fe3+ called?",
    "Ferric ion, iron(III)."
   ]
  ]
 },
 "chem-15": {
  "q": "Sodium carbonate + calcium chloride gives a white solid of...",
  "o": [
   "Calcium carbonate",
   "Sodium chloride",
   "Calcium oxide"
  ],
  "a": 0,
  "w": "Na2CO3 + CaCl2 gives CaCO3 (chalk, insoluble) + 2NaCl.",
  "v": [
   [
    "What is chalk made of?",
    "Calcium carbonate."
   ],
   [
    "How can you separate the solid?",
    "By filtration."
   ]
  ]
 },
 "chem-16": {
  "q": "Sodium thiosulphate + HCl turns the clear liquid...",
  "o": [
   "Cloudy yellow",
   "Blue",
   "Red"
  ],
  "a": 0,
  "w": "Na2S2O3 + 2HCl gives S (fine yellow sulphur) + SO2 + H2O + 2NaCl. The sulphur makes the liquid cloudy.",
  "v": [
   [
    "What makes it cloudy?",
    "Tiny particles of sulphur."
   ],
   [
    "How does concentration change the speed?",
    "Higher concentration reacts faster."
   ]
  ]
 },
 "chem-17": {
  "q": "Benedict's solution with glucose, after heating, turns...",
  "o": [
   "Brick-red or orange",
   "Stays blue",
   "Black"
  ],
  "a": 0,
  "w": "Reducing sugars such as glucose reduce Cu2+ to red copper(I) oxide on heating, giving a brick-red precipitate.",
  "v": [
   [
    "What does a blue result mean?",
    "No reducing sugar is present."
   ],
   [
    "Name a reducing sugar.",
    "Glucose, fructose or maltose."
   ]
  ]
 },
 "chem-18": {
  "q": "Biuret reagent turns violet with...",
  "o": [
   "Protein",
   "Starch",
   "Fat"
  ],
  "a": 0,
  "w": "The peptide bonds in proteins form a violet complex with copper ions in alkaline solution.",
  "v": [
   [
    "Which food gives this test?",
    "Egg white, milk or pulses."
   ],
   [
    "Which bond is detected?",
    "The peptide bond."
   ]
  ]
 },
 "chem-19": {
  "q": "In electrolysis of water the gas volumes at the electrodes are...",
  "o": [
   "Hydrogen is double oxygen",
   "Equal",
   "Oxygen is double hydrogen"
  ],
  "a": 0,
  "w": "2H2O gives 2H2 + O2, so hydrogen (at the cathode) is twice the volume of oxygen (at the anode).",
  "v": [
   [
    "Why add salt or acid?",
    "Pure water conducts poorly; ions make it conduct."
   ],
   [
    "Which electrode gives hydrogen?",
    "The negative electrode (cathode)."
   ]
  ]
 },
 "chem-20": {
  "q": "Pure water boils at normal pressure at...",
  "o": [
   "50 C",
   "100 C",
   "150 C"
  ],
  "a": 1,
  "w": "Water boils at 100 C at sea-level pressure. The temperature stays constant while it boils because the heat goes into changing state.",
  "v": [
   [
    "What is evaporation?",
    "Slow change of liquid to vapour at the surface at any temperature."
   ],
   [
    "What is the heat absorbed during boiling called?",
    "Latent heat of vaporisation."
   ]
  ]
 },
 "chem-21": {
  "q": "Honey, water and oil in one beaker: the top layer is...",
  "o": [
   "Honey",
   "Water",
   "Oil"
  ],
  "a": 2,
  "w": "Oil is the least dense and floats on top. Honey is the densest and sinks to the bottom.",
  "v": [
   [
    "Define density.",
    "Mass per unit volume."
   ],
   [
    "Why do oil and water not mix?",
    "Oil is non-polar and water is polar, so they do not dissolve in each other."
   ]
  ]
 },
 "chem-22": {
  "q": "An egg in plain water...",
  "o": [
   "Sinks",
   "Floats",
   "Hovers in the middle"
  ],
  "a": 0,
  "w": "The egg is denser than fresh water so it sinks. In very salty water the liquid becomes denser than the egg, so the egg floats.",
  "v": [
   [
    "Why does the egg float in salt water?",
    "Salt water has a higher density than the egg."
   ],
   [
    "State the condition for floating.",
    "An object floats if its density is less than the liquid's density."
   ]
  ]
 },
 "chem-23": {
  "q": "An egg left in vinegar slowly loses its...",
  "o": [
   "Shell",
   "Yolk",
   "Colour only"
  ],
  "a": 0,
  "w": "Vinegar (acetic acid) reacts with the calcium carbonate of the shell, giving CO2 bubbles and dissolving the shell.",
  "v": [
   [
    "Which gas forms on the shell?",
    "Carbon dioxide."
   ],
   [
    "What is the shell made of?",
    "Calcium carbonate."
   ]
  ]
 },
 "chem-24": {
  "q": "A purple crystal in still water: the colour spreads...",
  "o": [
   "Slowly everywhere",
   "Never",
   "Only upward"
  ],
  "a": 0,
  "w": "Particles move randomly and spread from high to low concentration: diffusion. Stirring speeds it up.",
  "v": [
   [
    "Define diffusion.",
    "Spreading of particles from higher to lower concentration."
   ],
   [
    "Does heat speed up diffusion?",
    "Yes, particles move faster at higher temperature."
   ]
  ]
 },
 "chem-25": {
  "q": "Alum crystals grow when a hot saturated solution is...",
  "o": [
   "Cooled",
   "Boiled more",
   "Frozen only"
  ],
  "a": 0,
  "w": "Less alum can stay dissolved in cold water, so the extra comes out as crystals.",
  "v": [
   [
    "What is a saturated solution?",
    "One that cannot dissolve any more solute at that temperature."
   ],
   [
    "What is alum also called?",
    "Phitkari (potassium aluminium sulphate)."
   ]
  ]
 },
 "chem-26": {
  "q": "Which nail rusts fastest?",
  "o": [
   "One in oil",
   "One in salty water",
   "One in dry air"
  ],
  "a": 1,
  "w": "Rusting needs iron, oxygen and water, and salt speeds it up. Oil keeps air away so little rust forms.",
  "v": [
   [
    "What two things are needed for rusting?",
    "Oxygen (air) and water."
   ],
   [
    "Give one way to prevent rusting.",
    "Painting, oiling, galvanising or using stainless steel."
   ]
  ]
 },
 "chem-27": {
  "q": "Phenolphthalein in a base turns...",
  "o": [
   "Pink",
   "Yellow",
   "Green"
  ],
  "a": 0,
  "w": "It is colourless in acids and neutral solutions and pink in bases (above about pH 8.2).",
  "v": [
   [
    "What happens when acid is added back?",
    "The pink colour disappears."
   ],
   [
    "Which titration uses it?",
    "Strong acid with strong base titrations."
   ]
  ]
 },
 "chem-28": {
  "q": "Red-cabbage juice turns pink or red in...",
  "o": [
   "Acid",
   "Base",
   "Pure water"
  ],
  "a": 0,
  "w": "It is a natural indicator: red in acids, purple when neutral, and blue-green to yellow in bases.",
  "v": [
   [
    "What is a natural indicator?",
    "A coloured plant material that changes colour with pH."
   ],
   [
    "Name another natural indicator.",
    "Turmeric, litmus or hibiscus."
   ]
  ]
 },
 "chem-29": {
  "q": "Turmeric solution turns red-brown with...",
  "o": [
   "A base",
   "An acid",
   "Sugar"
  ],
  "a": 0,
  "w": "Turmeric is yellow in acid or neutral solutions and turns reddish in bases, which is why soap makes a turmeric stain turn red.",
  "v": [
   [
    "Why does a turmeric stain turn red with soap?",
    "Soap is basic."
   ],
   [
    "Which substance gives turmeric its colour?",
    "Curcumin."
   ]
  ]
 },
 "chem-30": {
  "q": "When salt dissolves in water, the total mass of the mixture...",
  "o": [
   "Stays the same",
   "Decreases",
   "Increases a lot"
  ],
  "a": 0,
  "w": "Mass is conserved: the salt particles spread among the water particles but nothing is lost.",
  "v": [
   [
    "Define solute and solvent.",
    "The solute is what dissolves; the solvent is what it dissolves in."
   ],
   [
    "Does warm water dissolve more sugar?",
    "Usually yes, solubility rises with temperature."
   ]
  ]
 },
 "chem-31": {
  "q": "Mixing HCl and NaOH makes the mixture...",
  "o": [
   "Warmer",
   "Colder",
   "No change"
  ],
  "a": 0,
  "w": "Neutralisation is exothermic: HCl + NaOH gives NaCl + H2O + heat.",
  "v": [
   [
    "What are the products?",
    "A salt (NaCl) and water."
   ],
   [
    "What is the pH if equal amounts react completely?",
    "About 7, neutral."
   ]
  ]
 },
 "phy-0": {
  "q": "In a vacuum a heavy ball and a feather dropped together...",
  "o": [
   "The heavy ball lands first",
   "Land together",
   "The feather lands first"
  ],
  "a": 1,
  "w": "Without air all objects fall with the same acceleration g. Air drag is what makes a feather fall slowly.",
  "v": [
   [
    "What is g on Earth?",
    "About 9.8 m/s squared."
   ],
   [
    "Why is g smaller on the Moon?",
    "The Moon has less mass so gravity is weaker (about 1.6 m/s squared)."
   ]
  ]
 },
 "phy-1": {
  "q": "For the same speed, which launch angle gives the longest range?",
  "o": [
   "30 degrees",
   "45 degrees",
   "75 degrees"
  ],
  "a": 1,
  "w": "Range R = v squared x sin 2(theta) / g is greatest when sin 2(theta) = 1, that is 45 degrees.",
  "v": [
   [
    "Which part of the velocity stays constant?",
    "The horizontal part (no horizontal force)."
   ],
   [
    "What is the path shape?",
    "A parabola."
   ]
  ]
 },
 "phy-2": {
  "q": "If you make the string 4 times longer, the time period becomes...",
  "o": [
   "2 times",
   "4 times",
   "The same"
  ],
  "a": 0,
  "w": "T = 2 pi sqrt(L/g), so T depends on the square root of L: 4 times L gives 2 times T. The mass does not matter.",
  "v": [
   [
    "Define time period.",
    "The time for one complete oscillation."
   ],
   [
    "Does the mass of the bob change T?",
    "No."
   ]
  ]
 },
 "phy-3": {
  "q": "A block slides down the slope only if...",
  "o": [
   "tan(theta) is greater than mu",
   "mu is greater than tan(theta)",
   "theta is zero"
  ],
  "a": 0,
  "w": "It slides when the pull down the slope (mg sin theta) beats the maximum friction (mu mg cos theta), that is tan(theta) greater than mu.",
  "v": [
   [
    "What is friction?",
    "A force that opposes relative motion between surfaces."
   ],
   [
    "What is the normal force on a slope?",
    "N = mg cos(theta)."
   ]
  ]
 },
 "phy-4": {
  "q": "A stiffer spring (larger k) makes the oscillation...",
  "o": [
   "Faster",
   "Slower",
   "The same"
  ],
  "a": 0,
  "w": "T = 2 pi sqrt(m/k): a larger k gives a shorter time period, so the oscillation is faster.",
  "v": [
   [
    "State Hooke's law.",
    "Extension is proportional to the applied force within the elastic limit."
   ],
   [
    "What is true at the equilibrium position?",
    "Net force is zero and the speed is maximum."
   ]
  ]
 },
 "phy-5": {
  "q": "In any collision, which quantity is always conserved (no outside force)?",
  "o": [
   "Momentum",
   "Kinetic energy",
   "Speed"
  ],
  "a": 0,
  "w": "Momentum is conserved. Kinetic energy is conserved only in perfectly elastic collisions.",
  "v": [
   [
    "Define momentum.",
    "Mass x velocity."
   ],
   [
    "What happens to kinetic energy when the carts stick?",
    "Some is lost as heat and sound."
   ]
  ]
 },
 "phy-6": {
  "q": "If m2 is greater than m1, the heavier mass...",
  "o": [
   "Goes down with acceleration",
   "Stays still",
   "Goes up"
  ],
  "a": 0,
  "w": "a = (m2 - m1) g / (m1 + m2): the heavier mass accelerates downward and the lighter one upward.",
  "v": [
   [
    "What is the acceleration when the masses are equal?",
    "Zero."
   ],
   [
    "Why is the pulley needed?",
    "To change the direction of the string's pull."
   ]
  ]
 },
 "phy-7": {
  "q": "A lever balances when...",
  "o": [
   "Left moment = right moment",
   "Left weight = right weight",
   "Both distances are equal"
  ],
  "a": 0,
  "w": "Principle of moments: clockwise moment = anticlockwise moment (weight x distance) about the pivot.",
  "v": [
   [
    "Define moment of a force.",
    "Force x perpendicular distance from the pivot."
   ],
   [
    "Give an everyday lever.",
    "A seesaw, scissors or a crowbar."
   ]
  ]
 },
 "phy-8": {
  "q": "A block of density 600 kg/m3 in water (1000 kg/m3) will...",
  "o": [
   "Float with 60 % under water",
   "Sink",
   "Float fully above water"
  ],
  "a": 0,
  "w": "An object floats with fraction submerged = density of object / density of liquid = 0.6.",
  "v": [
   [
    "State Archimedes' principle.",
    "Upthrust equals the weight of the liquid displaced."
   ],
   [
    "Why do ships float?",
    "Their shape displaces enough water so the average density is below that of water."
   ]
  ]
 },
 "phy-9": {
  "q": "Lift two balls and release them: how many balls swing out on the other side?",
  "o": [
   "Two",
   "One",
   "Four"
  ],
  "a": 0,
  "w": "Momentum and energy pass through the balls, so the same number leave at the far end.",
  "v": [
   [
    "Which two laws explain it?",
    "Conservation of momentum and of kinetic energy."
   ],
   [
    "Why does it slowly stop?",
    "Energy is lost as heat and sound."
   ]
  ]
 },
 "phy-10": {
  "q": "If the angle of incidence is 40 degrees, the angle of reflection is...",
  "o": [
   "40 degrees",
   "50 degrees",
   "80 degrees"
  ],
  "a": 0,
  "w": "Law of reflection: angle of incidence = angle of reflection (both measured from the normal).",
  "v": [
   [
    "If the mirror turns by d, the reflected ray turns by...",
    "2d."
   ],
   [
    "Which mirrors does a periscope use?",
    "Plane mirrors."
   ]
  ]
 },
 "phy-11": {
  "q": "Light entering glass from air bends...",
  "o": [
   "Towards the normal",
   "Away from the normal",
   "It does not bend"
  ],
  "a": 0,
  "w": "Going into a denser medium the speed drops and the ray bends towards the normal (Snell's law).",
  "v": [
   [
    "When does total internal reflection happen?",
    "When light goes from a denser to a rarer medium at more than the critical angle."
   ],
   [
    "Give a use of total internal reflection.",
    "Optical fibres."
   ]
  ]
 },
 "phy-12": {
  "q": "An object beyond 2F of a convex lens gives an image that is...",
  "o": [
   "Real, inverted and smaller",
   "Virtual and upright",
   "Real and larger"
  ],
  "a": 0,
  "w": "For object distance greater than 2f the image forms between F and 2F on the other side: real, inverted and diminished.",
  "v": [
   [
    "State the lens formula.",
    "1/v - 1/u = 1/f."
   ],
   [
    "When is the image virtual?",
    "When the object is between the lens and F."
   ]
  ]
 },
 "phy-13": {
  "q": "Which colour bends the most in a glass prism?",
  "o": [
   "Violet",
   "Red",
   "Green"
  ],
  "a": 0,
  "w": "Glass has a higher refractive index for violet than for red, so violet is deviated more: dispersion.",
  "v": [
   [
    "What is dispersion?",
    "Splitting of white light into its colours."
   ],
   [
    "Name a natural example.",
    "A rainbow."
   ]
  ]
 },
 "phy-14": {
  "q": "Magnetic field lines outside a bar magnet go from...",
  "o": [
   "North to South",
   "South to North",
   "They have no direction"
  ],
  "a": 0,
  "w": "By convention field lines leave the north pole and enter the south pole, and they never cross.",
  "v": [
   [
    "Do like poles attract or repel?",
    "They repel; unlike poles attract."
   ],
   [
    "What do iron filings show?",
    "The pattern of the magnetic field lines."
   ]
  ]
 },
 "phy-15": {
  "q": "On a string fixed at both ends, a higher harmonic number n makes the wavelength...",
  "o": [
   "Shorter",
   "Longer",
   "Unchanged"
  ],
  "a": 0,
  "w": "Wavelength = 2L / n, so a higher n gives a shorter wavelength and a higher frequency (f = n v / 2L).",
  "v": [
   [
    "What is a node?",
    "A point that does not move in a standing wave."
   ],
   [
    "What is an antinode?",
    "A point of maximum vibration."
   ]
  ]
 },
 "chem-32": {"q": "Silver nitrate added to sodium iodide gives a precipitate that is...", "o": ["Pale yellow", "Blue", "Black"], "a": 0, "w": "AgNO3 + NaI gives AgI (a pale-yellow solid) + NaNO3: the test for iodide ions. Hydrogen peroxide turns iodide into brown iodine, which makes starch blue-black.", "v": [["Which ion does the pale-yellow solid show?", "Iodide ions (I-)."], ["What does starch show in this test?", "Free iodine: it gives a blue-black colour."]]},
 "chem-33": {"q": "Dissolving ammonium chloride in water makes the water...", "o": ["Colder", "Hotter", "No change"], "a": 0, "w": "Dissolving NH4Cl takes in heat from the water (an endothermic process), so the temperature falls. Instant cold packs work this way.", "v": [["Is dissolving ammonium chloride exothermic or endothermic?", "Endothermic: it takes in heat."], ["Name a use of this effect.", "Instant cold packs for sprains."]]},
 "chem-34": {"q": "After the reaction, the manganese dioxide catalyst...", "o": ["Is not used up", "Is completely used up", "Turns into water"], "a": 0, "w": "A catalyst speeds up the reaction but is not consumed: MnO2 speeds the breakdown of 2H2O2 into 2H2O + O2.", "v": [["Name the gas given off.", "Oxygen."], ["How can you show the catalyst is not used up?", "Filter, dry and weigh it: the mass is unchanged."]]}
};
