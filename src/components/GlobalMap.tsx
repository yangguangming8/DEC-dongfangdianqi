import React, { memo, useState } from "react";
import { useTranslation } from "react-i18next";
import { feature } from "topojson-client";
import { geoEqualEarth, geoPath } from "d3-geo";
import { Globe, MapPin, Zap, ShieldCheck, Navigation } from "lucide-react";
import { worldData } from "../data/worldData";

// Projection configuration
const PROJECTION_SCALE = 160;
const PROJECTION_CENTER: [number, number] = [15, 12];
const SVG_WIDTH = 800;
const SVG_HEIGHT = 450;

// Setup d3-geo projection instance
const proj = geoEqualEarth()
  .scale(PROJECTION_SCALE)
  .center(PROJECTION_CENTER)
  .translate([SVG_WIDTH / 2, SVG_HEIGHT / 2]);

const pathGenerator = geoPath().projection(proj);

// Pre-project all 177 country landmass shapes synchronously (works on SSR & Client!)
const geojson = feature(worldData as any, (worldData as any).objects.countries) as any;
const COUNTRY_PATHS = (geojson.features || []).map((feat: any, idx: number) => ({
  id: feat.id || `country-${idx}`,
  name: feat.properties?.name || "Country",
  d: pathGenerator(feat) || ""
})).filter((item: any) => item.d.length > 0);

// China TBM Heavy Manufacturing HQ (Zhengzhou Industrial Base)
const CHINA_ORIGIN = {
  name: "China TBM Manufacturing HQ",
  city: "Zhengzhou Heavy Equipment Industrial Base",
  country: "China",
  coordinates: [113.62, 34.75] as [number, number]
};

interface Destination {
  id: string;
  name: string;
  country: string;
  coordinates: [number, number];
  product: string;
  highlight: string;
  client: string;
}

const DESTINATIONS: Destination[] = [
  {
    id: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    coordinates: [55.27, 25.20],
    product: "2x Ø11.05m Earth Pressure Balance (EPB) TBMs",
    highlight: "Dubai Deep Stormwater Drainage Tunnel (927.2m max monthly advance record)",
    client: "Dubai Municipality / BESIX - FGV JV"
  },
  {
    id: "paris",
    name: "Paris",
    country: "France",
    coordinates: [2.35, 48.85],
    product: "2x Ø9.86m Earth Pressure Balance (EPB) TBMs",
    highlight: "Grand Paris Express Line 15 (11.2 km dense urban subway excavation)",
    client: "Société des Grands Projets / Salini Impregilo JV"
  },
  {
    id: "swinoujscie",
    name: "Swinoujscie",
    country: "Poland",
    coordinates: [14.25, 53.91],
    product: "1x Ø13.46m Large-Diameter Slurry Shield TBM",
    highlight: "Swina Strait Subsea Road Tunnel (1.48 km drive under 4.0 bar water pressure)",
    client: "GDDKiA / PORR JV"
  },
  {
    id: "singapore",
    name: "Singapore",
    country: "Singapore",
    coordinates: [103.82, 1.35],
    product: "37 Heavy TBM Fleet (EPB, Slurry & Rectangular Jacking)",
    highlight: "Thomson-East Coast & Cross Island Line Metro Network Expansion",
    client: "Singapore Land Transport Authority (LTA)"
  },
  {
    id: "napoli",
    name: "Napoli / Lonato",
    country: "Italy",
    coordinates: [12.49, 41.90],
    product: "13 Heavy Dual-Mode (EPB/Open) TBMs",
    highlight: "Napoli-Bari High-Speed Railway Alpine & Apennine Mountain Tunnels",
    client: "RFI / Webuild / Cepav Due JV"
  },
  {
    id: "kvesheti",
    name: "Kvesheti",
    country: "Georgia",
    coordinates: [44.50, 42.45],
    product: "1x Ø15.08m Single Shield Hard Rock TBM",
    highlight: "Caucasus Mountain Highway Tunnel (8.86 km drive through hard basalt)",
    client: "Ministry of Regional Development & Infrastructure"
  },
  {
    id: "moscow",
    name: "Moscow",
    country: "Russia",
    coordinates: [37.61, 55.75],
    product: "EPB Shield TBM Fleet",
    highlight: "Moscow Metro Big Circle Line Underground Expansion",
    client: "Mosinzhproekt / China Railway Construction Corp"
  },
  {
    id: "istanbul",
    name: "Istanbul",
    country: "Turkey",
    coordinates: [28.97, 41.01],
    product: "Ø6.48m Earth Pressure Balance (EPB) TBM",
    highlight: "Istanbul Metro Line & Subsea Water Infrastructure Network",
    client: "Istanbul Metropolitan Municipality"
  },
  {
    id: "riyadh",
    name: "Riyadh",
    country: "Saudi Arabia",
    coordinates: [46.71, 24.71],
    product: "Ø2.4m Slurry Microtunneling Pipe Jacking Systems",
    highlight: "Riyadh Urban Deep Utility & Sewer Pipe Jacking Projects",
    client: "Riyadh Water & Sewage Authority"
  },
  {
    id: "bogota",
    name: "Bogota",
    country: "Colombia",
    coordinates: [-74.07, 4.71],
    product: "EPB Heavy Shield TBM",
    highlight: "Bogota Metro Line 1 Heavy Underground Drive",
    client: "Metro de Bogotá"
  },
  {
    id: "jakarta",
    name: "Jakarta",
    country: "Indonesia",
    coordinates: [106.84, -6.20],
    product: "High Water-Pressure Slurry Shield TBM",
    highlight: "Jakarta Transit System & Hydro-Diversion Tunneling",
    client: "PT MRT Jakarta"
  },
  {
    id: "melbourne",
    name: "Melbourne",
    country: "Australia",
    coordinates: [144.96, -37.81],
    product: "Hard Rock Gripper TBM",
    highlight: "Melbourne Urban Metro & Rail Infrastructure",
    client: "Metro Rail Authority"
  },
  {
    id: "saopaulo",
    name: "Sao Paulo",
    country: "Brazil",
    coordinates: [-46.63, -23.55],
    product: "Urban EPB Shield TBM",
    highlight: "Sao Paulo Metro Line 6 Orange Subway Tunneling Drive",
    client: "Linha Universidade JV"
  },
  {
    id: "vancouver",
    name: "Vancouver",
    country: "Canada",
    coordinates: [-123.12, 49.28],
    product: "Slurry Shield TBM System",
    highlight: "Broadway Subway Extension Tunnel Drive",
    client: "Transportation Investment Corp"
  }
];

