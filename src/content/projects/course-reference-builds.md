---
title: "Course Reference Builds"
description: "Small Unity projects I write for my game development courses at Drexel: a portal encounter, and two URP renderer features ported to Unity 6's Render Graph."
date: 2026-12-03
order: 6
tags: ["unity", "urp", "shader graph", "hlsl", "c#", "render graph", "vfx graph", "teaching", "technical art"]
featured: false
status: "in-progress"
role: "Instructor and developer"
when: "2024 to present"
tools: ["Unity 6", "Unity 2022.3", "URP", "Render Graph", "Shader Graph", "HLSL", "C#", "VFX Graph", "Cinemachine", "DOTween", "git LFS"]
mediaTypes: ["video", "3d"]
thumbnail: "/images/projects/course-builds/film-noir-poster.jpg"
---

Each technique in my game development courses at Drexel starts from a reference project I write: a small Unity project that works when a student opens it, which they then take apart and remake in their own scene. My sections have 14 to 19 students. The projects on this page come from GMAP 395, and I ported the rendering work to Unity 6 in December 2026 so the code matches the editor students now install.

Two more projects from these courses have pages of their own: the [Modular Saber Builder](/projects/modular-saber-builder/), a modular weapon system that runs on ScriptableObject data, and the [Fish School](/projects/fish-school/), a vertex-animated school with an HLSL underwater scene.

## Portal encounter

<video src="/video/course/portal-encounter.mp4" poster="/images/projects/course-builds/portal-encounter-poster.jpg" autoplay muted loop playsinline class="w-full rounded-lg"></video>

I wrote this encounter in Unity 2022.3 with URP. A Shader Graph material draws the portal surface, C# controllers sequence the encounter with DOTween, and I used VFX Graph for the ring and the beam. Camera feedback for the player comes from Cinemachine and a URP vignette. The clips come from my lecture recordings for weeks 7 and 9, where I assembled the encounter live with the class.

<video src="/video/course/portal-camera-feedback.mp4" autoplay muted loop playsinline class="w-full rounded-lg"></video>

## Two renderer features, ported to the Render Graph

I first wrote both passes for URP 14 in Unity 2022.3, where a renderer feature blits the camera color with a command buffer. Unity 6 replaced that path: a pass now records its work into a render graph, and URP schedules it. My rewrite records each pass as one blit into the graph and hands its output back to URP as the new camera color. Both effects read their settings from a Volume override, so a level designer can fade either one in for a single moment of a scene.

<video src="/video/course/film-noir-pass.mp4" poster="/images/projects/course-builds/film-noir-poster.jpg" autoplay muted loop playsinline class="w-full rounded-lg"></video>

**Film noir.** The shader converts the frame to luminance with contrast and brightness controls, then restores color wherever red leads green and blue by a set threshold, with a soft edge. In the clip the grade fades in and out on a six-second cycle: red and orange keep their color while yellow, green, white, and blue go gray.

<video src="/video/course/pixelation-pass.mp4" poster="/images/projects/course-builds/pixelation-poster.jpg" autoplay muted loop playsinline class="w-full rounded-lg"></video>

**Pixelation.** The shader snaps every pixel to the center of a cell and samples the frame there, with the cell size on the Volume override. In the course I wrote this pass as a Shader Graph; the Unity 6 version is a short HLSL shader that matches the noir pass.

The film noir pass in Unity 6, trimmed:

```csharp
public override void RecordRenderGraph(RenderGraph renderGraph, ContextContainer frameData)
{
    FilmNoirVolume settings = VolumeManager.instance.stack.GetComponent<FilmNoirVolume>();
    if (settings == null || !settings.IsActive())
        return;

    UniversalResourceData resources = frameData.Get<UniversalResourceData>();
    if (resources.isActiveTargetBackBuffer)
        return;

    material.SetFloat(IntensityId, settings.intensity.value);
    material.SetFloat(RedDominanceId, settings.redDominance.value);
    // contrast, brightness and softness set the same way

    TextureHandle source = resources.activeColorTexture;
    TextureDesc desc = renderGraph.GetTextureDesc(source);
    desc.name = "_FilmNoirColor";
    TextureHandle destination = renderGraph.CreateTexture(desc);

    renderGraph.AddBlitPass(
        new RenderGraphUtils.BlitMaterialParameters(source, destination, material, 0), "Film Noir");
    resources.cameraColor = destination;   // later passes read the graded frame
}
```

## Still in progress

One more reference project is coming to this page: the Maya to Unity level blockout tool from DIGM 131, a PySide6 interface in Maya that exports a layout as JSON for a Unity importer.
