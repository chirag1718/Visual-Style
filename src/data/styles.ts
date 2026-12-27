import type { VisualStyle } from '../types';

/**
 * Visual animation styles for reels & shorts — looks that can be built with code
 * (three.js, GSAP, canvas, HTML/CSS) or an AI coding agent, with no footage.
 *
 * Add yours: one SVG/PNG in public/images/styles/ + one entry here.
 */
export const styles: VisualStyle[] = [
  {
    id: 'ps2-game',
    name: 'PS2 Game Scene',
    description:
      'PlayStation-2-era 3D game scene with a radar, wanted stars, and a MISSION PASSED banner. Nostalgic low-res lighting and chunky characters.',
    tags: ['3d', 'game', 'retro', 'code-rendered'],
    image: '/images/styles/ps2-game.svg',
    recipe: '/ps2 grandma outruns the cops\nBuilt in three.js: radar HUD, wanted stars, MISSION PASSED overlay, 1080×1920 at 30 fps.',
  },
  {
    id: 'sims-life-sim',
    name: 'Sims Life-Sim',
    description:
      '2004 life-sim look: cut-away house, floating crystal above the character, and need bars. Ideal for exaggerated everyday stories.',
    tags: ['3d', 'game', 'storytelling', 'code-rendered'],
    image: '/images/styles/sims-life-sim.svg',
    recipe: '/sims my Sim tries to make toast\nCut-away room, floating crystal, need bars; characters and furniture assembled from a parts kit.',
  },
  {
    id: 'roblox-blocky',
    name: 'Roblox Blocky World',
    description:
      'Blocky game-world story with simple characters and one-word captions. Instantly readable and meme-friendly vertical storytelling.',
    tags: ['3d', 'game', 'captions', 'code-rendered'],
    image: '/images/styles/roblox-blocky.svg',
    recipe: '/roblox the floor is lava, at school\nBlocky kit-of-parts characters, flat bright palette, one-word captions on the beat.',
  },
  {
    id: 'anthropic-launch',
    name: 'Locked-Horizon Launch Film',
    description:
      'A quiet launch film built on one locked horizon while whole worlds cut around it. Restrained typography and cinematic stillness.',
    tags: ['cinematic', 'minimal', 'brand', 'code-rendered'],
    image: '/images/styles/anthropic-launch.svg',
    recipe: '/anthropic every horizon humans have crossed\nOne fixed horizon line; whole worlds cut around it while typography stays calm.',
  },
  {
    id: 'vox-paper-collage',
    name: 'Vox Paper Cutout',
    description:
      'Vox-style paper-cutout explainer with a pop-up map, red yarn connections, and highlighter marks. Great for “why” and “how” stories grounded in real places.',
    tags: ['2d', 'paper-cutout', 'collage', 'explainer'],
    image: '/images/styles/vox-paper-collage.svg',
    recipe: '/vox why planes avoid Tibet\nPop-up map, red yarn, highlighter; coastlines from Natural Earth (public domain).',
  },
  {
    id: 'low-poly-ps1',
    name: 'Low-Poly PS1',
    description:
      'PS1-era 3D with chunky pixels, wobbly vertices, and dithered textures. Emotional stories with a hand-made, nostalgic feel.',
    tags: ['3d', 'retro', 'storytelling', 'code-rendered'],
    image: '/images/styles/low-poly-ps1.svg',
    recipe: '/low-poly the dog who waited at the station for 10 years\nLow vertex count, nearest-neighbour texture sampling, subtle vertex wobble.',
  },
  {
    id: 'minecraft-voxel',
    name: 'Voxel Block Build',
    description:
      'A voxel world that assembles itself block by block. Satisfying for builds, reveals, and world-building shorts.',
    tags: ['3d', 'voxel', 'satisfying', 'code-rendered'],
    image: '/images/styles/minecraft-voxel.svg',
    recipe: '/minecraft build a tiny cottage block by block\nPlace cubes in build order with short ease-out hops and a soft camera orbit.',
  },
  {
    id: 'cartoon-3d-explainer',
    name: '3D Cartoon Explainer',
    description:
      'A 3D cartoon “what if” explainer timed to your voiceover: slow-motion impacts, sparks, force ripples, and word-by-word captions.',
    tags: ['3d', 'explainer', 'voiceover', 'code-rendered'],
    image: '/images/styles/cartoon-3d-explainer.svg',
    recipe: '/zach-3d-films could ancient armour stop an arrow?\nNeeds voice + word timings (Kokoro + Parakeet locally); slow-mo impacts and ripples.',
  },
  {
    id: 'kurzgesagt-space',
    name: 'Flat-Vector Space',
    description:
      'Flat-vector space illustration with glowing planets, bold silhouettes, and clean label tags. Built for science and scale explanations.',
    tags: ['2d', 'vector', 'science', 'code-rendered'],
    image: '/images/styles/kurzgesagt-space.svg',
    recipe: '/kurzgesagt do all the planets fit between Earth and the Moon?\nFlat layered shapes, soft radial glows, crisp label tags and dotted measurement lines.',
  },
  {
    id: 'dan-koe-line-art',
    name: 'Line Art Growth',
    description:
      'Black-and-white line art where a single dot grows into a branching tree. Quiet, philosophical, and highly shareable.',
    tags: ['2d', 'line-art', 'minimal', 'code-rendered'],
    image: '/images/styles/dan-koe-line-art.svg',
    recipe: '/dan-koe one choice, then the next\nOne dot → a hand-drawn branching line that grows stroke by stroke.',
  },
  {
    id: 'stick-figure-explainer',
    name: 'Stick-Figure Explainer',
    description:
      'Bright cartoon world with stick people, big expressive faces, whip transitions, and 1–2 word captions. Music and SFX are made in code too.',
    tags: ['2d', 'explainer', 'voiceover', 'code-rendered'],
    image: '/images/styles/stick-figure-explainer.svg',
    recipe: '/stick-figure why did pirates wear eye patches?\nScript + voiceover + word-timed captions + code-generated music and SFX.',
  },
  {
    id: 'map-route-3d',
    name: '3D Map Route',
    description:
      'Clean white 3D city with parks and a river. The route draws itself as the camera rides along, the pin drops with a bounce, and an ETA counts down.',
    tags: ['3d', 'map', 'data', 'code-rendered'],
    image: '/images/styles/map-route-3d.svg',
    recipe: '/map-route Home to the gym, 2.8 km\nRoute draws itself, bouncing destination pin, ETA card counting down to “Arrived”.',
  },
  {
    id: 'exploded-breakdown',
    name: '3D Exploded Breakdown',
    description:
      'A phone floats on a dark backdrop and separates layer by layer — glass, screen, frame, board, battery, back — each with a leader line and label.',
    tags: ['3d', 'data', 'product', 'code-rendered'],
    image: '/images/styles/exploded-breakdown.svg',
    recipe: '/breakdown My phone, every part labelled\nExplode layers along one axis; add leader lines, labels and a lock-screen time.',
  },
  {
    id: 'minimal-line-graph',
    name: 'Minimal Line Graph',
    description:
      'One smooth line draws itself and one big number counts up with its tip. Black on white or white on black, with nothing else on it.',
    tags: ['2d', 'data', 'minimal', 'code-rendered'],
    image: '/images/styles/minimal-line-graph.svg',
    recipe: '/graph 0 to 100K followers in 9 months\nUse only the numbers you provide — no invented data, no callouts, no growth chips.',
  },
  {
    id: 'minimalistic-steps',
    name: 'Minimalistic Steps',
    description:
      'Pure black, hairline white outlines, a few rising steps, and one moving dot. Quiet lowercase lines on top for ideas about habits and compounding.',
    tags: ['2d', 'minimal', 'explainer', 'code-rendered'],
    image: '/images/styles/minimalistic-steps.svg',
    recipe: '/minimalistic-graphics Every step feels small until you look back\n3–7 steps, one dot that hops up them, an orbit that draws at the top.',
  },
  {
    id: 'kinetic-typography',
    name: 'Kinetic Typography',
    description:
      'Beat-synced words that scale, slam, and rearrange across the frame. A staple for hooks, punchlines, and text-led code animations.',
    tags: ['2d', 'text', 'motion', 'code-rendered'],
    image: '/images/styles/kinetic-typography.svg',
    recipe: 'Animate word-by-word on the beat: snap in on stressed words, hold 0.4–0.8 s per phrase, keep the lower UI safe area clear.',
  },
  {
    id: 'logo-reveal',
    name: 'Logo Reveal',
    description:
      'A brand mark draws itself, snaps together from simple shapes, or emerges from a mask. Clean motion for intros and brand moments.',
    tags: ['2d', 'brand', 'motion', 'code-rendered'],
    image: '/images/styles/logo-reveal.svg',
    recipe: 'Draw the mark on with stroke-dashoffset or assemble from primitives; settle with a short overshoot ease (e.g. GSAP back.out).',
  },
  {
    id: 'odometer-counter',
    name: 'Odometer Counter',
    description:
      'Rolling digit reels that spin up to a final number. Makes stats, milestones, and prices feel tactile and satisfying.',
    tags: ['2d', 'data', 'motion', 'code-rendered'],
    image: '/images/styles/odometer-counter.svg',
    recipe: 'Render each digit as a vertical 0–9 strip and translate Y with staggered easing; land exactly on the final digits.',
  },
  {
    id: 'prompt-bar-typewriter',
    name: 'Prompt Bar / Typewriter',
    description:
      'A search or prompt bar types itself, sends, and replies. A recognisable UI storytelling device for AI, tools, and “what if” hooks.',
    tags: ['2d', 'ui', 'text', 'code-rendered'],
    image: '/images/styles/prompt-bar-typewriter.svg',
    recipe: 'Type characters with a blinking caret, trigger a send pulse, then reveal the response card on the next beat.',
  },
  {
    id: 'comment-thread',
    name: 'Comment Thread / UI Cards',
    description:
      'Animated comment or chat cards sliding in one by one, with highlights and reactions. Great for social proof and dialogue hooks.',
    tags: ['2d', 'ui', 'storytelling', 'code-rendered'],
    image: '/images/styles/comment-thread.svg',
    recipe: 'Stagger card entrances with slight y-offset + opacity, highlight the key comment, keep text inside the Instagram safe area.',
  },
  {
    id: 'isometric-explainer',
    name: 'Isometric Explainer',
    description:
      '2.5D isometric diagrams where rooms, machines, or workflows assemble piece by piece. Visually dense and clear without any footage.',
    tags: ['2d', 'isometric', 'explainer', 'code-rendered'],
    image: '/images/styles/isometric-explainer.svg',
    recipe: 'Use a fixed 30° isometric projection; reveal parts in logical build order with short ease-out moves and subtle drop shadows.',
  },
  {
    id: 'chalkboard',
    name: 'Chalkboard Sketch',
    description:
      'Dusty coloured chalk on a green-black board in a wooden frame. Numbers, arrows, and hand-lettered headings build up like a live lesson.',
    tags: ['2d', 'board', 'explainer', 'hand-drawn'],
    image: '/images/styles/chalkboard.svg',
    recipe: 'Green-black slate (#1E3A32) + wood frame; layer chalk strokes with a soft dust halo and slight opacity variation. Draw strokes in teaching order, 12fps stepping.',
  },
  {
    id: 'notepad-doodle',
    name: 'Notepad Doodle',
    description:
      'Blue and red ballpoint doodles on lined, spiral-bound notebook paper. Casual, confessional, and great for listicle or "note to self" stories.',
    tags: ['2d', 'doodle', 'hand-drawn', 'paper'],
    image: '/images/styles/notepad-doodle.svg',
    recipe: 'Off-white paper with pale blue ruled lines and a red margin; two pen colours only. Animate as quick pen strokes following the text order, with tiny overshoots.',
  },
  {
    id: 'blueprint',
    name: 'Technical Blueprint',
    description:
      'White technical linework on blueprint blue with a grid, dimension arrows, and a title block. Makes ordinary objects feel engineered and precise.',
    tags: ['2d', 'blueprint', 'diagram', 'technical'],
    image: '/images/styles/blueprint.svg',
    recipe: 'Blue field (#16467A), 20px hairline grid, white 1?2px construction lines. Reveal outlines first, then dimensions and title block last; no fill colours.',
  },
  {
    id: 'watercolor-wash',
    name: 'Watercolour Wash',
    description:
      'Soft wet-edged washes and pigment blooms on textured paper. Quiet, painterly, and ideal for emotional or literary voiceovers.',
    tags: ['2d', 'painting', 'hand-drawn', 'paper'],
    image: '/images/styles/watercolor-wash.svg',
    recipe: 'Lay a light pencil under-drawing, then bleed 3?5 transparent colour washes from light to dark. Add irregular wet edges and grain; hold each bloom 0.8?1.2 s.',
  },
  {
    id: 'crayon-book',
    name: 'Crayon Book',
    description:
      'Waxy crayon strokes on warm paper with a child\'s colouring-book charm. Playful and tactile for bright, simple stories.',
    tags: ['2d', 'crayon', 'hand-drawn', 'craft'],
    image: '/images/styles/crayon-book.svg',
    recipe: 'Warm cream paper; fill shapes with short parallel crayon strokes at slight angles, leaving speckled paper showing through. Snap between complete colour-in beats.',
  },
  {
    id: 'cel-line-boil',
    name: 'Cel Line Boil',
    description:
      'Classic frame-by-frame cartoon look: ink outlines that jitter (boil) every few frames, with flat colour fills and bold poses.',
    tags: ['2d', 'cartoon', 'hand-drawn', 'retro'],
    image: '/images/styles/cel-line-boil.svg',
    recipe: 'Flat colour fills inside locked ink outlines; regenerate a ?1.5px outline wobble at 8fps while holds stay still. Cut on strong poses, no smooth tweening.',
  },
  {
    id: 'cutout-collage',
    name: 'Cut-Out Collage',
    description:
      'Torn-edge paper shapes with soft drop shadows, shifted like puppets on a tabletop. Handmade, dimensional, and playful.',
    tags: ['2d', 'paper-cutout', 'collage', 'craft'],
    image: '/images/styles/cutout-collage.svg',
    recipe: 'Give every piece a rough torn-edge path, 4?8px offset shadow, and slight paper grain. Move pieces in short stepping shifts (8?12fps) instead of glides.',
  },
  {
    id: 'red-papercut',
    name: 'Red Papercut',
    description:
      'Intricate red cut paper with lacy symmetrical patterns on a warm background. Strong graphic contrast for folklore, history, and festival stories.',
    tags: ['2d', 'paper-cutout', 'craft', 'ornamental'],
    image: '/images/styles/red-papercut.svg',
    recipe: 'Single red ink on warm cream; mirror half a silhouette to make symmetrical lace cut-outs. Animate by unfolding or sliding layers, with a crisp shadow beneath.',
  },
  {
    id: 'paper-popup',
    name: 'Paper Pop-Up Book',
    description:
      'A pop-up page where layered card stands up along folds and casts real shadows. A delightful reveal device for "opening a world" hooks.',
    tags: ['2d', 'paper-cutout', '3d-look', 'craft'],
    image: '/images/styles/paper-popup.svg',
    recipe: 'Draw a flat open book, then hinge card layers along fold lines from 0? to 90? with matching shadow growth. Snap open in 0.4 s with a short paper rustle.',
  },
  {
    id: 'shadow-puppet',
    name: 'Shadow Puppetry',
    description:
      'Black cut-out puppets with pierced holes on thin rods, lit from behind a glowing screen. Dramatic silhouette storytelling with almost no colour.',
    tags: ['2d', 'silhouette', 'craft', 'storytelling'],
    image: '/images/styles/shadow-puppet.svg',
    recipe: 'Amber backlit screen with vignette; pure black silhouettes pierced with small cut-outs for eyes and patterns. Move puppets on visible rods with slight swing.',
  },
  {
    id: 'woodcut-print',
    name: 'Woodcut Print',
    description:
      'Black-and-white relief print with gouged lines and rough edges. Heavy, graphic, and rooted in old book illustrations.',
    tags: ['2d', 'print', 'monochrome', 'craft'],
    image: '/images/styles/woodcut-print.svg',
    recipe: 'Two colours only (ink + paper); carve white gouge marks out of solid black shapes. Cut between finished impressions with a tiny registration jitter.',
  },
  {
    id: 'ukiyo-e-woodblock',
    name: 'Ukiyo-e Woodblock',
    description:
      'Flat colour blocks, bold ink outlines, stylised clouds, and blossom motifs inspired by Japanese woodblock prints.',
    tags: ['2d', 'print', 'illustration', 'retro'],
    image: '/images/styles/ukiyo-e-woodblock.svg',
    recipe: 'Limited muted palette (indigo, vermilion, cream), flat fills with thin key-block outlines; layered cloud bands and tiny grain. Pan slowly across the print.',
  },
  {
    id: 'stained-glass',
    name: 'Stained Glass',
    description:
      'Jewel-toned glass panes separated by black lead lines inside an arched window. Light shifts through the panes like a slow Holy-minute glow.',
    tags: ['2d', 'illustration', 'ornamental', 'light'],
    image: '/images/styles/stained-glass.svg',
    recipe: 'Build a lead-line lattice of polygons, fill with 4?6 saturated translucent tones, and sweep a soft light gradient across the window over the shot.',
  },
  {
    id: 'silent-film',
    name: 'Silent Film',
    description:
      'Black-and-white 1920s cinema with heavy grain, flicker, vertical scratches, iris vignettes, and a cream intertitle card.',
    tags: ['2d', 'retro', 'film', 'monochrome'],
    image: '/images/styles/silent-film.svg',
    recipe: 'Monochrome + sepia tint, 18fps gate weave, seeded film grain and 1?2 vertical scratches. Separate scenes with an iris wipe and a centred serif intertitle.',
  },
  {
    id: 'pixel-art-rpg',
    name: 'Pixel Art RPG',
    description:
      'Chunky pixel sprites, stepped motion, and a game dialogue box in a cosy 16-bit room. Instant nostalgia for story and explainer reels.',
    tags: ['2d', 'pixel-art', 'game', 'retro'],
    image: '/images/styles/pixel-art-rpg.svg',
    recipe: 'Lock to a low-res grid (e.g. 180?320 upscaled 6? nearest-neighbour); move sprites in whole pixels at 8fps, with a blinking dialogue cursor and 4-note chiptune SFX.',
  },
  {
    id: 'claymation',
    name: 'Claymation',
    description:
      'Lumpy plasticine shapes with visible fingerprints, posed like stop-motion. Warm, handmade, and subtly funny.',
    tags: ['3d-look', 'stop-motion', 'craft', 'storytelling'],
    image: '/images/styles/claymation.svg',
    recipe: 'Rounded irregular forms with matte shading and subtle fingerprint bump texture; animate at 12fps on twos with small hand-made position offsets per frame.',
  },
  {
    id: 'hologram-hud',
    name: 'Hologram HUD',
    description:
      'Cyan sci-fi wireframes, floating readouts, scan lines, and a fill gauge. Turns any object or statistic into a futuristic interface.',
    tags: ['2d', 'hud', 'sci-fi', 'data'],
    image: '/images/styles/hologram-hud.svg',
    recipe: 'Cyan (#4DF7FF) wireframe over near-black, faint horizontal scan bands, monospace labels with flicker. Reveal data with a vertical scan wipe, never a fade.',
  },
  {
    id: 'sticker-explainer',
    name: 'Sticker Explainer',
    description:
      'Die-cut stickers with thick white borders that pop in one after another, paired with bold word stickers. Energetic and meme-ready.',
    tags: ['2d', 'sticker', 'explainer', 'motion'],
    image: '/images/styles/sticker-explainer.svg',
    recipe: 'Give each element a 6?10px white die-cut outline and a hard drop shadow; pop stickers in with a short back.out overshoot and a 3-frame stagger.',
  },
  {
    id: 'liquid-motion',
    name: 'Liquid Motion',
    description:
      'Smooth, glossy shapes that stretch, squash, and settle like liquid. Pure tactile motion for hooks, transitions, and abstract explainers.',
    tags: ['2d', 'abstract', 'motion', 'shape'],
    image: '/images/styles/liquid-motion.svg',
    recipe: 'Use metaballs or bezier blobs with glossy specular highlights; stretch along the direction of travel, then settle with a damped spring (no random particle bursts).',
  },
  {
    id: 'risograph-print',
    name: 'Risograph Print',
    description:
      'Two spot inks printed on warm uncoated paper with deliberate 2?4px misregistration and grain. Editorial, indie, and instantly recognisable.',
    tags: ['2d', 'print', 'graphic', 'texture'],
    image: '/images/styles/risograph-print.svg',
    recipe: 'Pick exactly two spot inks (e.g. fluorescent pink + blue) on cream #F5F2EA; offset layers by 3px, multiply-blend them, and add seeded paper grain.',
  },
  {
    id: 'crt-ascii-terminal',
    name: 'CRT ASCII Terminal',
    description:
      'Green phosphor monospace text on a curved CRT screen with scanlines, cursor blink, and typed command bursts. Hacker and retro-tech storytelling.',
    tags: ['2d', 'retro', 'ui', 'monochrome'],
    image: '/images/styles/crt-ascii-terminal.svg',
    recipe: 'Dark green-black screen, phosphor green #4AF626 text, scanline overlay and slight barrel vignette. Type commands character-by-character with a blinking block cursor.',
  },
  {
    id: 'newsreel-sepia',
    name: 'Sepia Newsreel',
    description:
      '1940s newsreel with sepia tone, a slanted headline banner, lower-third chyron, and scratched celluloid. Great for "history of?" hooks.',
    tags: ['2d', 'retro', 'film', 'documentary'],
    image: '/images/styles/newsreel-sepia.svg',
    recipe: 'Sepia grade with heavy grain and dust specks; slam a slanted uppercase headline band on the beat, then hold a typewriter chyron at the lower third.',
  },
  {
    id: 'swiss-motion',
    name: 'Swiss Grid Motion',
    description:
      'Strict grid, oversized grotesk type, generous white space, and one signal red accent. Precision motion design for ideas, data, and brand stories.',
    tags: ['2d', 'typography', 'minimal', 'graphic'],
    image: '/images/styles/swiss-motion.svg',
    recipe: '12-column grid, neutral black on off-white, one red accent used once per shot. Animate type sliding along grid lines on hard cuts (cubic-bezier(.7,0,.2,1)).',
  },
  {
    id: 'neon-tubes',
    name: 'Neon Tubes',
    description:
      'Pictures bent from glowing glass tubes against a dark wall, with bloom light spilling onto the background. Bold, nocturnal, and magnetic.',
    tags: ['2d', 'light', 'neon', 'motion'],
    image: '/images/styles/neon-tubes.svg',
    recipe: 'Draw each shape as a rounded single-stroke path with a bright core and two blurred outer glow passes; flicker one tube on the beat and animate stroke-dashoffset.',
  },
  {
    id: 'tilt-shift-miniature',
    name: 'Tilt-Shift Town',
    description:
      'A model-town look with shallow top-and-bottom blur, tiny toy buildings, and saturated daylight. Makes real places feel miniature and curious.',
    tags: ['3d-look', 'miniature', 'cinematic', 'data'],
    image: '/images/styles/tilt-shift-miniature.svg',
    recipe: 'Slight top-down camera angle, vivid toy-like palette, strong horizontal blur bands above and below a sharp focal strip; add subtle stop-motion cadence.',
  },
  {
    id: 'halftone-beat',
    name: 'Halftone Beat',
    description:
      'Hard cuts between black and cream, one red accent, halftone-dot drawings, and one huge word slammed in on every beat. Moody editorial punch.',
    tags: ['2d', 'halftone', 'print', 'typography'],
    image: '/images/styles/halftone-beat.svg',
    recipe: 'Black/cream/red only; render drawings through a halftone dot screen; cut on the beat (no dissolves) and slam one giant condensed word per shot.',
  },
  {
    id: 'glow-ui',
    name: 'Electric Glow UI',
    description:
      'Pure black and one electric blue that glows: stamping cards, lighting skylines, and captions typed to the voice. Sleek tech-launch energy.',
    tags: ['2d', 'ui', 'neon', 'motion'],
    image: '/images/styles/glow-ui.svg',
    recipe: 'Black #050505 + one electric blue with layered blur glow; stamp cards with an overshoot settle and type captions in sync with word timings.',
  },
  {
    id: 'prism-glass-neon',
    name: 'Glass Neon Prism',
    description:
      'A synthwave night with one glowing glass object per beat, word-by-word headlines, and a caption pill tracking the voice.',
    tags: ['2d', 'glass', 'neon', 'explainer'],
    image: '/images/styles/prism-glass-neon.svg',
    recipe: 'Deep indigo-to-magenta night gradient, translucent beveled glass shapes with rim highlights, one object revealed per beat; fill headline words one at a time.',
  },
  {
    id: 'paper-diorama',
    name: 'Paper Diorama',
    description:
      'A papercraft 3D TV set: flat paper characters, fold-out sets, studio lights that switch on, and paper word tags. Charming miniature theatre.',
    tags: ['2d', 'paper-cutout', '3d-look', 'craft'],
    image: '/images/styles/paper-diorama.svg',
    recipe: 'Layer flat paper planes at different z-depths with hard cast shadows; hang word tags from thin strings and pop studio lamps on one by one.',
  },
  {
    id: 'terracotta-ui',
    name: 'Terracotta UI',
    description:
      'Warm paper and terracotta motion graphics: headlines slotting in word by word, app cards, rubber stamps, and a dark starfield act.',
    tags: ['2d', 'ui', 'editorial', 'motion'],
    image: '/images/styles/terracotta-ui.svg',
    recipe: 'Warm paper #F3E7D8, terracotta #C85A38, charcoal ink; slot each headline word into a masked track, stamp badges with a 2-frame impact jolt.',
  },
];
