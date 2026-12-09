import { useState, useMemo } from 'react';
import { Copy, Check, Code2, FileJson, X } from 'lucide-react';

function generatePythonCode(challenge, blocks) {
  const blockNames = challenge.requiredBlocks.filter((b, i, arr) => arr.indexOf(b) === i);
  const imports = new Set();
  const components = [];

  blockNames.forEach((blockId) => {
    switch (blockId) {
      case 'input':
        imports.add('from langchain_core.prompts import ChatPromptTemplate');
        components.push('# Input Handler\nprompt = ChatPromptTemplate.from_messages([\n    ("system", "You are a helpful city assistant."),\n    ("human", "{input}"),\n])');
        break;
      case 'llm':
        imports.add('from langchain_openai import ChatOpenAI');
        components.push('# LLM Core\nllm = ChatOpenAI(model="gpt-4", temperature=0)');
        break;
      case 'memory':
        imports.add('from langchain.memory import ConversationBufferMemory');
        components.push('# Memory System\nmemory = ConversationBufferMemory(return_messages=True)');
        break;
      case 'tools':
        imports.add('from langchain.tools import tool');
        components.push('# Tool Integration\n@tool\ndef search_web(query: str) -> str:\n    """Search the web for information."""\n    return f"Results for: {query}"');
        break;
      case 'planner':
        imports.add('from langchain.agents import AgentExecutor');
        components.push('# Task Planner\nagent = AgentExecutor(\n    agent=llm,\n    tools=[search_web],\n    verbose=True,\n)');
        break;
      case 'reasoning':
        imports.add('from langchain_core.output_parsers import StrOutputParser');
        components.push('# Reasoning Engine\nreasoning_chain = prompt | llm | StrOutputParser()');
        break;
      case 'safety':
        components.push('# Safety Filter\ndef safety_check(text: str) -> bool:\n    blocked_patterns = ["bypass", "hack", "exploit"]\n    return not any(p in text.lower() for p in blocked_patterns)');
        break;
      case 'output':
        components.push('# Output Handler\ndef format_response(result: str) -> dict:\n    return {"response": result, "status": "success"}');
        break;
    }
  });

  const pipeline = blockNames
    .filter((b, i, arr) => arr.indexOf(b) === i)
    .map((b) => {
      const block = blocks.find((bl) => bl.id === b);
      return block ? `#   ${block.icon} ${block.name}` : `#   ${b}`;
    })
    .join('\n');

  return `"""
${challenge.title} — ${challenge.patternName}
Pipeline:
${pipeline}
"""

${[...imports].join('\n')}

${components.join('\n\n')}

# Run the pipeline
if __name__ == "__main__":
    user_input = "${challenge.challenge}"
    result = agent.invoke({"input": user_input})
    print(format_response(result))
`;
}

function generateMCPJson(challenge, blocks) {
  const blockNames = challenge.requiredBlocks.filter((b, i, arr) => arr.indexOf(b) === i);

  const tools = blockNames
    .filter((id) => !['input', 'output'].includes(id))
    .map((blockId) => {
      const block = blocks.find((b) => b.id === blockId);
      return {
        name: blockId,
        description: block?.description || blockId,
        input_schema: {
          type: 'object',
          properties: {
            query: { type: 'string', description: `Input for ${block?.name || blockId}` },
          },
          required: ['query'],
        },
      };
    });

  const config = {
    name: challenge.title.toLowerCase().replace(/\s+/g, '-'),
    version: '1.0.0',
    description: `${challenge.patternName}: ${challenge.description}`,
    tools,
    pipeline: blockNames.map((id) => {
      const block = blocks.find((b) => b.id === id);
      return { step: id, name: block?.name || id };
    }),
  };

  return JSON.stringify(config, null, 2);
}

export default function CodeExportPanel({ challenge, availableBlocks, onClose }) {
  const [tab, setTab] = useState('python');
  const [copied, setCopied] = useState(false);

  const pythonCode = useMemo(() => generatePythonCode(challenge, availableBlocks), [challenge, availableBlocks]);
  const mcpJson = useMemo(() => generateMCPJson(challenge, availableBlocks), [challenge, availableBlocks]);

  const code = tab === 'python' ? pythonCode : mcpJson;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard not available */
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-bold text-card-foreground">Export Code</h3>
          <span className="text-xs text-muted-foreground">— {challenge.patternName}</span>
        </div>
        <button onClick={onClose} className="p-1 rounded hover:bg-muted transition-colors">
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setTab('python')}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-medium transition-all border-b-2 ${
            tab === 'python'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-card-foreground'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          Python (LangChain)
        </button>
        <button
          onClick={() => setTab('mcp')}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-medium transition-all border-b-2 ${
            tab === 'mcp'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-card-foreground'
          }`}
        >
          <FileJson className="w-3.5 h-3.5" />
          JSON (MCP Config)
        </button>
      </div>

      {/* Code */}
      <div className="flex-1 overflow-auto p-4">
        <pre className="text-xs font-mono leading-relaxed text-card-foreground whitespace-pre-wrap break-words">
          {code}
        </pre>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/30">
        <p className="text-xs text-muted-foreground">
          Generated from your {challenge.title} architecture
        </p>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-all"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  );
}
