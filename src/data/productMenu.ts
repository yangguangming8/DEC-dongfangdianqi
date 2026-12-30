export interface ProductMenuItem {
  id: string;
  name: string;
  models?: string[];
}

export interface ProductCategory {
  id: string;
  name: string;
  items: ProductMenuItem[];
}

export const productMenu: ProductCategory[] = [
  {
    "id": "clean-energy",
    "name": "Clean Energy & Power Equipment",
    "items": [
      {
        "id": "hydro-turbines",
        "name": "Francis, Pelton & Kaplan Hydro Turbine Generators",
        "models": [
          "DEC-HT-1000MW",
          "DEC-HT-750MW",
          "DEC-PELTON-500MW"
        ]
      },
      {
        "id": "wind-turbines",
        "name": "Offshore & Onshore Wind Turbine Generators",
        "models": [
          "DEC-WIND-18MW-OFFSHORE",
          "DEC-WIND-26MW-OFFSHORE",
          "DEC-WIND-10MW-ONSHORE"
        ]
      },
      {
        "id": "gas-turbines",
        "name": "Heavy-Duty Gas Turbines (50MW G50 Series)",
        "models": [
          "DEC-GT-G50",
          "DEC-GT-F-CLASS",
          "DEC-GT-H-CLASS"
        ]
      },
      {
        "id": "nuclear-equipment",
        "name": "Nuclear Power Island Key Equipment & Generators",
        "models": [
          "DEC-NUC-HUALONG1",
          "DEC-NUC-CAP1400",
          "DEC-NUC-STEAM-GEN"
        ]
      },
      {
        "id": "clean-coal-turbines",
        "name": "Ultra-Supercritical Clean Thermal Power Units",
        "models": [
          "DEC-USC-1000MW",
          "DEC-USC-660MW"
        ]
      },
      {
        "id": "pumped-storage-hydro",
        "name": "Pumped Storage Hydro Units (10MW–450MW)",
        "models": [
          "DEC-PSH-450MW",
          "DEC-PSH-VAR-SPEED",
          "DEC-PSH-850M-HEAD"
        ]
      },
      {
        "id": "solar-csp-power",
        "name": "Solar PV & Concentrated Solar Power (CSP) Systems",
        "models": [
          "DEC-CSP-TOWER-100MW",
          "DEC-MOLTEN-SALT-SG",
          "DEC-PV-UTILITY"
        ]
      },
      {
        "id": "synchronous-condensers",
        "name": "Large & Distributed Synchronous Condensers (10–300 Mvar)",
        "models": [
          "DEC-SC-300MVAR",
          "DEC-SC-50MVAR-DIST"
        ]
      }
    ]
  },
  {
    "id": "oil-gas-rigs",
    "name": "Oil & Gas Rigs & Marine Equipment (Honghua)",
    "items": [
      {
        "id": "land-drilling-rigs",
        "name": "API Certified Intelligent Land Drilling Rigs",
        "models": [
          "HH-RIG-9000M",
          "HH-RIG-7000M-DBS",
          "HH-RIG-5000M-FAST"
        ]
      },
      {
        "id": "offshore-drilling-packages",
        "name": "Offshore Drilling Packages & Jack-Up Platform Rigs",
        "models": [
          "HH-OFFSHORE-375FT",
          "HH-DRILL-MODULE-6000M"
        ]
      },
      {
        "id": "shale-gas-fracturing",
        "name": "High-Pressure Shale Gas Fracturing Equipment",
        "models": [
          "HH-FRAC-5000HP",
          "HH-FRAC-PUMP-2500"
        ]
      },
      {
        "id": "petrochemical-vessels",
        "name": "High-Pressure Petrochemical Vessels, Gasifiers & Industrial Turbines",
        "models": [
          "DBC-GASIFIER-3000T",
          "DBC-AMMONIA-REACTOR",
          "DFSTW-IND-TURBINE"
        ]
      }
    ]
  },
  {
    "id": "advanced-materials",
    "name": "Advanced Materials & Resins (Dongshu)",
    "items": [
      {
        "id": "wind-blade-resins",
        "name": "Wind Turbine Blade Epoxy Resins & Structural Adhesives",
        "models": [
          "DS-RESIN-INFUSION",
          "DS-ADHESIVE-5000",
          "DS-STRUCTURAL-GEL"
        ]
      },
      {
        "id": "electrical-insulation-resins",
        "name": "High-Voltage Electrical Insulation Varnishes & Resins",
        "models": [
          "DS-INSUL-VPI-1000",
          "DS-INSUL-CLASS-H",
          "DS-ENCAP-ELECTRONIC"
        ]
      },
      {
        "id": "anti-corrosion-coatings",
        "name": "Heavy Duty Industrial & Marine Anti-Corrosion Coatings",
        "models": [
          "DS-COAT-EPOXY-ZINC",
          "DS-COAT-FLUOROCARBON",
          "DS-COAT-WIND-TOWER"
        ]
      },
      {
        "id": "hydrogen-vessel-resins",
        "name": "Type IV Hydrogen Storage Cylinder Resin Matrix",
        "models": [
          "DS-H2-CYLINDER-RESIN-70MPA",
          "DS-COMPOSITE-MATRIX-35MPA"
        ]
      },
      {
        "id": "wind-pultrusion-nacelles",
        "name": "Pultruded Carbon Spar Caps, Base Epoxy Resins & Nacelle Covers (Dongshu)",
        "models": [
          "DS-DQ230E-PULTRUSION",
          "DS-DF127-DF128-BASE",
          "DS-NACELLE-COVER"
        ]
      }
    ]
  },
  {
    "id": "hydrogen-storage",
    "name": "Hydrogen Fuel Cells & Energy Storage",
    "items": [
      {
        "id": "hydrogen-fuel-cells",
        "name": "Hydrogen Fuel Cell Stacks & Engine Systems",
        "models": [
          "DEC-H2-STACK-120KW",
          "DEC-H2-ENGINE-80KW",
          "DEC-H2-MEAS-PRO"
        ]
      },
      {
        "id": "refueling-stations",
        "name": "Integrated Hydrogen Refueling Station Equipment",
        "models": [
          "DEC-HRS-35MPA",
          "DEC-HRS-70MPA-DUAL"
        ]
      },
      {
        "id": "battery-energy-storage",
        "name": "Containerized Battery Energy Storage Systems (BESS)",
        "models": [
          "DEC-BESS-Container-2MWH",
          "DEC-BESS-MICROGRID-500KW"
        ]
      },
      {
        "id": "water-electrolyzers",
        "name": "Alkaline (2000 Nm³/h) & MW-Class PEM Water Electrolyzers",
        "models": [
          "DEC-ALK-2000NM3",
          "DEC-PEM-MW-STACK"
        ]
      },
      {
        "id": "compressed-air-storage",
        "name": "Compressed Air (CAES) & CO₂ Long-Duration Energy Storage",
        "models": [
          "DEC-CAES-300MW",
          "DEC-CO2-STORAGE-TURBINE"
        ]
      }
    ]
  },
  {
    "id": "env-automation",
    "name": "Environmental & Drives (DEC Automation)",
    "items": [
      {
        "id": "scr-catalysts",
        "name": "SCR De-NOx Catalysts & Flue Gas Treatment Systems",
        "models": [
          "DEC-CATALYST-HONEYCOMB",
          "DEC-CATALYST-PLATE-TYPE"
        ]
      },
      {
        "id": "high-voltage-vfd",
        "name": "High-Voltage Variable Frequency Drives (Hitachi DEC)",
        "models": [
          "DEC-VFD-HIVERT-6KV",
          "DEC-VFD-HIVERT-10KV",
          "DEC-SVG-COMPENSATION"
        ]
      },
      {
        "id": "industrial-cybersecurity",
        "name": "Industrial Control System Cybersecurity & Firewalls",
        "models": [
          "DEC-CYBER-FIREWALL-ICS",
          "DEC-CYBER-MONITOR-PRO"
        ]
      },
      {
        "id": "power-plant-dcs-automation",
        "name": "Power Plant DCS, SCADA, Wind Converters & Grid-Forming PCS (DEA)",
        "models": [
          "DEA-DCS-SMARTPLANT",
          "DEA-PCS-GRIDFORM",
          "DEA-WIND-CONVERTER"
        ]
      }
    ]
  },
  {
    "id": "epc-services",
    "name": "Overseas Power EPC & Heavy Logistics",
    "items": [
      {
        "id": "epc-power-plants",
        "name": "Turnkey Power Plant EPC & Transmission Engineering",
        "models": [
          "DEC-EPC-HYDRO-TURNKEY",
          "DEC-EPC-SOLAR-WIND",
          "DEC-EPC-SUBSTATION-500KV"
        ]
      },
      {
        "id": "heavy-equipment-logistics",
        "name": "Over-Dimensional Heavy Power Cargo International Logistics",
        "models": [
          "DEC-LOGISTICS-GEN-SHIP",
          "DEC-LOGISTICS-MULTI-AXLE"
        ]
      }
    ]
  }
];
