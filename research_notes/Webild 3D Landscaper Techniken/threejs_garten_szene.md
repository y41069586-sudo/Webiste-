# Three.js-Gartenszene (Vanilla, WebGL2): Techniken und Rezepte für eine stilisierte Landschaftsbau-Hero-Szene

Rechercheumfang: Gras, Gelände, Bäume/Hecken/Blumen, Wasser, Licht/Atmosphäre, Postprocessing, Diorama-Look, Performance.
Stand: 06.12.2026. Kennzeichnung: **[belegt]** = mit Quelle geprüft (Code oder Text gelesen), **[Vermutung]** = eigene Ableitung oder Erfahrungswert ohne gelesene Quelle.
Hinweis zu Zugriffen: Codrops-Artikel (tympanus.net) lieferten per WebFetch/curl HTTP 403 bzw. eine Bot-Sperre. Ihr Inhalt ist hier nur über Suchsnippets erfasst. Das GitHub-Repo James-Smyth/three-grass-demo war über die API gesperrt, nur die README war lesbar.

---

## 1. Instanced Grass (Halme, Wind, Krümmung, Farbverlauf, Transluzenz, Distanz-Fade, LOD, Chunking, Halmzahlen)

### Takeaway
Bewährt ist **ein** instanzierter Draw Call mit einer schmalen, in Segmente unterteilten Plane als Halm (4 Segmente). Wind, Biegung, Farbverlauf und Transluzenz laufen komplett im Shader, ohne CPU-Update pro Frame. Typische Mengen: al-ro nutzt 100 000 Halme auf dem Desktop und 10 000 auf dem Handy, Bruno Simon etwa 78 400 Ein-Dreieck-Halme, boona13 etwa 30 000 Büschel. Für mehrere Millionen Halme empfiehlt die Community Büschel-Quads mit Alpha-Textur statt Einzelhalmen.

