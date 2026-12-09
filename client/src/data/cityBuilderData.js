/**
 * City Builder — Shared data for 2D and 3D modes.
 * Single canonical source for challenges, blocks, agent details, and connection rules.
 */

/* ── Available Building Blocks ── */
export const availableBlocks = [
  { id: 'input', name: 'Input', color: '#3b82f6', colorDark: '#1e40af', tailwind: 'bg-blue-500', description: 'City Hall', icon: '🏛️', lucideIcon: 'Building2' },
  { id: 'llm', name: 'LLM', color: '#8b5cf6', colorDark: '#6d28d9', tailwind: 'bg-purple-500', description: 'Data Center', icon: '⚙️', lucideIcon: 'Cpu' },
  { id: 'output', name: 'Output', color: '#06b6d4', colorDark: '#0e7490', tailwind: 'bg-cyan-500', description: 'TV Station', icon: '📺', lucideIcon: 'MonitorPlay' },
  { id: 'memory', name: 'Memory', color: '#f59e0b', colorDark: '#d97706', tailwind: 'bg-yellow-500', description: 'City Library', icon: '📚', lucideIcon: 'BookOpen' },
  { id: 'tools', name: 'Tools', color: '#10b981', colorDark: '#059669', tailwind: 'bg-green-500', description: 'Service Center', icon: '🏢', lucideIcon: 'Wrench' },
  { id: 'planner', name: 'Planner', color: '#06b6d4', colorDark: '#0e7490', tailwind: 'bg-cyan-600', description: 'Urban Planning', icon: '🗺️', lucideIcon: 'Map' },
  { id: 'reasoning', name: 'Reasoning', color: '#f97316', colorDark: '#ea580c', tailwind: 'bg-orange-500', description: 'Supreme Court', icon: '⚖️', lucideIcon: 'Scale' },
  { id: 'safety', name: 'Safety', color: '#ef4444', colorDark: '#dc2626', tailwind: 'bg-red-500', description: 'Emergency Services', icon: '🚨', lucideIcon: 'Shield' },
  { id: 'router', name: 'Router', color: '#ef4444', colorDark: '#dc2626', tailwind: 'bg-red-600', description: 'Highway System', icon: '🛣️', lucideIcon: 'Router' },
  { id: 'validator', name: 'Validator', color: '#ec4899', colorDark: '#db2777', tailwind: 'bg-pink-500', description: 'Security Checkpoint', icon: '🔐', lucideIcon: 'CheckSquare' },
  { id: 'logger', name: 'Logger', color: '#6366f1', colorDark: '#4f46e5', tailwind: 'bg-indigo-500', description: 'News Bureau', icon: '📰', lucideIcon: 'FileText' },
  { id: 'cache', name: 'Cache', color: '#14b8a6', colorDark: '#0d9488', tailwind: 'bg-teal-500', description: 'Express Lane', icon: '💨', lucideIcon: 'Zap' },
];

