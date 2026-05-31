document.addEventListener('alpine:init', () => {
    Alpine.data('app', () => ({
        curriculum: { levels: [] },
        currentLevel: 'beginner',
        expandedLesson: null,
        completedLessons: [],
        mobileMenuOpen: false,

        async init() {
            // Load completion status from localStorage
            const saved = localStorage.getItem('completedLessons');
            if (saved) {
                this.completedLessons = JSON.parse(saved);
            }

            // Fetch curriculum data
            try {
                const response = await fetch('data/curriculum.json');
                this.curriculum = await response.json();
                
                // Set initial expanded lesson to the first uncompleted one or the first one
                if (this.curriculum.levels.length > 0) {
                    const firstLevel = this.curriculum.levels[0];
                    const firstLesson = firstLevel.lessons[0];
                    // this.expandedLesson = firstLesson.id; 
                }
            } catch (error) {
                console.error('Error loading curriculum:', error);
            }

            this.loadGallery();
        },

        toggleLesson(id) {
            if (this.expandedLesson === id) {
                this.expandedLesson = null;
            } else {
                this.expandedLesson = id;
            }
        },

        toggleComplete(id) {
            if (this.completedLessons.includes(id)) {
                this.completedLessons = this.completedLessons.filter(l => l !== id);
            } else {
                this.completedLessons.push(id);
                // Celebration effect could go here
            }
            localStorage.setItem('completedLessons', JSON.stringify(this.completedLessons));
        },

        isCompleted(id) {
            return this.completedLessons.includes(id);
        },

        getProgress(levelId) {
            if (!this.curriculum.levels) return 0;
            const level = this.curriculum.levels.find(l => l.id === levelId);
            if (!level) return 0;
            
            const total = level.lessons.length;
            if (total === 0) return 0;
            
            const completedCount = level.lessons.filter(l => this.completedLessons.includes(l.id)).length;
            return Math.round((completedCount / total) * 100);
        },

        loadGallery() {
            const galleryImages = [
                'ansel-adams-clearing-winter-storm-yosemite-bw.jpg',
                'atlanta-skyline-night-light-trails-long-exposure.jpg',
                'blue-jay-in-flight-winter-wildlife.jpg',
                'bw-street-photography-shadows-brick-wall-man-walking.jpg',
                'dramatic-golden-hour-sunset-rocky-shoreline.jpg',
                'macro-closeup-pink-dahlia-flower-center.jpg',
                'function-of-beauty-colorful-bottles-white-background.jpg',
                'dramatic-studio-portrait-woman-dark-background.jpg',
                'vintage-leica-camera-black-and-white-macro.jpg'
            ];

            const grid = document.getElementById('gallery-grid');
            if (!grid) return;

            galleryImages.forEach(img => {
                const div = document.createElement('div');
                div.className = 'aspect-square bg-black border border-white/10 overflow-hidden group relative cursor-pointer';
                div.innerHTML = `
                    <img src="images/${img}" alt="Gallery Image" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0">
                    <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span class="text-swiss-accent font-mono text-xs uppercase tracking-widest border border-swiss-accent px-4 py-2">View Full</span>
                    </div>
                `;
                grid.appendChild(div);
            });
        }
    }));
});
