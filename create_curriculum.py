import json

curriculum = {
    "levels": [
        {
            "id": "beginner",
            "title": "Beginner Level",
            "description": "Master the fundamentals of your camera and the art of seeing.",
            "lessons": [
                {
                    "id": 1,
                    "title": "Camera Anatomy",
                    "duration": "45 min",
                    "objectives": ["Identify camera parts", "Understand modes", "Navigate menus"],
                    "content": "Your camera is a precision instrument. DSLR cameras use a mirror system to reflect light to an optical viewfinder, while mirrorless cameras send the image directly to an electronic viewfinder or LCD. Understanding your camera's mode dial is essential: P (Program) lets the camera choose settings, A/Av (Aperture Priority) lets you control depth of field, S/Tv (Shutter Priority) controls motion, and M (Manual) gives you full creative control.",
                    "pro_tip": "Spend 30 minutes reading your camera manual - it's the best investment.",
                    "assignment": "Take 10 photos in each mode, compare results.",
                    "video": "https://www.youtube.com/embed/LxO-6rlihSg"
                },
                {
                    "id": 2,
                    "title": "Exposure Triangle",
                    "duration": "60 min",
                    "objectives": ["Master ISO, aperture, shutter relationship", "Read histograms"],
                    "content": "The exposure triangle is the foundation of photography. ISO controls sensor sensitivity (100=clean, 3200+=noisy). Aperture (f-stops) controls depth of field - f/1.8 creates blur, f/16 keeps everything sharp. Shutter speed freezes (1/1000s) or blurs (1/30s) motion. These three work together - changing one requires adjusting another.",
                    "pro_tip": "Start in Aperture Priority mode - it's the most versatile.",
                    "assignment": "Photograph same scene at ISO 100, 800, and 3200.",
                    "video": "https://www.youtube.com/embed/YojL7UQTVhc"
                },
                {
                    "id": 3,
                    "title": "Composition Fundamentals",
                    "duration": "45 min",
                    "objectives": ["Apply rule of thirds", "Leading lines", "Framing techniques"],
                    "content": "Great composition transforms snapshots into art. The Rule of Thirds divides your frame into a 3x3 grid - place subjects at intersections. Leading lines guide the eye through your image. Natural frames (doorways, windows) add depth. Look for patterns, then break them. Embrace negative space.",
                    "pro_tip": "Before pressing the shutter, ask 'What's my subject and how do I emphasize it?'",
                    "assignment": "Create 9 photos, each demonstrating a different technique.",
                    "video": "https://www.youtube.com/embed/O8i7OKbWmRM"
                },
                {
                    "id": 4,
                    "title": "Understanding Light",
                    "duration": "50 min",
                    "objectives": ["Identify light quality", "Direction", "Color temperature"],
                    "content": "Photography means 'writing with light.' Hard light (direct sun) creates dramatic shadows. Soft light (cloudy day, shade) flatters portraits. Golden hour (sunrise/sunset) adds warmth. Blue hour offers moody tones. Side lighting reveals texture. Backlighting creates silhouettes.",
                    "pro_tip": "The best light is often free - just wake up early or stay out late.",
                    "assignment": "Photograph the same subject in 5 different lighting conditions.",
                    "video": "https://www.youtube.com/embed/jDCINg5ahlU"
                },
                {
                    "id": 5,
                    "title": "Focus & Depth of Field",
                    "duration": "45 min",
                    "objectives": ["Master autofocus modes", "Create intentional blur"],
                    "content": "Sharp focus draws attention to your subject. Single AF (AF-S) locks focus for still subjects. Continuous AF (AF-C) tracks moving subjects. Back-button focus separates focus from the shutter for more control. Depth of field is controlled by aperture, distance, and focal length. Shallow DOF isolates subjects; deep DOF suits landscapes.",
                    "pro_tip": "Focus on the eyes in portraits - always.",
                    "assignment": "Shoot same portrait at f/1.8 and f/8, compare background blur.",
                    "video": "https://www.youtube.com/embed/34jkJoN8qOI"
                },
                {
                    "id": 6,
                    "title": "White Balance",
                    "duration": "30 min",
                    "objectives": ["Achieve accurate colors", "Use white balance creatively"],
                    "content": "White balance removes unrealistic color casts. The Kelvin scale ranges from warm (2000K candlelight) to cool (10000K shade). Presets (Daylight, Cloudy, Tungsten) work for most situations. Custom white balance ensures accuracy. Shooting RAW lets you adjust WB in post without quality loss.",
                    "pro_tip": "Use 'wrong' white balance creatively - tungsten preset at sunset intensifies orange.",
                    "assignment": "Photograph a sunset using 5 different white balance presets.",
                    "video": "https://www.youtube.com/embed/Df0763NQqJw"
                },
                {
                    "id": 7,
                    "title": "Post-Processing Basics",
                    "duration": "60 min",
                    "objectives": ["Edit photos confidently", "Understand RAW workflow"],
                    "content": "Post-processing is where good photos become great. RAW files contain more data than JPEGs, allowing greater editing flexibility. Start with exposure, then adjust highlights, shadows, whites, and blacks. Add contrast carefully. Straighten horizons. Crop to improve composition. Export at appropriate resolution.",
                    "pro_tip": "Edit with a light hand - if people notice your editing, you've gone too far.",
                    "assignment": "Edit 5 photos using only basic adjustments.",
                    "video": "https://www.youtube.com/embed/6NwAtNeYIzE"
                },
                {
                    "id": 8,
                    "title": "Your First Photo Walk",
                    "duration": "90 min",
                    "objectives": ["Apply all beginner skills", "Real-world scenario"],
                    "content": "A photo walk combines everything you've learned. Scout locations beforehand. Check weather and golden hour times. Pack light but include essentials. Shoot deliberately, not randomly. Review images in-camera. Take breaks to observe without shooting. Curate ruthlessly afterward.",
                    "pro_tip": "The best camera is the one you have with you - consistency beats equipment.",
                    "assignment": "Complete a 2-hour photo walk, select your best 10 images.",
                    "video": "https://www.youtube.com/embed/c9Ph8eo8O4w"
                }
            ]
        },
        {
            "id": "intermediate",
            "title": "Intermediate Level",
            "description": "Expand your creative toolkit and master specific genres.",
            "lessons": [
                {
                    "id": 9,
                    "title": "Advanced Composition",
                    "duration": "60 min",
                    "objectives": ["Master the Golden Ratio", "Utilize Visual Weight", "Break Rules Intentionally"],
                    "content": "Move beyond the Rule of Thirds. The Golden Ratio (Phi) offers a more natural, balanced composition found in nature and classical art. Understand visual weight—how contrast, size, and color draw the eye. Learn dynamic symmetry and the use of negative space to create tension. Finally, learn when and why to break these rules for impact.",
                    "pro_tip": "Use the Fibonacci spiral overlay in your editing software to crop for maximum impact.",
                    "assignment": "Shoot 5 images using the Golden Ratio or Dynamic Symmetry.",
                    "video": "https://www.youtube.com/embed/7ZvyAeGrda0" 
                },
                {
                    "id": 10,
                    "title": "Portrait Photography",
                    "duration": "75 min",
                    "objectives": ["Posing Techniques", "Lighting Setups", "Subject Connection"],
                    "content": "Great portraits are about connection, not just settings. Learn to pose subjects to flatter different body types. Understand the difference between broad and short lighting. key light, fill light, and rim light basics. The most important element is making your subject feel comfortable to capture genuine expressions.",
                    "pro_tip": "Talk to your subject constantly. Silence kills the energy of a shoot.",
                    "assignment": "Photograph 3 different people using natural window light.",
                    "video": "https://www.youtube.com/embed/fT5sDqZ_xQc"
                },
                {
                    "id": 11,
                    "title": "Landscape Photography",
                    "duration": "90 min",
                    "objectives": ["Filter Usage", "Foreground Interest", "Weather Conditions"],
                    "content": "Landscape photography requires patience and planning. Use a tripod for maximum sharpness. Filters like Circular Polarizers cut glare, while Neutral Density (ND) filters allow for longer exposures to smooth water. Always look for strong foreground elements to lead the eye into the grand scene. Bad weather often makes for the best photos.",
                    "pro_tip": "Shoot during the 'Blue Hour' for moody, ethereal landscapes.",
                    "assignment": "Capture a landscape with a prominent foreground element using a tripod.",
                    "video": "https://www.youtube.com/embed/1r1_x8g_wCs"
                },
                {
                    "id": 12,
                    "title": "Street Photography",
                    "duration": "60 min",
                    "objectives": ["Candid Technique", "Ethics", "Storytelling"],
                    "content": "Street photography captures life as it happens. Learn to blend in and shoot from the hip. 'The Decisive Moment' (Cartier-Bresson) is about anticipation. Understand the legal and ethical aspects of photographing strangers. Look for juxtapositions, humor, and emotion in the mundane.",
                    "pro_tip": "Smile. If someone catches you taking their photo, a smile usually defuses the situation.",
                    "assignment": "Spend an hour in a busy area and capture 5 interactions.",
                    "video": "https://www.youtube.com/embed/7M7N2Xw8Z4s"
                },
                {
                    "id": 13,
                    "title": "Flash Photography",
                    "duration": "70 min",
                    "objectives": ["TTL vs Manual", "Bounce Flash", "Off-Camera Techniques"],
                    "content": "Flash isn't just for dark rooms; it's a creative tool. TTL (Through The Lens) is automatic, while Manual gives you consistency. Never point a flash directly at a subject—bounce it off walls or ceilings for soft light. Learn to balance ambient light with flash to make it look natural.",
                    "pro_tip": "Gel your flash to match the ambient light color temperature (e.g., orange gel for tungsten light).",
                    "assignment": "Take a portrait indoors using bounced flash.",
                    "video": "https://www.youtube.com/embed/QAe9Y7sP7q4"
                },
                {
                    "id": 14,
                    "title": "RAW Processing",
                    "duration": "60 min",
                    "objectives": ["Advanced Lightroom", "Local Adjustments", "Masking"],
                    "content": "Deep dive into the power of RAW. Use radial and linear gradients to direct the viewer's eye. Master the tone curve for precise contrast control. Use color grading wheels to inject mood into shadows and highlights. Learn to use the new AI masking tools to select subjects and skies automatically.",
                    "pro_tip": "Dodge and burn (lighten and darken) specific areas to sculpt your image like a painting.",
                    "assignment": "Edit a landscape photo using at least 3 local adjustment masks.",
                    "video": "https://www.youtube.com/embed/F4M_Rph5q3E"
                },
                {
                    "id": 15,
                    "title": "Color Theory",
                    "duration": "45 min",
                    "objectives": ["Color Grading", "Mood", "Harmony"],
                    "content": "Color evokes emotion. Warm colors (red, orange, yellow) feel energetic; cool colors (blue, green) feel calm. Learn complementary (opposite), analogous (adjacent), and monochromatic color harmonies. Use color to separate the subject from the background or to unify a series of images.",
                    "pro_tip": "Study movies to see how color grading sets the mood of a scene.",
                    "assignment": "Create 3 images that demonstrate complementary color schemes.",
                    "video": "https://www.youtube.com/embed/Adj6iL1Qh5A"
                },
                {
                    "id": 16,
                    "title": "Portfolio Building",
                    "duration": "90 min",
                    "objectives": ["Curation", "Sequencing", "Presentation"],
                    "content": "Your portfolio is only as strong as your weakest image. Be ruthless in selection. Sequence your images to tell a story or show flow—start strong and end strong. Tailor your portfolio to your audience. A digital portfolio is essential, but a printed book leaves a lasting impression.",
                    "pro_tip": "Show what you want to shoot, not just what you have shot.",
                    "assignment": "Select your best 12 images and arrange them in a cohesive sequence.",
                    "video": "https://www.youtube.com/embed/Q5qC2Gj_xXk"
                }
            ]
        },
        {
            "id": "advanced",
            "title": "Advanced Level",
            "description": "Refine your technical mastery and develop a unique artistic voice.",
            "lessons": [
                {
                    "id": 17,
                    "title": "Studio Lighting",
                    "duration": "90 min",
                    "objectives": ["Multi-light Setups", "Modifiers", "Lighting Ratios"],
                    "content": "Master the controlled environment of the studio. Understand the roles of Key, Fill, Rim, and Background lights. Experiment with modifiers like softboxes, beauty dishes, and snoots. Learn to calculate lighting ratios (e.g., 2:1, 4:1) to control contrast precisely.",
                    "pro_tip": "Start with one light. Master it before adding a second.",
                    "assignment": "Create a dramatic 'Rembrandt' lighting portrait using a single light source.",
                    "video": "https://www.youtube.com/embed/k_M735j-jQk"
                },
                {
                    "id": 18,
                    "title": "Long Exposure",
                    "duration": "60 min",
                    "objectives": ["Night Photography", "Light Trails", "Star Trails"],
                    "content": "Capture the passage of time. Use a sturdy tripod and a remote release. For light trails, use slow shutter speeds (5-30s) in the city. For stars, use the '500 Rule' to avoid trails, or embrace them with exposures of 30+ minutes. Calculate exposure times for Neutral Density filters properly.",
                    "pro_tip": "Cover your viewfinder during long exposures to prevent light leaks.",
                    "assignment": "Capture light trails of cars on a highway at night.",
                    "video": "https://www.youtube.com/embed/0G2zD_O5A_M"
                },
                {
                    "id": 19,
                    "title": "Macro Photography",
                    "duration": "60 min",
                    "objectives": ["Focus Stacking", "Lighting Small Subjects", "Magnification"],
                    "content": "Explore the unseen world. True macro is 1:1 magnification. Depth of field is razor-thin, so alignment is critical. Use focus stacking (combining multiple images focused at different depths) to get the entire subject sharp. Diffused flash is often necessary to stop motion and provide light.",
                    "pro_tip": "Use a rail system for precise focus adjustments.",
                    "assignment": "Photograph a small insect or flower with 1:1 magnification details.",
                    "video": "https://www.youtube.com/embed/qO7T7n8nN1M"
                },
                {
                    "id": 20,
                    "title": "Product Photography",
                    "duration": "75 min",
                    "objectives": ["White Background", "Lifestyle", "Commercial Standards"],
                    "content": "Product photography drives e-commerce. Master the 'pure white' background shot using a light tent or table. Understand reflection management—controlling highlights on shiny objects. Lifestyle photography places the product in a context to tell a story.",
                    "pro_tip": "Use black cards ('flags') to subtract light and create defining edges on glass or metal.",
                    "assignment": "Photograph a glass bottle with no unwanted reflections.",
                    "video": "https://www.youtube.com/embed/4G2tW5H_xQk"
                },
                {
                    "id": 21,
                    "title": "Creative Techniques",
                    "duration": "60 min",
                    "objectives": ["ICM", "Double Exposure", "Prism Effects"],
                    "content": "Break the mold with experimental techniques. ICM (Intentional Camera Movement) creates painterly abstracts. Double exposures allow you to layer narratives in-camera. Use prisms, copper pipes, or crystals in front of the lens to create flares and distortions.",
                    "pro_tip": "Playfulness is key here. Expect 90% failure rate for 10% magic.",
                    "assignment": "Create an abstract image using Intentional Camera Movement.",
                    "video": "https://www.youtube.com/embed/Yd7S_7FzF_w"
                },
                {
                    "id": 22,
                    "title": "Advanced Retouching",
                    "duration": "90 min",
                    "objectives": ["Frequency Separation", "Compositing", "High-End Skin"],
                    "content": "High-end retouching keeps skin texture while removing blemishes. Learn Frequency Separation to separate color/tone from texture. Dodge and Burn is the industry standard for contouring. Compositing involves combining multiple images—matching perspective, lighting, and noise is crucial.",
                    "pro_tip": "Zoom out frequently. Don't get lost in the pixels.",
                    "assignment": "Retouch a portrait using Frequency Separation.",
                    "video": "https://www.youtube.com/embed/d3W47z9Jqfw"
                },
                {
                    "id": 23,
                    "title": "Artistic Voice",
                    "duration": "60 min",
                    "objectives": ["Finding Your Style", "Creating Series", "Self-Critique"],
                    "content": "Style is the convergence of subject matter, technique, and personal worldview. Don't force it; let it emerge from shooting what you love. Work in series rather than singles to explore themes deeply. Learn to critique your own work objectively, separating emotional attachment from visual success.",
                    "pro_tip": "Write an artist statement. It clarifies your intent.",
                    "assignment": "Outline a concept for a 10-image series.",
                    "video": "https://www.youtube.com/embed/Pj-h6t7Xk6E"
                },
                {
                    "id": 24,
                    "title": "Fine Art Photography",
                    "duration": "60 min",
                    "objectives": ["Conceptual Work", "Exhibitions", "Limited Editions"],
                    "content": "Fine art is about the idea, not just the image. It's photography created in accordance with the vision of the artist as photographer. Understand the market: galleries, limited edition prints, and art fairs. The presentation (paper choice, framing) is part of the art.",
                    "pro_tip": "Visit galleries. See how work is presented in the physical world.",
                    "assignment": "Create one 'conceptual' image that represents an abstract idea (e.g., 'Isolation').",
                    "video": "https://www.youtube.com/embed/2M-yXW-IeVE"
                }
            ]
        },
        {
            "id": "professional",
            "title": "Professional Level",
            "description": "Turn your passion into a sustainable career and business.",
            "lessons": [
                {
                    "id": 25,
                    "title": "Business Foundations",
                    "duration": "60 min",
                    "objectives": ["Pricing", "Contracts", "Legal Structure"],
                    "content": "Passion doesn't pay bills; business does. Set up your legal entity (LLC, Sole Prop). Understand your Cost of Doing Business (CODB) before setting prices. Never work without a contract—it protects both you and the client. Get insurance for your gear and liability.",
                    "pro_tip": "Hire an accountant early. They save you more than they cost.",
                    "assignment": "Calculate your CODB and set a minimum day rate.",
                    "video": "https://www.youtube.com/embed/F3z1_WgC_wM"
                },
                {
                    "id": 26,
                    "title": "Marketing & Branding",
                    "duration": "75 min",
                    "objectives": ["SEO", "Social Media", "Networking"],
                    "content": "You are the brand. Define your unique selling proposition (USP). SEO (Search Engine Optimization) brings clients to your website. Social media is for awareness, but email lists convert. Networking with other vendors (makeup artists, venues) is often more effective than cold ads.",
                    "pro_tip": "Consistency in visual identity across all platforms builds trust.",
                    "assignment": "Audit your Instagram bio and website 'About' page for clarity.",
                    "video": "https://www.youtube.com/embed/I0g1Kq_R-lM"
                },
                {
                    "id": 27,
                    "title": "Wedding Photography",
                    "duration": "90 min",
                    "objectives": ["Timeline Management", "Must-Have Shots", "Albums"],
                    "content": "Weddings are high-stress, high-reward. You are a director, psychologist, and artist. Master the typical timeline. Have a 'shot list' for family formals but be photojournalistic for the rest. Post-wedding workflow (culling thousands of images) must be efficient. Albums are a high-margin upsell.",
                    "pro_tip": "Carry backup gear. Two bodies, dual card slots. No excuses.",
                    "assignment": "Create a sample timeline for an 8-hour wedding day.",
                    "video": "https://www.youtube.com/embed/P_KzRz6P_f4"
                },
                {
                    "id": 28,
                    "title": "Commercial Photography",
                    "duration": "60 min",
                    "objectives": ["Licensing", "Client Management", "Estimates"],
                    "content": "Commercial work is about solving a client's problem. You aren't selling photos; you're selling usage rights. Understand licensing (time, territory, media). Create detailed estimates that include creative fees and production expenses. Pre-production meetings are vital to align expectations.",
                    "pro_tip": "Don't use 'buyout' unless the price is astronomical. License for specific use.",
                    "assignment": "Draft a mock estimate for a small local brand photoshoot.",
                    "video": "https://www.youtube.com/embed/yP7-dM-Mfqo"
                },
                {
                    "id": 29,
                    "title": "Editorial & Fashion",
                    "duration": "60 min",
                    "objectives": ["Working with Teams", "Moodboards", "Submissions"],
                    "content": "Editorial tells a story through fashion. It's a team sport: hair, makeup, stylist, model, assistant. Communication is key. Use moodboards to convey the vision before the shoot. Understand the difference between editorial (story) and commercial (selling product). Submit to magazines effectively.",
                    "pro_tip": "Test shoots (TFP) build your team and portfolio, but know when to stop working for free.",
                    "assignment": "Create a moodboard for a theoretical fashion editorial.",
                    "video": "https://www.youtube.com/embed/8t_L3fX_yGk"
                },
                {
                    "id": 30,
                    "title": "Documentary Projects",
                    "duration": "60 min",
                    "objectives": ["Ethics", "Grants", "Publications"],
                    "content": "Documentary is long-form storytelling. It requires deep access and trust. Ethical considerations are paramount—don't exploit your subjects. Funding often comes from grants and NGOs rather than direct sales. Pitching to editors requires a strong hook and a completed or solid work-in-progress.",
                    "pro_tip": "Audio recording adds a powerful dimension to documentary multimedia projects.",
                    "assignment": "Write a 1-paragraph pitch for a local documentary story.",
                    "video": "https://www.youtube.com/embed/T1_Bw_R-lM" 
                },
                {
                    "id": 31,
                    "title": "Teaching Photography",
                    "duration": "45 min",
                    "objectives": ["Workshops", "Online Courses", "Mentoring"],
                    "content": "Teaching solidifies your own knowledge and diversifies income. Workshops offer hands-on experience. Online courses provide passive income but require heavy upfront production. Mentoring offers deep, personal guidance. You need patience and the ability to break down complex concepts.",
                    "pro_tip": "Don't teach until you are truly an expert. Students can smell inexperience.",
                    "assignment": "Outline a curriculum for a 3-hour beginner workshop.",
                    "video": "https://www.youtube.com/embed/Xq_R-lM_T1"
                },
                {
                    "id": 32,
                    "title": "Career Sustainability",
                    "duration": "45 min",
                    "objectives": ["Multiple Income Streams", "Legacy", "Burnout Prevention"],
                    "content": "A long career requires adaptation. Relying on one type of client is risky. Diversify: shooting, stock, print sales, teaching, consulting. Protect your physical health (back, eyes) and mental health. Archive your work properly—your hard drives are your legacy.",
                    "pro_tip": "Personal projects are the vaccine against professional burnout.",
                    "assignment": "List 5 potential income streams you could develop in the next 2 years.",
                    "video": "https://www.youtube.com/embed/Career_Video"
                }
            ]
        }
    ]
}

with open('photo-site/public/data/curriculum.json', 'w') as f:
    json.dump(curriculum, f, indent=4)
