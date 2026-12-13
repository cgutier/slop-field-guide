# Slop Field Guide: AI slop lexicon

46 patterns that make AI-made work read as slop, grouped by where they show up.
Each entry gives the tell, how to spot it, why it reads as slop, and what to do instead.

Use it to review an artifact (find every instance of each pattern) or as constraints
while making one (avoid every pattern, without swapping one for another).

## Contents

- **Type**: Instrument Serif, Inter by default, Excessive italics, Negative kerning, Excessive mono fonts, ALL CAPS subtitles
- **Labels & ornaments**: Eyebrows, Announcement pill, Tags & pills, Section numbering, Code breadcrumbs, Interpuncts, Arrows on every button, Sparkle icons, Emoji bullets, Pulsing green dots
- **Boxes, lines & density**: Three icon cards in a row, Containers with borders, Overusing dividers, Colored left borders, Fingernail cards, Squircles, Over-the-top detailed UI, Overly detailed diagrams
- **Color, light & texture**: Gradient backgrounds, Cream backgrounds, Light with no source, Glassmorphism blur, Color shades & opacities, Dithering, ASCII images
- **Motion**: Fade-up on scroll, Scroll parallax for its own sake, Animated gradient borders
- **Voice & claims**: Hype-verb copy, Not just X, it's Y, The word "real", The word "quiet", Made-up stats, Verbose, redundant text, Slogan-stuffed login screens
- **Interface copy**: Context leakage, Database-speak labels, Hint that repeats the button, Instruction as disabled button label, Periods in titles

## Type

Typefaces, case, tracking and slant picked on autopilot.

### Instrument Serif

`instrument-serif` | Web design

- **The tell:** Headlines set in Instrument Serif (or a near-identical high-contrast contemporary serif) as the default 'tasteful' AI typeface — often paired with one italicized brand word.
- **How to spot it:** Large, sharp serif headings with thin hairlines and thick stems, typically on a near-white field: “Be in the meeting. Quill takes the notes.” The italicized product name (Quill) in a second color is a frequent companion. If you can name the font from across the room as Instrument Serif, you are looking at the prior.
- **Why it reads as slop:** Instrument Serif became a default model type choice for 'premium editorial SaaS' in the mid-2020s. Using it without deciding on type is template residue: the page inherits a trendy font instead of a type system that belongs to the product.
- **Instead:** Pick a typeface because it fits the product, then use it consistently. If a contemporary serif is right, commit to a full pairing and sizes — not one fashionable face dropped onto every hero.

### Inter by default

`inter-by-default` | Web design

- **The tell:** Inter as the unexamined typeface for every interface, part of the statistical average of generic Tailwind, Dribbble and tutorial pages.
- **How to spot it:** Check whether Inter was chosen or just arrived. The gist names "Inter font" in one list with purple gradients, rounded cards and 3-column feature grids, as what an unconstrained model converges on. It gives no further tell, so treat Inter as one signal among several and not a verdict.
- **Why it reads as slop:** Per the gist, unconstrained models converge on the statistical mean of the 2019 to 2024 template web, so the default type is the default for everyone.
- **Instead:** Choose type from the product's medium and brand. If Inter fits, use it on purpose and set it with care (scale, weight, tracking).

### Excessive italics

`excessive-italics` | Web design, Text, UI copy

- **The tell:** A headline that swaps one or two words into a dramatically sloped italic or script-like italic so the line feels 'editorial' — contrast for its own sake.
- **How to spot it:** A serif headline like “Small studio. Wide-open thinking.” where Wide-open suddenly becomes a display italic, often underlined or in a second color. The italic word is rarely a citation or title; it is the emotional word (open, everyday, shaped, move).
- **Why it reads as slop:** This is a cargo-cult magazine move. Models have seen countless 'one italicized word = taste' heroes, so they reach for it as a personality shortcut instead of writing a sentence that already has emphasis.
- **Instead:** Set the headline in one coherent voice. Emphasize with wording, weight, or a single intentional contrast — not a costume change mid-phrase on the sentimental word.

### Negative kerning

`negative-kerning` | Web design

- **The tell:** Display type tracked so tightly that letterforms nearly collide, especially in huge all-caps sans lines meant to feel loud and expensive.
- **How to spot it:** Oversized condensed tracking on a line like “LET'S MAKE IT” stacked over a contrasting italic “move.” Counters and sidebearings look cramped; letters share edges. Tight tracking on display type is fine in print when optical; here it is uniformly squeezed.
- **Why it reads as slop:** Ultra-tight tracking is a learned 'impact' setting. Models copy poster-tight headlines from trendy studios without checking whether the letters still read, so the page looks aggressive rather than considered.
- **Instead:** Track display type by eye until the word is a word again. Tight can work at large sizes; colliding letters and optical holes do not.

