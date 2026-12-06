---
title: "Echoes of Harmonic Threads"
description: "The Dancer-Designer Workshop: testing a virtual cloth as a dance partner, with sound and visuals in TouchDesigner and Unreal Engine. Presented at the Ars Electronica 2023 Expanded Animation Symposium."
date: 2023-09-06
tags: ["sound", "performance", "workshop", "collaboration", "presentation"]
thumbnail: "/images/projects/harmonic-threads/harmonic-threads-thumb.png"
featured: true
status: "complete"
role: "Workshop design, interaction design, development, audio"
partner: "Morgan Cruise"
when: "September 2023"
venue: "Ars Electronica 2023, Linz (Expanded Animation Symposium)"
tools: ["Nuitrack", "Unreal Engine", "Chaos Cloth", "MetaSounds", "TouchDesigner", "Spout", "Off World Live"]
mediaTypes: ["sound", "interactive"]
videos:
  - type: "youtube"
    id: "60H0SBRRQTg"
    title: "Ars Electronica 2023 livestream (our segment starts at 38:03)"
    start: 2283
    end: 4684
images:
  - "/images/projects/harmonic-threads/harmonic-threads-thumb.png"
  - "/images/projects/harmonic-threads/harmonic-threads-thumb-alt.png"
  - "/images/projects/harmonic-threads/ars-2023-whoOwns-horizontal.jpg"
  - "/images/projects/harmonic-threads/ars-2023-whoOwns-vertical.jpg"
---

*Echoes of Harmonic Threads* came out of the Dancer-Designer Workshop, where Morgan Cruise and I tested a system that turns a dancer's movement into sound and image through a virtual cloth. At Ars Electronica 2023 in Linz, Austria, I presented the work on September 9 in the Expanded Animation Symposium's Synaesthetic Syntax panel, under that year's festival theme, *Who Owns the Truth?* Video of the workshop played during the talk; our segment of the festival livestream starts at 38:03.

## The system

Nuitrack body tracking brought Morgan's movement into the system live (earlier versions used MediaPipe). The tracking data drove a custom avatar of Morgan's movement and a Chaos Cloth simulation in Unreal Engine. I sent the positions of Morgan's hands and feet, and the velocity of the movement, to four simulated points at the cloth's corners, and at intervals those points drove the cloth with that data. Between those intervals I let the cloth respond to gravity and its own Chaos Cloth properties alone.

I made the audio procedurally in Unreal's MetaSounds, as a vertical-mix dynamic music system: the cloth's physics properties bring layers of the mix in and out and set their levels, so the music follows what the cloth does. MetaSounds sent its data on to TouchDesigner, where it shaped a pattern that TouchDesigner generated in real time for the cloth's surface. TouchDesigner also generated a particle system for the ambience. The two programs shared video over Spout, with the Off World Live streaming toolkit on the Unreal side.

## The workshop

The workshop was Morgan Cruise and me, testing the system and learning the constraints and limits of a virtual cloth as a dance partner. While Morgan danced with it, I manipulated a physical cloth and adjusted parameters in TouchDesigner and Unreal Engine, so the sound and visuals responded a little differently on each take. We tested in iterations, changing parameters between takes and comparing how each version behaved.