// Helper to compute smooth quadratic Bezier arc path between origin and destination
function getArcPath(ox: number, oy: number, dx: number, dy: number) {
  const mx = (ox + dx) / 2;
  const my = (oy + dy) / 2;
  const dist = Math.hypot(dx - ox, dy - oy);

  // Calculate arc elevation based on distance (upwards curve in SVG coordinates)
  const arcHeight = Math.min(Math.max(dist * 0.32, 35), 110);
  const cx = mx + (dx - ox) * 0.08;
  const cy = my - arcHeight;

  return `M ${ox.toFixed(1)},${oy.toFixed(1)} Q ${cx.toFixed(1)},${cy.toFixed(1)} ${dx.toFixed(1)},${dy.toFixed(1)}`;
}

const GlobalMap: React.FC = () => {
  const { t } = useTranslation();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const localizedDestinations = DESTINATIONS.map(d => {
    const loc = t(`cases.mapDestinations.${d.id}`, { returnObjects: true }) as any;
    return {
      ...d,
      name: loc?.name || d.name,
      country: loc?.country || d.country,
      product: loc?.product || d.product,
      highlight: loc?.highlight || d.highlight,
    };
  });

  // Projected origin coordinates in SVG viewport
  const originPt = proj(CHINA_ORIGIN.coordinates) || [400, 200];
  const [ox, oy] = originPt;

  const activeDest = localizedDestinations.find((d) => d.id === hoveredId) || localizedDestinations[0];

  return (
    <div className="w-full h-full bg-slate-900 relative overflow-hidden flex flex-col font-sans select-none rounded-sm border border-slate-800 shadow-2xl">
      {/* Styles for dynamic SVG arc light flow animation */}
      <style>{`
        @keyframes dashMove {
          from {
            stroke-dashoffset: 260;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        .animated-flow-dash {
          stroke-dasharray: 45 220;
          animation: dashMove 2.8s linear infinite;
        }
        .animated-flow-dash-fast {
          stroke-dasharray: 60 200;
          animation: dashMove 1.6s linear infinite;
        }
      `}</style>

      {/* Header Overlay Bar */}
      <div className="absolute top-0 left-0 right-0 p-4 sm:p-5 bg-gradient-to-b from-slate-950/95 via-slate-950/75 to-transparent z-30 pointer-events-none flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/40">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 border border-amber-500/30 rounded-sm text-amber-400">
            <Globe className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-white text-sm sm:text-base font-bold tracking-wide flex items-center gap-2">
              {t('cases.globalMapTitle', 'GLOBAL EQUIPMENT FOOTPRINT & PROJECT NETWORK')}
            </h3>
            <p className="text-slate-400 text-xs">
              {t('cases.globalMapSubtitle', 'Dynamic Export Flow Routes from China Heavy Manufacturing HQ to 30+ Nations')}
            </p>
          </div>
        </div>

        {/* Global Statistics Badges */}
        <div className="flex items-center gap-2 sm:gap-4 text-xs">
          <div className="bg-slate-950/90 border border-slate-700/60 px-3 py-1.5 rounded-sm flex items-center gap-2 text-slate-300">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-bold text-amber-400">{t('cases.tbmsExported', '1,700+ TBMs Exported')}</span>
          </div>
          <div className="bg-slate-950/90 border border-slate-700/60 px-3 py-1.5 rounded-sm flex items-center gap-2 text-slate-300 hidden md:flex">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-bold text-cyan-400">{t('cases.tunnelingDistance', '5,000+ km Tunneling Distance')}</span>
          </div>
        </div>
      </div>

      {/* SVG Map Projection Area */}
      <div className="w-full h-full relative z-10 flex items-center justify-center pt-10 pb-12">
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="w-full h-full"
          style={{ width: "100%", height: "100%" }}
        >
          <defs>
            {/* Glow filters for dots and arcs */}
            <filter id="glow-arc" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="glow-dot" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Clean Bright Flat Map Geographies - Rendered 100% Synchronously during SSR */}
          <g className="rsm-geographies">
            {COUNTRY_PATHS.map((country: any) => (
              <path
                key={country.id}
                d={country.d}
                fill="#334155"
                stroke="#64748b"
                strokeWidth={0.7}
                className="transition-colors duration-200 hover:fill-slate-600 hover:stroke-slate-400 cursor-pointer"
              >
                <title>{country.name}</title>
              </path>
            ))}
          </g>

          {/* Dynamic Curved Flow Arc Lines from China to Destinations */}
          {localizedDestinations.map((dest, i) => {
            const destPt = proj(dest.coordinates) || [0, 0];
            const [dx, dy] = destPt;
            const pathD = getArcPath(ox, oy, dx, dy);
            const isHovered = hoveredId === dest.id;

            return (
              <g
                key={`arc-group-${dest.id}`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredId(dest.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Track Base Arc */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isHovered ? "#fbbf24" : "rgba(56, 189, 248, 0.25)"}
                  strokeWidth={isHovered ? 2.5 : 1}
                  strokeDasharray="3 3"
                  className="transition-colors duration-300"
                />

                {/* Animated Glowing Light Flow Along Arc */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isHovered ? "#fbbf24" : "#38bdf8"}
                  strokeWidth={isHovered ? 3.5 : 2}
                  strokeLinecap="round"
                  filter="url(#glow-arc)"
                  className={isHovered ? "animated-flow-dash-fast" : "animated-flow-dash"}
                  style={{
                    animationDelay: `${(i % 5) * 0.4}s`,
                    animationDuration: isHovered ? "1.4s" : `${2.4 + (i % 4) * 0.3}s`
                  }}
                />
              </g>
            );
          })}

          {/* Export Destination Markers */}
          {localizedDestinations.map((dest) => {
            const destPt = proj(dest.coordinates) || [0, 0];
            const [dx, dy] = destPt;
            const isHovered = hoveredId === dest.id;

            return (
              <g
                key={`marker-${dest.id}`}
                transform={`translate(${dx}, ${dy})`}
                className="cursor-pointer group"
                onMouseEnter={() => setHoveredId(dest.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Outer Pulsing Beacon Ring */}
                <circle
                  r={isHovered ? 9 : 5}
                  fill="none"
                  stroke={isHovered ? "#fbbf24" : "#38bdf8"}
                  strokeWidth={1}
                  className="animate-ping opacity-75"
                />
                {/* Center Node Dot */}
                <circle
                  r={isHovered ? 5 : 3.5}
                  fill={isHovered ? "#fbbf24" : "#0284c7"}
                  stroke="#ffffff"
                  strokeWidth={1.2}
                  filter="url(#glow-dot)"
                />
                {/* City Label */}
                <text
                  textAnchor="middle"
                  y={-10}
                  style={{
                    fontFamily: "Inter, system-ui, sans-serif",
                    fontSize: isHovered ? "9px" : "7px",
                    fontWeight: isHovered ? "bold" : "600",
                    fill: isHovered ? "#fbbf24" : "#cbd5e1"
                  }}
                  className="transition-all duration-200 pointer-events-none drop-shadow-md"
                >
                  {dest.name}
                </text>
              </g>
            );
          })}

          {/* China TBM Manufacturing HQ Marker */}
          <g transform={`translate(${ox}, ${oy})`} className="cursor-pointer">
            {/* Radar pulse rings */}
            <circle r={14} fill="#f59e0b" opacity={0.2} className="animate-pulse" />
            <circle r={9} fill="none" stroke="#f59e0b" strokeWidth={1} className="animate-ping opacity-75" />
            <circle r={5} fill="#f59e0b" stroke="#ffffff" strokeWidth={1.5} filter="url(#glow-dot)" />
            {/* Crosshair Target Lines */}
            <line x1="-8" y1="0" x2="8" y2="0" stroke="#f59e0b" strokeWidth="0.8" opacity={0.9} />
            <line x1="0" y1="-8" x2="0" y2="8" stroke="#f59e0b" strokeWidth="0.8" opacity={0.9} />
            <text
              textAnchor="middle"
              y={-15}
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: "8.5px",
                fontWeight: "bold",
                fill: "#fbbf24",
                letterSpacing: "0.5px"
              }}
              className="drop-shadow-lg"
            >
              CHINA HQ (ZHENGZHOU BASE)
            </text>
          </g>
        </svg>
      </div>

      {/* Interactive Tooltip Card for Selected / Hovered Destination */}
      <div className="absolute bottom-12 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-sm p-4 text-white z-30 shadow-2xl transition-all duration-300">
        <div className="flex items-start justify-between gap-3 mb-1.5">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
            <h4 className="font-bold text-amber-400 text-sm">
              {activeDest.name}, {activeDest.country}
            </h4>
          </div>
          <span className="text-[10px] font-semibold tracking-wider px-2 py-0.5 bg-blue-500/20 text-cyan-300 border border-cyan-500/30 rounded-sm uppercase">
            TBM Project Route
          </span>
        </div>
        <p className="text-xs font-semibold text-slate-200 mb-1">
          <span className="text-slate-400 font-normal">Model Deployed: </span>
          {activeDest.product}
        </p>
        <p className="text-xs text-slate-300 leading-relaxed mb-2">
          <span className="text-slate-400 font-normal">Breakthrough: </span>
          {activeDest.highlight}
        </p>
        <div className="text-[11px] text-slate-400 border-t border-slate-800 pt-1.5 flex justify-between items-center">
          <span>Client: <strong className="text-slate-300">{activeDest.client}</strong></span>
          <span className="text-cyan-400 font-medium text-[10px] uppercase">Route Active</span>
        </div>
      </div>

      {/* Footer Map Legend */}
      <div className="absolute bottom-0 left-0 right-0 px-6 py-2 bg-slate-950/90 border-t border-slate-800/80 z-30 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-amber-500 rounded-full border border-white inline-block"></span>
            <span>{t('cases.mapHq') || 'China TBM Manufacturing HQ'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-cyan-500 rounded-full border border-white inline-block"></span>
            <span>{t('cases.mapActive') || 'Active TBM Project Market'}</span>
          </div>
          <div className="flex items-center gap-2 hidden sm:flex">
            <span className="w-6 h-0.5 bg-gradient-to-r from-amber-400 to-cyan-400 rounded-full inline-block"></span>
            <span>{t('cases.mapRoute') || 'Dynamic Export Route Arc'}</span>
          </div>
        </div>

        <div className="text-slate-500 text-[11px] hidden md:block">
          {t('cases.mapHover') || 'Hover over nodes to inspect TBM project details'}
        </div>
      </div>
    </div>
  );
};

export default memo(GlobalMap);