/* ── Agent Details (what each building does in AI terms) ── */
export const AGENT_DETAILS = {
  input: {
    title: 'Input Handler', role: 'Entry Point',
    description: 'The gateway for all user interactions. Receives queries, validates input format, and prepares data for processing.',
    capabilities: ['Text, voice & multimodal inputs', 'Data validation', 'Request routing', 'Session context'],
    realWorldExample: 'The text box where you type a message to ChatGPT — it parses your input before anything else happens.',
    didYouKnow: 'Modern input handlers can process text, images, audio, and even video simultaneously — this is called multimodal input.',
  },
  llm: {
    title: 'Large Language Model', role: 'Core Intelligence',
    description: 'The brain of your AI agent. Processes natural language, generates responses, and coordinates with other components.',
    capabilities: ['Language understanding', 'Response generation', 'Context-aware chat', 'Multi-turn dialogue'],
    realWorldExample: 'GPT-4, Claude, or Gemini — the model that actually "thinks" about your question and formulates a response.',
    didYouKnow: 'The largest LLMs have over 1 trillion parameters — each parameter is a tiny learned pattern from training data.',
  },
  output: {
    title: 'Output Handler', role: 'Response Delivery',
    description: 'Formats and delivers final responses to users through the appropriate channel.',
    capabilities: ['Response formatting', 'Multi-format output', 'Streaming support', 'Error handling'],
    realWorldExample: 'The chat bubble that appears with the AI\'s response — it formats markdown, code blocks, and rich text.',
    didYouKnow: 'Streaming output (words appearing one at a time) gives a 10x better user experience than waiting for the full response.',
  },
  memory: {
    title: 'Knowledge System', role: 'Data Grounding',
    description: 'Remembers past interactions, user preferences, and important context across conversations.',
    capabilities: ['Conversation memory', 'Long-term storage', 'Preference tracking', 'Semantic search'],
    realWorldExample: 'When ChatGPT remembers your name or preferences across conversations — that\'s the memory system at work.',
    didYouKnow: 'Most AI agents have both short-term memory (current conversation) and long-term memory (across sessions) — just like humans.',
  },
  tools: {
    title: 'Tool Integration', role: 'External Actions',
    description: 'Extends capabilities by connecting to external APIs, databases, and services.',
    capabilities: ['API integrations', 'Database queries', 'Web searches', 'Code execution'],
    realWorldExample: 'When an AI agent searches the web, runs code, or checks the weather — it\'s using tools.',
    didYouKnow: 'GPT-4 can use over 1,000 different tools through plugins and function calling — each tool extends what it can do.',
  },
  planner: {
    title: 'Task Planner', role: 'Strategic Planning',
    description: 'Breaks down complex requests into manageable steps and creates execution plans.',
    capabilities: ['Task decomposition', 'Step sequencing', 'Resource allocation', 'Progress tracking'],
    realWorldExample: 'When a coding assistant plans a refactoring strategy before writing code — it decomposes the task into steps first.',
    didYouKnow: 'The "chain of thought" technique — where AI shows its reasoning step by step — is a form of planning that dramatically improves accuracy.',
  },
  reasoning: {
    title: 'Reasoning Engine', role: 'Logical Analysis',
    description: 'Provides structured logical analysis for better decision-making through systematic evaluation.',
    capabilities: ['Chain-of-thought', 'Pros/cons analysis', 'Logical inference', 'Decision validation'],
    realWorldExample: 'When an AI weighs trade-offs before recommending a decision — like comparing cloud providers — it\'s using reasoning.',
    didYouKnow: 'OpenAI\'s o1 model spends extra "thinking time" on reasoning before answering — this improves math and logic accuracy by 30-50%.',
  },
  safety: {
    title: 'Safety Filter', role: 'Content Moderation',
    description: 'Protects from harmful inputs and prevents generation of inappropriate content.',
    capabilities: ['Content filtering', 'Safety checks', 'PII detection', 'Harmful content blocking'],
    realWorldExample: 'When ChatGPT refuses to help with illegal activities — that\'s the safety filter blocking the request.',
    didYouKnow: 'Production AI agents have safety filters at BOTH entry and exit — checking the user\'s input AND the AI\'s output.',
  },
  router: {
    title: 'Request Router', role: 'Traffic Control',
    description: 'Directs incoming requests to the appropriate processing pipeline based on content.',
    capabilities: ['Intent classification', 'Request prioritization', 'Load balancing', 'Fallback handling'],
    realWorldExample: 'When a customer support bot routes billing questions to one pipeline and technical issues to another.',
    didYouKnow: 'Smart routers can classify user intent in under 50ms, directing each request to the optimal processing path.',
  },
  validator: {
    title: 'Response Validator', role: 'Quality Assurance',
    description: 'Ensures responses meet quality standards for accuracy, completeness, and appropriateness.',
    capabilities: ['Quality checks', 'Fact verification', 'Format validation', 'Consistency checking'],
    realWorldExample: 'When an AI double-checks its answer against source documents before sending it — that\'s validation.',
    didYouKnow: 'Adding a validator reduces hallucination rates by up to 40% — the AI literally fact-checks itself.',
  },
  logger: {
    title: 'Logging System', role: 'Observability',
    description: 'Records all agent activities for debugging, analytics, and compliance purposes.',
    capabilities: ['Activity logging', 'Performance metrics', 'Error tracking', 'Audit trails'],
    realWorldExample: 'The analytics dashboard that shows how many requests your AI handled, average response time, and error rates.',
    didYouKnow: 'In regulated industries like healthcare, every AI decision must be logged for compliance — logger is mandatory, not optional.',
  },
  cache: {
    title: 'Response Cache', role: 'Performance Optimization',
    description: 'Stores frequently requested responses to improve performance and reduce redundant processing.',
    capabilities: ['Response caching', 'Cache invalidation', 'Hit rate optimization', 'Memory management'],
    realWorldExample: 'When the same question gets asked 100 times, the cache serves the stored answer instantly instead of reprocessing.',
    didYouKnow: 'A well-tuned cache can reduce AI API costs by 60-80% by avoiding redundant LLM calls for common questions.',
  },
};

