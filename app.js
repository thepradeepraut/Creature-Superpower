// Creatures Data - All 100 creatures with their superpowers
const creaturesData = {
  land: [
    {id: 1, name: "Ant", superpower: "Weather Prediction", description: "Can sense atmospheric pressure changes and predict rain 24-48 hours in advance using specialized mechanoreceptors in antennae", habitat: "land", emoji: "🐜"},
    {id: 2, name: "Gecko", superpower: "Wall-Crawling", description: "Can walk on any surface using millions of microscopic setae that exploit van der Waals molecular forces", habitat: "land", emoji: "🦎"},
    {id: 3, name: "Tardigrade", superpower: "Indestructibility", description: "Can survive extreme temperatures, radiation, and space vacuum by entering cryptobiosis state", habitat: "land", emoji: "🔬"},
    {id: 4, name: "Elephant", superpower: "Infrasound Communication", description: "Communicates across 6+ miles using low-frequency sounds below human hearing range", habitat: "land", emoji: "🐘"},
    {id: 5, name: "Arctic Fox", superpower: "Seasonal Camouflage", description: "Changes fur color from brown to white seasonally for perfect year-round camouflage", habitat: "land", emoji: "🦊"},
    {id: 6, name: "Dung Beetle", superpower: "Super Strength", description: "Can pull 1,141 times its body weight - strongest animal relative to size", habitat: "land", emoji: "🪲"},
    {id: 7, name: "Star-Nosed Mole", superpower: "Ultra-Fast Touch", description: "Identifies and consumes prey in under 120 milliseconds using star-shaped nose", habitat: "land", emoji: "⭐"},
    {id: 8, name: "Bombardier Beetle", superpower: "Chemical Weapon", description: "Sprays boiling 212°F chemical mixture with pinpoint accuracy at predators", habitat: "land", emoji: "💥"},
    {id: 9, name: "Leafhopper", superpower: "Super Jump", description: "Can jump 115 times body length - equivalent human jumping 690 feet", habitat: "land", emoji: "🦗"},
    {id: 10, name: "Spitting Cobra", superpower: "Venom Projectile", description: "Accurately sprays venom up to 8 feet to blind attackers", habitat: "land", emoji: "🐍"},
    {id: 11, name: "Horned Lizard", superpower: "Blood Squirting", description: "Shoots blood from eyes up to 5 feet as defense mechanism", habitat: "land", emoji: "🦎"},
    {id: 12, name: "Basilisk Lizard", superpower: "Water Walking", description: "Runs across water using surface tension and rapid leg movement", habitat: "land", emoji: "🦎"},
    {id: 13, name: "Reindeer", superpower: "UV Vision", description: "Can see ultraviolet light to spot food and predators in Arctic conditions", habitat: "land", emoji: "🦌"},
    {id: 14, name: "Bloodhound", superpower: "Super Scent", description: "Has 230 million scent receptors - 40x more effective than human smell", habitat: "land", emoji: "🐕"},
    {id: 15, name: "Honeybee", superpower: "Magnetic Navigation", description: "Senses Earth's magnetic field and electrical fields of flowers for navigation", habitat: "land", emoji: "🐝"},
    {id: 16, name: "Cheetah", superpower: "Lightning Acceleration", description: "Accelerates 0-60 mph in 3 seconds with specialized body structure", habitat: "land", emoji: "🐆"},
    {id: 17, name: "Chameleon", superpower: "Color-Changing Camouflage", description: "Changes skin color using chromatophores to blend with surroundings", habitat: "land", emoji: "🦎"},
    {id: 18, name: "Wood Frog", superpower: "Freeze Survival", description: "Survives being frozen solid by producing antifreeze compounds in blood", habitat: "land", emoji: "🐸"},
    {id: 19, name: "African Spiny Mouse", superpower: "Scarless Healing", description: "Regenerates skin, hair follicles, cartilage without leaving scars", habitat: "land", emoji: "🐭"},
    {id: 20, name: "Desert Ant", superpower: "Solar Navigation", description: "Uses polarized light patterns and internal pedometer for desert navigation", habitat: "land", emoji: "🐜"},
    {id: 21, name: "Pangolin", superpower: "Armored Defense", description: "Has impenetrable keratin scales and rolls into defensive ball", habitat: "land", emoji: "🦔"},
    {id: 22, name: "Polar Bear", superpower: "Thermal Insulation", description: "Hollow fur and black skin maximize heat retention in Arctic", habitat: "land", emoji: "🐻‍❄️"},
    {id: 23, name: "Salamander", superpower: "Limb Regeneration", description: "Regrows lost limbs, tails, organs multiple times throughout life", habitat: "land", emoji: "🦎"},
    {id: 24, name: "Thorny Devil", superpower: "Water Collection", description: "Channels water through skin grooves directly to mouth from any body part", habitat: "land", emoji: "🦎"},
    {id: 25, name: "Honey Badger", superpower: "Fearless Aggression", description: "Immune to most venoms, attacks animals many times its size", habitat: "land", emoji: "🦡"},
    {id: 26, name: "Leafcutter Ant", superpower: "Agriculture", description: "Cultivates fungus gardens using cut leaves as fertilizer", habitat: "land", emoji: "🐜"},
    {id: 27, name: "Naked Mole Rat", superpower: "Pain Immunity", description: "Immune to acid pain and cancer, survives 18 minutes without oxygen", habitat: "land", emoji: "🐭"},
    {id: 28, name: "Sloth", superpower: "Slow Motion Stealth", description: "Moves so slowly algae grows on fur providing perfect camouflage", habitat: "land", emoji: "🦥"},
    {id: 29, name: "Wolverine", superpower: "Unstoppable Tenacity", description: "Drives away bears and takes down prey 5 times its size", habitat: "land", emoji: "🦫"},
    {id: 30, name: "Snow Leopard", superpower: "Mountain Agility", description: "Leaps 50 feet horizontally using powerful legs and tail balance", habitat: "land", emoji: "🐆"},
    {id: 31, name: "Fennec Fox", superpower: "Desert Survival", description: "Oversized ears dissipate heat and hear insects underground", habitat: "land", emoji: "🦊"},
    {id: 32, name: "Kangaroo Rat", superpower: "Water Independence", description: "Never drinks water, gets all moisture from dry seeds", habitat: "land", emoji: "🐭"},
    {id: 33, name: "Mountain Goat", superpower: "Vertical Climbing", description: "Climbs near-vertical cliffs using specially adapted hooves", habitat: "land", emoji: "🐐"},
    {id: 34, name: "Poison Dart Frog", superpower: "Lethal Toxin", description: "Skin toxins powerful enough to kill 10 adult humans", habitat: "land", emoji: "🐸"}
  ],
  water: [
    {id: 35, name: "Electric Eel", superpower: "Electric Shock Generation", description: "Generates up to 860 volts using 6,000 electrocytes arranged like batteries", habitat: "water", emoji: "⚡"},
    {id: 36, name: "Octopus", superpower: "Master of Disguise", description: "Changes color, texture, shape to mimic objects and creatures with precision", habitat: "water", emoji: "🐙"},
    {id: 37, name: "Axolotl", superpower: "Ultimate Regeneration", description: "Regrows entire limbs, organs, brain parts without scarring", habitat: "water", emoji: "🦎"},
    {id: 38, name: "Shark", superpower: "Electroreception", description: "Detects electrical fields from other animals using ampullae of Lorenzini", habitat: "water", emoji: "🦈"},
    {id: 39, name: "Dolphin", superpower: "Sonar Navigation", description: "Uses echolocation to detect golf ball-sized objects from football field away", habitat: "water", emoji: "🐬"},
    {id: 40, name: "Pistol Shrimp", superpower: "Cavitation Bubble Weapon", description: "Creates 4,700°C cavitation bubbles and shockwaves to stun prey", habitat: "water", emoji: "🦐"},
    {id: 41, name: "Sea Cucumber", superpower: "Organ Ejection", description: "Expels internal organs to confuse predators, regenerates them later", habitat: "water", emoji: "🥒"},
    {id: 42, name: "Planarian Flatworm", superpower: "Complete Regeneration", description: "Regenerates entire body from tiny fragments, retains memory", habitat: "water", emoji: "🪱"},
    {id: 43, name: "Immortal Jellyfish", superpower: "Biological Immortality", description: "Reverses aging process, returns to juvenile state indefinitely", habitat: "water", emoji: "🪼"},
    {id: 44, name: "Cuttlefish", superpower: "Hypnotic Display", description: "Creates mesmerizing color patterns to hypnotize prey and communicate", habitat: "water", emoji: "🦑"},
    {id: 45, name: "Glassfrog", superpower: "Transparency", description: "Transparent skin allows internal organs to be visible for camouflage", habitat: "water", emoji: "🐸"},
    {id: 46, name: "Platypus", superpower: "Electroreception", description: "Detects electrical fields underwater using specialized bill sensors", habitat: "water", emoji: "🦫"},
    {id: 47, name: "Mimic Octopus", superpower: "Shape-shifting", description: "Imitates appearance and behavior of 15+ different marine species", habitat: "water", emoji: "🐙"},
    {id: 48, name: "Archerfish", superpower: "Water Jet Precision", description: "Shoots water jets with incredible accuracy to knock insects off branches", habitat: "water", emoji: "🐠"},
    {id: 49, name: "Diving Bell Spider", superpower: "Underwater Breathing", description: "Creates underwater air bubble homes using hydrophobic hairs", habitat: "water", emoji: "🕷️"},
    {id: 50, name: "Anglerfish", superpower: "Bioluminescent Lure", description: "Uses glowing bacterial lure to attract prey in deep ocean", habitat: "water", emoji: "🐟"},
    {id: 51, name: "Electric Ray", superpower: "Stunning Discharge", description: "Generates 220-volt electric shocks to stun prey and deter predators", habitat: "water", emoji: "⚡"},
    {id: 52, name: "Sea Star", superpower: "Limb Regeneration", description: "Regrows entire arms, whole body from single arm with central disc", habitat: "water", emoji: "⭐"},
    {id: 53, name: "Torpedo Fish", superpower: "Electric Defense", description: "Generates electric pulses strong enough to deter large predators", habitat: "water", emoji: "⚡"},
    {id: 54, name: "Mantis Shrimp", superpower: "Super Vision & Punch", description: "Sees 110,000 colors, punches with bullet-like force creating cavitation", habitat: "water", emoji: "🦐"},
    {id: 55, name: "Leafy Sea Dragon", superpower: "Invisible Camouflage", description: "Perfectly mimics floating kelp with elaborate leaf-like appendages", habitat: "water", emoji: "🐉"},
    {id: 56, name: "Goblin Shark", superpower: "Extendable Jaws", description: "Shoots jaws forward in milliseconds to catch prey", habitat: "water", emoji: "🦈"},
    {id: 57, name: "Vampire Squid", superpower: "Inside-Out Defense", description: "Turns inside-out revealing spines when threatened", habitat: "water", emoji: "🦑"},
    {id: 58, name: "Deep Sea Dragonfish", superpower: "Invisible Light", description: "Produces red bioluminescence invisible to most deep-sea creatures", habitat: "water", emoji: "🐟"},
    {id: 59, name: "Barreleye Fish", superpower: "Transparent Head", description: "Transparent head with tubular eyes that rotate upward", habitat: "water", emoji: "🐟"},
    {id: 60, name: "Emperor Penguin", superpower: "Extreme Cold Survival", description: "Survives -40°C temperatures, dives to 1,800 feet depth", habitat: "water", emoji: "🐧"},
    {id: 61, name: "Whale", superpower: "Long-Distance Communication", description: "Communicates across hundreds of miles using low-frequency songs", habitat: "water", emoji: "🐋"},
    {id: 62, name: "Seahorse", superpower: "Perfect Camouflage", description: "Changes color and texture to match coral and seaweed perfectly", habitat: "water", emoji: "🐴"},
    {id: 63, name: "Manta Ray", superpower: "Graceful Gliding", description: "Glides through water with minimal energy using massive wingspan", habitat: "water", emoji: "🦢"},
    {id: 64, name: "Sea Turtle", superpower: "Magnetic Navigation", description: "Uses Earth's magnetic field to navigate thousands of miles", habitat: "water", emoji: "🐢"},
    {id: 65, name: "Moray Eel", superpower: "Double Jaw Attack", description: "Secondary pharyngeal jaws shoot forward to grab prey", habitat: "water", emoji: "🐍"},
    {id: 66, name: "Pufferfish", superpower: "Inflation Defense", description: "Inflates to several times normal size, releases deadly toxins", habitat: "water", emoji: "🐡"},
    {id: 67, name: "Bioluminescent Plankton", superpower: "Living Light", description: "Creates blue light displays using chemical bioluminescence", habitat: "water", emoji: "✨"}
  ],
  air: [
    {id: 68, name: "Peregrine Falcon", superpower: "Super Speed", description: "Fastest animal on Earth, dives at 242 mph with 90% hunting success", habitat: "air", emoji: "🦅"},
    {id: 69, name: "Bat", superpower: "Echolocation", description: "Uses ultrasonic calls for navigation and hunting in complete darkness", habitat: "air", emoji: "🦇"},
    {id: 70, name: "Lyrebird", superpower: "Perfect Sound Mimicry", description: "Perfectly imitates any sound including chainsaws, alarms, human speech", habitat: "air", emoji: "🦜"},
    {id: 71, name: "Hummingbird", superpower: "Hovering Flight", description: "Only bird flying backwards and hovering with 80 wing beats per second", habitat: "air", emoji: "🐦"},
    {id: 72, name: "Owl", superpower: "Silent Flight", description: "Special feather structure allows completely silent flight for ambush", habitat: "air", emoji: "🦉"},
    {id: 73, name: "Arctic Tern", superpower: "Ultimate Migration", description: "Migrates 44,000 miles annually - longest migration of any animal", habitat: "air", emoji: "🐦"},
    {id: 74, name: "Golden Eagle", superpower: "Telescopic Vision", description: "Spots prey from 2 miles away with vision 8x sharper than humans", habitat: "air", emoji: "🦅"},
    {id: 75, name: "Kingfisher", superpower: "Dive Precision", description: "Adjusts for light refraction to strike fish underwater with perfect accuracy", habitat: "air", emoji: "🐦"},
    {id: 76, name: "Wandering Albatross", superpower: "Effortless Soaring", description: "Glides for hours without flapping using dynamic soaring technique", habitat: "air", emoji: "🕊️"},
    {id: 77, name: "Ruby-throated Hummingbird", superpower: "Non-stop Flight", description: "Flies 500 miles non-stop across Gulf of Mexico during migration", habitat: "air", emoji: "🐦"},
    {id: 78, name: "Great Horned Owl", superpower: "360-Degree Vision", description: "Rotates head 270°, asymmetrical ears for precise sound location", habitat: "air", emoji: "🦉"},
    {id: 79, name: "Bar-tailed Godwit", superpower: "Non-stop Distance", description: "Flies 7,000 miles non-stop from Alaska to New Zealand", habitat: "air", emoji: "🐦"},
    {id: 80, name: "Clark's Nutcracker", superpower: "Perfect Memory", description: "Remembers locations of up to 30,000 seed caches", habitat: "air", emoji: "🐦"},
    {id: 81, name: "Bumblebee", superpower: "Electrostatic Flight", description: "Builds static charge while flying to attract pollen to body", habitat: "air", emoji: "🐝"},
    {id: 82, name: "Dragonfly", superpower: "Aerial Mastery", description: "Flies in any direction with 360-degree compound eye vision", habitat: "air", emoji: "🜌"},
    {id: 83, name: "Monarch Butterfly", superpower: "Genetic GPS", description: "Navigates 3,000-mile migration using inherited magnetic compass", habitat: "air", emoji: "🦋"},
    {id: 84, name: "Praying Mantis", superpower: "Lightning Strike", description: "Strikes prey in 50 milliseconds with razor-sharp forelegs", habitat: "air", emoji: "🦗"},
    {id: 85, name: "Stick Insect", superpower: "Perfect Disguise", description: "Perfectly mimics twigs and branches, even sways with wind", habitat: "air", emoji: "🌿"},
    {id: 86, name: "Hercules Beetle", superpower: "Proportional Strength", description: "Lifts 850 times body weight using specialized horn leverage", habitat: "air", emoji: "🪲"},
    {id: 87, name: "Condor", superpower: "Thermal Soaring", description: "Soars for hours using thermal updrafts without flapping wings", habitat: "air", emoji: "🦅"},
    {id: 88, name: "Swift", superpower: "Aerial Living", description: "Sleeps, eats, mates while flying, spends up to 3 years airborne", habitat: "air", emoji: "🐦"},
    {id: 89, name: "Frigatebird", superpower: "Sky Piracy", description: "Forces other birds to regurgitate food through aerial harassment", habitat: "air", emoji: "🐦"},
    {id: 90, name: "Gannet", superpower: "High-Speed Diving", description: "Dives into water at 60 mph with specialized skull for impact", habitat: "air", emoji: "🐦"},
    {id: 91, name: "Secretary Bird", superpower: "Snake Hunting", description: "Kills venomous snakes with powerful kicks while flying", habitat: "air", emoji: "🦅"},
    {id: 92, name: "Bee Hummingbird", superpower: "Miniature Flight", description: "World's smallest bird hovers and flies backwards with precision", habitat: "air", emoji: "🐦"},
    {id: 93, name: "Goose", superpower: "V-Formation Flight", description: "Uses aerodynamic V-formation to reduce energy during long migrations", habitat: "air", emoji: "🦢"},
    {id: 94, name: "Pelican", superpower: "Expandable Pouch", description: "Expands throat pouch to hold 3 gallons of water and fish", habitat: "air", emoji: "🦆"},
    {id: 95, name: "Kestrel", superpower: "Hovering Hunt", description: "Hovers motionless in mid-air while scanning for ground prey", habitat: "air", emoji: "🦅"},
    {id: 96, name: "Crane", superpower: "High-Altitude Flight", description: "Flies at altitudes up to 33,000 feet during migration", habitat: "air", emoji: "🦢"},
    {id: 97, name: "Swallow", superpower: "Insect Interception", description: "Catches insects mid-flight with incredible aerial maneuverability", habitat: "air", emoji: "🐦"},
    {id: 98, name: "Flying Squirrel", superpower: "Gliding Flight", description: "Glides up to 150 feet between trees using membrane wings", habitat: "air", emoji: "🐿️"},
    {id: 99, name: "Flying Fish", superpower: "Water-to-Air Transition", description: "Glides above water surface for 650+ feet to escape predators", habitat: "air", emoji: "🐟"},
    {id: 100, name: "Firefly", superpower: "Bioluminescent Communication", description: "Produces efficient cold light for mating displays and communication", habitat: "air", emoji: "✨"}
  ]
};

