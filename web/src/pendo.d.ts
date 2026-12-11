// Types for the parts of the Pendo agent (window.pendo) this app uses.
type PendoAgentEventType = "prompt" | "agent_response" | "user_reaction";

interface PendoAgentMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

interface Window {
  pendo?: {
    trackAgent?: (eventType: PendoAgentEventType, metadata: PendoAgentMetadata) => void;
  };
}
