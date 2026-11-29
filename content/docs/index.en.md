---
title: "Overview"
description: "A world clock, sky, weather, surfaces, water, sound, atmosphere and wind for Unreal Engine 5.8, sharing one model on the CPU and the GPU."
---

DreamDynamicWorld is a set of systems that make a world feel alive, for Unreal Engine 5.8: a world clock with the sun
and the moon, a sky, weather that changes with time and place, what the weather leaves on the ground, water that rises
with the rain, the sound of it, the air's scattering and the wind.

They share one set of conventions:

- **One model, evaluated identically on the CPU and the GPU.** Each subsystem's model is a single header compiled as
  both HLSL and C++, so gameplay, cloth, materials and Niagara never disagree and nothing reads back from the GPU: the
  wind a gameplay query gets is the wind the grass bends in, the wetness a footstep finds is the wetness a material
  draws.
- **A pure function of the world time.** The schedule, the storms, the surfaces' state and the clouds' shapes follow
  the world clock and seed, so the same moment looks the same on every machine, after a load and in a replay.
- **Small camera-following volumes and maps** for what must be simulated locally: the wind fluid round walls, the
  surface maps, the weather map, the footprints.
- **One Material Parameter Collection**, `MPC_DreamDynamicWorld`, that every subsystem writes. A material may
  reference only two collections, so a material that reads the wind and the sky still leaves one for the project.

## Subsystems

| Subsystem | Modules | Content | Pages |
| :-- | :-- | :-- | :-- |
| World clock, sun and moon, shared parameters | `DreamDynamicWorld`, `DreamWorldEditor` | `/DreamDynamicWorld/MPC_DreamDynamicWorld` | [world clock](/en/docs/world/clock), [indoors](/en/docs/world/interiors) |
| Sky | `DreamSky` | `/DreamDynamicWorld/Sky/**` | [sky](/en/docs/sky), [clouds](/en/docs/sky/clouds), [night sky](/en/docs/sky/night), [optics](/en/docs/sky/optics), [modifiers](/en/docs/sky/modifiers) |
| Cloud volumes | `DreamCloud` | `/DreamDynamicWorld/Cloud/**` | [cloud volumes](/en/docs/sky/cloud-volumes) |
| Atmosphere | `DreamAtmosphere` | — | [atmosphere](/en/docs/sky/atmosphere) |
| Weather | `DreamWeather`, `DreamWeatherFX` | `/DreamDynamicWorld/Weather/**` | [weather](/en/docs/weather), [fog](/en/docs/weather/fog), [precipitation](/en/docs/weather/precipitation), [storms](/en/docs/weather/storms), [climate](/en/docs/weather/climate), [radar](/en/docs/weather/radar) |
| Sound | `DreamWeatherAudio` | `/DreamDynamicWorld/Audio/**` | [sound](/en/docs/weather/sound) |
| Surfaces | `DreamSurface` | `/DreamDynamicWorld/Surface/**` | [surfaces](/en/docs/surfaces), [materials](/en/docs/surfaces/materials), [masks and footprints](/en/docs/surfaces/interaction) |
| Water | `DreamWater` | `/DreamDynamicWorld/Water/**` | [water](/en/docs/surfaces/water) |
| Wind | `DreamWind`, `DreamWindNiagara`, `DreamWindEditor` | `/DreamDynamicWorld/Wind/**` | [wind](/en/docs/wind), [terrain and fluid](/en/docs/wind/terrain-and-fluid), [whirlwinds](/en/docs/wind/whirlwinds) |
| Sequencer and the gameplay showcase | `DreamWorldSequencer`, `DreamWorldPlayEditor` | `/DreamDynamicWorld/Play/**`, `/DreamDynamicWorld/Showcase/**` | [sequencer](/en/docs/world/sequencer), [showcase](/en/docs/tools/showcase) |

Each subsystem keeps its own modules, content folder, settings section (*Project Settings ▸ DreamPlugin*) and console
prefix. They share the core module: the world clock, its scheduler and snapshots, and the shared parameter collection.
[Quality levels](/en/docs/world/quality) says how each follows the engine's scalability.

## Where to start

- [Setup](/en/docs/start/setup): enable the plugin, run the Setup commandlet and place the actors.
- [Showcase and test levels](/en/docs/tools/showcase): everything the plugin does in one level.
- [Editor tools](/en/docs/tools/editor) and [console commands](/en/docs/tools/console): try a time of day, a weather or a debug view.
- [Tests and tools](/en/docs/tools/tests) and [architecture](/en/docs/plugin/architecture) for working on the plugin.
