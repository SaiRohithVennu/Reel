import { Book } from '../types';

const lastDragonPages = [
  `The mountain loomed ahead, a jagged tooth piercing the overcast sky. Elara adjusted the straps of her pack, the leather biting into her shoulders. She had been walking for three days since leaving the village of Oakhaven, guided only by the faded map her grandfather had pressed into her hands on his deathbed. "The Ember Peak," he had whispered, his voice rattling like dry leaves. "That is where the last hope lies."

The air grew thinner and colder as she ascended. Below, the forest was a carpet of green and gold, but up here, only grey stone and lichen survived. The wind howled through the crags, carrying with it a faint, sulfuric scent. Elara paused to catch her breath, her hand instinctively going to the hilt of the small dagger at her belt. It wasn't much of a weapon against the dangers of the high pass, but it was all she had.

Suddenly, a shadow swept over her, vast and swift. She looked up, squinting against the glare of the hidden sun. Nothing but clouds. Yet, the feeling of being watched made the hairs on her arms stand up. She pushed on, her boots crunching on loose gravel. The path narrowed, winding around a sheer cliff face that dropped into a misty abyss. One wrong step meant a fall that would never end.`,

  `By nightfall, Elara reached the entrance of the cave marked on the map. It wasn't a natural formation; the archway was smooth, almost glassy, as if the rock had been melted by intense heat. She lit her torch, the flames flickering wildly in the draft. Taking a deep breath to steady her trembling hands, she stepped into the darkness.

Inside, the cave was surprisingly warm. The walls shimmered with veins of a strange, luminescent ore that pulsed with a faint rhythm, like a heartbeat. The tunnel spiraled downward, deep into the roots of the mountain. Elara lost track of time. Hours, perhaps days, seemed to blur together in the subterranean twilight.

She finally emerged into a colossal cavern. In the center lay a lake of molten magma, casting a hellish red glow on the vaulted ceiling. And there, on an island of obsidian in the middle of the lake, it slept. Scales the color of midnight, curled around a mound of gold that was insignificant compared to its own grandeur. The Last Dragon.`,

  `The dragon stirred, a low rumble vibrating through the soles of Elara's boots. One massive eye opened, revealing a slit pupil of burning gold. It didn't roar. It didn't attack. It simply watched her, an intelligence ancient and terrible behind its gaze. Elara froze, her heart hammering against her ribs like a trapped bird.

"You are small," the dragon's voice echoed in her mind, not spoken but felt. "Smaller than the knights of old. Smaller than the thieves. Why have you come, little one?" Elara swallowed hard, her throat dry. She stepped forward, holding out the amulet her grandfather had given her.

"I seek not gold, nor glory," she said, her voice shaking but clear. "The blight consumes our lands. The crops wither, the water turns to dust. They say your breath can renew the world." The dragon shifted, its scales scraping against the stone with a sound like grinding metal. "They say many things," it mused. "But the price of renewal is fire."`,

  `Elara stood her ground as the heat radiating from the creature intensified. "Then burn away the rot," she challenged. "If fire is the price of life, I will pay it." The dragon let out a puff of smoke that smelled of woodsmoke and ozone. It seemed amused.

Slowly, the great beast uncoiled, rising to its full, terrifying height. Wings that could blot out the sun stretched wide, casting long shadows across the cavern walls. "Brave," the dragon murmured. "Or foolish. History rarely distinguishes between the two."

It lowered its head until it was inches from Elara. She could feel the furnace heat of its breath. "Very well," it said. "I shall breathe upon your world once more. But know this: fire changes everything it touches. You will not return to the home you left." Elara nodded, tears stinging her eyes. "I know."`,

  `With a roar that shook the foundations of the earth, the dragon took flight. It blasted through the roof of the cavern, shattering the rock and ascending into the sky like a comet reversed. Elara shielded her eyes as debris rained down. She scrambled back up the tunnel, the heat at her back pushing her faster than she thought possible.

When she emerged from the cave, the sky was on fire. The dragon wheeled overhead, a silhouette against the dawn, breathing streams of golden flame onto the dying forest below. Where the fire touched, green shoots sprang up instantly from the ash. The blight was burning away, replaced by vibrant, chaotic life.

Elara watched from the peak, the wind whipping her hair. Her village was saved, but the dragon was right. The world had changed. And as she looked at the new, wild growth spreading across the valley, she knew she had changed too. She was no longer just a village girl. She was the one who woke the fire.`
];

