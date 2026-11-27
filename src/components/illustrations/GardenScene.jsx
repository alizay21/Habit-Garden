import React from 'react';

/**
 * Premium 2.5D Garden Hero Environment for Little Bloom
 * Features dimensional cottage with shingle textures, stone masonry,
 * glass reflections, volumetric sunlight, drifting clouds, fluttering butterflies,
 * wooden fence with grain, and dynamic blooming plants.
 */
export default function GardenScene({
  plants = [],
  inventory = [],
  onPlantClick,
  onEmptyPlotClick
}) {
  const plotCoordinates = [
    { x: 380, y: 308 },
    { x: 485, y: 305 },
    { x: 590, y: 308 },
    { x: 695, y: 312 },
    { x: 795, y: 315 }
  ];

  const hasBench = inventory.includes('decor_bench');
  const hasBirdbath = inventory.includes('decor_birdbath');
  const hasLanterns = inventory.includes('decor_lanterns');
  const hasWindmill = inventory.includes('decor_windmill');
  const hasCatBed = inventory.includes('decor_cat_bed');

  return (
    <svg
      viewBox="0 0 900 360"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="garden-hero-svg"
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        {/* Sky Gradient */}
        <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#CBE6FA" />
          <stop offset="60%" stopColor="#E4F2FD" />
          <stop offset="100%" stopColor="#FFF9F0" />
        </linearGradient>

        {/* Volumetric Sunray Gradient */}
        <linearGradient id="sunrayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF8E0" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FFF8E0" stopOpacity="0" />
        </linearGradient>

        {/* Hill Gradients for 2.5D Depth */}
        <linearGradient id="hillBackGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B3DCAC" />
          <stop offset="100%" stopColor="#95C88D" />
        </linearGradient>

        <linearGradient id="hillMidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A2D69B" />
          <stop offset="100%" stopColor="#7FB877" />
        </linearGradient>

        <linearGradient id="lawnFrontGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B2E2A6" />
          <stop offset="35%" stopColor="#9FD892" />
          <stop offset="100%" stopColor="#82C073" />
        </linearGradient>

        {/* Roof Shingle Gradient */}
        <linearGradient id="roofGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F79DB0" />
          <stop offset="50%" stopColor="#E67E96" />
          <stop offset="100%" stopColor="#C95F78" />
        </linearGradient>

        {/* Cottage Wall Gradient */}
        <linearGradient id="wallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="100%" stopColor="#F5ECE0" />
        </linearGradient>

        {/* Door Wood Gradient */}
        <linearGradient id="doorWoodGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B07B4A" />
          <stop offset="50%" stopColor="#C99461" />
          <stop offset="100%" stopColor="#9C6737" />
        </linearGradient>

        {/* Soil Mound Gradient */}
        <radialGradient id="soilMoundGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#966A48" />
          <stop offset="70%" stopColor="#784E2E" />
          <stop offset="100%" stopColor="#5B381C" />
        </radialGradient>

        {/* Glass Reflection Gradient */}
        <linearGradient id="glassReflection" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
          <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="55%" stopColor="#C4E7FC" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#B5E0FA" stopOpacity="0.6" />
        </linearGradient>

        {/* Soft Ambient Shadow Filter */}
        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* ================= 1. SKY & SUNBEAMS ================= */}
      <rect width="900" height="360" fill="url(#skyGrad)" />

      {/* Gentle Morning Sunbeams */}
      <polygon points="120,0 260,0 480,360 220,360" fill="url(#sunrayGrad)" />
      <polygon points="280,0 380,0 650,360 490,360" fill="url(#sunrayGrad)" opacity="0.6" />

      {/* Drifting Clouds (Animated CSS classes) */}
      <g className="drifting-clouds-layer">
        {/* Cloud 1 (Center-left) */}
        <g className="cloud-anim cloud-slow" transform="translate(0, 0)">
          <path
            d="M260 85C260 72 272 62 288 62C293 62 298 64 302 67C308 55 322 47 338 47C358 47 375 60 378 78C382 77 387 77 391 77C406 77 418 87 420 100C424 101 427 105 427 110C427 117 421 122 414 122H272C264 122 258 116 258 109C258 104 261 99 266 97C263 94 260 90 260 85Z"
            fill="#FFFFFF"
            opacity="0.95"
          />
          {/* Cloud soft underside shadow */}
          <path d="M272 120H414C421 120 425 116 425 111C421 118 410 121 398 121H280C274 121 271 118 268 115C269 118 271 120 272 120Z" fill="#DDEBF5" />
        </g>

        {/* Cloud 2 (Top-right) */}
        <g className="cloud-anim cloud-mid" transform="translate(0, 0)">
          <path
            d="M660 65C660 53 671 43 685 43C692 43 699 46 704 51C711 41 724 35 739 35C758 35 773 47 777 64C782 63 786 63 790 63C804 63 815 73 817 86C820 87 823 91 823 95C823 102 817 107 810 107H670C663 107 658 102 658 95C658 90 661 86 665 84C662 81 660 77 660 65Z"
            fill="#FFFFFF"
            opacity="0.9"
          />
        </g>
      </g>

      {/* ================= 2. LAYERED BACKGROUND HILLS ================= */}
      {/* Distant Ridge */}
      <path
        d="M-40 230C80 200 200 195 330 212C470 228 620 190 770 205C840 212 900 202 960 215V360H-40Z"
        fill="url(#hillBackGrad)"
      />

      {/* Unlocked Windmill in distance */}
      {hasWindmill && (
        <g transform="translate(790, 150) scale(0.7)" className="windmill-interactive">
          <rect x="-14" y="0" width="28" height="65" fill="#EADAC6" stroke="#684A35" strokeWidth="2" />
          <polygon points="-16,0 16,0 0,-24" fill="#C45842" stroke="#684A35" strokeWidth="2" />
          <circle cx="0" cy="0" r="5" fill="#684A35" />
          <g className="windmill-blades-anim">
            <line x1="-40" y1="-40" x2="40" y2="40" stroke="#684A35" strokeWidth="3" />
            <line x1="-40" y1="40" x2="40" y2="-40" stroke="#684A35" strokeWidth="3" />
            <rect x="-38" y="-38" width="14" height="6" fill="#F8EADB" stroke="#684A35" strokeWidth="1" transform="rotate(-45 -38 -38)" />
            <rect x="24" y="24" width="14" height="6" fill="#F8EADB" stroke="#684A35" strokeWidth="1" transform="rotate(-45 24 24)" />
          </g>
        </g>
      )}

      {/* Midground Hill with Soft Lighting */}
      <path
        d="M-40 255C130 235 280 245 420 228C580 210 720 238 860 222C910 218 950 220 960 224V360H-40Z"
        fill="url(#hillMidGrad)"
      />

      {/* ================= 3. WOODEN FENCE WITH GRAIN & SHADOWS ================= */}
      <g className="fence-group">
        {/* Horizontal Rails */}
        <rect x="270" y="235" width="455" height="9" rx="3" fill="#DDB17E" stroke="#845A33" strokeWidth="1.5" />
        <rect x="270" y="250" width="455" height="9" rx="3" fill="#C99B66" stroke="#845A33" strokeWidth="1.5" />

        {/* Fence Vertical Pickets with Carved Points & Wood Grain */}
        {[285, 315, 345, 375, 405, 435, 465, 495, 525, 555, 585, 615, 645, 675, 705].map((x, i) => (
          <g key={i}>
            {/* Picket Shadow */}
            <path d={`M${x + 3} 227L${x + 9} 221L${x + 15} 227V268H${x + 3}Z`} fill="#704724" opacity="0.25" />
            {/* Main Picket */}
            <path
              d={`M${x} 225L${x + 6} 219L${x + 12} 225V268H${x}Z`}
              fill="#E9C493"
              stroke="#845A33"
              strokeWidth="1.5"
            />
            {/* Subtle wood grain line */}
            <line x1={x + 6} y1={227} x2={x + 6} y2={262} stroke="#C49B68" strokeWidth="1" strokeDasharray="6,3" />
          </g>
        ))}

        {/* Fairy Lanterns Unlocked */}
        {hasLanterns &&
          [315, 435, 555, 675].map((x, idx) => (
            <g key={idx} transform={`translate(${x + 6}, 219)`} className="fairy-lantern-anim">
              <line x1="0" y1="0" x2="0" y2="12" stroke="#4A3423" strokeWidth="1.6" />
              <rect x="-5" y="12" width="10" height="14" rx="3" fill="#FFF2C6" stroke="#4A3423" strokeWidth="1.5" />
              <circle cx="0" cy="19" r="8" fill="#FAD161" opacity="0.45" filter="url(#softGlow)" />
              <circle cx="0" cy="19" r="3" fill="#FFF5D1" />
            </g>
          ))}
      </g>

      {/* Trees Behind Cottage with 3D Leaf Volumes */}
      <g className="trees-group">
        <circle cx="120" cy="218" r="38" fill="#589B4E" stroke="#37682F" strokeWidth="2" />
        <circle cx="120" cy="214" r="34" fill="#67AD5C" />
        <circle cx="160" cy="204" r="32" fill="#75BA69" stroke="#37682F" strokeWidth="2" />
        <circle cx="160" cy="200" r="28" fill="#88CF7C" />
        <circle cx="95" cy="235" r="28" fill="#4B8942" stroke="#37682F" strokeWidth="2" />
      </g>

      {/* ================= 4. DETAILED 2.5D COTTAGE ================= */}
      <g className="cottage-group">
        {/* Soft Ground Shadow Under Cottage */}
        <ellipse cx="235" cy="305" rx="80" ry="16" fill="#648F5A" opacity="0.4" />

        {/* Stone Masonry Chimney */}
        <g>
          <rect x="282" y="142" width="24" height="45" rx="3" fill="#D4866F" stroke="#5E2C1E" strokeWidth="2" />
          <rect x="279" y="138" width="30" height="7" rx="2" fill="#BA6952" stroke="#5E2C1E" strokeWidth="2" />
          {/* Brick masonry lines */}
          <line x1="282" y1="152" x2="306" y2="152" stroke="#9E4E38" strokeWidth="1.2" />
          <line x1="282" y1="164" x2="306" y2="164" stroke="#9E4E38" strokeWidth="1.2" />
          <line x1="282" y1="176" x2="306" y2="176" stroke="#9E4E38" strokeWidth="1.2" />
          <line x1="294" y1="142" x2="294" y2="152" stroke="#9E4E38" strokeWidth="1.2" />
          <line x1="290" y1="152" x2="290" y2="164" stroke="#9E4E38" strokeWidth="1.2" />
          <line x1="298" y1="164" x2="298" y2="176" stroke="#9E4E38" strokeWidth="1.2" />

          {/* Rhythmic Smoke Puffs Rising */}
          <g className="smoke-puffs-anim">
            <circle cx="295" cy="128" r="6" fill="#FFFFFF" opacity="0.85" />
            <circle cx="305" cy="114" r="8.5" fill="#FFFFFF" opacity="0.7" />
            <circle cx="318" cy="98" r="11" fill="#FFFFFF" opacity="0.55" />
            <circle cx="334" cy="80" r="14" fill="#FFFFFF" opacity="0.35" />
          </g>
        </g>

        {/* Cottage Main Stucco Walls */}
        <rect x="180" y="210" width="128" height="85" rx="8" fill="url(#wallGrad)" stroke="#523B2B" strokeWidth="2.5" />
        <path d="M180 215L244 165L308 215V220H180Z" fill="url(#wallGrad)" stroke="#523B2B" strokeWidth="2.5" />

        {/* Dimensional Pink Shingled Roof */}
        <path
          d="M164 216L244 148L324 216C324 216 308 225 244 172C180 225 164 216 164 216Z"
          fill="url(#roofGrad)"
          stroke="#5C2533"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />

        {/* Overlapping Curved Shingle Textures */}
        <g stroke="#F8B6C5" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.85">
          <path d="M194 198C212 188 230 178 244 170" />
          <path d="M206 208C224 198 242 188 256 180" />
          <path d="M256 176C274 186 292 196 304 204" />
          <path d="M246 186C264 196 282 206 294 214" />
        </g>

        {/* Roofline Ambient Occlusion Shadow */}
        <path d="M180 218L244 168L308 218V226L244 176L180 226Z" fill="#3D1D24" opacity="0.18" />

        {/* Round Attic Window with Cross-Panes & Sky Reflection */}
        <circle cx="244" cy="186" r="14" fill="#D3EDFD" stroke="#523B2B" strokeWidth="2.2" />
        <circle cx="244" cy="186" r="10" fill="url(#glassReflection)" />
        <line x1="244" y1="172" x2="244" y2="200" stroke="#523B2B" strokeWidth="1.8" />
        <line x1="230" y1="186" x2="258" y2="186" stroke="#523B2B" strokeWidth="1.8" />

        {/* Arched Wooden Cottage Door */}
        <path
          d="M232 295V245C232 238 238 232 245 232C252 232 258 238 258 245V295H232Z"
          fill="url(#doorWoodGrad)"
          stroke="#523B2B"
          strokeWidth="2.5"
        />
        {/* Door Planks & Cast Iron Details */}
        <line x1="240" y1="234" x2="240" y2="295" stroke="#7A4E24" strokeWidth="1.4" />
        <line x1="249" y1="234" x2="249" y2="295" stroke="#7A4E24" strokeWidth="1.4" />
        {/* Brass Knob with Highlight */}
        <circle cx="253" cy="268" r="2.8" fill="#FAD161" stroke="#523B2B" strokeWidth="1.2" />
        <circle cx="252" cy="267" r="0.8" fill="#FFFFFF" />

        {/* Left Window with Planter Flower Box */}
        <g>
          <rect x="194" y="234" width="24" height="28" rx="4" fill="url(#glassReflection)" stroke="#523B2B" strokeWidth="2" />
          <line x1="206" y1="234" x2="206" y2="262" stroke="#523B2B" strokeWidth="1.5" />
          <line x1="194" y1="248" x2="218" y2="248" stroke="#523B2B" strokeWidth="1.5" />

          {/* Wooden Planter Box with Flowers */}
          <rect x="190" y="259" width="32" height="8" rx="2" fill="#B07B4A" stroke="#523B2B" strokeWidth="1.5" />
          <circle cx="196" cy="257" r="3" fill="#F49E9E" />
          <circle cx="204" cy="256" r="3" fill="#FFE27A" />
          <circle cx="212" cy="257" r="3" fill="#F49E9E" />
          <circle cx="204" cy="256" r="1.2" fill="#D4773B" />
        </g>

        {/* Right Window */}
        <g>
          <rect x="270" y="234" width="24" height="28" rx="4" fill="url(#glassReflection)" stroke="#523B2B" strokeWidth="2" />
          <line x1="282" y1="234" x2="282" y2="262" stroke="#523B2B" strokeWidth="1.5" />
          <line x1="270" y1="248" x2="294" y2="248" stroke="#523B2B" strokeWidth="1.5" />
        </g>
      </g>

      {/* Cobblestone Meandering Pathway with Shading */}
      <g className="stone-path-group">
        <ellipse cx="248" cy="303" rx="14" ry="5.5" fill="#E8D7BF" stroke="#9A836B" strokeWidth="1.5" />
        <ellipse cx="260" cy="313" rx="16" ry="6" fill="#DEC9AE" stroke="#9A836B" strokeWidth="1.5" />
        <ellipse cx="282" cy="321" rx="19" ry="6.8" fill="#E8D7BF" stroke="#9A836B" strokeWidth="1.5" />
        <ellipse cx="308" cy="328" rx="21" ry="7.2" fill="#DEC9AE" stroke="#9A836B" strokeWidth="1.5" />
        <ellipse cx="338" cy="334" rx="24" ry="7.8" fill="#E8D7BF" stroke="#9A836B" strokeWidth="1.5" />
      </g>

      {/* ================= 5. FOREGROUND LAWN & WILDFLOWERS ================= */}
      <path
        d="M-20 280C140 255 320 265 520 250C700 235 820 250 920 245V360H-20Z"
        fill="url(#lawnFrontGrad)"
      />

      {/* Wildflower Meadow Clusters */}
      <g className="wildflowers-meadow">
        {/* Pink blossoms */}
        <circle cx="150" cy="330" r="3.5" fill="#F49E9E" />
        <circle cx="170" cy="342" r="3.2" fill="#F49E9E" />
        <circle cx="440" cy="336" r="3.5" fill="#F49E9E" />
        <circle cx="650" cy="338" r="4" fill="#F49E9E" />
        <circle cx="740" cy="334" r="3.5" fill="#F49E9E" />

        {/* Buttercup Yellow blossoms */}
        <circle cx="185" cy="322" r="3" fill="#FFE27A" />
        <circle cx="215" cy="338" r="3.5" fill="#FFE27A" />
        <circle cx="360" cy="332" r="3.5" fill="#FFE27A" />
        <circle cx="630" cy="342" r="3.8" fill="#FFE27A" />
        <circle cx="715" cy="325" r="3" fill="#FFE27A" />

        {/* White Chamomile Daisies */}
        <circle cx="130" cy="345" r="3" fill="#FFFFFF" />
        <circle cx="530" cy="338" r="3" fill="#FFFFFF" />
        <circle cx="770" cy="330" r="3.5" fill="#FFFFFF" />
      </g>

      {/* Unlocked Stone Birdbath */}
      {hasBirdbath && (
        <g transform="translate(330, 260) scale(0.9)" className="birdbath-interactive">
          <ellipse cx="0" cy="32" rx="15" ry="6" fill="#9FB0B8" stroke="#485961" strokeWidth="1.5" />
          <rect x="-4" y="10" width="8" height="22" fill="#ADC0C9" stroke="#485961" strokeWidth="1.5" />
          <ellipse cx="0" cy="10" rx="20" ry="7" fill="#ADC0C9" stroke="#485961" strokeWidth="1.5" />
          <ellipse cx="0" cy="9" rx="16" ry="5" fill="#6EC4F8" />
          {/* Bluebird perched */}
          <circle cx="9" cy="3" r="4" fill="#3D92D2" />
          <circle cx="12" cy="2" r="1.5" fill="#FAD161" />
        </g>
      )}

      {/* Unlocked Wooden Garden Bench */}
      {hasBench && (
        <g transform="translate(730, 260) scale(0.92)" className="bench-interactive">
          <rect x="0" y="15" width="50" height="6" rx="1.5" fill="#B57B45" stroke="#52351C" strokeWidth="1.6" />
          <rect x="4" y="0" width="42" height="15" rx="1.5" fill="#C98B50" stroke="#52351C" strokeWidth="1.6" />
          <line x1="8" y1="21" x2="8" y2="35" stroke="#52351C" strokeWidth="2.8" />
          <line x1="42" y1="21" x2="42" y2="35" stroke="#52351C" strokeWidth="2.8" />
        </g>
      )}

      {/* ================= 6. ANIMATED BUTTERFLIES ================= */}
      <g className="butterflies-layer">
        {/* Butterfly 1 (Center sky) */}
        <g className="butterfly-animated-1" transform="translate(425, 120)">
          <path d="M0 0C-8 -12 -18 -6 -12 2C-18 6 -12 12 -4 6Z" fill="#FAD161" stroke="#875B17" strokeWidth="1.2" />
          <path d="M0 0C8 -12 18 -6 12 2C18 6 12 12 4 6Z" fill="#FAD161" stroke="#875B17" strokeWidth="1.2" />
          <line x1="0" y1="-6" x2="0" y2="8" stroke="#54380E" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* Butterfly 2 (Right meadow) */}
        <g className="butterfly-animated-2" transform="translate(670, 175) scale(0.85)">
          <path d="M0 0C-8 -12 -18 -6 -12 2C-18 6 -12 12 -4 6Z" fill="#FAD161" stroke="#875B17" strokeWidth="1.2" />
          <path d="M0 0C8 -12 18 -6 12 2C18 6 12 12 4 6Z" fill="#FAD161" stroke="#875B17" strokeWidth="1.2" />
          <line x1="0" y1="-6" x2="0" y2="8" stroke="#54380E" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </g>

      {/* ================= 7. DYNAMIC SOIL MOUNDS & BLOOMING PLANTS ================= */}
      {plants.length === 0 ? (
        <>
          <EmptyPlot x={400} y={308} onClick={onEmptyPlotClick} />
          <EmptyPlot x={510} y={305} onClick={onEmptyPlotClick} />
          <EmptyPlot x={620} y={308} onClick={onEmptyPlotClick} />
        </>
      ) : (
        plants.slice(0, 5).map((plant, index) => {
          const coords = plotCoordinates[index] || { x: 380 + index * 90, y: 310 };
          return (
            <PlantPlot
              key={plant.id || index}
              x={coords.x}
              y={coords.y}
              plant={plant}
              onClick={() => onPlantClick && onPlantClick(plant, index)}
            />
          );
        })
      )}
    </svg>
  );
}

