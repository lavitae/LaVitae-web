export type Product = {
  name: string;
  description: string;
  specs: string[];
  images: string[];
};

export const PRODUCTS_OVERVIEW_IMAGE = "/images/products-overview.jpg";

export type Segment = {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  paragraphs: string[];
  products: Product[];
};

export const SEGMENTS: Segment[] = [
  {
    id: "biofuels",
    title: "Biofuels",
    kicker: "Sustainable Biomass for Industrial Energy",
    summary:
      "We focus on sourcing and supplying biomass fuels derived from palm-processing by-products for industrial energy applications.",
    paragraphs: [
      "By combining market knowledge, supplier relationships and supply-chain coordination, we aim to provide dependable sourcing solutions aligned with our customers' operational requirements.",
      "Our approach extends beyond commodity supply to encompass processing-oriented activities and the development of efficient, reliable supply channels.",
    ],
    products: [
      {
        name: "Palm DOC Shell Fines",
        description:
          "Palm DOC Shell Fines are a fine, shell-derived material associated with palm kernel processing. Depending on their composition and physical characteristics, they can serve as a biomass fuel for suitable industrial applications. At La Vitae Feeds, we focus on sourcing and supplying this material in line with customer requirements, taking into account relevant specifications such as particle size, moisture content, calorific value and ash content.",
        specs: ["Particle size", "Moisture content", "Calorific value", "Ash content"],
        images: [
          "/images/palm-doc-shell-fines-studio.jpg",
          "/images/palm-doc-shell-fines-bowl.jpg",
          "/images/palm-doc-shell-fines-hand.jpg",
        ],
      },
      {
        name: "Palm Kernel Shell (PKS)",
        description:
          "Palm Kernel Shell is a biomass by-product generated during palm kernel processing. Valued for its fuel potential, it is used in compatible industrial boilers and biomass-based thermal energy systems. We supply Palm Kernel Shell to industrial customers seeking suitable biomass fuel options, with an emphasis on reliable sourcing, product specifications and efficient supply-chain coordination.",
        specs: ["Industrial boiler fuel", "Thermal energy systems", "Reliable sourcing"],
        images: ["/images/palm-kernel-shell-studio.jpg", "/images/palm-kernel-shell-hand.jpg"],
      },
    ],
  },
  {
    id: "animal-feed",
    title: "Animal-Feed Raw Materials",
    kicker: "Quality Raw Materials for Feed Manufacturing",
    summary:
      "We focus on sourcing and supplying agricultural raw materials that support the animal-feed industry.",
    paragraphs: [
      "Through domestic and international sourcing networks, we aim to connect feed manufacturers and bulk buyers with suitable raw materials that meet their nutritional, quality and procurement requirements.",
      "Our emphasis on supplier relationships, product specifications and dependable supply helps support the sourcing needs of feed manufacturers across the value chain.",
    ],
    products: [
      {
        name: "Palm Kernel De-Oiled Cake (Palm DOC)",
        description:
          "Palm Kernel De-Oiled Cake is a plant-based feed ingredient obtained after oil extraction from palm kernels. Containing protein and fibre, it is used in livestock feed formulations according to its nutritional composition and intended application. La Vitae Feeds focuses on supplying Palm DOC to feed manufacturers and bulk buyers, with attention to key quality parameters such as crude protein, fibre, residual oil and moisture content.",
        specs: ["Crude protein", "Fibre", "Residual oil", "Moisture content"],
        images: ["/images/palm-kernel-cake-powder.jpg"],
      },
    ],
  },
];