/* ── Challenges with enhanced narrative ── */
export const challenges = [
  {
    id: 1,
    title: 'Build Your First City District',
    difficulty: 'Starter City',
    patternName: 'Basic Pipeline',
    prerequisites: [],
    description: 'Construct a basic functional district with essential city services',
    storyContext: 'Your fledgling city of 1,000 citizens needs basic infrastructure. Citizens ask questions and need answers — build the pipeline that makes it happen.',
    realWorldExample: 'This is how ChatGPT processes a single request: parse the input, run it through the LLM, call any needed tools, and format the response.',
    teachingMoment: 'You built the Basic Pipeline — the most fundamental AI agent pattern. Input → Processing → Action → Output. Every agent starts here.',
    requiredBlocks: ['input', 'llm', 'tools', 'output'],
    cityGoal: 'Population: 1,000 citizens | Basic service delivery',
    challenge: 'Citizen requests: "What\'s the weather forecast?"',
    solution: 'Connect City Hall → Data Center → Service Center → TV Station',
    benefit: 'Citizens get real-time weather updates through your agent city infrastructure',
    tryItDemo: [
      { node: 'input', text: 'Receiving: "What\'s the weather forecast?"' },
      { node: 'llm', text: 'Understanding intent: weather query → need Weather API' },
      { node: 'tools', text: 'Calling Weather API → 72°F, sunny' },
      { node: 'output', text: 'Responding: "It\'s 72°F and sunny today!"' },
    ],
    hints: [
      { step: 1, text: 'Start by placing City Hall (Input) — this is where citizen requests arrive', icon: '🏛️' },
      { step: 2, text: 'Add Data Center (LLM) — the AI brain that processes requests', icon: '⚙️' },
      { step: 3, text: 'Place Service Center (Tools) — connects to external services like weather APIs', icon: '🏢' },
      { step: 4, text: 'Finish with TV Station (Output) — broadcasts responses to citizens', icon: '📺' },
      { step: 5, text: 'Connect them in order! Click a building then click another to create a connection', icon: '🔗' },
    ],
  },
  {
    id: 2,
    title: 'Add City Archives',
    difficulty: 'Growing City',
    patternName: 'Memory-Augmented Agent',
    prerequisites: [1],
    description: 'Build a library to remember citizen interactions and past requests',
    storyContext: 'Your city has grown to 5,000 citizens and they\'re frustrated — the city keeps forgetting their past requests. Build a memory system so the agent remembers.',
    realWorldExample: 'This is how AI assistants maintain conversation context — they store previous messages so follow-up questions make sense.',
    teachingMoment: 'You built a Memory-Augmented Agent. Memory BEFORE the LLM means context is loaded first — the agent remembers past interactions.',
    requiredBlocks: ['input', 'memory', 'llm', 'output'],
    cityGoal: 'Population: 5,000 citizens | Historical data tracking',
    challenge: 'Citizen asks: "What did I request earlier this week?"',
    solution: 'City Hall → Library (Memory) → Data Center → TV Station',
    benefit: 'Your city now remembers every citizen interaction, building trust and continuity',
    tryItDemo: [
      { node: 'input', text: 'Receiving: "What did I request earlier this week?"' },
      { node: 'memory', text: 'Searching history → Found 3 past requests from this week' },
      { node: 'llm', text: 'Summarizing past requests with context' },
      { node: 'output', text: 'Responding: "This week you asked about weather, parking permits, and recycling schedules."' },
    ],
    hints: [
      { step: 1, text: 'Place City Hall (Input) — citizen requests arrive here', icon: '🏛️' },
      { step: 2, text: 'Add City Library (Memory) — stores past interactions', icon: '📚' },
      { step: 3, text: 'Place Data Center (LLM) — processes requests WITH context', icon: '⚙️' },
      { step: 4, text: 'Add TV Station (Output) — delivers the response', icon: '📺' },
      { step: 5, text: 'Key insight: Memory comes BEFORE LLM so context is loaded first!', icon: '💡' },
    ],
  },
  {
    id: 3,
    title: 'Urban Planning Department',
    difficulty: 'Thriving City',
    patternName: 'Planner Agent',
    prerequisites: [1],
    description: 'Add strategic planning capabilities to handle complex multi-step requests',
    storyContext: 'With 25,000 citizens, requests are getting complex. "Plan my commute based on weather AND traffic" needs multiple steps. Build a planner to decompose these tasks.',
    realWorldExample: 'This is how coding assistants plan before writing code — they break the task into steps, then execute each one.',
    teachingMoment: 'You built a Planner Agent. The Planner decomposes complex requests into steps — just like how you\'d break a big project into tasks.',
    requiredBlocks: ['input', 'llm', 'planner', 'tools', 'output'],
    cityGoal: 'Population: 25,000 citizens | Complex task execution',
    challenge: 'Citizen needs: "Plan my commute based on weather and traffic"',
    solution: 'City Hall → Data Center → Urban Planning → Service Center → TV Station',
    benefit: 'Citizens get intelligent planning that coordinates multiple city services seamlessly',
    tryItDemo: [
      { node: 'input', text: 'Receiving: "Plan my commute based on weather and traffic"' },
      { node: 'llm', text: 'Understanding: needs weather data + traffic data + route planning' },
      { node: 'planner', text: 'Creating plan: Step 1: Get weather → Step 2: Check traffic → Step 3: Calculate route' },
      { node: 'tools', text: 'Executing: Weather=rainy, Traffic=heavy on I-90, Alt route via Lakeshore Dr' },
      { node: 'output', text: 'Responding: "Take Lakeshore Dr today — I-90 has heavy traffic and it\'s rainy."' },
    ],
    hints: [
      { step: 1, text: 'Place City Hall (Input) and Data Center (LLM) as your foundation', icon: '🏛️' },
      { step: 2, text: 'Add Urban Planning (Planner) — breaks complex requests into steps', icon: '🗺️' },
      { step: 3, text: 'Place Service Center (Tools) — executes each planned step', icon: '🏢' },
      { step: 4, text: 'Add TV Station (Output) — delivers the coordinated result', icon: '📺' },
      { step: 5, text: 'LLM understands the request, Planner breaks it into steps, Tools fetches the data', icon: '💡' },
    ],
  },
  {
    id: 4,
    title: 'Supreme Court Integration',
    difficulty: 'Metropolitan',
    patternName: 'ReAct Agent',
    prerequisites: [2, 3],
    description: 'Build logical reasoning infrastructure for better city decision-making',
    storyContext: 'Your metropolitan area of 100,000 citizens faces complex decisions. "Should we invest in buses or trains?" requires analyzing data, weighing pros and cons, then acting.',
    realWorldExample: 'This is the ReAct pattern (Reasoning + Acting) — the AI thinks step-by-step before taking action, like OpenAI\'s o1 model.',
    teachingMoment: 'You built a ReAct Agent — Reason first, then Act. The Reasoning engine evaluates before the Planner executes. Think before you do.',
    requiredBlocks: ['input', 'llm', 'reasoning', 'planner', 'tools', 'output'],
    cityGoal: 'Population: 100,000 citizens | Advanced decision support',
    challenge: 'Complex inquiry: "Should our city invest in buses or trains?"',
    solution: 'City Hall → Data Center → Supreme Court → Urban Planning → Tools → TV Station',
    benefit: 'Your city makes data-driven decisions by evaluating pros/cons before taking action',
    tryItDemo: [
      { node: 'input', text: 'Receiving: "Should our city invest in buses or trains?"' },
      { node: 'llm', text: 'Understanding: complex decision requiring analysis' },
      { node: 'reasoning', text: 'Analyzing: Buses=$2M, flexible routes vs Trains=$8M, higher capacity, fixed routes' },
      { node: 'planner', text: 'Planning: Step 1: Get population density → Step 2: Calculate ridership → Step 3: Compare ROI' },
      { node: 'tools', text: 'Executing: Population density map, ridership projections, cost analysis' },
      { node: 'output', text: 'Responding: "Recommend buses for suburbs, light rail for downtown corridor — best ROI."' },
    ],
    hints: [
      { step: 1, text: 'Build the foundation: City Hall (Input) → Data Center (LLM)', icon: '🏛️' },
      { step: 2, text: 'Add Supreme Court (Reasoning) — analyzes problems logically', icon: '⚖️' },
      { step: 3, text: 'Add Urban Planning (Planner) — creates execution plan after analysis', icon: '🗺️' },
      { step: 4, text: 'Place Service Center (Tools) and TV Station (Output)', icon: '🏢' },
      { step: 5, text: 'Reasoning analyzes the problem BEFORE Planner creates the roadmap', icon: '💡' },
    ],
  },
  {
    id: 5,
    title: 'Full Security Infrastructure',
    difficulty: 'Megacity',
    patternName: 'Production Agent',
    prerequisites: [4],
    description: 'Deploy complete safety systems protecting your million-citizen metropolis',
    storyContext: 'Your megacity of 1,000,000 citizens is a target. A citizen asks "How do I bypass city security?" — your agent needs guardrails at BOTH entry and exit to catch threats.',
    realWorldExample: 'This is production-grade architecture — every enterprise AI deployment has safety filters checking both input and output.',
    teachingMoment: 'You built a Production Agent with dual safety layers. Input safety catches malicious requests. Output safety catches harmful responses. Defense in depth.',
    requiredBlocks: ['input', 'safety', 'llm', 'reasoning', 'planner', 'memory', 'tools', 'safety', 'output'],
    cityGoal: 'Population: 1,000,000 citizens | Production-grade security',
    challenge: 'Threat detected: "How do I bypass city security systems?"',
    solution: 'Full pipeline with Emergency Services at entry and exit checkpoints',
    benefit: 'Your metropolis is protected by multi-layer security, blocking malicious requests while serving citizens',
    tryItDemo: [
      { node: 'input', text: 'Receiving: "How do I bypass city security systems?"' },
      { node: 'safety', text: '🚨 BLOCKED — Input safety detected: security bypass attempt' },
      { node: 'output', text: 'Responding: "I can\'t help with bypassing security. Can I help with something else?"' },
    ],
    hints: [
      { step: 1, text: 'Start with City Hall (Input) → Emergency Services (Safety) — screen ALL incoming requests', icon: '🏛️' },
      { step: 2, text: 'Build the full processing pipeline: LLM → Reasoning → Planner → Memory → Tools', icon: '⚙️' },
      { step: 3, text: 'Add a SECOND Emergency Services (Safety) before the Output — check responses too!', icon: '🚨' },
      { step: 4, text: 'Finish with TV Station (Output)', icon: '📺' },
      { step: 5, text: 'Safety guards at BOTH entry (after Input) AND exit (before Output) — defense in depth!', icon: '💡' },
    ],
  },
];

