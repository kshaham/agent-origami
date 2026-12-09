// Dify-specific content for the right-column cards on ComponentDetail.jsx
// Keyed by the same component IDs used in agentComponents.js

export const difyContent = {
  'instructions': {
    whatItDoes: [
      'Like a crane\'s first fold sets the shape of everything that follows, the Instructions block in Dify sets the foundation for every response your agent will ever give',
      'Write your agent\'s role, personality, tone, and behavioral boundaries directly in the Instructions block using plain language',
      'The agent reads these instructions first, every single time — the first fold that every crane shares',
    ],
    whyItMatters: [
      'The Instructions block is the DNA of your Dify agent — like the first crease in a crane, it shapes everything that follows',
      'A well-crafted Instructions block eliminates 90% of unwanted behaviors — precision in the first fold prevents a crumpled result',
    ],
    keyConceptsTitle: 'Dify Instructions Elements',
    keyConcepts: [
      'Persona Definition — Write "You are a…" in the Instructions block to set the agent\'s identity and tone',
      'Constraints & Limitations — Add explicit "Do NOT…" rules in plain language to set boundaries',
      'Markdown Formatting — Use headers, bullets, and bold text so the LLM parses your instructions reliably',
      'Dynamic Variables — Insert {{industry}} or {{user_name}} placeholders that adapt based on pre-chat form input',
      'Jinja2 Templates — Use conditional logic like {% if language == "Spanish" %} for advanced instruction branching',
    ],
    technicalDetails:
      'In Dify, you write instructions in the Instructions block at the top of the agent builder. Use Markdown formatting — headers, bullets, and bold text — to help the LLM parse your instructions reliably. Key components: PERSONA (who is the agent?), CONSTRAINTS (what shouldn\'t it do?), FORMAT (how should it respond?), and VARIABLES (dynamic placeholders using {{variable_name}} syntax). You can test different instruction sets instantly by editing and hitting "Run" in the Debug panel. Dify also supports Jinja2 templates for conditional logic — like folding extra creases into your crane when the situation demands it.',
  },

  'user-prompt': {
    whatItDoes: [
      'Charges forward with your intent — like a bull with unstoppable momentum, your prompt in Dify\'s chat input drives straight at the answer',
      'Delivers your specific request, question, or command with force and clarity through the conversation interface',
      'Can include dynamic variables filled in by Dify\'s pre-chat form fields — loading the bull with extra power before it charges',
    ],
    whyItMatters: [
      'Your prompt is the driving force — like a bull, it determines the direction and power of every response from the Dify agent',
      'A weak prompt gets weak results; a strong, focused prompt charges through to powerful outcomes',
    ],
    keyConceptsTitle: 'Effective Dify User Prompts',
    keyConcepts: [
      'Clarity — Be direct and specific about what you want, like a bull charging at a single target',
      'Variable Injection — Use {{variable_name}} in Dify to pre-fill context from form fields into your prompt',
      'Few-Shot Examples — Provide example Q&A pairs in the prompt editor to guide the agent\'s response style',
      'Chain-of-Thought — Ask the agent to "think step-by-step" for complex reasoning tasks',
      'Iteration — Refine prompts in Dify\'s Debug panel, testing different approaches until the bull hits its target',
    ],
    technicalDetails:
      'User prompts in Dify flow through the prompt editor where you can combine static text with dynamic {{variables}} from pre-chat forms. The prompt editor supports multi-line input with Jinja2 templating for conditional content. Structure your prompts: start with context (the arena), state your request clearly (the target), and specify the desired format (how you want the result). Use the Debug panel to test prompts instantly — each run shows you exactly how the bull charges. Advanced techniques include few-shot prompting (showing example paths) and role-playing (pointing at a specific expert persona).',
  },

  prompts: {
    whatItDoes: [
      'Like a ninja star, every point must be sharp — in Dify\'s prompt editor, your wording determines whether the prompt hits the target or misses entirely',
      'Compare vague prompts vs specific prompts in Dify\'s Debug panel — dull points vs razor-sharp ones, same agent, different results',
      'Each point of the star represents a prompt element: clarity, context, examples, constraints, and tone — all editable in the Instructions and Prompt blocks',
    ],
    whyItMatters: [
      'The SAME Dify agent can seem "dumb" or "genius" depending purely on how you throw the star — prompt quality is everything',
      'Mastering prompts in Dify unlocks AI superpowers — a well-thrown ninja star cuts through any problem',
    ],
    keyConceptsTitle: 'Dify Prompting Techniques',
    keyConcepts: [
      'Instructions Block — Set the agent\'s role and behavior guidelines in Dify\'s system prompt area',
      'Few-Shot Learning — Add example Q&A pairs in the prompt editor to guide the LLM\'s response style',
      'Chain-of-Thought — Ask the LLM to show reasoning step-by-step for complex problems',
      'Jinja2 Templates — Use conditional logic and dynamic content in prompts with {% if %} blocks',
      'Debug Panel — Test and refine prompts instantly, comparing outputs side by side',
    ],
    technicalDetails:
      'Dify\'s prompt system uses three roles like points on the star: SYSTEM (Instructions block — sets rules), USER (your question with {{variables}}), and ASSISTANT (the AI\'s response). Build these visually in Dify\'s prompt editor — arranging each point. You can use Jinja2 templates for conditional logic and dynamic content, adding spin to your throw. The Debug panel lets you test prompts instantly and see the full trace. Pro tip: Adding "Think step-by-step" or "Explain like I\'m 5" completely changes where the star lands!',
  },

  llm: {
    whatItDoes: [
      'Like choosing which whale powers your ship — in Dify\'s model selector at the top of the builder, you pick the massive engine beneath everything',
      'Select from GPT-4o, Claude 3.5 Sonnet, Llama 3, Gemini, or dozens of other providers — each whale has different strengths',
      'Dial in Temperature and Top P right in the builder — adjusting how the whale swims through the ocean of possible responses',
    ],
    whyItMatters: [
      'The whale beneath your Dify agent dictates the raw power, depth, and intelligence of every response',
      'Parameter tuning is the difference between a whale that dives deep (precise) and one that breaches wildly (creative)',
    ],
    keyConceptsTitle: 'Dify Model & Parameter Fundamentals',
    keyConcepts: [
      'Model Selector — Choose your whale at the top of Dify\'s builder: GPT-4o, Claude, Llama, Gemini, and more',
      'Temperature — Controls creativity: low = steady and predictable, high = exploratory and creative',
      'Presets — Dify offers Precise, Balanced, and Creative presets — one-click whale swimming styles',
      'Max Tokens — How deep the whale can dive on each response, balancing detail with cost',
      'Provider Flexibility — Connect to OpenAI, Anthropic, Google, Mistral, or self-hosted models via Ollama',
    ],
    technicalDetails:
      'In Dify, you choose your whale — the foundational LLM — right at the top of the agent builder. Temperature controls behavior: 0 = deterministic (same path every time), 1 = creative and varied. Top P (nucleus sampling) limits how wide the whale\'s path can deviate. Dify provides Precise, Balanced, and Creative presets — like setting the whale\'s swimming style with one click. You can connect to OpenAI, Anthropic, Google, Mistral, Cohere, or self-hosted models via Ollama and LocalAI. The key advantage: swap your whale tomorrow without rebuilding the agent — just change the model selector.',
  },

  planning: {
    whatItDoes: [
      'Like a koi fish that needs clear water to thrive, Dify\'s pre-chat form fields give your agent the structured inputs it needs before the conversation starts',
      'Create text fields, dropdowns, and number inputs in Dify\'s variable panel — filtering the pond so the water is crystal clear',
      'Variables flow into Instructions and Prompts dynamically using {{placeholder}} syntax — the current that carries the koi forward',
    ],
    whyItMatters: [
      'Without variables, users dump everything into a blank chat — like a koi trying to navigate murky, unfiltered water',
      'Dify\'s structured inputs guarantee the agent has what it needs — clear water means the koi swims with purpose',
    ],
    keyConceptsTitle: 'Dify Variable Types & Usage',
    keyConcepts: [
      'Text Variables — Free-form text input configured in Dify\'s variable panel for names or descriptions',
      'Dropdown Selectors — Predefined choices like department or priority level, set up in the form builder',
      'Number Inputs — Structured numeric input for quantities, budgets, or IDs',
      'Variable Injection — Using {{variable_name}} syntax in Instructions and Prompts to insert values dynamically',
      'Pre-Chat Forms — Dify displays these form fields before the conversation begins, collecting all required context up front',
    ],
    technicalDetails:
      'In Dify, variables are configured in the variable panel on the left side of the builder. Each variable becomes a form field that users fill out before chatting. Text strings, dropdowns, and numbers are supported. These variables flow directly into your Instructions and Prompts using double-brace syntax: {{industry}} clarifies the domain, {{order_number}} identifies the case. The result: instead of the koi thrashing through murky water, it glides with purpose through crystal-clear inputs. Test different variable combinations in the Debug panel to see how they change the agent\'s behavior.',
  },

  reasoning: {
    whatItDoes: [
      'Like a turtle carrying its entire home on its back, Dify\'s Knowledge Base panel loads your agent with your organization\'s actual documents',
      'Upload PDFs, Notion pages, website scrapes, or database content — filling the turtle\'s shell with everything it needs',
      'Dify automatically chunks, indexes, and retrieves relevant content — the turtle reaches into its shell and pulls out exactly the right document',
    ],
    whyItMatters: [
      'Without a Knowledge Base, your Dify agent makes things up — like a turtle without its shell, exposed and vulnerable to hallucination',
      'RAG (Retrieval-Augmented Generation) builds a solid shell of real data — grounding every answer in your proprietary truth',
    ],
    keyConceptsTitle: 'Dify Knowledge & RAG Concepts',
    keyConcepts: [
      'Knowledge Base Panel — Upload and organize documents directly in Dify\'s builder — filling the turtle\'s shell',
      'Chunking Strategy — Dify breaks documents into smaller pieces for efficient retrieval, like compartments inside the shell',
      'Vector Search — Semantic similarity matching, not just keywords — finding meaning in the shell',
      'RAG Pipeline — Retrieve relevant chunks → inject into prompt → generate grounded answer',
      'Citation Mode — Dify can show users exactly which source document backed each answer — proving the shell is real',
    ],
    technicalDetails:
      'In Dify, you attach Knowledge Bases directly to the agent in the builder, constructing a shell of real data. When a user asks a question, the agent queries your uploaded PDFs, Notion pages, or website scrapes — pulling out the right document to ground its answer. Dify supports multiple embedding models and chunking strategies. The process: upload → chunk → embed → index → retrieve → ground → respond. You can configure retrieval parameters like Top K (how many chunks to pull) and similarity threshold. Test retrieval quality in the Knowledge Base panel by running sample queries before connecting it to your agent.',
  },

  memory: {
    whatItDoes: [
      'Like a caterpillar transforming into a butterfly, Dify\'s built-in plugins are the metamorphosis that turns a text-only chatbot into an agent that can DO things',
      'Toggle on Google Search, Wikipedia, DALL-E, or custom OpenAPI tools in Dify\'s tool panel — each one a new wing pattern',
      'The agent decides when and how to use each tool based on the user\'s request — the butterfly instinctively knows which flower to visit',
    ],
    whyItMatters: [
      'Without tools, your Dify agent is a caterpillar — it can only crawl through text. With tools, it becomes a butterfly that soars across systems',
      'This is THE metamorphosis moment — the transformation from limited chatbot to powerful, capable agent',
    ],
    keyConceptsTitle: 'Dify Tool Integration Patterns',
    keyConcepts: [
      'Built-In Plugins — Toggle on Google Search, Wikipedia, DALL-E in Dify\'s tool panel — wings ready to unfold',
      'OpenAPI Integrations — Import any REST API\'s OpenAPI spec to create custom tool connections',
      'Workflow-as-Tool — Publish any Dify workflow as a reusable tool for other agents to call',
      'MCP (Model Context Protocol) — Connect to 8,000+ apps through standardized tool protocols',
      'Tool Selection — The butterfly picks the right tool for each request — the agent decides automatically',
    ],
    technicalDetails:
      'In Dify, you equip your agent visually — toggle on built-in plugins (Google Search, Wikipedia, DALL-E) or add custom OpenAPI integrations in the tool panel. Each tool is like a new wing pattern: Google Search reaches distant information, DALL-E creates visual art, custom APIs interact with your specific systems. You simply hand the tools to the agent, and it decides when and how to use them — like a butterfly instinctively knowing which flower has nectar. Advanced: publish any Dify workflow as a reusable tool, creating a garden of interconnected capabilities.',
  },

  tools: {
    whatItDoes: [
      'Like training a dog — Dify\'s Agent Mode determines HOW your agent approaches problems: fetch on command or track a scent step by step',
      'Function Calling is the retriever: fast, reliable, structured JSON tool calls — the dog fetches what you ask instantly',
      'ReAct is the tracking dog: Thought → Action → Observation — sniffing out the answer step by step in Dify\'s trace view',
    ],
    whyItMatters: [
      'A dog trained to fetch responds instantly — Function Calling gives your Dify agent that direct, reliable behavior',
      'A tracking dog follows scent through complex terrain — ReAct gives step-by-step reasoning visible in Dify\'s Logs tab',
    ],
    keyConceptsTitle: 'Dify Agent Strategy Patterns',
    keyConcepts: [
      'Function Calling — The fetch dog: outputs structured JSON to invoke tools directly in Dify (fast, reliable)',
      'ReAct (Reason + Act) — The tracking dog: Thought → Action → Observation cycles, visible in Dify\'s trace view',
      'Strategy Toggle — Switch between modes in Dify\'s agent configuration panel',
      'Iteration Limits — Set max reasoning loops to prevent the dog from chasing its tail indefinitely',
      'Trace Visibility — Dify\'s Logs tab shows each step of the dog\'s tracking process — full transparency',
    ],
    technicalDetails:
      'In Dify, Agent Mode is configured in the agent builder. Function Calling is the retriever approach: the model outputs structured JSON to call tools — no hesitation, no wandering. ReAct (Reason + Act) is the bloodhound approach: the agent creates a "Thought" (analyzes the situation), takes an "Action" (calls a tool), observes the "Result," and keeps tracking until it finds the answer. You can set iteration limits to prevent infinite loops. The entire reasoning chain is visible in Dify\'s Logs tab — you can see every step the dog took on its tracking journey.',
  },

  knowledge: {
    whatItDoes: [
      'An elephant never forgets — Dify\'s Knowledge feature lets you upload documents and connect data sources so your agent answers from real content',
      'Upload PDFs, text files, and web pages into Knowledge datasets — the elephant\'s library of trusted information',
      'Dify chunks, indexes, and retrieves relevant passages automatically — the elephant finds exactly what it needs',
    ],
    whyItMatters: [
      'Without knowledge sources, your agent relies solely on its training data — a goldfish in a vast ocean, not an elephant with a library',
      'Grounding in real documents reduces hallucination and gives users confidence that answers come from trusted sources',
    ],
    keyConceptsTitle: 'Dify Knowledge Configuration',
    keyConcepts: [
      'Knowledge Datasets — Create datasets in Dify by uploading documents or syncing web content',
      'Document Chunking — Dify splits documents into retrievable segments with configurable chunk size and overlap',
      'Retrieval Mode — Choose between vector search, full-text search, or hybrid for the best results',
      'Citation References — Dify can show which document chunks were used to generate each answer',
      'Knowledge Panel — Configure datasets and retrieval settings visually in the Dify builder',
    ],
    technicalDetails:
      'In Dify, knowledge is managed through Knowledge datasets. Upload PDF, text, markdown, or HTML files, or sync content from web URLs. Dify automatically chunks documents into segments (configurable size and overlap), generates embeddings, and stores them in a vector database. When a user asks a question, Dify retrieves the most relevant chunks using vector search, full-text search, or a hybrid approach. Retrieved content is injected into the prompt context so the LLM generates grounded answers. You can configure the number of chunks retrieved (top-K), relevance thresholds, and citation display. Multiple datasets can be attached to a single agent for comprehensive coverage.',
  },

  orchestration: {
    whatItDoes: [
      'Like a frog perched on a lily pad ready to jump, Dify\'s conversation starter settings position your agent to leap into action the moment a user arrives',
      'Configure the opening greeting message in Dify\'s builder — the frog\'s inviting croak that says "I\'m here, jump in!"',
      'Add clickable suggestion prompts — lily pads laid out for the user to hop across, each one a clear destination',
    ],
    whyItMatters: [
      'A blank chat box is like an empty pond — users don\'t know where to jump. Dify\'s greeting and suggestion buttons say "start here!"',
      'Users who click a starter get an immediate great experience — they leap right into the conversation instead of wading in confused',
    ],
    keyConceptsTitle: 'Dify Conversation Starter Elements',
    keyConcepts: [
      'Welcome Message — Set in Dify\'s builder: the text users see when the chat first opens — the frog\'s greeting croak',
      'Suggestion Prompts — Clickable buttons like "Help me plan a launch" — lily pads to hop across',
      'Opening Variables — Dify can pre-fill variables from URL parameters or API calls before the greeting appears',
      'Embed Customization — Different greetings for different embed contexts (website, app, internal tool)',
      'User Onboarding — Guide new users to discover the agent\'s full capabilities through progressive lily pads',
    ],
    technicalDetails:
      'In Dify, you set the welcome message and suggestion prompts in the builder\'s configuration panel. The greeting appears when the chat window opens — the frog\'s first croak. Suggestion prompts appear as clickable buttons below the greeting — lily pads that users can hop onto for instant engagement. You can also pass variables via URL parameters or the API to pre-fill context before the conversation starts. When embedding the agent on a website or app, customize the greeting and suggestions for each context. The frog guides the way — users click "Help me plan a product launch timeline" and they\'re already hopping across the pond.',
  },

  evaluation: {
    whatItDoes: [
      'Like a frog testing the water before it leaps, Dify\'s Debug panel lets you test your agent in real time — chatting as an end user to validate every response before deployment',
      'Test different variable combinations, verify Knowledge Base retrieval accuracy, and inspect the full trace of each response in the Debug panel',
      'The frog checks every lily pad — run edge cases, adversarial inputs, and off-topic questions to find gaps in your agent\'s instructions',
    ],
    whyItMatters: [
      'Deploying an untested Dify agent is leaping blindly — the Debug panel lets you check the water before you jump',
      'Each test cycle makes your agent sharper — like a frog that grows stronger with each leap, systematic testing builds confidence that your agent is ready',
    ],
    keyConceptsTitle: 'Dify Testing Strategies',
    keyConcepts: [
      'Debug Panel — Chat with your Dify agent in real time, testing inputs and inspecting full response traces',
      'Variable Testing — Try different pre-chat form values to verify the agent adapts correctly to each combination',
      'Knowledge Retrieval Testing — Query the Knowledge Base panel directly to confirm the right documents surface',
      'Trace Inspection — View the step-by-step chain: query, retrieval, tool call, LLM reasoning, and final response',
      'Annotation Loop — Mark good and bad responses in the Logs tab to build training data and enable auto-reply for golden answers',
    ],
    technicalDetails:
      'Testing in Dify starts with the Debug panel — the frog\'s final check before the big leap. Chat with your agent as an end user, testing happy-path questions, edge cases, and adversarial inputs. Inspect the full trace for each response: what the user asked, which Knowledge Base chunk was retrieved (with similarity scores), which tool was called, and the LLM\'s reasoning chain. Test different variable combinations from the pre-chat form to verify the agent adapts correctly. Query the Knowledge Base panel directly to confirm retrieval accuracy. After testing, use the Logs tab to annotate responses as good or bad — building a feedback loop that improves your agent over time. Only deploy when every lily pad has been tested.',
  },

  safety: {
    whatItDoes: [
      'Like a trained guard dog, Dify provides both safety (content moderation via Moderation feature and OpenAI moderation API) and guardrails (topic boundaries, output constraints, and prompt injection defense) to keep your agent within approved limits',
      'Configure sensitive word lists, OpenAI moderation API integration, custom Jinja2 filtering rules, and explicit behavioral guardrails in the Instructions block — the guard dog learns what to block and where the boundaries are',
      'Output guardrails ensure the agent stays on-topic, respects formatting rules, acknowledges uncertainty instead of hallucinating, and never discloses information beyond its approved scope — the guard dog keeps the agent honest',
    ],
    whyItMatters: [
      'Safety and guardrails serve different purposes: safety blocks harmful content (violence, harassment), while guardrails keep the agent within its intended scope (topic limits, data access rules, response quality) — you need both for production',
      'Without guardrails, even a safe agent can drift off-topic, reveal internal instructions through prompt injection, or generate confidently wrong answers — the guard dog enforces boundaries that the LLM alone cannot',
    ],
    keyConceptsTitle: 'Dify Safety & Guardrails',
    keyConcepts: [
      'Moderation Feature — Toggle content moderation in Dify\'s builder to scan inputs and outputs for harmful, inappropriate, or policy-violating content',
      'Sensitive Word Guardrails — Define custom blocked words, phrases, and patterns that the agent will never produce or respond to',
      'OpenAI Moderation API — Automated content classification across categories (violence, harassment, self-harm, sexual content) with configurable thresholds',
      'Prompt Injection Defense — Detect and block attempts to override instructions; combine explicit Instructions block boundaries with moderation scanning',
      'Output Guardrails — Response length limits, formatting enforcement, confidence thresholds for uncertain answers, and fallback behavior when the agent doesn\'t know',
    ],
    technicalDetails:
      'Dify provides layered protection through safety controls and behavioral guardrails. Safety: enable the Moderation feature for content scanning using three approaches — sensitive word lists (custom blocked terms), OpenAI Moderation API (automated classification across harm categories), or custom Jinja2 template rules for advanced filtering. Guardrails: define explicit behavioral boundaries in the Instructions block (topic restrictions, data access limits, disclosure rules), set output constraints (max token limits, formatting rules, confidence thresholds), and configure fallback behavior when the agent encounters questions outside its scope. For prompt injection defense, combine Instructions block boundaries with moderation scanning — the guard dog watches both the gate and the perimeter. Enterprise deployments should layer Dify\'s built-in controls with external safety APIs for defense in depth. The best guard dogs have multiple patrol routes.',
  },
};
