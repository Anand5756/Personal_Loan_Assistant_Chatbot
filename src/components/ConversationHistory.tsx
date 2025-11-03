import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { api } from '../utils/api';
import { MessageSquare, Clock, CheckCircle2, XCircle, Loader2 } from 'lucide-react';

interface ConversationHistoryProps {
  open: boolean;
  onClose: () => void;
  onLoadConversation: (conversationId: string) => void;
}

export function ConversationHistory({ open, onClose, onLoadConversation }: ConversationHistoryProps) {
  const [conversations, setConversations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      loadConversations();
    }
  }, [open]);

  const loadConversations = async () => {
    setLoading(true);
    try {
      const { conversations: convList } = await api.getConversations();
      setConversations(convList);
    } catch (error) {
      console.error('Error loading conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (stage: string) => {
    if (stage === 'complete') {
      return <CheckCircle2 className="w-4 h-4 text-green-600" />;
    } else if (stage === 'rejected') {
      return <XCircle className="w-4 h-4 text-red-600" />;
    }
    return <Clock className="w-4 h-4 text-yellow-600" />;
  };

  const getStatusText = (stage: string) => {
    switch (stage) {
      case 'complete':
        return 'Loan Approved';
      case 'rejected':
        return 'Loan Rejected';
      case 'sanction':
        return 'Awaiting Sanction';
      case 'underwriting':
        return 'Under Review';
      case 'verification':
        return 'Verifying KYC';
      case 'sales':
        return 'In Discussion';
      default:
        return 'In Progress';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Previous Conversations
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
              <span className="ml-2 text-gray-600">Loading conversations...</span>
            </div>
          ) : conversations.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-2 text-gray-400" />
              <p>No previous conversations found</p>
            </div>
          ) : (
            conversations.map((conv) => (
              <div
                key={conv.id}
                className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => {
                  onLoadConversation(conv.id);
                  onClose();
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getStatusIcon(conv.state?.stage)}
                      <span className="text-sm text-gray-600">
                        {getStatusText(conv.state?.stage)}
                      </span>
                    </div>
                    
                    {conv.state?.customer && (
                      <p className="mb-1">
                        <strong>{conv.state.customer.name}</strong>
                      </p>
                    )}
                    
                    {conv.state?.loanApplication && (
                      <p className="text-sm text-gray-600">
                        Loan: ₹{conv.state.loanApplication.loanAmount.toLocaleString('en-IN')} 
                        {conv.state.loanApplication.tenure > 0 && ` for ${conv.state.loanApplication.tenure} months`}
                      </p>
                    )}
                    
                    {conv.lastMessage && (
                      <p className="text-xs text-gray-400 mt-2 line-clamp-2">
                        {conv.lastMessage.content}
                      </p>
                    )}
                  </div>
                  
                  <div className="text-right text-xs text-gray-400">
                    {conv.messageCount} messages
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex justify-end">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