// Application State
let currentFilter = 'all';
let allCreatures = [];
let filteredCreatures = [];

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing application...');
    initializeCreatures();
    setupEventListeners();
    setupScrollAnimations();
    setupCounterAnimations();
    populateCreatureGrid();
});

// Initialize creatures data
function initializeCreatures() {
    allCreatures = [
        ...creaturesData.land,
        ...creaturesData.water,  
        ...creaturesData.air
    ];
    filteredCreatures = [...allCreatures];
    console.log('Initialized', allCreatures.length, 'creatures');
}

// Setup Event Listeners
function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Mobile menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            console.log('Hamburger clicked');
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        console.log('Search listener added');
    }
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', handleFilter);
    });
    console.log('Filter listeners added to', filterButtons.length, 'buttons');
    
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                const targetId = href.substring(1);
                console.log('Navigating to:', targetId);
                scrollToSection(targetId);
            }
            // Close mobile menu
            if (navMenu) {
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Hero buttons
    document.querySelectorAll('.hero-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const onclick = this.getAttribute('onclick');
            if (onclick && onclick.includes('creatures')) {
                console.log('Hero button clicked - scrolling to creatures');
                scrollToSection('creatures');
            } else if (onclick && onclick.includes('about')) {
                console.log('Hero button clicked - scrolling to about');
                scrollToSection('about');
            }
        });
    });
    
    // Modal close functionality
    const modal = document.getElementById('creature-modal');
    if (modal) {
        // Close button
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }
        
        // Backdrop click
        const backdrop = modal.querySelector('.modal-backdrop');
        if (backdrop) {
            backdrop.addEventListener('click', closeModal);
        }
        
        // ESC key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                closeModal();
            }
        });
    }
}

