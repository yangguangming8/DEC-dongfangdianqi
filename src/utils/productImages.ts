// Verified 1-to-1 corporate & official photography mappings for China Dongfang Electric Corporation (DEC Group)

export interface MediaGalleryItem {
  src: string;
  label: string;
  type?: 'image' | 'video';
  poster?: string;
}

export const IMG_HERO = '/images/dec/dec-hero-clean-energy.jpg';
export const IMG_HYDRO = '/images/dec/dec-hydro-1000mw.jpg';
export const IMG_GAS = '/images/dec/dec-gas-turbine.jpg';
export const IMG_NUCLEAR = '/images/dec/dec-nuclear.jpg';
export const IMG_CLEAN_COAL = '/images/dec/dec-clean-coal.jpg';
export const IMG_DUYEN_HAI = '/images/dec/dec-duyen-hai-epc.jpg';
export const IMG_RIG = '/images/dec/dec-honghua-rig.jpg';
export const IMG_OFFSHORE_RIG = '/images/dec/dec-offshore-rig.jpg';
export const IMG_SHALE_FRAC = '/images/dec/dec-shale-frac.jpg';
export const IMG_DONGSHU = '/images/dec/dec-dongshu-materials.jpg';
export const IMG_COATING = '/images/dec/dec-anti-corrosion.jpg';
export const IMG_H2_VESSEL = '/images/dec/dec-hydrogen-vessel.jpg';
export const IMG_FUEL_CELL = '/images/dec/dec-fuel-cell.jpg';
export const IMG_HYDROGEN = '/images/dec/dec-hydrogen-bess.jpg';
export const IMG_SCR = '/images/dec/dec-scr-catalyst.jpg';
export const IMG_VFD = '/images/dec/dec-hv-vfd.jpg';
export const IMG_SOLAR_CSP = '/images/dec/dec-solar-csp.jpg';

export const productImages: Record<string, string> = {
  'hydro-turbines': IMG_HYDRO,
  'wind-turbines': IMG_HERO,
  'gas-turbines': IMG_GAS,
  'nuclear-equipment': IMG_NUCLEAR,
  'clean-coal-turbines': IMG_CLEAN_COAL,
  'land-drilling-rigs': IMG_RIG,
  'offshore-drilling-packages': IMG_OFFSHORE_RIG,
  'shale-gas-fracturing': IMG_SHALE_FRAC,
  'wind-blade-resins': IMG_DONGSHU,
  'electrical-insulation-resins': IMG_VFD,
  'anti-corrosion-coatings': IMG_COATING,
  'hydrogen-vessel-resins': IMG_H2_VESSEL,
  'hydrogen-fuel-cells': IMG_FUEL_CELL,
  'refueling-stations': IMG_HYDROGEN,
  'battery-energy-storage': IMG_HYDROGEN,
  'scr-catalysts': IMG_SCR,
  'high-voltage-vfd': IMG_VFD,
  'industrial-cybersecurity': IMG_VFD,
  'epc-power-plants': IMG_DUYEN_HAI,
  'heavy-equipment-logistics': IMG_OFFSHORE_RIG,
  'pumped-storage-hydro': IMG_HYDRO,
  'solar-csp-power': IMG_SOLAR_CSP,
  'synchronous-condensers': IMG_HYDRO,
  'petrochemical-vessels': IMG_CLEAN_COAL,
  'wind-pultrusion-nacelles': IMG_DONGSHU,
  'water-electrolyzers': IMG_FUEL_CELL,
  'compressed-air-storage': IMG_GAS,
  'power-plant-dcs-automation': IMG_VFD,
};

export const productGalleries: Record<string, MediaGalleryItem[]> = {
  'hydro-turbines': [
    { src: IMG_HYDRO, label: 'Baihetan 1000MW Francis Hydro Turbine Generator Hall', type: 'image' },
  ],
  'wind-turbines': [
    { src: IMG_HERO, label: 'DEC 18MW / 26MW Offshore Direct-Drive PMG Wind Turbines', type: 'image' },
    { src: IMG_DONGSHU, label: '100m+ Offshore Wind Turbine Blade Composite Manufacturing', type: 'image' },
  ],
  'gas-turbines': [
    { src: IMG_GAS, label: 'DEC G50 Heavy-Duty Gas Turbine Rotor & Combined Cycle Hall', type: 'image' },
  ],
  'nuclear-equipment': [
    { src: IMG_NUCLEAR, label: 'Generation-III Hualong-One Coastal Nuclear Power Station', type: 'image' },
  ],
  'clean-coal-turbines': [
    { src: IMG_CLEAN_COAL, label: 'Ultra-Supercritical Clean-Coal Coastal Power Complex', type: 'image' },
    { src: IMG_DUYEN_HAI, label: 'Turnkey Coastal Thermal Power Plant EPC', type: 'image' },
  ],
  'land-drilling-rigs': [
    { src: IMG_RIG, label: 'Honghua 9000m Automated VFD Land Oil Drilling Rig', type: 'image' },
  ],
  'offshore-drilling-packages': [
    { src: IMG_OFFSHORE_RIG, label: 'Honghua Offshore Deepwater Drilling Vessel & Package', type: 'image' },
  ],
  'shale-gas-fracturing': [
    { src: IMG_SHALE_FRAC, label: 'Honghua Electric Shale Gas Multi-Well Fracturing Pad', type: 'image' },
  ],
  'wind-blade-resins': [
    { src: IMG_DONGSHU, label: 'Sichuan Dongshu DNV-Certified Wind Blade Vacuum Infusion Resins', type: 'image' },
  ],
  'anti-corrosion-coatings': [
    { src: IMG_COATING, label: 'Sichuan Dongshu C5-M Offshore Wind Tower Heavy-Duty Coating', type: 'image' },
  ],
  'hydrogen-vessel-resins': [
    { src: IMG_H2_VESSEL, label: 'Sichuan Dongshu Type IV 70MPa Carbon-Fiber Hydrogen Cylinder Winding', type: 'image' },
  ],
  'hydrogen-fuel-cells': [
    { src: IMG_FUEL_CELL, label: 'DEC Hydrogen 120kW–200kW Commercial Fuel Cell Engine Stack', type: 'image' },
    { src: IMG_HYDROGEN, label: 'DEC Hydrogen Refueling & Grid-Scale BESS Park', type: 'image' },
  ],
  'scr-catalysts': [
    { src: IMG_SCR, label: 'DEC Kaitairui SCR De-NOx Ceramic Honeycomb Catalyst Modules', type: 'image' },
  ],
  'high-voltage-vfd': [
    { src: IMG_VFD, label: 'Dongfang Hitachi 10kV High-Voltage Variable Frequency Drive Cabinets', type: 'image' },
  ],
};

export const productVideos: Record<string, string[]> = {};

export const defaultHeroImage = IMG_HERO;

export function getProductImage(productId: string): string {
  return productImages[productId] || defaultHeroImage;
}
