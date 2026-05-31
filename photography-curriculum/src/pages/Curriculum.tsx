import { useState } from 'react';
import { Clock, BookOpen, Award, ChevronDown, ChevronUp, PlayCircle, CheckCircle, Lightbulb, Target } from 'lucide-react';

interface Lesson {
  id: number;
  title: string;
  videoUrl: string;
  objectives: string[];
  content: string;
  proTip: string;
  assignment: string;
}

interface Level {
  number: number;
  title: string;
  subtitle: string;
  duration: string;
  difficulty: string;
  description: string;
  lessons: Lesson[];
}

const curriculumData: Level[] = [
  {
    number: 1,
    title: 'Beginner Foundation',
    subtitle: 'Essential Technical Competencies',
    duration: '3-4 months',
    difficulty: 'Entry Level',
    description:
      'Establishes essential technical competencies while introducing fundamental concepts of visual composition and photographic seeing.',
    lessons: [
      {
        id: 1,
        title: 'Camera Anatomy & Controls',
        videoUrl: 'https://www.youtube.com/embed/LxO-6rlihSg',
        objectives: [
          'Identify all camera parts (sensor, mirror, shutter, lens mount)',
          'Understand the mode dial (P, A, S, M) functions',
          'Navigate camera menus and format memory cards confidently'
        ],
        content: `Your camera is a precision instrument designed to capture light. Whether you use a DSLR, which uses a mirror system to reflect light to an optical viewfinder, or a mirrorless camera that sends the image directly to an electronic viewfinder or LCD screen, the principles remain the same. The heart of your camera is the sensor, which records the image, but your control over that image comes from understanding the camera's physical interface.

Understanding your camera's mode dial is essential for creative control. 'P' (Program) lets the camera choose settings while allowing some overrides. 'A' or 'Av' (Aperture Priority) gives you control over depth of field, while the camera chooses the shutter speed. 'S' or 'Tv' (Shutter Priority) puts you in charge of motion blur, perfect for sports or waterfalls. Finally, 'M' (Manual) provides full creative control, requiring you to balance all settings yourself. Spend time exploring your camera's menu system - customizing buttons and settings to match your shooting style will make you faster and more confident in the field.`,
        proTip: 'Read your camera manual for 30 minutes - it is the best investment you will make.',
        assignment: 'Take 10 photos in each mode (P, A, S, M) of the same subject and compare the results in metadata.'
      },
      {
        id: 2,
        title: 'The Exposure Triangle',
        videoUrl: 'https://www.youtube.com/embed/YojL7UQTVhc',
        objectives: [
          'Master the relationship between ISO, Aperture, and Shutter Speed',
          'Read and interpret histograms accurately',
          'Understand how exposure affects image quality (noise, blur, depth)'
        ],
        content: `The exposure triangle is the foundation of technical photography. It consists of three variables that determine the brightness of your image: ISO, Aperture, and Shutter Speed. ISO controls your sensor's sensitivity to light. Lower values (ISO 100-400) produce clean, noise-free images, while higher values (ISO 1600+) allow shooting in darker conditions but introduce digital noise.

Aperture, measured in f-stops, controls the amount of light entering the lens and the depth of field. Wide apertures (f/1.8-f/2.8) let in more light and create beautiful background blur (bokeh), while narrow apertures (f/11-f/16) keep everything from foreground to background sharp. Shutter speed freezes or blurs motion. Fast speeds (1/500s+) stop fast-moving action, while slow speeds (1/30s or slower) create motion blur. These three elements work in a reciprocal relationship: changing one requires adjusting another to maintain proper exposure.`,
        proTip: 'Start with Aperture Priority mode - it is the most versatile mode for learning how settings affect the look of your image.',
        assignment: 'Photograph the same scene at ISO 100, 800, and 3200 to observe noise differences. Then shoot a moving object at 1/15s and 1/500s.'
      },
      {
        id: 3,
        title: 'Composition Fundamentals',
        videoUrl: 'https://www.youtube.com/embed/O8i7OKbWmRM',
        objectives: [
          'Apply the Rule of Thirds instinctively',
          'Use leading lines to guide the viewer\'s eye',
          'Master framing techniques and negative space'
        ],
        content: `Great composition transforms ordinary snapshots into compelling images. The Rule of Thirds divides your frame into a 3x3 grid. Placing key subjects at the intersections or along the lines creates more energy and interest than simply centering them. It creates a sense of balance without being static.

Leading lines are another powerful tool, using elements like roads, fences, rivers, or architectural lines to guide the viewer's eye through the image towards your main subject. Natural frames—like doorways, windows, or overhanging tree branches—add depth and context, drawing focus inward. Don't forget negative space; the empty areas around your subject can be just as powerful as the subject itself, creating breathing room and emphasizing simplicity.`,
        proTip: 'Before pressing the shutter, ask yourself "What is my subject and how can I emphasize it?"',
        assignment: 'Create 9 photos, each demonstrating a different composition technique (3x Rule of Thirds, 3x Leading Lines, 3x Framing).'
      },
      {
        id: 4,
        title: 'Understanding Light',
        videoUrl: 'https://www.youtube.com/embed/jDCINg5ahlU',
        objectives: [
          'Identify light quality (hard vs. soft) and direction',
          'Use golden hour effectively',
          'Work with available light in various conditions'
        ],
        content: `Photography literally means "writing with light." Understanding light is essential for creating powerful images. Hard light, typically from direct midday sun, creates dramatic, high-contrast shadows with defined edges. It's great for graphic, bold compositions but can be unflattering for portraits. Soft light, found on overcast days or in open shade, wraps around subjects gently, reducing contrast and smoothing skin textures.

The "Golden Hour"—roughly one hour after sunrise and one hour before sunset—is prized by photographers for its warm, directional, and flattering quality. Side lighting reveals texture and dimension, making it ideal for landscapes and dramatic portraits. Backlighting can create silhouettes or a beautiful rim light effect (halo) around your subject. Learning to "see" light—its direction, color, and intensity—before you even pick up your camera is a crucial skill.`,
        proTip: 'The best light is free - just wake up early or stay out late to catch the golden hour.',
        assignment: 'Photograph the same subject in 5 different lighting conditions (Direct Sun, Open Shade, Window Light, Backlight, Golden Hour).'
      },
      {
        id: 5,
        title: 'Focus & Depth of Field',
        videoUrl: 'https://www.youtube.com/embed/34jkJoN8qOI',
        objectives: [
          'Master autofocus modes (Single vs. Continuous)',
          'Create intentional bokeh effects',
          'Understand hyperfocal distance basics'
        ],
        content: `Sharp focus draws the viewer's attention exactly where you want it. Your camera likely has different focus modes: Single AF (AF-S/One-Shot) locks focus when you half-press the shutter, ideal for stationary subjects. Continuous AF (AF-C/AI Servo) constantly tracks moving subjects, perfect for sports or wildlife. Back-button focus is a pro technique that separates the focusing action from the shutter button, giving you more control and speed.

Depth of field—how much of your image is sharp from front to back—is controlled by three factors: aperture, distance to subject, and focal length. A shallow depth of field (achieved with a wide aperture like f/1.8 and getting close to your subject) isolates the subject against a blurred background (bokeh). A deep depth of field (using a narrow aperture like f/11) is essential for landscapes where you want everything from the foreground rock to the distant mountain to be sharp.`,
        proTip: 'In portraits, always focus on the closest eye - if the eyes are sharp, the portrait works.',
        assignment: 'Shoot the same portrait at f/1.8 and f/8, comparing background blur. Then track a moving subject using Continuous AF.'
      },
      {
        id: 6,
        title: 'White Balance & Color',
        videoUrl: 'https://www.youtube.com/embed/Df0763NQqJw',
        objectives: [
          'Understand color temperature (Kelvin)',
          'Use custom white balance for accuracy',
          'Use white balance creatively to alter mood'
        ],
        content: `Light has color, measured in Kelvin (K). Our eyes adapt automatically, but cameras need help. Daylight is blue-neutral (approx 5500K), while tungsten bulbs are orange (3200K) and shade is very blue (7000K+). Auto White Balance (AWB) is good, but consistent results come from manually selecting the preset that matches your environment (Sunny, Cloudy, Tungsten, etc.).

Understanding white balance allows you to fix color casts—like the orange glow of indoor lights—or use them creatively. For example, using the "Shade" or "Cloudy" setting during a sunset can enhance the warm golden tones. Conversely, using a "Tungsten" setting in daylight will turn the scene cool and blue, often used to simulate night or a cold atmosphere. Mastering this gives you control over the emotional tone of your image.`,
        proTip: 'Shoot in RAW format. It allows you to completely change the White Balance in post-processing without quality loss.',
        assignment: 'Shoot a scene with mixed lighting using AWB, then manually set the WB to match the dominant light source.'
      },
      {
        id: 7,
        title: 'Post-Processing Basics',
        videoUrl: 'https://www.youtube.com/embed/6NwAtNeYIzE',
        objectives: [
          'Navigate a basic digital workflow',
          'Read and adjust histograms in editing software',
          'Apply non-destructive global adjustments'
        ],
        content: `Post-processing is the "digital darkroom" where you refine your raw capture into a finished image. It's not about "fixing" bad photos, but enhancing good ones. The basic workflow involves: importing, culling (selecting the best shots), global adjustments, local adjustments, and exporting.

Start with global adjustments: correct exposure using the histogram to ensure you have detail in shadows and highlights. Adjust White Balance if needed. Use contrast and clarity to add "pop," but be subtle. Saturation and vibrance control color intensity—vibrance is often safer as it protects skin tones from becoming overly orange. Crop to straighten horizons or improve composition. Remember, less is often more. Over-editing can make images look artificial and "crunchy."`,
        proTip: 'Edit your best photos first. It builds confidence and helps you define the style for the rest of the shoot.',
        assignment: 'Take a RAW photo that is slightly underexposed and correct it in software. Compare it to the JPEG version.'
      },
      {
        id: 8,
        title: 'Photo Walk Application',
        videoUrl: 'https://www.youtube.com/embed/c9Ph8eo8O4w',
        objectives: [
          'Apply technical settings in a real-world scenario',
          'Practice "seeing" shots before lifting the camera',
          'Manage camera settings dynamically'
        ],
        content: `A photo walk is the ultimate practice ground. It's about putting all the theory—exposure, composition, light, and focus—into practice simultaneously. The goal isn't just to take photos, but to observe. Walk slowly. Look up, look down, and look behind you. The best shots are often missed because we only look straight ahead.

As you walk, constantly assess the light. Is it changing? Do you need to adjust your ISO? Keep your camera settings in a "ready state" (e.g., Aperture Priority, ISO 400, f/5.6) so you can react quickly. Challenge yourself to find themes: maybe today is about "red objects" or "shadows." This constraints-based approach forces creativity and helps you see the world in a new way.`,
        proTip: 'Wear comfortable shoes and carry only one lens. Limitations force you to be more creative with your composition.',
        assignment: 'Go on a 1-hour photo walk with a specific theme (e.g., "Reflections" or "Texture"). Select your best 5 images.'
      }
    ]
  },
  {
    number: 2,
    title: 'Intermediate Development',
    subtitle: 'Expanded Technical & Creative Skills',
    duration: '4-5 months',
    difficulty: 'Intermediate',
    description:
      'Builds upon foundational competencies through expanded technical mastery, genre exploration, and deepened creative inquiry.',
    lessons: [
      {
        id: 9,
        title: 'Advanced Composition',
        videoUrl: 'https://www.youtube.com/embed/4VDWhbWmPZY',
        objectives: [
          'Utilize dynamic tension and visual balance',
          'Break the rules intentionally for effect',
          'Master layering and depth cues'
        ],
        content: `Once you master the Rule of Thirds, it's time to break it. Advanced composition is about controlling the viewer's eye with more subtlety. Center composition, often avoided by beginners, can be powerful for symmetry and stability (think Wes Anderson movies). "Dynamic tension" uses diagonal lines and conflicting elements to create energy and unease, perfect for street or war photography.

Layering is a key skill: try to include elements in the foreground, middle ground, and background to create a 3D feel in a 2D medium. Shoot through objects to create depth. Use "visual weight"—darker, larger, or sharper objects attract more attention—to balance your frame. If you have a large dark mountain on the left, maybe a small bright moon on the right balances it out.`,
        proTip: 'Use your phone screen or squint your eyes to see the abstract shapes and balance of a scene before shooting.',
        assignment: 'Create a photo that intentionally places the subject in the dead center but still works. Create another using foreground layering.'
      },
      {
        id: 10,
        title: 'Portrait Photography',
        videoUrl: 'https://www.youtube.com/embed/P221mOsOhx8',
        objectives: [
          'Understand classic lighting patterns (Rembrandt, Loop, Butterfly)',
          'Direct and pose subjects confidently',
          'Select appropriate lenses for portraiture'
        ],
        content: `Portraiture is about connection. Technical skills are secondary to making your subject feel comfortable. However, lighting knowledge is crucial. Learn the classic patterns: "Rembrandt" lighting creates a triangle of light on the shadowed cheek (dramatic). "Loop" lighting creates a small shadow of the nose (flattering for most). "Butterfly" lighting places the shadow directly under the nose (glamorous, used in beauty).

Lens choice matters: an 85mm or 50mm lens is standard because wide-angle lenses distort facial features (making noses look bigger), while telephotos compress features flatteringly. When posing, give clear, positive direction. "Chin down slightly," "turn your shoulders," or "breathe through your mouth" are common cues. Watch for posture; having a subject lean slightly towards the camera engages the viewer.`,
        proTip: 'Connect with your subject before you connect with your camera. Talk to them for 5 minutes first.',
        assignment: 'Photograph a friend using window light to recreate "Rembrandt" lighting. Focus on the catchlights in the eyes.'
      },
      {
        id: 11,
        title: 'Landscape Photography',
        videoUrl: 'https://www.youtube.com/embed/v915RnaV60c',
        objectives: [
          'Plan shoots using weather and location apps',
          'Master hyperfocal distance for maximum sharpness',
          'Use filters (Polarizer, ND) effectively'
        ],
        content: `Great landscape photography is 90% planning and patience. Use apps like PhotoPills or The Photographer's Ephemeris to predict exactly where the sun or moon will rise. Scouting locations beforehand helps you find the best compositions without rushing when the light is perfect.

Technically, you often want front-to-back sharpness. This means using a tripod, a narrow aperture (f/11-f/16), and focusing at the "hyperfocal distance"—the point where everything from half that distance to infinity is acceptable sharp. Filters are essential tools: a Circular Polarizer cuts glare from water/leaves and deepens blue skies. A Neutral Density (ND) filter acts like sunglasses for your lens, allowing you to use slow shutter speeds to blur water or clouds even in bright daylight.`,
        proTip: 'Include a foreground element (a rock, flower, or log) to anchor the viewer in the scene and provide scale.',
        assignment: 'Shoot a landscape at sunrise or sunset. Use a tripod and try to get a sharp foreground and background.'
      },
      {
        id: 12,
        title: 'Street Photography',
        videoUrl: 'https://www.youtube.com/embed/Fh6PIafC8wU',
        objectives: [
          'Overcome the fear of photographing strangers',
          'Understand the "Decisive Moment"',
          'Know the legal and ethical basics'
        ],
        content: `Street photography documents the human condition in public spaces. It requires speed, observation, and courage. The concept of the "Decisive Moment" (coined by Henri Cartier-Bresson) is key—it's that split second when all elements (composition, action, light) align perfectly. You have to anticipate it, not just react to it.

Fear is the biggest hurdle. Start by shooting busy areas where you're invisible, or street performers who expect to be photographed. Smile if you make eye contact; it diffuses 90% of tension. Technically, "zone focusing" is a great trick: set your lens to manual focus at 2 meters, aperture at f/8, and just snap when subjects enter that zone. It's faster than autofocus.`,
        proTip: 'Don\'t dress like a pro photographer. Look like a tourist. People ignore tourists.',
        assignment: 'Spend 2 hours in a busy area. Try to capture a gesture or interaction without the subject posing for you.'
      },
      {
        id: 13,
        title: 'Flash Photography',
        videoUrl: 'https://www.youtube.com/embed/r1Ym80_L-Yo',
        objectives: [
          'Balance ambient light with flash',
          'Understand flash sync speed',
          'Modify flash (bounce, diffuse) for soft results'
        ],
        content: `Flash isn't just for dark rooms; it's a powerful tool for controlling contrast. The biggest mistake beginners make is the "deer in headlights" look from direct, on-camera flash. The secret is "bouncing": point your flash at a white ceiling or wall. The light hits the large surface and scatters, returning as soft, flattering light.

Balancing flash with ambient light is a superpower. Use your shutter speed to control the background brightness (ambient) and your aperture/flash power to control the subject brightness (flash). This lets you darken a bright sky while keeping your subject perfectly lit. Be aware of your "sync speed" (usually 1/200s or 1/250s)—if you shoot faster than this with flash, you'll get a black band across your image unless you use High Speed Sync (HSS).`,
        proTip: 'For natural-looking flash, drag the shutter (use a slower speed like 1/60s) to let some background light in.',
        assignment: 'Take a portrait indoors. First with direct flash (bad), then bouncing the flash off a side wall (good). Compare.'
      },
      {
        id: 14,
        title: 'RAW Processing Deep Dive',
        videoUrl: 'https://www.youtube.com/embed/HLnYxbiz-10',
        objectives: [
          'Master local adjustments (brushes, gradients)',
          'Recover shadow and highlight detail effectively',
          'Sharpen and reduce noise correctly'
        ],
        content: `Moving beyond global sliders, local adjustments are where photos become art. Use radial gradients to brighten faces or darken corners (vignette). Use the adjustment brush to selectively increase texture in a rock or saturation in a dress. This selective editing guides the viewer's eye.

RAW files hold immense data. You can often recover details from a bright white sky or a pitch-black shadow. However, be careful with "halos"—glowing edges that appear when you push clarity or HDR effects too far. Sharpening should be the final step, and it should be applied with a "mask" (holding Alt/Option while sliding Masking in Lightroom) so you don't sharpen the noise in the sky/background.`,
        proTip: 'Zoom into 100% when sharpening or reducing noise. Zoom out to fit-screen for color and exposure.',
        assignment: 'Edit a high-contrast landscape. Use a graduated filter to darken the sky without affecting the ground.'
      },
      {
        id: 15,
        title: 'Color Theory in Photography',
        videoUrl: 'https://www.youtube.com/embed/HKtTNOgfhAU',
        objectives: [
          'Use complementary and analogous color schemes',
          'Understand the emotional weight of colors',
          'Color grade images for a cinematic look'
        ],
        content: `Color is a language. Red grabs attention and implies passion or danger. Blue is calming, cold, or melancholy. Yellow is energetic and happy. Understanding these associations helps you tell stories.

Look for color harmonies. "Complementary" colors (opposites on the wheel, like Blue/Orange or Red/Green) create high contrast and vibrancy. This is why the "Teal and Orange" look is so popular in cinema—it separates skin tones (orange) from backgrounds (teal). "Analogous" colors (neighbors, like Green/Blue/Teal) create a harmonious, peaceful mood. In post-processing, "Color Grading" (formerly Split Toning) allows you to inject these moods by tinting shadows blue and highlights gold, for example.`,
        proTip: 'Too many colors create chaos. Try to limit your palette to 2-3 dominant colors for a stronger image.',
        assignment: 'Find a scene with strong complementary colors (e.g., a red car against a green hedge). Enhance this contrast in editing.'
      },
      {
        id: 16,
        title: 'Building a Portfolio',
        videoUrl: 'https://www.youtube.com/embed/i38SKls72E8',
        objectives: [
          'Curate your work ruthlessly (Kill your darlings)',
          'Sequence images for narrative flow',
          'Identify your specific niche/style'
        ],
        content: `A portfolio isn't a dump of everything you've shot; it's a curated gallery of your absolute best work. A portfolio with 10 amazing images is infinitely better than one with 10 amazing and 5 "okay" images. The "okay" ones drag down the perception of the whole. You must be ruthless. If a photo needs an explanation ("it was harder to shoot than it looks"), it probably doesn't belong.

Sequencing matters. The first image must hook the viewer. The last image must leave a lasting impression. The middle should flow, perhaps grouping by color, subject, or mood. Avoid putting two very similar images next to each other. Your portfolio should answer the question: "What kind of photographer are you?" Consistency in style and subject matter attracts clients because they know what to expect.`,
        proTip: 'Show your portfolio to a stranger. They won\'t have the emotional attachment you do and will give honest feedback.',
        assignment: 'Select your best 10 images from the last 6 months. Arrange them in a sequence that flows visually.'
      }
    ]
  },
  {
    number: 3,
    title: 'Advanced Practice',
    subtitle: 'Self-Directed Creative Development',
    duration: '5-6 months',
    difficulty: 'Advanced',
    description:
      'Emphasizes self-directed creative development, professional preparation, and sophisticated technical and conceptual capabilities.',
    lessons: [
      {
        id: 17,
        title: 'Studio Lighting Mastery',
        videoUrl: 'https://www.youtube.com/embed/f-03qwNs9S4',
        objectives: [
          'Construct complex multi-light setups (Key, Fill, Rim, Background)',
          'Control light ratios precisely',
          'Use flags, grids, and snoots to shape light'
        ],
        content: `Studio lighting is about total control. You are building the sun. A standard setup might involve a "Key Light" (main source), a "Fill Light" (to lift shadows), a "Rim/Hair Light" (to separate subject from background), and a "Background Light" (to illuminate the backdrop).

Understanding "Light Ratios" is crucial. A 1:1 ratio is flat lighting (passport photo). A 4:1 ratio means the lit side is 2 stops brighter than the shadow side, creating drama. Modifiers shape the light: Softboxes create soft transitions, while "grids" and "snoots" focus light into tight beams, preventing it from spilling where you don't want it. "Flags" (black boards) block light to deepen shadows, a technique called "negative fill."`,
        proTip: 'Start with just one light. Master it. Only add a second light when you know exactly why the first one isn\'t enough.',
        assignment: 'Create a "low key" portrait where only a sliver of the face is lit, using flags to block spill light.'
      },
      {
        id: 18,
        title: 'Long Exposure & Time',
        videoUrl: 'https://www.youtube.com/embed/7-Xv0RXxi_Q',
        objectives: [
          'Calculate exposure times with 6-stop and 10-stop ND filters',
          'Capture light trails and smooth water',
          'Deal with long exposure noise and stability'
        ],
        content: `Long exposure allows you to manipulate time, turning crashing waves into mist and traffic into rivers of light. This requires a tripod and usually Neutral Density (ND) filters. A "6-stop" ND is great for waterfalls; a "10-stop" (Big Stopper) can turn daytime into a 2-minute exposure, blurring clouds into streaks.

Calculating exposure is math: if your base shutter speed is 1/60s, a 10-stop filter requires shifting 10 stops slower (approx 15 seconds). Use apps to calculate this. You must cover your viewfinder to prevent light leaks. Long exposures heat up the sensor, causing "hot pixels" (noise), so turn on Long Exposure Noise Reduction in camera if shooting JPEGs, or shoot dark frames if shooting RAW for astrophotography.`,
        proTip: 'If it\'s windy, hang your bag on your tripod hook for stability, but ensure the bag itself isn\'t swinging.',
        assignment: 'Find a location with moving water or clouds. Capture a 30+ second exposure using an ND filter.'
      },
      {
        id: 19,
        title: 'Macro Photography',
        videoUrl: 'https://www.youtube.com/embed/YTl9-VWe1xg',
        objectives: [
          'Understand reproduction ratios (1:1 vs 1:2)',
          'Master manual focus for macro',
          'Use focus stacking for deeper depth of field'
        ],
        content: `Macro photography explores the world of the tiny. True macro means a 1:1 reproduction ratio—the subject is the same size on the sensor as in real life. Depth of field becomes razor-thin at these distances (often just millimeters). Autofocus fails here; you must move the camera back and forth physically or use a focus rail to find sharpness.

Because depth of field is so shallow, "Focus Stacking" is a key advanced technique. You take 10-50 photos, shifting focus slightly in each, and merge them in Photoshop/Helicon Focus to get the entire insect or flower sharp. Lighting is hard because you are so close you might block the sun; ring flashes or twin-flashes are standard macro gear.`,
        proTip: 'Wake up early. Insects are cold-blooded and move much slower (or stay still) in the cool morning air.',
        assignment: 'Photograph a small object (coin, flower) filling the frame. Try focus stacking 3 images to get more of it sharp.'
      },
      {
        id: 20,
        title: 'Product Photography',
        videoUrl: 'https://www.youtube.com/embed/f_vF3J1ayww',
        objectives: [
          'Control reflections on shiny surfaces',
          'Style products for commercial appeal',
          'Create pure white backgrounds (255, 255, 255)'
        ],
        content: `Product photography is physics. It's about "The Family of Angles"—understanding that light reflects off a shiny surface at the same angle it hits it. To light a glass bottle without ugly glare, you don't light the bottle; you light the reflection that appears in the bottle.

Commercial work often requires a "pure white" background. This isn't just a white wall; it's a backlit surface that is overexposed until it clips to pure white (RGB 255, 255, 255), making it easy to drop the image into a magazine layout. Styling is tedious: cleaning dust, positioning labels, and using "dulling spray" to tone down highlights are 90% of the job.`,
        proTip: 'Use black cards (negative fill) on the sides of glass objects to define their edges against a white background.',
        assignment: 'Photograph a glass of liquid or a shiny bottle. Aim for clean highlights and defined edges with no unwanted reflections.'
      },
      {
        id: 21,
        title: 'Creative & Experimental',
        videoUrl: 'https://www.youtube.com/embed/HRw4apJJg1g',
        objectives: [
          'Experiment with Intentional Camera Movement (ICM)',
          'Try double exposures (in-camera or post)',
          'Use prisms and copper pipes for flare effects'
        ],
        content: `This lesson is about play. Intentional Camera Movement (ICM) involves using a slow shutter speed (e.g., 0.5s) and panning vertically (for trees) or horizontally (for seascapes) to create an abstract, painterly effect. It's hit-or-miss, so shoot a lot.

Double exposure allows you to layer a silhouette with a texture (like a portrait filled with tree branches). Many cameras do this internally, showing you the overlay live. Creative props like holding a glass prism, a CD, or a copper pipe in front of the lens can create beautiful, organic flares and reflections that standard filters cannot mimic. This adds a "dreamy" quality that is popular in wedding and portrait work.`,
        proTip: 'Don\'t just move the camera randomly for ICM. Follow the lines of the subject (e.g., vertical pan for a forest).',
        assignment: 'Create an abstract image using Intentional Camera Movement that still retains the color and feel of the location.'
      },
      {
        id: 22,
        title: 'High-End Retouching',
        videoUrl: 'https://www.youtube.com/embed/muXeSghtLwE',
        objectives: [
          'Perform Frequency Separation for skin',
          'Master Dodge and Burn for contouring',
          'Color grade with gradient maps'
        ],
        content: `Professional beauty retouching never blurs the skin. Blurring looks fake. Instead, we use "Frequency Separation," which splits the image into two layers: one for Texture (pores, fine lines) and one for Color/Tone. You can smooth the skin tone without losing the pore texture.

"Dodge and Burn" is digital contouring. You lighten highlights (dodge) and darken shadows (burn) to shape the face and body, adding 3D dimensionality. It takes patience but yields the most professional results. Finally, Gradient Maps are a powerful way to color grade, mapping specific colors to shadows and highlights for a unified color palette.`,
        proTip: 'Take a break every 15 minutes. Your eyes adapt to color and contrast, making you over-edit. Reset your eyes.',
        assignment: 'Retouch a portrait using Frequency Separation. Remove blemishes but keep the skin texture intact.'
      },
      {
        id: 23,
        title: 'Architectural Photography',
        videoUrl: 'https://www.youtube.com/embed/LxO-6rlihSg',
        objectives: [
          'Correct perspective distortion (Keystoning)',
          'Balance interior and exterior light',
          'Find abstract geometry in structures'
        ],
        content: `Architectural photography demands precision. Vertical lines must be vertical. If you tilt your camera up to capture a tall building, the lines converge (keystoning). You can fix this with a Tilt-Shift lens (expensive) or in post-processing (Transform tools), but you lose resolution when cropping. Shoot wider than you need to allow room for correction.

For interiors, the challenge is dynamic range: the windows are bright, the room is dark. You must bracket exposures (HDR) or use flash to lift the interior brightness to match the window view. Compositionally, look for symmetry, leading lines, and the way light interacts with the building's form at different times of day.`,
        proTip: 'Shoot from waist height (or lower) for interiors. Eye-level often makes furniture look awkward and floors look huge.',
        assignment: 'Photograph a building exterior. Ensure all vertical lines are perfectly straight in the final edit.'
      },
      {
        id: 24,
        title: 'Night & Astrophotography',
        videoUrl: 'https://www.youtube.com/embed/7-Xv0RXxi_Q',
        objectives: [
          'Photograph the Milky Way (Rule of 500)',
          'Manage high ISO noise in nightscapes',
          'Focus to infinity in total darkness'
        ],
        content: `Shooting the stars requires pushing gear to the limit. You need a wide aperture (f/2.8 or wider), high ISO (3200-6400), and a long shutter speed. But not too long! The earth rotates. The "Rule of 500" (500 divided by your focal length) tells you the max seconds you can expose before stars turn into trails. For a 24mm lens, that's about 20 seconds.

Focusing is the hardest part. Autofocus doesn't work. You must use manual focus, magnify your Live View on a bright star, and adjust until it's a pinpoint. Light pollution is your enemy; find dark skies using maps like Dark Site Finder. Include a foreground element (tree, mountain) and "light paint" it with a flashlight for a split second to make it visible against the stars.`,
        proTip: 'Turn down your LCD brightness to the minimum. In the dark, a normal screen looks bright, making you underexpose your photos.',
        assignment: 'Attempt a shot of the night sky. Try to get sharp stars (no trails) and a visible foreground.'
      }
    ]
  },
  {
    number: 4,
    title: 'Professional Development',
    subtitle: 'Career Advancement & Specialization',
    duration: 'Ongoing',
    difficulty: 'Professional',
    description:
      'Represents continued growth following initial program completion, emphasizing career advancement, specialized expertise, and business acumen.',
    lessons: [
      {
        id: 25,
        title: 'Business & Legal Basics',
        videoUrl: 'https://www.youtube.com/embed/i38SKls72E8',
        objectives: [
          'Understand copyright and licensing models',
          'Create solid contracts and model releases',
          'Calculate Cost of Doing Business (CODB)'
        ],
        content: `Being a pro is 20% shooting and 80% business. You must understand copyright: you own your images the moment you snap them, but clients pay for "usage" (licensing). A billboard ad costs more than a social media post. Never give away copyright (ownership) unless the price is astronomical.

Contracts are non-negotiable. They protect you and the client. They must define deliverables, timelines, payment schedules, and usage rights. "Model Releases" are required if you want to sell images of people commercially. Finally, calculate your CODB. If you don't know how much it costs you to keep the lights on and gear insured, you can't price your work profitably.`,
        proTip: 'Never work without a deposit (retainer). It commits the client and protects your calendar.',
        assignment: 'Draft a basic service contract or download a template and customize it for a theoretical job.'
      },
      {
        id: 26,
        title: 'Marketing & Branding',
        videoUrl: 'https://www.youtube.com/embed/i38SKls72E8',
        objectives: [
          'Define your target client avatar',
          'Build a cohesive brand identity',
          'Leverage social media and SEO'
        ],
        content: `You are the brand. Your website, your Instagram, your emails, and your attire on set all communicate value. Define your ideal client: Are they high-end brides? Corporate marketing directors? Small business owners? Tailor your language and imagery to appeal specifically to them.

Generalists struggle; specialists thrive. "I shoot everything" sounds desperate. "I specialize in food photography for farm-to-table restaurants" sounds premium. SEO (Search Engine Optimization) is vital for local businesses. Ensure your website ranks for "Portrait Photographer [Your City]." Networking—actual face-to-face relationship building—often yields better clients than random Instagram likes.`,
        proTip: 'Your "About Me" page is the second most visited page on your site. Make it personal and client-focused.',
        assignment: 'Write a 1-paragraph bio that clearly states who you are, what you shoot, and who you serve.'
      },
      {
        id: 27,
        title: 'Wedding Photography',
        videoUrl: 'https://www.youtube.com/embed/5xHVEqr9LWY',
        objectives: [
          'Manage timeline and client expectations',
          'Master off-camera flash for receptions',
          'Create a shot list and backup workflow'
        ],
        content: `Weddings are high-pressure, live events. You have one chance to get the kiss, the ring, the first dance. Preparation is key. You need a shot list (family formals are chaotic without one) and a solid timeline aimed at getting the best light for portraits.

You must be a master of all trades: landscape (venue), macro (rings), portrait (couple), documentary (candid), and action (dancing). Lighting receptions is tough; dark halls require setting up off-camera flashes in corners to rim-light the dance floor. Redundancy is critical: shoot on dual card slots. If a card corrupts and you lose a wedding, your career is over.`,
        proTip: 'Wear comfortable, professional black clothes and silent shoes. You want to blend in, not draw attention.',
        assignment: 'Assist a wedding photographer as a "second shooter" to experience the pace without the primary pressure.'
      },
      {
        id: 28,
        title: 'Editorial & Fashion',
        videoUrl: 'https://www.youtube.com/embed/P221mOsOhx8',
        objectives: [
          'Understand the difference between catalogue and editorial',
          'Work with a creative team (HMUA, Stylist)',
          'Create mood boards and treatments'
        ],
        content: `Fashion photography falls into two camps: Catalogue (clean, simple, sells the clothes) and Editorial (moody, story-driven, sells a lifestyle/brand). Editorial allows for immense creativity but often pays less (in "tearsheets" or prestige) than boring e-commerce work.

You are the director. You lead a team including hair/makeup artists (HMUA), wardrobe stylists, and models. Communication is vital. You create "Mood Boards" beforehand to ensure everyone is on the same visual page. Lighting is often edgier—hard shadows, colored gels, and unusual angles are welcome here.`,
        proTip: 'Test with modeling agencies. They need photos for their new faces (new models), and you need practice.',
        assignment: 'Create a mood board for a theoretical fashion shoot. Include lighting, styling, posing, and location references.'
      },
      {
        id: 29,
        title: 'Documentary & Photojournalism',
        videoUrl: 'https://www.youtube.com/embed/Fh6PIafC8wU',
        objectives: [
          'Tell a visual story without interfering',
          'Follow ethical guidelines of truth',
          'Curate a photo essay (establishing, detail, portrait)'
        ],
        content: `Photojournalism is about truth. You document reality. You do not move objects, pose subjects, or clone things out in Photoshop. Ethics are paramount. Documentary photography is similar but allows for longer-term, subjective storytelling.

A photo essay needs structure: An "Establishing Shot" sets the scene. "Portraits" introduce the characters. "Action Shots" show what they do. "Detail Shots" provide texture/context. A "Closer" ends the story. You must become a fly on the wall, spending enough time that subjects forget you are there and act naturally.`,
        proTip: 'Get close, then get closer. As Robert Capa said, "If your pictures aren\'t good enough, you aren\'t close enough."',
        assignment: 'Document a day in the life of someone with an interesting job or hobby (artist, baker, mechanic).'
      },
      {
        id: 30,
        title: 'Fine Art & Printing',
        videoUrl: 'https://www.youtube.com/embed/i38SKls72E8',
        objectives: [
          'Understand color spaces (sRGB vs AdobeRGB vs ProPhoto)',
          'Calibrate your monitor for print',
          'Select paper types (Matte, Luster, Rag)'
        ],
        content: `A photo isn't finished until it's printed. Screens are backlit and forgiving; paper is reflective and unforgiving. You must manage color. Shoot in AdobeRGB or ProPhoto RGB to capture max color, but convert to sRGB for web. For print, keep the wider gamut. Monitor calibration is mandatory—if your screen is too bright or blue, your prints will come out dark and yellow.

Paper choice changes the emotion. "Glossy" punches contrast and saturation. "Matte" or "Cotton Rag" feels artistic and soft but has lower contrast (blacks are dark gray). "Soft Proofing" in software simulates how the print will look on specific paper, allowing you to adjust before wasting ink.`,
        proTip: 'Leave a border. It makes handling prints easier and adds perceived value when signing/framing.',
        assignment: 'Print one of your best images on high-quality fine art paper. Compare it to the screen version.'
      },
      {
        id: 31,
        title: 'Client Workflow & Experience',
        videoUrl: 'https://www.youtube.com/embed/i38SKls72E8',
        objectives: [
          'Map the client journey from inquiry to delivery',
          'Use CRM software to automate communication',
          'Manage expectations to avoid "scope creep"'
        ],
        content: `Great photos get you the first job; great experience gets you the referral. Map your workflow: Inquiry -> Consultation -> Booking/Contract -> Shoot Guide -> The Shoot -> Sneak Peeks -> Delivery -> Thank You/Review Request.

Use a CRM (like HoneyBook or Dubsado) to automate emails. Clients shouldn't have to ask "what's next?" Prevent "scope creep" (clients asking for more than they paid for) by being clear in your contract. Under-promise and over-deliver. If you say photos take 4 weeks, deliver in 2. That surprise creates delight.`,
        proTip: 'Send a "Shoot Guide" before the session with tips on what to wear and what to expect. It calms nerves.',
        assignment: 'Map out your ideal client workflow on paper, step-by-step. Identify where you can automate or add value.'
      },
      {
        id: 32,
        title: 'Final Portfolio Review',
        videoUrl: 'https://www.youtube.com/embed/i38SKls72E8',
        objectives: [
          'Conduct a ruthless self-assessment',
          'Identify gaps in your body of work',
          'Prepare a digital and physical portfolio presentation'
        ],
        content: `This is the capstone. Look at your work from Lesson 1 to now. The growth should be visible. Your portfolio should now be tight, cohesive, and technically flawless. Remove anything that isn't a "Hell Yes."

Identify gaps. Do you have great portraits but no environment? Great light but boring compositions? Fill those gaps. Your final portfolio should be targeted. If you want to shoot sports, show sports. Don't show flowers. Preparing for a review means having a clean website, maybe a printed book, and a clear "elevator pitch" about who you are as an artist.`,
        proTip: 'Your portfolio is a living document. It is never finished. Update it every 3-6 months.',
        assignment: 'Assemble your final portfolio of 20 images. Write a statement defining your style and future goals.'
      }
    ]
  },
];

