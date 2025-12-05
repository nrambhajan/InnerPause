// Mental Wellness Content for Daily Thinking Prompts
// Designed to support people with depression and anxiety

// Mood options for tracking
export const moodOptions = [
  { emoji: '😔', label: 'Struggling', value: 1, color: '#6B7280' },
  { emoji: '😕', label: 'Low', value: 2, color: '#9CA3AF' },
  { emoji: '😐', label: 'Okay', value: 3, color: '#FCD34D' },
  { emoji: '🙂', label: 'Good', value: 4, color: '#86EFAC' },
  { emoji: '😊', label: 'Great', value: 5, color: '#34D399' },
];

// Daily affirmations for depression and anxiety
export const affirmations = [
  "I am doing the best I can, and that is enough.",
  "This feeling is temporary. It will pass.",
  "I deserve peace, love, and happiness.",
  "I am stronger than my anxiety.",
  "It's okay to take things one moment at a time.",
  "I am worthy of good things.",
  "My feelings are valid, but they don't define me.",
  "I have survived difficult days before. I will survive this one too.",
  "I am allowed to rest without guilt.",
  "I am making progress, even when I can't see it.",
  "I choose to be gentle with myself today.",
  "My worth is not measured by my productivity.",
  "I am not my thoughts. I can observe them and let them go.",
  "I have the power to create change in my life.",
  "I am learning and growing every day.",
  "It's okay to ask for help. That takes courage.",
  "I accept myself as I am right now.",
  "I release what I cannot control.",
  "I am safe in this present moment.",
  "I trust myself to handle whatever comes.",
  "My mental health matters. Taking care of it is not selfish.",
  "I am not alone in this journey.",
  "Small steps are still steps forward.",
  "I give myself permission to feel without judgment.",
  "I am resilient, even when I don't feel like it.",
  "Today I choose hope over fear.",
  "I am worthy of love exactly as I am.",
  "My struggles do not diminish my value.",
  "I am capable of overcoming challenges.",
  "Peace is possible for me.",
];

// Grounding exercises (5-4-3-2-1 technique and more)
export const groundingExercises = [
  {
    name: "5-4-3-2-1 Senses",
    description: "Bring yourself to the present moment",
    steps: [
      "Name 5 things you can SEE around you",
      "Name 4 things you can TOUCH or feel",
      "Name 3 things you can HEAR right now",
      "Name 2 things you can SMELL",
      "Name 1 thing you can TASTE",
    ],
    duration: "3-5 minutes",
  },
  {
    name: "Body Scan",
    description: "Release tension from your body",
    steps: [
      "Close your eyes and take a deep breath",
      "Notice any tension in your forehead and release it",
      "Relax your jaw and shoulders",
      "Feel your hands and let them soften",
      "Notice your feet on the ground",
      "Take three deep breaths",
    ],
    duration: "5 minutes",
  },
  {
    name: "Safe Place Visualization",
    description: "Create a mental sanctuary",
    steps: [
      "Close your eyes and breathe slowly",
      "Imagine a place where you feel completely safe",
      "Notice the colors, sounds, and textures there",
      "Feel the safety and peace of this place",
      "Know you can return here anytime",
    ],
    duration: "5-10 minutes",
  },
  {
    name: "Anchor Breathing",
    description: "Connect to the present moment",
    steps: [
      "Place both feet flat on the ground",
      "Feel the weight of your body in your seat",
      "Place one hand on your heart, one on your belly",
      "Breathe in for 4 counts",
      "Hold for 4 counts",
      "Breathe out for 6 counts",
      "Repeat 5 times",
    ],
    duration: "3 minutes",
  },
];

// Breathing exercises
export const breathingExercises = [
  {
    name: "4-7-8 Calming Breath",
    description: "Reduces anxiety and promotes sleep",
    inhale: 4,
    hold: 7,
    exhale: 8,
    cycles: 4,
  },
  {
    name: "Box Breathing",
    description: "Used by Navy SEALs for stress relief",
    inhale: 4,
    hold: 4,
    exhale: 4,
    holdAfter: 4,
    cycles: 4,
  },
  {
    name: "Relaxing Breath",
    description: "Simple and calming",
    inhale: 4,
    hold: 2,
    exhale: 6,
    cycles: 6,
  },
];