// Smooth Scroll to Section
function scrollToSection(sectionId) {
    console.log('Scrolling to section:', sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
        const offset = 70; // Account for fixed navbar
        const elementPosition = element.offsetTop - offset;
        
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
        console.log('Scrolled to', sectionId);
    } else {
        console.error('Section not found:', sectionId);
    }
}

// Handle Search
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    console.log('Searching for:', searchTerm);
    
    if (searchTerm === '') {
        filteredCreatures = getCreaturesByFilter(currentFilter);
    } else {
        const baseCreatures = getCreaturesByFilter(currentFilter);
        filteredCreatures = baseCreatures.filter(creature => 
            creature.name.toLowerCase().includes(searchTerm) ||
            creature.superpower.toLowerCase().includes(searchTerm) ||
            creature.description.toLowerCase().includes(searchTerm)
        );
    }
    
    console.log('Search results:', filteredCreatures.length, 'creatures');
    populateCreatureGrid();
}

// Handle Filter
function handleFilter(e) {
    const filter = e.target.dataset.filter;
    console.log('Filtering by:', filter);
    currentFilter = filter;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Clear search
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.value = '';
    }
    
    // Filter creatures
    filteredCreatures = getCreaturesByFilter(filter);
    console.log('Filtered to', filteredCreatures.length, 'creatures');
    populateCreatureGrid();
}