/**
 * Empty soil plot with "+ Plant" signpost
 */
function EmptyPlot({ x, y, onClick }) {
  return (
    <g transform={`translate(${x}, ${y})`} onClick={onClick} style={{ cursor: 'pointer' }} className="empty-garden-plot">
      <ellipse cx="0" cy="8" rx="38" ry="14" fill="#694022" opacity="0.35" />
      <ellipse cx="0" cy="5" rx="34" ry="12" fill="url(#soilMoundGrad)" stroke="#4A2A12" strokeWidth="1.8" />
      <ellipse cx="0" cy="3" rx="26" ry="7" fill="#543216" />

      {/* Rustic Wooden Sign */}
      <rect x="-2" y="-18" width="4" height="20" fill="#A87547" stroke="#4A2F17" strokeWidth="1.2" />
      <rect x="-18" y="-28" width="36" height="15" rx="3" fill="#E5C7A5" stroke="#4A2F17" strokeWidth="1.4" />
      <text x="0" y="-18" textAnchor="middle" fill="#4A2F17" fontSize="8.5" fontWeight="bold">
        + Plant
      </text>
    </g>
  );
}

/**
 * Individual Plant Plot with 2.5D Shaded Soil Mound and Blooming Flower
 */
function PlantPlot({ x, y, plant, onClick }) {
  const type = (plant?.plantType || 'sprout').toLowerCase();
  const isCompleted = plant?.completed === true;
  const stage = plant?.stage || (isCompleted ? 3 : 1);

  return (
    <g transform={`translate(${x}, ${y})`} onClick={onClick} style={{ cursor: 'pointer' }} className="garden-plant-plot">
      {/* 2.5D Soil Mound */}
      <ellipse cx="0" cy="8" rx="40" ry="15" fill="#523116" opacity="0.3" />
      <ellipse cx="0" cy="5" rx="35" ry="12" fill="url(#soilMoundGrad)" stroke="#4A2A12" strokeWidth="1.8" />
      <ellipse cx="0" cy="2" rx="28" ry="7.5" fill="#543216" />

      {/* Tiny soil crumbs */}
      <circle cx="-16" cy="7" r="1.8" fill="#3D210B" />
      <circle cx="18" cy="6" r="1.5" fill="#3D210B" />
      <circle cx="5" cy="8" r="2" fill="#3D210B" />

      {/* Plant Rendering */}
      <g className={isCompleted ? 'plant-blooming-anim' : 'plant-gentle-sway'}>
        {renderDimensionalPlant(type, stage, isCompleted)}
      </g>
    </g>
  );
}

