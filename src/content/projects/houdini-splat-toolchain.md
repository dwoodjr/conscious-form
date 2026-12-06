---
title: "Houdini Splat Toolchain"
description: "Houdini digital assets and Python that turn photographs, 3D models, and COLMAP captures into Gaussian splats, with a compressed web export for three.js and Spark."
date: 2026-10-23
order: 3
tags: ["houdini", "gaussian splatting", "python", "vex", "pipeline", "tools", "3d", "web"]
featured: true
status: "in-progress"
role: "Developer"
when: "October 2026 to present"
tools: ["Houdini", "Python", "VEX", "Copernicus (MoGe-2)", "Vellum", "COLMAP", "numpy", "three.js", "Spark"]
mediaTypes: ["3d", "interactive"]
thumbnail: "/images/projects/houdini-splat-toolchain/substrate-box-image-splat-viewport.jpg"
images:
  - "/images/projects/houdini-splat-toolchain/substrate-box-image-splat-network.jpg"
  - "/images/projects/houdini-splat-toolchain/substrate-box-image-splat-viewport.jpg"
  - "/images/projects/houdini-splat-toolchain/image-splat-parameters.png"
splat:
  src: "/splats/substrate-box.spz"
  caption: "The substrate box from my dissertation instruments, from one photograph: Image Splat with a MoGe-2 depth map, a sharpen pass, then Export for Web. Drag to turn it."
  aspect: "4 / 3"
  azimuth: 70
  polar: 35
  distance: 1.3
  brightness: 1.35
---

Score Space, the 3D web space for my dissertation, shows each source and object as a Gaussian splat. The sources come in three forms: a single photograph of an archival object, a downloaded 3D model, or my own capture trained through COLMAP. I wrote a Houdini toolchain in which one node converts each form to a splat, and one export node prepares any of them for the browser. The three nodes work and I use them daily; the scene they feed is still in progress and not public.

## Three sources, three nodes

**Image Splat.** This node converts one photograph and a depth map to a splat: one flat disc per pixel, pushed back along its camera ray to the depth the map gives it, and as wide as the pixel at that depth. The source view stays aligned, and parallax appears once the camera turns off it. A depth map can be painted by hand, or estimated from the photograph in Houdini's Copernicus with the MoGe-2 neural network; for a metric map, the node clips stray far pixels between two percentiles so one outlier cannot flatten the rest. A Layers setting quantizes depth into flat planes, like stage flats. The portrait on my About page came from this node. In the documentation below, my photograph of the substrate box, rock and bark with its ESP32-S3 board beside it, goes through Image Splat with a MoGe-2 depth map, then a Gaussian splat sharpen node, then Export for Web; the panel shows the node's parameters, from Splats Across and the near and far planes to the cut thresholds and Write PLY.

**Model Splat.** This node converts a GLB to a splat. It reads the mesh and its base-color textures, scatters discs evenly over the surface, and colors each from the texture. Its Shape menu also generates the generic objects the space uses for different kinds of notes, including a sheet of paper crumpled by Vellum: a letter-size sheet with stiff, plastic bending, crushed inside a closing shell so it creases where the stress gathers, with light and occlusion baked into its color.

**Trained captures.** A splat trained from my own photographs in COLMAP comes in through a reader node that flips COLMAP's y-down camera convention to Houdini's Y up, rotations and spherical harmonics included. The hydrophone on its experiment page is one of these.

## Export for Web

Every chain ends in one node. Export for Web centers the splat, sets it Y up, scales its longest side to 1, thins it to a target count, and writes two files: a full PLY for the dissertation scene and a compressed SPZ for this site. It also creates the object's note in my research vault, so the page that shows the splat knows where it came from and who made the source.

The SPZ copies are a fifth to a sixteenth of the PLY's size:

| Splat | Source | PLY | SPZ |
|---|---|---|---|
| Portrait | Image Splat | 17.8 MB | 1.1 MB |
| Typewriter | Model Splat | 32.8 MB | 2.9 MB |
| Crumpled paper | Vellum, Model Splat | 18.5 MB | 1.6 MB |
| Multi-piezo hydrophone | COLMAP capture, full count | 8.8 MB | 1.7 MB |

I wrote the SPZ encoder in Python with numpy only, so it also works outside Houdini from the command line. I checked it against the encoder in Spark 2.2, the renderer this site uses: header, opacity, color, scale, and spherical harmonics match byte for byte, and positions and rotations differ by at most one rounding step.

## One codebase, assets generated from it

The three nodes are Houdini digital assets, and I generate them from Python modules: about 3,300 lines across 15 modules, under version control since October 2026. A change goes into the code, one call regenerates the assets, and every instance in the scene updates while keeping its settings. A second call converts older subnet copies into asset instances without losing their values. Downloaded models stay in their own folders beside a credits file, and Export for Web copies the credits next to each splat.

## Code

The core of Image Splat is a VEX loop that writes one point per pixel. Trimmed:

```c
for (int j = 0; j < rows; j++) {
    for (int i = 0; i < cols; i++) {
        float u = (i + 0.5) / cols;
        float v = (j + 0.5) / rows;
        vector4 c = colormap(img, set(u, v, 0), "srccolorspace", cs);
        if (c.w < cuta) continue;
        float d = 0.5;
        if (dmap != "") {
            vector dc = colormap(dmap, set(u, v, 0), "srccolorspace", "linear");
            d = metric ? clamp(fit(dc.x, lo, hi, 1.0, 0.0), 0.0, 1.0) : luminance(dc);
        }
        if (d < cutd) continue;
        float z = fit(d, 1.0, 0.0, near, far);
        vector P = set((u - 0.5) * aspect, v - 0.5, -1.0) * z;  // back along the pixel's ray
        float pix = z / rows;                                   // one pixel's width at that depth
        int pt = addpoint(0, P);
        setpointattrib(0, "Cd", pt, set(c.x, c.y, c.z));
        setpointattrib(0, "Alpha", pt, c.w * op);
        setpointattrib(0, "scale", pt, set(pix * fill, pix * fill, pix * fill * thick));
        setpointattrib(0, "orient", pt, {0, 0, 0, 1});          // a flat disc facing the camera
    }
}
```

## Status

The toolchain is in daily use for my dissertation; Score Space, the page these splats are for, is unfinished and not public. Two splats on this site come from it: the portrait on the About page and the hydrophone capture in Experiments.