### Excessive mono fonts

`excessive-mono-fonts` | Web design, UI copy, Code

- **The tell:** Marketing UI that leans on monospace and terminal chrome far beyond actual code — install lines, version pills, and code-rain backgrounds as the page's personality.
- **How to spot it:** A product hero (“An engineer that lives in your terminal”) dressed with a version badge, a $ curl … | sh install bar, tabby package names, and a faint code waterfall. Even when the headline itself is a sans, monospaced UI is doing the mood-setting.
- **Why it reads as slop:** For anything developer-adjacent, models reach for mono type and shell props. That prior turns every tooling landing page into the same terminal cosplay.
- **Instead:** Use monospace for code, tokens, and input that is actually typed. Let the rest of the page speak in the product's brand type so the code, when it appears, has contrast and meaning.

### ALL CAPS subtitles

`all-caps-subtitles` | Web design, UI copy, Text

- **The tell:** Small uppercase subtitles or eyebrows set entirely in caps — widely spaced, often with a bullet — above an otherwise mixed-case display headline.
- **How to spot it:** A cream hero: “SPECIALTY COFFEE. EVERYDAY MAGIC.” in tiny tracked caps above “A better kind of everyday.” The caps line functions as a subtitle and as another eyebrow. Watch for ALL CAPS category lines on lifestyle, studio, and CPG-style pages.
- **Why it reads as slop:** All-caps small type is a fashion-editorial default in training data. Models use it to fake luxury voice, which flattens tone and makes every brand sound like a perfume campaign.
- **Instead:** Write the supporting line in sentence case unless the system truly needs a utility label. Luxury is more convincing in word choice than in caps lock.

## Labels & ornaments

The small decorative furniture sprinkled around headlines, buttons and status lines.

### Eyebrows

`eyebrows` | Web design, UI copy

- **The tell:** A tiny, widely tracked, often all-caps label parked above a hero headline — the design-system name for that small preceding line.
- **How to spot it:** Above “Understanding the systems we build.” sits “INTERPRETABILITY RESEARCH LAB” in small caps with letter-spacing and sometimes a leading em dash. Same pattern: OVERLINE + giant headline. If every hero has a whisper label (SELECTED WORK, HOW I WORK, THE PLATFORM), you are seeing eyebrows as a reflex.
- **Why it reads as slop:** Eyebrows are a reliable 'this is a designed section' token in web templates. Models insert them to add hierarchy they have not actually earned.
- **Instead:** Use a small label when it orients (a category, a date, a product line). Drop it when it only restates the headline or fills space above type.

### Announcement pill

`announcement-pill` | Web design, UI copy

- **The tell:** A small pill above the hero headline announcing something "New" or a version number, usually ending in an arrow: "v2.4 parallel sub-agents are here →".
- **How to spot it:** Example: a mono-type pill with an orange "v2.4" chip and gray text "parallel sub-agents are here →" sitting above a large sans headline. Check whether the pill announces a release that has a changelog behind it, or is just there to sit above the headline.
- **Why it reads as slop:** It copies the launch-banner pattern from big product sites. On every landing page it claims perpetual newness and adds a second headline competing with the first.
- **Instead:** Announce a release only when there is one, and link it to the changelog or post. Otherwise remove the pill and let the headline lead.

### Tags & pills

`tags-pills` | Web design, UI copy

- **The tell:** Rows of small rounded-rectangle chips used as a default way to label services, capabilities, or categories — often in uppercase, outlined, and lined up under a blurb like a tag cloud.
- **How to spot it:** Look for lozenge-shaped outline buttons under body copy (NAMING, LOGO & SYSTEM, GUIDELINES; UX & STRUCTURE, VISUAL DESIGN, PROTOTYPING). They usually share identical radius, hairline borders, tight letter-spacing, and little hierarchical difference from one another. If every section of a marketing page grows a chip row, this is the tell.
- **Why it reads as slop:** Models treat pills as a cheap, recognizable 'designed' component: they show up constantly in SaaS and agency training data, so the model sprinkles tags whenever it needs to look organized without inventing a real information architecture.
- **Instead:** Name the actual offerings in plain text, a short list, or navigation that a person would use. If you keep chips, make them functional (filters, states) and few — not a decorative taxonomy under every paragraph.

### Section numbering

`section-numbering` | Web design, Slides/docs

- **The tell:** Stylized numerals — 01, 02 or i, ii, iii, iv — used as ornamental section markers whether or not the reader needs to count.
- **How to spot it:** A 'Four quiet rules' row of columns, each topped with a boxed roman numeral (i. ii. iii. iv.) in an accent color, then a title and blurb. Also watch for zero-padded 01 / 02 / 03 headlines. The numbers rarely support a sequence the user must follow; they brand the grid as a 'framework.'
- **Why it reads as slop:** Numbered pillars are a slide- and agency-site staple in training data. Models add them to make three or four equal cards feel like a methodology.
- **Instead:** Number steps when order matters (a procedure, a wizard). For a set of principles, let the titles carry the meaning and skip the decorative index.

