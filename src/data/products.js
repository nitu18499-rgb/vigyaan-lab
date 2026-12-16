// Store catalogue. Every item is FREE. Icons are MaterialCommunityIcons names (AppIcon falls back safely).
// Add a new item = add ONE line:  id|Name|Category|icon|tags (tags separated by spaces)
export const CATEGORIES = ['All', 'Biology', 'Nature', 'Chemicals', 'Physics', 'Electronics', 'Equipment', 'Materials', 'Space', 'Kitchen'];

const TABLE = `
chana|Chana (Chickpeas)|Biology|seed-outline|bio seed starch
moong|Moong Seeds|Biology|sprout-outline|bio seed starch
wheat|Wheat Seeds|Biology|grain|bio seed starch
rice|Rice Grains|Biology|rice|bio seed starch
rajma|Rajma Beans|Biology|seed|bio seed starch
mustard|Mustard Seeds|Biology|seed-outline|bio seed
sunflower|Sunflower Seeds|Biology|flower-outline|bio seed
maize|Maize Kernels|Biology|corn|bio seed starch
pea|Green Peas|Biology|seed|bio seed starch
leaf|Fresh Leaf|Biology|leaf|bio soft
spinach|Spinach Leaf|Biology|leaf-circle-outline|bio soft
neem|Neem Leaf|Biology|leaf|bio soft
tulsi|Tulsi Leaf|Biology|sprout|bio soft
potato|Potato|Biology|food-variant|bio starch soft
onion|Onion|Biology|circle-slice-8|bio soft
tomato|Tomato|Biology|fruit-cherries|bio soft acid
lemon|Lemon|Biology|fruit-citrus|bio acid soft
apple|Apple|Biology|food-apple|bio soft
banana|Banana|Biology|fruit-pear|bio soft
carrot|Carrot|Biology|carrot|bio soft
sugarcane|Sugarcane|Biology|bamboo|bio soft food
coconut|Coconut|Biology|palm-tree|bio food hard
rose|Rose Flower|Biology|flower|bio soft
cactus|Cactus Cutting|Biology|cactus|bio soft
mushroom|Mushroom|Biology|mushroom-outline|bio soft
yeast|Yeast|Biology|bacteria-outline|bio powder yeast
algae|Pond Algae|Biology|waves|bio liquid
egg|Egg|Biology|egg-outline|bio soft
milk|Milk|Biology|cup|food liquid milk
curd|Curd (Dahi)|Biology|bowl-mix-outline|food soft acid
cotton|Cotton|Biology|cloud-outline|bio soft flammable
feather|Feather|Biology|feather|soft
shell|Seashell|Biology|shell-outline|hard
soil|Garden Soil|Nature|shovel|earth powder
water|Pure Water|Nature|water|water liquid
seawater|Sea Water|Nature|waves|water liquid salty
rainwater|Rain Water|Nature|weather-pouring|water liquid
ice|Ice Cubes|Nature|snowflake|water hard
sand|Sand|Nature|grain|earth powder
clay|Clay|Nature|terrain|earth soft
mud|Mud|Nature|terrain|earth soft
pebbles|Pebbles|Nature|circle-multiple-outline|hard
rock|Rock Sample|Nature|image-filter-hdr|hard
limestone|Limestone|Nature|image-filter-hdr|hard base
pumice|Pumice Stone|Nature|image-filter-hdr|hard
charcoal|Charcoal|Nature|fire|flammable hard
wood|Wood Log|Nature|tree|flammable hard
coal|Coal|Nature|cube|flammable hard
ash|Wood Ash|Nature|blur|powder base
drygrass|Dry Grass|Nature|grass|flammable soft
hcl|Dilute HCl (Acid)|Chemicals|flask-outline|chem acid liquid
h2so4|Dilute Sulphuric Acid|Chemicals|flask-outline|chem acid liquid
vinegar|Vinegar|Chemicals|bottle-tonic-outline|chem acid liquid
citric|Citric Acid|Chemicals|cube-outline|chem acid powder
soda|Baking Soda|Chemicals|shaker-outline|chem base powder
washsoda|Washing Soda|Chemicals|shaker-outline|chem base powder
bakingpowder|Baking Powder|Chemicals|shaker-outline|chem base powder
naoh|Dilute NaOH (Base)|Chemicals|flask-outline|chem base liquid
ammonia|Ammonia Solution|Chemicals|flask-outline|chem base liquid
limewater|Lime Water|Chemicals|cup-water|chem base liquid
salt|Common Salt|Chemicals|cube-outline|chem salt powder
sugar|Sugar|Chemicals|cube-outline|food powder sugar
glucose|Glucose Powder|Chemicals|cube-outline|food powder sugar
starchp|Starch Powder|Chemicals|cube-outline|powder starch
alum|Alum (Phitkari)|Chemicals|cube-outline|chem salt powder
cuso4|Copper Sulphate|Chemicals|cube-outline|chem salt powder cuso4
kmno4|Potassium Permanganate|Chemicals|cube-outline|chem salt powder
iodine|Iodine Solution|Chemicals|eyedropper|chem iodine liquid
litmus|Litmus Paper|Chemicals|file-outline|chem indicator
phenol|Phenolphthalein|Chemicals|eyedropper|chem indicator liquid
uind|Universal Indicator|Chemicals|eyedropper|chem indicator liquid
turmeric|Turmeric Powder|Chemicals|shaker-outline|food indicator powder
cabbage|Red Cabbage Juice|Chemicals|cup|indicator liquid
ethanol|Ethanol|Chemicals|flask-outline|chem liquid flammable
h2o2|Hydrogen Peroxide|Chemicals|flask-outline|chem liquid h2o2
glycerine|Glycerine|Chemicals|flask-outline|chem liquid
soap|Soap|Chemicals|lotion-outline|chem base soft
detergent|Detergent Powder|Chemicals|shaker-outline|chem base powder
zinc|Zinc Granules|Chemicals|cube|metal reactive
magnesium|Magnesium Ribbon|Chemicals|minus|metal reactive flammable
sulphur|Sulphur Powder|Chemicals|cube-outline|chem powder flammable
chalk|Chalk (CaCO3)|Chemicals|pencil|chem base hard
camphor|Camphor|Chemicals|cube-outline|chem flammable
magnet|Bar Magnet|Physics|magnet|magnet metal
ironfilings|Iron Filings|Physics|blur|metal iron powder
laser|Laser Pointer|Physics|laser-pointer|electric light
lensx|Convex Lens|Physics|magnify-plus-outline|lens glass
lensv|Concave Lens|Physics|magnify-minus-outline|lens glass
mirror|Plane Mirror|Physics|mirror|mirror glass
prism|Glass Prism|Physics|triangle-outline|prism glass
tuningfork|Tuning Fork|Physics|tuning-fork|metal
spring|Spring|Physics|reload|metal
pulley|Pulley|Physics|circle-double|metal
ramp|Inclined Plane|Physics|slope-uphill|hard
pendulum|Pendulum Bob|Physics|pendulum|metal
string|String|Physics|chart-line-variant|soft
rubberband|Rubber Band|Physics|circle-outline|soft
balloon|Balloon|Physics|balloon|soft
compass|Compass|Physics|compass-outline|magnet
ball|Rubber Ball|Physics|basketball|soft
marbles|Glass Marbles|Physics|circle-multiple|glass hard
nail|Iron Nail|Physics|hammer|metal iron
foil|Aluminium Foil|Physics|rectangle-outline|metal soft
steelwire|Steel Wire|Physics|chart-line-variant|metal iron
ironrod|Iron Rod|Physics|minus|metal iron hard
slinky|Slinky|Physics|reload|metal
battery|AA Battery|Electronics|battery|electric
bulb|Small Bulb|Electronics|lightbulb-on-outline|electric light
led|LED|Electronics|led-on|electric light
copper|Copper Wire|Electronics|flash|metal wire
resistor|Resistor|Electronics|resistor|electric
capacitor|Capacitor|Electronics|battery-charging|electric
switch|Switch|Electronics|toggle-switch-outline|electric
buzzer|Buzzer|Electronics|bell-ring-outline|electric
motor|DC Motor|Electronics|engine-outline|electric
solarcell|Solar Cell|Electronics|solar-panel|electric light
breadboard|Breadboard|Electronics|view-grid-outline|electric plastic
multimeter|Multimeter|Electronics|gauge|electric
transistor|Transistor|Electronics|chip|electric
diode|Diode|Electronics|chip|electric
speaker|Speaker|Electronics|speaker|electric
fuse|Fuse|Electronics|flash-outline|electric
arduino|Arduino Board|Electronics|developer-board|electric
ldr|LDR Sensor|Electronics|brightness-6|electric
thermistor|Thermistor|Electronics|thermometer|electric
coil|Copper Coil|Electronics|reload|metal wire
transformer|Transformer|Electronics|transmission-tower|electric
dynamo|Hand Generator|Electronics|rotate-3d-variant|electric
testtube|Test Tube|Equipment|test-tube|glass
beaker|Glass Beaker|Equipment|beaker-outline|glass
flask|Conical Flask|Equipment|flask-outline|glass
burette|Burette|Equipment|test-tube|glass
pipette|Pipette|Equipment|eyedropper|glass
funnel|Funnel|Equipment|filter-outline|glass
filterpaper|Filter Paper|Equipment|file-outline|soft flammable
holder|Test Tube Holder|Equipment|tools|metal
tripod|Tripod Stand|Equipment|tripod|metal
bunsen|Bunsen Burner|Equipment|gas-burner|metal
spiritlamp|Spirit Lamp|Equipment|lamp-outline|glass flammable
candle|Candle|Equipment|candle|wax flammable
thermo|Thermometer|Equipment|thermometer|glass
microscope|Microscope|Equipment|microscope|glass
slide|Glass Slide|Equipment|rectangle-outline|glass
magnifier|Magnifying Glass|Equipment|magnify|lens glass
petri|Petri Dish|Equipment|circle-outline|glass
forceps|Forceps|Equipment|tools|metal
scissors|Scissors|Equipment|content-cut|metal
scalpel|Dissection Knife|Equipment|knife|metal
dropper|Dropper|Equipment|eyedropper|glass
rod|Glass Stirring Rod|Equipment|minus|glass
scale|Weighing Scale|Equipment|scale-balance|metal
cylinder|Measuring Cylinder|Equipment|beaker-outline|glass
watchglass|Watch Glass|Equipment|circle-outline|glass
crucible|Crucible|Equipment|bowl-outline|hard
goggles|Safety Goggles|Equipment|glasses|plastic
gloves|Lab Gloves|Equipment|hand-back-left-outline|soft
labcoat|Lab Coat|Equipment|tshirt-crew-outline|soft flammable
paper|Paper|Materials|file-document-outline|soft flammable
cardboard|Cardboard|Materials|package-variant|soft flammable
cloth|Cloth|Materials|tshirt-crew-outline|soft flammable
plasticbottle|Plastic Bottle|Materials|bottle-soda-outline|plastic
plasticsheet|Plastic Sheet|Materials|rectangle-outline|plastic soft
glasssheet|Glass Sheet|Materials|window-closed-variant|glass hard
stick|Wooden Stick|Materials|minus|flammable hard
sponge|Sponge|Materials|checkerboard|soft
rubber|Rubber Piece|Materials|circle-outline|soft
zincplate|Zinc Plate|Materials|rectangle-outline|metal reactive
copperplate|Copper Plate|Materials|rectangle-outline|metal
can|Aluminium Can|Materials|beer-outline|metal
wax|Wax Block|Materials|cube|wax flammable soft
thread|Thread|Materials|chart-line-variant|soft flammable
glue|Glue|Materials|tube|liquid
foam|Foam|Materials|cloud-outline|soft
steelspoon|Steel Spoon|Materials|silverware-spoon|metal
meteorite|Meteorite Fragment|Space|meteor|hard metal
starchart|Star Chart|Space|star-four-points-outline|soft
telescope|Telescope|Space|telescope|lens glass
globe|Globe|Space|earth|plastic
solarmodel|Solar System Model|Space|orbit|plastic
planet|Planet Ball|Space|planet|plastic
rocketballoon|Balloon Rocket|Space|rocket-launch-outline|soft
sundial|Sundial|Space|weather-sunny|hard
binoculars|Binoculars|Space|binoculars|lens glass
quartz|Quartz Crystal|Space|diamond-stone|hard
fossil|Fossil|Space|bone|hard
oil|Cooking Oil|Kitchen|bottle-tonic-outline|food liquid oil flammable
flour|Wheat Flour|Kitchen|shaker-outline|food powder starch
honey|Honey|Kitchen|beehive-outline|food liquid sugar
tea|Tea Leaves|Kitchen|tea|food soft
coffee|Coffee Powder|Kitchen|coffee|food powder
ghee|Ghee|Kitchen|pot-mix-outline|food soft oil flammable
jaggery|Jaggery (Gud)|Kitchen|cube|food hard sugar
sodawater|Soda Water|Kitchen|cup-water|food liquid acid
juice|Orange Juice|Kitchen|cup|food liquid acid sugar
pepper|Black Pepper|Kitchen|shaker-outline|food powder
chilli|Red Chilli Powder|Kitchen|shaker-outline|food powder
cloves|Cloves|Kitchen|seed|food hard
bat3|Coin Cell 3V|Electronics|circle-outline|electric
bat45|Battery 4.5V|Electronics|battery-medium|electric
bat6|Battery 6V|Electronics|battery-high|electric
bat9|9V Battery|Electronics|battery|electric
bat12|Battery 12V|Electronics|car-battery|electric
bat16|Battery 16V|Electronics|car-battery|electric
bat22|Battery 22V|Electronics|car-battery|electric
lipo|Li-ion Cell 3.7V|Electronics|battery-charging|electric
solarpanel|Solar Panel 6V|Electronics|solar-panel-large|electric light
powerbank|Power Bank 5V|Electronics|battery-charging-high|electric
ledred|Red LED|Electronics|led-on|electric light
ledgreen|Green LED|Electronics|led-on|electric light
ledblue|Blue LED|Electronics|led-on|electric light
ledwhite|White LED|Electronics|led-on|electric light
ledyellow|Yellow LED|Electronics|led-on|electric light
ledorange|Orange LED|Electronics|led-on|electric light
leduv|UV LED|Electronics|led-on|electric light
ledrgb|RGB LED|Electronics|led-on|electric light
torchbulb|Torch Bulb 3V|Electronics|lightbulb-on-outline|electric light
lamp12|Lamp 12V|Electronics|lightbulb-on|electric light
tubelight|Tube Light|Electronics|lightbulb-fluorescent-tube|electric light glass
cfl|CFL Bulb|Electronics|lightbulb-cfl|electric light glass
halogen|Halogen Lamp|Electronics|lightbulb-on|electric light glass
neon|Neon Lamp|Electronics|lightbulb-outline|electric light glass
flashlight|Torch (Flashlight)|Electronics|flashlight|electric light
fairy|Fairy Lights|Electronics|string-lights|electric light
lasergreen|Green Laser|Electronics|laser-pointer|electric light
laserblue|Blue Laser|Electronics|laser-pointer|electric light
relay|Relay|Electronics|chip|electric
potentiometer|Potentiometer|Electronics|knob|electric
heatcoil|Heating Coil|Electronics|reload|electric metal
nichrome|Nichrome Wire|Electronics|chart-line-variant|metal wire
pushbutton|Push Button|Electronics|gesture-tap-button|electric
jumpers|Jumper Wires|Electronics|cable-data|metal wire
clips|Crocodile Clips|Electronics|link-variant|metal
ebell|Electric Bell|Electronics|bell-ring-outline|electric
magsmall|Small Magnet|Physics|magnet|magnet metal
magbig|Big Magnet|Physics|magnet|magnet metal
maghorse|Horseshoe Magnet|Physics|magnet|magnet metal
magring|Ring Magnet|Physics|magnet|magnet metal
magneo|Neodymium Magnet|Physics|magnet|magnet metal
magfridge|Fridge Magnet|Physics|magnet|magnet soft
springbal|Spring Balance|Physics|scale|metal
weight100|Weight 100 g|Physics|weight|metal hard
weight500|Weight 500 g|Physics|weight|metal hard
weight1kg|Weight 1 kg|Physics|weight|metal hard
trolley|Trolley|Physics|cart|metal
toycar|Toy Car|Physics|car-side|plastic
ballbearing|Ball Bearing|Physics|circle-multiple|metal hard
concave|Concave Mirror|Physics|mirror|mirror glass
convex|Convex Mirror|Physics|mirror|mirror glass
opticalbench|Optical Bench|Physics|ruler|metal
slab|Glass Slab|Physics|rectangle-outline|glass hard
semicirc|Semicircular Glass Block|Physics|circle-half-full|glass hard
grating|Diffraction Grating|Physics|blur-linear|lens glass
polaroid|Polaroid Sheet|Physics|rectangle-outline|plastic
filterred|Red Filter|Physics|rectangle-outline|plastic light
filtergreen|Green Filter|Physics|rectangle-outline|plastic light
filterblue|Blue Filter|Physics|rectangle-outline|plastic light
microphone|Microphone|Physics|microphone|electric
cupphone|String Telephone|Physics|phone-classic|soft
stopwatch|Stopwatch|Equipment|timer-outline|plastic
ruler|Ruler|Equipment|ruler|plastic
meterscale|Meter Scale|Equipment|ruler|hard
protractor|Protractor|Equipment|angle-acute|plastic
vernier|Vernier Caliper|Equipment|ruler|metal
screwgauge|Screw Gauge|Equipment|screw-flat-top|metal
tapemeasure|Measuring Tape|Equipment|tape-measure|soft
pipettebulb|Rubber Teat|Equipment|eyedropper|soft
nai|Sodium Iodide|Chemicals|cube-outline|chem salt powder
nabr|Sodium Bromide|Chemicals|cube-outline|chem salt powder
nh4cl|Ammonium Chloride|Chemicals|cube-outline|chem salt powder
mgso4|Epsom Salt|Chemicals|cube-outline|chem salt powder
feso4|Iron(II) Sulphate|Chemicals|cube-outline|chem salt powder
cucl2|Copper Chloride|Chemicals|cube-outline|chem salt powder
mno2|Manganese Dioxide|Chemicals|cube-outline|chem powder
kno3|Potassium Nitrate|Chemicals|cube-outline|chem salt powder
na2so4|Sodium Sulphate|Chemicals|cube-outline|chem salt powder
kcl|Potassium Chloride|Chemicals|cube-outline|chem salt powder
znso4|Zinc Sulphate|Chemicals|cube-outline|chem salt powder
also4|Aluminium Sulphate|Chemicals|cube-outline|chem salt powder
cuco3|Copper Carbonate|Chemicals|cube-outline|chem powder
zno|Zinc Oxide|Chemicals|cube-outline|chem powder
mgo|Magnesium Oxide|Chemicals|cube-outline|chem powder
plaster|Plaster of Paris|Chemicals|cube-outline|chem powder
ironpowder|Iron Powder|Chemicals|blur|metal iron powder
zincdust|Zinc Dust|Chemicals|blur|metal powder reactive
copperturn|Copper Turnings|Chemicals|spiral|metal
steelwool|Steel Wool|Chemicals|blur|metal iron soft
graphite|Graphite Rod|Chemicals|pencil|electric hard
methylorange|Methyl Orange|Chemicals|eyedropper|chem indicator liquid
methylred|Methyl Red|Chemicals|eyedropper|chem indicator liquid
btb|Bromothymol Blue|Chemicals|eyedropper|chem indicator liquid
acetone|Acetone|Chemicals|flask-outline|chem liquid flammable
distwater|Distilled Water|Chemicals|water|water liquid
`;

