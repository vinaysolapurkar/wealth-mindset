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
  title: "The Wealth Architect Program",
  subtitle: "12-Week Masterclass in Building Lasting Wealth",
  description: "Transform your relationship with money and build the mindset, habits, and systems that create lasting wealth. This comprehensive program combines timeless wealth principles with modern strategies.",
  price: 197,
  currency: "USD",
  lessons: [
    {
      id: "desire-burning-ambition",
      number: 1,
      title: "The Power of Burning Desire",
      description: "Discover why a definite, burning desire is the starting point of all wealth creation. Learn to crystallize your financial goals into an obsession that drives action.",
      duration: "45 min",
      content: `<h2>Why Desire Is the Starting Point</h2>
<p>Every great fortune begins with a single, clear desire. Not a wish, not a hope — a burning, obsessive desire backed by a definite plan. In this lesson, you'll learn the difference between idle wishing and the kind of desire that moves mountains.</p>

<h3>The Six Steps to Transmuting Desire into Wealth</h3>
<ol>
<li><strong>Fix in your mind the exact amount of money you desire.</strong> Don't say "I want lots of money." Be definite. Write down a specific number.</li>
<li><strong>Determine exactly what you intend to give in return.</strong> There is no such thing as something for nothing. What value will you create?</li>
<li><strong>Establish a definite date.</strong> When do you intend to possess this money? Set a deadline.</li>
<li><strong>Create a definite plan.</strong> Begin at once, whether you're ready or not, to put this plan into action.</li>
<li><strong>Write out a clear, concise statement.</strong> Include the amount, the deadline, what you'll give, and your plan.</li>
<li><strong>Read your written statement aloud twice daily.</strong> Once before sleeping, once upon waking. As you read, see and feel yourself already in possession of the money.</li>
</ol>

<h3>The Psychology Behind Burning Desire</h3>
<p>Research in neuroscience confirms what wealth builders have known for centuries: when you hold a vivid mental picture of your goal, your reticular activating system (RAS) begins filtering the world for opportunities aligned with that goal. You literally start seeing opportunities that were invisible before.</p>

<h3>Case Study: The $10,000 Emergency</h3>
<p>Consider someone who has never saved more than $500 in their life. If told their child needs a $10,000 operation, they will find that money. The desire, backed by necessity, creates an intensity that unlocks resourcefulness. Your task is to manufacture that same intensity for your financial goals — before the emergency forces it upon you.</p>

<h3>Common Mistakes</h3>
<ul>
<li>Setting vague goals ("I want to be rich")</li>
<li>Not writing them down (goals in your head are just fantasies)</li>
<li>Not reviewing daily (desire fades without reinforcement)</li>
<li>Confusing desire with greed (true desire includes what you'll give)</li>
</ul>`,
      exercises: [
        "Write your Definite Chief Aim — the exact amount of wealth you desire, by when, and what you will give in return",
        "Create a vision board with images representing your wealthy future",
        "Record yourself reading your Definite Chief Aim and listen to it morning and night for 7 days"
      ],
      keyTakeaways: [
        "A burning desire is the starting point of all achievement",
        "Vague wishes produce vague results — specificity is power",
        "Daily reinforcement transforms desire into belief",
        "You must decide what you will give in return for wealth"
      ],
      free: true
    },
    {
      id: "faith-visualization",
      number: 2,
      title: "Faith & The Art of Visualization",
      description: "Learn how to develop unshakeable faith in your ability to achieve wealth through the science of visualization and auto-suggestion.",
      duration: "50 min",
      content: `<h2>The Second Principle: Faith</h2>
<p>Faith is a state of mind that can be induced through repeated instructions to the subconscious mind. It's not blind belief — it's a cultivated certainty that your goals are achievable and that you are worthy of achieving them.</p>

<h3>How Faith Creates Reality</h3>
<p>Every thought that is emotionalized (given feeling) and mixed with faith begins to translate itself into its physical equivalent. This isn't mysticism — it's psychology. When you truly believe something is possible, your behavior changes. You take different actions, notice different opportunities, and persist through obstacles that would stop someone without faith.</p>

<h3>The Visualization Protocol</h3>
<p>Spend 15 minutes each morning in focused visualization:</p>
<ol>
<li>Sit quietly with eyes closed</li>
<li>Take 10 deep breaths to center yourself</li>
<li>Vividly imagine your ideal financial life — not just the money, but the lifestyle, the freedom, the impact</li>
<li>Engage all senses: What do you see? Hear? Feel?</li>
<li>Hold the feeling of already having achieved it</li>
<li>Open your eyes and write down any insights or action steps that came to you</li>
</ol>

<h3>Scientific Backing</h3>
<p>Dr. Biasiotto at the University of Chicago studied basketball players who visualized free throws vs. those who physically practiced. The visualization group improved nearly as much as the physical practice group. Your brain literally cannot distinguish between a vividly imagined experience and a real one — the same neural pathways fire.</p>

<h3>Building Your Faith Muscle</h3>
<p>Faith, like a muscle, grows with use. Start with small demonstrations: Set a small financial goal ($100 extra this week), visualize achieving it, then take action. When you succeed, your faith grows. Then set a bigger goal. This progressive approach builds genuine, evidence-based faith.</p>`,
      exercises: [
        "Practice the 15-minute visualization protocol every morning for one week",
        "Write a 'faith letter' to your future wealthy self, describing your life in vivid detail",
        "List 10 past accomplishments that prove you can achieve difficult things"
      ],
      keyTakeaways: [
        "Faith is cultivated, not inherited — anyone can develop it",
        "Visualization works because the brain treats vivid imagination as real experience",
        "Emotion is the fuel that powers faith — feel your goals, don't just think them",
        "Build faith progressively with small wins before tackling big goals"
      ],
      free: true
    },
    {
      id: "autosuggestion-programming",
      number: 3,
      title: "Auto-Suggestion: Programming Your Mind for Wealth",
      description: "Master the technique of auto-suggestion to reprogram limiting beliefs about money and install wealthy thought patterns.",
      duration: "40 min",
      content: `<h2>The Medium Between Conscious and Subconscious</h2>
<p>Auto-suggestion is the bridge between your conscious thinking mind and your powerful subconscious. Every thought you repeatedly feed your subconscious eventually becomes a belief — and beliefs drive behavior. If you've been unconsciously programming poverty thoughts, it's time to rewrite the code.</p>

<h3>How Your Money Beliefs Were Formed</h3>
<p>By age 7, most of your beliefs about money were already locked in. "Money doesn't grow on trees." "Rich people are greedy." "We can't afford that." These childhood programs run silently in the background, sabotaging your wealth-building efforts. Auto-suggestion is the tool to overwrite them.</p>

<h3>The Auto-Suggestion Protocol</h3>
<ol>
<li><strong>Identify limiting beliefs:</strong> What do you believe about money? Write them all down.</li>
<li><strong>Create counter-statements:</strong> For each limiting belief, write its empowering opposite.</li>
<li><strong>Emotionalize:</strong> Don't just recite — feel the truth of each new statement.</li>
<li><strong>Repeat:</strong> Morning and evening, read your statements with conviction and emotion.</li>
<li><strong>Act:</strong> Take one small action daily that aligns with your new beliefs.</li>
</ol>

<h3>Power Affirmations for Wealth</h3>
<ul>
<li>"I am worthy of wealth and I create massive value for others"</li>
<li>"Money flows to me easily because I solve important problems"</li>
<li>"Every day, in every way, my wealth is growing"</li>
<li>"I am a magnet for opportunities and abundance"</li>
<li>"My income is constantly increasing through my value creation"</li>
</ul>

<h3>Why Most Affirmations Fail</h3>
<p>Simply repeating words without emotion is like reading a recipe without cooking. The secret ingredient is emotional intensity. When you say "I am wealthy," your subconscious might rebel with "No you're not." The trick is to bridge the gap: "I am becoming wealthier every day through my actions and decisions." This is believable, emotional, and progressive.</p>`,
      exercises: [
        "Write down your top 10 limiting beliefs about money and create empowering replacements",
        "Record your wealth affirmations in your own voice and listen daily",
        "Practice the 'emotional flooding' technique: spend 5 minutes feeling as if you already have your desired wealth"
      ],
      keyTakeaways: [
        "Your current financial reality is a reflection of your subconscious programming",
        "Auto-suggestion works through emotion and repetition, not just words",
        "Affirmations must be believable to be effective — use progressive statements",
        "Consistent daily practice rewires neural pathways within 30-60 days"
      ],
      free: false
    },
    {
      id: "specialized-knowledge",
      number: 4,
      title: "Specialized Knowledge: Your Wealth Advantage",
      description: "Learn why general knowledge has no wealth-building value and how to acquire the specialized knowledge that creates fortune.",
      duration: "55 min",
      content: `<h2>Knowledge Is Only Potential Power</h2>
<p>The world is full of highly educated people who are broke, and dropouts who are wealthy. The difference isn't intelligence — it's the type of knowledge and how it's applied. General knowledge, no matter how vast, has almost no wealth-building value. Specialized knowledge, organized and applied through definite plans, is the engine of fortune.</p>

<h3>The Two Types of Knowledge</h3>
<p><strong>General Knowledge:</strong> Knowing a little about many things. Impressive at dinner parties, useless for wealth building.</p>
<p><strong>Specialized Knowledge:</strong> Deep expertise in a specific area that solves specific problems for specific people willing to pay.</p>

<h3>How to Acquire Specialized Knowledge</h3>
<ol>
<li><strong>Choose your niche:</strong> What intersection of your skills, interests, and market demand exists?</li>
<li><strong>Go deep, not wide:</strong> Become the top 1% in one thing rather than top 20% in five things.</li>
<li><strong>Learn from practitioners:</strong> Seek out people who have done what you want to do, not just theorists.</li>
<li><strong>Apply immediately:</strong> Knowledge without application is entertainment, not education.</li>
<li><strong>Create a knowledge system:</strong> Organize what you learn into frameworks others can follow.</li>
</ol>

<h3>The Modern Knowledge Economy</h3>
<p>In today's digital world, specialized knowledge is more valuable than ever. You can monetize expertise through:</p>
<ul>
<li>Online courses and digital products</li>
<li>Consulting and coaching</li>
<li>Content creation (blogs, YouTube, podcasts)</li>
<li>SaaS products built on domain expertise</li>
<li>Speaking and workshops</li>
</ul>

<h3>The Mastermind Shortcut</h3>
<p>You don't need to know everything yourself. The wealthiest people surround themselves with specialists. Your job is to know enough to ask the right questions and organize the right people around your definite purpose.</p>`,
      exercises: [
        "Identify your top 3 areas of specialized knowledge and rate your depth (1-10) in each",
        "Research the top 5 people in your chosen niche — what do they know that you don't?",
        "Create a 90-day specialized knowledge acquisition plan with specific books, courses, and mentors"
      ],
      keyTakeaways: [
        "General knowledge doesn't create wealth — specialized knowledge does",
        "The value of knowledge is in its organization and application, not just possession",
        "You don't need to know everything — you need a mastermind of specialists",
        "The digital economy has made specialized knowledge more monetizable than ever"
      ],
      free: false
    },
    {
      id: "imagination-workshop",
      number: 5,
      title: "Imagination: The Workshop of the Mind",
      description: "Harness synthetic and creative imagination to see opportunities others miss and create innovative wealth-building strategies.",
      duration: "45 min",
      content: `<h2>Two Forms of Imagination</h2>
<p>Your imagination operates through two distinct mechanisms, and understanding both is crucial for wealth creation.</p>

<h3>Synthetic Imagination</h3>
<p>This arranges old concepts, ideas, and plans into new combinations. Most wealth is built through synthetic imagination — taking what already exists and combining it in new ways. Every franchise, every product improvement, every market adaptation uses synthetic imagination.</p>

<h3>Creative Imagination</h3>
<p>This is the realm of hunches, intuition, and inspired ideas. It's the faculty through which entirely new ideas are born. Creative imagination operates most freely when the conscious mind is stimulated through intense desire. It's the source of "eureka" moments.</p>

<h3>Exercises for Strengthening Imagination</h3>
<p><strong>The Opportunity Scan:</strong> Every day, look at 3 businesses you encounter and ask: "How could this be done 10x better?" This trains your synthetic imagination to spot gaps.</p>
<p><strong>The Idea Journal:</strong> Carry a notebook and write down every idea, no matter how crazy. Aim for 10 ideas per day. Most will be terrible — that's the point. You're training the muscle.</p>
<p><strong>The Cross-Pollination Method:</strong> Study an industry completely unrelated to yours. Look for principles that could transfer. Uber applied taxi principles to private cars. Airbnb applied hotel principles to private homes.</p>

<h3>From Imagination to Income</h3>
<p>Ideas without execution are worthless. For every idea, ask three questions:</p>
<ol>
<li>Does this solve a real problem people will pay to fix?</li>
<li>Can I build or deliver this within my current resources?</li>
<li>What's the smallest version I can test this week?</li>
</ol>`,
      exercises: [
        "Generate 10 business ideas per day for one week (70 total) — quantity over quality",
        "Pick your top 3 ideas and create a one-page business case for each",
        "Interview 5 potential customers about the problem your best idea solves"
      ],
      keyTakeaways: [
        "Synthetic imagination recombines existing ideas — this is how most wealth is built",
        "Creative imagination produces original ideas — it activates under intense desire",
        "Imagination is a muscle that strengthens with daily practice",
        "Ideas must be tested quickly — the smallest viable version, this week"
      ],
      free: false
    },
    {
      id: "organized-planning",
      number: 6,
      title: "Organized Planning: From Dream to Blueprint",
      description: "Transform your wealth vision into a concrete, actionable plan with timelines, milestones, and accountability systems.",
      duration: "60 min",
      content: `<h2>Plans Are Living Documents</h2>
<p>The difference between a dreamer and an achiever is a plan. But not just any plan — an organized, detailed, flexible plan that you're willing to revise and improve continuously. Your first plan will probably fail. Your second might too. But with each iteration, you get closer.</p>

<h3>The Wealth Blueprint Framework</h3>
<ol>
<li><strong>Define Your Destination:</strong> Exact financial goal with deadline</li>
<li><strong>Audit Your Starting Point:</strong> Net worth, income, skills, connections, time</li>
<li><strong>Map The Gap:</strong> What's the distance between where you are and where you want to be?</li>
<li><strong>Identify The Vehicle:</strong> Business, career advancement, investments, or combination</li>
<li><strong>Break It Down:</strong> Annual → Quarterly → Monthly → Weekly → Daily actions</li>
<li><strong>Build The Team:</strong> Who do you need? Mastermind partners, mentors, service providers</li>
<li><strong>Set Checkpoints:</strong> Monthly reviews, quarterly assessments, annual strategy days</li>
</ol>

<h3>Why Plans Fail (And How to Fix Them)</h3>
<ul>
<li><strong>Too vague:</strong> "Make more money" → "Earn $5,000/month from consulting by December"</li>
<li><strong>No accountability:</strong> Share your plan with a mastermind partner or mentor</li>
<li><strong>No flexibility:</strong> Plans should be updated monthly based on results</li>
<li><strong>No daily actions:</strong> If your plan doesn't tell you what to do TODAY, it's too abstract</li>
<li><strong>Quitting too soon:</strong> Most plans need 2-3 revisions before they work</li>
</ul>

<h3>The Mastermind Alliance</h3>
<p>No individual has sufficient experience, education, and ability to create great wealth alone. You need a mastermind — a group of 3-6 people with complementary skills who meet regularly to support each other's plans. This is not networking. This is a coordinated alliance of minds working toward defined goals.</p>`,
      exercises: [
        "Create your complete Wealth Blueprint using the 7-step framework above",
        "Identify and recruit 3-5 mastermind alliance partners",
        "Set up a weekly review system to track your daily wealth-building actions"
      ],
      keyTakeaways: [
        "Plans are meant to be revised — failure is just feedback for the next iteration",
        "Daily actions are the atomic unit of all wealth plans",
        "A mastermind alliance multiplies your capabilities exponentially",
        "Monthly plan reviews prevent drift and maintain momentum"
      ],
      free: false
    },
    {
      id: "decision-power",
      number: 7,
      title: "The Power of Decision",
      description: "Learn why successful people decide quickly and change slowly, while unsuccessful people decide slowly and change quickly.",
      duration: "40 min",
      content: `<h2>Decision: The Overlooked Wealth Principle</h2>
<p>Analysis of over 25,000 people who experienced failure revealed that lack of decision was near the top of the list of causes. Procrastination, the opposite of decision, is a common enemy that must be conquered.</p>

<h3>The Decision Pattern of the Wealthy</h3>
<p>Wealthy people tend to reach decisions quickly and change them slowly. Poor people reach decisions slowly (if at all) and change them quickly, influenced by every opinion around them.</p>

<h3>Why Indecision Is So Costly</h3>
<ul>
<li><strong>Opportunity cost:</strong> While you're deciding, opportunities pass you by</li>
<li><strong>Energy drain:</strong> Unmade decisions consume mental bandwidth</li>
<li><strong>Identity erosion:</strong> Each time you don't decide, you reinforce the identity of someone who can't decide</li>
<li><strong>Compound delay:</strong> Small delays compound into massive lost time</li>
</ul>

<h3>The Rapid Decision Framework</h3>
<ol>
<li><strong>Set a decision deadline:</strong> No decision should take more than 48 hours for under $1,000, one week for under $10,000</li>
<li><strong>Use the 70% rule:</strong> If you have 70% of the information, decide. Waiting for 100% means waiting forever.</li>
<li><strong>Consider reversibility:</strong> Most decisions are reversible. For reversible decisions, speed beats accuracy.</li>
<li><strong>Consult your mastermind:</strong> For irreversible, high-stakes decisions, get counsel — then decide.</li>
<li><strong>Burn the boats:</strong> Once decided, commit fully. Half-hearted execution of the right plan beats full-hearted execution of no plan.</li>
</ol>`,
      exercises: [
        "List every pending decision in your life and make each one within 24 hours",
        "Practice the 2-minute rule: if a decision takes less than 2 minutes of thought, decide immediately",
        "Track your decisions for a week — note speed, outcome, and what you learned"
      ],
      keyTakeaways: [
        "Indecision is the number one wealth killer",
        "Decide quickly when stakes are low and decisions are reversible",
        "Stop seeking others' approval — form your own opinions based on your own judgment",
        "Once decided, commit fully and change direction slowly, deliberately"
      ],
      free: false
    },
    {
      id: "persistence-mastery",
      number: 8,
      title: "Persistence: The Sustained Effort That Creates Wealth",
      description: "Build the iron willpower and persistence that separates those who make it from those who quit three feet from gold.",
      duration: "50 min",
      content: `<h2>The Eighth Principle: Persistence</h2>
<p>Persistence is to character what carbon is to steel. It's the sustained application of effort that transforms desire into its monetary equivalent. Without persistence, you will be defeated before you start.</p>

<h3>The Anatomy of Persistence</h3>
<p>Persistence is not stubbornness — it's intelligent, directed effort sustained over time with flexibility in approach. It requires four things:</p>
<ol>
<li><strong>A definite purpose backed by burning desire</strong></li>
<li><strong>A definite plan expressed in continuous action</strong></li>
<li><strong>A mind closed tightly against negative influences</strong></li>
<li><strong>A mastermind alliance that encourages you</strong></li>
</ol>

<h3>Three Feet From Gold</h3>
<p>One of the most famous stories in wealth-building: A prospector struck gold, got excited, covered up the mine, went to raise money, bought equipment, and started mining. The vein of ore disappeared. He quit and sold the equipment to a junk man for pennies. The junk man hired a mining engineer who calculated that the vein would be found just three feet from where the prospector stopped drilling. And it was — the junk man took millions from the mine.</p>

<h3>Building Your Persistence Muscle</h3>
<ul>
<li><strong>Start with 30-day challenges:</strong> Complete something every day for 30 days, no exceptions</li>
<li><strong>Track your streak:</strong> Visual progress (a calendar with X marks) creates psychological momentum</li>
<li><strong>Prepare for the dip:</strong> Every endeavor has a motivation dip around day 14-21. Expect it, plan for it</li>
<li><strong>Celebrate small wins:</strong> Acknowledge progress to reinforce the persistence habit</li>
<li><strong>Review your purpose daily:</strong> When persistence wanes, it's usually because you've lost sight of why</li>
</ul>`,
      exercises: [
        "Start a 30-day challenge related to your wealth goal — one specific action every single day",
        "Write your 'Three Feet From Gold' story — where have you quit too early in the past?",
        "Create a 'persistence protocol' — your specific plan for what to do when you want to quit"
      ],
      keyTakeaways: [
        "Most people quit just before they would have succeeded",
        "Persistence requires purpose, plan, positive influences, and a mastermind",
        "The motivation dip is predictable — plan for it, don't be surprised by it",
        "Persistence is a habit that strengthens with practice, not a trait you're born with"
      ],
      free: false
    },
    {
      id: "mastermind-alliance",
      number: 9,
      title: "The Mastermind Principle",
      description: "Create and leverage a mastermind alliance that multiplies your wealth-building power exponentially.",
      duration: "55 min",
      content: `<h2>The Power of Coordinated Minds</h2>
<p>When two or more people coordinate in a spirit of harmony to work toward a definite purpose, they create a "third mind" — a collective intelligence greater than any individual mind. This is the Mastermind Principle, and it's the single most important wealth-building strategy ever identified.</p>

<h3>How to Form Your Mastermind Alliance</h3>
<ol>
<li><strong>Choose 3-6 members:</strong> Small enough for deep connection, large enough for diverse perspectives</li>
<li><strong>Select for complementary skills:</strong> If you're a creator, find an operator, a marketer, and a financial mind</li>
<li><strong>Ensure harmony:</strong> This is non-negotiable. One toxic member destroys the entire group</li>
<li><strong>Meet regularly:</strong> Weekly or bi-weekly, same time, same format</li>
<li><strong>Have structure:</strong> Each meeting: wins, challenges, hot seat (one person gets group focus), commitments</li>
</ol>

<h3>The Meeting Format</h3>
<p><strong>Round 1 — Wins (10 min):</strong> Each member shares their biggest win since last meeting</p>
<p><strong>Round 2 — Hot Seat (30 min):</strong> One member presents their biggest challenge. Group brainstorms solutions.</p>
<p><strong>Round 3 — Commitments (10 min):</strong> Each member states their #1 commitment for the next week</p>

<h3>Digital Mastermind Options</h3>
<p>In today's connected world, your mastermind doesn't need to be local. Zoom, Slack, and Marco Polo enable powerful virtual masterminds with people anywhere in the world. The key is consistency and genuine commitment to each other's success.</p>`,
      exercises: [
        "List 10 people who could be mastermind partners — rate each on skills, harmony, and commitment",
        "Invite your top 3-5 picks to a trial mastermind meeting",
        "Create a mastermind charter: purpose, meeting schedule, rules, and expectations"
      ],
      keyTakeaways: [
        "A mastermind creates collective intelligence greater than any individual mind",
        "Harmony is non-negotiable — one bad member ruins the group",
        "Structure and consistency separate a mastermind from a coffee chat",
        "The best masterminds have complementary skills, not similar backgrounds"
      ],
      free: false
    },
    {
      id: "subconscious-mind",
      number: 10,
      title: "Harnessing the Subconscious Mind",
      description: "Learn to plant wealth-building instructions in your subconscious mind and let it work 24/7 toward your goals.",
      duration: "45 min",
      content: `<h2>Your 24/7 Wealth-Building Machine</h2>
<p>The subconscious mind works continuously — it never sleeps. It processes information, makes connections, and generates ideas while your conscious mind is occupied or resting. Learning to program it effectively is like having a supercomputer working on your wealth goals around the clock.</p>

<h3>How the Subconscious Operates</h3>
<p>Your subconscious doesn't reason or judge — it accepts whatever you feed it repeatedly and with emotion. This is both its power and its danger. Feed it fear and scarcity, and it will find evidence of fear and scarcity everywhere. Feed it abundance and opportunity, and it will do the same.</p>

<h3>Programming Techniques</h3>
<ul>
<li><strong>Pre-sleep programming:</strong> The 15 minutes before sleep are your subconscious's most receptive time. Use this window to review goals, visualize success, and plant positive instructions.</li>
<li><strong>Emotional saturation:</strong> The subconscious responds to emotion, not logic. Feel your goals deeply.</li>
<li><strong>Repetition:</strong> A thought repeated daily for 30+ days begins to take root in the subconscious.</li>
<li><strong>Environment design:</strong> Surround yourself with images, words, and people that reinforce your wealth identity.</li>
</ul>

<h3>The Wealth Identity Shift</h3>
<p>The most powerful subconscious programming is identity-level change. Instead of "I want to be wealthy," program "I am a wealth builder." Identity-level beliefs shape every decision unconsciously. When your subconscious accepts that you ARE someone who builds wealth, your actions automatically align.</p>`,
      exercises: [
        "Create a pre-sleep ritual: 15 minutes of goal review, visualization, and gratitude",
        "Design your environment to reinforce wealth: change your phone wallpaper, screensaver, and desk setup",
        "Write 10 'I am' identity statements about your wealthy self and read them with emotion daily"
      ],
      keyTakeaways: [
        "The subconscious mind works 24/7 — program it deliberately or it programs itself from random inputs",
        "Emotion is the language of the subconscious — logic alone won't change beliefs",
        "Pre-sleep and post-wake are the most effective programming windows",
        "Identity-level beliefs drive behavior automatically — become a 'wealth builder' first"
      ],
      free: false
    },
    {
      id: "overcoming-fear",
      number: 11,
      title: "Conquering the Six Ghosts of Fear",
      description: "Identify and eliminate the six basic fears that prevent most people from ever achieving wealth.",
      duration: "50 min",
      content: `<h2>The Six Basic Fears</h2>
<p>Fear is the greatest enemy of wealth creation. Not external obstacles — fear. There are six basic fears that hold people in poverty, and you must conquer each one deliberately.</p>

<h3>1. Fear of Poverty</h3>
<p>The most destructive fear. It manifests as indifference, indecision, doubt, worry, and over-caution. People with this fear avoid financial risk entirely, which guarantees they'll never build wealth. <strong>Antidote:</strong> Build financial knowledge. Fear of poverty dissolves when you understand how money works.</p>

<h3>2. Fear of Criticism</h3>
<p>This fear kills more dreams than any external critic ever could. It stops people from starting businesses, sharing ideas, or asking for raises. <strong>Antidote:</strong> Realize that criticism is a compliment — it means you're doing something notable enough to attract attention.</p>

<h3>3. Fear of Ill Health</h3>
<p>Hypochondria and health anxiety drain energy that could be directed toward wealth creation. <strong>Antidote:</strong> Take excellent care of your health through exercise, nutrition, and sleep — then stop worrying about it.</p>

<h3>4. Fear of Loss of Love</h3>
<p>Jealousy, possessiveness, and relationship anxiety consume enormous mental bandwidth. <strong>Antidote:</strong> Build self-worth that doesn't depend on any single relationship.</p>

<h3>5. Fear of Old Age</h3>
<p>This fear causes people to slow down when they should be speeding up. Many of the greatest fortunes were built by people over 50. <strong>Antidote:</strong> Adopt the mindset that your best years are always ahead.</p>

<h3>6. Fear of Death</h3>
<p>The most universal fear, but also the most irrational — it's the one thing you cannot change. <strong>Antidote:</strong> Focus on living fully rather than avoiding death.</p>

<h3>The Fear Audit</h3>
<p>Be brutally honest: which of these fears has the strongest grip on you? You cannot conquer an enemy you refuse to acknowledge.</p>`,
      exercises: [
        "Take the Fear Audit: rate each of the six fears from 1-10 in terms of their grip on your life",
        "For your top 2 fears, write out exactly how they manifest in your daily decisions",
        "Create a 30-day fear-conquering challenge for your strongest fear"
      ],
      keyTakeaways: [
        "Fear, not circumstances, is the primary obstacle to wealth",
        "Each fear has a specific antidote — knowledge dissolves fear of poverty, self-worth dissolves fear of criticism",
        "You must acknowledge your fears honestly before you can conquer them",
        "Fear-conquering is a daily practice, not a one-time event"
      ],
      free: false
    },
    {
      id: "wealth-integration",
      number: 12,
      title: "Integration: Building Your Wealth Machine",
      description: "Combine all 11 principles into a unified daily practice and 90-day wealth-building action plan.",
      duration: "65 min",
      content: `<h2>Bringing It All Together</h2>
<p>You now have 11 powerful principles. Individually, each is valuable. Combined into a unified daily practice, they're unstoppable. This final lesson creates your personal Wealth Machine — a system that runs daily, builds momentum, and compounds over time.</p>

<h3>The Daily Wealth Practice (30 minutes)</h3>
<p><strong>Morning (15 min):</strong></p>
<ol>
<li>Read your Definite Chief Aim aloud with emotion (2 min)</li>
<li>Visualize your wealthy future in vivid detail (5 min)</li>
<li>Review your plan and identify today's #1 wealth-building action (3 min)</li>
<li>Auto-suggestion: Read your affirmations with conviction (3 min)</li>
<li>Express gratitude for current abundance (2 min)</li>
</ol>

<p><strong>Evening (15 min):</strong></p>
<ol>
<li>Review: Did you complete today's #1 wealth-building action? (2 min)</li>
<li>Fear audit: Did any fear hold you back today? (3 min)</li>
<li>Idea capture: Write down insights and ideas from the day (5 min)</li>
<li>Pre-sleep visualization: Fall asleep seeing your goals achieved (5 min)</li>
</ol>

<h3>The 90-Day Wealth Sprint</h3>
<p><strong>Days 1-30 — Foundation:</strong> Establish the daily practice, form your mastermind, complete the fear audit, acquire specialized knowledge.</p>
<p><strong>Days 31-60 — Action:</strong> Launch your wealth vehicle (business, investment strategy, career advancement plan). Take massive, imperfect action.</p>
<p><strong>Days 61-90 — Optimization:</strong> Review results, refine your plan, double down on what's working, cut what isn't.</p>

<h3>The Compound Effect</h3>
<p>Small daily actions compound dramatically over time. 1% improvement daily = 37x improvement over a year. Your Wealth Machine isn't designed to make you rich overnight — it's designed to make you rich inevitably.</p>

<h3>Your Graduation Commitment</h3>
<p>You've completed this course. Now comes the real work. Write a commitment letter to yourself, sign it, date it, and share it with your mastermind. This is your contract with your future wealthy self.</p>`,
      exercises: [
        "Create your personalized Daily Wealth Practice and commit to 90 days",
        "Write your 90-Day Wealth Sprint plan with specific milestones",
        "Draft and sign your Graduation Commitment letter — share it with your mastermind",
        "Schedule your first monthly review for 30 days from today"
      ],
      keyTakeaways: [
        "Individual principles are valuable; combined daily practice is transformational",
        "The Daily Wealth Practice takes only 30 minutes but compounds exponentially",
        "90 days is enough to establish foundation, take action, and optimize",
        "Wealth building is a system, not an event — trust the compound effect"
      ],
      free: false
    }
  ]
};