// Get Creatures by Filter
function getCreaturesByFilter(filter) {
    if (filter === 'all') {
        return [...allCreatures];
    }
    return allCreatures.filter(creature => creature.habitat === filter);
}

// Populate Creature Grid
function populateCreatureGrid() {
    const creatureGrid = document.getElementById('creature-grid');
    if (!creatureGrid) {
        console.error('Creature grid not found');
        return;
    }
    
    console.log('Populating grid with', filteredCreatures.length, 'creatures');
    creatureGrid.innerHTML = '';
    
    if (filteredCreatures.length === 0) {
        creatureGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--color-text-secondary);">
                <h3>No creatures found</h3>
                <p>Try adjusting your search or filter criteria.</p>
            </div>
        `;
        return;
    }
    
    filteredCreatures.forEach((creature, index) => {
        const creatureCard = createCreatureCard(creature);
        creatureCard.style.animationDelay = `${index * 0.05}s`;
        creatureGrid.appendChild(creatureCard);
    });
    
    // Trigger animations
    setTimeout(() => {
        document.querySelectorAll('.creature-card').forEach(card => {
            card.classList.add('fade-in-up', 'visible');
        });
    }, 50);
}

// Create Creature Card
function createCreatureCard(creature) {
    const card = document.createElement('div');
    card.className = 'creature-card fade-in-up';
    card.innerHTML = `
        <div class="creature-header">
            <h3 class="creature-name">${creature.name}</h3>
            <span class="habitat-icon">${getHabitatIcon(creature.habitat)}</span>
        </div>
        <div class="superpower-title">${creature.superpower}</div>
        <p class="creature-description">${truncateText(creature.description, 120)}</p>
        <div class="creature-emoji" style="font-size: 2rem; text-align: center; margin-top: 16px;">${creature.emoji}</div>
    `;
    
    // Add click event to open modal
    card.addEventListener('click', function() {
        console.log('Creature card clicked:', creature.name);
        openCreatureModal(creature);
    });
    
    return card;
}

// Get Habitat Icon
function getHabitatIcon(habitat) {
    const icons = {
        land: '🏔️',
        water: '🌊',
        air: '🦅'
    };
    return icons[habitat] || '🌍';
}

// Truncate Text
function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// Open Creature Modal
function openCreatureModal(creature) {
    console.log('Opening modal for:', creature.name);
    
    const modal = document.getElementById('creature-modal');
    const modalImage = document.getElementById('modal-image');
    const modalName = document.getElementById('modal-name');
    const modalSuperpower = document.getElementById('modal-superpower');
    const modalDescription = document.getElementById('modal-description');
    const modalHabitat = document.getElementById('modal-habitat');
    const modalFacts = document.getElementById('modal-facts');
    
    if (!modal) {
        console.error('Modal not found');
        return;
    }
    
    // Set modal content
    if (modalImage) {
        modalImage.innerHTML = creature.emoji;
        modalImage.style.fontSize = '6rem';
        modalImage.style.display = 'flex';
        modalImage.style.alignItems = 'center';
        modalImage.style.justifyContent = 'center';
    }
    
    if (modalName) modalName.textContent = creature.name;
    if (modalSuperpower) modalSuperpower.textContent = creature.superpower;
    if (modalDescription) modalDescription.textContent = creature.description;
    if (modalHabitat) modalHabitat.textContent = creature.habitat.toUpperCase();
    
    // Generate facts
    if (modalFacts) {
        const facts = generateCreatureFacts(creature);
        modalFacts.innerHTML = facts.map(fact => `<li>${fact}</li>`).join('');
    }
    
    // Show modal
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    console.log('Modal opened successfully');
}

// Generate Creature Facts
function generateCreatureFacts(creature) {
    const factTemplates = {
        land: [
            `${creature.name} is a remarkable land creature with incredible abilities`,
            `This amazing creature has evolved unique adaptations for terrestrial life`,
            `Scientists continue to study how ${creature.name.toLowerCase()} develops its superpower`,
            `The ${creature.superpower.toLowerCase()} ability gives it a major survival advantage`
        ],
        water: [
            `${creature.name} thrives in aquatic environments with its special abilities`,
            `This marine creature demonstrates the incredible diversity of ocean life`,
            `Researchers are fascinated by how ${creature.name.toLowerCase()} uses its powers underwater`,
            `The ${creature.superpower.toLowerCase()} makes it perfectly adapted to water life`
        ],
        air: [
            `${creature.name} showcases the amazing adaptations for aerial life`,
            `This flying creature represents millions of years of evolutionary perfection`,
            `Scientists study how ${creature.name.toLowerCase()} masters its aerial abilities`,
            `The ${creature.superpower.toLowerCase()} demonstrates nature's engineering at its finest`
        ]
    };
    
    return factTemplates[creature.habitat] || factTemplates.land;
}

