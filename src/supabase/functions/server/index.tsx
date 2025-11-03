import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

app.use('*', cors());
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Middleware to verify access token
const authMiddleware = async (c: any, next: any) => {
  const accessToken = c.req.header('Authorization')?.split(' ')[1];
  if (!accessToken || accessToken === Deno.env.get('SUPABASE_ANON_KEY')) {
    // For demo purposes, allow anonymous access with a demo user ID
    c.set('userId', 'demo-user');
    await next();
    return;
  }

  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (!user?.id) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  c.set('userId', user.id);
  await next();
};

// Create storage bucket on startup
async function initializeStorage() {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketName = 'make-cdb59a24-loan-documents';
    const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
    
    if (!bucketExists) {
      await supabase.storage.createBucket(bucketName, { public: false });
      console.log('Created storage bucket:', bucketName);
    }
  } catch (error) {
    console.error('Error initializing storage:', error);
  }
}

initializeStorage();

// Save conversation message
app.post('/make-server-cdb59a24/conversations/:conversationId/messages', authMiddleware, async (c) => {
  try {
    const userId = c.get('userId');
    const conversationId = c.req.param('conversationId');
    const message = await c.req.json();

    // Get existing messages
    const existingMessages = await kv.get(`conversation:${userId}:${conversationId}:messages`) || [];
    existingMessages.push(message);

    // Save updated messages
    await kv.set(`conversation:${userId}:${conversationId}:messages`, existingMessages);

    return c.json({ success: true, message });
  } catch (error) {
    console.error('Error saving conversation message:', error);
    return c.json({ error: 'Failed to save message', details: error.message }, 500);
  }
});

// Get conversation messages
app.get('/make-server-cdb59a24/conversations/:conversationId/messages', authMiddleware, async (c) => {
  try {
    const userId = c.get('userId');
    const conversationId = c.req.param('conversationId');

    const messages = await kv.get(`conversation:${userId}:${conversationId}:messages`) || [];

    return c.json({ messages });
  } catch (error) {
    console.error('Error fetching conversation messages:', error);
    return c.json({ error: 'Failed to fetch messages', details: error.message }, 500);
  }
});

// Save conversation state
app.post('/make-server-cdb59a24/conversations/:conversationId/state', authMiddleware, async (c) => {
  try {
    const userId = c.get('userId');
    const conversationId = c.req.param('conversationId');
    const state = await c.req.json();

    await kv.set(`conversation:${userId}:${conversationId}:state`, state);

    return c.json({ success: true });
  } catch (error) {
    console.error('Error saving conversation state:', error);
    return c.json({ error: 'Failed to save state', details: error.message }, 500);
  }
});

// Get conversation state
app.get('/make-server-cdb59a24/conversations/:conversationId/state', authMiddleware, async (c) => {
  try {
    const userId = c.get('userId');
    const conversationId = c.req.param('conversationId');

    const state = await kv.get(`conversation:${userId}:${conversationId}:state`);

    return c.json({ state });
  } catch (error) {
    console.error('Error fetching conversation state:', error);
    return c.json({ error: 'Failed to fetch state', details: error.message }, 500);
  }
});

// Get all conversations for a user
app.get('/make-server-cdb59a24/conversations', authMiddleware, async (c) => {
  try {
    const userId = c.get('userId');

    const conversations = await kv.getByPrefix(`conversation:${userId}:`);
    
    // Group by conversation ID
    const conversationMap = new Map();
    conversations.forEach(item => {
      const parts = item.key.split(':');
      const convId = parts[2];
      const type = parts[3];
      
      if (!conversationMap.has(convId)) {
        conversationMap.set(convId, { id: convId });
      }
      
      if (type === 'state') {
        conversationMap.get(convId).state = item.value;
      } else if (type === 'messages') {
        conversationMap.get(convId).messageCount = item.value.length;
        conversationMap.get(convId).lastMessage = item.value[item.value.length - 1];
      }
    });

    const conversationList = Array.from(conversationMap.values());

    return c.json({ conversations: conversationList });
  } catch (error) {
    console.error('Error fetching conversations:', error);
    return c.json({ error: 'Failed to fetch conversations', details: error.message }, 500);
  }
});