### Code breadcrumbs

`code-breadcrumbs` | Web design, Code, UI copy

- **The tell:** Decorative code syntax used as a section kicker — especially a // comment sitting above a headline as if the page were a source file.
- **How to spot it:** Small monospace // data products (often in a mint or accent color) immediately above a large marketing line such as “Every sensor you need, one schema.” Variants include src/, file paths, or # headings used as eyebrows. The code is not runnable context; it is garnish.
- **Why it reads as slop:** Developer-tool marketing trained the model to signal 'built for engineers' with comment-syntax chrome. It is a costume: the comment does not navigate or document, it just cosplays a codebase.
- **Instead:** If the audience is technical, use real artifacts (a short snippet, a schema, an API name) that mean something. Otherwise write a normal section label in the page's type system.

### Interpuncts

`interpuncts` | Web design, Text, UI copy

- **The tell:** Middle dots (·) used as separators between short fragments, usually in a small gray line: "macOS · Linux · Windows · MIT licensed".
- **How to spot it:** Example: the line "macOS · Linux · Windows · MIT licensed" under a hero CTA. Look under hero buttons, in footers and in metadata rows for dot-separated fragments where a sentence or comma list would do.
- **Why it reads as slop:** Dot-separated fragments imitate a spec sheet or credibility strip without making any claim in a sentence. The line fills the space under a button and reads as filler once you see it on every page.
- **Instead:** Say the one fact that matters in a sentence ("Runs on macOS, Linux and Windows") or move compatibility to the install page. If a list of short items is needed, use commas or a real list.

### Arrows on every button

`arrows-on-every-button` | Web design, UI copy

- **The tell:** Primary and secondary buttons that each end in a directional glyph, → or ↗, whether or not the click goes anywhere that needs signaling.
- **How to spot it:** Example: a dark "Deploy your first agent ↗" button next to a light "Explore the SDK →" button (one common joke is "Claude →, GPT ↗"). Check whether every CTA in a hero carries an arrow, and whether ↗ appears on buttons that stay on the same site.
- **Why it reads as slop:** The arrow is free decoration that stands in for a clearer verb. When every button has one, it stops saying anything (next step vs. leaves the site) and just reads as a template.
- **Instead:** Let the label carry the action. Use ↗ only for links that actually leave the site and → only when it signals a real forward step; most buttons need neither.

### Sparkle icons

`sparkle-icons` | Web design, UI copy

- **The tell:** A sparkle glyph (✦) on buttons and badges as the generic "magic" marker, including on buttons that have nothing to do with AI.
- **How to spot it:** Example: a purple gradient "Start for free" button with a sparkle icon beside a "Watch interactive demo" button. Look for sparkles on sign-up, upgrade or plain navigation buttons, not just on a generate or assistant control.
- **Why it reads as slop:** Sparkles are the shorthand for "AI feature". On an ordinary action they carry no meaning, and they dilute the signal on the controls that really are AI.
- **Instead:** Drop the glyph from ordinary actions. Where a feature is generative, name it plainly and mark it consistently; use an icon that describes the action.

### Emoji bullets

`emoji-bullets` | Web design, UI copy, Text

- **The tell:** An emoji prefix on headers, nav links, buttons and bullet points as stand-in iconography: "🚀 Fast Performance", "✨ Smart Workflows", "💡 Pro Tip".
- **How to spot it:** Scan headings, nav items and feature lists for a leading emoji. The gist's examples are 🚀, ✨ and 💡, and its checklist adds 🔥 on buttons and headers. If removing the emoji loses nothing, it was decoration.
- **Why it reads as slop:** Per the gist, LLMs reach for emojis as a zero-dependency shorthand for iconography. They render differently per platform, clash with the type, and add color without clarity.
- **Instead:** Ban emojis in UI controls and headings. Where an action or nav item needs an icon, use one consistent single-weight set (the gist suggests Lucide, Phosphor or Heroicons) and only when it adds clarity.

### Pulsing green dots

`pulsing-green-dots` | Web design, UI copy

- **The tell:** A small green dot with a pulse ring beside a status line, so the page appears to be live and operational: "CONSTELLATION 48/48 NOMINAL".
- **How to spot it:** Example: a mono, all-caps status pill with a pulsing green dot reading "CONSTELLATION 48/48 NOMINAL" on a dark page. Look for a pulsing dot plus a status or count in a hero, nav or footer with no link to a real status page. The pulse is an animation, so confirm it in a browser, not a screenshot.
- **Why it reads as slop:** The dot is borrowed from dashboards and status pages. On a marketing page it fakes liveness and credibility, and the numbers behind it are usually decoration.
- **Instead:** Show a status only when it is real, timestamped and linked to its source. Otherwise leave it out and let the headline lead.

