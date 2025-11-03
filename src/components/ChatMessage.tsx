import { Message } from '../types/loan';
import { Bot, User, CheckCircle2, AlertCircle, FileText, Search, CreditCard } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

const getAgentIcon = (agentType?: string) => {
  switch (agentType) {
    case 'sales':
      return <CreditCard className="w-4 h-4" />;
    case 'verification':
      return <CheckCircle2 className="w-4 h-4" />;
    case 'underwriting':
      return <Search className="w-4 h-4" />;
    case 'sanction':
      return <FileText className="w-4 h-4" />;
    default:
      return <Bot className="w-4 h-4" />;
  }
};

const getAgentLabel = (agentType?: string) => {
  switch (agentType) {
    case 'sales':
      return 'Sales Agent';
    case 'verification':
      return 'Verification Agent';
    case 'underwriting':
      return 'Underwriting Agent';
    case 'sanction':
      return 'Sanction Agent';
    default:
      return 'AI Assistant';
  }
};

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';

  if (isSystem) {
    return (
      <div className="flex justify-center my-4">
        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex gap-3 mb-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
      }`}>
        {isUser ? <User className="w-4 h-4" /> : getAgentIcon(message.agentType)}
      </div>
      
      <div className={`flex flex-col max-w-[70%] ${isUser ? 'items-end' : 'items-start'}`}>
        {!isUser && message.agentType && (
          <span className="text-xs text-gray-500 mb-1">{getAgentLabel(message.agentType)}</span>
        )}
        <div className={`rounded-2xl px-4 py-2 ${
          isUser 
            ? 'bg-blue-600 text-white rounded-br-sm' 
            : 'bg-gray-100 text-gray-900 rounded-bl-sm'
        }`}>
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
        <span className="text-xs text-gray-400 mt-1">
          {message.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
}
