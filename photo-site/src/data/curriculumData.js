export const curriculum = [
  {
    level: "Beginner",
    description: "Master the fundamentals of your camera and the art of seeing.",
    lessons: [
      {
        id: 1,
        title: "Camera Anatomy & Controls",
        duration: "15 min",
        video: "https://www.youtube.com/embed/LxO-6rlihSg",
        objectives: [
          "Identify key camera components (sensor, mirror, shutter)",
          "Understand the mode dial (PASM)",
          "Locate and use the viewfinder and LCD screen",
          "Master proper hand-holding techniques"
        ],
        content: `
          <p>Welcome to the world of photography. Before you can capture stunning images, you must understand the tool in your hands. A modern camera is a complex piece of engineering, but it boils down to three main elements: the lens (which focuses light), the sensor (which captures light), and the processor (which interprets it). In this lesson, we explore the physical layout of DSLRs and Mirrorless cameras.</p>
          <p>We will tour the essential buttons and dials. The 'Mode Dial' is your command center, allowing you to switch between Auto, Manual, Aperture Priority (Av/A), and Shutter Priority (Tv/S). You'll also learn about the shutter button's half-press focus function, a critical muscle memory to develop early on.</p>
          <p>Finally, we cover ergonomics. Holding your camera correctly significantly reduces camera shake, leading to sharper images. We'll practice the 'three-point of contact' stance and how to tuck your elbows for maximum stability.</p>
        `,
        assignment: "Locate your camera's sensor mark, mode dial, and ISO button. Practice holding the camera firmly and taking 10 shots without looking at the buttons.",
        proTip: "The diopter (small wheel next to the viewfinder) adjusts the viewfinder focus to your eye. If the data inside looks blurry but the photo is sharp, adjust your diopter."
      },
      {
        id: 2,
        title: "The Exposure Triangle",
        duration: "20 min",
        video: "https://www.youtube.com/embed/YojL7UQTVhc",
        objectives: [
          "Define Aperture, Shutter Speed, and ISO",
          "Understand how they interact to control exposure",
          "Learn the trade-offs (Noise, Depth of Field, Motion Blur)",
          "Read the light meter"
        ],
        content: `
          <p>The Exposure Triangle is the foundation of technical photography. It consists of three variables: Aperture (light volume), Shutter Speed (light duration), and ISO (sensor sensitivity). Changing one requires adjusting another to maintain balanced exposure.</p>
          <p><strong>Aperture</strong> controls depth of field; a low f-number (f/1.8) lets in more light but blurs the background. <strong>Shutter Speed</strong> freezes or blurs motion; 1/1000s freezes action, while 1/30s might show movement. <strong>ISO</strong> brightens the image but introduces digital noise/grain at higher levels.</p>
          <p>Mastering this balance allows you to make creative choices, not just technical ones. Do you want a silhouette? A bright, airy portrait? The triangle gives you the power to decide.</p>
        `,
        assignment: "Switch to Manual Mode. Take three photos of the same subject: one with correct exposure, one underexposed by 2 stops, and one overexposed by 2 stops.",
        proTip: "Memorize the 'Sunny 16' rule: On a sunny day, set aperture to f/16 and shutter speed to 1/ISO (e.g., ISO 100, 1/100s) for a perfect exposure."
      },
      {
        id: 3,
        title: "Composition Fundamentals",
        duration: "18 min",
        video: "https://www.youtube.com/embed/O8i7OKbWmRM",
        objectives: [
          "Apply the Rule of Thirds",
          "Use Leading Lines to guide the eye",
          "Understand Negative Space",
          "Practice Framing subjects"
        ],
        content: `
          <p>Composition is the arrangement of elements within your frame. It distinguishes a snapshot from a photograph. The most famous rule is the <strong>Rule of Thirds</strong>: imagine a tic-tac-toe grid over your image and place your subject at the intersections. This creates more tension and interest than centering everything.</p>
          <p><strong>Leading Lines</strong> are another powerful tool. Roads, fences, or shorelines can draw the viewer's eye directly to your subject. Combined with <strong>Framing</strong> (shooting through windows, arches, or branches), you create depth and context.</p>
          <p>Don't fear empty space. <strong>Negative Space</strong>—the sky, a blank wall, dark shadows—allows your subject to breathe and emphasizes minimalism.</p>
        `,
        assignment: "Go out and take 5 photos strictly using the Rule of Thirds, and 5 photos using Leading Lines. Do not center your subject in any of them.",
        proTip: "Enable the grid overlay in your camera's viewfinder or LCD menu to see the Rule of Thirds constantly."
      },
      {
        id: 4,
        title: "Understanding Light",
        duration: "22 min",
        video: "https://www.youtube.com/embed/jDCINg5ahlU",
        objectives: [
          "Distinguish between Hard and Soft light",
          "Identify Golden Hour and Blue Hour",
          "Understand direction of light (Front, Side, Back)",
          "Work with shadows creatively"
        ],
        content: `
          <p>Photography literally means 'drawing with light'. The quality, quantity, and direction of light define the mood of your image. <strong>Soft light</strong> (overcast days, open shade) is flattering and reduces contrast, perfect for portraits. <strong>Hard light</strong> (midday sun) creates sharp shadows and high contrast, adding drama.</p>
          <p>Direction matters immensely. <strong>Front lighting</strong> flattens subjects. <strong>Side lighting</strong> reveals texture and volume. <strong>Backlighting</strong> creates silhouettes or halos (rim light).</p>
          <p>Timing is everything. The <strong>Golden Hour</strong> (just after sunrise/before sunset) offers warm, directional light. The <strong>Blue Hour</strong> (twilight) provides a cool, balanced ambient light ideal for cityscapes.</p>
        `,
        assignment: "Photograph a simple object (like an apple) using window light. Rotate the object (or yourself) to capture it with Front, Side, and Back lighting.",
        proTip: "If shooting in harsh midday sun, look for 'open shade' (shadow of a building or tree) to get soft, even light on your subject."
      },
      {
        id: 5,
        title: "Focus & Depth of Field",
        duration: "16 min",
        video: "https://www.youtube.com/embed/34jkJoN8qOI",
        objectives: [
          "Control Depth of Field (DoF) with Aperture",
          "Understand Focus Modes (Single vs. Continuous)",
          "Master Manual Focus usage",
          "Learn about Hyperfocal Distance"
        ],
        content: `
          <p>Focus dictates what the viewer looks at. <strong>Depth of Field (DoF)</strong> is the zone of acceptable sharpness. A 'shallow' DoF (f/1.8) isolates the subject by blurring the background (bokeh), while a 'deep' DoF (f/11) keeps everything from foreground to horizon sharp.</p>
          <p>Your autofocus system has modes. <strong>AF-S (Single)</strong> is for stationary subjects; it locks focus when you half-press. <strong>AF-C (Continuous)</strong> tracks moving subjects. Knowing when to switch is key to sharp action shots.</p>
          <p>Don't neglect focal plane distance. The closer you are to your subject, the shallower the DoF becomes, even at the same aperture.</p>
        `,
        assignment: "Set your lens to its widest aperture (lowest f-number). Take a portrait of someone ensuring their nearest eye is tack sharp. Then switch to f/11 and take a landscape shot.",
        proTip: "Focus and Recompose: Use the center focus point (usually the most accurate), lock focus on the subject's eye, hold the button, and recompose the frame before shooting."
      },
      {
        id: 6,
        title: "White Balance",
        duration: "14 min",
        video: "https://www.youtube.com/embed/Df0763NQqJw",
        objectives: [
          "Understand Color Temperature (Kelvin)",
          "Move beyond Auto White Balance (AWB)",
          "Correct color casts in-camera",
          "Use White Balance creatively"
        ],
        content: `
          <p>White Balance (WB) ensures that white looks white, regardless of the light source. Different lights have different 'temperatures' measured in Kelvin. Candlelight is warm/orange (2000K), while shade is cool/blue (7000K). Our eyes adapt, but sensors need guidance.</p>
          <p><strong>Auto White Balance (AWB)</strong> works well usually, but can fail in mixed lighting or strong colors. Manually setting WB (Daylight, Cloudy, Tungsten) ensures consistency across a shoot.</p>
          <p>You can also use WB creatively. Intentionally setting 'Shade' WB during a sunset will make the image warmer, enhancing the golden tones. Setting 'Tungsten' in daylight will turn the world blue/cool.</p>
        `,
        assignment: "Take a photo of a white sheet of paper under three different light sources (Sun, Indoor Bulb, Shade) using AWB, then manually set the correct WB for each.",
        proTip: "Shoot in RAW format. RAW allows you to change the White Balance non-destructively in post-processing with zero quality loss."
      },
      {
        id: 7,
        title: "Post-Processing Basics",
        duration: "25 min",
        video: "https://www.youtube.com/embed/6NwAtNeYIzE",
        objectives: [
          "Navigate the Histogram",
          "Basic exposure corrections",
          "Cropping and Straightening",
          "Exporting for web vs. print"
        ],
        content: `
          <p>Taking the photo is only half the battle. Post-processing is the digital darkroom. We start with the <strong>Histogram</strong>, a graph of your exposure. It tells you if you've lost detail in the shadows (clipping blacks) or highlights (blown whites).</p>
          <p>Basic workflow: 1. <strong>Crop/Straighten</strong> (fix horizons). 2. <strong>Exposure/Contrast</strong> (set the brightness). 3. <strong>White Balance</strong> (fix colors). 4. <strong>Shadows/Highlights</strong> (recover details). Avoid over-processing; the goal is to enhance, not distort.</p>
          <p>Finally, understand export settings. For Instagram, you want sRGB color space and 1080px width. For print, you need high resolution (300 DPI) and often AdobeRGB.</p>
        `,
        assignment: "Import a RAW photo. Straighten the horizon, adjust exposure so the histogram doesn't touch the edges, and add a little contrast. Compare with the original.",
        proTip: "Never edit your original file. Editing software should be 'non-destructive' (like Lightroom), saving instructions rather than altering pixels permanently."
      },
      {
        id: 8,
        title: "Your First Photo Walk",
        duration: "12 min",
        video: "https://www.youtube.com/embed/c9Ph8eo8O4w",
        objectives: [
          "Plan a route and gear",
          "Practice 'seeing' without the camera",
          "Overcome fear of shooting in public",
          "Curate your best shots"
        ],
        content: `
          <p>It's time to put everything together. A Photo Walk is a dedicated time to observe the world. Pack light—one camera, one lens. This forces you to 'zoom with your feet' and think creatively about your constraints.</p>
          <p>Walk slowly. Look up, look down, look behind you. Great photos are often found in mundane details—a reflection in a puddle, a texture on a wall, a shaft of light. Before you lift the camera, ask yourself: 'What is the subject? How can I isolate it?'</p>
          <p>Be respectful but confident. If photographing people, a smile goes a long way. If you're nervous, start with street performers or busy markets where cameras are common.</p>
        `,
        assignment: "Go on a 1-hour photo walk in your neighborhood. Limit yourself to 36 shots (like a roll of film). Choose your best 3 images to edit.",
        proTip: "Don't chimp (look at the screen) after every shot. It breaks your flow. Stay in the moment and review your photos only when you stop for coffee or get home."
      }
    ]
  },
  {
    level: "Intermediate",
    description: "Refine your technique and explore specific genres.",
    lessons: [
      {
        id: 9,
        title: "Advanced Composition",
        duration: "20 min",
        video: "https://www.youtube.com/embed/4VDWhbWmPZY",
        objectives: ["Golden Ratio", "Dynamic Symmetry", "Frame within a Frame", "Pattern and Texture"],
        content: `<p>Moving beyond the Rule of Thirds, we explore the <strong>Golden Ratio</strong> (Phi grid), a mathematical spiral found in nature that creates organically pleasing compositions. It's subtle but powerful.</p><p>We also look at <strong>Dynamic Symmetry</strong> using diagonals and triangles to create energy. Static compositions feel safe; dynamic ones feel alive. Look for triangles formed by limbs in portraits or architecture in cityscapes.</p><p><strong>Patterns</strong> provide rhythm, while breaking a pattern creates a focal point. Use this to arrest the viewer's attention.</p>`,
        assignment: "Find a scene with a repetitive pattern (brick wall, row of chairs) and compose a shot where the pattern is broken by a single element.",
        proTip: "Enable the 'Golden Spiral' overlay in Lightroom to see how your favorite photos align with it."
      },
      {
        id: 10,
        title: "Portrait Photography",
        duration: "22 min",
        video: "https://www.youtube.com/embed/P221mOsOhx8",
        objectives: ["Posing basics", "Lens choice (85mm vs 35mm)", "Connecting with the subject", "Eye autofocus"],
        content: `<p>Portraits are about connection. The technical side (using an 85mm lens for flattering compression, wide aperture for separation) is secondary to the rapport you build. Talk to your subject. Give clear, positive direction.</p><p><strong>Posing</strong>: Anything closer to the camera looks bigger. Avoid shooting square-on shoulders; angling the body slims the figure. Have the subject push their chin forward slightly to define the jawline.</p><p>Focus is critical. Always focus on the nearest eye. If the eyes aren't sharp, the portrait fails.</p>`,
        assignment: "Take three headshots of a friend. 1. 35mm (close up), 2. 50mm, 3. 85mm (or zoomed in). Observe how the facial features change with lens compression.",
        proTip: "Shoot from slightly above eye level for a flattering look, or below for a powerful, heroic look."
      },
      {
        id: 11,
        title: "Landscape Photography",
        duration: "25 min",
        video: "https://www.youtube.com/embed/v915RnaV60c",
        objectives: ["Using Tripods", "Filters (ND, CP)", "Hyperfocal distance", "Planning with apps"],
        content: `<p>Landscape requires patience and planning. A <strong>Tripod</strong> is essential not just for stability, but for slowing you down to perfect the composition. Use a remote shutter to avoid vibration.</p><p><strong>Filters</strong> are the landscape photographer's secret weapon. A Circular Polarizer (CP) cuts glare from water/leaves and deepens blue skies. Neutral Density (ND) filters let you use long exposures in daylight to blur water or clouds.</p><p>Foreground interest is key. A mountain range is pretty, but a mountain range with a rock or flower in the immediate foreground provides scale and depth.</p>`,
        assignment: "Shoot a landscape at f/8 or f/11. Include a prominent foreground element (rock, log) within 3 feet of the lens.",
        proTip: "Use an app like PhotoPills or The Photographer's Ephemeris to predict exactly where the sun will rise or set."
      },
      {
        id: 12,
        title: "Street Photography",
        duration: "18 min",
        video: "https://www.youtube.com/embed/Fh6PIafC8wU",
        objectives: ["Zone Focusing", "Candid vs. Asked", "Storytelling in one frame", "Black & White vision"],
        content: `<p>Street photography captures the human condition. Speed is vital. <strong>Zone Focusing</strong> (setting manual focus to a specific distance, say 2 meters, and f/8) allows you to shoot instantly without waiting for autofocus.</p><p>Decide your approach: The 'Fisherman' (find a background and wait for a subject) or the 'Hunter' (walk and react). Both work. Look for gestures, interactions, and ironies.</p><p>Black and White is popular here because it removes the distraction of color, focusing the viewer on emotion, texture, and geometry.</p>`,
        assignment: "Practice 'shooting from the hip' (camera at waist level) to remain inconspicuous. Capture 10 candid moments.",
        proTip: "Wear dark clothing and tape over camera logos to blend in. A smile is your best defense if spotted."
      },
      {
        id: 13,
        title: "Flash Photography",
        duration: "24 min",
        video: "https://www.youtube.com/embed/r1Ym80_L-Yo",
        objectives: ["On-camera vs Off-camera", "Bouncing flash", "Flash exposure compensation", "Sync speed"],
        content: `<p>Flash isn't just for the dark; it's for controlling light quality. Direct flash is harsh. <strong>Bouncing</strong> flash off a white ceiling or wall creates a large, soft light source that wraps around the subject.</p><p><strong>Fill Flash</strong> is used outdoors to lift shadows on a face when the sun is behind the subject. You balance the ambient light (background) with the flash power (subject).</p><p>Respect your Sync Speed (usually 1/200s). Go faster, and you'll see a black band across your image unless you have High Speed Sync (HSS).</p>`,
        assignment: "Take a portrait indoors using flash bounced off a side wall (creating directional light), then off the ceiling. Compare the shadows.",
        proTip: "Use a simple index card and rubber band to create a 'bounce card' on your speedlight, throwing some light forward while bouncing the rest up."
      },
      {
        id: 14,
        title: "RAW Processing",
        duration: "30 min",
        video: "https://www.youtube.com/embed/HLnYxbiz-10",
        objectives: ["Non-destructive editing", "Shadow/Highlight recovery", "HSL Panel adjustments", "Sharpening & Noise Reduction"],
        content: `<p>RAW files contain all the data from the sensor. In editing, you can recover details from deep shadows that would be pure black in a JPEG. We dive deep into the <strong>Tone Curve</strong> for contrast control.</p><p>The <strong>HSL (Hue, Saturation, Luminance)</strong> panel is powerful. You can shift the Hue of foliage from yellow to green, or desaturate just the blues to calm a distracted sky.</p><p>Noise reduction is a balance. Too much makes the image look like plastic. Apply just enough to clean up the grain while preserving edge detail.</p>`,
        assignment: "Take an underexposed RAW photo. Open it in Lightroom/Camera Raw. Increase exposure by +3 stops and lift shadows. Note how much detail remains.",
        proTip: "Hold the 'Alt/Option' key while adjusting sliders (like Exposure or Sharpening) in Lightroom to see a mask or clipping warning."
      },
      {
        id: 15,
        title: "Color Theory",
        duration: "20 min",
        video: "https://www.youtube.com/embed/HKtTNOgfhAU",
        objectives: ["Color Wheel basics", "Complementary vs. Analogous", "Psychology of color", "Color grading"],
        content: `<p>Color evokes emotion. <strong>Warm colors</strong> (red, orange) feel energetic and advance toward the viewer. <strong>Cool colors</strong> (blue, green) feel calm and recede.</p><p><strong>Complementary colors</strong> (opposites like Blue/Orange or Red/Green) create high contrast and impact. <strong>Analogous colors</strong> (next to each other like Blue/Teal/Green) create harmony.</p><p>Color Grading (split toning) allows you to inject mood. A popular look is warm highlights and cool shadows (Teal & Orange) to separate skin tones from the background.</p>`,
        assignment: "Find a scene with strong Complementary colors (e.g., a red car against a green hedge) and photograph it.",
        proTip: "Use Adobe Color (color.adobe.com) to generate palettes and check color harmonies for your shoots."
      },
      {
        id: 16,
        title: "Portfolio Building",
        duration: "25 min",
        video: "https://www.youtube.com/embed/i38SKls72E8",
        objectives: ["Curation: Kill your darlings", "Sequence and flow", "Platform selection", "Writing an artist statement"],
        content: `<p>A portfolio is not a dump of every photo you've taken; it is a curated meal. <strong>Less is more</strong>. 10 incredible images are better than 10 incredible ones plus 5 mediocre ones.</p><p>Consider the <strong>Flow</strong>. Image A should lead naturally into Image B through color, shape, or subject matter. The first and last images are the most important.</p><p>Tailor your portfolio. If you want to shoot food, don't include your landscape photos. Show what you want to be hired for.</p>`,
        assignment: "Select your top 10 best images from the last year. Arrange them in a specific order where colors or shapes flow from one to the next.",
        proTip: "Ask a non-photographer to review your portfolio. They will judge the emotional impact rather than the technical difficulty."
      }
    ]
  },
  {
    level: "Advanced",
    description: "Master complex lighting, specialized techniques, and find your voice.",
    lessons: [
      {
        id: 17,
        title: "Studio Lighting",
        duration: "30 min",
        video: "https://www.youtube.com/embed/f-03qwNs9S4",
        objectives: ["Key, Fill, Rim, Background lights", "Modifiers (Softbox, Umbrella, Beauty Dish)", "Lighting Ratios", "Rembrandt vs Butterfly lighting"],
        content: `<p>The studio is a blank canvas. You build the light from zero. We start with the <strong>Key Light</strong> (main source). Its size and distance determine softness.</p><p>We add a <strong>Fill Light</strong> to lift shadows, controlling the 'contrast ratio'. A 2:1 ratio is subtle; 8:1 is dramatic. <strong>Rim/Kicker lights</strong> separate the subject from the background.</p><p>Patterns matter. <strong>Rembrandt lighting</strong> is characterized by a small triangle of light on the shadowed cheek. <strong>Butterfly lighting</strong> (light directly above) highlights cheekbones, great for beauty.</p>`,
        assignment: "Set up a one-light portrait. Move the light around the subject in a 360-degree circle, taking a shot every 45 degrees to see how shadows shift.",
        proTip: "The bigger the light source relative to the subject, the softer the light. Move your softbox closer to soften the shadows."
      },
      {
        id: 18,
        title: "Long Exposure",
        duration: "22 min",
        video: "https://www.youtube.com/embed/7-Xv0RXxi_Q",
        objectives: ["ND Filter calculations", "Bulb mode", "Light painting", "Star trails"],
        content: `<p>Long exposure reveals time. By leaving the shutter open for seconds or minutes, water becomes mist and clouds become streaks. You need a sturdy tripod and a remote release.</p><p><strong>Neutral Density (ND) filters</strong> are sunglasses for your lens, allowing 30-second exposures at noon. You must calculate the exposure: if you add a 10-stop ND, a 1/60s shot becomes 16 seconds.</p><p><strong>Light Painting</strong> involves using a flashlight to 'draw' in the frame during a long exposure in a dark room or field.</p>`,
        assignment: "Find a busy road at night. Set up a tripod and take a 10-30 second exposure to capture light trails from cars.",
        proTip: "Cover your viewfinder eyepiece during long exposures. Stray light can leak in from behind and ruin the shot."
      },
      {
        id: 19,
        title: "Macro Photography",
        duration: "25 min",
        video: "https://www.youtube.com/embed/YTl9-VWe1xg",
        objectives: ["1:1 Magnification", "Focus Stacking", "Lighting for macro", "Extension tubes vs Macro lens"],
        content: `<p>Macro is seeing the unseen. True macro means 1:1 magnification (the subject is the same size on the sensor as in real life). Depth of field is razor-thin, often millimeters.</p><p>Because DoF is so shallow, we use <strong>Focus Stacking</strong>: taking multiple shots at different focus points and merging them in software to get the whole bug or flower sharp.</p><p>Lighting is tricky because you are so close to the subject you might block the light. Ring lights or twin flash systems are commonly used.</p>`,
        assignment: "Photograph a coin or a texture on a leaf. Try to get the focus as sharp as possible. If you don't have a macro lens, try reverse-lens technique or extension tubes.",
        proTip: "Use a rail slider on your tripod for precise focus adjustments rather than turning the lens ring."
      },
      {
        id: 20,
        title: "Product Photography",
        duration: "28 min",
        video: "https://www.youtube.com/embed/f_vF3J1ayww",
        objectives: ["Clean backgrounds (Sweep)", "Managing reflections", "Tethered shooting", "Styling and props"],
        content: `<p>Product photography sells dreams. The goal is perfection. A 'sweep' (seamless paper background) creates the infinity look. Lighting must define the shape and texture of the product.</p><p><strong>Reflections</strong> are the enemy and the friend. You want glossy highlights to show form, but not to see the reflection of the room. Use black cards ('flags') to block unwanted light and white cards to bounce light into glass.</p><p><strong>Tethering</strong> (connecting camera to computer) is standard. You need to see the image on a big screen instantly to check focus and dust.</p>`,
        assignment: "Photograph a glass bottle. Use white paper on the sides to create clean 'edge highlights' and a black card in the middle to define the shape.",
        proTip: "Wear gloves when handling products to avoid fingerprints. Dust is your worst enemy; have a rocket blower ready."
      },
      {
        id: 21,
        title: "Creative Techniques",
        duration: "20 min",
        video: "https://www.youtube.com/embed/HRw4apJJg1g",
        objectives: ["Intentional Camera Movement (ICM)", "Double Exposure", "Prisming / Lens whacking", "Panorama stitching"],
        content: `<p>Break the rules. <strong>ICM (Intentional Camera Movement)</strong> involves panning or rotating the camera during a slow shutter speed (e.g., 1/10s) to create abstract, painterly effects.</p><p><strong>Double Exposure</strong> layers two images. Try combining a silhouette of a person with a texture of a forest. Most modern cameras can do this in-body.</p><p>Using a prism or holding a crystal in front of the lens can reflect parts of the scene or create rainbows, adding a dreamy, ethereal quality.</p>`,
        assignment: "Create an abstract landscape using ICM. Pan the camera vertically while shooting trees to create a 'forest painting' effect.",
        proTip: "For ICM, lower your ISO and close aperture to get slow shutter speeds without overexposing."
      },
      {
        id: 22,
        title: "Advanced Retouching",
        duration: "35 min",
        video: "https://www.youtube.com/embed/muXeSghtLwE",
        objectives: ["Frequency Separation", "Dodge and Burn", "Luminosity Masks", "Composite blending"],
        content: `<p>High-end retouching separates texture from color. <strong>Frequency Separation</strong> allows you to smooth skin tones (low frequency) without destroying skin texture/pores (high frequency).</p><p><strong>Dodge and Burn</strong> is sculpting with light. You manually lighten highlights and darken shadows to reshape a face or body. This is more natural than global contrast sliders.</p><p><strong>Luminosity Masks</strong> allow you to target very specific tonal ranges (e.g., only the bright highlights) for adjustment, offering granular control.</p>`,
        assignment: "Practice Dodge and Burn on a portrait. Use a 50% grey layer set to Overlay mode, and paint with white (dodge) and black (burn) at 5% flow.",
        proTip: "Zoom out frequently. Getting lost in pixel-peeping can lead to unnatural results. The image must look good at fit-screen size."
      },
      {
        id: 23,
        title: "Developing Your Artistic Voice",
        duration: "25 min",
        video: "https://www.youtube.com/embed/xa3vjnFH5wY",
        objectives: ["Analyzing influences", "Identifying themes", "Consistency in editing", "Personal projects"],
        content: `<p>Style is the convergence of what you shoot and how you shoot it. It's what makes your work recognizable without a watermark. To find it, look at your favorite 100 photos. What connects them? Dark moods? Vibrant colors? Isolation?</p><p>Consistency is key. Develop a preset or a specific way of handling color. Stick to a focal length for a while.</p><p>Work on <strong>Projects</strong>, not just single images. A series of 10 images on a theme (e.g., 'Urban Decay') forces you to dig deeper than a lucky snapshot.</p>`,
        assignment: "Write a 1-paragraph 'Artist Statement' describing what you shoot and why. Be specific about your themes and motivations.",
        proTip: "Stop looking at Instagram trends. Look at photo books by the masters (Cartier-Bresson, Ansel Adams, Annie Leibovitz) for timeless inspiration."
      },
      {
        id: 24,
        title: "Fine Art Photography",
        duration: "30 min",
        video: "https://www.youtube.com/embed/OqBFkDhMpGQ",
        objectives: ["Concept over capture", "Printing and paper choice", "Gallery presentation", "Limited editions"],
        content: `<p>Fine Art is photography as expression, not just documentation. It starts with a concept or an idea. The image is the medium to convey that idea. Technical perfection is less important than emotional resonance.</p><p>The final output is the <strong>Print</strong>. Screen pixels are temporary; ink on cotton rag paper is permanent. Choice of paper (Matte, Gloss, Baryta) changes the feel.</p><p>Understanding the art market—limited editions, signed prints, and gallery representation—is the business side of fine art.</p>`,
        assignment: "Conceive a series of 3 images representing an abstract concept like 'Silence' or 'Chaos'. Sketch them out before shooting.",
        proTip: "Print your work small first. A 4x6 print reveals issues you might miss on a backlit screen."
      }
    ]
  },
  {
    level: "Professional",
    description: "Turn your passion into a sustainable career and business.",
    lessons: [
      {
        id: 25,
        title: "Business Foundations",
        duration: "25 min",
        video: "https://www.youtube.com/embed/Lq4bQbl1TnU",
        objectives: ["Business Plan", "Pricing models (CODB)", "Contracts and Liability", "Taxes and Insurance"],
        content: `<p>Talent gets you started; business sense keeps you going. You must calculate your <strong>Cost of Doing Business (CODB)</strong>. If you don't know what it costs you to exist (gear, insurance, software, rent), you can't price your work profitable.</p><p><strong>Contracts</strong> are non-negotiable. They protect both you and the client. Never shoot without one. It clarifies deliverables, timelines, and usage rights.</p><p>Insurance (gear and liability) is essential. One dropped lens or one tripped wedding guest can bankrupt a small business.</p>`,
        assignment: "Calculate your CODB. List every annual expense, divide by the number of billable days you expect. This is your minimum daily rate.",
        proTip: "Separate your personal and business finances immediately. Open a business bank account."
      },
      {
        id: 26,
        title: "Marketing & Branding",
        duration: "28 min",
        video: "https://www.youtube.com/embed/3-07cs6AbxU",
        objectives: ["Defining your target client", "SEO for photographers", "Social media strategy", "Networking"],
        content: `<p>Your brand is what people say about you when you're not in the room. It's your visual style, your logo, your tone of voice, and your client experience. Define your ideal client. Are you luxury? Budget? Adventurous?</p><p><strong>SEO (Search Engine Optimization)</strong> is crucial. Clients search 'Wedding Photographer [City]'. You need to be on page 1. Blog consistently to signal activity to Google.</p><p>Social media is a tool, not the job. Use it to drive traffic to your website, which you own.</p>`,
        assignment: "Audit your Instagram bio and Website 'About' page. Do they clearly state 1. Who you are, 2. Where you are, and 3. What you do?",
        proTip: "Collect email addresses. An email list is the only audience you truly own; algorithms can't take it away."
      },
      {
        id: 27,
        title: "Wedding Photography",
        duration: "35 min",
        video: "https://www.youtube.com/embed/5xHVEqr9LWY",
        objectives: ["Managing the wedding day timeline", "Shot lists", "Handling low light reception", "Client interaction"],
        content: `<p>Weddings are high-stress, high-reward. You are a diplomat, a director, and a documentarian. The timeline is your bible. Pad it with buffer time because things always run late.</p><p>You need redundant gear (two bodies, backup lenses, dual card slots). There are no re-dos.</p><p>Managing family formals is often the hardest part. Be loud, polite, and efficient. Have a list and a helper.</p>`,
        assignment: "Create a standard wedding day timeline (8 hours). Include Prep, First Look, Ceremony, Family Photos, Portraits, and Reception.",
        proTip: "Wear comfortable shoes. You will be on your feet for 10-12 hours. Stay hydrated."
      },
      {
        id: 28,
        title: "Commercial Photography",
        duration: "30 min",
        video: "https://www.youtube.com/embed/qKJvkY4LzB4",
        objectives: ["Interpreting the brief", "Working with Art Directors", "Licensing and Usage rights", "Invoicing"],
        content: `<p>Commercial photography creates images to sell or promote a product/service. You work for a brand. It starts with a <strong>Creative Brief</strong>. Your job is to execute their vision, not yours (though they hire you for your style).</p><p><strong>Licensing</strong> is where the money is. You don't sell the photo; you 'rent' usage (e.g., 1 year, Billboard, North America). Pricing is based on usage, not time.</p><p>Collaboration is key. You might work with a team of stylists, assistants, and digitechs.</p>`,
        assignment: "Write a mock invoice for a commercial job. Include a Creative Fee (your time) and a Licensing Fee (usage for web/social for 2 years).",
        proTip: "Use software like BlinkBid or various online calculators to estimate usage fees correctly."
      },
      {
        id: 29,
        title: "Editorial & Fashion",
        duration: "25 min",
        video: "https://www.youtube.com/embed/nMhRZfpDFco",
        objectives: ["Storytelling for magazines", "Working with models/agencies", "Mood boards", "Submission process"],
        content: `<p>Editorial is about telling a story for a publication. Fashion sells a lifestyle. It's often more avant-garde and creative than commercial work.</p><p><strong>Mood Boards</strong> are essential communication tools. They show the team the vibe, lighting, and styling before the shoot starts.</p><p>Testing (TFP - Time for Print) with agency models builds your book. Agencies always need fresh photos for their new faces.</p>`,
        assignment: "Create a mood board for a fashion shoot using Pinterest. Include sections for: Lighting, Location, Styling (Wardrobe), and Hair/Makeup.",
        proTip: "Magazines work months in advance. Shoot winter coats in July (Summer) for the Winter issue."
      },
      {
        id: 30,
        title: "Documentary Projects",
        duration: "32 min",
        video: "https://www.youtube.com/embed/xpSVRwvYmJU",
        objectives: ["Long-form storytelling", "Ethics and consent", "Grant writing", "Photo essays"],
        content: `<p>Documentary projects require deep immersion. You might follow a subject for months or years. It's about truth and intimacy.</p><p><strong>Ethics</strong> are paramount. Do you have the right to tell this story? Is your presence altering the reality? Informed consent is crucial.</p><p>Funding often comes from grants or NGOs rather than commercial clients. You must learn to write compelling proposals.</p>`,
        assignment: "Identify a local story (e.g., a fading craft, a community center, a local hero). Plan a 5-photo essay: Opener, Detail, Portrait, Action, Closer.",
        proTip: "Spend time without the camera first. Trust is the currency of documentary photography."
      },
      {
        id: 31,
        title: "Teaching Photography",
        duration: "20 min",
        video: "https://www.youtube.com/embed/dJlhmfOaWO8",
        objectives: ["Workshops and Tours", "Creating digital products", "YouTube/Social content", "Mentoring"],
        content: `<p>Teaching is a great way to diversify income and give back. Leading <strong>Workshops</strong> or photo tours allows you to travel and share knowledge.</p><p>Digital products (Presets, E-books, Courses) provide passive income. They require upfront work but scale indefinitely.</p><p>To teach effectively, you must deconstruct what you do instinctively and explain the 'why', not just the 'how'.</p>`,
        assignment: "Outline a syllabus for a 2-hour beginner workshop. What are the top 3 things they must walk away knowing?",
        proTip: "Don't hold back secrets. Students pay for your insight. The more you give, the more they trust you."
      },
      {
        id: 32,
        title: "Career Sustainability",
        duration: "18 min",
        video: "https://www.youtube.com/embed/dDAi6KCeqKg",
        objectives: ["Avoiding burnout", "Passive income streams", "Adapting to industry changes", "Health and ergonomics"],
        content: `<p>Photography is a marathon. <strong>Burnout</strong> is real. Protect your passion by shooting personal work that has no client attached.</p><p>Diversify. Don't rely on one client or one genre. Mix weddings with commercial, or teaching with stock photography.</p><p>Take care of your body. Heavy gear and hours of editing destroy backs and wrists. Invest in ergonomic chairs, straps, and exercise.</p>`,
        assignment: "Write a 5-year plan. Where do you want your photography business to be? What skills do you need to learn to get there?",
        proTip: "Keep learning. The industry changes fast (Mirrorless, AI, Video). Adapt or become obsolete."
      }
    ]
  }
];