// Gratitude prompts
export const gratitudePrompts = [
  "What small thing brought you comfort today?",
  "Who in your life are you thankful for right now?",
  "What ability or skill are you grateful to have?",
  "What made you smile recently, even briefly?",
  "What part of your home brings you peace?",
  "What kindness did someone show you recently?",
  "What about your body are you grateful for today?",
  "What lesson from a hard time are you thankful for now?",
  "What simple pleasure did you enjoy today?",
  "What memory brings you warmth when you think of it?",
  "What technology or convenience are you grateful for?",
  "What food nourished you today?",
  "What book, song, or movie has helped you?",
  "What change in yourself are you proud of?",
  "What beauty did you notice in nature today?",
];

// Depression-specific reflection prompts
export const depressionPrompts = [
  "What is one tiny thing you accomplished today? (Even getting out of bed counts)",
  "If your depression could speak, what would it say? What would you say back?",
  "What would you tell a friend feeling exactly like you do right now?",
  "What is one thing that used to bring you joy? Can you do a small version of it?",
  "What does your body need right now that you've been ignoring?",
  "What lie is depression telling you today that isn't true?",
  "When was the last time you felt okay? What was happening then?",
  "What is one boundary you need to set to protect your energy?",
  "What would 'being gentle with yourself' look like today?",
  "What small victory can you celebrate, no matter how minor?",
  "What support do you need that you haven't asked for?",
  "What would you do today if depression wasn't deciding for you?",
  "What thought pattern keeps showing up? Is it helping or hurting?",
  "What is one thing you can forgive yourself for today?",
  "How would you comfort your younger self who felt this way?",
];

// Anxiety-specific reflection prompts
export const anxietyPrompts = [
  "What am I actually afraid of? Is it likely to happen?",
  "What is within my control right now? What isn't?",
  "If I zoom out 5 years, will this moment still feel this big?",
  "What evidence do I have against my worst-case scenario?",
  "What would I tell someone I love who felt this anxious?",
  "What is my body trying to protect me from right now?",
  "What is one thing I can do right now to feel slightly safer?",
  "What uncertainty am I struggling to accept today?",
  "What 'what ifs' are taking up space in my mind?",
  "What does anxiety sound like in my head? Is that voice kind?",
  "What would it feel like to let go of this worry for just one hour?",
  "What has actually happened vs. what I'm imagining?",
  "Where do I feel anxiety in my body right now?",
  "What routine or ritual helps me feel grounded?",
  "What permission do I need to give myself today?",
];

// Crisis resources (important for mental health apps)
export const crisisResources = {
  message: "If you're in crisis or having thoughts of self-harm, please reach out:",
  resources: [
    { name: "National Suicide Prevention Lifeline", contact: "988 (US)" },
    { name: "Crisis Text Line", contact: "Text HOME to 741741" },
    { name: "International Association for Suicide Prevention", contact: "https://www.iasp.info/resources/Crisis_Centres/" },
    { name: "iCall (India)", contact: "9152987821" },
    { name: "Vandrevala Foundation (India)", contact: "1860-2662-345" },
  ],
  reminder: "You are not alone. Help is available. You matter.",
};

// Self-care suggestions
export const selfCareSuggestions = [
  { category: "Body", items: ["Take a warm shower", "Stretch for 5 minutes", "Drink a glass of water", "Go for a short walk", "Rest your eyes"] },
  { category: "Mind", items: ["Write 3 things you're grateful for", "Do a breathing exercise", "Listen to calming music", "Practice the 5-4-3-2-1 technique", "Take a break from screens"] },
  { category: "Connection", items: ["Text someone you trust", "Pet an animal", "Call a friend or family member", "Smile at a stranger", "Write a kind note to yourself"] },
  { category: "Comfort", items: ["Make your favorite drink", "Wrap yourself in a blanket", "Light a candle", "Look at photos that make you happy", "Watch something funny"] },
];

// Get random affirmation
export const getRandomAffirmation = () => {
  return affirmations[Math.floor(Math.random() * affirmations.length)];
};

// Get random gratitude prompt
export const getRandomGratitudePrompt = () => {
  return gratitudePrompts[Math.floor(Math.random() * gratitudePrompts.length)];
};

// Get daily affirmation (consistent per day)
export const getDailyAffirmation = () => {
  const dayOfYear = Math.floor(
    (new Date() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24)
  );
  return affirmations[dayOfYear % affirmations.length];
};