## Boxes, lines & density

How content gets fenced in, carded up, ruled off or crammed.

### Three icon cards in a row

`three-icon-cards-in-a-row` | Web design

- **The tell:** A row of three equal feature cards, each with a small icon, a short bold title and a one-to-two-line blurb.
- **How to spot it:** Example: three white cards titled "Declarative", "Fast" and "Cross-platform" ("One versioned file pins every tool, env var and service." / "Content-addressed cache and parallel startup. Warm starts in under a second." / "Native binaries for macOS, Linux and Windows. No daemon required."). Count the cards: if it is exactly three, equal width, one-word adjective titles, it is this.
- **Why it reads as slop:** It is the default answer to "show the features". Content gets cut to fit three slots, the titles are adjectives, and nothing is ranked, so the real differentiator reads the same as filler.
- **Instead:** Lead with the one thing that sets the product apart as a demo or screenshot, then list the rest at different scales. Use a plain list when the items really are equal.

### Containers with borders

`containers-with-borders` | Web design

- **The tell:** A grid of feature cards where every cell is drawn with a thin 1px border and a tight gutter, so the layout is a tray of boxes rather than content with room.
- **How to spot it:** A 2×2 set of cards (Durable execution, Sandboxed tools, Full-fidelity tracing, Evals in CI) outlined in hairline strokes, often with extra arrows in critiques pointing at the borders and gaps. Nested rounded rectangles around icons plus an outer rounded frame is a common stack.
- **Why it reads as slop:** Bordered cards are the model's default grouping primitive — leftover from component libraries and 'feature section' templates. Borders appear because the model needs to show modules, not because the content needs a fence.
- **Instead:** Group with background, spacing, or one shared surface. Borders earn their keep for true interactive targets or editable regions, not every feature blurb.

### Overusing dividers

`overusing-dividers` | Web design

