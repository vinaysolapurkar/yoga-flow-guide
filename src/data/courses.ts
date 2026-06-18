export interface Lesson {
  id: string;
  number: number;
  title: string;
  description: string;
  duration: string;
  content: string;
  exercises: string[];
  keyTakeaways: string[];
  free: boolean;
}

export interface Course {
  title: string;
  subtitle: string;
  description: string;
  lessons: Lesson[];
  price: number;
  currency: string;
}

export const course: Course = {
  title: "The Complete Yoga Mastery Program",
  subtitle: "12 Lessons from Foundation to Advanced Practice",
  description: "Transform your body, calm your mind, and deepen your spirit through a comprehensive journey through yoga. From your very first pose to advanced sequences, this program guides you through every dimension of yoga practice.",
  price: 147,
  currency: "USD",
  lessons: [
    {
      id: "foundations-of-yoga",
      number: 1,
      title: "Foundations of Yoga: Breath, Body, and Mind",
      description: "Discover the essential principles that underpin all yoga practice. Learn the foundational philosophy, proper breathing techniques, and how to approach the mat with safety and awareness.",
      duration: "45 min",
      content: `<h2>Welcome to Your Yoga Journey</h2>
<p>Yoga is one of the world's oldest living traditions — a practice that has endured for thousands of years because it works. It works not just for the body, but for the mind, the emotions, and something that resists easy definition but that every serious practitioner eventually encounters: an opening to a deeper dimension of human experience.</p>
<p>In this foundational lesson, we lay the groundwork for everything that follows. We explore the core principles that will guide your practice, learn the fundamentals of yoga breathing, and understand how to approach the mat in a way that is safe, effective, and genuinely transformative.</p>

<h3>The Three Pillars of Yoga Practice</h3>
<p>Authentic yoga rests on three interconnected pillars: <strong>asana</strong> (physical postures), <strong>pranayama</strong> (breath regulation), and <strong>dhyana</strong> (meditation). Modern yoga often emphasizes the first pillar almost exclusively, but the tradition is clear: the physical practice is preparation for the deeper work of breath and mind.</p>
<p>This does not mean you need to meditate before you can practice asana. Rather, approach the physical practice with the qualities of meditation — presence, attention, non-judgment — and you will experience something far richer than mere exercise.</p>

<h3>The Foundational Breath: Three-Part Breathing</h3>
<p>Begin by learning to breathe fully and consciously. Lie on your back with knees bent. Place one hand on your belly and one on your chest. Begin to breathe in three stages: first expand the belly, then the ribs, then the chest. On the exhale, release from the chest first, then the ribs, then draw the belly in slightly to empty the lungs completely. This three-part breath becomes the foundation of all your pranayama work.</p>

<h3>The Principle of Ahimsa: Non-Harm in Practice</h3>
<p>The most important ethical principle in yoga — ahimsa, or non-violence — applies directly to how you practice. It means honoring the body's limits, distinguishing productive challenge from harmful strain, and approaching yourself with the same compassion you would offer a dear friend. This is not softness; it is intelligence.</p>

<h3>Setting Up Your Practice Space</h3>
<p>Your mat is your sanctuary. Even a small, dedicated space transforms practice. Keep your props within reach: blocks, a strap, a blanket. Ensure the room is warm enough for comfortable movement. Minimize interruptions. This consistent space becomes associated with practice and can itself evoke a meditative quality over time.</p>`,
      exercises: [
        "Practice three-part breathing for 5 minutes daily for one week, noting how it affects your energy and mental state",
        "Set up a dedicated practice space at home, however simple, and commit to using it",
        "Write in a journal about your intentions for this yoga journey: what do you hope to discover?",
        "Practice Mountain Pose (Tadasana) for 2 minutes, focusing on the quality of your breath"
      ],
      keyTakeaways: [
        "Yoga is a complete system encompassing body, breath, and mind — not just exercise",
        "Ahimsa (non-harm) is the most important principle: honor your body's signals",
        "Three-part breathing is the foundation of all pranayama practice",
        "Consistency in a modest practice produces more results than occasional heroic effort"
      ],
      free: true
    },
    {
      id: "standing-poses",
      number: 2,
      title: "Standing Poses: Building Strength from the Ground Up",
      description: "Master the foundational standing poses that form the backbone of any yoga practice. Learn Mountain Pose, the Warrior family, Triangle Pose, and more — with precise alignment cues.",
      duration: "55 min",
      content: `<h2>The Power of Standing Poses</h2>
<p>Standing poses are the foundation of a comprehensive yoga practice. They build strength, stability, and spatial awareness from the ground up. Unlike seated or reclined poses, standing poses require you to organize the entire body against gravity — a challenge that develops not only physical strength but also the mental quality of concentration and presence.</p>

<h3>Mountain Pose (Tadasana): The Blueprint for All Standing Poses</h3>
<p>Every standing pose is fundamentally a variation of Mountain Pose. Learning to stand with true awareness — feet rooting into the earth, legs active, core engaged, spine tall, arms alive by your sides, gaze steady — creates the template for every more complex standing position. Practice this pose with the same attention you would bring to a difficult balance.</p>

<h3>Warrior I (Virabhadrasana I)</h3>
<p>The Warrior family of poses builds tremendous strength in the legs, opens the hips, and develops the psychological qualities of the warrior: courage, focus, and determination. In Warrior I, one foot steps forward with a bent knee, while the back foot is at 45 degrees. The arms rise overhead as the heart lifts. This creates simultaneous stability in the lower body and expansiveness in the upper body.</p>
<p>Common alignment error: allowing the front knee to collapse inward. Press the knee out over the little toe and feel the outer hip engage. This protects the knee and creates a more powerful foundation.</p>

<h3>Warrior II (Virabhadrasana II)</h3>
<p>From Warrior I, open to Warrior II: arms extend parallel to the floor, gaze extends over the front fingertips, hips open toward the long edge of the mat. The foundation deepens as you sink the front thigh toward parallel with the floor. Breathe into the back of the body, expanding both front and back ribs equally.</p>

<h3>Triangle Pose (Trikonasana)</h3>
<p>Triangle Pose creates length through the entire side body while strengthening the legs. From a wide-legged stance, turn the front foot out 90 degrees and the back foot in 15 degrees. Extend forward over the front leg, lowering the front hand to the shin, a block, or the floor, while the upper arm extends toward the ceiling. The spine lengthens rather than collapsing down.</p>`,
      exercises: [
        "Hold Warrior II for 60 seconds on each side daily, breathing deeply and observing the mental challenge",
        "Practice the Warrior sequence (I → II → III) on each side, focusing on continuous breath",
        "Explore Triangle Pose with a block under your lower hand and note the difference in spinal length",
        "At the end of each standing pose session, stand in Mountain Pose for 1 minute and observe the effects"
      ],
      keyTakeaways: [
        "Mountain Pose is the blueprint for all standing poses — never take it for granted",
        "Standing poses build strength, stability, and mental focus simultaneously",
        "The legs provide the foundation: strong, stable legs allow the upper body to open freely",
        "Alignment serves both safety and depth — understanding why creates intelligent practice"
      ],
      free: true
    },
    {
      id: "seated-floor-poses",
      number: 3,
      title: "Seated and Floor Poses: Deepening Flexibility and Groundedness",
      description: "Explore the rich world of seated and reclined poses. Build hip flexibility, strengthen the back, and develop the grounded, stable quality that seated practice cultivates.",
      duration: "50 min",
      content: `<h2>The Earth as Teacher</h2>
<p>Seated and floor poses offer a different quality of practice than standing work. In contact with the earth, there is an inherent quality of groundedness and stability that makes seated postures particularly nourishing. The nervous system tends to calm in horizontal or earthbound positions, allowing for deeper opening and more sensitive internal observation.</p>

<h3>Staff Pose (Dandasana): The Foundation of All Seated Poses</h3>
<p>Just as Mountain Pose is the blueprint for standing work, Dandasana — seated with legs extended, back tall, hands pressing into the earth beside the hips — establishes the template for all seated poses. Building the strength to sit tall with active legs without back strain takes time, especially in Western bodies unaccustomed to floor sitting.</p>

<h3>Seated Forward Fold (Paschimottanasana)</h3>
<p>Paschimottanasana is one of the most celebrated poses in the classical tradition. Seated in Dandasana, on an inhale lengthen the spine; on the exhale, hinge from the hips (not the waist) to fold forward. The goal is length through the back body, not reaching the feet. Use a strap around the feet if the hamstrings are tight — this allows the spine to participate rather than rounding.</p>

<h3>Bound Angle Pose (Baddha Konasana)</h3>
<p>Bringing the soles of the feet together and allowing the knees to fall open like butterfly wings, Baddha Konasana is one of the most effective hip-opening poses. The key is to sit on the front edge of the sitting bones — use a folded blanket under the hips if the pelvis tilts backward. Over time, gravity gently opens the inner groin and hip joints.</p>

<h3>Supine Twists: Releasing the Spine</h3>
<p>Lying on the back and drawing one knee across the body while the opposite arm extends away, the supine twist provides gentle traction and rotation through the entire spine. These poses are particularly beneficial after standing practice or long periods of sitting. Breathe into the belly and allow the weight of the lowered knee to create the rotation gradually.</p>`,
      exercises: [
        "Practice seated forward fold with a strap daily, prioritizing spine length over depth of fold",
        "Spend 3 minutes in Baddha Konasana each morning, breathing into the inner groins",
        "Incorporate a supine twist at the end of every practice as a transition toward Savasana",
        "Notice which poses reveal the most tightness and spend extra time there across the week"
      ],
      keyTakeaways: [
        "Seated poses cultivate groundedness, stability, and inner reflection",
        "Hip tightness often originates from multiple sources — patient, regular practice is the only solution",
        "Props are not crutches — they are tools that allow the body to work more intelligently",
        "Breathing into areas of resistance accelerates release more effectively than forcing"
      ],
      free: false
    },
    {
      id: "balance-poses",
      number: 4,
      title: "Balance Poses: Cultivating Focus and Equanimity",
      description: "Develop physical and mental balance through Tree Pose, Warrior III, Half Moon, Eagle, and other balancing postures. Learn how balance training transforms concentration and presence.",
      duration: "45 min",
      content: `<h2>Balance as Metaphor</h2>
<p>Balance poses occupy a special place in yoga practice because they make visible what is usually invisible: the state of your mind. When the mind is scattered or agitated, balance is difficult. When the mind becomes focused and quiet, the body stills. Working with balance poses is therefore simultaneously a physical and a mental practice — the body becomes the barometer of the mind.</p>

<h3>Tree Pose (Vrksasana): Finding Your Roots</h3>
<p>Tree Pose is the classic introduction to balance work. Standing on one foot, the raised foot presses into the inner thigh (never the knee), while the arms either extend overhead or rest at the heart in prayer position. The standing leg engages fully — press all four corners of the foot into the earth, spread the toes, activate the thigh. Gaze at a single point (drishti) to stabilize the mind and therefore the body.</p>

<h3>Warrior III: Strength in Flight</h3>
<p>From Mountain Pose, shift the weight into one foot and, on an exhale, tip forward into Warrior III: the torso becomes parallel to the floor while the back leg extends behind. Arms can reach forward, remain at the hips, or extend back alongside the body. This pose builds extraordinary strength in the standing leg and hip while requiring the core to stabilize the entire structure.</p>

<h3>Half Moon (Ardha Chandrasana)</h3>
<p>Half Moon takes balance into a lateral dimension. From Triangle Pose, bend the front knee, place a block under the front hand, and lift the back leg to hip height. The top arm reaches toward the ceiling. This multidirectional balance challenge requires simultaneous strength, flexibility, and mental focus — making it one of yoga's most complete poses.</p>

<h3>Eagle Pose (Garudasana)</h3>
<p>Eagle wraps the arms and legs in a challenging bind that requires deep hip and shoulder flexibility alongside balance. This pose improves concentration, opens the joints of the upper back, and develops the unique strength required for stabilizing in unusual positions. Hold for five steady breaths and notice how the challenge of the bind requires deeper mental focus.</p>`,
      exercises: [
        "Practice Tree Pose with eyes open and then closed, observing how the mind affects the body",
        "Work on Warrior III daily, gradually extending the time held from 3 to 10 breaths",
        "Practice balance poses near a wall initially — remove the wall support as confidence grows",
        "After each balance sequence, notice how your overall sense of mental clarity compares to before"
      ],
      keyTakeaways: [
        "The state of the mind is directly reflected in the body's ability to balance",
        "Drishti (focused gaze) is one of the most effective tools for improving balance",
        "Balance poses improve not just stability but concentration, presence, and equanimity",
        "Wobbling is not failure — it is the practice; only perfectly still trees are dead"
      ],
      free: false
    },
    {
      id: "inversions",
      number: 5,
      title: "Inversions: Turning Your World Upside Down",
      description: "Safely progress into inversions — from legs up the wall to shoulderstand, headstand, and beyond. Learn the physical preparation, alignment, and mental qualities that make inversions transformative.",
      duration: "60 min",
      content: `<h2>The World Inverted</h2>
<p>Inversions — poses where the heart is above the head — hold a special place in the yoga tradition. They reverse the habitual orientation to gravity, redirecting blood flow to the brain and upper body, stimulating the lymphatic and endocrine systems, and creating the psychological effect of seeing the world from a completely new perspective. Practiced intelligently, inversions are among yoga's most potent tools.</p>

<h3>Foundation Inversions: Building the Groundwork</h3>
<p>Begin with Legs Up the Wall (Viparita Karani) — one of yoga's simplest and most restorative inversions. Lying on your back with legs extending up a wall, this pose reverses venous blood flow from the legs, calms the nervous system, and provides an accessible introduction to the psychological experience of inversion. Practice for 5-15 minutes and feel the profound rest it offers.</p>

<h3>Shoulderstand (Sarvangasana)</h3>
<p>Shoulderstand is called the Queen of Poses for its comprehensive effects on the body's systems. Lifting the legs and hips overhead while resting on the shoulders and upper arms, this pose requires a folded blanket under the shoulders to protect the cervical spine — this detail is not optional. Build gradually: first practice Bridge Pose, then Supported Shoulderstand with a block under the sacrum.</p>

<h3>Headstand (Sirsasana)</h3>
<p>The King of Poses requires months of preparation: strong shoulders, strong core, and the ability to be calm upside down. Begin with Dolphin Pose to build the necessary shoulder and arm strength. Learn to balance with the crown of the head — never the forehead or the back of the skull. Entering through a supported tripod headstand against a wall allows for safe exploration.</p>

<h3>The Mental Dimension of Inversions</h3>
<p>Beyond the physical benefits, inversions cultivate the psychological quality of courage and willingness to engage with discomfort and unfamiliar territory. The first time you kick up into a headstand, you experience a quality of aliveness and presence that is difficult to access in any other way. This is why the tradition values inversions so highly — they are transformative in ways that go beyond the physical.</p>`,
      exercises: [
        "Practice Legs Up the Wall for 10 minutes every evening for one week as an introduction to inversion",
        "Build shoulderstand preparation by practicing Bridge Pose and Half Shoulderstand with a bolster",
        "Work on Dolphin Pose for 5 breaths daily to build shoulder strength for headstand",
        "Journal about any fear or resistance you notice around inversions — this is valuable self-knowledge"
      ],
      keyTakeaways: [
        "Always use a folded blanket under the shoulders in Shoulderstand to protect the cervical spine",
        "Inversions have profound physiological effects on circulation, the endocrine system, and the nervous system",
        "The courage required for inversions translates into courage in life",
        "Progress slowly and with support — rushing inversions is the most common source of yoga injuries"
      ],
      free: false
    },
    {
      id: "backbends",
      number: 6,
      title: "Backbends: Opening the Heart and Awakening Energy",
      description: "Explore the full spectrum of backbends from gentle Cobra to full Wheel Pose. Learn the anatomy, sequencing, and energetic significance of heart-opening practices.",
      duration: "50 min",
      content: `<h2>The Heart Opens</h2>
<p>Backbends are among the most energetically potent poses in yoga. They work in the opposite direction from most daily activities — reversing the forward rounding of the modern posture, opening the chest and lungs, stretching the hip flexors compressed by sitting, and creating a quality of expansiveness and openness that practitioners often describe as literally heart-opening.</p>

<h3>Anatomical Foundations</h3>
<p>The spine has a natural S-curve: the lumbar spine curves forward (lordosis), the thoracic spine curves backward (kyphosis), and the cervical spine curves forward again. A healthy backbend creates extension along the entire spine — but because the lumbar spine is inherently mobile while the thoracic spine tends to be stiff, most people hinge excessively in the lower back. Learning to move the backbend into the upper back is the central skill of this work.</p>

<h3>The Backbend Progression</h3>
<p>Begin with Cobra Pose (Bhujangasana): lying face down, press the hands into the floor and lift the chest, keeping the elbows bent and the lower ribs in contact with the mat. This gentle backbend mobilizes the thoracic spine without stressing the lumbar. Progress to Low Cobra, Full Cobra, Upward Facing Dog, Camel Pose, Bridge Pose, and eventually Wheel Pose (Urdhva Dhanurasana), following the stages only when each previous stage is comfortable.</p>

<h3>Wheel Pose (Urdhva Dhanurasana)</h3>
<p>Full Wheel Pose requires considerable preparation: open shoulders, flexible hip flexors, strong arms, and a mobile thoracic spine. Before attempting it, ensure you can comfortably hold Bridge Pose with the thighs parallel to the floor for ten breaths. When ready, plant the hands beside the ears, press into the floor, and lift the hips and chest simultaneously. Do not collapse into the lower back — distribute the curve along the entire spine.</p>

<h3>Counterposes</h3>
<p>Every backbend session must be followed by intelligent counterposes: Child's Pose, Knees to Chest, Supine Twists. These poses neutralize the spine after intense extension and prevent the soreness that can result from backbend practice without adequate cooling down. Never skip this phase.</p>`,
      exercises: [
        "Practice the full backbend progression from Cobra to Bridge every morning for two weeks",
        "Work specifically on thoracic mobility: practice Supported Fish Pose on a rolled blanket daily",
        "Strengthen the back extensors with Locust Pose variations before attempting deeper backbends",
        "Note the emotional and energetic effects of backbend practice in your yoga journal"
      ],
      keyTakeaways: [
        "Distribute the backbend along the entire spine — particularly into the thoracic spine — to protect the lower back",
        "Hip flexor flexibility is essential for deep backbends: prepare with Low Lunge",
        "Backbends are energizing and can be stimulating — practice them earlier in the day rather than before sleep",
        "Always follow backbend practice with appropriate counterposes for spinal balance"
      ],
      free: false
    },
    {
      id: "twists-forward-folds",
      number: 7,
      title: "Twists and Forward Folds: Integration and Introspection",
      description: "Master the art of spinal twists and deep forward folds. Learn how these poses detoxify the body, calm the nervous system, and create the internal focus of a mature yoga practice.",
      duration: "45 min",
      content: `<h2>Going Within</h2>
<p>Twists and forward folds share a common quality: they turn the practitioner's attention inward. While backbends and inversions often feel expansive and outward-moving, twists and forward folds tend to induce a quality of withdrawal from the senses — what the tradition calls pratyahara — that makes them particularly valuable for preparing for meditation.</p>

<h3>Seated Twists: Wringing Out the Spine</h3>
<p>The classic seated twist, Half Lord of the Fishes Pose (Ardha Matsyendrasana), rotates the spine while maintaining a tall, lifted posture. Sit in Dandasana, cross one foot to the outside of the opposite knee, inhale to lengthen, and on the exhale, rotate to face the bent knee, using the arm as a lever against the raised knee. Each exhale offers an opportunity to rotate a little further; each inhale recreates length in the spine.</p>

<h3>Standing Twists: Revolved Triangle and Revolved Crescent</h3>
<p>Standing twists add the challenge of balance and the stability demands of standing poses to the rotational work of the twist. Revolved Triangle requires careful alignment of the pelvis and spine before rotation is added. These poses build the unique coordination that complex movements require and develop extraordinary strength throughout the torso.</p>

<h3>The Art of the Forward Fold</h3>
<p>Forward folds — both standing and seated — stimulate the parasympathetic nervous system through the forward curl of the spine and the gentle pressure on the abdominal organs. When practiced with a long, even breath, they are among yoga's most calming poses. The key instruction: fold from the hips, not the waist. The hip crease deepens while the spine remains as long as possible.</p>

<h3>Deep Forward Folds: Patience as Practice</h3>
<p>Deep hamstring and hip-flexor flexibility comes only from patient, regular practice. The connective tissue that limits these folds — fascia, tendons, and joint capsules — changes more slowly than muscle. This means that forward fold practice requires years rather than weeks to produce its full effects. The practitioner who has been folding for twenty years inhabits a different body than when they began.</p>`,
      exercises: [
        "Practice Seated Spinal Twist on both sides for 10 breaths each as part of every yoga session",
        "In standing forward fold, alternate between a deep release and a half-lift to develop the folding mechanics",
        "Try Yin Yoga forward folds (held for 3-5 minutes) to access the connective tissue level of the practice",
        "Use forward folds as a transition to meditation: 5 minutes of seated forward fold before meditation sits"
      ],
      keyTakeaways: [
        "Twists stimulate the abdominal organs, improve spinal mobility, and create the inner-turning quality of pratyahara",
        "Forward folds activate the parasympathetic nervous system and are among yoga's most calming poses",
        "Folding from the hip hinge (not the waist) protects the spine and creates genuine hamstring stretch",
        "Consistent forward fold practice over years creates profound changes in the posterior body"
      ],
      free: false
    },
    {
      id: "sun-salutations",
      number: 8,
      title: "Sun Salutations: The Heart of the Vinyasa Practice",
      description: "Master both Sun Salutation A and B in complete detail. Understand the traditional meaning, learn the precise vinyasa transitions, and build a sustainable flowing practice.",
      duration: "55 min",
      content: `<h2>The Ancient Ritual of Greeting the Sun</h2>
<p>The Sun Salutation (Surya Namaskar) is perhaps the most widely practiced yoga sequence in the world. Originally performed as a devotional practice at sunrise, facing east, it is a complete practice in itself: building heat, developing strength and flexibility, coordinating breath with movement, and creating the flowing, meditative state that characterizes Vinyasa practice at its best.</p>

<h3>Sun Salutation A: The Classic Foundation</h3>
<p>Sun A consists of nine poses linked by breath: Mountain Pose, Forward Fold, Half Lift, High Plank, Chaturanga, Upward Facing Dog (or Cobra), Downward Facing Dog, Half Lift, Forward Fold, and back to Mountain. The entire sequence follows the inhale-exhale rhythm: rising on the inhale, descending on the exhale. Practiced at the right pace — neither rushed nor labored — it creates a moving meditation of extraordinary beauty.</p>
<p>The key technical challenge is Chaturanga Dandasana: the four-limbed staff pose. Most beginners use too much lower back and not enough arms and core. The body should be one plank from head to heels, lowering until the elbows reach 90 degrees. Many yoga injuries originate from Chaturanga practiced carelessly thousands of times. Learn it correctly from the beginning.</p>

<h3>Sun Salutation B: Building Intensity</h3>
<p>Sun B adds Warrior I and Chair Pose to the basic structure, significantly increasing the physical demands and creating more heat in the body. The additional poses deepen the hip work and build greater strength and endurance. In Ashtanga Yoga, five rounds of each salutation open every practice — a powerful and time-tested beginning that warms the entire body in about fifteen minutes.</p>

<h3>Finding Your Own Rhythm</h3>
<p>With practice, Sun Salutations become a form of moving meditation — the sequence becomes so familiar that the conscious mind no longer needs to direct each movement, and a deeper quality of attention becomes available. This is one of the great gifts of sequences practiced repeatedly: the known form creates space for deeper exploration.</p>`,
      exercises: [
        "Learn Sun Salutation A completely before adding B, working through each transition slowly",
        "Practice 3 rounds of Sun A daily for two weeks, noting how your body and breath develop",
        "Once comfortable, add 2 rounds of Sun B and observe the increased physical demand",
        "Attend a led Vinyasa or Ashtanga class to experience Sun Salutations in a group energy field"
      ],
      keyTakeaways: [
        "Sun Salutations are a complete practice in themselves — they build heat, strength, flexibility, and breath awareness",
        "Chaturanga is the most technically demanding and most commonly practiced pose in modern yoga — learn it correctly",
        "The breath leads the movement, not the other way around — if you lose the breath, slow down",
        "Repetition of the same sequence over time creates the conditions for genuine moving meditation"
      ],
      free: false
    },
    {
      id: "breathwork-pranayama",
      number: 9,
      title: "Breathwork and Pranayama: Mastering the Life Force",
      description: "Deepen your understanding and practice of pranayama. Explore Ujjayi, Nadi Shodhana, Kapalabhati, Bhramari, and advanced breath retention techniques.",
      duration: "50 min",
      content: `<h2>Prana: The Life Force</h2>
<p>The ancient yogis identified prana — the life force or vital energy — as the underlying animating principle of all living beings. They discovered that by working with the breath, the primary vehicle of prana in the body, one could directly influence not just the physical body but the mind, the emotions, and ultimately consciousness itself. This discovery is the foundation of pranayama — the science of breathing.</p>

<h3>Ujjayi: The Ocean Breath</h3>
<p>Ujjayi pranayama is the breath that powers Vinyasa and Ashtanga practice. By slightly constricting the throat, creating a gentle ocean-like sound on both the inhale and exhale, Ujjayi produces several important effects: it creates internal heat, focuses the mind, extends the breath, and provides a constant sonic feedback that allows the practitioner to monitor the quality of breath throughout practice. This is the breath you hear in a Vinyasa class — that soft oceanic sound that pervades the room.</p>

<h3>Nadi Shodhana: Alternate Nostril Breathing</h3>
<p>Nadi Shodhana — alternate nostril breathing — is considered in the tradition to be the most balancing of all pranayama practices. It alternates the breath between left and right nostrils, activating the corresponding channels (nadis) and hemispheres of the brain. Research confirms what practitioners experience: this practice creates profound mental clarity and emotional balance. Fifteen minutes of Nadi Shodhana before meditation deepens the practice dramatically.</p>

<h3>Kapalabhati: Breath of Fire</h3>
<p>Kapalabhati — literally "skull-shining breath" — consists of rapid, sharp, passive inhales and forceful, active exhales. This technique energizes the nervous system, clears the respiratory tract, activates the core muscles, and creates a quality of shining alertness in the mind. Begin with 30 rounds and gradually increase. Contraindications include pregnancy, high blood pressure, and heart conditions.</p>

<h3>Kumbhaka: The Practice of Breath Retention</h3>
<p>Breath retention (kumbhaka) — holding the breath after inhale (antara kumbhaka) or after exhale (bahya kumbhaka) — is among the most advanced pranayama practices. In these pauses, the yogi enters the stillness between breaths that reflects the stillness of mind that is the goal of all yoga practice. Begin with natural holds — the organic pause between breath — before practicing intentional retention.</p>`,
      exercises: [
        "Practice Nadi Shodhana for 10 minutes before your morning meditation for one month",
        "Learn to use Ujjayi breath throughout your entire asana practice",
        "Build a Kapalabhati practice from 30 to 100 rounds over the course of a month",
        "Explore the natural pauses between breaths in your sitting meditation"
      ],
      keyTakeaways: [
        "Pranayama works directly with the autonomic nervous system — making it one of yoga's most powerful tools",
        "Ujjayi breath is the foundation of Vinyasa practice and should be learned before the poses",
        "Nadi Shodhana is the most balancing pranayama — particularly valuable before meditation",
        "Advanced pranayama (especially breath retention) should be learned under the guidance of an experienced teacher"
      ],
      free: false
    },
    {
      id: "meditation-practice",
      number: 10,
      title: "Meditation: Stilling the Mind's Movements",
      description: "Develop a sustainable meditation practice. Explore sitting techniques, mindfulness, mantra, visualization, and Yoga Nidra — understanding both technique and the philosophy behind them.",
      duration: "55 min",
      content: `<h2>The Goal of All Yoga</h2>
<p>Patanjali's Yoga Sutras opens with one of the most important sentences in world philosophy: "Yogas chitta vritti nirodhah" — Yoga is the cessation of the fluctuations of the mind. Everything in yoga — the poses, the breathwork, the ethical guidelines — is preparation for this stillness. Meditation is where this stillness is directly cultivated and eventually found.</p>

<h3>What Meditation Is and Is Not</h3>
<p>Meditation is the practice of observing the mind without being identified with its contents. It is not the achievement of a blank mind — that is neither possible nor the goal. It is the development of a quality of witnessing awareness that can be present with whatever arises — thoughts, sensations, emotions — without being swept away. This quality of presence is, in itself, profoundly restful and clarifying.</p>

<h3>Establishing Your Sitting Practice</h3>
<p>Choose a posture that allows you to be comfortable enough to remain still and alert enough to stay awake. Classic seated positions — Sukhasana (easy cross-legged), Virasana (hero pose), or a supported chair sit — each have their merits. The most important principle: the spine should be tall and the body at ease. A meditation cushion (zafu) or folded blanket under the hips dramatically improves sitting comfort.</p>

<h3>Mindfulness Meditation: The Open Awareness Practice</h3>
<p>Begin with breath awareness: simply observe the natural breath without changing it. When the mind wanders — and it will, frequently — simply notice that it has wandered and return the attention to the breath. This returning, done thousands of times, is the actual practice. Over weeks and months, the gap between wandering and returning shortens, and the periods of focused presence lengthen.</p>

<h3>Mantra and Trataka</h3>
<p>The repetition of a sacred sound (mantra) gives the mind a single point of focus, making concentration more accessible than the subtler object of the breath. Traditional mantras like "So Hum" (I am that) or "Om" provide both a focus and, in the tradition, are considered vehicles for deeper states of consciousness. Trataka — focused gazing at a candle flame — is another classical concentration practice that develops one-pointed attention with remarkable speed.</p>`,
      exercises: [
        "Commit to 10 minutes of daily sitting meditation for 30 days — consistency matters more than duration",
        "Practice Loving-Kindness Meditation (Metta) for 20 minutes, extending compassion to yourself and others",
        "Explore Yoga Nidra practice (use a guided recording) to experience the borderland between waking and sleep",
        "After your morning asana and pranayama, sit for 10 minutes in simple breath awareness"
      ],
      keyTakeaways: [
        "Meditation is the goal of all yoga practice — the physical and breath work are preparation for stillness",
        "Thoughts are not the enemy of meditation — grasping and aversion are. Observe thoughts without engagement",
        "Consistency across months and years produces the genuine transformation that meditation offers",
        "Yoga Nidra is an exceptional tool for rest, healing, and accessing the subconscious"
      ],
      free: false
    },
    {
      id: "sequences-for-life",
      number: 11,
      title: "Sequences for Life: Yoga for Specific Needs and Conditions",
      description: "Create and adapt sequences for back pain, stress, poor sleep, prenatal needs, athletic recovery, and the natural aging process. Learn to be your own yoga therapist.",
      duration: "60 min",
      content: `<h2>Yoga as Therapeutic Tool</h2>
<p>One of yoga's most remarkable qualities is its adaptability. The same tradition that contains advanced practices for highly fit, experienced practitioners also offers gentle, accessible sequences for those managing pain, illness, injury, or the natural challenges of aging. This therapeutic dimension of yoga has been validated by extensive research and is changing the way medicine approaches many chronic conditions.</p>

<h3>Yoga for Back Pain</h3>
<p>Lower back pain affects 80% of adults at some point, and yoga is one of the most evidence-supported non-pharmacological interventions. The key sequence for most mechanical back pain includes: Cat-Cow (spinal mobilization), Child's Pose (gentle traction and rest), Bridge Pose (strengthening the posterior chain), Supine Twist (releasing the SI joint), and Savasana. Practiced daily for six weeks, this sequence produces significant and lasting relief for most people.</p>

<h3>Yoga for Anxiety and Stress</h3>
<p>The parasympathetic-activating effects of slow, deep breathing combined with forward folds, long holds, and restorative poses make yoga one of the most effective interventions for anxiety disorders. A sequence emphasizing Legs Up the Wall, supported Bound Angle Pose, Child's Pose, and a 20-minute Savasana with Nadi Shodhana breathing can reduce anxiety symptoms within a single session.</p>

<h3>Yoga for Sleep</h3>
<p>A 20-minute bedtime sequence practiced consistently has been shown to significantly improve both sleep onset and sleep quality. The sequence: gentle neck and shoulder rolls, seated forward fold, Supine Twist, Legs Up the Wall, and an extended Savasana with slow, deep breathing. Critically: this must be done without screens for at least 30 minutes before bed.</p>

<h3>Yoga for Athletes: Recovery and Performance</h3>
<p>Yoga enhances athletic performance through improved mobility, better body awareness, more efficient breathing, and superior recovery. The hip-opening sequence (Pigeon Pose, Figure Four, Low Lunge) addresses the most common areas of athletic restriction. Post-workout, a 20-minute restorative sequence with emphasis on the worked muscles reduces DOMS (delayed onset muscle soreness) and speeds recovery.</p>`,
      exercises: [
        "Design your own therapeutic sequence based on your current greatest physical challenge",
        "Practice the 20-minute sleep sequence for two weeks and objectively assess your sleep quality",
        "If you play a sport or run, build a specific yoga sequence to support that activity",
        "Research yoga therapy and its applications for conditions you or loved ones face"
      ],
      keyTakeaways: [
        "Yoga's adaptability makes it therapeutic for an extraordinary range of conditions",
        "Yoga for back pain is supported by substantial clinical research — it should be widely prescribed",
        "Restorative yoga specifically targets the nervous system dysregulation that underlies many modern health issues",
        "Every practitioner should know how to adapt their practice when facing injury, illness, or specific needs"
      ],
      free: false
    },
    {
      id: "advanced-practice",
      number: 12,
      title: "Advanced Practice: The Continuing Journey",
      description: "Integrate everything you've learned into a personal, sustainable long-term practice. Explore advanced poses and sequences, understand where yoga can take you, and receive guidance for the path ahead.",
      duration: "65 min",
      content: `<h2>The Practice of a Lifetime</h2>
<p>You have reached the final lesson of this program, but in another sense, you are still at the very beginning. A yoga teacher with thirty years of practice will tell you they are still learning, still discovering, still surprised by what their body and mind reveal. This is the nature of yoga — not a finite curriculum to be completed, but a living practice that evolves with you across decades and life stages.</p>

<h3>Integrating the Eight Limbs</h3>
<p>If you have engaged genuinely with this program, you have touched all eight limbs of Patanjali's path: the ethics (yamas and niyamas) through reflection on how to live; the physical practice (asana); the breathwork (pranayama); the withdrawal of the senses (pratyahara) in meditative poses; concentration (dharana) in balance and challenging sequences; and the beginnings of meditation (dhyana). The final limb — samadhi, absorption in the object of meditation — is not achieved but received, as a natural result of sustained, sincere practice.</p>

<h3>Advanced Asana: What It Means and What It Doesn't</h3>
<p>Advanced asana is not the goal of yoga — it is one possible vehicle. A practitioner who has been sitting in simple cross-legged meditation for twenty years, breathing fully, living ethically, and cultivating loving presence has made more progress on the yogic path than one who can perform spectacular feats of physical flexibility but whose practice has not touched their inner life.</p>
<p>That said, advanced asana offers its own gifts: the development of extraordinary body awareness, the discipline of working with long-term projects that require patience and intelligence, and the discovery that the limits we believe are fixed are actually moveable with the right approach. Pursue advanced asana as an expression of curiosity and discipline, not as a status symbol.</p>

<h3>Building Your Long-Term Practice</h3>
<p>A sustainable long-term practice is built on three foundations: variety (different styles, teachers, and traditions enrich the practice), consistency (a little every day compounds over time), and depth (returning to the fundamentals with ever-greater attention reveals that there is no bottom to the well). Find teachers who inspire you. Study the texts. Practice with a community when you can. But above all — practice.</p>

<h3>A Final Word</h3>
<p>Yoga teaches that the transformation you seek is not outside you, waiting to be discovered — it is already present, waiting to be uncovered. Every practice session, however ordinary it may feel, is a step in the uncovering. The poses change. The breath deepens. The mind gradually quiets. And in the spaces that practice creates, something that has always been there begins to be felt more clearly. This is the deepest gift of yoga, and it is available to anyone willing to begin.</p>`,
      exercises: [
        "Design your ideal weekly yoga schedule and commit to it for three months as a personal experiment",
        "Choose one advanced pose as a six-month project — research its prerequisites and build toward it intelligently",
        "Begin studying one classical yoga text in depth: the Yoga Sutras, Bhagavad Gita, or Hatha Yoga Pradipika",
        "Find a teacher whose approach resonates with you and deepen your study with their guidance"
      ],
      keyTakeaways: [
        "The goal of yoga is not advanced poses but the cultivation of presence, awareness, and liberation",
        "A sustainable long-term practice requires variety, consistency, and a willingness to go deeper",
        "The best yoga teacher you will ever have is your own direct experience — honor it",
        "The practice is never finished — every morning, you begin again"
      ],
      free: false
    }
  ]
};
