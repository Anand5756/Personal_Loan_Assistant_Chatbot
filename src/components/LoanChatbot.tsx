import { useState, useRef, useEffect } from 'react';
import { Message, ConversationState, Customer, LoanApplication } from '../types/loan';
import { ChatMessage } from './ChatMessage';
import { QuickActions } from './QuickActions';
import { ESignatureModal } from './ESignatureModal';
import { NotificationPanel } from './NotificationPanel';
import { ConversationHistory } from './ConversationHistory';
import { RegistrationForm } from './RegistrationForm';
import { fetchCustomerByPhone, fetchCreditScore, verifyKYC } from '../data/mockCustomers';
import { calculateEMI, getInterestRate, validateLoanEligibility, validateWithSalarySlip } from '../utils/loanCalculations';
import { generateSanctionLetter, downloadSanctionLetter } from '../utils/sanctionLetterGenerator';
import { api } from '../utils/api';
import { Send, RefreshCw, History, Bell } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

interface Notification {
  type: 'email' | 'sms';
  message: string;
  timestamp: Date;
  status: 'sent' | 'pending';
}

export function LoanChatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [conversationState, setConversationState] = useState<ConversationState>({
    stage: 'greeting',
    customer: null,
    loanApplication: null,
    verificationComplete: false,
    underwritingComplete: false,
    requiresSalarySlip: false,
    salarySlipUploaded: false,
  });
  const [quickActions, setQuickActions] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [conversationId, setConversationId] = useState<string>(`conv-${Date.now()}`);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showESignModal, setShowESignModal] = useState(false);
  const [eSignatureId, setESignatureId] = useState<string | null>(null);
  const [sanctionLetterContent, setSanctionLetterContent] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [pendingPhone, setPendingPhone] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Initialize conversation
    addMessage({
      role: 'agent',
      content: "Hello! 👋 I'm your personal loan assistant. I'm here to help you get the best loan offer tailored to your needs.\n\nTo get started, could you please provide your registered mobile number?",
      agentType: 'master'
    });
    setQuickActions([]);
  }, []);

  // Save messages and state to backend whenever they change
  useEffect(() => {
    if (messages.length > 1) { // Don't save the initial greeting
      saveConversationData();
    }
  }, [messages, conversationState]);

  const saveConversationData = async () => {
    try {
      // Save the latest message
      if (messages.length > 0) {
        await api.saveMessage(conversationId, messages[messages.length - 1]);
      }
      
      // Save conversation state
      await api.saveConversationState(conversationId, conversationState);

      // Save loan application if it exists
      if (conversationState.loanApplication) {
        await api.saveLoanApplication(conversationState.loanApplication);
      }
    } catch (error) {
      console.error('Error saving conversation data:', error);
    }
  };

  const loadConversation = async (convId: string) => {
    try {
      // Load messages
      const { messages: loadedMessages } = await api.getMessages(convId);
      if (loadedMessages && loadedMessages.length > 0) {
        setMessages(loadedMessages.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp)
        })));
      }

      // Load state
      const { state: loadedState } = await api.getConversationState(convId);
      if (loadedState) {
        setConversationState(loadedState);
      }

      setConversationId(convId);
    } catch (error) {
      console.error('Error loading conversation:', error);
    }
  };

  const addMessage = (message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const addNotification = (type: 'email' | 'sms', message: string) => {
    const notification: Notification = {
      type,
      message,
      timestamp: new Date(),
      status: 'sent'
    };
    setNotifications(prev => [...prev, notification]);
  };

  const handleUserMessage = async (content: string) => {
    addMessage({ role: 'user', content });
    setInputValue('');
    setIsProcessing(true);
    setQuickActions([]);

    await new Promise(resolve => setTimeout(resolve, 1000));

    await processUserInput(content);
    setIsProcessing(false);
  };

  const processUserInput = async (input: string) => {
    const { stage } = conversationState;

    switch (stage) {
      case 'greeting':
        await handlePhoneInput(input);
        break;
      
      case 'needs-assessment':
        await handleNeedsAssessment(input);
        break;
      
      case 'sales':
        await handleSalesNegotiation(input);
        break;
      
      case 'verification':
        await handleVerification(input);
        break;
      
      case 'underwriting':
        await handleUnderwriting(input);
        break;
      
      default:
        addMessage({
          role: 'agent',
          content: "I'm not sure how to help with that. Could you please clarify?",
          agentType: 'master'
        });
    }
  };

  const handlePhoneInput = async (phone: string) => {
    const customer = fetchCustomerByPhone(phone);
    
    if (customer) {
      setConversationState(prev => ({
        ...prev,
        customer,
        stage: 'needs-assessment'
      }));

      addMessage({
        role: 'agent',
        content: `Great! I found your profile, ${customer.name}. 🎉\n\nI can see you have a pre-approved personal loan offer of up to ₹${customer.preApprovedLimit.toLocaleString('en-IN')}!\n\nMay I ask, what brings you here today? Are you looking for funds for a specific purpose?`,
        agentType: 'master'
      });

      setQuickActions([
        'Home renovation',
        'Medical emergency',
        'Wedding expenses',
        'Debt consolidation',
        'Business needs',
        'Personal use'
      ]);
    } else {
      addMessage({
        role: 'agent',
        content: "I couldn't find your profile with that number. Please make sure you're entering the registered mobile number, or contact our support team to register.",
        agentType: 'master'
      });
      setPendingPhone(phone);
      setShowRegistrationForm(true);
    }
  };

  const handleNeedsAssessment = async (input: string) => {
    const { customer } = conversationState;
    
    addMessage({
      role: 'agent',
      content: `I understand, ${input.toLowerCase()} is certainly important. Let me help you with that.\n\nBased on your profile, you're eligible for a loan of up to ₹${customer!.preApprovedLimit.toLocaleString('en-IN')}.\n\nHow much would you like to borrow?`,
      agentType: 'master'
    });

    setConversationState(prev => ({ ...prev, stage: 'sales' }));
    setQuickActions([
      `₹${(customer!.preApprovedLimit * 0.5).toLocaleString('en-IN')}`,
      `₹${(customer!.preApprovedLimit * 0.75).toLocaleString('en-IN')}`,
      `₹${customer!.preApprovedLimit.toLocaleString('en-IN')}`
    ]);
  };

  const handleSalesNegotiation = async (input: string) => {
    const { customer } = conversationState;
    const amount = parseInt(input.replace(/[₹,]/g, ''));

    if (isNaN(amount)) {
      addMessage({
        role: 'agent',
        content: "Please enter a valid loan amount (e.g., 500000 or ₹5,00,000)",
        agentType: 'sales'
      });
      return;
    }

    addMessage({
      role: 'system',
      content: '🔄 Transferring to Sales Agent...'
    });

    await new Promise(resolve => setTimeout(resolve, 800));

    const interestRate = getInterestRate(customer!.creditScore);
    
    addMessage({
      role: 'agent',
      content: `Perfect! You're requesting ₹${amount.toLocaleString('en-IN')}.\n\nBased on your excellent credit score of ${customer!.creditScore}, I can offer you an interest rate of ${interestRate}% per annum.\n\nWhat tenure would you prefer for this loan?`,
      agentType: 'sales'
    });

    setConversationState(prev => ({
      ...prev,
      loanApplication: {
        customerId: customer!.id,
        loanAmount: amount,
        tenure: 0,
        interestRate,
        emi: 0,
        status: 'pending'
      }
    }));

    setQuickActions(['12 months', '24 months', '36 months', '48 months', '60 months']);
  };

  const handleTenureSelection = async (input: string) => {
    const { customer, loanApplication } = conversationState;
    const tenure = parseInt(input);

    if (isNaN(tenure)) {
      addMessage({
        role: 'agent',
        content: "Please select a valid tenure.",
        agentType: 'sales'
      });
      return;
    }

    const emi = calculateEMI(loanApplication!.loanAmount, loanApplication!.interestRate, tenure);
    const updatedLoan = { ...loanApplication!, tenure, emi };

    setConversationState(prev => ({
      ...prev,
      loanApplication: updatedLoan,
      stage: 'verification'
    }));

    addMessage({
      role: 'agent',
      content: `Excellent choice! Here's your loan summary:\n\n💰 Loan Amount: ₹${updatedLoan.loanAmount.toLocaleString('en-IN')}\n📅 Tenure: ${tenure} months\n📊 Interest Rate: ${updatedLoan.interestRate}%\n💳 Monthly EMI: ₹${emi.toLocaleString('en-IN')}\n\nLet me now verify your details to proceed.`,
      agentType: 'sales'
    });

    await new Promise(resolve => setTimeout(resolve, 1000));

    addMessage({
      role: 'system',
      content: '🔄 Transferring to Verification Agent...'
    });

    await new Promise(resolve => setTimeout(resolve, 800));

    addMessage({
      role: 'agent',
      content: `Hi ${customer!.name}, I need to verify your KYC details.\n\nI have the following information on file:\n📱 Phone: ${customer!.phone}\n📍 Address: ${customer!.address}\n\nIs this information correct?`,
      agentType: 'verification'
    });

    setQuickActions(['Yes, proceed', 'No, update details']);
  };

  const handleVerification = async (input: string) => {
    const { customer } = conversationState;

    if (input.toLowerCase().includes('yes') || input.toLowerCase().includes('proceed')) {
      const verified = verifyKYC(customer!.id, customer!.phone, customer!.address);

      if (verified) {
        setConversationState(prev => ({
          ...prev,
          verificationComplete: true,
          stage: 'underwriting'
        }));

        addMessage({
          role: 'agent',
          content: '✅ KYC verification successful!\n\nProceeding to credit assessment...',
          agentType: 'verification'
        });

        await new Promise(resolve => setTimeout(resolve, 1000));

        addMessage({
          role: 'system',
          content: '🔄 Transferring to Underwriting Agent...'
        });

        await new Promise(resolve => setTimeout(resolve, 1200));

        await performUnderwriting();
      }
    } else {
      addMessage({
        role: 'agent',
        content: 'Please contact our support team to update your KYC details before proceeding.',
        agentType: 'verification'
      });
    }
  };

  const performUnderwriting = async () => {
    const { customer, loanApplication } = conversationState;

    addMessage({
      role: 'agent',
      content: '🔍 Fetching your credit score from the credit bureau...',
      agentType: 'underwriting'
    });

    await new Promise(resolve => setTimeout(resolve, 1500));

    const creditScore = fetchCreditScore(customer!.id);

    addMessage({
      role: 'agent',
      content: `Credit Score Retrieved: ${creditScore}\n\nEvaluating loan eligibility...`,
      agentType: 'underwriting'
    });

    await new Promise(resolve => setTimeout(resolve, 1000));

    const eligibility = validateLoanEligibility(
      loanApplication!.loanAmount,
      customer!.preApprovedLimit,
      creditScore,
      customer!.salary
    );

    if (!eligibility.approved && !eligibility.requiresSalarySlip) {
      setConversationState(prev => ({
        ...prev,
        stage: 'rejected',
        loanApplication: { ...loanApplication!, status: 'rejected', rejectionReason: eligibility.reason }
      }));

      addMessage({
        role: 'agent',
        content: `❌ Unfortunately, your loan application cannot be approved at this time.\n\nReason: ${eligibility.reason}\n\nYou may reapply after improving your credit profile.`,
        agentType: 'underwriting'
      });

      setQuickActions(['Start New Application']);
    } else if (eligibility.requiresSalarySlip) {
      setConversationState(prev => ({
        ...prev,
        requiresSalarySlip: true
      }));

      addMessage({
        role: 'agent',
        content: `Your requested amount (₹${loanApplication!.loanAmount.toLocaleString('en-IN')}) exceeds your pre-approved limit.\n\nTo proceed, please upload your latest salary slip for verification.`,
        agentType: 'underwriting'
      });

      setQuickActions(['Upload Salary Slip']);
    } else {
      await approveLoan();
    }
  };

  const handleUnderwriting = async (input: string) => {
    const { customer, loanApplication } = conversationState;

    if (!conversationState.salarySlipUploaded) {
      addMessage({
        role: 'agent',
        content: 'Please upload your salary slip first.',
        agentType: 'underwriting'
      });
      return;
    }

    addMessage({
      role: 'agent',
      content: '📄 Analyzing salary slip...',
      agentType: 'underwriting'
    });

    await new Promise(resolve => setTimeout(resolve, 1500));

    const validation = validateWithSalarySlip(loanApplication!.emi, customer!.salary!);

    if (validation.approved) {
      await approveLoan();
    } else {
      setConversationState(prev => ({
        ...prev,
        stage: 'rejected',
        loanApplication: { ...loanApplication!, status: 'rejected', rejectionReason: validation.reason }
      }));

      addMessage({
        role: 'agent',
        content: `❌ Unfortunately, your loan application cannot be approved.\n\nReason: ${validation.reason}\n\nPlease consider applying for a lower amount.`,
        agentType: 'underwriting'
      });

      setQuickActions(['Start New Application']);
    }
  };

  const approveLoan = async () => {
    const { customer, loanApplication } = conversationState;

    setConversationState(prev => ({
      ...prev,
      underwritingComplete: true,
      loanApplication: { ...loanApplication!, status: 'approved' },
      stage: 'sanction'
    }));

    addMessage({
      role: 'agent',
      content: '✅ Congratulations! Your loan has been approved! 🎉',
      agentType: 'underwriting'
    });

    await new Promise(resolve => setTimeout(resolve, 800));

    addMessage({
      role: 'system',
      content: '🔄 Transferring to Sanction Letter Generator...'
    });

    await new Promise(resolve => setTimeout(resolve, 1000));

    const sanctionLetter = generateSanctionLetter(customer!, loanApplication!);
    setSanctionLetterContent(sanctionLetter);

    addMessage({
      role: 'agent',
      content: `📄 Your loan sanction letter has been generated!\n\nLoan Amount: ₹${loanApplication!.loanAmount.toLocaleString('en-IN')}\nTenure: ${loanApplication!.tenure} months\nEMI: ₹${loanApplication!.emi.toLocaleString('en-IN')}\n\nYou can download your sanction letter or sign it electronically. We'll also send you email and SMS notifications.`,
      agentType: 'sanction'
    });

    // Send notifications
    await sendNotifications();

    // Create e-signature request
    try {
      const { signatureId, signatureUrl } = await api.createESignature(
        'Loan Sanction Letter',
        sanctionLetter,
        customer!.email,
        customer!.name
      );
      setESignatureId(signatureId);

      addMessage({
        role: 'agent',
        content: `📝 E-signature link created. You can sign the document electronically or download it for manual signing.`,
        agentType: 'sanction'
      });
    } catch (error) {
      console.error('Error creating e-signature:', error);
    }

    setConversationState(prev => ({ ...prev, stage: 'complete' }));
    setQuickActions(['Download Sanction Letter', 'Sign Electronically', 'Start New Application']);
  };

  const sendNotifications = async () => {
    const { customer, loanApplication } = conversationState;

    try {
      // Send email notification
      await api.sendEmail(
        customer!.email,
        'Loan Approved - NBFC Finance',
        `Dear ${customer!.name},\n\nCongratulations! Your personal loan of ₹${loanApplication!.loanAmount.toLocaleString('en-IN')} has been approved.\n\nPlease review and sign your sanction letter to complete the process.\n\nBest regards,\nNBFC Finance Team`,
        undefined
      );

      addNotification('email', `Email sent to ${customer!.email}`);

      // Send SMS notification
      await api.sendSMS(
        customer!.phone,
        `Dear ${customer!.name}, your loan of Rs.${loanApplication!.loanAmount.toLocaleString('en-IN')} is approved! Check your email for details. -NBFC Finance`
      );

      addNotification('sms', `SMS sent to ${customer!.phone}`);

      setShowNotifications(true);
    } catch (error) {
      console.error('Error sending notifications:', error);
    }
  };

  const handleQuickAction = (action: string) => {
    const { stage, customer, loanApplication } = conversationState;

    if (action === 'Download Sanction Letter') {
      const letter = generateSanctionLetter(customer!, loanApplication!);
      downloadSanctionLetter(letter, customer!.name);
      addMessage({
        role: 'system',
        content: '✅ Sanction letter downloaded successfully!'
      });
      return;
    }

    if (action === 'Sign Electronically') {
      setShowESignModal(true);
      return;
    }

    if (action === 'Start New Application') {
      window.location.reload();
      return;
    }

    if (action === 'Upload Salary Slip') {
      fileInputRef.current?.click();
      return;
    }

    if (stage === 'sales' && action.includes('months')) {
      handleTenureSelection(action.replace(/\D/g, ''));
      return;
    }

    handleUserMessage(action);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    addMessage({
      role: 'user',
      content: `📎 Uploading: ${file.name}`
    });

    setIsProcessing(true);

    try {
      // Upload to backend
      const { success, fileName, signedUrl } = await api.uploadSalarySlip(file);

      if (success) {
        setConversationState(prev => ({
          ...prev,
          salarySlipUploaded: true
        }));

        addMessage({
          role: 'agent',
          content: `✅ Salary slip "${fileName}" uploaded and verified!\n\nProceeding with final eligibility check...`,
          agentType: 'underwriting'
        });

        await new Promise(resolve => setTimeout(resolve, 500));
        handleUnderwriting('verify');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      addMessage({
        role: 'agent',
        content: '❌ Failed to upload salary slip. Please try again.',
        agentType: 'underwriting'
      });
    } finally {
      setIsProcessing(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleESignatureComplete = async (signature: string) => {
    if (!eSignatureId) return;

    try {
      await api.signDocument(eSignatureId, signature);

      addMessage({
        role: 'agent',
        content: '✅ Document signed electronically! A copy has been sent to your email.',
        agentType: 'sanction'
      });

      // Send confirmation email
      const { customer } = conversationState;
      await api.sendEmail(
        customer!.email,
        'Loan Agreement Signed - NBFC Finance',
        `Dear ${customer!.name},\n\nYour loan sanction letter has been electronically signed.\n\nThe loan disbursal process will begin shortly.\n\nBest regards,\nNBFC Finance Team`,
        undefined
      );

      addNotification('email', `Signed document sent to ${customer!.email}`);
    } catch (error) {
      console.error('Error completing e-signature:', error);
      addMessage({
        role: 'agent',
        content: '❌ Failed to complete signature. Please try again.',
        agentType: 'sanction'
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isProcessing) {
      handleUserMessage(inputValue);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-blue-600">NBFC Finance - Personal Loan Assistant</h1>
            <p className="text-sm text-gray-500">Powered by Agentic AI • Session persisted</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowHistory(true)}
            >
              <History className="w-4 h-4 mr-2" />
              History
            </Button>
            {notifications.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative"
              >
                <Bell className="w-4 h-4 mr-2" />
                Notifications
                <Badge className="ml-2 px-1.5 py-0.5 text-xs">{notifications.length}</Badge>
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.reload()}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              New Chat
            </Button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {/* Notifications Panel */}
          {showNotifications && notifications.length > 0 && (
            <NotificationPanel notifications={notifications} />
          )}

          {messages.map(message => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {isProcessing && (
            <div className="flex gap-3 mb-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              </div>
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-2">
                <p className="text-gray-500">Thinking...</p>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Quick Actions and Input */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <QuickActions 
            actions={quickActions} 
            onActionClick={handleQuickAction}
            disabled={isProcessing}
          />
          
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              disabled={isProcessing}
              className="flex-1"
            />
            <Button type="submit" disabled={isProcessing || !inputValue.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </form>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      </div>

      {/* E-Signature Modal */}
      <ESignatureModal
        open={showESignModal}
        onClose={() => setShowESignModal(false)}
        documentName="Loan Sanction Letter"
        documentPreview={sanctionLetterContent}
        onSign={handleESignatureComplete}
      />

      {/* Conversation History */}
      <ConversationHistory
        open={showHistory}
        onClose={() => setShowHistory(false)}
        onLoadConversation={loadConversation}
      />

      {/* Registration Form */}
      <RegistrationForm
        open={showRegistrationForm}
        onClose={() => setShowRegistrationForm(false)}
        phone={pendingPhone}
        onRegister={async (customerData) => {
          try {
            // Register customer via API
            const { success, customer } = await api.registerCustomer(customerData);

            if (success && customer) {
              setShowRegistrationForm(false);
              
              addMessage({
                role: 'system',
                content: '✅ Registration successful! Welcome to NBFC Finance!'
              });

              setConversationState(prev => ({
                ...prev,
                customer,
                stage: 'needs-assessment'
              }));

              addMessage({
                role: 'agent',
                content: `Great! Your account has been created, ${customer.name}. 🎉\n\nYou've been pre-approved for a personal loan of up to ₹${customer.preApprovedLimit.toLocaleString('en-IN')}!\n\nMay I ask, what brings you here today? Are you looking for funds for a specific purpose?`,
                agentType: 'master'
              });

              setQuickActions([
                'Home renovation',
                'Medical emergency',
                'Wedding expenses',
                'Debt consolidation',
                'Business needs',
                'Personal use'
              ]);
            }
          } catch (error: any) {
            console.error('Registration error:', error);
            throw error; // Let the form handle the error
          }
        }}
      />
    </div>
  );
}