- **The tell:** Hairline rules above and below every row or block until the page is a stack of shelves rather than a list.
- **How to spot it:** A project list (Tidepool, Ferry, Lumen Health under “Things I've shaped”) with a full-width horizontal line separating each item, plus extra rules at the ends — four lines for three rows. If removing the lines would not hurt scannability, they are decoration.
- **Why it reads as slop:** Dividers are an easy 'structure' token. Models add rules whenever items sit near each other, cargo-culting table and settings-panel chrome onto editorial lists.
- **Instead:** Separate with spacing, type hierarchy, or a single grouping device. Use rules when a break is semantically real — not as a default between every row.

### Colored left borders

`colored-left-borders` | Web design

- **The tell:** A quote or callout block marked only by a thin colored vertical rule on its left edge.
- **How to spot it:** Example: a dark brown card holding an italic serif quote ("Ember tastes our lots before they're even dried. They know which hillside each one came from.") with an orange left rule. Look for the same rule on notes, tips and testimonials across a page.
- **Why it reads as slop:** It is the docs-site blockquote or admonition style applied by default to any emphasis. The accent rule does the job of design decisions about hierarchy and type.
- **Instead:** Let type scale, spacing and position carry a pull quote. Keep rule-marked callouts for real notes or warnings, and vary the treatment by kind.

### Fingernail cards

`fingernail-cards` | Web design

- **The tell:** Cards with a curved notch or colored pill tab sticking out of the top edge, like a fingernail, usually holding a one-word label.
- **How to spot it:** Look for a small colored tab or half-pill attached to the top edge of each card, often reading ACTIVE, NEW or BETA. The gist names it "fingernail" cards and pairs it with card inception: cards nested inside cards inside a repeat(auto-fit, minmax(280px, 1fr)) grid.
- **Why it reads as slop:** Per the gist, models struggle with whitespace and hierarchy, so they add containers and ornaments instead of using type scale and margins. The tab adds a second label to a card that already has a title.
- **Instead:** Separate content with spacing, divider rules and type hierarchy. If a card needs a status, put it inside as text, and only for exceptional states.

### Squircles

`squircles` | Web design

- **The tell:** Tiles and icon wells with squircle corners — the continuous superellipse curve between a square and a circle — used as the default friendly-app shape.
- **How to spot it:** An onboarding grid (“What do you want to build?” / habit tiles like Drink water, Meditate, Read) where each card and icon plate uses the same super-rounded rectangle, often with a tinted fill and a circular checkbox. Corners look smoother than a standard CSS radius; the whole UI feels iOS-settings-adjacent.
- **Why it reads as slop:** Squircles are the mobile-OS 'premium control' shape. Generators copy that corner language onto web onboarding and feature grids because it photographs as polished, even when the product is not a consumer OS.
- **Instead:** Choose a corner radius that matches the brand and keep it consistent. Not every tile needs the iOS superellipse; sometimes a sharper rect or no container at all is clearer.

### Over-the-top detailed UI

`over-the-top-detailed-ui` | Web design

- **The tell:** A dashboard packed with every chart, KPI, sidebar item, and status chip the model can imagine — density as a stand-in for 'real product.'
- **How to spot it:** A dark-mode console (such as a crypto or fintech dashboard) with a left nav, four KPI cards, a large area chart, a donut breakdown, wallet rows, live badges, and search all visible at once. Nothing is secondary; every region competes. If a marketing shot of the product looks busier than the actual daily screen would need to be, this is it.
- **Why it reads as slop:** Models associate 'serious software' with maximal dashboards from fintech and analytics screenshots. They overfit to that prior and generate interfaces that perform complexity instead of supporting a task.
- **Instead:** Design around the job to be done: one primary view, a few supporting metrics, progressive disclosure. Detail belongs one click deeper, not all on the hero canvas.

### Overly detailed diagrams

`overly-detailed-diagrams` | Web design, Slides/docs

- **The tell:** Architecture diagrams so dense with boxes, dotted pipes, and tiny labels that they read as 'we have a system' rather than explaining one.
- **How to spot it:** A control-plane map with many named nodes (Gateway, Orchestrator, Agent Runtime, Memory & State, Policy Engine, Observability) plus side columns of triggers and external tools, all linked by curved dotted arrows. Type is small; every box has a subtitle list. If you cannot retell the story after a glance, the diagram is performing complexity.
- **Why it reads as slop:** Models have seen countless 'how it works' agency and infra diagrams. They generate impressive-looking graphs because detail photographs as authority, even when a simpler picture would teach more.
- **Instead:** Draw the few relationships the reader needs. Label at reading size. Split extra subsystems into a later diagram instead of one encyclopedic poster.

## Color, light & texture

Backgrounds, glows, washes and surface effects standing in for a point of view.

### Gradient backgrounds

`gradient-backgrounds` | Web design

- **The tell:** A smooth blue-to-purple (or similarly saturated mesh) wash behind a generic CTA card — the default 'modern SaaS' sky.
- **How to spot it:** A wide rounded banner, “Build your first form in minutes,” on a vivid indigo-to-violet gradient with white type and two pills (Get started free / Book a demo). No product photography; the gradient is the entire scene. Sibling variants: mesh blobs, aurora washes, purple glow behind a dashboard screenshot.
- **Why it reads as slop:** Indigo–purple gradients are one of the strongest visual priors in AI web design. They read as 'polished' in generated UI because so many templates and model samples use that palette, not because the product asked for it.
- **Instead:** Start from the brand's actual color. If you use a gradient, give it a reason (a material, a time of day, a product screenshot's light) and a palette that could not be swapped onto any other startup.

### Cream backgrounds

`cream-backgrounds` | Web design