// Save loan application
app.post('/make-server-cdb59a24/loan-applications', authMiddleware, async (c) => {
  try {
    const userId = c.get('userId');
    const application = await c.req.json();
    const applicationId = `${userId}-${Date.now()}`;

    await kv.set(`loan:application:${applicationId}`, {
      ...application,
      id: applicationId,
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    return c.json({ success: true, applicationId });
  } catch (error) {
    console.error('Error saving loan application:', error);
    return c.json({ error: 'Failed to save loan application', details: error.message }, 500);
  }
});

// Get loan application
app.get('/make-server-cdb59a24/loan-applications/:applicationId', authMiddleware, async (c) => {
  try {
    const applicationId = c.req.param('applicationId');
    const application = await kv.get(`loan:application:${applicationId}`);

    if (!application) {
      return c.json({ error: 'Application not found' }, 404);
    }

    return c.json({ application });
  } catch (error) {
    console.error('Error fetching loan application:', error);
    return c.json({ error: 'Failed to fetch loan application', details: error.message }, 500);
  }
});

// Register new customer
app.post('/make-server-cdb59a24/register-customer', authMiddleware, async (c) => {
  try {
    const userId = c.get('userId');
    const customerData = await c.req.json();

    // Validate required fields
    const { name, phone, email, address } = customerData;
    if (!name || !phone || !email || !address) {
      return c.json({ error: 'Missing required fields: name, phone, email, address' }, 400);
    }

    // Check if customer already exists
    const existingCustomers = await kv.getByPrefix('customer:');
    const existingCustomer = existingCustomers.find((c: any) => c.value.phone === phone);
    
    if (existingCustomer) {
      return c.json({ error: 'Customer with this phone number already exists' }, 409);
    }

    const customerId = `CUST${Date.now()}`;
    
    // Assign initial credit score and pre-approved limit based on basic criteria
    // In production, this would involve credit bureau checks
    const creditScore = 720; // Default for new customers
    const preApprovedLimit = 200000; // ₹2 lakhs default

    const newCustomer = {
      id: customerId,
      name,
      phone,
      email,
      address,
      creditScore,
      preApprovedLimit,
      salary: 0, // Will be updated if needed
      registeredAt: new Date().toISOString(),
      userId
    };

    // Save customer data
    await kv.set(`customer:${customerId}`, newCustomer);
    await kv.set(`customer:phone:${phone}`, customerId);

    console.log('✅ New customer registered:', customerId, name);

    return c.json({ 
      success: true, 
      customer: newCustomer
    });
  } catch (error) {
    console.error('Error registering customer:', error);
    return c.json({ error: 'Failed to register customer', details: error.message }, 500);
  }
});

// Get customer by phone
app.get('/make-server-cdb59a24/customer/:phone', authMiddleware, async (c) => {
  try {
    const phone = c.req.param('phone');
    
    // Try to get customer ID from phone mapping
    const customerId = await kv.get(`customer:phone:${phone}`);
    
    if (!customerId) {
      return c.json({ customer: null });
    }

    // Get customer data
    const customer = await kv.get(`customer:${customerId}`);
    
    return c.json({ customer });
  } catch (error) {
    console.error('Error fetching customer:', error);
    return c.json({ error: 'Failed to fetch customer', details: error.message }, 500);
  }
});

// Upload salary slip
app.post('/make-server-cdb59a24/upload-salary-slip', authMiddleware, async (c) => {
  try {
    const userId = c.get('userId');
    const formData = await c.req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return c.json({ error: 'No file provided' }, 400);
    }

    const fileName = `${userId}-${Date.now()}-${file.name}`;
    const bucketName = 'make-cdb59a24-loan-documents';

    // Convert file to ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from(bucketName)
      .upload(`salary-slips/${fileName}`, uint8Array, {
        contentType: file.type,
        upsert: false
      });

    if (error) {
      console.error('Storage upload error:', error);
      return c.json({ error: 'Failed to upload file', details: error.message }, 500);
    }

    // Generate signed URL (valid for 1 hour)
    const { data: signedUrlData } = await supabase.storage
      .from(bucketName)
      .createSignedUrl(`salary-slips/${fileName}`, 3600);

    // Save reference in KV store
    await kv.set(`document:${userId}:salary-slip:${Date.now()}`, {
      fileName,
      path: data.path,
      uploadedAt: new Date().toISOString(),
      signedUrl: signedUrlData?.signedUrl
    });

    return c.json({ 
      success: true, 
      fileName,
      path: data.path,
      signedUrl: signedUrlData?.signedUrl
    });
  } catch (error) {
    console.error('Error uploading salary slip:', error);
    return c.json({ error: 'Failed to upload salary slip', details: error.message }, 500);
  }
});

// Send email notification
app.post('/make-server-cdb59a24/send-email', authMiddleware, async (c) => {
  try {
    const { to, subject, body, attachmentUrl } = await c.req.json();

    // For demo purposes, we'll simulate email sending
    // In production, you'd integrate with SendGrid, AWS SES, or similar
    const emailLog = {
      to,
      subject,
      body: body.substring(0, 100) + '...',
      attachmentUrl,
      sentAt: new Date().toISOString(),
      status: 'simulated'
    };

    // Log the email
    await kv.set(`email:${Date.now()}`, emailLog);

    console.log('📧 Email Notification (Simulated):');
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(`Body Preview: ${body.substring(0, 100)}...`);

    return c.json({ 
      success: true, 
      message: 'Email notification sent (simulated)',
      emailLog 
    });
  } catch (error) {
    console.error('Error sending email:', error);
    return c.json({ error: 'Failed to send email', details: error.message }, 500);
  }
});

// Send SMS notification
app.post('/make-server-cdb59a24/send-sms', authMiddleware, async (c) => {
  try {
    const { to, message } = await c.req.json();

    // For demo purposes, we'll simulate SMS sending
    // In production, you'd integrate with Twilio, AWS SNS, or similar
    const smsLog = {
      to,
      message,
      sentAt: new Date().toISOString(),
      status: 'simulated'
    };

    // Log the SMS
    await kv.set(`sms:${Date.now()}`, smsLog);

    console.log('📱 SMS Notification (Simulated):');
    console.log(`To: ${to}`);
    console.log(`Message: ${message}`);

    return c.json({ 
      success: true, 
      message: 'SMS notification sent (simulated)',
      smsLog 
    });
  } catch (error) {
    console.error('Error sending SMS:', error);
    return c.json({ error: 'Failed to send SMS', details: error.message }, 500);
  }
});

// Create e-signature request
app.post('/make-server-cdb59a24/create-esignature', authMiddleware, async (c) => {
  try {
    const userId = c.get('userId');
    const { documentName, documentContent, customerEmail, customerName } = await c.req.json();

    const signatureId = `esign-${Date.now()}`;
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    const eSignatureRequest = {
      id: signatureId,
      userId,
      documentName,
      customerEmail,
      customerName,
      status: 'pending',
      createdAt: new Date().toISOString(),
      expiresAt: expiresAt.toISOString(),
      signedAt: null,
      signatureData: null
    };

    // Save e-signature request
    await kv.set(`esignature:${signatureId}`, eSignatureRequest);

    // Save document content separately
    await kv.set(`esignature:${signatureId}:document`, documentContent);

    // In production, you'd integrate with DocuSign, Adobe Sign, etc.
    console.log('📝 E-Signature Request Created:');
    console.log(`Document: ${documentName}`);
    console.log(`Recipient: ${customerName} <${customerEmail}>`);
    console.log(`Signature Link: https://app.example.com/sign/${signatureId}`);

    return c.json({ 
      success: true, 
      signatureId,
      signatureUrl: `https://app.example.com/sign/${signatureId}`,
      expiresAt: eSignatureRequest.expiresAt
    });
  } catch (error) {
    console.error('Error creating e-signature request:', error);
    return c.json({ error: 'Failed to create e-signature request', details: error.message }, 500);
  }
});

// Get e-signature status
app.get('/make-server-cdb59a24/esignature/:signatureId', authMiddleware, async (c) => {
  try {
    const signatureId = c.req.param('signatureId');
    const eSignature = await kv.get(`esignature:${signatureId}`);

    if (!eSignature) {
      return c.json({ error: 'E-signature request not found' }, 404);
    }

    return c.json({ eSignature });
  } catch (error) {
    console.error('Error fetching e-signature status:', error);
    return c.json({ error: 'Failed to fetch e-signature status', details: error.message }, 500);
  }
});

// Simulate e-signature completion (for demo)
app.post('/make-server-cdb59a24/esignature/:signatureId/sign', authMiddleware, async (c) => {
  try {
    const signatureId = c.req.param('signatureId');
    const { signature } = await c.req.json();

    const eSignature = await kv.get(`esignature:${signatureId}`);

    if (!eSignature) {
      return c.json({ error: 'E-signature request not found' }, 404);
    }

    if (eSignature.status === 'signed') {
      return c.json({ error: 'Document already signed' }, 400);
    }

    // Update e-signature status
    const updatedESignature = {
      ...eSignature,
      status: 'signed',
      signedAt: new Date().toISOString(),
      signatureData: signature
    };

    await kv.set(`esignature:${signatureId}`, updatedESignature);

    return c.json({ 
      success: true, 
      message: 'Document signed successfully',
      eSignature: updatedESignature
    });
  } catch (error) {
    console.error('Error signing document:', error);
    return c.json({ error: 'Failed to sign document', details: error.message }, 500);
  }
});

// Health check
app.get('/make-server-cdb59a24/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

Deno.serve(app.fetch);