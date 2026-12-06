---
title: "Fish School"
description: "A school of fish in Unity 6: a vertex-animation Shader Graph with per-fish speed and phase, boids steering, and an HLSL underwater scene."
date: 2026-12-03
order: 4
tags: ["unity", "technical art", "shader graph", "hlsl", "procedural animation", "boids", "c#", "urp", "teaching"]
featured: false
status: "complete"
role: "Developer"
when: "Course shader 2024; school December 2026"
tools: ["Unity 6", "URP", "Shader Graph", "HLSL", "C#", "MaterialPropertyBlock"]
mediaTypes: ["3d", "video"]
thumbnail: "/images/projects/course-builds/fish-school-poster.jpg"
---

<video src="/video/course/fish-school.mp4" poster="/images/projects/course-builds/fish-school-poster.jpg" autoplay muted loop playsinline class="w-full rounded-lg"></video>

The fish started as a reference project for GMAP 395, my game development course at Drexel. The course version is one fish and one Shader Graph. Its graph shifts each vertex sideways by a sine wave that travels along the body, scaled by the vertex's distance from a pin point, so the head stays steady and the tail swings widest. Students change the speed, frequency, and pin, and watch one fish swim in place.

## From one fish to a school

I turned it into a school. I added a Phase input to the graph, and a C# script spawns 36 fish and steers them with separation, alignment, and cohesion, a target that wanders through the water, and soft walls. Every fish gets its own cruise speed, and the script sets its swim animation speed to match through a MaterialPropertyBlock, with a random phase, so no two fish flex in step.

The fish is a skinned mesh, and Unity passes a skinned mesh to the shader with its scale included in the vertex positions. The course graph's wave settings only made sense at the scale I saved the prefab at; scaled down for the school, the fish turned stiff. The script now converts the pin, speed, frequency, and phase by each fish's size against the prefab's scale, so every fish bends like the original at any size.

## Water and surface

I wrote the water in HLSL: a skybox with a depth gradient, light shafts, and a rippling surface overhead, and a sand floor with animated caustics that takes shadows from the school and fades into blue fog.

I also changed the fish from red to silver. In the course graph I desaturated the color texture, squared it for contrast, and blended it with Shader Graph's Silver reflectance in Overlay mode. Metallic is 1, smoothness follows the inverted roughness map, and I added a normal generated from the height map for scale detail, so each fish picks up the blue of the skybox as it turns.