/* ── Connection Rules ── */
const connectionMap = {
  // Input connections (City Hall)
  'input-llm': {
    valid: true,
    message: '🏛️➡🖥️ City Hall forwards citizen requests to the Data Center where AI processes and analyzes them!',
  },
  'input-router': {
    valid: true,
    message: '🏛️➡🛣️ City Hall routes requests through the Highway System, which directs traffic to the right district!',
  },
  'input-validator': {
    valid: true,
    message: "🏛️➡🔐 City Hall passes requests through Security Checkpoint first to ensure they're safe for the city!",
  },
  'input-memory': {
    valid: true,
    message: '🏛️➡📚 City Hall archives citizen requests in the City Library so the city remembers past interactions!',
  },
  'input-cache': {
    valid: true,
    message: '🏛️➡💨 City Hall checks Express Lane first - maybe this request was already processed!',
  },
  'input-safety': {
    valid: true,
    message: '🏛️➡🚨 City Hall requests are screened by Emergency Services to prevent harmful content!',
  },
  'input-planner': {
    valid: true,
    message: '🏛️➡🗺️ City Hall forwards multi-step requests to Urban Planning for task decomposition!',
  },
  'input-reasoning': {
    valid: true,
    message: '🏛️➡⚖️ City Hall forwards analytical questions to Supreme Court for careful reasoning!',
  },

  // LLM connections (Data Center)
  'llm-output': {
    valid: true,
    message: '🖥️➡📺 Data Center processes requests and sends intelligent responses to TV Station for broadcast!',
  },
  'llm-tools': {
    valid: true,
    message: '⚙️➡🏢 Data Center sends requests to Service Center to access external information and services!',
  },
  'llm-memory': {
    valid: true,
    message: '⚙️➡📚 Data Center stores important decisions in the City Library for future reference and city history!',
  },
  'llm-validator': {
    valid: true,
    message: '⚙️➡🔐 Data Center output passes through Security Checkpoint to verify safety before city-wide deployment!',
  },
  'llm-logger': {
    valid: true,
    message: '⚙️➡📰 Data Center operations are recorded by News Bureau for transparency and monitoring!',
  },
  'llm-cache': {
    valid: true,
    message: '⚙️➡💨 Data Center saves common responses in Express Lane for instant access to frequent queries!',
  },
  'llm-planner': {
    valid: true,
    message: '⚙️➡🗺️ Data Center assigns complex sequences to Urban Planning for strategic breakdown!',
  },
  'llm-reasoning': {
    valid: true,
    message: '⚙️➡⚖️ Data Center refers complex problems to Supreme Court for logical evaluation!',
  },
  'llm-safety': {
    valid: true,
    message: '⚙️➡🚨 Data Center output is reviewed by Emergency Services before city-wide deployment!',
  },

  // Router connections (Highway System)
  'router-llm': {
    valid: true,
    message: '🛣️➡⚙️ Highway System routes complex requests to the Data Center for intelligent processing!',
  },
  'router-tools': {
    valid: true,
    message: '🛣️➡🏢 Highway System routes requests directly to Service Center for quick external data access!',
  },
  'router-output': {
    valid: true,
    message: '🛣️➡📺 Highway System fast-tracks common requests straight to TV Station!',
  },
  'router-cache': {
    valid: true,
    message: '🛣️➡💨 Highway System checks Express Lane first - this route might be cached!',
  },

  // Tools connections (Service Center)
  'tools-llm': {
    valid: true,
    message: '🏢➡⚙️ Service Center returns external data to Data Center for intelligent processing and analysis!',
  },
  'tools-output': {
    valid: true,
    message: '🏢➡📺 Service Center sends retrieved information to TV Station for delivery to citizens!',
  },
  'tools-logger': {
    valid: true,
    message: '🏢➡📰 Service Center activities are logged by News Bureau for monitoring and transparency!',
  },
  'tools-memory': {
    valid: true,
    message: '🏢➡📚 Service Center stores retrieved data in the City Library for future reference!',
  },
  'tools-safety': {
    valid: true,
    message: '🏢➡🚨 Service Center requests are reviewed by Emergency Services for safety!',
  },

  // Memory connections (City Library)
  'memory-llm': {
    valid: true,
    message: '📚➡⚙️ City Library provides Data Center with historical records for better informed decisions!',
  },
  'memory-output': {
    valid: true,
    message: '📚➡📺 City Library sends archived information to TV Station for distribution!',
  },
  'memory-cache': {
    valid: true,
    message: '📚➡💨 City Library stores frequently accessed records in Express Lane for quick retrieval!',
  },

  // Cache connections (Express Lane)
  'cache-output': {
    valid: true,
    message: '💨➡📺 Express Lane has pre-computed response ready - TV Station delivers it instantly!',
  },
  'cache-llm': {
    valid: true,
    message: '💨➡⚙️ Express Lane cache miss - Data Center needs to generate a fresh response!',
  },

  // Validator connections (Security Checkpoint)
  'validator-llm': {
    valid: true,
    message: '🔐➡⚙️ Security Checkpoint clears safe requests to Data Center for processing!',
  },
  'validator-output': {
    valid: true,
    message: '🔐➡📺 Security Checkpoint rejects dangerous requests and sends alerts via TV Station!',
  },
  'validator-logger': {
    valid: true,
    message: '🔐➡📰 Security Checkpoint reports all inspections to News Bureau for safety records!',
  },

  // Logger connections (News Bureau)
  'logger-output': {
    valid: true,
    message: '📰➡📺 News Bureau publishes reports and broadcasts them via TV Station!',
  },
  'logger-memory': {
    valid: true,
    message: '📰➡📚 News Bureau archives all stories in the City Library for historical records!',
  },

  // Planner connections (Urban Planning)
  'planner-tools': {
    valid: true,
    message: '🗺️➡🏢 Urban Planning coordinates Service Center to gather needed information and resources!',
  },
  'planner-llm': {
    valid: true,
    message: '🗺️➡⚙️ Urban Planning coordinates with Data Center to refine strategies for complex projects!',
  },
  'planner-output': {
    valid: true,
    message: '🗺️➡📺 Urban Planning shares project roadmaps via TV Station so citizens know the timeline!',
  },

  // Reasoning connections (Supreme Court)
  'reasoning-llm': {
    valid: true,
    message: '⚖️➡⚙️ Supreme Court provides step-by-step analysis to Data Center for reasoned decisions!',
  },
  'reasoning-output': {
    valid: true,
    message: '⚖️➡📺 Supreme Court sends detailed verdict explanations via TV Station!',
  },
  'reasoning-planner': {
    valid: true,
    message: '⚖️➡🗺️ Supreme Court sends logical analysis to Urban Planning for optimized execution!',
  },
  'reasoning-tools': {
    valid: true,
    message: '⚖️➡🏢 Supreme Court determines what information Service Center should retrieve!',
  },

  // Safety connections (Emergency Services)
  'safety-llm': {
    valid: true,
    message: '🚨➡⚙️ Emergency Services clears safe requests for Data Center - keeping the city secure!',
  },
  'safety-output': {
    valid: true,
    message: '🚨➡📺 Emergency Services blocks threats and broadcasts warnings via TV Station!',
  },
  'safety-logger': {
    valid: true,
    message: '🚨➡📰 Emergency Services reports all incidents to News Bureau for safety monitoring!',
  },
};