export default function Curriculum() {
  const [expandedLevel, setExpandedLevel] = useState<number | null>(1);
  const [expandedLesson, setExpandedLesson] = useState<number | null>(null);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);

  const toggleLesson = (lessonId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedLesson(expandedLesson === lessonId ? null : lessonId);
  };

  const toggleComplete = (lessonId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(completedLessons.filter(id => id !== lessonId));
    } else {
      setCompletedLessons([...completedLessons, lessonId]);
    }
  };

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="py-xl border-b border-surface-border">
        <div className="container-swiss">
          <div className="max-w-3xl">
            <p className="text-accent font-mono text-caption mb-2">FOUR-LEVEL PROGRESSION</p>
            <h1 className="text-heading-l text-text-primary mb-6">Photography Curriculum</h1>
            <p className="text-body-l text-text-secondary">
              A structured framework guiding learners from foundational competencies through 
              professional practice. Each level builds upon previous learning while introducing 
              new concepts, techniques, and creative challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Curriculum Levels */}
      <section className="py-xl">
        <div className="container-swiss">
          <div className="space-y-8">
            {curriculumData.map((level) => {
              // Calculate progress
              const levelLessonIds = level.lessons.map(l => l.id);
              const completedCount = levelLessonIds.filter(id => completedLessons.includes(id)).length;
              const progressPercent = Math.round((completedCount / level.lessons.length) * 100);

              return (
                <div
                  key={level.number}
                  className="border border-surface-border hover:border-accent transition-colors"
                >
                  {/* Level Header */}
                  <button
                    onClick={() => setExpandedLevel(expandedLevel === level.number ? null : level.number)}
                    className="w-full p-8 flex items-start justify-between text-left"
                  >
                    <div className="flex gap-6">
                      <span className="text-accent font-mono text-heading-m">
                        0{level.number}
                      </span>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h2 className="text-heading-m text-text-primary">{level.title}</h2>
                            <p className="text-body-m text-text-secondary mt-1">{level.subtitle}</p>
                          </div>
                          {/* Progress Bar Mini */}
                          <div className="hidden md:block text-right">
                             <span className="text-accent font-mono text-sm">{progressPercent}% Complete</span>
                             <div className="w-32 h-1 bg-surface-elevated mt-2">
                               <div className="h-full bg-accent transition-all duration-500" style={{ width: `${progressPercent}%` }} />
                             </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-4 mt-4">
                          <span className="flex items-center gap-2 text-caption text-text-muted">
                            <Clock size={14} /> {level.duration}
                          </span>
                          <span className="flex items-center gap-2 text-caption text-text-muted">
                            <Award size={14} /> {level.difficulty}
                          </span>
                          <span className="flex items-center gap-2 text-caption text-text-muted">
                            <BookOpen size={14} /> {level.lessons.length} Lessons
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-text-secondary ml-4">
                      {expandedLevel === level.number ? (
                        <ChevronUp size={24} />
                      ) : (
                        <ChevronDown size={24} />
                      )}
                    </div>
                  </button>

                  {/* Level Content */}
                  {expandedLevel === level.number && (
                    <div className="border-t border-surface-border bg-surface-card">
                      <div className="p-4 md:p-8">
                        <p className="text-body-l text-text-secondary mb-8 max-w-3xl">
                          {level.description}
                        </p>

                        <div className="space-y-4">
                          {level.lessons.map((lesson) => {
                            const isCompleted = completedLessons.includes(lesson.id);
                            return (
                              <div 
                                key={lesson.id}
                                className={`border transition-all ${isCompleted ? 'border-green-500/30 bg-green-500/5' : 'border-surface-border bg-background'}`}
                              >
                                <button
                                  onClick={(e) => toggleLesson(lesson.id, e)}
                                  className="w-full p-4 flex items-center justify-between text-left hover:bg-surface-elevated transition-colors"
                                >
                                  <div className="flex items-center gap-4">
                                    {isCompleted ? (
                                      <CheckCircle size={20} className="text-green-500" />
                                    ) : (
                                      <PlayCircle size={20} className="text-accent" />
                                    )}
                                    <div>
                                      <span className="font-mono text-caption text-text-muted mr-3">
                                        LESSON {lesson.id}
                                      </span>
                                      <span className={`text-body-l font-medium ${isCompleted ? 'text-text-muted line-through' : 'text-text-primary'}`}>
                                        {lesson.title}
                                      </span>
                                    </div>
                                  </div>
                                  {expandedLesson === lesson.id ? (
                                    <ChevronUp size={20} className="text-text-secondary" />
                                  ) : (
                                    <ChevronDown size={20} className="text-text-secondary" />
                                  )}
                                </button>

                                {expandedLesson === lesson.id && (
                                  <div className="p-4 md:p-8 pt-0 border-t border-surface-border animate-fadeIn">
                                    <div className="grid lg:grid-cols-2 gap-8 mt-6">
                                      {/* Left Column: Video & Key Points */}
                                      <div>
                                        <div className="aspect-video w-full bg-black rounded overflow-hidden mb-6 shadow-lg">
                                          <iframe 
                                            src={lesson.videoUrl}
                                            title={lesson.title}
                                            className="w-full h-full"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                          />
                                        </div>
                                        
                                        <div className="bg-surface p-6 border border-surface-border">
                                          <h4 className="flex items-center gap-2 text-text-primary font-medium mb-4">
                                            <Target size={18} className="text-accent" /> Learning Objectives
                                          </h4>
                                          <ul className="space-y-2">
                                            {lesson.objectives.map((obj, i) => (
                                              <li key={i} className="flex gap-3 text-body-s text-text-secondary">
                                                <span className="text-accent mt-1.5">•</span>
                                                {obj}
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      </div>

                                      {/* Right Column: Content & Assignment */}
                                      <div className="space-y-6">
                                        <div className="prose prose-invert max-w-none">
                                          <h3 className="text-heading-s text-text-primary mb-4">{lesson.title}</h3>
                                          <div className="text-body-m text-text-secondary whitespace-pre-line">
                                            {lesson.content}
                                          </div>
                                        </div>

                                        <div className="bg-accent/10 border border-accent/20 p-6 rounded">
                                          <h4 className="flex items-center gap-2 text-accent font-bold mb-2">
                                            <Lightbulb size={18} /> Pro Tip
                                          </h4>
                                          <p className="text-text-primary italic">"{lesson.proTip}"</p>
                                        </div>

                                        <div className="bg-surface border border-surface-border p-6">
                                          <p className="text-caption font-mono text-text-muted mb-2">PRACTICAL ASSIGNMENT</p>
                                          <p className="text-text-primary font-medium">{lesson.assignment}</p>
                                        </div>

                                        <button 
                                          onClick={(e) => toggleComplete(lesson.id, e)}
                                          className={`w-full py-3 px-4 flex items-center justify-center gap-2 font-medium transition-colors ${
                                            isCompleted 
                                              ? 'bg-surface border border-surface-border text-text-secondary hover:text-red-400' 
                                              : 'bg-accent text-black hover:bg-accent-hover'
                                          }`}
                                        >
                                          {isCompleted ? (
                                            <>Mark as Incomplete</>
                                          ) : (
                                            <>Mark Lesson Complete <CheckCircle size={18} /></>
                                          )}
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Assessment Section */}
      <section className="py-xl bg-surface-card border-y border-surface-border">
        <div className="container-swiss">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <p className="text-accent font-mono text-caption mb-2">ASSESSMENT FRAMEWORK</p>
              <h2 className="text-heading-m text-text-primary mb-6">
                Balanced Evaluation
              </h2>
              <p className="text-body-l text-text-secondary mb-6">
                Assessment balances evaluation of technical proficiency with recognition of 
                creative development, acknowledging that meaningful photographic practice 
                integrates both dimensions.
              </p>
              <ul className="space-y-4">
                {[
                  'Technical Proficiency: Exposure, focus, color, processing',
                  'Creative Development: Composition, originality, expression',
                  'Professional Practice: Business acumen, presentation',
                  'Continuous portfolio reviews and peer critiques',
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-body-m text-text-secondary">
                    <span className="text-accent">-</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-accent font-mono text-caption mb-2">PERFORMANCE LEVELS</p>
              <h2 className="text-heading-m text-text-primary mb-6">
                Five-Level Scale
              </h2>
              <div className="space-y-4">
                {[
                  { level: 'Outstanding', desc: 'Exceptional work with distinctive creative vision' },
                  { level: 'Highly Successful', desc: 'Strong capabilities and creative engagement' },
                  { level: 'Successful', desc: 'Meeting requirements with competent execution' },
                  { level: 'Not Yet Successful', desc: 'Partial understanding with significant gaps' },
                  { level: 'Requirements Not Met', desc: 'Work fails to address basic objectives' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-surface-border">
                    <span className="text-body-m text-text-primary">{item.level}</span>
                    <span className="text-caption text-text-muted">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-l border-t border-surface-border">
        <div className="container-swiss text-center">
          <p className="text-caption text-text-muted">
            Photography Curriculum - College-Level Education
          </p>
        </div>
      </footer>
    </main>
  );
}