import { PromptItem } from './types';

export const PROMPT_CATEGORIES = [
  'Pop Culture',
  'Art Styles',
  'Fantasy & Sci-Fi',
  'Historical & Retro',
  'Toys & Collectibles',
  'Whimsical & Fun',
  'Surreal & Abstract'
];

export const INITIAL_PROMPTS: PromptItem[] = [
  {
    id: 1,
    title: "Collectible Figurine",
    prompt: "Turn me into a collectible action figurine inside a toy box. The packaging should have bright graphics, a clear window, and my name on the front.",
    category: "Toys & Collectibles"
  },
  {
    id: 2,
    title: "1980s Portrait",
    prompt: "Transform me into a character from the 1980s, with neon clothes, big hair, and arcade machines glowing in the background.",
    category: "Historical & Retro"
  },
  {
    id: 3,
    title: "Cartoon Makeover",
    prompt: "Recreate me in the style of a Pixar animated character, with expressive features and a colorful cartoon background.",
    category: "Art Styles"
  },
  {
    id: 4,
    title: "Renaissance Artwork",
    prompt: "Paint me as if I were in a Renaissance masterpiece, wearing traditional robes, in a golden-lit background.",
    category: "Art Styles"
  },
  {
    id: 5,
    title: "Pop Art Style",
    prompt: "Create a pop art version of me with bold colors, halftone patterns, and comic-book style outlines.",
    category: "Art Styles"
  },
  {
    id: 6,
    title: "Magazine Cover",
    prompt: "Place me on the cover of Vogue magazine with a glamorous fashion-shoot style.",
    category: "Pop Culture"
  },
  {
    id: 7,
    title: "Seinfeld Guest Appearance",
    prompt: "Make me a character in the TV show Seinfeld, sitting with the cast in Jerry’s apartment in 1990s sitcom style.",
    category: "Pop Culture"
  },
  {
    id: 8,
    title: "Fantasy RPG Hero",
    prompt: "Turn me into a fantasy video game hero with glowing armor, a giant sword, and a mystical forest background.",
    category: "Fantasy & Sci-Fi"
  },
  {
    id: 9,
    title: "Cyberpunk City Scene",
    prompt: "Transform me into a cyberpunk character with neon lights, futuristic skyscrapers, and a glowing visor.",
    category: "Fantasy & Sci-Fi"
  },
  {
    id: 10,
    title: "Toy Story Character",
    prompt: "Reimagine me as a character from Toy Story, turned into a toy in Andy’s room.",
    category: "Pop Culture"
  },
  {
    id: 11,
    title: "Starry Night",
    prompt: "Blend me into Vincent van Gogh’s Starry Night, painted with swirling brushstrokes.",
    category: "Art Styles"
  },
  {
    id: 12,
    title: "Anime Style",
    prompt: "Create an anime version of me with big expressive eyes, dynamic pose, and a Tokyo city background.",
    category: "Art Styles"
  },
  {
    id: 13,
    title: "Hollywood Poster",
    prompt: "Design a movie poster with me as the main actor, dramatic lighting, bold title text, and cinematic flair.",
    category: "Pop Culture"
  },
  {
    id: 14,
    title: "Superhero Transformation",
    prompt: "Make me a superhero with a cape, glowing powers, and a city skyline behind me.",
    category: "Pop Culture"
  },
  {
    id: 15,
    title: "Historical Royal Portrait",
    prompt: "Paint me as a royal king/queen in a classic oil painting, wearing a crown and elaborate robes.",
    category: "Historical & Retro"
  },
  {
    id: 16,
    title: "Sports Card",
    prompt: "Turn me into a collectible sports trading card with stats, jersey, and an action pose.",
    category: "Toys & Collectibles"
  },
  {
    id: 17,
    title: "Pet Makeover",
    prompt: "Give my dog/cat a stylish fashion makeover, wearing sunglasses and posing like a model.",
    category: "Whimsical & Fun"
  },
  {
    id: 18,
    title: "Miniature Figurine",
    prompt: "Shrink me into a tiny figurine standing on a desk, with exaggerated toy-like details.",
    category: "Toys & Collectibles"
  },
  {
    id: 19,
    title: "GTA Poster Style",
    prompt: "Draw me in the style of a Grand Theft Auto game cover, with comic-book outlines and bold colors.",
    category: "Pop Culture"
  },
  {
    id: 20,
    title: "Space Explorer",
    prompt: "Recreate me as an astronaut walking on the moon, Earth in the background, wearing a futuristic space suit.",
    category: "Fantasy & Sci-Fi"
  },
  {
    id: 21,
    title: "Ancient Greek Sculpture",
    prompt: "Carve me into a classical Greek marble statue, posed heroically on a pedestal.",
    category: "Art Styles"
  },
  {
    id: 22,
    title: "LEGO Minifigure",
    prompt: "Turn me into a LEGO minifigure, with classic blocky features and a themed accessory.",
    category: "Toys & Collectibles"
  },
  {
    id: 23,
    title: "Film Noir Detective",
    prompt: "Place me in a black and white film noir scene as a detective, with dramatic shadows, Venetian blinds, and a mysterious atmosphere.",
    category: "Historical & Retro"
  },
  {
    id: 24,
    title: "Steampunk Inventor",
    prompt: "Reimagine me as a Steampunk inventor with brass goggles, clockwork gadgets, and a Victorian-era workshop.",
    category: "Fantasy & Sci-Fi"
  },
  {
    id: 25,
    title: "Minecraft Character",
    prompt: "Transform me into a character in the world of Minecraft, with a blocky, pixelated appearance.",
    category: "Pop Culture"
  },
  {
    id: 26,
    title: "Egyptian Pharaoh",
    prompt: "Depict me as an ancient Egyptian Pharaoh, with a golden headdress and hieroglyphics in the background.",
    category: "Historical & Retro"
  },
  {
    id: 27,
    title: "The Simpsons Character",
    prompt: "Draw me as a character from The Simpsons, with yellow skin and sitting on the famous orange couch.",
    category: "Pop Culture"
  },
  {
    id: 28,
    title: "Viking Warrior",
    prompt: "Make me into a fierce Viking warrior, with braided hair, war paint, and a fjord landscape behind me.",
    category: "Historical & Retro"
  },
  {
    id: 29,
    title: "Impressionist Painting",
    prompt: "Paint me in the style of Claude Monet, with soft, blurry brushstrokes and a focus on light, sitting in a garden.",
    category: "Art Styles"
  },
  {
    id: 30,
    title: "Zombie Apocalypse Survivor",
    prompt: "Turn me into a survivor in a zombie apocalypse, with rugged clothes and a desolate, overgrown city background.",
    category: "Fantasy & Sci-Fi"
  },
  {
    id: 31,
    title: "Funko Pop Figure",
    prompt: "Create a Funko Pop version of me, with oversized head, black button eyes, and collectible box packaging.",
    category: "Toys & Collectibles"
  },
  {
    id: 32,
    title: "Mad Max Wastelander",
    prompt: "Transform me into a character from the Mad Max universe, with desert gear, a modified vehicle, and a dusty, post-apocalyptic background.",
    category: "Pop Culture"
  },
  {
    id: 33,
    title: "Tim Burton Style",
    prompt: "Redraw me in the gothic, quirky art style of Tim Burton, with large, expressive eyes and a dark, fantastical setting.",
    category: "Art Styles"
  },
  {
    id: 34,
    title: "Street Art Mural",
    prompt: "Paint me as a vibrant graffiti mural on a brick wall, in a bold, street art style.",
    category: "Art Styles"
  },
  {
    id: 35,
    title: "Abstract Portrait",
    prompt: "Create an abstract portrait of me in the style of Picasso, with fragmented features and geometric shapes.",
    category: "Art Styles"
  },
  {
    id: 36,
    title: "James Bond Secret Agent",
    prompt: "Make me into a suave secret agent like James Bond, wearing a tuxedo in a casino setting.",
    category: "Pop Culture"
  },
  {
    id: 37,
    title: "South Park Character",
    prompt: "Turn me into a character from South Park, with the show's simple, construction-paper cutout animation style.",
    category: "Pop Culture"
  },
  {
    id: 38,
    title: "Underwater Explorer",
    prompt: "Reimagine me as a deep-sea diver discovering a lost underwater city, surrounded by bioluminescent creatures.",
    category: "Fantasy & Sci-Fi"
  },
  {
    id: 39,
    title: "Synthwave Album Cover",
    prompt: "Place me on the cover of a synthwave album from the 80s, with a neon grid, chrome text, and a setting sun.",
    category: "Historical & Retro"
  },
  {
    id: 40,
    title: "The Great Gatsby Party",
    prompt: "Put me in a glamorous 1920s party scene from The Great Gatsby, wearing a flapper dress or a sharp suit.",
    category: "Historical & Retro"
  },
  {
    id: 41,
    title: "Surrealist Masterpiece",
    prompt: "Create a surrealist painting of me in the style of Salvador Dalí, with melting objects and a dreamlike landscape.",
    category: "Art Styles"
  },
  {
    id: 42,
    title: "Medieval Knight",
    prompt: "Transform me into a medieval knight in shining armor, holding a sword in front of a castle.",
    category: "Historical & Retro"
  },
  {
    id: 43,
    title: "Ukiyo-e Woodblock Print",
    prompt: "Redraw me in the style of a traditional Japanese Ukiyo-e woodblock print, like Hokusai's 'The Great Wave'.",
    category: "Art Styles"
  },
  {
    id: 44,
    title: "Fallout Vault Dweller",
    prompt: "Make me a Vault Dweller from the Fallout video game series, wearing the blue and yellow jumpsuit and holding a Pip-Boy.",
    category: "Pop Culture"
  },
  {
    id: 45,
    title: "Peaky Blinders Character",
    prompt: "Place me in the world of Peaky Blinders, wearing a 1920s newsboy cap and a tweed suit on a gritty Birmingham street.",
    category: "Pop Culture"
  },
  {
    id: 46,
    title: "Ghibli Movie Scene",
    prompt: "Illustrate me as a character in a Studio Ghibli film, with a whimsical, hand-drawn art style and a beautiful, nature-filled background.",
    category: "Art Styles"
  },
  {
    id: 47,
    title: "X-Ray Scan",
    prompt: "Create an artistic x-ray image of me, showing a glowing skeleton and futuristic digital overlays.",
    category: "Surreal & Abstract"
  },
  {
    id: 48,
    title: "Old West Outlaw",
    prompt: "Turn me into an outlaw from the Old West, with a cowboy hat and a dusty, desert town backdrop for a wanted poster.",
    category: "Historical & Retro"
  },
  {
    id: 49,
    title: "Tron Program",
    prompt: "Transform me into a program inside the Tron universe, with a glowing light suit and a digital, geometric grid background.",
    category: "Pop Culture"
  },
  {
    id: 50,
    title: "Fairy Tale Character",
    prompt: "Reimagine me as a character from a classic fairy tale, like Little Red Riding Hood or Jack and the Beanstalk, in a storybook illustration style.",
    category: "Fantasy & Sci-Fi"
  },
  {
    id: 51,
    title: "Glitch Art Portrait",
    prompt: "Create a glitch art version of me, with distorted pixels, RGB shifts, and a corrupted digital aesthetic.",
    category: "Art Styles"
  },
  {
    id: 52,
    title: "Spyro the Dragon Character",
    prompt: "Redesign me as a friendly dragon character in the colorful, stylized world of the Spyro the Dragon games.",
    category: "Pop Culture"
  },
  {
    id: 53,
    title: "Silent Film Star",
    prompt: "Make me a star of a 1920s silent film, in black and white, with dramatic makeup and exaggerated expressions.",
    category: "Historical & Retro"
  },
  {
    id: 54,
    title: "Manga Panel",
    prompt: "Draw me in a panel from a Japanese manga, with dynamic action lines, screentones, and Japanese sound effects.",
    category: "Art Styles"
  },
  {
    id: 55,
    title: "God of War Character",
    prompt: "Transform me into a powerful god or warrior from the God of War series, with epic armor and a Norse mythology setting.",
    category: "Pop Culture"
  },
  {
    id: 56,
    title: "Art Nouveau Poster",
    prompt: "Create an Art Nouveau poster of me in the style of Alphonse Mucha, with elegant flowing lines, decorative patterns, and floral motifs.",
    category: "Art Styles"
  },
  {
    id: 57,
    title: "Ghostbusters Member",
    prompt: "Make me a member of the Ghostbusters, wearing the classic jumpsuit, holding a proton pack, and facing a cartoonish ghost.",
    category: "Pop Culture"
  },
  {
    id: 58,
    title: "Stained Glass Window",
    prompt: "Depict me as the subject of a beautiful stained glass window, with bold black outlines and vibrant, glowing colors.",
    category: "Art Styles"
  },
  {
    id: 59,
    title: "Blade Runner Replicant",
    prompt: "Place me in the dystopian, rainy, neon-lit world of Blade Runner as a replicant.",
    category: "Pop Culture"
  },
  {
    id: 60,
    title: "Rubber Hose Animation",
    prompt: "Animate me in the 1930s rubber hose style, like an old Mickey Mouse or Cuphead cartoon, with noodle-like limbs and pie eyes.",
    category: "Art Styles"
  },
  {
    id: 61,
    title: "Solarpunk Visionary",
    prompt: "Imagine me as a character in a bright, optimistic Solarpunk future, with sustainable technology, lush greenery, and art nouveau-inspired architecture.",
    category: "Fantasy & Sci-Fi"
  },
  {
    id: 62,
    title: "Tarot Card",
    prompt: "Design a tarot card featuring me as a major arcana figure, such as 'The Magician' or 'The Star', with symbolic imagery.",
    category: "Surreal & Abstract"
  },
  {
    id: 63,
    title: "Borderlands Psycho",
    prompt: "Turn me into a cel-shaded Psycho from the Borderlands video games, with a mask and a chaotic, ink-outlined art style.",
    category: "Pop Culture"
  },
  {
    id: 64,
    title: "Dune Fremen",
    prompt: "Make me a Fremen from the world of Dune, wearing a stillsuit with glowing blue eyes in the deserts of Arrakis.",
    category: "Pop Culture"
  },
  {
    id: 65,
    title: "Ancient Cave Painting",
    prompt: "Draw me as a figure in an ancient cave painting, using simple lines and earthy, mineral-based colors.",
    category: "Art Styles"
  },
  {
    id: 66,
    title: "Thermal Vision",
    prompt: "Show me as if seen through a thermal imaging camera, with a vibrant, heat-based color palette.",
    category: "Surreal & Abstract"
  },
  {
    id: 67,
    title: "The Witcher Monster Hunter",
    prompt: "Transform me into a monster hunter from The Witcher universe, with silver hair, two swords, and a dark fantasy landscape.",
    category: "Pop Culture"
  },
  {
    id: 68,
    title: "Low-Poly 3D Model",
    prompt: "Render me as a low-poly 3D video game character from the late 90s, with sharp angles and simple textures.",
    category: "Art Styles"
  },
  {
    id: 69,
    title: "Vaporwave Statue",
    prompt: "Turn me into a Roman-style bust statue set in a Vaporwave aesthetic, with pink and blue neon lights and checkerboard floors.",
    category: "Art Styles"
  },
  {
    id: 70,
    title: "H.R. Giger Artwork",
    prompt: "Recreate me in the biomechanical, surrealist art style of H.R. Giger, with dark, alien-like features.",
    category: "Art Styles"
  },
  {
    id: 71,
    title: "The Matrix Code",
    prompt: "Form my portrait out of the falling green code from The Matrix.",
    category: "Pop Culture"
  },
  {
    id: 72,
    title: "Star Trek Officer",
    prompt: "Place me on the bridge of the Starship Enterprise as a Star Trek officer, wearing a classic Starfleet uniform.",
    category: "Pop Culture"
  },
  {
    id: 73,
    "title": "Pokémon Trainer",
    "prompt": "Draw me as a Pokémon trainer in the classic anime style, with a pokéball in hand and a popular Pokémon by my side.",
    category: "Pop Culture"
  },
  {
    id: 74,
    "title": "Quentin Tarantino Movie Still",
    "prompt": "Frame me in a cinematic still from a Quentin Tarantino movie, with a retro film look, bold colors, and a hint of stylized action.",
    category: "Pop Culture"
  },
  {
    id: 75,
    "title": "Wes Anderson Character",
    "prompt": "Make me a character in a Wes Anderson film, with perfect symmetry, a quirky outfit, a muted color palette, and a deadpan expression.",
    category: "Pop Culture"
  },
  {
    id: 76,
    "title": "Gothic Vampire",
    "prompt": "Transform me into a classic gothic vampire in a moonlit castle, with elegant, dark attire and a dramatic, shadowy atmosphere.",
    category: "Fantasy & Sci-Fi"
  },
  {
    id: 77,
    "title": "Muppet Character",
    "prompt": "Create a Muppet version of me, made of felt, with googly eyes and a distinct, puppet-like personality.",
    category: "Pop Culture"
  },
  {
    id: 78,
    "title": "Día de Muertos Sugar Skull",
    "prompt": "Paint my face as a colorful and ornate sugar skull for a Día de Muertos (Day of the Dead) celebration.",
    category: "Art Styles"
  },
  {
    id: 79,
    "title": "Risograph Print",
    "prompt": "Create a portrait of me in the style of a Risograph print, with limited, overlapping color layers and a distinct grainy texture.",
    category: "Art Styles"
  },
  {
    id: 80,
    "title": "Firefighter in Action",
    "prompt": "Depict me as a heroic firefighter in full gear, with flames and smoke in the background.",
    category: "Whimsical & Fun"
  },
  {
    id: 81,
    "title": "Jazz Club Musician",
    "prompt": "Place me on a dimly lit stage in a 1940s jazz club, playing a saxophone with a soulful expression.",
    category: "Historical & Retro"
  },
  {
    id: 82,
    "title": "Cosmic Entity",
    "prompt": "Reimagine me as a cosmic, celestial being made of stars and nebulas, floating in deep space.",
    category: "Fantasy & Sci-Fi"
  },
  {
    id: 83,
    "title": "Dungeons & Dragons Character Sheet",
    "prompt": "Illustrate me as a Dungeons & Dragons character, like an elf ranger or a dwarf barbarian, on a character sheet with stats.",
    category: "Fantasy & Sci-Fi"
  },
  {
    id: 84,
    "title": "Doctor Who",
    "prompt": "Make me the next incarnation of The Doctor from Doctor Who, with a quirky outfit and the TARDIS in the background.",
    category: "Pop Culture"
  },
  {
    id: 85,
    "title": "Airbender",
    "prompt": "Turn me into an Airbender from Avatar: The Last Airbender, with monk robes and dynamically bending the air around me.",
    category: "Pop Culture"
  },
  {
    id: 86,
    "title": "Food Sculpture",
    "prompt": "Carve my portrait out of a piece of fruit or vegetable, like a highly detailed food sculpture.",
    category: "Whimsical & Fun"
  },
  {
    id: 87,
    "title": "Topiary Garden",
    "prompt": "Shape me into an elaborate topiary hedge in a fancy garden, with perfectly trimmed bushes forming my likeness.",
    category: "Whimsical & Fun"
  },
  {
    id: 88,
    "title": "Hologram Projection",
    "prompt": "Project me as a futuristic, glowing blue hologram, with faint scan lines and a digital shimmer.",
    category: "Fantasy & Sci-Fi"
  },
  {
    id: 89,
    "title": "Origami Figure",
    "prompt": "Fold me into an intricate origami paper figure, with clean, crisp folds and a simple, elegant design.",
    category: "Art Styles"
  },
  {
    id: 90,
    "title": "Knitted Doll",
    "prompt": "Recreate me as a cozy, hand-knitted doll, with button eyes and yarn hair.",
    category: "Toys & Collectibles"
  },
  {
    id: 91,
    "title": "Banknote Engraving",
    "prompt": "Engrave my portrait onto a banknote in the style of a historical figure, with intricate patterns and guilloché designs.",
    category: "Art Styles"
  },
  {
    id: 92,
    "title": "Subway Caricature",
    "prompt": "Draw me as a quick, exaggerated subway caricature, with a large head and a humorous, cartoonish body.",
    category: "Art Styles"
  },
  {
    id: 93,
    "title": "Tree Spirit",
    "prompt": "Merge me with a tree, making me a dryad or tree spirit with bark-like skin and leaves for hair in an enchanted forest.",
    category: "Fantasy & Sci-Fi"
  },
  {
    id: 94,
    "title": "Constellation in the Night Sky",
    "prompt": "Turn me into a new constellation, with shining stars forming my outline against the backdrop of the night sky.",
    category: "Surreal & Abstract"
  },
  {
    id: 95,
    "title": "Russian Nesting Doll",
    "prompt": "Paint me as the outermost doll in a set of Russian Matryoshka nesting dolls, with a traditional, folk art style.",
    category: "Toys & Collectibles"
  },
  {
    id: 96,
    "title": "Where's Waldo Character",
    "prompt": "Hide me in a crowded, chaotic scene in the style of 'Where's Waldo?', wearing a striped shirt and hat.",
    category: "Pop Culture"
  },
  {
    id: 97,
    "title": "Sand Sculpture",
    "prompt": "Create a massive, detailed sand sculpture of me on a sunny beach.",
    category: "Whimsical & Fun"
  },
  {
    id: 98,
    "title": "Ice Sculpture",
    "prompt": "Carve me out of crystal-clear ice, like an award-winning ice sculpture at a winter festival.",
    category: "Whimsical & Fun"
  },
  {
    id: 99,
    "title": "Spy vs. Spy Character",
    "prompt": "Reimagine me as a black or white spy from the 'Spy vs. Spy' comic strip, with a pointy nose and a mischievous look.",
    category: "Pop Culture"
  },
  {
    id: 100,
    "title": "Living Tattoo",
    "prompt": "Illustrate me as an intricate 'flash art' tattoo on someone's arm, in a classic American traditional style with bold lines and colors.",
    category: "Art Styles"
  },
  {
    id: 101,
    title: "Olympian God/Goddess",
    prompt: "Depict me as a powerful Olympian God or Goddess on Mount Olympus, surrounded by clouds and Greek architecture.",
    category: "Fantasy & Sci-Fi"
  }
];
