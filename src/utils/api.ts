import { projectId, publicAnonKey } from './supabase/info';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-cdb59a24`;

export const api = {
  // Conversation endpoints
  async saveMessage(conversationId: string, message: any) {
    const response = await fetch(`${BASE_URL}/conversations/${conversationId}/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify(message)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to save message: ${error.details || error.error}`);
    }

    return response.json();
  },

  async getMessages(conversationId: string) {
    const response = await fetch(`${BASE_URL}/conversations/${conversationId}/messages`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`
      }
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to fetch messages: ${error.details || error.error}`);
    }

    return response.json();
  },

  async saveConversationState(conversationId: string, state: any) {
    const response = await fetch(`${BASE_URL}/conversations/${conversationId}/state`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify(state)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to save state: ${error.details || error.error}`);
    }

    return response.json();
  },

  async getConversationState(conversationId: string) {
    const response = await fetch(`${BASE_URL}/conversations/${conversationId}/state`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`
      }
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to fetch state: ${error.details || error.error}`);
    }

    return response.json();
  },

  async getConversations() {
    const response = await fetch(`${BASE_URL}/conversations`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`
      }
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to fetch conversations: ${error.details || error.error}`);
    }

    return response.json();
  },

  // Loan application endpoints
  async saveLoanApplication(application: any) {
    const response = await fetch(`${BASE_URL}/loan-applications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify(application)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to save loan application: ${error.details || error.error}`);
    }

    return response.json();
  },

  async getLoanApplication(applicationId: string) {
    const response = await fetch(`${BASE_URL}/loan-applications/${applicationId}`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`
      }
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to fetch loan application: ${error.details || error.error}`);
    }

    return response.json();
  },

  // Customer registration endpoints
  async registerCustomer(customerData: { name: string; phone: string; email: string; address: string }) {
    const response = await fetch(`${BASE_URL}/register-customer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify(customerData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to register customer: ${error.details || error.error}`);
    }

    return response.json();
  },

  async getCustomerByPhone(phone: string) {
    const response = await fetch(`${BASE_URL}/customer/${encodeURIComponent(phone)}`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`
      }
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to fetch customer: ${error.details || error.error}`);
    }

    return response.json();
  },

  // File upload endpoint
  async uploadSalarySlip(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${BASE_URL}/upload-salary-slip`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: formData
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to upload salary slip: ${error.details || error.error}`);
    }

    return response.json();
  },

  // Notification endpoints
  async sendEmail(to: string, subject: string, body: string, attachmentUrl?: string) {
    const response = await fetch(`${BASE_URL}/send-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify({ to, subject, body, attachmentUrl })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to send email: ${error.details || error.error}`);
    }

    return response.json();
  },

  async sendSMS(to: string, message: string) {
    const response = await fetch(`${BASE_URL}/send-sms`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify({ to, message })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to send SMS: ${error.details || error.error}`);
    }

    return response.json();
  },

  // E-signature endpoints
  async createESignature(documentName: string, documentContent: string, customerEmail: string, customerName: string) {
    const response = await fetch(`${BASE_URL}/create-esignature`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify({ documentName, documentContent, customerEmail, customerName })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to create e-signature: ${error.details || error.error}`);
    }

    return response.json();
  },

  async getESignatureStatus(signatureId: string) {
    const response = await fetch(`${BASE_URL}/esignature/${signatureId}`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`
      }
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to fetch e-signature status: ${error.details || error.error}`);
    }

    return response.json();
  },

  async signDocument(signatureId: string, signature: string) {
    const response = await fetch(`${BASE_URL}/esignature/${signatureId}/sign`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify({ signature })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to sign document: ${error.details || error.error}`);
    }

    return response.json();
  }
};