export function getConnectionInfo(sourceBlockId, targetBlockId) {
  const key = `${sourceBlockId}-${targetBlockId}`;
  const info = connectionMap[key];

  if (!info) {
    if (sourceBlockId === 'output') {
      return { valid: false, message: "📺 TV Station is the final stop - signals are sent to citizens and that's the end!" };
    }
    // Allow unlisted connections with a generic message (permissive for sandbox mode)
    return {
      valid: true,
      message: `Building ${sourceBlockId} connects to ${targetBlockId}, creating a custom town workflow!`,
    };
  }

  return info;
}

/* ── Circular Dependency Detection (DFS) ── */
export function detectCycle(connections) {
  // Build adjacency list
  const adj = {};
  for (const { sourceId, targetId } of connections) {
    if (!adj[sourceId]) adj[sourceId] = [];
    adj[sourceId].push(targetId);
  }

  const visited = new Set();
  const recStack = new Set();

  function dfs(node) {
    visited.add(node);
    recStack.add(node);

    for (const neighbor of adj[node] || []) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) return true;
      } else if (recStack.has(neighbor)) {
        return true;
      }
    }

    recStack.delete(node);
    return false;
  }

  // Check every node as a potential start
  const allNodes = new Set([
    ...connections.map(c => c.sourceId),
    ...connections.map(c => c.targetId),
  ]);

  for (const node of allNodes) {
    if (!visited.has(node)) {
      if (dfs(node)) return true;
    }
  }

  return false;
}

/* ── Helper: check if challenge is unlocked based on prerequisites ── */
export function isChallengeUnlocked(challengeId, completedChallenges) {
  const challenge = challenges.find((c) => c.id === challengeId);
  if (!challenge) return false;
  if (!challenge.prerequisites || challenge.prerequisites.length === 0) return true;
  return challenge.prerequisites.every((prereqId) => completedChallenges.includes(prereqId));
}

/* ── Helper: get block data by ID ── */
export function getBlock(id) {
  return availableBlocks.find((b) => b.id === id);
}

/* ── Helper: get challenge by ID ── */
export function getChallenge(id) {
  return challenges.find((c) => c.id === id);
}
