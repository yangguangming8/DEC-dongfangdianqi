export const productFaqs: Record<string, { q: string; a: string }[]> = {
  "large-diameter-epb": [
    {
      q: "What geological strata are best suited for Earth Pressure Balance (EPB) TBMs?",
      a: "EPB TBMs excel in soft soil, soft clay, silt, sand, and high water content ground conditions typical of urban metro excavations. Soil conditioning agents (foam, polymer, bentonite) are injected into the cutterhead and working chamber to transform excavated soil into a plastic paste for continuous face support."
    },
    {
      q: "How does the automated guidance and earth pressure balance system work?",
      a: "The EPB system utilizes high-precision pressure sensors in the cutterhead chamber connected to a central PLC control unit. Real-time earth pressure feedback dynamically adjusts screw conveyor speed and thrust cylinder advance rates, maintaining ground settlement within ±2mm."
    },
    {
      q: "What is the typical diameter customization range and shipping breakdown strategy?",
      a: "We manufacture custom EPB TBMs with excavation diameters ranging from 3.5 meters to 16.0 meters. For international shipping, the machine is disassembled into modular heavy transport units (cutterhead spokes, main drive, shield body, gantry trailers) certified for ocean breakbulk and heavy flat-rack containers."
    }
  ],
  "sub-river-slurry-tbm": [
    {
      q: "How does a Slurry Pressure Balance TBM handle subsea or high water pressure conditions?",
      a: "Slurry TBMs maintain face stability by pressurizing bentonite slurry in the excavation chamber, balanced against hydrostatic pressure up to 1.2 MPa. An integrated air-cushion bubble chamber provides fine pressure adjustment when passing through variable permeability strata under rivers or seabed."
    },
    {
      q: "What is the function of the built-in boulder crusher in the slurry chamber?",
      a: "When encountering large boulders or cobbles (diameter > 300mm), the cutterhead pushes boulders into the lower chamber where heavy hydraulic jaw crushers reduce rock sizes to less than 150mm for smooth hydraulic slurry transport."
    }
  ],
  "open-tbm": [
    {
      q: "What is the advantage of Open-Type Main Beam Hard Rock TBMs in strong rock formations?",
      a: "Open TBMs are designed for unconfined rock strength exceeding 250 MPa (e.g. granite, quartzite, basalt). Heavy hydraulic gripper shoes clamp against tunnel walls to anchor the machine, allowing cutterhead thrust forces up to 35,000 kN with high-speed continuous belt conveyor mucking."
    },
    {
      q: "How often do 17-inch or 19-inch alloy steel disc cutters need replacement?",
      a: "Disc cutter wear depends on quartz content and rock abrasive index (CAI). In average granite (150 MPa), 17-inch single disc cutters average 300-500 m³ excavation per cutter ring. Quick-change cutter housing design enables cutter ring replacement within 45 minutes."
    }
  ]
};