function hslToHex(h, s, l) {
  const a = (s * Math.min(l, 1 - l)) / 100;
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const c = l / 100 - (a / 100) * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * c).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function colorFor(id) {
  let h = 0;
  for (let i = 0; i < id.length; i += 1) h = (h * 31 + id.charCodeAt(i)) % 360;
  return hslToHex(h, 70, 62); // always a 6-digit hex (ProductCard adds alpha to it)
}

// used when an item's own icon name is missing from the icon font
export const CATEGORY_ICON = { Biology: 'leaf', Nature: 'earth', Chemicals: 'flask-outline', Physics: 'atom', Electronics: 'chip', Equipment: 'beaker-outline', Materials: 'cube-outline', Space: 'rocket-launch-outline', Kitchen: 'silverware-fork-knife' };

export const BASE_PRODUCTS = TABLE.trim()
  .split('\n')
  .map((line) => {
    const [id, name, category, icon, tags] = line.split('|');
    return { id, name, category, icon, color: colorFor(id), tags: tags.trim().split(' ') };
  });

export const PRODUCT_MAP = BASE_PRODUCTS.reduce((acc, p) => {
  acc[p.id] = p;
  return acc;
}, {});

/** Infinite list: each page repeats the (filtered) catalogue with a new lot number. */
export function generateProducts(pages, category = 'All', query = '') {
  const q = query.trim().toLowerCase();
  const base = BASE_PRODUCTS.filter(
    (p) => (category === 'All' || p.category === category) && (!q || p.name.toLowerCase().includes(q))
  );
  const out = [];
  for (let page = 0; page < pages; page += 1) {
    base.forEach((p) => out.push({ ...p, key: `${p.id}-${page}`, lot: page + 1 }));
  }
  return out;
}
