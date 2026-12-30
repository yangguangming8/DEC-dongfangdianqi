// Photo gallery provider for Global TBM Machinery & Engineering Equipment

export interface GalleryImage {
  src: string;
  categoryId: string;
  dirName: string;
  filename: string;
  titleKey: string;
  title?: string;
}

export const GALLERY_DIR_MAP: Record<string, string> = {
  'Earth Pressure Balance TBM': 'epb-tbm',
  'Slurry Pressure Balance TBM': 'slurry-tbm',
  'Hard Rock TBM': 'hard-rock-tbm',
  'Microtunneling & Pipe Jacking': 'pipe-jacking-microtunneling',
  'Cutters & Component Parts': 'tbm-cutters-parts',
};

export const GALLERY_CATEGORY_ORDER = [
  'epb-tbm',
  'slurry-tbm',
  'hard-rock-tbm',
  'pipe-jacking-microtunneling',
  'tbm-cutters-parts',
];

export const realGalleryImages: GalleryImage[] = [
  // 1. Earth Pressure Balance (EPB) TBM
  {
    src: '/images/creg_epb_paris.jpg',
    categoryId: 'epb-tbm',
    dirName: 'epb-tbm',
    filename: 'grand-paris-epb-tbm.jpg',
    titleKey: 'gallery.items.grandParisEpb',
    title: 'Grand Paris Express Metro Line 16 Lot 2 Ø9.86m EPB TBM'
  },
  {
    src: '/images/creg_epb_dubai.jpg',
    categoryId: 'epb-tbm',
    dirName: 'epb-tbm',
    filename: 'dubai-deep-storm-epb.jpg',
    titleKey: 'gallery.items.dubaiDeepStorm',
    title: 'Dubai Deep Storm Water System Ø11.05m EPB TBM'
  },
  {
    src: '/images/creg_tbm_lineup.jpg',
    categoryId: 'epb-tbm',
    dirName: 'epb-tbm',
    filename: 'tbm-factory-assembly-lineup.jpg',
    titleKey: 'gallery.items.tbmFactoryLineup',
    title: 'Heavy TBM Workshop Assembly Lineup'
  },
  {
    src: '/images/creg/page_40_img_1.jpg',
    categoryId: 'epb-tbm',
    dirName: 'epb-tbm',
    filename: 'metro-shaft-breakthrough.jpg',
    titleKey: 'gallery.items.metroShaftBreakthrough',
    title: 'Urban Metro Shaft Subterranean EPB Breakthrough'
  },

  // 2. Slurry Pressure Balance TBM
  {
    src: '/images/creg_slurry_poland.jpg',
    categoryId: 'slurry-tbm',
    dirName: 'slurry-tbm',
    filename: 'poland-swinoujscie-slurry-tbm.jpg',
    titleKey: 'gallery.items.polandSwinoujscie',
    title: 'Poland Swinoujscie Subsea Highway Tunnel Ø13.46m Slurry TBM'
  },
  {
    src: '/images/slurry_shield_tbm.jpg',
    categoryId: 'slurry-tbm',
    dirName: 'slurry-tbm',
    filename: 'estuary-high-pressure-slurry-tbm.jpg',
    titleKey: 'gallery.items.estuarySeaCrossing',
    title: 'Super-Large Estuary & Sea Crossing Slurry Shield TBM'
  },
  {
    src: '/images/creg/page_30_img_1.jpg',
    categoryId: 'slurry-tbm',
    dirName: 'slurry-tbm',
    filename: 'slurry-separation-plant.jpg',
    titleKey: 'gallery.items.slurrySeparationPlant',
    title: 'High-Capacity Slurry Circulation & Separation Unit'
  },

  // 3. Hard Rock TBM (Open & Shielded)
  {
    src: '/images/creg_hardrock_gaoligong.jpg',
    categoryId: 'hard-rock-tbm',
    dirName: 'hard-rock-tbm',
    filename: 'gaoligong-hardrock-open-tbm.jpg',
    titleKey: 'gallery.items.gaoligongHardrock',
    title: 'Gaoligong Mountain Railway 34.5km Hard Rock Open Beam TBM'
  },
  {
    src: '/images/creg_shield_georgia.jpg',
    categoryId: 'hard-rock-tbm',
    dirName: 'hard-rock-tbm',
    filename: 'georgia-kk-highway-single-shield.jpg',
    titleKey: 'gallery.items.georgiaSingleShield',
    title: 'Georgia KK Mountain Highway Ø15.08m Single Shield Hard Rock TBM'
  },
  {
    src: '/images/creg_snowy_australia.jpg',
    categoryId: 'hard-rock-tbm',
    dirName: 'hard-rock-tbm',
    filename: 'australia-snowy-hydro-tbm.jpg',
    titleKey: 'gallery.items.australiaSnowyHydro',
    title: 'Australia Snowy Hydro 2.0 Deep Mountain Hard Rock TBM'
  },
  {
    src: '/images/creg_dualmode_italy.jpg',
    categoryId: 'hard-rock-tbm',
    dirName: 'hard-rock-tbm',
    filename: 'italy-milano-verona-dual-mode.jpg',
    titleKey: 'gallery.items.italyMilanoVerona',
    title: 'Italy Milano-Verona High-Speed Rail Alpine Dual-Mode TBM'
  },

  // 4. Pipe Jacking & Microtunneling
  {
    src: '/images/creg_pipe_jacking_shenzhen.jpg',
    categoryId: 'pipe-jacking-microtunneling',
    dirName: 'pipe-jacking-microtunneling',
    filename: 'shenzhen-rectangular-pipe-jacking.jpg',
    titleKey: 'gallery.items.shenzhenRectangular',
    title: 'Shenzhen Metro 13.54m x 11.29m Super-Large Rectangular Jacking Machine'
  },
  {
    src: '/images/creg_sewage_pipe_jacking.jpg',
    categoryId: 'pipe-jacking-microtunneling',
    dirName: 'pipe-jacking-microtunneling',
    filename: 'dubai-sewage-slurry-jacking.jpg',
    titleKey: 'gallery.items.dubaiMicrotunneling',
    title: 'Dubai Deep Utility Network Microtunneling Slurry Jacking Machine'
  },
  {
    src: '/images/creg/page_28_img_1.jpg',
    categoryId: 'pipe-jacking-microtunneling',
    dirName: 'pipe-jacking-microtunneling',
    filename: 'underpass-epb-jacking-head.jpg',
    titleKey: 'gallery.items.underpassJackingHead',
    title: 'Urban Pedestrian Underpass Multi-Shaft EPB Rectangular Jacking Head'
  },

  // 5. TBM Cutters & Component Parts
  {
    src: '/images/hard_rock_cutters.jpg',
    categoryId: 'tbm-cutters-parts',
    dirName: 'tbm-cutters-parts',
    filename: '17-19-inch-heavy-disc-cutters.jpg',
    titleKey: 'gallery.items.heavyDiscCutters',
    title: '17" & 19" Forged Alloy Steel Heavy Disc Cutters'
  },
  {
    src: '/images/creg_factory_base.jpg',
    categoryId: 'tbm-cutters-parts',
    dirName: 'tbm-cutters-parts',
    filename: 'creg-cutterhead-fabrication-base.jpg',
    titleKey: 'gallery.items.factoryAssemblyBase',
    title: '60 TBM Assembly Lines & Cutterhead Fabrication Base'
  },
  {
    src: '/images/creg_luoning_pumped.jpg',
    categoryId: 'tbm-cutters-parts',
    dirName: 'tbm-cutters-parts',
    filename: 'tbm-main-drive-hydraulic-motors.jpg',
    titleKey: 'gallery.items.planetaryMainDrive',
    title: 'Multi-Motor Planetary Main Drive & Hydraulic Power Unit'
  },
  {
    src: '/images/creg/page_17_img_1.jpg',
    categoryId: 'tbm-cutters-parts',
    dirName: 'tbm-cutters-parts',
    filename: 'tungsten-carbide-scrapers-array.jpg',
    titleKey: 'gallery.items.tungstenCarbideScrapers',
    title: 'Micro-Grain Tungsten Carbide Scrapers & Hardfacing Array'
  }
];

export const galleryImages: GalleryImage[] = realGalleryImages;