### Cited Findings
**al-ro „Grass“ (Referenzimplementierung, Code gelesen)** [belegt]
- Halm = `THREE.PlaneGeometry(bladeWidth, bladeHeight, 1, joints)` mit `joints = 4`, `bladeWidth = 0.12`, `bladeHeight = 1`, um `bladeHeight/2` nach oben verschoben, damit die Wurzel bei y=0 liegt. Die Biegung wird einmalig auf der CPU in die Basisgeometrie eingebacken, als Kombination von drei Quaternion-Rotationen (`angle = 0.05` um Y …) — [grass.js](https://al-ro.github.io/projects/grass/grass.js)
- `instances = 100000`; auf Mobilgeräten `instances = 10000` und Patchbreite `width = 60` statt 215 — [grass.js](https://al-ro.github.io/projects/grass/grass.js)
- Technik: `THREE.InstancedBufferGeometry` kopiert Position, Index und UV der Plane. Pro Instanz gibt es die Attribute `offset`, `halfRootAngle` (Y-Rotation als Quaternion), `scale` (Höhe) und `index` (Farbvariation). Alle Instanzdaten werden einmal beim Start auf die GPU geladen — [al-ro.github.io/projects/grass](https://al-ro.github.io/projects/grass)
- Wind besteht aus zwei Sinuswellen, die den Halm per Quaternion um seine Basis kippen (wörtlich):
  ```glsl
  vec2 fractionalPos = 0.5 + offset.xz / width;
  fractionalPos *= TWO_PI;            // nahtlos über den Patch
  float noise = 0.5 + 0.5 * sin(fractionalPos.x + time);
  float halfAngle = -noise * 0.1;
  noise = 0.5 + 0.5 * cos(fractionalPos.y + time);
  halfAngle -= noise * 0.05;
  direction = normalize(vec4(sin(halfAngle), 0.0, -sin(halfAngle), cos(halfAngle)));
  vPosition = rotateVectorByQuaternion(vPosition, direction);
  // rotateVectorByQuaternion: return 2.0*cross(q.xyz, v*q.w + cross(q.xyz, v)) + v;
  ```
  — [grass.js](https://al-ro.github.io/projects/grass/grass.js)
- Fragment-Beleuchtung: Ambient + Diffus + Blinn-Phong-Spekular + Himmelslicht `sky = max(dot(normal, up),0) * vec3(0.12,0.29,0.55)` + **Transluzenz**. Wenn `dot(N,L) <= 0`, gilt `diffuseTranslucency = lightTimesTexture * translucencyStrength * -dotNormalLight` und `forwardTranslucency = … * pow(dot(-L, V), 16.0)`. Parameter: `ambientStrength 0.7`, `diffuseStrength 1.5`, `specularStrength 0.5`, `translucencyStrength 1.5`, `shininess 256`. Normalen werden über `gl_FrontFacing` für die Rückseite gespiegelt — [grass.js](https://al-ro.github.io/projects/grass/grass.js)
- Fake-AO an der Wurzel: `col = mix(0.35*vec3(0.1, 0.25, 0.02), col, frc);` mit `frc = position.y / bladeHeight`. Die Farbvariation pro Instanz kommt aus `idx > 0.75 ? vec3(0.2,0.8,0.06) : vec3(0.5,0.8,0.08)`. Alpha-Test per `discard` bei `alphaMap < 0.15`. Shader-Präzision ist `mediump` — [grass.js](https://al-ro.github.io/projects/grass/grass.js)
- Gelände für das Gras: Höhe aus einer Noise-Textur, `15.0*(2.0*texture2D(noiseTexture, p/800.0).r - 1.0)`. Derselbe Lookup läuft im Gras-Vertex-Shader (`getYPosition`), damit die Halme auf dem Boden sitzen — [grass.js](https://al-ro.github.io/projects/grass/grass.js)

**boona13/threejs-grass-water-shaders (MIT, three@^0.170, WebGL2/GLSL3, Code gelesen)** [belegt]
- `InstancedMesh` aus Büscheln: `groundSize 44`, `spacing 0.18`, `bladeHeight 0.55`, `baseColor #7da653`, `tipColor #dee884`, `windSpeed 1.1`. Das ergibt etwa 30 000 Büschel. Mit `segments=4 × bladesPerTuft=3` sind das rund 24 Dreiecke pro Büschel, und die Szene rendert auf einem M-Series-Mac in unter 1 ms — [README](https://github.com/boona13/threejs-grass-water-shaders)
- Wind: Wang-Hash-Lattice-Noise (bilinear) aus zwei Oktaven plus Biegeterm; die Spitze wird quadratisch gewichtet (`tipWeight = gradient*gradient`):
  ```glsl
  float windA = sin(windNoise(instanceOrigin.xz, time*windSpeed)*3.14159 - 1.5708 + 0.3) * 0.0735 * windStrength;
  float windB = sin(windNoise(instanceOrigin.xz + vec2(13.7,-9.1), time*(windSpeed*0.73+0.21))*3.14159 - 1.5708 + 0.3) ...;
  float sway  = (windA + windB) * windDamping;
  transformed.x *= mix(1.0, 0.42, gradient * 0.88);   // Halm verjüngt sich zur Spitze
  transformed.x += sway * tipWeight;
  transformed.z += (bend + sway * 0.9) * tipWeight;
  ```
  — [grassShader.glsl.ts](https://raw.githubusercontent.com/boona13/threejs-grass-water-shaders/main/src/grass/grassShader.glsl.ts)
- Distanzabhängigkeit: `distWidthBoost = 1.0 + smoothstep(8.0, 24.0, viewDist) * 1.5` macht ferne Halme breiter, damit keine Lücken oder Flimmern entstehen. `windDamping = 1.0 - smoothstep(12.0, 24.0, viewDist) * 0.55` dämpft den Wind in der Ferne. An Hängen werden Halme ausgedünnt: `slopeSuppress = smoothstep(0.28, 0.65, slopeMag)` — [grassShader.glsl.ts](https://raw.githubusercontent.com/boona13/threejs-grass-water-shaders/main/src/grass/grassShader.glsl.ts)
- Farbe: `tip = smoothstep(0,1,vGradient)`, `color = mix(vBladeColor*0.78, tipColor, tip)`. Hemisphären-Term `hemi = 0.5+0.5*normal.y`, Licht `uAmbientColor * mix(0.82,1.18,hemi)`, Schatten `color *= mix(0.5, 1.0, grassShadow)` — [grassShader.glsl.ts](https://raw.githubusercontent.com/boona13/threejs-grass-water-shaders/main/src/grass/grassShader.glsl.ts)
- LOD-Empfehlung des Autors: ein zweites `InstancedMesh` mit `segments=2, bladesPerTuft=2` für Büschel ab etwa 14 m, mit gleichem Material und ohne Schattenwurf. Wege und Mauern spart man über eine 0..1-Exclusion-Maske aus, die der Vertex-Shader abtastet — [README](https://github.com/boona13/threejs-grass-water-shaders)

**Bruno Simon Portfolio 2025** [belegt]
- Etwa 78 400 Halme, je **ein Dreieck**, in eine Geometrie gemergt. Eine begrenzte Menge Halme „loopt“ mit der Kamera, sodass der Boden immer bedeckt wirkt (gleiches Prinzip bei Wasser, Terrain und Regen). Nicht sichtbare Bereiche werden per Frustum Culling ausgelassen. Der Wind wirkt auf Gras, Laub und „Windlinien“ — [Awwwards Case Study](https://www.awwwards.com/brunos-portfolio-case-study.html)

**Community-Erfahrungswerte** [belegt]
- three.js-Forum, Thread „Optimizing 3M instanced grass“: Ein Nutzer bekommt mit 1 Mio. Halmen in einem `InstancedMesh` FPS-Einbrüche. manthrax empfiehlt **Büschel auf Quads mit Bild statt Einzelhalmen**, nennt etwa 3 Mio. Dreiecke gesamt als „Sweet Spot“ und Sortierung von vorn nach hinten gegen Overdraw. Der Fragesteller berichtet, dass der Quad-Ansatz funktioniert hat (ohne Zahlen) — [discourse.threejs.org](https://discourse.threejs.org/t/performance-optimizing-3m-instanced-grass-in-three-js/81286)
- Codrops „How to make the fluffiest grass with three.js“ (02/2025): stilisierte Alpha-Textur-Halme. Transparente Pixel werden mit dem three.js-Chunk `alphatest_fragment` verworfen, die Animation läuft im Vertex-Shader. Der Artikel ist nur über Suchsnippets erfasst (403) — [Codrops](https://tympanus.net/codrops/2025/02/04/how-to-make-the-fluffiest-grass-with-three-js/)
- Ghost-of-Tsushima-Technik (GDC-Talk): Halme, die senkrecht zur Kamera stehen, werden im View-Space horizontal gestreckt, damit sie nicht zu Strichen werden, und je nach Höhe gebogen. Die Godot-Umsetzung zitiert SimonDevs Video „How do Major Video Games Render Grass?“ (2023) — [2Retr0/GodotGrass](https://github.com/2Retr0/GodotGrass). In einer Unity-Variante hat jeder Halm 15 Vertices entlang einer Bézierkurve im Vertex-Shader — [cainrademan Unity-Grass](https://cainrademan.github.io/Unity-Grass/)
- three.js-Forum: Zum Muster „Patches aus InstancedMesh, Shading und Wind im Shader“ gibt es ein Minimalbeispiel mit ShaderMaterial-Winddisplacement (jsFiddle von felixmariotto; prisoner849 ergänzt eine Noise-Variante) — [discourse.threejs.org](https://discourse.threejs.org/t/simple-instanced-grass-example/26694)

### Inferences
- **Empfohlenes Rezept für die Garten-Hero-Szene** [Vermutung, abgeleitet aus al-ro + boona13]:
  1. Halmgeometrie: `PlaneGeometry(0.06–0.1, 1, 1, 4)` (ca. 8 Dreiecke), `translate(0,0.5,0)`. Auf Mobil 2 Segmente oder Einzeldreiecke wie bei Bruno Simon.
  2. `InstancedMesh` mit `ShaderMaterial` oder `MeshLambert`/`MeshStandardMaterial` + `onBeforeCompile`. Instanzattribute als `InstancedBufferAttribute`: `aOffset` (vec3), `aYaw` (float), `aScale` (float), `aSeed` (float). `instanceMatrix` wird nie pro Frame neu geschrieben.
  3. Wind: Gewicht `h*h` (h = uv.y), Verschiebung `x += sway*h*h`. Sway aus 2 Oktaven Value-/Simplex-Noise über `offset.xz*0.15 + time*vec2(0.6,0.2)`, Amplitude 0.08–0.15 m. Zusätzlich eine langsame Böenwelle, die mit `dot(pos.xz, windDir)` über die Wiese läuft.
  4. Farbe: `mix(baseColor*0.45, tipColor, smoothstep(0.,1.,h))`. Rasen-Werte etwa base `#2f5a1f`, tip `#a9c95a`; Gartenrasen gepflegt eher kühler und satter. Wurzel-AO wie bei al-ro.
  5. Fake-SSS: `pow(saturate(dot(V, -L)), 8–16) * translucency * h`, nur bei Gegenlicht. Bei tief stehender Sonne ist das der wichtigste „Wow“-Faktor.
  6. Distanz: Halmdichte stochastisch ausdünnen (`if (seed > densityByDistance) → Vertex auf 0 kollabieren`), ferne Halme verbreitern (boona13-Formel). Den Boden unter dem Gras in der Grasfarbe einfärben, damit Lücken nicht auffallen.
  7. Chunking: Kachel 8×8 m pro `InstancedMesh` mit korrektem `boundingSphere` → three.js macht das Frustum Culling pro Kachel automatisch. Bei einer festen Diorama-Kamera reicht oft **ein** Mesh.
- **Halmbudget** [Vermutung]: Desktop 60–150 k Halme (≈0,5–1,2 Mio. Dreiecke), Mid-Range-Handy 10–25 k Halme mit 2 Segmenten oder Büschel-Quads. Das passt zu al-ro (100 k/10 k) und Bruno Simon (78 k Einzeldreiecke). Bei einer kleinen Insel (ca. 20×20 m) reichen 40–60 k Halme für einen dichten Rasen.
- Wege, Terrasse und Teich spart man über eine Maskentextur (R-Kanal) aus. Diese Maske prüft man in JS schon **beim Erzeugen** der Instanzen, dann entstehen dort gar keine Halme, was billiger ist als ein Ausblenden im Shader.

### Gaps
- Codrops-Grasartikel (Fluffy Grass 2025) und James-Smyth-Code waren nicht abrufbar (403 / Repo-Zugriff gesperrt). Konkrete Parameter daraus fehlen.
- Keine verlässlichen FPS-Messungen auf Mid-Range-Android für bestimmte Halmzahlen gefunden. Die Werte oben sind Erfahrungswerte und müssen auf Zielgeräten gemessen werden.
- Nitash Biswas' Grass-Implementierung wurde nicht gefunden.

---

## 2. Gelände: prozedurales Heightfield, Vertexfarben vs. Splat-Texturen, Normalen, sanfte Hügel, Wege/Terrassen

### Takeaway
Für eine kleine Gartenszene reicht eine `PlaneGeometry` (z. B. 128×128 Segmente), deren Höhe per Simplex-fBm auf der CPU einmal verschoben wird, dazu `computeVertexNormals()`. Die Färbung kommt aus Vertexfarben oder einer gemalten Maskentextur. Den Höhen-Lookup teilen sich Boden und Gras, damit die Halme auf dem Boden sitzen.

### Cited Findings
- al-ro verschiebt eine Bodenplane (Patch 215 m, `resolution 64`) im Shader per `onBeforeCompile` an einem `MeshPhongMaterial`. Die Höhe kommt aus einer FBM-Noise-Textur (`perlinFbm.jpg`, Amplitude ±15, Skala 1/800), danach `computeVertexNormals()`. Der Gras-Vertex-Shader nutzt dieselbe Funktion `getYPosition` — [grass.js](https://al-ro.github.io/projects/grass/grass.js) [belegt]
- boona13 backt das prozedurale Hügelterrain in eine Heightmap (R32F-Textur), an der Gras (`setTerrainHeightTexture(heightTex, worldSize, resolution)`) und Wasser ausgerichtet werden. Teich und Fluss werden per `paintCircle`/`paintCapsule` in eine Float-Maske gemalt — [README](https://github.com/boona13/threejs-grass-water-shaders) [belegt]
- Bruno Simon malt Terrain und Wasserflächen in Blender. Farben kommen aus einer **Palettentextur, die per UV abgetastet wird**, statt aus Vertexfarben. Das erlaubt Farbvariation bei gemergten Geometrien — [Awwwards Case Study](https://www.awwwards.com/brunos-portfolio-case-study.html) [belegt]

### Inferences
- **Rezept „sanfte Gartenhügel“** [Vermutung]:
  ```js
  import { createNoise2D } from 'simplex-noise'; // oder eigene 30-Zeilen-Implementierung (self-hosted)
  const geo = new THREE.PlaneGeometry(24, 24, 128, 128).rotateX(-Math.PI/2);
  const p = geo.attributes.position, n2 = createNoise2D(seededRandom);
  for (let i=0;i<p.count;i++){
    const x=p.getX(i), z=p.getZ(i);
    let h = 0, a = 0.6, f = 0.08;
    for (let o=0;o<4;o++){ h += a*n2(x*f, z*f); a*=0.5; f*=2.0; }   // fBm, 4 Oktaven
    h *= 1.0 - pathMask(x,z);            // Wege/Terrasse flachziehen
    h = Math.max(h, terraceLevel(x,z));  // Terrasse als Plateau
    h -= pondMask(x,z) * 0.6;            // Teichmulde
    p.setY(i, h);
  }
  geo.computeVertexNormals();
  ```
  Amplitude 0,3–0,8 m auf 24 m wirkt „gepflegt-sanft“; mehr ergibt Hügellandschaft.
- **Färbung**: Vertexfarben (`color`-Attribut, `vertexColors:true`) aus Höhe, Wegmaske und Noise reichen im Low-Poly-/Toon-Stil und kosten keine Textur. Für einen weichen Weg-Rasen-Übergang lieber eine 512²-Maskentextur (R=Weg, G=Beet, B=Teich) im Fragment-Shader mischen. Die gleiche Maske dient als Exclusion-Maske für das Gras.
- **Plateaus/Terrassen**: Höhe stufen mit `smoothstep`-Rampen (`h = mix(h, level, smoothstep(r1, r0, dist))`). Die Steinplatten als eigene instanzierte, leicht gefaste Boxen (`RoundedBoxGeometry` aus three/addons) mit zufälliger Rotation ±3° und Höhenversatz ±1 cm.
- Für den Diorama-Look (Abschnitt 7) die Geländeplatte rund oder quadratisch begrenzen und eine Seitenwand mit Erdschichten bauen: Extrusion des Randes nach unten, Vertexfarben in Braun-Bändern.

### Gaps
- Keine Quelle zu Splat- vs. Vertexfarben-Performance in WebGL konkret gemessen; die Empfehlung beruht auf Erfahrung.

---

## 3. Stilisierte Bäume, Hecken und Blumen ohne externe Assets

### Takeaway
Der populäre „Fluffy Tree“-Look entsteht aus einem einfachen Kronenvolumen (Kugel/Icosphere) als Träger. Auf seinen Vertices bzw. Flächen sitzen viele Quads, die im Vertex-Shader zur Kamera gedreht (Billboarding) und vergrößert werden. Eine Alpha-Blattmaske und **modifizierte Normalen** (von der Kugel übernommen) sorgen für weiche Toon-Schattierung. Instanziert werden Bäume, Laub und Deko; Bruno Simon nutzt kamerazugewandte Planes mit SDF-Blatttextur.

### Cited Findings
- „Creating fluffy trees with three.js“ (Aufbereitung von Pontus Karlssons Technik): Die Laub-Quads bleiben überwiegend zur Kamera gerichtet und werden hochskaliert („Billboarding“). Weil drei-`Billboard` nur das ganze Mesh dreht, braucht es einen Vertex-Shader pro Blatt; dazu Alpha-Maps fürs Laub — [JavaScript Weekly Link → Artikel](https://javascriptweekly.com/link/131623/web) [belegt über Suchsnippet; Artikel selbst nicht vollständig gelesen]
- Bei Airborn-Bäumen wären die unbeleuchteten Blattseiten normalerweise sehr dunkel. Der Entwickler hat dafür die **Normalen modifiziert**; als Reddit-Referenz dient ein Custom-Shader, der ein Quad-Mesh in Billboards umwandelt — [simonschreibt.de](https://simonschreibt.de/tag/airborn/) [belegt über Suchsnippet]
- Bruno Simon: Stämme als normale Geometrie, Laub als kamerazugewandte Planes mit SDF-Blatttextur (präzise Blattgröße). Bäume, Laub, Bänke und Laternen sind instanziert — [Awwwards Case Study](https://www.awwwards.com/brunos-portfolio-case-study.html) [belegt]
- three.js-Forum-Tags „fluffy-tree“/„anime-style“ zeigen weitere Community-Umsetzungen; eine chinesische Nachbau-Anleitung nutzt three.js r139 + `three-custom-shader-material` mit Wind-Sway — [discourse #fluffy-tree](https://discourse.threejs.org/tag/fluffy-tree/1775.md), [CSDN-Blog](https://blog.csdn.net/will_hope_/article/details/147635511) [belegt über Suchsnippet]

### Inferences
- **Rezept „Fluffy Tree“ in Vanilla three.js** [Vermutung, Rekonstruktion des bekannten Verfahrens]:
  1. Träger: `IcosahedronGeometry(1.2, 2)` (oder 3–5 überlappende Kugeln als Krone), per Simplex-Noise leicht verbeult.
  2. Für jeden Träger-Vertex ein Quad (Instanz einer `PlaneGeometry(1,1)`). Instanzattribute: `aCenter` (Vertexposition), `aNormal` (Trägernormale), `aRot` (zufällig).
  3. Vertex-Shader:
     ```glsl
     vec4 mvCenter = modelViewMatrix * vec4(aCenter, 1.0);
     vec2 corner = (uv - 0.5) * uLeafSize;            // 0.6–1.0
     corner = mat2(cos(aRot),-sin(aRot),sin(aRot),cos(aRot)) * corner;
     mvCenter.xy += corner;                            // View-Space-Billboard
     mvCenter.xy += uWind * sin(uTime*1.3 + aCenter.x*2.0) * 0.04;
     gl_Position = projectionMatrix * mvCenter;
     vNormal = normalize(normalMatrix * aNormal);      // Kugelnormale statt Quadnormale!
     ```
  4. Fragment: Blattalpha aus prozeduraler Form, ohne Textur möglich, z. B. Kreis/Blatt-SDF `if (sdf > 0.0) discard;`. Toon-Licht `step`/`smoothstep` auf `dot(N,L)` in 2–3 Stufen. Fresnel-Rand `pow(1.0-dot(N,V), 3.0)` heller (Himmelsfarbe).
  5. Schatten: `customDepthMaterial` mit demselben Billboard-/Alpha-Code, sonst werfen die Quads quadratische Schatten. Alternative: Schatten eines unsichtbaren Kugel-Proxys.
- **Hecken**: `RoundedBoxGeometry` bzw. eine Box mit vielen Segmenten, Vertex-Displacement per 3D-Noise (Amplitude 5–8 cm) und dieselbe Fluffy-Laub-Schicht mit kleineren Quads (0,25–0,4). Günstiger: nur Displacement + Toon-Shading + Noise-basierte Farbtupfer im Fragment-Shader (`mix(dunkelgrün, hellgrün, noise(worldPos*6.))`).
- **Blumen**: `InstancedMesh` mit kleinem Stiel (2-Segment-Plane, gleicher Wind wie Gras) und Blüte (Kreuz aus 2 Quads oder `CircleGeometry` mit 5–6 Segmenten). Farbe per `setColorAt` (Instanzfarbe) aus Palette (Lavendel `#8e7cc3`, Mohn `#e0533d`, Margerite `#f5f1e6`, Gelb `#f2c94c`). 1 000–5 000 Instanzen in Beeten; die Platzierung per Poisson-Disk innerhalb der Beetmaske.
- **Materialwahl** [Vermutung]: `MeshToonMaterial` mit 3–4-stufiger `gradientMap` (DataTexture, `NearestFilter`) für Comic-Look; `MeshStandardMaterial` (roughness 0.8–1.0, metalness 0) + AgX für „stylized but convincing“. Für Laub und Gras eigene Shader bzw. `onBeforeCompile`, damit Fog, Schatten und Tone Mapping von three.js erhalten bleiben. Für die gewünschte Wirkung („stilisiert, aber glaubwürdig“) ist Standard-PBR mit weichen Farbverläufen meist besser als harter Toon.

### Gaps
- Originalartikel (douges.dev, Teil 1/2) nicht vollständig abrufbar (404 bei der geratenen URL). Code oben ist eine Rekonstruktion, kein Zitat.
- Keine Quelle zu Ghibli-/Toon-Baum-Parametern (Stufenwerte) gefunden.

---

## 4. Wasser/Teich: günstiger stilisierter Shader ohne echte Spiegelung

### Takeaway
Für einen Gartenteich reicht ein flaches Mesh mit animierten Normalen aus mehreren Noise-Oktaven. Dazu kommen ein Schlick-Fresnel gegen einen **prozeduralen Himmelsverlauf** (statt Reflection-Pass), eine Flach-Tief-Farbe aus Maske oder Tiefe, ein Blinn-Phong-Sonnenglanz und ein Uferschaum aus Maske oder Depth-Textur.

### Cited Findings
- boona13 `WaterPlane` [belegt]: 4 Oktaven animierter Normalen aus einer prozeduralen Noise-LUT, `scales = [2, 4, 8, 12]`, `amps = [2, 2, 0.5, 0.2]`, je Oktave eigene Rotation und Flussrichtung. Himmelsspiegelung per Schlick-Fresnel gegen einen Verlauf `skyLowColor → skyHighColor` „anstelle eines SSR-Passes“. Bis zu 32 Ripples (Abklingzeit ~1,8 s) und 48 Schaumringe. Die gemalte Maske bekommt am Rand ein Noise-Band als weiches Ufer. Farben: `deepColor #1f5680`, `shallowColor #7cc6e8` — [README](https://github.com/boona13/threejs-grass-water-shaders)
- Kernzeilen aus dem Shader [belegt]:
  ```glsl
  // Schlick Fresnel mit F0 = 0.04 (Wasser-IOR ~1.33)
  float t  = pow(clamp(1.0 - pow(1.0 - ry, 14.0), 0.0, 1.0), 0.65);   // Himmelsverlauf über reflDir.y
  vec3 bodyColor = mix(shallowColor, deepColor, depthFactor);
  float reflAmount = max(fresnel, 0.15 + reflectionStrength * (1.0 - NdotV));
  float spec = pow(NdotH, specularPower) * NdotL;
  color += vec3(1.0, 0.97, 0.90) * spec * specularIntensity;
  ```
  — [waterShader.glsl.ts](https://raw.githubusercontent.com/boona13/threejs-grass-water-shaders/main/src/water/waterShader.glsl.ts)
- Toon-Wasser-Tutorial (PlayCanvas, mit three.js-Version des Codes am Ende): Vertex-Wellen, Schaumlinien über den Depth-Buffer, Teil 2 mit Wasserlinien und Auftrieb — [Tuts+ Teil 1](https://code.tutsplus.com/creating-toon-water-for-the-web-part-1--cms-30447t), [Teil 2](https://code.tutsplus.com/creating-toon-water-for-the-web-part-2--cms-30485t) [belegt über Suchsnippet]
- three.js-Forum: Ein Nutzer nutzt eine `DepthTexture` für Toon-Wasser, damit Tiefe und Schaum nicht vom Kamerawinkel abhängen (nach einer Unity-Technik), mit CodeSandbox — [discourse.threejs.org](https://discourse.threejs.org/t/how-to-effectively-use-depthtexture-for-water-toon-shader/49773) [belegt über Suchsnippet]
- Fresnel-Approximation aus den Godot-Docs: `float fresnel = sqrt(1.0 - dot(NORMAL, VIEW));` — [Godot Docs](https://docs.godotengine.org/en/4.4/tutorials/shaders/your_first_shader/your_second_3d_shader.html) [belegt über Suchsnippet]
- Bruno Simon malt Wasserflächen in Blender und nutzt dieselbe Textur für die Ufer-Ripples. Auf Mobilgeräten ist der Wasser-Blur deaktiviert — [Awwwards Case Study](https://www.awwwards.com/brunos-portfolio-case-study.html) [belegt]

### Inferences
- **Rezept Gartenteich** [Vermutung]:
  - Teich = `CircleGeometry` bzw. eine Shape aus der Teichmaske, 5–10 cm unter der Uferkante. Die Geländemulde liegt darunter (Abschnitt 2).
  - Tiefe **ohne** Depth-Pass: Die Teichmaske (Distanz zum Ufer) in die Textur backen → `depthFactor = smoothstep(0.0, 0.6, distToShore)`. Das spart den Depth-Prepass, der bei three.js einen zweiten Render der Szene oder `WebGLRenderTarget` + `DepthTexture` kosten würde.
  - Normalen: 2 Oktaven aus einer gekachelten Noise-Normalmap (selbst erzeugt, 256²) reichen für einen Teich; Scroll-Richtungen gegenläufig, Geschwindigkeit 0.02–0.05 UV/s.
  - Schaumrand: `foam = 1.0 - smoothstep(0.0, 0.08 + 0.03*sin(time*2.+noise*6.), distToShore)`, Farbe fast weiß mit 60 % Deckkraft.
  - Seerosen = instanzierte `CircleGeometry` mit Kerbe, leicht wippend; Kaustik am Teichboden optional über eine animierte Voronoi-Funktion im Bodenshader.
  - `transparent:false` lassen (opak, Boden durch `shallowColor` angedeutet) → keine Sortierprobleme mit Gras.

### Gaps
- Keine Messwerte zur Kosten-Differenz Depth-Textur vs. Masken-Ansatz auf Mobil gefunden.

---

## 5. Licht und Atmosphäre: Sonne + Hemisphere, Fog passend zum Himmel, weiche Schatten, Tone Mapping, Tageszeit per Scroll

### Takeaway
Standard: `DirectionalLight` (Sonne, Schattenwurf) + `HemisphereLight` (Himmel/Boden-Bounce). Der Fog bekommt dieselbe Farbe wie der Horizont des Himmelsverlaufs. Tone Mapping AgX oder ACES, Output sRGB. **Wichtig:** `PCFSoftShadowMap` ist seit three.js **r182** entfernt und fällt mit Warnung auf `PCFShadowMap` zurück. Weiche Schatten daher über `PCFShadowMap` + `shadow.radius`/Map-Größe, VSM oder gebackene Schatten.

### Cited Findings
- three.js `constants.js` (dev, REVISION `188dev`): Shadow-Typen `BasicShadowMap 0`, `PCFShadowMap 1`, `PCFSoftShadowMap 2`, `VSMShadowMap 3`. Tone Mapping: `NoToneMapping`, `Linear`, `Reinhard`, `Cineon`, `ACESFilmicToneMapping`, `CustomToneMapping`, `AgXToneMapping (6)`, `NeutralToneMapping (7)` — [three.js constants.js](https://github.com/mrdoob/three.js/blob/dev/src/constants.js) [belegt]
- `WebGLShadowMap.js` ab Tag **r182** (geprüft: r181 ohne, r182/r183/r185/r187 mit): `if (this.type === PCFSoftShadowMap) { warn('WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.'); this.type = PCFShadowMap; }` — [WebGLShadowMap.js r187](https://github.com/mrdoob/three.js/blob/r187/src/renderers/webgl/WebGLShadowMap.js) [belegt]
- al-ro nutzt einen eigenen Himmels-Hintergrundshader mit `fogFade = 0.005` (Slider 0.001–0.01), einer Sonne über `elevation 0.2` / `azimuth 0.4` und ACES-Filmic (Narkowicz-Fit `a=2.51,b=0.03,c=2.43,d=0.59,e=0.14`) im Shader — [grass.js](https://al-ro.github.io/projects/grass/grass.js) [belegt]
- Windland (Codrops Case Study): Licht wird beim Export in Texturen gebacken, für eine Mini-Stadt mit vielen Post-Effekten. Ein three.js-Forumsprojekt („Mistwood Cottage“) nutzt gebackene Texturen bewusst als Stilmittel — [Codrops Windland](https://tympanus.net/codrops/2022/04/25/case-study-windland-an-immersive-three-js-experience/), [discourse Mistwood Cottage](https://discourse.threejs.org/t/mistwood-cottage-a-small-stylized-world/85649) [belegt über Suchsnippet]
- Bruno Simon reduziert auf Mobil die Shadow-Map-Auflösung — [Awwwards Case Study](https://www.awwwards.com/brunos-portfolio-case-study.html) [belegt]

### Inferences
- **Rezept Licht** [Vermutung, gängige Werte]:
  ```js
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.AgXToneMapping;      // natürlichere Grüntöne; ACES sättigt Grün stärker
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;     // NICHT PCFSoftShadowMap (ab r182 entfernt)
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.5);
  sun.position.set(8, 12, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);               // Mobil 1024
  Object.assign(sun.shadow.camera, { left:-14, right:14, top:14, bottom:-14, near:1, far:40 }); // eng um die Insel!
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02; sun.shadow.radius = 3;
  const hemi = new THREE.HemisphereLight(0xbfd9ff /*Himmel*/, 0x6b8f4e /*Rasen-Bounce*/, 1.2);
  scene.fog = new THREE.Fog(0xcfe3f0, 25, 70);      // Farbe = Horizontfarbe des Himmelsverlaufs
  ```
  Der wichtigste Hebel ist eine **enge Shadow-Kamera** um die Szene, das bringt mehr als eine größere Map. Gras sollte keine Schatten werfen (zu teuer), aber welche **empfangen** (Shadow-Chunks im Custom-Shader einbinden oder per `onBeforeCompile`).
- **Kontaktschatten** unter Bäumen und Hecken: eine weiche radiale Blob-Textur (Canvas-generiert) auf einer Plane knapp über dem Boden, `depthWrite:false`. Kostet fast nichts und sieht im Diorama-Look sehr gut aus. Alternativ das three.js-Beispiel „contact shadows“ (Render-to-Texture von oben + Blur) für bewegte Objekte.
- **Himmel**: großer `SphereGeometry`-Dome mit `BackSide`-ShaderMaterial, Verlauf Zenit→Horizont + Sonnenglow `pow(max(dot(dir,sunDir),0),64)`. Fog-Farbe = Horizontfarbe, sonst entsteht eine sichtbare Naht.
- **Tageszeit per Scroll**: `progress` (0..1, aus Scroll/GSAP ScrollTrigger oder eigener Logik) interpoliert eine kleine Keyframe-Tabelle (Morgen/Mittag/Goldene Stunde/Dämmerung) aus Sonnenrichtung, Sonnenfarbe und -intensität, Hemi-Farben, Fog-Farbe/-Distanz, Himmel-Uniforms und Exposure. Uniforms nur setzen und keine Materialien neu erzeugen (keine Shader-Neukompilierung, kein GC). Bei Dämmerung Laternen/Gartenleuchten als `PointLight` mit `castShadow:false`, oder besser nur emissive Sprites + Bloom, weil jedes zusätzliche Licht alle Lit-Shader verteuert.
- **Lichtstrahlen (God Rays)**: günstig als additive, weich verlaufende Plane-„Kegel“ mit Noise-Scroll im Shader statt Screen-Space-Radial-Blur.

### Gaps
- Keine offizielle Begründung oder Release-Note zur Entfernung von `PCFSoftShadowMap` gelesen; nur der Code-Befund (r182+). Vor dem Bau die r182-Release-Notes prüfen, ob `PCFShadowMap` dort weichere Filterung bekommen hat.
- Kein belegter visueller Vergleich AgX vs. ACES für Vegetation gefunden. Die Empfehlung beruht auf Erfahrung.

---

## 6. Postprocessing: was den Preis wert ist (Bloom, Vignette, Grain, DoF/Tilt-Shift), pmndrs vs. three/addons, Mobilkosten

### Takeaway
Jeder Fullscreen-Pass kostet auf Mobil spürbar Füllrate. pmndrs `postprocessing` **mergt** mehrere Effekte in einen `EffectPass` und spart so Fullscreen-Durchläufe; three/addons `EffectComposer` verkettet Einzelpässe. Für den Diorama-Look reichen ein günstiger **Tilt-Shift**, eine Vignette, dezentes Grain und optional subtiler Bloom. Auf Mobil DoF/Blur abschalten, wie bei Bruno Simon.

### Cited Findings
- pmndrs `EffectPass` organisiert und **mergt** beliebige Effektkombinationen automatisch, minimiert damit die Render-Operationen und vermeidet die Kosten klassischer Pass-Verkettung — [pmndrs Manual](https://pmndrs.github.io/postprocessing/manual) [belegt über Suchsnippet]
- Wiki „Effect Merging“: Merging kann die Performance drastisch verbessern; manchmal ist ein Aufteilen in getrennte Pässe besser. Manche Kombinationen erzeugen Artefakte — [Effect Merging (Wiki-Spiegel)](https://backiee.wasmer.app/https_github_com/pmndrs/postprocessing/wiki/Effect-Merging) [belegt über Suchsnippet]
- pmndrs empfiehlt `new WebGLRenderer({ powerPreference: "high-performance", antialias: false, stencil: false, depth: false })`, weil AA als Effekt (SMAA/FXAA) im Composer läuft — [postprocessing README](https://cdn.jsdelivr.net/npm/postprocessing@6.39.6/README.md) [belegt über Suchsnippet]
- Ein Maintainer verweist auf eine Performance-Demo mit Merge-Checkbox, um den Effekt auf iGPUs/Mobil selbst zu messen. Publizierte Mobilzahlen fehlen — [GitHub Discussion #461](https://www.github.com/pmndrs/postprocessing/discussions/461) [belegt über Suchsnippet]
- three/addons enthält (r187 geprüft): `UnrealBloomPass`, `BokehPass`, `OutputPass`, `HorizontalTiltShiftShader`, `VignetteShader`, `FilmShader` — [three.js examples/jsm](https://github.com/mrdoob/three.js/tree/r187/examples/jsm) [belegt]
- `HorizontalTiltShiftShader` ist ein „simple fake tilt-shift“: zwei separable Gauß-Pässe (horizontal + vertikal), 9 Samples pro Pass, σ 2,7, Blurstärke `h * abs(r - vUv.y)`. `h`/`v` = 1/width bzw. 1/height, `r` = Fokuslinie (Default 0.35) — [HorizontalTiltShiftShader.js r187](https://github.com/mrdoob/three.js/blob/r187/examples/jsm/shaders/HorizontalTiltShiftShader.js) [belegt]
- `VignetteShader`: Uniforms `offset 1.0`, `darkness 1.0`; `mix(texel.rgb, vec3(1.0 - darkness), dot(uv, uv))` mit `uv = (vUv-0.5)*offset` — [VignetteShader.js r187](https://github.com/mrdoob/three.js/blob/r187/examples/jsm/shaders/VignetteShader.js) [belegt]
- Bruno Simon schaltet auf Mobil Wasser-Blur und Depth of Field ab — [Awwwards Case Study](https://www.awwwards.com/brunos-portfolio-case-study.html) [belegt]
- ARM-Blog zu Postprocessing auf Mobil (Optimierung und Alternativen, GDC18) — [ARM Community](https://developer.arm.com/community/arm-community-blogs/b/mobile-graphics-and-gaming-blog/posts/post-processing-effects-on-mobile-optimization-and-alternatives) [Quelle gefunden, Inhalt nicht gelesen]

### Inferences
- **Empfohlener Stack** [Vermutung]:
  - Desktop: Render → (pmndrs) `EffectPass(Bloom{intensity 0.3–0.5, luminanceThreshold 0.85, mipmapBlur:true}, TiltShift bzw. eigener Tilt-Shift, Vignette{darkness 0.4–0.5}, Noise{opacity 0.03–0.05}, SMAA)`. Das sind 1–2 Fullscreen-Pässe plus die Bloom-Mips.
  - Mobil: kein Bloom, kein DoF. Vignette und Grain direkt im **finalen Material bzw. Himmel einbauen** oder als einzelnen billigen Pass. Alternativ ganz ohne Composer: Vignette als CSS-Overlay (`radial-gradient`) und Grain als CSS-Noise-PNG mit `mix-blend-mode: overlay`. Das kostet die GPU fast nichts.
  - Tilt-Shift: die three/addons-Variante (2 × 9 Taps) ist für den Miniatur-Look ausreichend und billig. Bei DPR ≤ 1,5 einen Blur-Pass in halber Auflösung erwägen.
- Ohne Composer wirkt das eingebaute Tone Mapping direkt. Mit pmndrs `toneMapping` auf dem Renderer deaktivieren und `ToneMappingEffect` (AgX) im EffectPass nutzen. Mit three/addons ans Ende `OutputPass` setzen, der Tone Mapping und sRGB-Konvertierung übernimmt [Vermutung, gängige Praxis; nicht in dieser Recherche nachgelesen].
- MSAA: Bei dichtem Gras flimmern die Halmkanten. Ohne Composer `antialias:true` (MSAA 4×) auf Desktop; auf Mobil mit DPR ≥ 2 oft entbehrlich.

### Gaps
- Keine harten Mobil-Benchmarks (ms pro Effekt) gefunden; pmndrs verweist selbst auf Messung am Gerät.
- Kosten von pmndrs `TiltShiftEffect`/`DepthOfFieldEffect` nicht nachgelesen.

---

## 7. Diorama- / „Tiny World“-Ansatz und wie Award-Sites solche Szenen bauen

### Takeaway
Award-Szenen entstehen meist in Blender (modellieren, malen, Licht backen) und werden in three.js mit Instancing, Custom-Shadern und Kompression (Draco, KTX2/Basis) ausgeliefert. Für ein Asset-freies, prozedurales Projekt lässt sich der Diorama-Look trotzdem gut erreichen: begrenzte schwebende Insel auf Sockel/Erdschichten, orthografische oder engwinklige Perspektivkamera schräg von oben, Tilt-Shift, weiche Kontaktschatten, gesättigte, aber harmonische Palette.

### Cited Findings
- **Igloo Inc** (Awwwards Site of the Year + Developer Site of the Year 2024; Bureaux, Engineering Abeto): Stack Three.js + `three-mesh-bvh`, Svelte, GSAP, Vite, Vanilla-JS. Eigene Tools: Volume-Data-Exporter und Fluid-Simulation — [Awwwards Case Study](https://awwwards.com/igloo-inc-case-study.html), [Awwwards SOTY 2024](https://www.awwwards.com/annual-awards-2024/site-of-the-year), [discourse (Abeto)](https://discourse.threejs.org/t/landing-site-igloo-inc/67249), [Webby](https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-visual-design-aesthetic/361001/igloo-inc) [belegt über Suchsnippets]
- Ein Juror lobt bei Igloo die Verbindung von immersivem 3D mit einfacher Scroll-Navigation — [Awwwards SOTY 2024](https://www.awwwards.com/annual-awards-2024/site-of-the-year) [belegt über Suchsnippet]
- **Bruno Simon 2025**: Blender als Autorentool. Namenskonventionen steuern das Verhalten (z. B. „refLandingPhysicalFixed“ → fester Physikkörper). Geometrien sind gemergt, versteckte Flächen entfernt. Farben kommen aus einer Palettentextur. Texturen klein und mit ETC1S/UASTC komprimiert, Modelle mit Draco quantisiert. TSL läuft automatisch auf WebGPU mit WebGL-Fallback. Wetter wird für alle Besucher synchronisiert — [Awwwards Case Study](https://www.awwwards.com/brunos-portfolio-case-study.html) [belegt]
- **Windland** (Codrops): Mini-Stadt mit Post-Effekten und Micro-Interaktionen, Licht beim Export in Texturen gebacken — [Codrops](https://tympanus.net/codrops/2022/04/25/case-study-windland-an-immersive-three-js-experience/) [belegt über Suchsnippet]
- Codrops 2025 „Building a Fully-Featured 3D World in the Browser with Blender and Three.js“ (setzt React voraus, kein Schritt-für-Schritt-Tutorial) — [Codrops](https://tympanus.net/codrops/2025/04/08/3d-world-in-the-browser-with-blender-and-three-js/) [belegt über Suchsnippet]
- „The Aviator“ (Codrops 2016) ist ein Grundlagen-Tutorial für animierte Low-Poly-Szenen in three.js — [Codrops](https://tympanus.net/codrops/2016/04/26/the-aviator-animating-basic-3d-scene-threejs) [belegt über Suchsnippet]

### Inferences
- **Rezept „Schwebende Gartenisel“** [Vermutung]:
  - Insel: runde Geländeplatte mit Radius 10–12 m (Abschnitt 2). Den Rand nach unten extrudieren (3–4 Ringe mit Noise-Versatz) und mit Vertexfarben in Erdschichten färben (Humus `#5b3a24`, Lehm `#8a5a35`, Stein `#9a948a`). Unten ein dunkler Kontaktschatten-Blob auf einer Hintergrundebene oder transparent über dem Seitenhintergrund.
  - Kamera: `PerspectiveCamera` mit FOV 25–35°, Abstand 30–40 m, Blick 30–40° von oben („Tele-Miniatur“). Alternativ `OrthographicCamera` für einen echten isometrischen Look. Tilt-Shift `r` ≈ 0.5 (Bildmitte) verstärkt den Miniatur-Effekt.
  - Scroll-Erzählung: Ein Kamerapfad (`CatmullRomCurve3`) wird an den Scroll-Fortschritt gebunden. Pro Abschnitt der Landingpage ein Fokus: Rasen → Wege/Terrasse → Teich → Bepflanzung/Hecken → Abendlicht. Die Tageszeit läuft mit (Abschnitt 5).
  - Palette harmonisch halten (Grün-Familie aus 3–4 Tönen, ein warmer Akzent für Blumen/Holz, Steingrau warm getönt). Das ist für den Award-Look wichtiger als Geometriedetail.
- Für dieses Projekt (Website-Demos für Garten- und Landschaftsbaubetriebe) ist der prozedurale Ansatz ohne Blender-Assets ein Vorteil: Farben (Corporate Colors) und Elemente (Teich ja/nein, Terrasse, Zaun) lassen sich per Config pro Betrieb variieren.

### Gaps
- Lusion, Active Theory und „Coastal World“ wurden nicht recherchiert (Zeitbudget). Für deren konkrete Rendering-Techniken gibt es hier keine Belege.
- Die Igloo-Case-Study liefert laut Suchsnippets keine Details zum Rendering-Ansatz (Volumen/Fluid).

---

## 8. Performance: Draw Calls, Instancing, DPR-Cap, adaptive Qualität, Culling, Pausieren, Präzision, GC

### Takeaway
Die größten Hebel sind: alles Wiederholte instanzieren oder mergen (Bruno Simon), DPR begrenzen (1,5–2), Vertex-Arbeit im Shader statt CPU-Updates, Halmzahl/Shadow-Map/Postprocessing per Qualitätsstufe skalieren und das Rendern pausieren, wenn der Canvas nicht sichtbar ist.

### Cited Findings
- Bruno Simon: Instancing für Bäume, Laub und Deko. Geometrien gemergt, versteckte Flächen entfernt. Frustum Culling nicht sichtbarer Bereiche. Mobil-Preset (ohne Wasser-Blur und DoF, kleinere Shadow Map). Texturen per ETC1S/UASTC, Modelle per Draco — [Awwwards Case Study](https://www.awwwards.com/brunos-portfolio-case-study.html) [belegt]
- al-ro halbiert auf Mobil die Instanzzahl auf ein Zehntel (100 000 → 10 000) und verkleinert die Patchfläche (215 → 60). Die Shader nutzen `precision mediump float` — [grass.js](https://al-ro.github.io/projects/grass/grass.js) [belegt]
- three.js-Forum: Mit dem rohen `window.devicePixelRatio` lief eine einfache Szene auf iOS bei etwa 40 fps; empfohlen wird ein Cap via `Math.min(window.devicePixelRatio, 2)` — [discourse](https://discourse.threejs.org/t/low-fps-on-ios-mobile-with-pixel-ration-set-as-window-devicepixelratio/4963), [Zusammenfassung salivity](https://salivity.github.io/three.js/article/three-js-mobile-performance-limit-device-pixel-ratio) [belegt über Suchsnippets]
- three.js-Forum „Changing pixelRatio based on FPS“: FPS im Render-Loop messen und den Pixel Ratio bei < 30 fps senken (auf die Hälfte bzw. 0,8) — [discourse](https://discourse.threejs.org/t/changing-pixelratio-based-on-fps-good-or-bad-idea/34563) [belegt über Suchsnippet]
- manthrax: Etwa 3 Mio. Dreiecke als Budget-Sweet-Spot. Overdraw durch Front-to-Back-Sortierung senken. Bottlenecks können Füllrate, Geometrie oder Draw Calls sein, je nach Hardware — [discourse](https://discourse.threejs.org/t/performance-optimizing-3m-instanced-grass-in-three-js/81286) [belegt]
- boona13: Fernes LOD-Mesh ohne Schattenwurf. ~30 k Büschel in < 1 ms auf einem M-Mac — [README](https://github.com/boona13/threejs-grass-water-shaders) [belegt]

### Inferences
- **Rezept Performance-Gerüst** [Vermutung, Standardpraxis]:
  ```js
  const isMobile = matchMedia('(pointer: coarse)').matches || navigator.hardwareConcurrency <= 4;
  const Q = isMobile
    ? { dpr: Math.min(devicePixelRatio, 1.5), blades: 20000, shadow: 1024, post: false, aa: false }
    : { dpr: Math.min(devicePixelRatio, 2),   blades: 80000, shadow: 2048, post: true,  aa: true };
  renderer.setPixelRatio(Q.dpr);
  // Adaptive Qualität: gleitender Mittelwert der Frametime über 60 Frames
  // > 20 ms für 2 s → DPR -0.25 (min 1.0), danach instancedMesh.count reduzieren (kein Neuaufbau nötig!)
  // < 12 ms für 5 s → vorsichtig wieder hoch (Hysterese, sonst Pumpen)
  ```
  `InstancedMesh.count` lässt sich zur Laufzeit senken. Wenn die Instanzen vorher zufällig gemischt wurden, dünnt das gleichmäßig aus statt flächig.
- **Pausieren**: `IntersectionObserver` auf den Canvas sowie `document.visibilitychange`. Bei unsichtbarem Canvas `renderer.setAnimationLoop(null)`. Bei `prefers-reduced-motion` Wind und Kamerafahrt stark reduzieren bzw. ein statisches Standbild rendern.
- **GC vermeiden**: Vector3/Matrix4/Color-Objekte einmal anlegen und wiederverwenden. Keine `new` im Render-Loop. Uniform-Objekte nicht neu erzeugen. Alle Shader **vor** dem ersten sichtbaren Frame kompilieren (`renderer.compile(scene, camera)` bzw. `compileAsync`), sonst ruckelt es beim ersten Scroll.
- **Draw-Call-Budget** für die Gartenszene: Boden 1, Gras 1–2, Blumen 2, Bäume 2–4 (Stämme + Laub, instanziert), Hecken 1–2, Steine/Platten 1, Teich 1, Himmel 1, Kontaktschatten 1 → **unter 20 Draw Calls** plus der Shadow-Pass (nur Caster: Bäume, Hecken, Steine; kein Gras).
- **Präzision**: Gras- und Laubshader auf `mediump` (wie al-ro). Für Positionen bzw. Welt-Noise bei großen Koordinaten `highp` im Vertex-Shader belassen (auf Mobil kann `mediump`-Noise sonst flimmern).
- **Self-Hosting**: three.js als ES-Modul lokal bündeln (Vite), keine CDN-Abhängigkeit. Alle Texturen prozedural (Canvas/DataTexture) erzeugen → keine Asset-Downloads, kleiner initialer Payload. Simplex-Noise als eigene Funktion, damit keine Fremdabhängigkeit nötig ist.

### Gaps
- Kein offizielles three.js-Manual-Zitat zu DPR-Caps gelesen; die Belege stammen aus Forum und Community-Guides.
- Keine belegten Geräte-Benchmarks (z. B. Pixel 6a, iPhone 12) für eine vergleichbare Gartenszene. Muss mit `stats.js`/`renderer.info` am Gerät gemessen werden.
- Codrops „Building Efficient Three.js Scenes“ ([Link](https://tympanus.net/codrops/?p=86572)) war gesperrt (403) und ist nicht ausgewertet.