- **The tell:** A warm off-white or cream page ground, often #F4F1EA, paired with near-black serif type and one terracotta or rust accent.
- **How to spot it:** Example: a coffee-brand hero on cream (often #F4F1EA) with a dark serif headline "A better kind of everyday." (italic rust "everyday.") and a small tracked eyebrow. Check whether the page ground is a warm paper tone regardless of the brand, and whether it arrives bundled with a serif headline and a rust accent.
- **Why it reads as slop:** Cream plus serif is a default "warm, editorial, human" costume. It gets applied to any subject, so it stops expressing the brand and just signals that a model chose the palette.
- **Instead:** Derive the ground from the brand or product palette, or test plain white and the brand color first. If cream stays, pair it with a type and accent choice that came from the brand, and say why.

### Light with no source

`light-with-no-source` | Web design, Image

- **The tell:** A soft, blurry wash of color glowing behind the hero headline, with no object in the scene that could be emitting it.
- **How to spot it:** Example: a near-white hero with a mint-green glow behind "Your books, done. Before you even ask.", a "Backed by Y Combinator" badge above, and placeholder product copy below. Ask what the glow is lighting or coming from. If the answer is nothing, it is atmosphere standing in for composition.
- **Why it reads as slop:** It is lighting without a lit subject: cheap depth that makes a bare headline feel designed. The same blurred blob shows up on every landing page.
- **Instead:** Let light belong to something: a product shot with a real shadow, a photo, or a flat color field. If a glow stays, tie it to an element (a button, a device) that would emit it.

### Glassmorphism blur

`glassmorphism-blur` | Web design

- **The tell:** Frosted-glass panels, semi-transparent fills with a backdrop blur over a colorful background, used as the default surface and as a glowing backdrop blur.
- **How to spot it:** Look for translucent white panels with a thin light border over a gradient. The gist names "glassmorphism blur filters" and "glowing backdrop blur" in passing, as examples of flourish with no job, and gives no further tell. Reviewer's test: if the panel were opaque, would anything be lost?
- **Why it reads as slop:** Per the gist, it is the UI version of an unmotivated camera move: a flourish that does not communicate state or guide attention, there because it looks like modern software.
- **Instead:** Use opaque surfaces with clear contrast. Keep blur for cases where layering carries meaning, such as a modal over content.

### Color shades & opacities

`color-shades-opacities` | Web design, Text

- **The tell:** Hierarchy made by fading, tinting, or highlighting consecutive sentences instead of by structure — multiple gray levels and translucent color washes in one paragraph.
- **How to spot it:** A passage where the first sentence is full-strength, the next is washed-out gray (sometimes in a translucent highlight box, e.g. “We can measure what they do, but rarely why.”), and the rest returns to black. Watch for body copy that uses opacity the way a design tool uses layers.
- **Why it reads as slop:** When a model is unsure how to emphasize, it reaches for color and alpha. That produces a 'designed' paragraph that is harder to read and implies importance without actually ranking information.
- **Instead:** Keep running text at one readable color. Emphasize with a heading, a short pull quote, or weight — not a second and third opacity inside the same block.

### Dithering

`dithering` | Web design, Image

- **The tell:** Halftone or dithered dot fields used as a default 'artisanal digital' texture — globes, gradients, and product shots broken into speckled pixels.
- **How to spot it:** A marketing panel featuring a sphere or graphic rendered as a regular pattern of dots instead of smooth shading. Also: noisy Bayer-style fades behind type, posterized photo treatments on otherwise generic SaaS pages.
- **Why it reads as slop:** Dithering reads as craft and retro-computing, so models apply it as surface style — a texture prior — whether or not the product has anything to do with print, print-screening, or constrained palettes.
- **Instead:** Use dither or halftone when it is part of the product story or a deliberate print reference. Otherwise shade and photograph plainly; texture should not be the personality.

### ASCII images

`ascii-images` | Web design, Image, Code

- **The tell:** Pictures built from monospaced characters — globes, logos, portraits — used as atmospheric 'hacker' illustration.
- **How to spot it:** A dark monitor-like frame whose 'image' is a world map or globe made of # % @ + glyphs in green or cyan, complete with fake HUD labels (LIVE VIEW, LAT/LON). If a hero illustration is typed rather than drawn, and the characters do not encode real data, this is the tell.
- **Why it reads as slop:** ASCII art is a strong developer-aesthetic prior. Models paste it to signal technical seriousness or terminal romance, the same way they paste // comments.
- **Instead:** Reserve ASCII for cases where the medium is the point (a terminal product that actually renders it, a docs easter egg). For a map or product shot, use a real graphic that can be read at a glance.

## Motion

Animation that moves because it can, not because it explains anything.

### Fade-up on scroll

`fade-up-on-scroll` | Web design

- **The tell:** Every section and card slides up a few pixels while fading in as it enters the viewport, on every block of the page.
- **How to spot it:** Example: a cream "HOW IT WORKS / A better cup, in three unhurried steps." page whose 01 and 02 cards rise into place as you scroll. Scroll the page: if each block arrives with the same translate-and-fade, and anchored sections or screenshots show blank space, it is this.
- **Why it reads as slop:** It is the default motion preset. It delays content the reader came for, makes jump links and screenshots show empty sections, and adds no meaning.
- **Instead:** Make content visible by default. Animate only to explain a change of state or draw the eye to one thing, and respect reduced-motion settings.

### Scroll parallax for its own sake

`scroll-parallax-for-its-own-sake` | Web design

- **The tell:** Layers that move at different speeds as the page scrolls, with no content that the motion follows or explains.
- **How to spot it:** Scroll the page and watch whether background layers drift against the headline with no change of state. The gist's phrase is "scroll parallax for the sake of parallax" and uses film as the test: a pan should follow something moving through the scene that matters to the story.
- **Why it reads as slop:** Per the gist, it is the digital equivalent of an unmotivated camera move: motion that only shows the maker can do it. It costs performance and attention and tells the user nothing.
- **Instead:** Move things only to orient the user or communicate state. Follow something important or do not move.

### Animated gradient borders

`animated-gradient-borders` | Web design

- **The tell:** A card or button outlined in a rotating multicolor gradient, often with a glow, applied to a plain pricing or upgrade card.
- **How to spot it:** Look for a border that cycles through indigo, pink and amber (or similar) on an ordinary component. The gist lists "an animated gradient border" alongside a glowing backdrop blur, a pulsing green dot and a monospace eyebrow as the flourishes models add "because it looks like modern software".
- **Why it reads as slop:** Per the gist, it is an unmotivated flourish: it does not communicate a state change or guide attention to a high-priority action.
- **Instead:** Ask whether the border marks a state or priority. If not, use a plain border and let the content and a clear button do the work.

## Voice & claims

Marketing tone, stock words, inflated formulas and numbers nobody measured.

### Hype-verb copy

`hype-verb-copy` | Text, UI copy

- **The tell:** Marketing verbs and adjectives as the default voice of the whole interface: Elevate, Supercharge, Unleash, Streamline, Empower, Unlock, Transform; Seamless, Intuitive, cutting-edge. "Supercharge your team's velocity with next-generation issue tracking."
- **How to spot it:** Search the copy for the gist's verb list and for greetings like "Welcome back, Alex! ✨ Ready to unleash today's potential?". If the sentence still reads the same after you swap the product name, it is this. The gist calls it "Study-Group Slop": every screen reads like an insecure startup landing page.
- **Why it reads as slop:** Per the gist, RLHF annotators reward enthusiastic, polished-sounding prose, and when the model does not know what a screen does it fills the void with vacuous corporate optimism.
- **Instead:** Write literal, humble copy. Gist rewrites: "Assign bugs, track progress, and ship updates." instead of the supercharge line; "Projects" or "Open Tasks" instead of the welcome line.

### Not just X, it's Y

`not-just-x-it-s-y` | Text, UI copy

- **The tell:** An empty syntactic formula that denies a modest label and inflates it into a grand one: "It's not just a dashboard — it's your command center."
- **How to spot it:** Search for "not just", "more than a" and dash-then-reveal sentences. The gist lists this exact line as an "empty syntactical formula". Check whether the second half names anything the product actually does.
- **Why it reads as slop:** The construction claims grandeur without function. It is the cheapest way to make a plain feature sound important, and it signals text written to a template.
- **Instead:** Say what the thing does in plain nouns and verbs, and let the feature be the claim.

### The word "real"

`the-word-real` | Text, UI copy

- **The tell:** "Real" used as an intensifier that implies everyone else is fake: "for people who do the real work".
- **How to spot it:** Example: a cream hero in a high-contrast serif, "for people who do the real work.", with an italic rust "the real work.". Search the copy for real work, real teams, real results, real-time used as a boast.
- **Why it reads as slop:** It asserts authenticity instead of showing it, and the real-versus-fake contrast is unearned. Paired with the italic emphasis, the word gets stressed twice.
- **Instead:** Name the actual work or result ("for people who ship on Fridays"). Drop the intensifier and let the specifics carry it.

### The word "quiet"

`the-word-quiet` | Text, UI copy

- **The tell:** "Quiet" used as a stock adjective for taste and restraint: "Four quiet rules".
- **How to spot it:** Example: a cream hero in a high-contrast serif reading "Four quiet rules" with an italic rust "rules". Search the copy for quiet, quietly, quiet confidence, quiet luxury.
- **Why it reads as slop:** It sounds restrained and premium while saying nothing about the product. It is a verbal tic that stands in for describing what the thing actually does or does not do.
- **Instead:** Say what the rules are, or describe the quality concretely (no notifications, no setup, no account). If calm is the point, show it in the design instead of naming it.

### Made-up stats

`made-up-stats` | Web design, Text, UI copy

- **The tell:** A stat strip of precise-looking numbers nobody measured: "RUNTIME UPTIME SLA 99.99%", "AGENT STEPS / MONTH 12B+".
- **How to spot it:** Example: two mono figures that count up (87.49% and 11B+ early, settling on 99.99% and 12B+), with small tracked captions above. Look for round, huge or too-perfect figures (99.99%, 10B+, 50k teams) with no source, date, footnote or customer behind them, especially on pre-launch products.
- **Why it reads as slop:** The numbers are generated to look like proof. Fake proof is worse than none: once a reader spots one invented figure, the rest of the page loses credibility.
- **Instead:** Use real numbers with a source and a period, or swap in qualitative proof (a named customer, a live demo, a changelog). If there is nothing real yet, leave the strip out.

### Verbose, redundant text

`verbose-redundant-text` | Web design, Text, UI copy

- **The tell:** Long founder-story or explainer walls on a marketing surface — multiple dense paragraphs that restate anecdotes where a short reason would do.
- **How to spot it:** A dark 'Why we're building…' card with several packed paragraphs (freelance taxes, QuickBooks, a $300/month bookkeeper, then an LLM leap) plus founder avatars. Look for stacked origin-story beats, parenthetical asides, and claims that repeat the headline in prose.
- **Why it reads as slop:** Language models default to complete essays. Combined with startup-landing-page priors, that becomes a mission monologue: more sentences, more pathos, less decision-useful copy.
- **Instead:** Say the reason in a few concrete lines. Save the memoir for a blog post or about page that someone chose to read.

### Slogan-stuffed login screens

`slogan-stuffed-login-screens` | UI copy, Text, Web design

- **The tell:** A sign-in screen that stacks several slogans around a two-field form: "YOUR LANGUAGE SPACE — Thoughtful practice. Your pace. Your progress. Sign in to pick up where you left off."
- **How to spot it:** Count the sentences on the login card besides the field labels. The gist's example has seven slogans on one screen, mixing an eyebrow, three fragments and a return-visit line.
- **Why it reads as slop:** The model does not know what to say on a screen that only needs two fields, so it fills the space with tagline fragments. The fragments repeat the same promise in different words.
- **Instead:** Product name, one line if the screen needs it, then the fields and the button.

## Interface copy

Labels and helper text that talk about the system, the brief or themselves instead of the person using it.

### Context leakage

`context-leakage` | Text, UI copy, Code, Web design

- **The tell:** Interface copy (or code and test strings) that narrates how the thing was built or briefed instead of what the user needs: "Built with Hugo. Written from Neovim.", "100% Client-Side WebAssembly Processing", "One campus. One app.", "Real services, no mocks."
- **How to spot it:** Read every visible string as the end user. Flag any that name the build tool, an architecture or privacy constraint on an internal utility ("All files processed locally in your browser for privacy."), a slogan lifted from the client brief, or a test description that argues with its own implementation. The gist's example: a developer says "make this run client-side in the browser" and the header says "100% Client-Side WebAssembly Processing".
- **Why it reads as slop:** Per the gist, the model cannot separate instructions given to it from what the user needs to read, so prompt and brief text bleeds onto the canvas. The page talks to the developer, not the person using it.
- **Instead:** Audit each string through the user's eyes and delete anything about stack, architecture or brief unless a decision of theirs depends on it. If a privacy or offline claim really matters, say it once, in plain words, where it matters.

### Database-speak labels

`database-speak-labels` | UI copy, Text

- **The tell:** Labels and status lines that report the server's state or a database field instead of the person's situation: "Your upload is in the queue.", "Not processed yet.", and a button "Save 3 contacts as known people" built from a field named relation: known.
- **How to spot it:** Look for strings that mirror enum values, queue states, field or relation names. Ask what the person is trying to do and whether the label says it in their words. The gist lists three cases: queue state, "not processed yet", and a database field turned into a button label.
- **Why it reads as slop:** It is a sibling of context leakage: the model passes implementation vocabulary straight into the interface, so the reader has to translate the system's model back into their own task.
- **Instead:** Name the action and its outcome in the user's terms ("Add 3 contacts to your people list"). Show status the person can act on ("Importing, 2 of 3 done"), and give errors a next step.

### Hint that repeats the button

`hint-that-repeats-the-button` | UI copy

- **The tell:** Helper text next to a button that restates the button instead of adding information: [Add a reference] followed by "Add a reference to something whose value you know, then type its value."
- **How to spot it:** Read the button label, then the sentence beside it. If the sentence is the label with more words, the hint is dead weight. The gist's fix is to rename the control so it explains itself.
- **Why it reads as slop:** The model pads the screen with explanatory sentences instead of choosing a clear label. The reader gets the same instruction twice and still may not know what a "reference" is.
- **Instead:** Gist rewrite: [Add a known value] and no sentence. Make the label carry the meaning; add help only for what the label cannot say.

### Instruction as disabled button label

`instruction-as-disabled-button-label` | UI copy

- **The tell:** A disabled button whose label is an instruction to the user rather than the action it performs: [Select items to import].
- **How to spot it:** Look for greyed-out buttons that read as imperatives about a precondition (select, enter, choose) instead of naming the action. The gist lists this one case without further detail.
- **Why it reads as slop:** The button's label states what the user must do before it can work, so the same control means two things at once. It is the model writing a hint into the place where the action name belongs.
- **Instead:** Keep the label as the action ("Import"), disabled until something is selected, and show the count once it is ("Import 3 items"). This fix is the reviewer's suggestion; the gist names the smell without a fix.

### Periods in titles

`periods-in-titles` | Web design, UI copy, Text

- **The tell:** UI titles and card headlines written as punctuated sentences, each ending with a period — or two short sentences both period-stopped — where a label would normally go.
- **How to spot it:** Feature headings like “Plans first. Acts second.”, “Diff-first, always.”, and “Any model. Even offline.” with callouts on the full stops. Also heroes that end “thinking.” / “notes.” / “everyday.” The period is doing gravitas.
- **Why it reads as slop:** Models like complete sentences, and a period makes a fragment feel like an aphorism. That voice has become a landing-page tick: every tile a miniature manifesto.
- **Instead:** Title a section with a name or an imperative that does not need a full stop. Save periods for body sentences. If a line is truly a sentence, one is enough — not a pair of punchy clauses each wearing a period.