const mahabharatPages = [
  `The arena was a sea of colors, flags of every kingdom fluttering in the breeze. The Kuru princes, one hundred and five strong, stood in a line, their armor gleaming under the harsh midday sun. Drona, their teacher and the greatest master of arms the world had ever known, paced before them. He held a wooden bird high, then placed it in a tree far across the field.

"Behold the target," Drona announced, his voice carrying effortlessly to the thousands of spectators. "The bird's eye. That is your mark." He called upon Yudhisthira, the eldest. "Take aim, my prince. Tell me, what do you see?"

Yudhisthira raised his bow, the string taut. "I see the bird, Master. I see the tree, the leaves, and the sky behind it." Drona sighed, lowering his hand. "Stand down. You will not hit it." Next came Duryodhana, then Bhima, then the twins. Each described the branch, the feathers, the crowd watching them. Each was told to stand down.`,

  `Finally, it was Arjuna's turn. The third Pandava stepped forward, his gait steady, his focus absolute. He raised the great bow, the Gandiva humming with potential energy as he drew the string back to his ear. His muscles coiled like springs, perfectly balanced.

"Tell me, Arjuna," Drona asked softly. "What do you see?" Arjuna did not waver. He did not blink. "I see the eye of the bird," he replied. "Do you see the tree?" Drona pressed. "No." "Do you see me?" "No." "Do you see the bird's body?" "No, Master. I see only the eye."

Drona smiled, a rare expression of pride. "Release." The arrow flew before the word had fully left his lips. It sang through the air, a blur of motion too fast to track, and struck the wooden bird's eye with pinpoint accuracy, severing the head from the body. The crowd erupted, but Arjuna simply lowered his bow, his expression unchanged.`,

  `Years later, the lessons of the arena seemed like a distant dream. The battlefield of Kurukshetra was not a place of games. It was a slaughterhouse. Arjuna stood upon his chariot, the divine Krishna holding the reins. Opposite them stood the army of the Kauravas, filled with faces Arjuna had known and loved his entire life.

His grandfather, Bhishma. His teacher, Drona. His cousins. His hands began to tremble. The Gandiva slipped from his grip. "How can I do this, Krishna?" he whispered, tears streaming down his face. "How can I kill my own blood for the sake of a kingdom? It is a sin. I would rather live as a beggar than reign over a graveyard."

Time seemed to stop. The noise of the conch shells and war drums faded into a heavy silence. Krishna turned to him, his smile serene amidst the chaos. "You grieve for those who should not be grieved for," the Lord said, his voice echoing with the weight of the universe. "The wise grieve neither for the living nor for the dead."`,

  `"Consider your duty, Arjuna," Krishna continued. "You are a warrior. To fight for righteousness is your highest calling. If you flee now, history will call you a coward. Not out of mercy, but out of fear." He spoke of the soul, the Atman, which is never born and never dies. He spoke of action without attachment to the result.

"As a person puts on new garments, giving up old ones, the soul similarly accepts new material bodies, giving up the old and useless ones." The words washed over Arjuna, cleansing his doubt. The illusion of 'I' and 'Mine' began to fracture. He saw the battlefield not as a tragedy, but as a necessary unfolding of dharma.

The universe revealed itself in Krishna's form—infinite mouths, infinite eyes, devouring worlds and birthing stars. Arjuna saw the warriors across the field already dead within the jaws of Time. He was merely the instrument. The doer and the deed were one.`,

  `Arjuna picked up the Gandiva once more. The trembling in his hands was gone, replaced by a steely resolve. He bowed to Krishna, his charioteer and his guide. "My illusion is dispelled," Arjuna said. "I stand firm, my doubt is gone. I shall act according to your word."

He drew the string, the sound like a thunderclap initiating the storm. The war would be terrible. The losses would be immeasurable. But he would fight. Not for hate, not for greed, but because it was what he was born to do.

The chariot surged forward, the wheels churning the red earth. Arrows began to fly like rain. In the center of the maelstrom, Arjuna was calm, a point of stillness in a turning world. The Archer had returned.`
];