function renderDimensionalPlant(type, stage, isCompleted) {
  switch (type) {
    case 'tulip':
    case 'seed_tulip':
      return (
        <g>
          {/* Stem */}
          <path d="M0 3C0 -22 1 -46 0 -62" stroke="#48863A" strokeWidth="5" strokeLinecap="round" />
          {/* Leaves with gradient & center vein */}
          <path d="M0 -15C-20 -24 -28 -44 -16 -56C-10 -42 -6 -26 0 -22" fill="#75BA66" stroke="#35662A" strokeWidth="2" />
          <path d="M0 -18C20 -26 26 -46 16 -58C10 -44 6 -28 0 -25" fill="#88CF78" stroke="#35662A" strokeWidth="2" />

          {stage >= 3 ? (
            /* Blooming Pink Tulip Head with Petal Layers & Shading */
            <g transform="translate(0, -62)" className="flower-head-bloom">
              {/* Back Petal Shadow */}
              <path d="M-12 -6C-12 -28 0 -48 0 -48C0 -48 12 -28 12 -6Z" fill="#C95471" stroke="#5E1D2D" strokeWidth="2" />
              {/* Side Petals */}
              <path d="M-18 -2C-26 -20 -18 -40 -8 -42C-3 -28 -5 -12 -5 0Z" fill="#E87B95" stroke="#5E1D2D" strokeWidth="2" />
              <path d="M18 -2C26 -20 18 -40 8 -42C3 -28 5 -12 5 0Z" fill="#E87B95" stroke="#5E1D2D" strokeWidth="2" />
              {/* Center Main Petal with Light Gradient */}
              <path d="M-14 0C-18 -24 -10 -44 0 -40C10 -44 18 -24 14 0C8 5 -8 5 -14 0Z" fill="#FCA3B9" stroke="#5E1D2D" strokeWidth="2.2" />
              {/* Petal Highlight */}
              <path d="M-5 -8C-5 -26 -2 -34 0 -34" stroke="#FFF0F4" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          ) : (
            <g transform="translate(0, -46)">
              <ellipse cx="0" cy="-10" rx="9" ry="16" fill="#FCA3B9" stroke="#5E1D2D" strokeWidth="2" />
            </g>
          )}
        </g>
      );

    case 'sunflower':
    case 'seed_sunflower':
      return (
        <g>
          <path d="M0 3C0 -26 -2 -56 0 -74" stroke="#407535" strokeWidth="6" strokeLinecap="round" />
          <path d="M0 -22C-24 -20 -36 -40 -20 -50C-12 -40 -6 -30 0 -30" fill="#6BAE5B" stroke="#35662A" strokeWidth="2.2" />
          <path d="M0 -38C24 -36 36 -54 20 -64C12 -52 6 -42 0 -44" fill="#7CBD6B" stroke="#35662A" strokeWidth="2.2" />

          {stage >= 3 ? (
            /* Radiant Golden Sunflower Head */
            <g transform="translate(0, -76)" className="flower-head-bloom">
              {/* 12 Radiating Petals with Gradient Highlights */}
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <g key={deg} transform={`rotate(${deg})`}>
                  <ellipse cx="0" cy="-28" rx="8.5" ry="15" fill="#FAD161" stroke="#7A4E12" strokeWidth="1.6" />
                  <ellipse cx="0" cy="-27" rx="5" ry="11" fill="#FFE587" />
                </g>
              ))}
              {/* Seed Center with 2.5D Shading */}
              <circle cx="0" cy="0" r="18" fill="#573315" stroke="#3A200B" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="14" fill="#754722" />
              {/* Stipple Seed Details */}
              <circle cx="-5" cy="-4" r="1.5" fill="#3A200B" />
              <circle cx="4" cy="-5" r="1.5" fill="#3A200B" />
              <circle cx="-3" cy="5" r="1.5" fill="#3A200B" />
              <circle cx="5" cy="4" r="1.5" fill="#3A200B" />
              <circle cx="0" cy="0" r="2" fill="#FAD161" />
            </g>
          ) : (
            <g transform="translate(0, -52)">
              <circle cx="0" cy="0" r="14" fill="#6BAE5B" stroke="#35662A" strokeWidth="2" />
              <circle cx="0" cy="0" r="8" fill="#FAD161" stroke="#7A4E12" strokeWidth="1.5" />
            </g>
          )}
        </g>
      );

    case 'rose':
    case 'seed_rose':
      return (
        <g>
          <path d="M0 3C0 -20 -2 -42 0 -58" stroke="#3D7033" strokeWidth="5" strokeLinecap="round" />
          <path d="M0 -22C-18 -26 -26 -38 -16 -44C-8 -34 0 -28 0 -28" fill="#60A552" stroke="#2F5C25" strokeWidth="2" />
          <path d="M0 -32C18 -36 26 -48 16 -54C8 -44 0 -38 0 -38" fill="#72B863" stroke="#2F5C25" strokeWidth="2" />
          {stage >= 3 ? (
            <g transform="translate(0, -60)" className="flower-head-bloom">
              <circle cx="0" cy="0" r="17" fill="#D63A5B" stroke="#5E1424" strokeWidth="2.2" />
              <circle cx="-2" cy="-2" r="12" fill="#E85876" />
              <path d="M-7 -4C-4 -12 7 -12 9 -4C11 3 0 10 -7 4Z" fill="#F78EA6" stroke="#5E1424" strokeWidth="1.8" />
              <circle cx="0" cy="-2" r="3" fill="#FFF0F4" opacity="0.6" />
            </g>
          ) : (
            <g transform="translate(0, -46)">
              <circle cx="0" cy="0" r="10" fill="#E85876" stroke="#5E1424" strokeWidth="1.8" />
            </g>
          )}
        </g>
      );

    case 'daisy':
    case 'seed_daisy':
      return (
        <g>
          <path d="M0 3C0 -18 1 -38 0 -52" stroke="#48863A" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M0 -16C-16 -20 -22 -32 -14 -38C-7 -28 0 -24 0 -24" fill="#75BA66" stroke="#35662A" strokeWidth="1.8" />
          <path d="M0 -24C16 -28 22 -40 14 -46C7 -36 0 -32 0 -32" fill="#88CF78" stroke="#35662A" strokeWidth="1.8" />
          {stage >= 3 ? (
            <g transform="translate(0, -54)" className="flower-head-bloom">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <ellipse key={deg} cx="0" cy="-18" rx="6" ry="11" transform={`rotate(${deg})`} fill="#FFFFFF" stroke="#5E4E40" strokeWidth="1.2" />
              ))}
              <circle cx="0" cy="0" r="10" fill="#FAD161" stroke="#6E440E" strokeWidth="2.2" />
              <circle cx="-2" cy="-2" r="3" fill="#FFF2B8" />
            </g>
          ) : (
            <g transform="translate(0, -40)">
              <circle cx="0" cy="0" r="8" fill="#FAD161" stroke="#6E440E" strokeWidth="1.6" />
            </g>
          )}
        </g>
      );

    case 'lavender':
    case 'seed_lavender':
      return (
        <g>
          <path d="M0 3V-58" stroke="#48863A" strokeWidth="4" strokeLinecap="round" />
          {stage >= 3 ? (
            <g transform="translate(0, -48)" className="flower-head-bloom">
              {[-18, -12, -6, 0, 6, 12].map((y, i) => (
                <g key={i}>
                  <ellipse cx="-6" cy={y} rx="5" ry="3.5" fill="#9E80E2" stroke="#482F80" strokeWidth="1.2" />
                  <ellipse cx="6" cy={y} rx="5" ry="3.5" fill="#BAA0F0" stroke="#482F80" strokeWidth="1.2" />
                </g>
              ))}
              <circle cx="0" cy="-24" r="4" fill="#D8C7FA" />
            </g>
          ) : (
            <g transform="translate(0, -36)">
              <ellipse cx="0" cy="0" rx="4.5" ry="8" fill="#9E80E2" stroke="#482F80" strokeWidth="1.4" />
            </g>
          )}
        </g>
      );

    case 'sprout':
    default:
      return (
        <g>
          <path d="M0 3C0 -10 -2 -24 0 -34" stroke="#48863A" strokeWidth="4" strokeLinecap="round" />
          <path d="M0 -32C-18 -34 -24 -20 -9 -15C-2 -19 0 -28 0 -32Z" fill="#7CBD6B" stroke="#35662A" strokeWidth="2" />
          <path d="M0 -34C18 -38 26 -22 11 -16C4 -21 0 -30 0 -34Z" fill="#97DC85" stroke="#35662A" strokeWidth="2" />
        </g>
      );
  }
}
