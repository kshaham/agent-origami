# Anatomy of an AI Agent: The Origami Edition
## A 20-Minute Interactive Presentation Script

---

## Pre-Presentation Setup (2 minutes before)
- Have the demo loaded at `localhost:5173/learn/beginner`
- Prepare 8 sheets of origami paper (one for each component)
- Test that the "Start Here!" button is visible on the System Prompt tile

---

## OPENING (2 minutes)

### [Slide: Main Demo View - Don't click anything yet]

**SAY:**

> "Good morning/afternoon everyone!
>
> So, raise your hand if you've ever asked ChatGPT a question and thought... 'Wow, that's amazing!'
>
> *[Wait for hands]*
>
> Now keep your hand up if you've also asked it something and thought... 'What on earth is this nonsense?'
>
> *[Laugh as most hands stay up]*
>
> That inconsistency? That's not magic going wrong. That's what happens when you don't understand the **anatomy** of what's actually happening under the hood.
>
> Today, we're going to dissect an AI agent - but instead of a scalpel, we're using origami paper. Because nothing says 'enterprise AI strategy' quite like arts and crafts."

*[Pause for laughs]*

> "I'm going to show you the 8 core components that make AI agents work. And here's the fun part - each component is represented by an origami figure that captures its essence.
>
> To make this concrete, we're going to follow a real use case through all 8 components: **planning a birthday party**. You'll see exactly how each piece contributes to the final result.
>
> By the end of this, you'll never look at an AI agent the same way again."

---

## COMPONENT 1: SYSTEM PROMPT - The Crane (2.5 minutes)

### [Click on "System Prompt" tile - the crane at the top]

**SAY:**

> "Let's start with the **System Prompt** - represented by the origami crane.
>
> Why a crane? Because a crane is elegant, precise, and every single fold matters. Miss one fold? You get a crumpled mess. Same with system prompts.
>
> *[Point to the info panel]*
>
> The system prompt is like writing a job description for your AI. It tells the AI: 'Here's who you are. Here's how you behave. Here's what you absolutely cannot do.'
>
> *[Read from the info panel]*
>
> In our party planning example, the system prompt says: **'You are a helpful party planning assistant. Always consider user preferences, check availability, and provide detailed options within budget.'**
>
> Notice how specific that is? It's not just 'be helpful.' It tells the AI to consider preferences, check availability, AND stay within budget. Every word matters.
>
> **For our leaders in the room:** This is where your compliance requirements live. HIPAA? GDPR? Those guardrails get baked in RIGHT HERE, before the AI ever talks to a customer.
>
> **For our engineers:** You know how a well-documented API contract saves you months of debugging? A well-crafted system prompt does the same thing for AI behavior.
>
> Here's a mind-blowing stat: **A good system prompt can eliminate 90% of AI misbehaviors.** That's not a typo. Ninety percent."

### [Scroll down briefly to show the crane image and content]

> "The crane flies with purpose and precision. Your system prompt should do the same."

### [Click Next arrow]

---

## COMPONENT 2: YOUR PROMPT - The Bull (2 minutes)

### [Now on "Your Prompt" tile - the bull]

**SAY:**

> "Next up: **Your Prompt** - the user's input. And we represent it with... a bull.
>
> *[Pause]*
>
> Why a bull? Because your prompt should charge forward with unstoppable momentum and clear direction. A weak, wishy-washy prompt gets weak, wishy-washy results.
>
> *[Point to the info panel]*
>
> Look at our example request: **'Plan a birthday party for Saturday with details on venue, food, guest list, and budget. Consider my past preferences and check availability.'**
>
> See how specific that is? It doesn't just say 'plan a party.' It specifies:
> - WHEN: Saturday
> - WHAT: venue, food, guest list, budget
> - HOW: consider past preferences, check availability
>
> **The same AI can seem completely useless or absolutely brilliant depending purely on how you talk to it.**
>
> It's like the difference between telling a taxi driver 'Take me somewhere nice' versus 'Take me to 425 Park Avenue, entrance on 56th street, and I need to be there by 3pm.'
>
> **Pro tip for everyone:** Next time you're frustrated with an AI response, before you blame the AI... look at your prompt. Channel your inner bull - be direct, be specific, charge at your target."

### [Click Next arrow]

---

## COMPONENT 3: PLANNING - The Koi Fish (2 minutes)

### [Now on "Planning" tile - the koi fish]

**SAY:**

