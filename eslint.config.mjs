import { config } from "@remotion/eslint-config-flat";

export default [
  ...config,
  {
    files: ["src/engine/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "\\.(jpg|jpeg|png|gif|webp|bmp|avif)(\\?.*)?$",
              message:
                "Zero-Raster Policy: Importing raster images is forbidden inside src/engine. Build all engine visuals procedurally with React, SVG, CSS, Canvas 2D, or Three.js.",
            },
            {
              group: ["**/assets/images/**"],
              message:
                "Zero-Raster Policy: Importing from assets/images is forbidden in src/engine.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/projects/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex:
                "^(?!\\.\\.?/products/).*\\.(jpg|jpeg|png|gif|webp|bmp|avif)(\\?.*)?$",
              message:
                "Zero-Raster Policy: Only real product photos inside a dedicated './products/' folder (e.g. './products/hero.png') are permitted. Characters, backgrounds, and props must be 100% pure code.",
            },
            {
              group: ["**/assets/images/**"],
              message:
                "Zero-Raster Policy: Importing from legacy assets/images is forbidden in src/projects.",
            },
          ],
        },
      ],
    },
  },
];