// Close Modal
function closeModal() {
    console.log('Closing modal');
    const modal = document.getElementById('creature-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

// Setup Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Add fade-in-up class to sections
    setTimeout(() => {
        document.querySelectorAll('.section-header, .stats-grid, .about-content').forEach(el => {
            el.classList.add('fade-in-up');
            observer.observe(el);
        });
    }, 100);
}

// Setup Counter Animations
function setupCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    const categoryBars = document.querySelectorAll('.category-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate counters
                if (entry.target.classList.contains('stat-number')) {
                    animateCounter(entry.target);
                }
                
                // Animate category bars
                if (entry.target.classList.contains('stats-section')) {
                    setTimeout(() => {
                        categoryBars.forEach((bar, index) => {
                            setTimeout(() => {
                                const width = bar.dataset.width;
                                if (width) {
                                    bar.style.width = width;
                                }
                            }, index * 200);
                        });
                    }, 500);
                }
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
    
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// Animate Counter
function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    if (isNaN(target)) return;
    
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Handle Window Resize
window.addEventListener('resize', function() {
    // Close mobile menu on resize
    if (window.innerWidth > 768) {
        const navMenu = document.getElementById('nav-menu');
        const hamburger = document.getElementById('hamburger');
        if (navMenu) navMenu.classList.remove('active');
        if (hamburger) hamburger.classList.remove('active');  
    }
});

// Handle Scroll for Navbar
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.98)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        }
    }
});

// Make functions globally available
window.scrollToSection = scrollToSection;
window.closeModal = closeModal;

console.log('JavaScript loaded successfully');