> "Now we get to **Planning** - represented by the graceful koi fish.
>
> Watch a koi fish swim sometime. It doesn't thrash around randomly. It glides. It adjusts. It navigates obstacles with elegance.
>
> *[Point to the info panel]*
>
> Look what the Planning component created for our party request - a **dependency-aware plan**:
>
> 1. Check calendar
> 2. Determine budget
> 3. Find venue
> 4. Create guest list
> 5. Order food
>
> Notice the ORDER matters! You can't book a venue until you know the budget. You can't order food until you know how many guests. The koi fish navigates these dependencies gracefully.
>
> *[Point to the nuclear reactor icon if visible]*
>
> See that little reactor icon? That means Planning can have its **own specialized AI model** - fine-tuned specifically for breaking down complex tasks. This is where enterprise agents get serious.
>
> **For leaders:** This is the difference between an AI that answers questions and an AI that actually achieves goals."

### [Click Next arrow]

---

## COMPONENT 4: REASONING - The Turtle (2 minutes)

### [Now on "Reasoning" tile - the turtle]

**SAY:**

> "**Reasoning** is the turtle. And yes, I know what you're thinking - 'Great, our AI is slow.'
>
> *[Smile]*
>
> But remember the story: slow and steady wins the race. And in AI, **fast answers aren't always right answers.**
>
> *[Point to the info panel]*
>
> Watch what Reasoning does with our party plan. It evaluates the CONSTRAINTS:
>
> - **Saturday is 4 days away** - that's a tight timeline!
> - **Budget is around $250-300** - need to stay within limits
> - **It's summer** - outdoor options are viable
> - **Decision:** Prioritize quick-booking venues
>
> The AI isn't just executing steps blindly. It's THINKING. It caught that 4 days is tight, so it adjusted the strategy to focus on venues that can be booked quickly.
>
> This is absolutely critical for:
> - Financial calculations (you don't want your AI guessing on numbers)
> - Legal analysis (you need to see the logic chain)
> - Medical recommendations (lives literally depend on it)
> - Code debugging (where one wrong assumption cascades into chaos)
>
> The turtle's shell protects it. Reasoning protects your AI from hallucinating nonsense."

### [Click Next arrow]

---

## COMPONENT 5: MEMORY - The Elephant (1.5 minutes)

### [Now on "Memory" tile - the elephant]

**SAY:**

> "**Memory** - the elephant. And you know what they say about elephants...
>
> *[Pause for effect]*
>
> They never forget.
>
> *[Point to the info panel]*
>
> This is where it gets personal. Look what Memory retrieved for our party:
>
> - **You prefer pizza** - from a conversation weeks ago
> - **Last party had 12 friends** - so we know the typical size
> - **Friend Sarah has a peanut allergy** - CRITICAL safety info
> - **You own a portable speaker** - saves money on rentals
>
> Without memory, the AI would ask 'What food do you like?' EVERY. SINGLE. TIME. It's like meeting a stranger every single conversation.
>
> *[Pause for effect]*
>
> Exhausting, right?
>
> Elephants remember their herd members for decades - recognizing friends they haven't seen in years. Your AI agent should do the same. Memory transforms one-time interactions into ongoing relationships.
>
> **The cool part:** Modern memory systems don't just remember exact words - they remember MEANING. Like an elephant recognizing a friend by their essence, not just their appearance. So if you said 'I love Italian food' last month, and today ask 'Where should I eat?' - it connects those dots."

### [Click Next arrow]

---

## COMPONENT 6: TOOLS - The Butterfly (2 minutes)

### [Now on "Tools" tile - the butterfly]

**SAY:**

> "Now THIS is where things get exciting. **Tools** - represented by the butterfly.
>
> Why butterfly? Because it represents transformation. A caterpillar can only crawl. A butterfly can FLY.
>
> *[Point to the info panel]*
>
> Look at what Tools actually DID for our party planning:
>
> - **Checked Google Calendar** - found you're free 2-8pm
> - **Searched Yelp** - Riverside Park is available for $50
> - **Checked the weather** - sunny, 75°F. Perfect!
> - **Found pizza delivery** - options that can accommodate the group
>
> Without tools, AI can only talk. It's a really smart parrot. With tools, AI can actually DO things:
> - Check your calendar
> - Send emails
> - Query databases
> - Create tickets in Jira
> - Book meeting rooms
> - Pull real-time data
>
> This is the metamorphosis moment. This is where your chatbot becomes an actual assistant that gets stuff done.
>
> **For our engineers:** Tools are basically function calling. You define a schema, the AI decides when to use it, and boom - your AI is now integrated with your entire tech stack.
>
> **For leaders:** This is where ROI lives. An AI that can take action is an AI that saves real time and money."

### [Click Next arrow]

---

## COMPONENT 7: SAFETY/GUARDRAILS - The Dog (2 minutes)

### [Now on "Safety" tile - the dog]

**SAY:**

> "**Safety and Guardrails** - the loyal guard dog.
>
> Every good property needs a guard dog. One that knows the difference between a friend and a threat. One that's always watching.
>
> *[Point to the info panel]*
>
> Look what Safety validated for our party plan:
>
> - **No harmful content** - obviously
> - **Venue is appropriate** - family-friendly park
> - **Flagged Sarah's peanut allergy** - CRITICAL! The pizza order must be peanut-free
> - **Stays within budget** - $220 is under the $300 limit
>
> Remember that peanut allergy Memory stored? Safety made sure it wasn't forgotten when ordering food. That's not just convenient - that could save a life.
>
> Guardrails work in three layers:
> 1. **BEFORE:** Is this request safe to even process?
> 2. **DURING:** Is the AI going off the rails while thinking?
> 3. **AFTER:** Is this response appropriate to send?
>
> *[Serious tone]*
>
> **For leaders:** One bad AI output can destroy years of brand trust in seconds. This isn't optional. This is table stakes.
>
> *[Lighter tone]*
>
> But like a good guard dog, guardrails shouldn't be so aggressive they bark at every visitor. Balance is key - secure but usable."

### [Click Next arrow]

---

## COMPONENT 8: EVALUATION - The Jumping Frog (2 minutes)

### [Now on "Evaluation" tile - the frog]

**SAY:**

> "Finally, **Evaluation** - the jumping frog!
>
> Why a frog? Because testing is all about jumping - trying things, measuring how far you got, learning, and jumping again. Each leap teaches you something.
>
> *[Point to the info panel]*
>
> Look at the quality checks Evaluation performed:
>
> - **All steps completed?** ✓ Yes
> - **Timeline realistic?** ✓ Yes - 4 days is tight but doable
> - **Budget met?** ✓ $220 is less than the $300 limit
> - **Allergies handled?** ✓ Sarah's peanut allergy flagged
> - **Weather checked?** ✓ Sunny, 75°F - outdoor venue works
>
> Here's a dirty secret of the AI industry: **Many companies deploy AI agents without proper evaluation.** They cross their fingers and hope for the best.
>
> *[Shake head]*
>
> That's like launching a rocket and saying 'I'm sure the math is probably right.'
>
> **Pro tip:** Create a test suite of 50-100 example questions with known correct answers. Run your agent against them every time you make changes. It's like a frog practicing the same jump until it's perfect.
>
> You can't improve what you don't measure!"

### [Click Complete button to trigger celebration]

---

## THE FINAL OUTPUT & BIG PICTURE (2 minutes)

### [Show the celebration animation, then scroll back up to show full diagram]

**SAY:**

> "And THAT is the final output!
>
> *[Read the final message]*
>
> **'I've planned your Saturday party! Riverside Park 2-8pm ($50), 12 friends, Pizza Palace delivery at 3pm ($120, peanut-free), sunny forecast. Total: $220. Want me to send invites?'**
>
> Look at everything that came together:
> - The **System Prompt** knew it was a party planning assistant
> - **Your Prompt** gave clear, specific requirements
> - **Planning** created a dependency-aware sequence
> - **Reasoning** evaluated constraints and made smart decisions
> - **Memory** pulled in your preferences and Sarah's allergy
> - **Tools** checked real calendars, venues, and weather
> - **Safety** ensured the pizza is peanut-free
> - **Evaluation** verified everything checks out
>
> *[Point to the center - Main LLM]*
>
> In the center, we have the Main LLM - the nuclear reactor that powers everything. It's the brain. But a brain alone doesn't make a person, right? You need eyes, ears, hands, memory, judgment.
>
> That's what these 8 components provide:
>
> - **System Prompt (Crane):** The foundational instructions
> - **Your Prompt (Bull):** The driving force of user intent
> - **Planning (Koi):** The graceful navigator
> - **Reasoning (Turtle):** The careful thinker
> - **Memory (Elephant):** The unforgetting keeper of context
> - **Tools (Butterfly):** The action taker
> - **Safety (Dog):** The vigilant protector
> - **Evaluation (Frog):** The continuous improver
>
> When all these work together? That's when you get an AI agent that's not just impressive in a demo - it's reliable in production."

---

## CLOSING & CALL TO ACTION (1 minute)

**SAY:**

> "Here's what I want you to take away:
>
> **For leaders:** AI agents aren't magic. They're systems with components you can control, measure, and improve. When vendors pitch you AI solutions, ask them about these 8 components. If they can't explain their approach to each one, run.
>
> **For engineers:** The LLM is just the engine. The real engineering is in how you orchestrate everything around it. This is where you add value.
>
> **For everyone:** The next time you interact with an AI and it does something weird, you now have a mental model to understand why. Was it the prompt? The reasoning? The guardrails? You can debug it.
>
> *[Hold up origami paper]*
>
> And if you want to go deeper, try folding some of these origami figures yourself. I promise - the physical act of folding makes these concepts stick in your brain in a way that a slide deck never could.
>
> Thank you! I'm happy to take questions, or if you want to try folding any of these, I've got paper!"

---

## Q&A TALKING POINTS

Be prepared for these common questions:

### "How much does this cost to implement?"
> "The components themselves are patterns, not products. Costs depend on your LLM choice, infrastructure, and scale. A basic agent can run on free tiers. Enterprise agents with all 8 components optimized? That's a real investment, but the ROI on automation is typically 10x+."

### "Which component is most important?"
> "It's like asking which part of a car is most important. They work together. But if I had to pick the most underrated? Evaluation. Everyone builds, few properly test."

### "Can we see a real example?"
> "We just did! That party planning scenario showed all 8 components in action. Notice how Memory remembered Sarah's allergy, Tools checked real availability, and Safety made sure the pizza was peanut-free. That's the power of all components working together."

### "How do we get started?"
> "Start small. Pick ONE use case. Implement the basics: System Prompt, User Input, basic Tools. Get that working reliably. Then add complexity. Don't try to boil the ocean on day one."

### "What about hallucinations?"
> "Great question! That's where Reasoning and Guardrails shine. Chain-of-thought reasoning catches many hallucinations mid-stream. Guardrails catch what slips through. And Evaluation helps you measure your hallucination rate over time."

### "Why the party planning example?"
> "Because everyone understands parties! But the same pattern applies to enterprise use cases: customer service agents, document processing, code generation, data analysis. Replace 'party' with 'quarterly report' and the flow is identical."

---

## TIMING BREAKDOWN

| Section | Duration |
|---------|----------|
| Opening | 2 min |
| System Prompt (Crane) | 2.5 min |
| Your Prompt (Bull) | 2 min |
| Planning (Koi) | 2 min |
| Reasoning (Turtle) | 2 min |
| Memory (Elephant) | 1.5 min |
| Tools (Butterfly) | 2 min |
| Safety (Dog) | 2 min |
| Evaluation (Frog) | 2 min |
| Final Output & Big Picture | 2 min |
| Closing | 1 min |
| **Total** | **21 min** |

*Buffer: Trim examples or skip some "For leaders/engineers" callouts if running long*

---

## PRESENTER NOTES

1. **Energy Management:** Start high energy, bring it down for Reasoning/Safety (serious topics), bring it back up for Tools/Evaluation
2. **Eye Contact:** Leaders in front rows, engineers often in back - make sure to address both
3. **Pace:** Slower for leaders (they're processing strategy), faster for engineers (they want details)
4. **Humor:** Self-deprecating works best. Don't mock AI - half your audience is building it
5. **The Origami:** If time permits, actually fold a simple crane at the end. Physical metaphor lands powerfully
6. **The Running Example:** Keep referencing the party planning scenario throughout - it builds continuity and shows how each component contributes to the final result
7. **Info Panel:** Always point to the info panel when explaining what each component does in the example - it reinforces the visual learning

---

## QUICK REFERENCE: Party Planning Journey

Use this as a cheat sheet during the presentation:

| Component | What It Did in the Example |
|-----------|---------------------------|
| System Prompt | "You are a helpful party planning assistant..." |
| Your Prompt | "Plan a birthday party for Saturday..." |
| Planning | 1) Calendar 2) Budget 3) Venue 4) Guests 5) Food |
| Reasoning | Saturday is 4 days away, budget ~$300, summer = outdoor OK |
| Memory | Prefers pizza, 12 friends typical, Sarah's peanut allergy |
| Tools | Calendar (free 2-8pm), Yelp ($50 park), Weather (sunny 75°F) |
| Safety | No harmful content, allergy flagged, within budget |
| Evaluation | All steps done, timeline OK, $220 < $300, allergies handled |
| **Final Output** | Riverside Park 2-8pm, 12 friends, peanut-free pizza, $220 total |

---

*Script created for Agent Origami - Master AI Agents, One Fold at a Time*