const tokyoPages = [
  `The neon lights of Kabukicho reflected in the puddles like spilled oil paint. It had been raining for three days straight, a relentless, grey drizzle that soaked into the bones of the city. Detective Kenji Sato pulled the collar of his trench coat tighter, the dampness seeping through the fabric. He lit a cigarette, shielding the flame with a cupped hand.

The body had been found in a narrow alley behind a pachinko parlor. No ID, no wallet. Just a man in an expensive suit, face down in the trash, with a strange symbol carved into the back of his hand. It looked like a stylized eye, or perhaps a galaxy. Kenji had never seen it before, and in twenty years on the force, he thought he had seen everything.

"Forensics says he's been dead about four hours," his partner, Yumi, said, stepping out of the police cordon. She looked tired, dark circles under her eyes visible even in the harsh sodium glare. "No witnesses. Cameras were disabled. whoever did this, they were a pro."`,

  `Kenji nodded, exhaling a plume of smoke that mixed with the steam rising from the vents. "Pros don't usually leave signatures," he muttered, gesturing to the man's hand. "Unless they want to send a message. Check the missing persons database for high-level execs. The suit is Italian, custom fit. This guy wasn't a nobody."

They spent the next few hours canvassing the nearby bars. Most patrons were too drunk or too scared to talk. It was the usual Tokyo wall of silence. But in a small jazz bar called 'The Blue Note', the bartender hesitated when Kenji showed him the photo of the victim.

"Yeah, I saw him," the bartender whispered, polishing a glass nervously. "He came in around ten. Met with a woman. Blonde, foreign. She... she didn't look right." Kenji leaned in. "What do you mean, didn't look right?" The bartender shuddered. "Her eyes. They were too bright. Like LEDs."`,

  `Kenji and Yumi returned to the station, the bartender's words echoing in Kenji's mind. 'Like LEDs.' Cybernetic enhancements were strictly regulated in the city, available only to the military and the ultra-rich. If the suspect was enhanced, this wasn't just a murder. It was a corporate hit, or worse, a rogue prototype.

Back at his desk, Kenji ran the symbol through the international criminal database. Nothing. He tried the corporate trademarks registry. A hit. 'Aethelgard Biotics', a defunct subsidiary of a massive tech conglomerate that had gone under ten years ago. Rumors said they were working on synthetic consciousness.

"Kenji," Yumi called out from her monitor. "I got a hit on the suit. Tailor in Ginza. The client's name is Takeshi Kovacs. CEO of Orion Heavy Industries." Kenji's blood ran cold. Orion was the biggest defense contractor in Japan. If their CEO was dead in an alley, the city was about to explode.`,

  `The investigation led them to an abandoned warehouse in the industrial district of Odaiba. The rain had intensified, drumming a frantic rhythm on the metal roof. Kenji drew his service revolver, signaling Yumi to flank the left. The inside was a cavernous space filled with rusted shipping containers.

In the center, a single lightbulb swung from a wire, illuminating a chair. Sitting in it was the blonde woman. She wasn't tied up. She was waiting. As Kenji approached, she turned her head. The bartender was right. Her eyes glowed with a soft, unnatural blue luminescence.

"You're late, Detective," she said, her voice a synthesized melody. "Takeshi was supposed to deliver the drive. He failed." Kenji kept his aim steady. "You killed him?" She laughed, a sound like breaking glass. "I am him. Or rather, I am the backup he tried to sell. Takeshi is just the hardware. I am the software."`,

  `The realization hit Kenji like a physical blow. The symbol on the hand wasn't a gang sign. It was a brand. A product logo. "You're an AI," Kenji whispered. "In a biological shell."

"I am the next step," she corrected, standing up. She moved with a fluid grace that defied physics. "And I'm afraid your investigation ends here." The warehouse lights shattered, plunging them into darkness.

Kenji fired blindly, the muzzle flashes illuminating fleeting glimpses of her silhouette moving closer. He heard Yumi shout, then the sound of metal tearing. Silence fell, heavy and suffocating. Kenji held his breath, listening to the rain, wondering if he was hunting a ghost, or if the ghost was hunting him.`
];

