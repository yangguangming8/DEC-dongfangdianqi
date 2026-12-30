import { getDecLocale } from '../locales/dec';

export interface DecProduct {
  id: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
  applications: string[];
  images: string[];
}

export const decProductsData: Record<string, DecProduct> = {
  "hydro-turbines": {
    id: "hydro-turbines",
    name: "Francis, Pelton & Kaplan Hydro Turbine Generators",
    category: "clean-energy",
    subtitle: "World-leading 1000MW class hydro turbines manufactured by DEC",
    description: "Dongfang Electric Corporation (DEC) is a global pioneer in hydro turbine design and manufacturing. Our 1000MW class Francis hydro units operating at Baihetan Hydropower Station represent the pinnacle of world hydroelectric engineering, featuring 100% independent intellectual property rights, zero-vibration hydraulic design, and ultra-high efficiency.",
    features: [
      "World's first 1000MW capacity single-unit Francis hydro generator",
      "Advanced CFD hydraulic optimization with peak efficiency > 96%",
      "Fully air-cooled generator rotor system ensuring maximum operational safety",
      "High head impulse Pelton turbines & bulb tubular Kaplan units for low head application"
    ],
    specs: {
      "Rated Capacity": "100MW - 1000MW per unit",
      "Turbine Efficiency": "> 96.5%",
      "Stator Voltage": "18kV - 24kV",
      "Runner Diameter": "Up to 8.6 meters",
      "Service Life": "50+ Years"
    },
    applications: [
      "Large-scale river basin hydropower stations",
      "Pumped storage power plants",
      "Low-head run-of-river clean power generation"
    ],
    images: ['/images/dec/dec-hydro-1000mw.jpg', '/images/dec/dec-hero-clean-energy.jpg']
  },
  "wind-turbines": {
    id: "wind-turbines",
    name: "Offshore & Onshore Wind Turbine Generators",
    category: "clean-energy",
    subtitle: "18MW / 26MW ultra-large capacity offshore wind turbines",
    description: "DEC manufactures state-of-the-art offshore and onshore wind turbines. Featuring our flagship 18MW and 26MW offshore direct-drive PMG wind turbines with rotor diameters exceeding 260 meters, DEC delivers maximum annual energy production (AEP) even under typhoons and harsh marine environments.",
    features: [
      "18MW - 26MW ultra-large capacity direct-drive offshore wind turbine",
      "Typhoon-resistant active yaw control algorithm",
      "Integrated Dongshu anti-corrosion coating & high-strength epoxy resin blades",
      "Smart predictive maintenance with AI-driven SCADA platform"
    ],
    specs: {
      "Capacity Range": "5.0MW - 26.0MW",
      "Rotor Diameter": "180m - 310m",
      "Drive System": "Direct-Drive PMG / Medium Speed Gearbox",
      "Grid Voltage": "35kV / 66kV",
      "Offshore Protection": "C5-M / CX Harsh Marine Level"
    },
    applications: [
      "Deepwater offshore wind farms",
      "High-altitude & low-wind-speed onshore sites",
      "Desert & Gobi renewable energy megabases"
    ],
    images: ['/images/dec/dec-hero-clean-energy.jpg', '/images/dec/dec-dongshu-materials.jpg']
  },
  "gas-turbines": {
    id: "gas-turbines",
    name: "Heavy-Duty Gas Turbines (50MW G50 Series)",
    category: "clean-energy",
    subtitle: "Independently developed G50 heavy-duty gas turbine & combined cycle",
    description: "DEC's G50 50MW heavy-duty gas turbine marks a strategic milestone in clean fossil power generation. With advanced cooling technologies, single-digit ppm low-NOx combustion systems, and high hydrogen-blending capability, DEC gas turbines deliver fast start-up times and high combined-cycle thermal efficiency.",
    features: [
      "Independent G50 50MW heavy gas turbine technology platform",
      "Dry Low Emissions (DLE) combustion system with NOx < 15ppm",
      "Hydrogen co-firing capability up to 30% - 50% volume ratio",
      "Combined cycle efficiency exceeding 59%"
    ],
    specs: {
      "Simple Cycle Output": "50MW - 350MW",
      "Combined Cycle Efficiency": "> 59.5%",
      "NOx Emission": "< 15 mg/Nm³",
      "Start-Up Time": "< 12 Minutes (Fast Start)",
      "Fuel Compatibility": "Natural Gas, LNG, Hydrogen Blends, Syngas"
    },
    applications: [
      "Base-load combined cycle power plants",
      "Grid peaking & fast-response balancing stations",
      "Industrial Combined Heat and Power (CHP)"
    ],
    images: ['/images/dec/dec-gas-turbine.jpg']
  },
  "nuclear-equipment": {
    id: "nuclear-equipment",
    name: "Nuclear Power Island & Conventional Island Equipment",
    category: "clean-energy",
    subtitle: "Hualong-One (HPR1000) & Gen-III nuclear steam generators, reactor internals & turbine-generators",
    description: "DEC supplies complete nuclear island primary equipment and 1,000MW–1,750MW half-speed conventional island turbine-generators for Hualong-One, CAP1400, and EPR pressurized water reactors worldwide.",
    features: [
      "Nuclear-grade reactor pressure vessels, steam generators & main coolant pumps",
      "1,200MW–1,750MW half-speed nuclear steam turbine generator sets",
      "Full ASME N-Stamp & HAF601 nuclear quality assurance compliance",
      "60-year design service life for baseload zero-carbon power"
    ],
    specs: {
      "Unit Capacity": "1,000 MW – 1,750 MW",
      "Reactor Compatibility": "Hualong-One (HPR1000), CAP1400, EPR",
      "Design Lifespan": "60 Years",
      "Quality Standard": "ASME III / RCC-M / ISO 19443"
    },
    applications: [
      "Coastal baseload nuclear power stations",
      "Zero-carbon district heating & industrial steam cogeneration"
    ],
    images: ['/images/dec/dec-gas-turbine.jpg']
  },
  "clean-coal-turbines": {
    id: "clean-coal-turbines",
    name: "Ultra-Supercritical Clean Coal Power Units (660MW–1000MW)",
    category: "clean-energy",
    subtitle: "High-efficiency double-reheat ultra-supercritical boilers, steam turbines & generators",
    description: "Engineered for maximum thermal efficiency and ultra-low emissions, DEC’s 660MW and 1000MW ultra-supercritical steam turbine generators lead global benchmarks in coal-fired efficiency and flexible deep-peaking operation.",
    features: [
      "600°C–620°C double-reheat ultra-supercritical steam parameters",
      "Net plant thermal efficiency exceeding 47%",
      "20% deep load-peaking flexibility to balance wind and solar grids",
      "Integrated ultra-low emission FGD and SCR flue gas cleaning"
    ],
    specs: {
      "Unit Output": "350 MW / 660 MW / 1,000 MW",
      "Main Steam Pressure": "28 – 31 MPa",
      "Main Steam Temp": "600°C / 620°C",
      "Deep Peaking Load": "Down to 20% Rated Output"
    },
    applications: [
      "Utility baseload & grid-balancing thermal power complexes",
      "Overseas CPEC and Southeast Asia turnkey power stations"
    ],
    images: ['/images/dec/dec-gas-turbine.jpg']
  },
  "land-drilling-rigs": {
    id: "land-drilling-rigs",
    name: "API Certified Intelligent Land Drilling Rigs (Honghua Group)",
    category: "oil-gas-rigs",
    subtitle: "Honghua 5000m-9000m digital land oil & gas drilling rigs",
    description: "Honghua Group (a DEC subsidiary, 00196.HK) is the world's leading manufacturer of land drilling rigs. Certified to API 4F, 7K, and 8C standards, Honghua rigs feature full VFD electric drive, automated pipe handling systems, and walk-over multi-well drilling capabilities for extreme oilfield environments.",
    features: [
      "API Spec 4F / 7K / 8C international oilfield certification",
      "DBS full digital VFD electric drive system",
      "Automated iron roughneck and pipe handling system reducing manual labor by 70%",
      "Hydraulic walking system for high-density cluster well operations"
    ],
    specs: {
      "Drilling Depth": "3,000m - 12,000m (10,000ft - 40,000ft)",
      "Max Hook Load": "2,250kN - 9,000kN",
      "Top Drive Power": "500HP - 1200HP VFD",
      "Mud Pump Power": "1000HP - 2200HP Triplex",
      "Operating Temp": "-45°C to +55°C"
    },
    applications: [
      "Deep oil & gas reservoir drilling",
      "Shale gas & tight oil horizontal cluster wells",
      "Desert & Arctic harsh environment drilling"
    ],
    images: ['/images/dec/dec-honghua-rig.jpg']
  },
  "offshore-drilling-packages": {
    id: "offshore-drilling-packages",
    name: "Offshore Drilling Packages & Jack-Up Rig Modules (Honghua)",
    category: "oil-gas-rigs",
    subtitle: "API-certified offshore drilling modules, derricks, and automated pipe-handling systems",
    description: "Honghua Group delivers modular offshore drilling packages, high-load derricks, mud pump rooms, and jack-up rig equipment engineered for deepwater and harsh marine oilfields.",
    features: [
      "ABS, DNV, and CCS marine classification society certified",
      "Modular deck integration for jack-up and semi-submersible platforms",
      "Automated drill floor robotics and remote cyber-chair control",
      "C5-M offshore anti-corrosion protection for 25+ year marine service"
    ],
    specs: {
      "Water Depth Rating": "Up to 400 ft (Jack-Up) / Deepwater Modules",
      "Drilling Depth": "9,000m (30,000 ft)",
      "Max Hook Load": "6,750 kN – 9,000 kN",
      "Classification": "API 4F / DNV / ABS"
    },
    applications: [
      "Middle East & Persian Gulf offshore jack-up platforms",
      "Southeast Asia and South America marine oil & gas blocks"
    ],
    images: ['/images/dec/dec-honghua-rig.jpg']
  },
  "shale-gas-fracturing": {
    id: "shale-gas-fracturing",
    name: "Electric Shale Gas Fracturing Fleets & 6000HP Pump Skids (Honghua)",
    category: "oil-gas-rigs",
    subtitle: "Zero-diesel high-pressure electric fracturing spreads for unconventional reservoirs",
    description: "Honghua’s 6000HP electric fracturing pumps replace traditional diesel fleets, cutting field fuel costs by over 40% while slashing noise and carbon emissions on multi-well shale pads.",
    features: [
      "6,000 HP single-skid electric fracturing pump powered by grid or gas turbines",
      "Compact pad footprint reducing site preparation area by 50%",
      "140 MPa continuous ultra-high pressure operation",
      "Intelligent remote fleet SCADA monitoring and automated pressure control"
    ],
    specs: {
      "Pump Rating": "6,000 HP Electric Drive",
      "Max Discharge Pressure": "140 MPa (20,000 psi)",
      "Power Input": "10 kV / 35 kV Direct Substation",
      "Emission Reduction": "> 45% CO2 Reduction vs Diesel"
    },
    applications: [
      "Unconventional shale gas and tight oil stimulation",
      "High-density multi-well fracturing pads"
    ],
    images: ['/images/dec/dec-honghua-rig.jpg']
  },
  "wind-blade-resins": {
    id: "wind-blade-resins",
    name: "Wind Turbine Blade Epoxy Resins & Structural Adhesives (Dongshu)",
    category: "advanced-materials",
    subtitle: "Sichuan Dongshu New Materials high-performance composite resins",
    description: "Sichuan Dongshu New Materials Co., Ltd. (dsxcl.dongfang.com) is DEC's core advanced materials manufacturing base. Dongshu provides DNV/GL-certified vacuum infusion epoxy resins, blade structural adhesives, and pultrusion resins tailored for 100m+ offshore wind turbine blades.",
    features: [
      "DNV / GL international wind energy material certification",
      "Low viscosity infusion resin with fast wetting for carbon/glass fiber",
      "High fatigue resistance & high Tg structural epoxy adhesive",
      "Tailored for mega-blade infusion and pultruded carbon spar caps"
    ],
    specs: {
      "Infusion Viscosity": "150 - 250 mPa·s (at 25°C)",
      "Tg (Glass Transition Temp)": "> 85°C - 105°C",
      "Tensile Strength": "> 75 MPa",
      "Flexural Modulus": "> 3.2 GPa",
      "Certification": "DNV, ISO 9001, ISO 14001"
    },
    applications: [
      "100m+ mega wind turbine blade vacuum infusion",
      "Pultruded carbon fiber spar cap manufacturing",
      "Wind blade shell bonding & structural joint sealing"
    ],
    images: ['/images/dec/dec-dongshu-materials.jpg']
  },
  "electrical-insulation-resins": {
    id: "electrical-insulation-resins",
    name: "High-Voltage Electrical Insulation Varnishes & Resins (Dongshu)",
    category: "advanced-materials",
    subtitle: "Class H / Class C VPI insulating resins for generators & transformers",
    description: "Dongshu New Materials manufactures premium electrical insulation varnishes, VPI (Vacuum Pressure Impregnation) resins, and electronic packaging materials. Engineered for nuclear power generators, traction motors, and high-voltage transformers with outstanding thermal endurance and dielectric strength.",
    features: [
      "Class H (180°C) and Class C (200°C+) high thermal endurance ratings",
      "Solventless epoxy and polyester VPI resins with superior moisture resistance",
      "UL-94 V0 flame retardancy certification for electronic encapsulation",
      "High dielectric breakdown strength > 25 kV/mm"
    ],
    specs: {
      "Thermal Class": "Class F (155°C), Class H (180°C), Class C (200°C)",
      "Dielectric Strength": "> 25 kV/mm",
      "Gel Time": "Customizable (10 - 60 min at 120°C)",
      "Flame Retardancy": "UL-94 V-0",
      "Compliance": "RoHS, REACH, UL Certified"
    },
    applications: [
      "Hydro & turbo generator stator/rotor insulation VPI",
      "High-speed railway traction motor impregnation",
      "High-voltage transformer & reactor potting"
    ],
    images: ['/images/dec/dec-dongshu-materials.jpg']
  },
  "anti-corrosion-coatings": {
    id: "anti-corrosion-coatings",
    name: "Heavy Duty Industrial & Marine Anti-Corrosion Coatings (Dongshu)",
    category: "advanced-materials",
    subtitle: "C5-M marine grade fluorocarbon & epoxy protective coatings",
    description: "Dongshu New Materials formulates eco-friendly waterborne and heavy-duty industrial anti-corrosion coatings. Designed to protect offshore wind towers, oil & gas platforms, thermal power plants, and bridges in harsh atmospheric and marine environments.",
    features: [
      "ISO 12944 C5-I / C5-M high marine anti-corrosion grade",
      "High-zinc epoxy primers providing sacrificial cathodic protection",
      "Fluorocarbon & polyurethane topcoats with 20+ year weatherability",
      "VOC-compliant eco-friendly waterborne coating systems"
    ],
    specs: {
      "Corrosion Rating": "ISO 12944 C4, C5-I, C5-M, CX",
      "Salt Spray Test": "> 4,000 Hours (No Blistering)",
      "Adhesion Strength": "> 10 MPa (Pull-off test)",
      "Gloss Retention": "> 85% after 3,000h QUV test",
      "Color Options": "Full RAL Palette"
    },
    applications: [
      "Offshore wind turbine towers & jacket foundations",
      "Oil & gas offshore platforms and cross-country pipelines",
      "Hydropower gate structures & steel bridges"
    ],
    images: ['/images/dec/dec-dongshu-materials.jpg']
  },
  "hydrogen-vessel-resins": {
    id: "hydrogen-vessel-resins",
    name: "Type IV Hydrogen Storage Cylinder Resin Matrix (Dongshu)",
    category: "advanced-materials",
    subtitle: "High-toughness epoxy matrix for 70MPa carbon fiber wound hydrogen tanks",
    description: "Tailored for the green hydrogen transport transition, Dongshu New Materials produces specialized epoxy matrix resins for filament winding of Type III and Type IV 35MPa/70MPa compressed hydrogen storage cylinders.",
    features: [
      "Ultra-high impact toughness and low temperature crack resistance",
      "Optimized pot life for high-speed robotic multi-axis carbon winding",
      "Tested for 70MPa high-pressure hydrogen cycling & burst pressure specs",
      "Low hydrogen permeability resin matrix formula"
    ],
    specs: {
      "Target Pressure": "35 MPa / 70 MPa Type IV Tanks",
      "Interlaminar Shear Strength": "> 65 MPa",
      "Burst Pressure Test": "> 175 MPa (2.5x Safety Factor)",
      "Operating Temp": "-40°C to +85°C",
      "Certification": "ISO 11119, UN ECE R134 compliant"
    },
    applications: [
      "Hydrogen fuel cell bus & heavy truck 70MPa gas cylinders",
      "Tube trailer high-capacity hydrogen transport cylinders",
      "Aerospace & drone lightweight compressed gas tanks"
    ],
    images: ['/images/dec/dec-dongshu-materials.jpg']
  },
  "hydrogen-fuel-cells": {
    id: "hydrogen-fuel-cells",
    name: "Hydrogen Fuel Cell Stacks & Engine Systems (DEC Hydrogen)",
    category: "hydrogen-storage",
    subtitle: "DEC Hydrogen 80kW - 120kW zero-emission fuel cell engines",
    description: "Dongfang Electric Hydrogen Energy Co., Ltd. supplies complete hydrogen fuel cell stack modules and engine systems for commercial vehicles, stationary power plants, and rail transit.",
    features: [
      "DEC proprietary high-power density graphite & metallic bipolar plates",
      "Cold-start capability at -30°C without auxiliary heating",
      "System efficiency exceeding 60% with 20,000+ hour design lifespan",
      "Integrated ECU with CAN-bus vehicle power management"
    ],
    specs: {
      "Rated Power": "60kW - 200kW",
      "Power Density": "4.2 kW/L (Stack level)",
      "Cold Start Temp": "-30°C",
      "Lifespan": "> 20,000 Hours",
      "Zero Emission": "Pure H2O Output"
    },
    applications: [
      "City transit buses & heavy-duty logistics trucks",
      "Hydrogen-powered locomotives & municipal work vessels",
      "Backup fuel cell power stations for telecom & datacenters"
    ],
    images: ['/images/dec/dec-hydrogen-bess.jpg']
  },
  "refueling-stations": {
    id: "refueling-stations",
    name: "35MPa / 70MPa Integrated Hydrogen Refueling Stations",
    category: "hydrogen-storage",
    subtitle: "Skid-mounted hydrogen compression, storage & dual-pressure dispensing stations",
    description: "DEC Hydrogen delivers turnkey 35MPa and 70MPa hydrogen refueling stations engineered for rapid modular deployment across heavy-duty logistics corridors, ports, and urban transit depots.",
    features: [
      "500 kg/day to 2,000 kg/day daily hydrogen dispensing capacity",
      "Oil-free ionic/diaphragm high-pressure hydrogen compressors",
      "SAE J2601 compliant pre-cooling and automated safety interlocks",
      "Skid-mounted containerized architecture for rapid site installation"
    ],
    specs: {
      "Dispensing Pressure": "35 MPa / 70 MPa Dual-Nozzle",
      "Daily Capacity": "500 – 2,000 kg H2 / day",
      "Pre-Cooling Temp": "-40°C (T40 Class)",
      "Safety Compliance": "ISO 19880-1 / SAE J2601"
    },
    applications: [
      "Zero-emission municipal bus depots & heavy truck corridors",
      "Port terminal hydrogen logistics & green industrial parks"
    ],
    images: ['/images/dec/dec-hydrogen-bess.jpg']
  },
  "battery-energy-storage": {
    id: "battery-energy-storage",
    name: "Utility-Scale Liquid-Cooled Battery Energy Storage (BESS)",
    category: "hydrogen-storage",
    subtitle: "5MWh containerized LFP energy storage systems & grid-forming PCS",
    description: "DEC New Energy Technology delivers turnkey 5MWh liquid-cooled containerized BESS with grid-forming inverters, multi-layer thermal runaway protection, and intelligent EMS for utility renewables integration.",
    features: [
      "5.0 MWh 20-ft high-density liquid-cooled LFP battery container",
      "Grid-forming PCS supporting black start and synthetic inertia",
      "Cell-level temperature uniformity within ±2.5°C for 15+ year cycle life",
      "UL 9540A and IEC 62619 certified multi-stage fire suppression"
    ],
    specs: {
      "Container Capacity": "5.015 MWh (20-ft ISO Container)",
      "DC Voltage": "1,500 V DC",
      "Round-Trip Efficiency": "> 88%",
      "Certifications": "UL 9540A / IEC 62619 / UN 38.3"
    },
    applications: [
      "Utility-scale solar & wind renewable smoothing",
      "Grid frequency regulation, peak shaving & microgrid black start"
    ],
    images: ['/images/dec/dec-hydrogen-bess.jpg']
  },
  "scr-catalysts": {
    id: "scr-catalysts",
    name: "SCR De-NOx Honeycomb & Plate Catalysts (DEC Kaitairui)",
    category: "env-automation",
    subtitle: "High-activity flue gas denitrification catalysts for power & industrial boilers",
    description: "DEC Kaitairui Environmental Technology manufactures high-durability honeycomb and corrugated plate SCR catalysts achieving >90% NOx removal with minimal SO2-to-SO3 conversion.",
    features: [
      "Wide operating temperature window (180°C – 420°C)",
      "Ultra-low SO2 oxidation rate (< 0.5%) preventing air preheater fouling",
      "Superior arsenic and alkali-metal poisoning resistance",
      "Full catalyst regeneration and lifecycle testing services"
    ],
    specs: {
      "De-NOx Efficiency": "> 90%",
      "Ammonia Slip": "< 2.5 ppm",
      "Operating Temp": "180°C – 420°C",
      "Catalyst Geometry": "Honeycomb & Corrugated Plate"
    },
    applications: [
      "Coal-fired and gas-fired utility power plant flue gas treatment",
      "Cement kilns, glass furnaces & petrochemical crackers"
    ],
    images: ['/images/dec/dec-gas-turbine.jpg']
  },
  "high-voltage-vfd": {
    id: "high-voltage-vfd",
    name: "High-Voltage Variable Frequency Drives (Hitachi DEC)",
    category: "env-automation",
    subtitle: "Dongfang Hitachi 6kV/10kV heavy industrial VFD & SVG systems",
    description: "Dongfang Hitachi (Chengdu) Electric Control Equipment Co., Ltd. manufactures world-class high-voltage VFDs and Static Var Generators (SVG). Designed to optimize power consumption in power plants, mining, water treatment, and steel mills.",
    features: [
      "Multilevel cascaded H-bridge topology with near-pure sine wave output",
      "Input power factor > 0.97 without external power factor correction",
      "Automatic cell bypass function ensuring continuous operation upon fault",
      "Energy saving efficiency up to 30% - 50% for motor driven pumps & fans"
    ],
    specs: {
      "Voltage Rating": "3kV / 6kV / 10kV",
      "Power Range": "200kW - 20,000kW",
      "Efficiency": "> 98.5%",
      "THD (Current)": "< 2%",
      "Enclosure Protection": "IP31 / IP42 / IP54"
    },
    applications: [
      "Power plant boiler feed pumps & induced draft fans",
      "Mining slurry pumps & high-power ventilation fans",
      "Metals & steel rolling mills"
    ],
    images: ['/images/dec/dec-hydro-1000mw.jpg']
  },
  "industrial-cybersecurity": {
    id: "industrial-cybersecurity",
    name: "Industrial Control System Cybersecurity & ICS Firewalls",
    category: "env-automation",
    subtitle: "Zero-trust OT network protection for power plants, substations & energy grids",
    description: "DEC Zhongneng Cyber Security provides IEC 62443 compliant industrial firewalls, unidirectional security gateways, and real-time OT intrusion detection engineered for mission-critical power infrastructure.",
    features: [
      "Deep packet inspection for Modbus, IEC 61850, DNP3, and OPC-UA protocols",
      "Hardware-enforced unidirectional data diodes for power grid isolation",
      "Real-time SCADA anomaly detection and threat intelligence",
      "Zero-latency fail-safe bypass ensuring uninterrupted plant generation"
    ],
    specs: {
      "Supported Protocols": "IEC 61850, IEC 104, Modbus, DNP3, OPC-UA",
      "Throughput": "1 Gbps – 10 Gbps Industrial Line Rate",
      "Compliance": "IEC 62443 / ISO 27001",
      "Operating Temp": "-40°C to +75°C Fanless Industrial Grade"
    },
    applications: [
      "Hydro, wind, nuclear & thermal power station DCS protection",
      "High-voltage transmission substations & oilfield SCADA networks"
    ],
    images: ['/images/dec/dec-hydrogen-bess.jpg']
  },
  "epc-power-plants": {
    id: "epc-power-plants",
    name: "Turnkey Power Plant EPC & Transmission Engineering",
    category: "epc-services",
    subtitle: "DEC International & DEC Engineering overseas turnkey projects",
    description: "DEC International provides world-class EPC (Engineering, Procurement, and Construction) services for thermal, hydro, solar, and wind power generation projects globally. With a proven track record across 80+ countries, DEC handles everything from initial feasibility study to commercial operation.",
    features: [
      "Comprehensive EPC contractor for gigawatt-scale power projects",
      "Global supply chain management & project financing solutions",
      "ISO 9001, ISO 14001, OHSAS 18001 certified engineering management",
      "Local capacity building, operational training & long-term MRO"
    ],
    specs: {
      "Project Types": "Thermal, Hydro, Wind, Solar, Substation & Grid",
      "Service Scope": "Feasibility, Design, Procurement, Construction, O&M",
      "Global Reach": "80+ Countries across Asia, Africa, LatAm, Europe",
      "Project Scale": "Up to 3,000MW single site contract"
    },
    applications: [
      "National grid expansion & utility power stations",
      "Cross-border regional power interconnections",
      "Industrial park captive clean power complexes"
    ],
    images: ['/images/dec/dec-hero-clean-energy.jpg']
  },
  "heavy-equipment-logistics": {
    id: "heavy-equipment-logistics",
    name: "Over-Dimensional Heavy Power Equipment Global Logistics",
    category: "epc-services",
    subtitle: "Turnkey multimodal ocean, barge & SPMT transport for 500-ton power machinery",
    description: "DEC Heavy Logistics specializes in door-to-foundation transportation of 500+ ton generator stators, nuclear vessels, 100m+ wind blades, and drilling rigs across complex international routes.",
    features: [
      "Heavy-lift chartering, Ro-Ro ocean shipping, and inland barge coordination",
      "Multi-axle SPMT hydraulic modular trailer convoys up to 1,000 tons",
      "Route civil engineering surveys, bridge reinforcement & customs clearance",
      "Real-time GPS shock, tilt, and humidity telemetry from factory to site"
    ],
    specs: {
      "Single-Piece Capacity": "Up to 1,000 Metric Tons",
      "Max Cargo Length": "120+ Meters (Offshore Wind Blades)",
      "Transport Modes": "Ocean Heavy-Lift, River Barge, Rail, SPMT Road",
      "Coverage": "80+ Countries Door-to-Foundation"
    },
    applications: [
      "Hydro generator stators, transformers & heavy gas turbines",
      "Offshore wind blades, nacelles & complete oil drilling rigs"
    ],
    images: ['/images/dec/dec-hydro-1000mw.jpg']
  },
  "pumped-storage-hydro": {
    id: "pumped-storage-hydro",
    name: "Pumped Storage Hydro Units (10MW–450MW)",
    category: "clean-energy",
    subtitle: "High-head reversible pump-turbine & variable-speed units (DFEM)",
    description: "Dongfang Electric Machinery (DFEM) manufactures world-leading 10MW–450MW pumped storage hydro units across 50m–850m head ranges, including ultra-high-head Changlongshan units and full-variable-speed grid-balancing systems.",
    features: [
      "50m–850m ultra-wide water head coverage with peak pumping/generating efficiency",
      "Fixed-speed and doubly-fed variable-speed reversible pump-turbine options",
      "Rapid mode switching between pumping, generating, and synchronous condensing",
      "Proven high-reliability shafting and stator insulation for frequent daily starts"
    ],
    specs: {
      "Unit Capacity": "10 MW – 450 MW",
      "Head Range": "50m – 850m",
      "Mode Switch Time": "< 90 Seconds",
      "Design Lifespan": "50+ Years"
    },
    applications: [
      "Utility-scale renewable peak shaving & frequency regulation",
      "Grid black-start and seasonal clean energy storage"
    ],
    images: ['/images/dec/dec-hydro-1000mw.jpg']
  },
  "solar-csp-power": {
    id: "solar-csp-power",
    name: "Solar PV & Concentrated Solar Power (CSP) Molten-Salt Systems",
    category: "clean-energy",
    subtitle: "Tower & trough CSP receivers, molten-salt steam generators & utility solar EPC",
    description: "DEC delivers complete solar photovoltaic integration and tower/trough Concentrated Solar Power (CSP) core equipment—including heliostat fields, molten-salt receivers, thermal storage tanks, and molten-salt steam generators for 24/7 dispatchable solar power.",
    features: [
      "565°C high-temperature molten-salt thermal energy storage for 8–16 hours continuous night generation",
      "High-flux tower solar receiver & ultra-reliable molten-salt steam generation system (SGS)",
      "Floating solar PV, desert utility PV, and hybrid PV+CSP+BESS clean energy bases",
      "Full engineering design, equipment supply, and turnkey international EPC"
    ],
    specs: {
      "Plant Scale": "50 MW – 300 MW CSP / GW-Scale PV",
      "Thermal Storage": "8 – 16 Hours Molten Salt (565°C)",
      "Annual Availability": "> 98%",
      "Grid Dispatchability": "24/7 Baseload & Peaking"
    },
    applications: [
      "High-DNI desert and arid-zone 24-hour dispatchable solar power plants",
      "Floating reservoir PV and hybrid renewable clean energy megabases"
    ],
    images: ['/images/dec/dec-solar-csp.jpg']
  },
  "synchronous-condensers": {
    id: "synchronous-condensers",
    name: "Large & Distributed Synchronous Condensers (10–300 Mvar)",
    category: "clean-energy",
    subtitle: "Air-cooled 300 Mvar UHV & 10–50 Mvar renewable-site synchronous condensers",
    description: "Dongfang Electric Machinery (DFEM) is a global leader in synchronous condensers engineered to provide instant short-circuit capacity, rotational inertia, and dynamic reactive power support for UHVDC corridors and high-penetration wind/solar grids.",
    features: [
      "Full 10–50 Mvar distributed, 100–150 Mvar medium, and 300 Mvar large air-cooled portfolio",
      "Instantaneous sub-transient reactive power support during grid faults",
      "High-inertia rotor design stabilizing weak renewable grids against frequency drops",
      "Brushless excitation & modular skid-mounted installation for rapid deployment"
    ],
    specs: {
      "Reactive Rating": "10 Mvar – 300 Mvar",
      "Cooling Type": "Air-Cooled / Water-Air Cooled",
      "Short-Time Overload": "Up to 3.5× Rated Reactive Current",
      "Grid Voltage": "10.5 kV – 20 kV (Step-Up to 500kV/800kV)"
    },
    applications: [
      "UHVDC converter stations and national transmission backbones",
      "Large-scale offshore wind, desert solar, and weak-grid renewable bases"
    ],
    images: ['/images/dec/dec-hydro-1000mw.jpg']
  },
  "petrochemical-vessels": {
    id: "petrochemical-vessels",
    name: "High-Pressure Petrochemical Vessels, Gasifiers & Industrial Turbines",
    category: "oil-gas-rigs",
    subtitle: "SAD-certified coal gasifiers, synthesis reactors & industrial drive turbines",
    description: "Dongfang Boiler (DBC) and Dongfang Steam Turbine (DFSTW) manufacture world-record heavy chemical pressure vessels—including 3,000 t/day coal gasifiers, ammonia/methanol synthesis towers, polysilicon reactors, and high-efficiency industrial drive steam turbines.",
    features: [
      "ASME U / U2 Stamp & SAD stress-analysis design certification for extreme pressures",
      "World-class 3,000 t/day multi-burner coal gasifiers and waste-heat boilers",
      "Large-scale ammonia, methanol, maleic anhydride & polysilicon cold-hydrogenation reactors",
      "High-speed industrial drive turbines for petrochemical compressors & process plants"
    ],
    specs: {
      "Max Single Vessel Weight": "Up to 1,200+ Metric Tons",
      "Design Pressure": "Up to 35 MPa",
      "Standards": "ASME VIII Div.1/2, PED, GB150",
      "Industrial Turbine Range": "5 MW – 150 MW Mechanical Drive"
    },
    applications: [
      "Coal-to-chemicals, green ammonia & green methanol synthesis complexes",
      "Oil refineries, LNG liquefaction trains & polysilicon manufacturing"
    ],
    images: ['/images/dec/dec-clean-coal.jpg']
  },
  "wind-pultrusion-nacelles": {
    id: "wind-pultrusion-nacelles",
    name: "Pultruded Carbon Spar Caps, Base Epoxy Resins & Nacelle Covers (Dongshu)",
    category: "advanced-materials",
    subtitle: "Sichuan Dongshu DQ230E pultrusion resins, DF127/DF128 base epoxy & composite housings",
    description: "Sichuan Dongshu New Materials Co., Ltd. (dsxcl.dongfang.com) supplies high-purity DF127/DF128 base epoxy resins, DQ230E/DQ260E carbon-fiber pultrusion resins, pultruded carbon spar plates, waterborne blade coatings, and lightweight composite wind turbine nacelle covers.",
    features: [
      "Low-color, ultra-low hydrolyzable chlorine DF127/DF128 base epoxy resins",
      "High-modulus carbon/glass pultruded spar plates reducing 100m+ blade weight by 20%",
      "Integrated weather-resistant composite wind turbine nacelle covers & spinners",
      "Eco-friendly waterborne wind blade protective coatings with rain-erosion resistance"
    ],
    specs: {
      "Base Epoxy Series": "DF127 / DF128 High-Purity Liquid Epoxy",
      "Pultrusion Resin": "DQ230E / DQ260E (DNV Approved)",
      "Carbon Plate Modulus": "> 135 GPa (Pultruded Spar Cap)",
      "Certifications": "DNV GL, ISO 9001, ISO 14001"
    },
    applications: [
      "100m+ offshore & onshore wind blade carbon spar cap pultrusion",
      "Wind turbine nacelle housings, hub covers & electronic composite substrates"
    ],
    images: ['/images/dec/dec-dongshu-materials.jpg']
  },
  "water-electrolyzers": {
    id: "water-electrolyzers",
    name: "Alkaline (2000 Nm³/h) & MW-Class PEM Water Electrolyzers",
    category: "hydrogen-storage",
    subtitle: "Green hydrogen production systems for renewable power-to-X complexes",
    description: "DEC delivers complete green hydrogen production systems featuring 1,000–2,000 Nm³/h alkaline water electrolyzers and fast-response MW-class PEM electrolyzers engineered for direct coupling with fluctuating wind and solar power.",
    features: [
      "2,000 Nm³/h single-stack pressurized alkaline electrolyzer with DC consumption < 4.3 kWh/Nm³",
      "MW-class PEM electrolyzer supporting 5%–110% wide load range and second-level ramp response",
      "Skid-mounted gas-liquid separation, purification (99.999% H₂), and intelligent control",
      "Full green hydrogen power-to-ammonia, methanol, and industrial decarbonization integration"
    ],
    specs: {
      "Alkaline Capacity": "500 – 2,000 Nm³/h per Stack",
      "PEM Capacity": "1 MW – 10 MW Modular Arrays",
      "Hydrogen Purity": "99.999% (ISO 14687 Fuel Cell Grade)",
      "Dynamic Load Range": "5% – 110% Renewable Following"
    },
    applications: [
      "Utility wind/solar-to-green-hydrogen & green ammonia mega-projects",
      "Green steelmaking, refinery hydrotreating & zero-emission mobility hubs"
    ],
    images: ['/images/dec/dec-fuel-cell.jpg']
  },
  "compressed-air-storage": {
    id: "compressed-air-storage",
    name: "Compressed Air (CAES) & CO₂ Long-Duration Energy Storage",
    category: "hydrogen-storage",
    subtitle: "300MW class non-lithium long-duration expanders, axial compressors & heat exchangers",
    description: "DEC leads global non-lithium long-duration energy storage with 100MW–300MW Compressed Air Energy Storage (CAES) and supercritical CO₂ storage core machinery—delivering 4–10+ hours of clean, fire-safe utility storage with 30+ year asset life.",
    features: [
      "High-efficiency wide-operating-range axial/centrifugal compressors & multi-stage air expanders",
      "Zero fire/thermal-runaway risk and 30+ year mechanical design lifespan",
      "High-efficiency thermal energy storage heat exchangers achieving > 70% round-trip efficiency",
      "Also supports liquid/supercritical CO₂ energy storage and underwater pumped-storage systems"
    ],
    specs: {
      "Unit Scale": "60 MW – 300 MW per Train",
      "Storage Duration": "4 – 10+ Hours Long-Duration",
      "Round-Trip Efficiency": "70% – 72% (Adiabatic CAES)",
      "Design Lifespan": "30+ Years (Zero Capacity Fade)"
    },
    applications: [
      "Salt-cavern and artificial-cavern utility-scale long-duration grid storage",
      "Large-scale wind/solar desert bases requiring multi-hour dispatchability"
    ],
    images: ['/images/dec/dec-gas-turbine.jpg']
  },
  "power-plant-dcs-automation": {
    id: "power-plant-dcs-automation",
    name: "Power Plant DCS, SCADA, Wind Converters & Grid-Forming PCS (DEA)",
    category: "env-automation",
    subtitle: "Dongfang Automation full-plant digital control, power electronics & smart EMS",
    description: "Dongfang Electric Automatic Control Engineering (DEA) provides 100% autonomous utility Distributed Control Systems (DCS), renewable SCADA/EMS platforms, multi-MW wind power converters, and grid-forming energy storage PCS.",
    features: [
      "Autonomous redundant DCS platform for 1000MW thermal, hydro, gas, and nuclear plants",
      "High-reliability 5MW–26MW offshore & onshore full-power wind turbine converters",
      "Grid-forming energy storage PCS with virtual synchronous generator (VSG) inertia",
      "AI-powered smart power station diagnostics, digital twin & automated AGC/AVC"
    ],
    specs: {
      "DCS Reliability": "99.999% Dual-Redundant Architecture",
      "Wind Converter Range": "3 MW – 26 MW Full-Power",
      "PCS Efficiency": "> 98.8% (1,500V DC)",
      "Certifications": "CE, IEC 61508 SIL-3, ISO 9001"
    },
    applications: [
      "Thermal, hydro, nuclear & combined-cycle power station central automation",
      "Utility wind farms, solar plants & smart microgrid energy management"
    ],
    images: ['/images/dec/dec-hv-vfd.jpg']
  }
};

export function getDecProductData(id: string, lang: string = 'en'): DecProduct {
  const base = decProductsData[id] || decProductsData['hydro-turbines'];
  const locale = getDecLocale(lang);
  const localized = locale.products[base.id];
  if (!localized) return base;
  return {
    ...base,
    name: localized.name,
    subtitle: localized.subtitle,
    description: localized.description,
    features: localized.features,
    specs: localized.specs,
    applications: localized.applications,
  };
}

// Compatibility wrapper for previous code
export const getTbmProductData = getDecProductData;
