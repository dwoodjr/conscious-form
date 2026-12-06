---
title: "Modular Saber Builder"
description: "A modular weapon builder in Unity 6. Every hilt part, finish, and crystal is a ScriptableObject, and the hilt meshes are generated from that data."
date: 2026-12-06
order: 5
tags: ["unity", "technical art", "tools", "procedural modeling", "scriptableobjects", "c#", "urp", "teaching"]
featured: true
status: "complete"
role: "Designer and developer"
when: "Course version 2024; Unity 6 version December 2026"
tools: ["Unity 6", "URP", "C#", "ScriptableObjects", "Shader Graph", "uGUI", "TextMesh Pro", "Input System"]
mediaTypes: ["3d", "interactive", "video"]
thumbnail: "/images/projects/course-builds/saber-builder-poster.jpg"
---

<video src="/video/course/saber-builder-loop.mp4" poster="/images/projects/course-builds/saber-builder-poster.jpg" autoplay muted loop playsinline class="w-full rounded-lg"></video>

I wrote the first version of this builder in 2024 as a reference project for GMAP 395, my game development course at Drexel. The subject is a lightsaber because I love the design and the lore behind it, and because a saber hilt is a clean case of a modular weapon: a short stack of sections that each do one job. To plan it I read up on how the prop makers constructed the original film sabers, how the lore divides a hilt into emitter, controls, grip, and pommel, and how Savi's Workshop at Galaxy's Edge sells hilts as sets of interchangeable parts. The workbench in Star Wars Jedi: Survivor gave me the interaction model: swap one section at a time and watch the whole saber change. The hilt parts here are my own designs drawn from the section anatomy.

## Parts are data

Each hilt part is a ScriptableObject containing a lathe profile: a list of radius and height points, each tagged with one of three material slots, Metal, Accent, or Grip Wrap. Switch plates, buttons, prongs, and bars are boxes and cylinders listed under the profile, and any detail can repeat around the hilt. At runtime my code revolves the profile into a mesh, merges the details in, and gives each material slot its own submesh, so one renderer takes three materials. A new part takes one asset and no modeling: I set its points, add it to the catalog, and the panel lists it.

The builder stacks sections by their measured length, so I place no pivots by hand. Finishes and crystals are ScriptableObjects as well. Each metal, accent, and wrap finish points to a material, and the Crystal Glow accent lights a part's accent channels in the crystal's color, brighter once the blade is lit. A double-bladed saber swaps the pommel for a mirrored copy of the chosen emitter. An edit to any of these assets shows on the hilt at once, in the editor and in Play mode, so I can nudge one profile point and judge the result on the bench.

Finalize ignites the blade, writes the build to JSON, and in the editor saves it as a preset asset that the scene can load on start.

<video src="/video/course/saber-builder-walkthrough.mp4" poster="/images/projects/course-builds/saber-builder-poster.jpg" controls preload="metadata" playsinline class="w-full rounded-lg"></video>

The full walkthrough: each section swapped in turn, the finishes and crystals, the exploded view, and single and double blades, and Finalize.

## From the course version to Unity 6

The 2024 course version assembled hilts from modeled prefabs with attachment points that I placed by hand, and a factory class spawned them from ScriptableObject definitions. Students learned the pattern from it, but adding a part meant modeling a prefab and setting up its pivots. When I ported it to Unity 6 in December 2026, I put the geometry itself into the data, so each part is now a single asset that a designer can tune in the Inspector. The blade still uses the Shader Graph I wrote for the course, and the blade now grows out of the emitter as it ignites.

The core of the mesh generator revolves one band of the profile, from one point to the next. Trimmed:

```csharp
static void Band(ProfilePoint a, ProfilePoint b, int segments, List<Vector3> v, List<Vector3> n, List<Vector2> uv, List<int> t)
{
    float dr = b.radius - a.radius, dy = b.height - a.height;
    Vector2 n2 = new Vector2(dy, -dr).normalized;   // outward normal in the (radius, height) plane
    int start = v.Count;
    for (int s = 0; s <= segments; s++)
    {
        float angle = s / (float)segments * Mathf.PI * 2f;
        float c = Mathf.Cos(angle), sn = Mathf.Sin(angle);
        Vector3 normal = new Vector3(c * n2.x, n2.y, sn * n2.x);
        v.Add(new Vector3(c * a.radius, a.height, sn * a.radius)); n.Add(normal);
        v.Add(new Vector3(c * b.radius, b.height, sn * b.radius)); n.Add(normal);
    }
    for (int s = 0; s < segments; s++)
    {
        int i0 = start + s * 2;
        t.Add(i0); t.Add(i0 + 1); t.Add(i0 + 2);
        t.Add(i0 + 2); t.Add(i0 + 1); t.Add(i0 + 3);
    }
}
```

Each band keeps its own vertices, which gives the hard edges of a machined part.