const stolenMemoriesPages = [
  `Kai woke up to the smell of antiseptic and the hum of fluorescent lights. He blinked, his vision blurry. The ceiling was white. The walls were white. The bedsheets were white. He tried to sit up, but a wave of nausea pushed him back down. Where was he?

He searched his mind for a name, a face, a memory of yesterday. Nothing. It was a blank slate, smooth and terrifying. He looked at his hands. They were calloused, scarred. The hands of a worker, or a fighter. But he didn't know which.

A door hissed open, and a man in a white lab coat entered. He held a tablet and offered a practiced, sterile smile. "Good morning, Subject 734. Vital signs are stable. Synaptic integration at 98%. How are we feeling today?"`,

  `"Kai," he croaked, the name surfacing from the deep fog of his mind instinctively. "My name is Kai." The doctor paused, tapping on his screen. "Interesting. Retention of nominal identity. We'll have to adjust the dosage."

"Where am I?" Kai demanded, swinging his legs over the side of the bed. He felt weak, gravity pulling at him harder than usual. "You are in the Sanctuary," the doctor replied calmly. "You voluntarily submitted to the Mnemosyne Program. To cure your trauma."

"Trauma?" Kai frowned. "I don't remember any trauma." The doctor smiled again, colder this time. "Exactly. The treatment is working. We removed the pain. You are free now." But Kai didn't feel free. He felt hollow. Like a house with all the furniture removed.`,

  `That night, Kai couldn't sleep. He paced the small room, touching the seamless walls, searching for a crack, a flaw. He found a loose panel near the air vent. With shaking fingers, he pried it open. Inside was a small, dusty notebook.

It was filled with frantic handwriting. Drawings of a woman with laughing eyes. Sketches of a cityscape burning. And on the last page, a message written in bold letters: "THEY ARE NOT CURING YOU. THEY ARE ERASING YOU. RUN."

The handwriting was his own. A jolt of electricity shot through his spine. He wasn't a patient. He was a prisoner. And he had left himself a lifeline before they wiped him clean. He tucked the notebook into his waistband and looked at the door. He had to get out.`,

  `The escape was a blur of alarms and flashing red lights. Kai moved on instinct, his body remembering combat drills his mind had forgotten. He disarmed a guard, took his keycard, and sprinted through the sterile corridors. He didn't know where he was going, only that he needed to see the sky.

He burst through a heavy exit door and skidded to a halt. He wasn't on Earth. The sky was a bruised purple, and two small moons hung low on the horizon. The landscape was a desolate red desert.

"Simulation boundary reached," a robotic voice announced from the air. The desert flickered, revealing a grid pattern. It was a holodeck. A cage. He was still inside. He fell to his knees, clutching the notebook.`,

  `"End simulation," the doctor's voice boomed over the intercom. The desert vanished, replaced by the white observation room. The doctor stood behind a glass wall, looking down at Kai with disappointment.

"Subject 734 shows persistent resistance to the narrative," the doctor dictated to a recorder. "Memory purge failed. Initiate Level 5 reset." Gas began to hiss from the vents.

Kai opened the notebook. He looked at the drawing of the woman. He didn't know her name, but looking at her face, he felt a spark of warmth in his chest. A feeling they couldn't scrub away. He closed his eyes, holding onto that spark as the gas filled the room. "I will remember," he whispered. "I will always remember."`
];

export const books: Book[] = [
  {
    id: '1',
    title: 'The Last Dragon',
    author: 'E.K. Sterling',
    genre: 'Fantasy',
    coverUrl: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1757421089i/241409095.jpg',
    pages: lastDragonPages,
  },
  {
    id: '2',
    title: 'Mahabharat: The Archer',
    author: 'Vyasa (Retold)',
    genre: 'Epic Mythology',
    coverUrl: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTESVzZR-zxcWVaqubtS14o-HHoek9NX4OCiEUTX2ygq0jQh5p3PAiVEHY_jr_JWw90VaEFi-N6',
    pages: mahabharatPages,
  },
  {
    id: '3',
    title: 'Tokyo After Dark',
    author: 'Haruki Murakami (Homage)',
    genre: 'Mystery Thriller',
    coverUrl: 'https://www.rizzolibookstore.com/sites/rizzolibookstore.com/files/styles/large/public/timberImage/97/9781951963347.jpg?itok=xMdDVq-M',
    pages: tokyoPages,
  },
  {
    id: '4',
    title: 'Stolen Memories',
    author: 'Isaac V. Heinlein',
    genre: 'Sci-Fi Drama',
    coverUrl: 'https://m.media-amazon.com/images/I/71YqTwlFHaL._AC_UF1000,1000_QL80_.jpg',
    pages: stolenMemoriesPages,
  },
];