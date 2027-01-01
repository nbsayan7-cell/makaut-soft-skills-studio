export const UNITS = [
  {
    id: 1,
    title: 'Unit I: Self-Analysis, SWOT & Esteem',
    priority: 'High',
    image: 'assets/unit1-swot-esteem.jpg',
    simplified: [
      'Self-Analysis is the systematic examination of your personality, abilities, strengths, weaknesses, emotions, values, and behaviour.',
      'SWOT stands for Strengths and Weaknesses (internal), plus Opportunities and Threats (external).',
      'Who Am I? explores your self-identity (interests, values, strengths, motivators, future self) alongside key attributes like honesty, discipline, adaptability, and empathy.',
      'Self-confidence is belief in your ability to do a specific task; self-esteem is your overall sense of personal worth (Healthy, Low, or Inflated/Fragile).',
      'Boost self-esteem via positive self-talk, realistic goal setting, self-acceptance, skill development, healthy relationships, learning from failure, and self-care.',
    ],
    original: [
      'Self-Analysis: Systematic examination of personality, abilities, strengths, weaknesses, emotions, values, and behaviour. Importance: Self-awareness, Personal development, Career planning, Better decisions, Confidence.',
      'SWOT Analysis: S (Strengths - internal +), W (Weaknesses - internal -), O (Opportunities - external +), T (Threats - external -). Example: Math skill (S), presentation skills (W), college workshops (O), placement competition (T).',
      'Who Am I? & Attributes: Self-identity (beliefs, values, interests, roles). Attributes: Honesty, Discipline, Responsibility, Adaptability, Empathy, Perseverance, Communication.',
      'Self-Confidence: Belief in ability to handle a task; improved via practice, achievable goals, preparation, constructive self-talk, feedback.',
      'Self-Esteem States (2025 PYQ 1M): Healthy, Low, Inflated or fragile. Strategies (2025 PYQ 5M): Positive self-talk, Goal setting, Self-acceptance, Skill development, Healthy relationships, Learn from failure, Self-care.',
    ],
    analogy: 'Self-Confidence is knowing you can drive a car; Self-Esteem is knowing you still matter even if you miss a turn.',
    example: 'Engineering student SWOT: Math skill (S), stage fear (W), college workshops (O), placement competition (T).',
    check: {
      q: 'Which two SWOT components are EXTERNAL to you?',
      opts: ['Strengths & Weaknesses', 'Opportunities & Threats', 'Strengths & Opportunities', 'Weaknesses & Threats'],
      ans: 1,
      why: 'Opportunities and Threats come from the external environment; Strengths and Weaknesses are internal.',
    },
    practice: {
      q: '[5M Exam-Style] Explain SWOT analysis with a suitable example.',
      modelHtml: `<h4>Definition</h4><p><u>SWOT Analysis</u> is a strategic self-assessment tool that evaluates internal capabilities and external conditions affecting a person's goals.</p>
      <h4>4 Components</h4><ul>
        <li><b>Strengths (Internal +):</b> Core abilities and advantages (e.g., strong programming and math).</li>
        <li><b>Weaknesses (Internal -):</b> Areas needing improvement (e.g., stage fear or procrastination).</li>
        <li><b>Opportunities (External +):</b> Favourable external chances (e.g., college coding workshops, internships).</li>
        <li><b>Threats (External -):</b> External challenges (e.g., high placement competition).</li>
      </ul>
      <h4>Conclusion</h4><p>SWOT converts <u>self-awareness</u> into an actionable career plan by matching strengths to opportunities and fixing weaknesses.</p>`,
    },
    pyqs: [
      {
        tag: '2025 PYQ · 1M',
        q: 'What are the states of self-esteem?',
        aHtml: `<p>The three states of <u>self-esteem</u> are: (1) <b>Healthy self-esteem</b>, (2) <b>Low self-esteem</b>, and (3) <b>Inflated or fragile self-esteem</b>.</p>`,
      },
      {
        tag: '2026 HM-HU501 Overlap · 1M',
        q: 'What do you mean by self-esteem?',
        aHtml: `<p><u>Self-esteem</u> is the overall evaluation of one's own worth, value, and self-respect.</p>`,
      },
      {
        tag: '2025 PYQ · 5M',
        q: 'Mention some strategies to enhance self-esteem.',
        aHtml: `<h4>Definition</h4><p><u>Self-esteem</u> is the overall evaluation of one's own worth and value.</p>
        <h4>Strategies to Enhance Self-Esteem</h4><ul>
          <li><b>Positive Self-Talk:</b> Replace self-criticism with constructive encouragement.</li>
          <li><b>Realistic Goal Setting:</b> Set achievable short-term targets to build mastery.</li>
          <li><b>Self-Acceptance & Skill Development:</b> Accept flaws while actively upgrading skills.</li>
          <li><b>Learning from Failure:</b> Treat mistakes as feedback rather than proof of inadequacy.</li>
          <li><b>Healthy Relationships & Self-Care:</b> Surround yourself with supportive peers and maintain sleep/health.</li>
        </ul>
        <h4>Example & Conclusion</h4><p>A student nervous about vivas practises mock answers daily (skill development) and tracks small wins, steadily building <u>healthy self-esteem</u>.</p>`,
      },
    ],
    flashcard: {
      front: 'Self-Confidence vs Self-Esteem + 3 States',
      back: "Confidence = task ability ('I can code this').\nEsteem = personal worth ('I deserve respect').\n3 States: Healthy, Low, Inflated/Fragile.",
    },
  },
  {
    id: 2,
    title: 'Unit II: Creativity & Lateral Thinking',
    priority: 'High',
    image: 'assets/unit2-creativity.jpg',
    simplified: [
      'Creativity is the ability to generate original and useful ideas.',
      'Its 3 components are domain-relevant skills, creativity-relevant processes, and intrinsic task motivation.',
      'Out-of-the-box thinking uses Brainstorming, Asking "What if?", Reverse thinking, Combining ideas, and Reframing.',
      'Lateral thinking (Edward de Bono) solves problems by changing perspective; a positive, open-minded attitude fuels creativity.',
    ],
    original: [
      'Features of Creativity (2025 PYQ 5M): Originality, Fluency, Flexibility, Elaboration, Usefulness, Curiosity.',
      'Components of Creativity (2025 PYQ 1M): Domain-relevant skills, Creativity-relevant processes, Intrinsic task motivation.',
      'Out-of-the-Box Thinking: Brainstorming, Asking "What if?", Reverse thinking, Combining ideas, Reframing the problem.',
      'Lateral Thinking (2025 PYQ 1M): Coined by Edward de Bono; encourages innovation, overcomes fixed assumptions, generates alternatives vs Vertical thinking (logical steps).',
      'Attitude & Creativity (2025 PYQ 1M): Positive, open-minded attitude encourages curiosity, experimentation, and learning from mistakes.',
    ],
    analogy: 'Vertical thinking upgrades a candle; lateral thinking invents the light bulb.',
    example: "Reverse thinking: asking 'How can we make our app frustrating?' to uncover hidden UX flaws.",
    check: {
      q: 'Who introduced Lateral Thinking?',
      opts: ['Daniel Goleman', 'Edward de Bono', 'Peter Salovey', 'Stephen Covey'],
      ans: 1,
      why: "Edward de Bono coined 'Lateral Thinking' for generating alternative perspectives.",
    },
    practice: {
      q: '[5M Exam-Style] Differentiate between Lateral Thinking and Vertical Thinking.',
      modelHtml: `<h4>Definition</h4><p><u>Vertical thinking</u> uses sequential logic to deepen one path, whereas <u>lateral thinking</u> (Edward de Bono) shifts perspective to generate novel alternatives.</p>
      <h4>Key Differences</h4><ul>
        <li><b>Direction:</b> Vertical moves step-by-step in one direction; Lateral branches across multiple angles.</li>
        <li><b>Assumptions:</b> Vertical accepts existing rules; Lateral challenges assumptions ("What if?").</li>
        <li><b>Goal:</b> Vertical evaluates and refines; Lateral innovates and discovers new ideas.</li>
        <li><b>Example:</b> Fixing a slow queue by adding a counter (vertical) vs replacing physical queues with mobile tokens (lateral).</li>
      </ul>`,
    },
    pyqs: [
      {
        tag: '2025 PYQ · 1M',
        q: 'What are the components of creativity?',
        aHtml: `<p>The three components of <u>creativity</u> (componential model) are: <b>Domain-relevant skills</b>, <b>Creativity-relevant processes</b>, and <b>Intrinsic task motivation</b>.</p>`,
      },
      {
        tag: '2025 PYQ · 1M',
        q: 'Analyse the importance of lateral thinking.',
        aHtml: `<p><u>Lateral thinking</u> encourages innovation, breaks fixed mental assumptions, generates multiple alternatives, and improves creative problem-solving.</p>`,
      },
      {
        tag: '2025 PYQ · 1M',
        q: 'How does attitude influence creativity?',
        aHtml: `<p>A positive, open-minded <u>attitude</u> encourages curiosity, experimentation, and learning from mistakes rather than fearing failure.</p>`,
      },
      {
        tag: '2025 PYQ · 5M',
        q: 'What are the features of creativity?',
        aHtml: `<h4>Definition</h4><p><u>Creativity</u> is the ability to produce ideas that are both original and useful.</p>
        <h4>6 Key Features</h4><ul>
          <li><b>Originality:</b> Producing novel, uncommon ideas.</li>
          <li><b>Fluency:</b> Generating a high volume of ideas quickly.</li>
          <li><b>Flexibility:</b> Shifting smoothly across different perspectives or categories.</li>
          <li><b>Elaboration:</b> Developing a rough concept into a detailed, workable solution.</li>
          <li><b>Usefulness & Curiosity:</b> Ensuring practical value driven by an open, questioning mind.</li>
        </ul>
        <h4>Example</h4><p>Using <u>out-of-the-box thinking</u> in a college hackathon to combine IoT sensors with a simple WhatsApp alert bot.</p>`,
      },
    ],
    flashcard: {
      front: '6 Features & 3 Components of Creativity',
      back: 'Features: Originality, Fluency, Flexibility, Elaboration, Usefulness, Curiosity.\nComponents: Domain skills, Creativity processes, Intrinsic motivation.',
    },
  },
  {
    id: 3,
    title: 'Unit III: Attitude, Optimism & Etiquette',
    priority: 'High',
    image: 'assets/unit3-attitude.jpg',
    simplified: [
      'Attitude is a learned tendency to evaluate people, situations, or ideas positively or negatively (Optimism = positive expectation of future outcomes).',
      'The ABC model stands for Affective (feelings), Behavioural (actions), and Cognitive (beliefs).',
      'Attitude is shaped by family, education, peers, culture, experience, media, and personality.',
      'Etiquette covers accepted standards of polite behaviour: Professional, Email, Meeting, Dining, and Digital.',
    ],
    original: [
      'Attitude (2025 PYQ 1M): Learned tendency to evaluate a person, object, situation, or idea positively or negatively. Optimism (2025 PYQ 1M): Hopefulness and confidence about future outcomes.',
      'ABC Model: Affective (feelings), Behavioural (actions/intentions), Cognitive (beliefs).',
      'Characteristics (2025 PYQ 5M): Learned, Evaluative, Relatively stable, Changeable, Object-specific, Influences behaviour.',
      'Factors & Lessons: Family, Education, Peer group, Culture, Experience, Media, Personality. Challenges: exam failure -> practise weak topics; critical feedback -> improve behaviour.',
      'Etiquette (2026 HM-HU501 Overlap · 1M): Professional, Email, Meeting, Dining (polite manners, utensils, chewing with mouth closed, respecting diners), Digital.',
    ],
    analogy: "Attitude is your mind's default camera filter - it tints every situation before you react.",
    example: "Responding to critical feedback by asking 'What can I improve?' instead of getting defensive.",
    check: {
      q: "In the ABC model of attitude, what does 'C' stand for?",
      opts: ['Confidence', 'Cognitive (beliefs)', 'Communication', 'Creativity'],
      ans: 1,
      why: 'A = Affective (feelings), B = Behavioural (actions), C = Cognitive (beliefs).',
    },
    practice: {
      q: '[5M Exam-Style] Explain the factors influencing attitude.',
      modelHtml: `<h4>Definition</h4><p><u>Attitude</u> is a learned evaluative tendency toward people, objects, or situations (formed via the <u>ABC model</u>).</p>
      <h4>Key Influencing Factors</h4><ul>
        <li><b>Family & Upbringing:</b> Early values and habits learned at home.</li>
        <li><b>Education & Peers:</b> Teachers, classmates, and group norms shape openness and confidence.</li>
        <li><b>Personal Experience:</b> Past successes or rejections reinforce positive or negative mindsets.</li>
        <li><b>Culture & Media:</b> Social traditions and digital exposure influence beliefs and expectations.</li>
      </ul>`,
    },
    pyqs: [
      {
        tag: '2025 PYQ · 1M',
        q: 'What is attitude?',
        aHtml: `<p><u>Attitude</u> is a learned tendency to evaluate a person, object, situation, or idea positively or negatively.</p>`,
      },
      {
        tag: '2025 PYQ · 1M',
        q: 'What is optimism?',
        aHtml: `<p><u>Optimism</u> is a positive mental attitude of hopefulness and confidence about future outcomes and problem-solving.</p>`,
      },
      {
        tag: '2025 PYQ · 5M',
        q: 'What are the characteristics of attitude?',
        aHtml: `<h4>Definition</h4><p><u>Attitude</u> is a learned predisposition to respond favourably or unfavourably toward an object or situation.</p>
        <h4>Characteristics</h4><ul>
          <li><b>Learned:</b> Acquired through experience, family, and peers - not innate.</li>
          <li><b>Evaluative:</b> Involves positive, negative, or neutral judgment.</li>
          <li><b>Relatively Stable yet Changeable:</b> Persists over time but can shift with new experiences.</li>
          <li><b>Object-Specific & Guides Behaviour:</b> Directed at specific things (e.g., coding, teamwork) and shapes actions.</li>
        </ul>
        <h4>Conclusion</h4><p>Understanding these traits helps students replace negative habits with a <u>constructive attitude</u>.</p>`,
      },
      {
        tag: '2026 HM-HU501 Overlap · 1M',
        q: 'Explain dinner table etiquette?',
        aHtml: `<p><u>Dinner table etiquette</u> means following polite dining manners, including using utensils appropriately, chewing with the mouth closed, and respecting fellow diners.</p>`,
      },
    ],
    flashcard: {
      front: 'ABC Model + 5 Etiquette Types',
      back: 'A = Affective (Feelings), B = Behavioural (Actions), C = Cognitive (Beliefs)\nEtiquette: Professional, Email, Meeting, Dining, Digital',
    },
  },
  {
    id: 4,
    title: 'Unit IV: Motivation, Self-Talk & Motives',
    priority: 'Very High',
    image: 'assets/unit4-motivation.jpg',
    simplified: [
      'Motivation is the process that initiates, directs, and sustains goal-oriented behaviour.',
      'Factors include Needs, Goals, Rewards, Interest, Self-confidence, Environment, and Feedback.',
      'Intrinsic motivation comes from inner enjoyment; extrinsic motivation comes from external rewards like marks or prizes.',
      'Constructive self-talk builds confidence, focus, and persistence; motives are grouped into Biological, Social, and Personal.',
    ],
    original: [
      'Motivation (2025 PYQ 1M): Process that initiates, directs, and sustains goal-oriented behaviour. Factors: Needs, Goals, Rewards, Interest, Self-confidence, Environment, Feedback.',
      'Intrinsic vs Extrinsic: Intrinsic = internal interest (coding for fun); Extrinsic = external incentives (coding for marks/prize).',
      'Self-talk: Internal dialogue (Constructive vs Negative); benefits: confidence, stress management, persistence, focus.',
      'Types of Motives (2025 PYQ 15M): Biological (hunger, thirst, sleep), Social (affiliation, recognition, achievement), Personal (learning, personal growth, career aspirations).',
      'Principles of Motivation (2025 PYQ 5M): Understand individual needs, Set clear goals, Provide constructive feedback, Recognise effort/achievement, Encourage autonomy, Provide growth opportunities.',
    ],
    analogy: 'Intrinsic motivation is a solar panel (self-powered); extrinsic motivation is a battery that needs constant recharging.',
    example: 'Coding because you love solving puzzles = intrinsic; coding only for exam marks = extrinsic.',
    check: {
      q: 'Which type of motive includes recognition, affiliation, and achievement?',
      opts: ['Biological motive', 'Social motive', 'Extrinsic reward', 'Self-talk'],
      ans: 1,
      why: 'Social motives involve belonging, recognition, and achievement among people.',
    },
    practice: {
      q: '[5M Exam-Style] Differentiate between Intrinsic and Extrinsic Motivation with examples.',
      modelHtml: `<h4>Definition</h4><p><u>Motivation</u> initiates, directs, and sustains goal-oriented action.</p>
      <h4>Comparison</h4><ul>
        <li><b>Intrinsic Motivation:</b> Driven by internal curiosity, joy, and mastery (e.g., building a project for fun). Sustains long-term learning.</li>
        <li><b>Extrinsic Motivation:</b> Driven by external incentives like grades, certificates, or praise (e.g., studying solely for a prize).</li>
      </ul>
      <h4>Conclusion</h4><p>Combining clear external milestones with <u>intrinsic motivation</u> produces the highest persistence.</p>`,
    },
    pyqs: [
      {
        tag: '2025 PYQ · 1M',
        q: 'What is motivation?',
        aHtml: `<p><u>Motivation</u> is the psychological process that initiates, directs, and sustains goal-oriented behaviour.</p>`,
      },
      {
        tag: '2025 PYQ · 15M',
        q: 'What are the principles of motivation? [5] + What are motives? [5] + What are the types of motives? [5]',
        aHtml: `<h4>Part A: Principles of Motivation [5M]</h4><ul>
          <li><b>Understand Individual Needs:</b> Tailor encouragement to what matters to the person.</li>
          <li><b>Set Clear Goals & Feedback:</b> Provide specific targets and constructive progress feedback.</li>
          <li><b>Recognise Effort, Autonomy & Growth:</b> Reward achievement, allow ownership, and offer learning opportunities.</li>
        </ul>
        <h4>Part B: What are Motives? [5M]</h4><p>A <u>motive</u> is an internal condition, need, or desire that energises and directs human behaviour toward a specific goal. Unlike external rewards, motives act as the inner push behind actions.</p>
        <h4>Part C: Types of Motives [5M]</h4><ul>
          <li><b>Biological Motives:</b> Innate survival needs such as hunger, thirst, and sleep.</li>
          <li><b>Social Motives:</b> Learned interpersonal drives such as affiliation, recognition, and achievement.</li>
          <li><b>Personal Motives:</b> Individual aspirations such as curiosity, self-improvement, and career goals.</li>
        </ul>`,
      },
    ],
    flashcard: {
      front: '3 Types of Motives (2025 PYQ 15M)',
      back: '1. Biological (hunger, sleep)\n2. Social (affiliation, recognition, achievement)\n3. Personal (learning, growth, career)',
    },
  },
  {
    id: 5,
    title: 'Unit V: Goal Setting & SMART',
    priority: 'Very High',
    image: 'assets/unit5-smart.jpg',
    simplified: [
      'A wish list is just a dream; a goal adds a clear target and an 8-step Blueprint for Success.',
      'SMART stands for Specific, Measurable, Achievable, Relevant, and Time-bound.',
      'Goals span Short-Term (days-months), Long-Term (months-years), and Lifetime horizons; short-term wins build confidence.',
    ],
    original: [
      'Goal Setting & Wish List: Identifying desired outcome and preparing a plan; wish list becomes a goal with target + action plan.',
      'SMART Goals (2025 PYQ 7M+8M): Specific, Measurable, Achievable, Relevant, Time-bound.',
      'Blueprint for Success (8 steps): Identify goal -> Assess strengths/weaknesses -> Set SMART targets -> Identify resources -> Divide into tasks -> Set deadlines -> Monitor -> Review/improve.',
      'Importance of Short-Term Goals (2025 PYQ 5M): Immediate direction, confidence via small wins, progress tracking, breaks down large goals, supports long-term achievement.',
    ],
    analogy: "A wish is 'I want to be fit.' A SMART goal is 'I will run 2 km every morning for 30 days.'",
    example: "SMART C goal: 'Solve 20 array problems in 10 days before mid-sems.'",
    check: {
      q: "In SMART goals, what does 'M' stand for?",
      opts: ['Motivated', 'Measurable', 'Manageable', 'Meaningful'],
      ans: 1,
      why: 'M = Measurable, letting you track concrete numbers.',
    },
    practice: {
      q: '[5M Exam-Style] Explain the 8-step Blueprint for Success.',
      modelHtml: `<h4>Steps in a Blueprint for Success</h4><ul>
        <li>1. Identify the primary goal; 2. Assess current strengths/weaknesses; 3. Convert into <u>SMART targets</u>; 4. Gather resources; 5. Break into daily tasks; 6. Set deadlines; 7. Monitor progress; 8. Review and refine.</li>
      </ul>`,
    },
    pyqs: [
      {
        tag: '2025 PYQ · 7M+8M',
        q: 'What are SMART goals? [7] + What makes a person smart? [8]',
        aHtml: `<h4>Part A: SMART Goals [7M]</h4><p><u>Goal setting</u> turns vague wishes into structured plans using the <b>SMART</b> framework:</p><ul>
          <li><b>Specific:</b> Clear and unambiguous target.</li>
          <li><b>Measurable:</b> Quantifiable progress (e.g., 20 problems).</li>
          <li><b>Achievable:</b> Realistic given time and resources.</li>
          <li><b>Relevant:</b> Aligned with broader academic/career aims.</li>
          <li><b>Time-bound:</b> Fixed deadline (e.g., 10 days).</li>
        </ul><p><b>Example:</b> "Complete all 11 Soft Skills units and solve 2 PYQ papers in 5 days."</p>
        <h4>Part B: What Makes a Person Smart? [8M]</h4><ul>
          <li><b>Self-Awareness & Emotional Intelligence:</b> Understanding strengths and regulating emotions.</li>
          <li><b>Goal-Directed Planning & Time Management:</b> Prioritising high-impact tasks.</li>
          <li><b>Adaptability, Critical Thinking & Continuous Learning:</b> Solving problems creatively and learning from feedback.</li>
        </ul>`,
      },
      {
        tag: '2025 PYQ · 5M',
        q: 'Analyse the importance of short-term goals.',
        aHtml: `<h4>Importance</h4><ul>
          <li>Provide immediate daily direction and reduce overwhelm.</li>
          <li>Build <u>self-confidence</u> through frequent small wins.</li>
          <li>Make progress measurable and break massive long-term goals into manageable steps.</li>
        </ul>`,
      },
    ],
    flashcard: {
      front: 'Expand SMART',
      back: 'Specific, Measurable, Achievable, Relevant, Time-bound',
    },
  },
  {
    id: 6,
    title: 'Unit VI: Time Management & Eisenhower',
    priority: 'High',
    image: 'assets/unit6-time.jpg',
    videoId: 'eisenhower',
    simplified: [
      'Time management is systematic planning and prioritisation to use limited time effectively.',
      'Diagnose time wasters first - social media, procrastination, unplanned activities, interruptions, and poor prioritisation.',
      'Use Weekly Planners, To-Do Lists, and the Eisenhower Matrix (Do Now, Schedule, Delegate, Eliminate).',
    ],
    original: [
      'Time management (2025 PYQ 1M): Systematic planning and prioritisation of activities to use time effectively. Value of time: daily revision reduces last-minute exam pressure.',
      'Diagnosing Time Management: Locate time wasters (social media, procrastination, unplanned activities, interruptions, poor prioritisation) using a 5-step time log.',
      'Weekly Planner & To-Do List + Eisenhower Matrix: Q1 Urgent & Important (Do now), Q2 Important & Not Urgent (Schedule), Q3 Urgent & Less Important (Delegate), Q4 Neither (Eliminate).',
    ],
    analogy: 'Your day is a jar: put big rocks (Important Q1/Q2 tasks) in first, or sand (scrolling) fills it up.',
    example: 'Daily 30-min revision sits in Q2 (Important, Not Urgent) and prevents Q1 exam-night panic.',
    check: {
      q: 'Daily exam revision two weeks before finals belongs to which quadrant?',
      opts: ['Q1: Urgent & Important', 'Q2: Important & Not Urgent', 'Q3: Urgent & Less Important', 'Q4: Eliminate'],
      ans: 1,
      why: 'High importance, not yet an emergency - schedule it in Q2.',
    },
    practice: {
      q: '[5M Exam-Style] Explain the importance of time management and methods to prioritise work.',
      modelHtml: `<h4>Definition & Importance</h4><p><u>Time management</u> is systematic planning to maximise productivity, reduce exam stress, and meet deadlines.</p>
      <h4>Prioritisation Methods</h4><ul>
        <li><b>Eisenhower Matrix:</b> Q1 Do Now (Urgent+Important), Q2 Schedule (Important+Not Urgent), Q3 Delegate, Q4 Eliminate.</li>
        <li><b>To-Do Lists & Weekly Planners:</b> Time-blocking high-priority study slots and eliminating time wasters (social media, procrastination).</li>
      </ul>`,
    },
    pyqs: [
      {
        tag: '2025 PYQ · 1M',
        q: 'What is time management?',
        aHtml: `<p><u>Time management</u> is the systematic planning and prioritisation of activities to use limited time effectively.</p>`,
      },
    ],
    flashcard: {
      front: '4 Quadrants of Eisenhower Matrix',
      back: 'Q1: Do Now (Urgent+Imp)\nQ2: Schedule (Not Urgent+Imp)\nQ3: Delegate (Urgent+Not Imp)\nQ4: Eliminate (Neither)',
    },
  },
  {
    id: 7,
    title: 'Unit VII: Interpersonal Skills & Teamwork',
    priority: 'Very High',
    image: 'assets/unit7-interpersonal.jpg',
    videoId: 'commLoop',
    simplified: [
      'Interpersonal communication exchanges messages and feelings via Sender, Message, Channel, Receiver, Feedback, and Noise.',
      'Core skills: Active listening, Empathy, Clear communication, Respect, Cooperation, Conflict resolution, Feedback, and Gratitude.',
      'Teamwork is essential Personally, Socially, Educationally, and Professionally, and connects directly to Leadership & Networking.',
    ],
    original: [
      'Interpersonal communication (2025 PYQ 1M): Exchange of messages, ideas, and feelings between people (Sender, Message, Channel, Receiver, Feedback, Noise).',
      'Gratitude & Assessment: Gratitude strengthens relationships and mutual respect; assess via active listening, clarity, empathy, assertiveness, feedback, cooperation.',
      'Teamwork Necessity: Personally, Socially, Educationally, Professionally. Leadership gives direction, Networking builds connections, Teamwork combines efforts.',
      'How teamwork relates to interpersonal skills (2025 PYQ 7M): Communication, active listening, empathy, trust, conflict resolution, feedback, respect.',
      'How teamwork affects society (2025 PYQ 8M): Cooperation, community relationships, shared responsibility, social problem-solving, diversity respect.',
    ],
    analogy: 'A team without interpersonal skills is an orchestra playing fast with zero harmony.',
    example: 'When a teammate misses a deadline, active listening + clear expectations fix it faster than blame.',
    check: {
      q: 'Which element confirms to the sender that the message was understood?',
      opts: ['Noise', 'Channel', 'Feedback', 'Gratitude'],
      ans: 2,
      why: 'Feedback closes the communication loop.',
    },
    practice: {
      q: '[5M Exam-Style] Explain the 6 elements of interpersonal communication.',
      modelHtml: `<p><u>Interpersonal communication</u> involves: <b>Sender</b> (encodes idea), <b>Message</b> (content), <b>Channel</b> (medium), <b>Receiver</b> (decodes), <b>Feedback</b> (response confirming understanding), and <b>Noise</b> (any barrier/distraction).</p>`,
    },
    pyqs: [
      {
        tag: '2025 PYQ · 1M',
        q: 'What is interpersonal communication?',
        aHtml: `<p><u>Interpersonal communication</u> is the exchange of messages, ideas, and feelings between two or more people using Sender, Message, Channel, Receiver, Feedback, and Noise.</p>`,
      },
      {
        tag: '2025 PYQ · 7M+8M',
        q: 'How is teamwork related to interpersonal skills? [7] + How does teamwork affect society socially? [8]',
        aHtml: `<h4>Part A: Teamwork & Interpersonal Skills [7M]</h4><p><u>Teamwork</u> relies directly on strong interpersonal skills:</p><ul>
          <li><b>Clear Communication & Active Listening:</b> Prevents misunderstandings and ensures aligned goals.</li>
          <li><b>Empathy, Trust & Respect:</b> Builds psychological safety so members share ideas openly.</li>
          <li><b>Constructive Feedback & Conflict Resolution:</b> Turns disagreements into <u>collaboration</u>.</li>
        </ul>
        <h4>Part B: How Teamwork Affects Society Socially [8M]</h4><ul>
          <li><b>Community Cooperation & Shared Responsibility:</b> Solves civic and neighbourhood challenges together.</li>
          <li><b>Respect for Diversity:</b> Unites people across different backgrounds toward common goals.</li>
          <li><b>Institutional Coordination:</b> Strengthens colleges, workplaces, and social organisations through mutual support.</li>
        </ul>`,
      },
    ],
    flashcard: {
      front: '6 Elements of Communication',
      back: 'Sender, Message, Channel, Receiver, Feedback, Noise',
    },
  },
  {
    id: 8,
    title: 'Unit VIII: Leadership Skills & Styles',
    priority: 'Very High',
    image: 'assets/unit8-leadership.jpg',
    simplified: [
      'Leadership is influencing and guiding people toward a shared objective.',
      'The 3 classic styles are Autocratic (leader decides), Democratic (team participates), and Laissez-faire (hands-off).',
      'Assess leadership via Self-assessment, Peer feedback, Performance review, Observation, and 360-degree feedback.',
      'Leaders fail due to poor communication, unclear goals, no delegation, favouritism, and lack of accountability.',
    ],
    original: [
      'Skills of a Good Leader: Communication, Decision-making, Integrity, Empathy, Delegation, Motivation, Conflict management, Accountability, Adaptability.',
      'Leadership Styles & Assessment: Autocratic, Democratic, Laissez-faire. Assessment: Self, Peer, Performance, Observation, 360-degree feedback.',
      'How can leadership skills help us? (2025 PYQ 1M): Improve decision-making, team coordination, communication, responsibility, and career growth.',
      'Causes of leadership failure (2025 PYQ 7M): Poor communication, Lack of clear goals, Unethical behaviour, Inability to delegate, Ignoring feedback, Favouritism, Poor decision-making, Lack of accountability.',
      'How a person displays leadership (2025 PYQ 8M): Initiative, shared goal, listening, fair delegation, informed decisions, resolving disagreements, accountability.',
    ],
    analogy: "A boss says 'Go'; a leader says 'Let's go' and clears the roadblocks.",
    example: 'In a hackathon, a democratic leader divides tasks fairly, listens to blockers, and owns the demo.',
    check: {
      q: 'Which leadership style involves team members in decision-making?',
      opts: ['Autocratic', 'Democratic', 'Laissez-faire', 'Passive'],
      ans: 1,
      why: 'Democratic leadership encourages participation and shared decisions.',
    },
    practice: {
      q: '[5M Exam-Style] Compare Autocratic, Democratic, and Laissez-faire leadership.',
      modelHtml: `<ul><li><b>Autocratic:</b> Leader decides alone - fast in crises, low team input.</li>
      <li><b>Democratic:</b> Shared decision-making - high motivation and ownership.</li>
      <li><b>Laissez-faire:</b> Hands-off - effective only for highly skilled, self-directed teams.</li></ul>`,
    },
    pyqs: [
      {
        tag: '2025 PYQ · 1M',
        q: 'How can leadership skills help us?',
        aHtml: `<p><u>Leadership skills</u> help us guide teams, communicate clearly, make informed decisions, take accountability, and resolve conflicts effectively.</p>`,
      },
      {
        tag: '2025 PYQ · 7M+8M',
        q: 'What are the causes of leadership failures? [7] + How can a person display leadership? [8]',
        aHtml: `<h4>Part A: Causes of Leadership Failure [7M]</h4><ul>
          <li><b>Poor Communication & Unclear Goals:</b> Team lacks direction and clarity.</li>
          <li><b>Inability to Delegate & Ignoring Feedback:</b> Bottlenecks work and alienates members.</li>
          <li><b>Favouritism, Unethical Behaviour & No Accountability:</b> Destroys trust and team morale.</li>
        </ul>
        <h4>Part B: How a Person Displays Leadership [8M]</h4><ul>
          <li><b>Takes Initiative & Sets Shared Vision:</b> Steps up early and aligns the group.</li>
          <li><b>Active Listening & Fair Delegation:</b> Assigns roles by strength and respects input.</li>
          <li><b>Informed Decisions, Conflict Resolution & Accountability:</b> Resolves disputes fairly, recognises effort, and owns outcomes.</li>
        </ul>`,
      },
    ],
    flashcard: {
      front: '3 Leadership Styles + 360° Assessment',
      back: 'Styles: Autocratic, Democratic, Laissez-faire.\nAssessment: Self, Peer, Performance, Observation, 360-degree.',
    },
  },
  {
    id: 9,
    title: 'Unit IX: Stress & Emotional Intelligence',
    priority: 'Very High',
    image: 'assets/unit9-stress-ei.jpg',
    videoId: 'circleControl',
    simplified: [
      'Eustress is helpful stress; Distress is harmful overload causing physical, emotional, and behavioural impacts.',
      'Focus on your Circle of Control (sleep, study, breathing) instead of your Circle of Concern; use Stress Busters like walking, music, and hobbies.',
      'Yoga (asanas, breathing, meditation) and a healthy diet (regular meals, hydration, low caffeine) support coping with stress alongside professional support if needed.',
      "Goleman's 5 EI components (Self-awareness, Self-regulation, Motivation, Empathy, Social skills) and Emotion Scales (illustrative 1-10 non-diagnostic intensity; Valence & Arousal) help manage emotions.",
    ],
    original: [
      'Stress & Impacts: Physical (headache, fatigue, sleep), Emotional (irritability, anxiety), Behavioural (procrastination, withdrawal). Seek professional support if stress persists. Circle of Control vs Influence vs Concern.',
      'Yoga & Stress (2025 PYQ 5M): Asanas, Breathing practices, Meditation, Routine, Relaxation (complements appropriate healthcare). Healthy Diet (2025 PYQ 5M): Regular meals, balanced nutrition, hydration, limiting excess caffeine (supports coping though it cannot eliminate stressful circumstances).',
      'EI & EQ: Recognising, understanding, managing own emotions & responding to others. Goleman 5 Components: Self-awareness, Self-regulation, Motivation, Empathy, Social skills.',
      'Models of EI (2025 PYQ 1M): Ability model (Mayer & Salovey), Trait model (Petrides), Mixed models (Goleman). Emotion Scales: illustrative 1-10 intensity (not diagnostic); Valence & Arousal.',
    ],
    analogy: 'Stress is revving an engine: a little (eustress) moves you; redlining nonstop (distress) blows the gasket.',
    example: 'Box breathing before an exam shifts you from panic to calm focus.',
    check: {
      q: "Which of Goleman's 5 EI components means managing your own impulses?",
      opts: ['Empathy', 'Self-regulation', 'Social skills', 'Ability model'],
      ans: 1,
      why: "Self-regulation is managing your own emotions; Empathy is understanding others'.",
    },
    practice: {
      q: '[5M Exam-Style] Explain Emotional Intelligence and its importance with an example.',
      modelHtml: `<h4>Definition</h4><p><u>Emotional Intelligence (EI)</u> is the ability to recognise, understand, and manage one's own emotions and respond empathetically to others (Goleman's 5 components: Self-awareness, Self-regulation, Motivation, Empathy, Social skills).</p>
      <h4>Example</h4><p>Staying calm under a tough viva question (<u>emotional regulation</u>) instead of panicking lets you recall concepts clearly.</p>`,
    },
    pyqs: [
      {
        tag: '2025 PYQ · 15M',
        q: 'What is stress? [5] + Analyse yoga as a way of life for stress management [5] + How can a healthy diet reduce stress? [5]',
        aHtml: `<h4>Part A: What is Stress? [5M]</h4><p><u>Stress</u> is the body's physical and psychological response to demanding pressures. <b>Eustress</b> is positive, motivating stress; <b>Distress</b> is harmful, chronic overload causing headaches, anxiety, and poor concentration.</p>
        <h4>Part B: Yoga as a Way of Life [5M]</h4><ul>
          <li><b>Asanas &amp; Breathing:</b> Support mobility and relaxation before study sessions.</li>
          <li><b>Meditation &amp; Routine:</b> Build attention and a steady self-care habit.</li>
          <li><b>Healthcare Support:</b> Complements appropriate healthcare; seek professional support if stress persists.</li>
        </ul>
        <h4>Part C: Healthy Diet &amp; Stress [5M]</h4><ul>
          <li><b>Regular Balanced Meals &amp; Hydration:</b> Support stable energy and prevent dehydration discomfort.</li>
          <li><b>Moderating Excess Caffeine &amp; Routine:</b> Avoids worsened jitteriness/sleep issues (supports coping, though it cannot eliminate stressful circumstances).</li>
        </ul>`,
      },
      {
        tag: '2025 PYQ · 1M',
        q: 'Mention models of EI.',
        aHtml: `<p>The three models of EI are: <b>Ability model</b> (Mayer & Salovey), <b>Trait model</b> (Petrides), and <b>Mixed model</b> (Goleman).</p>`,
      },
    ],
    flashcard: {
      front: "Goleman's 5 EI Components & 3 Models",
      back: '5 Components: Self-awareness, Self-regulation, Motivation, Empathy, Social skills.\n3 Models: Ability (Mayer/Salovey), Trait (Petrides), Mixed (Goleman).',
    },
  },
  {
    id: 10,
    title: 'Unit X: Conflict Resolution',
    priority: 'High',
    image: 'assets/unit10-conflict.jpg',
    simplified: [
      'Conflict is a disagreement or perceived incompatibility caused by communication gaps, resource competition, unclear roles, or lack of trust.',
      'The 5 levels of conflict are Intrapersonal, Interpersonal, Intragroup, Intergroup, and Organisational.',
      'Thomas-Kilmann gives 5 styles (Avoiding, Accommodating, Competing, Compromising, Collaborating) alongside a 7-step resolution process.',
    ],
    original: [
      'Conflict (2025 PYQ 1M): Disagreement or perceived incompatibility between people, groups, or goals. Reasons: communication gaps, different opinions, misunderstandings, resource competition, unclear roles, lack of trust.',
      'Levels of conflict (2025 PYQ 5M): Intrapersonal, Interpersonal, Intragroup, Intergroup, Organisational.',
      'Thomas-Kilmann 5 styles: Avoiding, Accommodating, Competing, Compromising, Collaborating + 7-step resolution process + seminar presentation case study.',
    ],
    analogy: 'Two people want one orange: Competing fights; Compromising cuts it; Collaborating asks why - one wants juice, the other wants the peel!',
    example: 'Two teammates arguing over slides collaborate: one designs visuals, the other writes speaker notes.',
    check: {
      q: 'Which conflict style aims for a Win-Win outcome?',
      opts: ['Avoiding', 'Competing', 'Compromising', 'Collaborating'],
      ans: 3,
      why: 'Collaborating (high assertiveness + high cooperativeness) achieves Win-Win.',
    },
    practice: {
      q: '[5M Exam-Style] Explain the 5 Thomas-Kilmann approaches to conflict resolution.',
      modelHtml: `<ul>
        <li><b>Avoiding (Lose-Lose):</b> Withdrawing from minor or heated issues temporarily.</li>
        <li><b>Accommodating (Lose-Win):</b> Yielding to preserve harmony.</li>
        <li><b>Competing (Win-Lose):</b> Asserting your view in emergencies or firm rules.</li>
        <li><b>Compromising (Give & Take):</b> Both sides concede something for a quick middle ground.</li>
        <li><b>Collaborating (Win-Win):</b> Working together to fully satisfy both parties' core needs.</li>
      </ul>`,
    },
    pyqs: [
      {
        tag: '2025 PYQ · 1M',
        q: 'What is conflict?',
        aHtml: `<p><u>Conflict</u> is a disagreement or perceived incompatibility of goals, values, ideas, or actions between people or groups.</p>`,
      },
      {
        tag: '2025 PYQ · 5M',
        q: 'Analyse the different levels of conflict.',
        aHtml: `<h4>Definition</h4><p><u>Conflict</u> is a perceived incompatibility of goals, values, or actions.</p>
        <h4>5 Levels of Conflict</h4><ul>
          <li><b>Intrapersonal:</b> Within oneself (e.g., choosing between two career paths).</li>
          <li><b>Interpersonal:</b> Between two individuals (e.g., project partners disagreeing).</li>
          <li><b>Intragroup:</b> Within a single team or committee.</li>
          <li><b>Intergroup:</b> Between two different teams or departments.</li>
          <li><b>Organisational:</b> Across management and staff or wider institutional policies.</li>
        </ul>`,
      },
    ],
    flashcard: {
      front: '5 Levels & 5 Thomas-Kilmann Styles',
      back: 'Levels: Intrapersonal, Interpersonal, Intragroup, Intergroup, Organisational.\nStyles: Avoiding, Accommodating, Competing, Compromising, Collaborating.',
    },
  },
  {
    id: 11,
    title: 'Unit XI: Decision Making & C Coding',
    priority: 'High',
    image: 'assets/unit11-decision.jpg',
    videoId: 'decisionFlow',
    simplified: [
      'Decision-making (listed as a second Unit V in the source syllabus) is selecting an appropriate course of action from available alternatives.',
      'Follow 6 steps: Identify problem, Set criteria, Generate alternatives, Evaluate (+/-), Select & implement, Review.',
      'Weigh positives and negatives (Internship A vs B) and note illustrative C branching via if / else if / else.',
    ],
    original: [
      'Decision-making (Syllabus lists as a second Unit V; 2026 HM-HU501 Overlap 1M): Selecting an appropriate course of action from available alternatives. Importance: Problem-solving, goal achievement, reducing uncertainty, resource efficiency, accountability.',
      '6-Step Process: Identify problem -> Set criteria -> Generate alternatives -> Evaluate -> Select & implement -> Review.',
      'Weighing Positives & Negatives: Internship A vs B comparison (Learning, Travel, Stipend, Career relevance) + 2-day exam revision example.',
      'C for Coding (illustrative thresholds): if (marks >= 60) First division; else if (marks >= 40) Pass; else Fail.',
    ],
    analogy: 'Decision-making is comparing internships by stipend, learning, and travel instead of guessing blindly.',
    example: 'In C: if (marks >= 60) printf("First"); else if (marks >= 40) printf("Pass"); else printf("Fail");',
    check: {
      q: 'What is the final step in the 6-step decision-making process?',
      opts: ['Generate alternatives', 'Review', 'Set criteria', 'Identify problem'],
      ans: 1,
      why: 'After implementing, you Review the outcome.',
    },
    practice: {
      q: '[5M Exam-Style] Explain the 6-step decision-making process with C branching example.',
      modelHtml: `<h4>6-Step Process</h4><p>1. Identify Problem -> 2. Set Criteria -> 3. Generate Alternatives -> 4. Weigh Positives/Negatives -> 5. Select & Implement -> 6. Review Results.</p>
      <h4>C Decision-Making Example</h4><pre class="mt-2 rounded border border-zinc-800 bg-zinc-950 p-3 text-xs text-zinc-200">if (marks >= 60) printf("First Division");\nelse if (marks >= 40) printf("Pass");\nelse printf("Fail");</pre>`,
    },
    pyqs: [
      {
        tag: '2026 HM-HU501 Overlap · 1M',
        q: 'What is decision making?',
        aHtml: `<p><u>Decision-making</u> is the process of selecting an appropriate course of action from available alternatives.</p>`,
      },
    ],
    flashcard: {
      front: '6-Step Decision Process + C Branching',
      back: 'Identify -> Criteria -> Alternatives -> Evaluate (+/-) -> Select & Act -> Review.\nC: if / else if / else.',
    },
  },
  {
    id: 12,
    title: 'Unit XII: 2-Hr Revision & Final Memory',
    priority: 'Very High',
    image: 'assets/unit5-smart.jpg',
    simplified: [
      'Exam Pattern (OE-EC506A): 70 marks, 3 hours - Section A (10x1M = 10), Section B (3x5M = 15), Section C (3x15M = 45). Study priorities reflect available PYQs and cannot predict the next paper.',
      '2-Hour Revision Plan: 0-15m Unit I, 15-30m Units II-III, 30-45m Units IV-V, 45-60m Units VI & XI, 60-80m Units VII-VIII, 80-100m Unit IX, 100-110m Unit X, 110-120m PYQs.',
      'Final Memory List: SWOT, SMART, ABC Attitude, EI (Goleman), Motivation & Motives, Conflict Styles (Thomas-Kilmann), Decision-Making.',
    ],
    original: [
      'Exam Pattern: 70 marks, 3 hours. Sec A: 10x1M; Sec B: 3x5M; Sec C: 3x15M (5+5+5 or 7+8).',
      'Two-Hour Revision Plan: 0-15m (Self-analysis/SWOT/confidence/esteem), 15-30m (Creativity & attitude), 30-45m (Motivation & SMART), 45-60m (Time mgmt & decision-making), 60-80m (Interpersonal/teamwork/leadership), 80-100m (Stress & EI), 100-110m (Conflict resolution), 110-120m (Revise PYQs & definitions).',
      'Final Memory List: SWOT, SMART, ABC attitude, EI, Motivation, Conflict styles, Decision-making.',
    ],
    analogy: 'This 2-hour sprint is your pre-flight checklist: hit Very High priority 15-mark topics first, then lock in 1-mark acronyms.',
    example: 'Underline keywords in every 15M answer: self-awareness, intrinsic motivation, active listening, emotional regulation, collaboration, decision-making.',
    check: {
      q: 'In the 70-mark MAKAUT OE-EC506A paper, how many marks is Section C worth?',
      opts: ['10 marks', '15 marks', '30 marks', '45 marks (3 x 15)'],
      ans: 3,
      why: 'Section C has 3 long questions of 15 marks each = 45 marks (often split 5+5+5 or 7+8).',
    },
    practice: {
      q: '[Strategy] How should you structure a 15-mark answer to score 15/15?',
      modelHtml: `<h4>70/70 Structure</h4><ul>
        <li>Attempt <b>every subpart</b> clearly (e.g., Part A, B, C).</li>
        <li>Start each subpart with a crisp <b>definition</b>, followed by <b>5-7 headed points</b>, a <b>real-life/student example</b>, and a <b>1-line conclusion</b>.</li>
        <li><u>Underline keywords</u>: self-awareness, intrinsic motivation, active listening, emotional regulation, collaboration, decision-making.</li>
      </ul>`,
    },
    pyqs: [
      {
        tag: '2025 PYQ · Full Paper Map',
        q: 'Which 5 topics appeared as 15-mark Group C questions in 2025 OE-EC506A?',
        aHtml: `<ul>
          <li><b>Q7:</b> Stress [5] + Yoga for Stress [5] + Healthy Diet [5]</li>
          <li><b>Q8:</b> Principles of Motivation [5] + Motives [5] + Types of Motives [5]</li>
          <li><b>Q9:</b> SMART Goals [7] + What Makes a Person Smart [8]</li>
          <li><b>Q10:</b> Teamwork & Interpersonal Skills [7] + Teamwork & Society [8]</li>
          <li><b>Q11:</b> Causes of Leadership Failure [7] + Displaying Leadership [8]</li>
        </ul>`,
      },
    ],
    flashcard: {
      front: '7 Final Memory Acronyms / Frameworks',
      back: 'SWOT · SMART · ABC Attitude · EI (Goleman) · Motivation & Motives · Thomas-Kilmann Conflict · 6-Step Decision',
    },
  },
];
