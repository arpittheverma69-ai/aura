export type ProductCategory =
  | "semiconductor"
  | "nanotechnology"
  | "materials"
  | "wafers"
  | "sputter-targets"
  | "resists";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  icon: string;
}

export const categoryLabels: Record<ProductCategory, string> = {
  semiconductor: "Semiconductor & Microfabrication",
  nanotechnology: "Nanotechnology",
  materials: "High Purity Materials",
  wafers: "Wafers",
  "sputter-targets": "Sputter Targets",
  resists: "Resists",
};

export const categoryDescriptions: Record<ProductCategory, string> = {
  semiconductor:
    "Comprehensive range of semiconductor process and microfabrication equipment for research and production facilities.",
  nanotechnology:
    "Cutting-edge nanotechnology instruments for nanoscale fabrication, characterization, and material synthesis.",
  materials:
    "Ultra-high purity elements and alloys for advanced research and industrial applications.",
  wafers:
    "Extensive catalog of single-crystal wafers and epitaxial substrates for semiconductor R&D and production.",
  "sputter-targets":
    "High-purity sputter targets in various sizes and compositions for thin film deposition.",
  resists:
    "E-beam and photoresist materials for lithographic patterning at multiple wavelengths.",
};

export const products: Product[] = [
  // Semiconductor & Microfabrication Equipment
  {
    id: "modular-process-system",
    name: "Modular Process System",
    category: "semiconductor",
    description:
      "Plasma modules including RIE, HDP, PECVD, LoadLock & Cluster configurations for versatile semiconductor processing.",
    icon: "Cpu",
  },
  {
    id: "photolithography-system",
    name: "Photolithography Exposure System",
    category: "semiconductor",
    description:
      "High-precision exposure systems for photolithographic patterning on semiconductor wafers.",
    icon: "Sun",
  },
  {
    id: "mask-aligners",
    name: "Mask Aligners",
    category: "semiconductor",
    description:
      "Contact and proximity mask aligners for UV lithography with sub-micron alignment accuracy.",
    icon: "Focus",
  },
  {
    id: "spin-coater",
    name: "Spin Coater",
    category: "semiconductor",
    description:
      "Programmable spin coating systems for uniform resist and thin film deposition.",
    icon: "RotateCw",
  },
  {
    id: "maskless-laser-writer",
    name: "Maskless Laser Direct Writing System",
    category: "semiconductor",
    description:
      "Direct-write laser lithography for rapid prototyping without physical masks. Micro pattern generators included.",
    icon: "Pen",
  },
  {
    id: "coater-developer",
    name: "Coater & Developer System",
    category: "semiconductor",
    description:
      "Automated coat-bake-develop track systems for photoresist processing.",
    icon: "Layers",
  },
  {
    id: "hmds-primer",
    name: "HMDS Vapour Primer",
    category: "semiconductor",
    description:
      "Hexamethyldisilazane vapour priming systems for improved photoresist adhesion.",
    icon: "Droplets",
  },
  {
    id: "spin-rinser-dryer",
    name: "Spin Rinser Dryer System",
    category: "semiconductor",
    description:
      "High-speed spin rinse and dry systems for post-process wafer cleaning.",
    icon: "Wind",
  },
  {
    id: "four-point-probe",
    name: "Four Point Probes Systems",
    category: "semiconductor",
    description:
      "Manual and automatic four-point probe systems for sheet resistance and resistivity measurements.",
    icon: "Activity",
  },
  {
    id: "hall-measurement",
    name: "Hall Measurement System",
    category: "semiconductor",
    description:
      "Hall effect measurement systems for carrier concentration, mobility, and resistivity characterization.",
    icon: "Gauge",
  },
  {
    id: "seebeck-measurement",
    name: "Seebeck Measurement System",
    category: "semiconductor",
    description:
      "Thermoelectric Seebeck coefficient measurement for material characterization.",
    icon: "Thermometer",
  },
  {
    id: "micro-probe-stations",
    name: "Micro Probe Stations",
    category: "semiconductor",
    description:
      "Precision probing platforms for electrical characterization of microdevices and ICs.",
    icon: "Crosshair",
  },
  {
    id: "micro-refrigerators",
    name: "Micro Miniature Refrigerators",
    category: "semiconductor",
    description:
      "Compact cryogenic cooling systems for low-temperature device testing and characterization.",
    icon: "Snowflake",
  },
  {
    id: "plasma-etching",
    name: "Plasma Etching & Cleaning Systems",
    category: "semiconductor",
    description:
      "Plasma-based etching and surface cleaning for precise material removal and surface preparation.",
    icon: "Zap",
  },
  {
    id: "dry-etching",
    name: "Dry Etching / Reactive Ion Etching",
    category: "semiconductor",
    description:
      "Advanced RIE systems for anisotropic dry etching of semiconductors, metals, and dielectrics.",
    icon: "Flame",
  },
  {
    id: "sem-metrology",
    name: "SEM Metrology Tools",
    category: "semiconductor",
    description:
      "Scanning electron microscope-based metrology for critical dimension measurement and defect inspection.",
    icon: "Microscope",
  },
  {
    id: "vacuum-evaporation",
    name: "Vacuum Evaporation Systems",
    category: "semiconductor",
    description:
      "Thermal and e-beam evaporation systems for high-quality thin film deposition under high vacuum.",
    icon: "ArrowUpFromDot",
  },
  {
    id: "thermal-pvd",
    name: "Thermal PVD Systems",
    category: "semiconductor",
    description:
      "Physical vapour deposition systems for metallic and dielectric thin film coating.",
    icon: "FlaskConical",
  },
  {
    id: "rta-system",
    name: "Rapid Thermal Annealing System",
    category: "semiconductor",
    description:
      "Fast ramp-rate annealing systems for dopant activation, silicidation, and thin film densification.",
    icon: "Timer",
  },
  {
    id: "high-temp-furnaces",
    name: "High Temperature Furnaces",
    category: "semiconductor",
    description:
      "Horizontal and vertical oxidation diffusion furnace systems for high-temperature semiconductor processing.",
    icon: "Flame",
  },
  {
    id: "glove-box",
    name: "Glove Box Units",
    category: "semiconductor",
    description:
      "Inert atmosphere glove boxes for handling air- and moisture-sensitive materials and devices.",
    icon: "Box",
  },
  {
    id: "mfc",
    name: "Mass Flow Controllers (MFC)",
    category: "semiconductor",
    description:
      "Precision mass flow controllers for accurate gas delivery in semiconductor process equipment.",
    icon: "Gauge",
  },
  {
    id: "sheet-resistance",
    name: "Sheet Resistance / Resistivity System",
    category: "semiconductor",
    description:
      "Non-contact and contact-based sheet resistance measurement systems for thin films and wafers.",
    icon: "CircuitBoard",
  },

  // Nanotechnology
  {
    id: "ebeam-lithography",
    name: "E-Beam Lithography",
    category: "nanotechnology",
    description:
      "Electron beam lithography systems for nanoscale patterning with sub-10nm resolution capability.",
    icon: "Atom",
  },
  {
    id: "nanoimprint-lithography",
    name: "Nano-Imprint Lithography System",
    category: "nanotechnology",
    description:
      "High-throughput nanoimprint lithography for cost-effective nanostructure replication.",
    icon: "Stamp",
  },
  {
    id: "spm-afm-stm",
    name: "Scanning Probe Microscope (AFM/STM)",
    category: "nanotechnology",
    description:
      "Atomic force and scanning tunneling microscopes for nanoscale imaging and surface characterization.",
    icon: "Microscope",
  },
  {
    id: "rotary-dip-coating",
    name: "Rotary & Dip Coating Systems",
    category: "nanotechnology",
    description:
      "Precision coating systems for uniform thin film deposition via rotary and dip-coating techniques.",
    icon: "RotateCw",
  },
  {
    id: "electrospinning",
    name: "Electro Spinning Units",
    category: "nanotechnology",
    description:
      "Electrospinning systems for producing nanofibers from polymer solutions and melts.",
    icon: "Zap",
  },
  {
    id: "nanoparticle-growth",
    name: "Nano Particle Growth System",
    category: "nanotechnology",
    description:
      "CVD-based growth systems for carbon nanotubes, graphene, and 2D materials synthesis.",
    icon: "Atom",
  },

  // Materials
  {
    id: "high-purity-elements",
    name: "High Purity Elements & Alloys",
    category: "materials",
    description:
      "Ultra-high purity elemental materials and alloys (99.99%+) for research and industrial thin film applications.",
    icon: "Gem",
  },
  {
    id: "evaporation-materials",
    name: "Evaporation Materials",
    category: "materials",
    description:
      "Source materials for thermal and e-beam evaporation including pellets, slugs, and wires.",
    icon: "FlaskConical",
  },
  {
    id: "crucibles-boats",
    name: "Crucibles & Evaporation Boats",
    category: "materials",
    description:
      "High-temperature crucibles and boats for material evaporation and crystal growth.",
    icon: "Container",
  },

  // Wafers
  {
    id: "silicon-wafers",
    name: "Silicon Wafers",
    category: "wafers",
    description:
      "Prime-grade silicon wafers including thermal oxide, SOI, Si₃N₄, and intrinsic silicon substrates.",
    icon: "Circle",
  },
  {
    id: "iii-v-wafers",
    name: "III-V Compound Wafers",
    category: "wafers",
    description:
      "GaAs, GaP, GaSb, InAs, InP, InSb compound semiconductor wafers for optoelectronic applications.",
    icon: "Circle",
  },
  {
    id: "oxide-wafers",
    name: "Oxide & Crystal Wafers",
    category: "wafers",
    description:
      "ZnO, Sapphire, SiC, SrTiO₃, MgO, LaAlO₃, TiO₂, LSAT, and NaCl substrates.",
    icon: "Hexagon",
  },
  {
    id: "quartz-glass-wafers",
    name: "Quartz & Glass Wafers",
    category: "wafers",
    description:
      "Quartz, fused silica, single crystal quartz, and glass wafers for MEMS and optical applications.",
    icon: "Square",
  },
  {
    id: "epitaxial-wafers",
    name: "Epitaxial Wafers",
    category: "wafers",
    description:
      "GaAs, AlGaAs, LT-GaAs, InP, InGaAs, and GaN epitaxial wafers for advanced device fabrication.",
    icon: "Layers",
  },
  {
    id: "ge-wafers",
    name: "Germanium Wafers",
    category: "wafers",
    description:
      "High-quality germanium substrates for infrared optics and high-mobility device research.",
    icon: "Circle",
  },

  // Sputter Targets
  {
    id: "element-sputter-targets",
    name: "Element Sputter Targets",
    category: "sputter-targets",
    description:
      "Pure element sputter targets available in 99.9%–99.999% purity, sizes from Ø1\" to Ø8\".",
    icon: "Target",
  },
  {
    id: "rare-earth-sputter-targets",
    name: "Rare Earth Sputter Targets",
    category: "sputter-targets",
    description:
      "Rare earth element targets for specialized thin film applications in magnetics and luminescence.",
    icon: "Target",
  },
  {
    id: "alloy-sputter-targets",
    name: "Alloy Sputter Targets",
    category: "sputter-targets",
    description:
      "Binary and ternary alloy sputter targets for complex thin film compositions.",
    icon: "Target",
  },

  // Resists
  {
    id: "ebeam-resist",
    name: "E-Beam Resist (PMMA)",
    category: "resists",
    description:
      "PMMA-based electron beam resists for high-resolution nanolithography and device patterning.",
    icon: "TestTubes",
  },
  {
    id: "positive-photoresist",
    name: "Positive Tone Photoresist",
    category: "resists",
    description:
      "I-line, g-line, and DUV positive tone photoresists for optical lithography.",
    icon: "TestTubes",
  },
  {
    id: "negative-photoresist",
    name: "Negative Tone Photoresist",
    category: "resists",
    description:
      "I-line, g-line, and DUV negative tone photoresists for lift-off and high-aspect-ratio patterning.",
    icon: "TestTubes",
  },
];
