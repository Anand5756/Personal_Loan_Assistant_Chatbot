import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { UserPlus, Loader2 } from 'lucide-react';

interface RegistrationFormProps {
  open: boolean;
  onClose: () => void;
  phone: string;
  onRegister: (customerData: { name: string; phone: string; email: string; address: string }) => Promise<void>;
}

export function RegistrationForm({ open, onClose, phone, onRegister }: RegistrationFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: phone,
    email: '',
    address: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.phone.trim()) {
      setError('Please enter your mobile number');
      return;
    }
    // Validate phone number (should be 10 digits)
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (phoneDigits.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    if (!formData.name.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    if (!formData.address.trim()) {
      setError('Please enter your complete address');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Ensure phone is formatted correctly before submitting
      const formattedData = {
        ...formData,
        phone: phoneDigits
      };
      await onRegister(formattedData);
      // Form will close on success
    } catch (err: any) {
      setError(err.message || 'Failed to register. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-blue-600" />
            New Customer Registration
          </DialogTitle>
          <DialogDescription>
            Welcome! Let's set up your account to get you pre-approved for a personal loan.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Phone Number (Editable) */}
          <div>
            <Label htmlFor="phone">Mobile Number *</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g., 9876543210"
              disabled={isSubmitting}
              required
              maxLength={10}
            />
            <p className="text-xs text-gray-500 mt-1">Enter 10-digit mobile number</p>
          </div>

          {/* Full Name */}
          <div>
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Rajesh Kumar"
              disabled={isSubmitting}
              required
            />
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g., rajesh@email.com"
              disabled={isSubmitting}
              required
            />
          </div>

          {/* Address */}
          <div>
            <Label htmlFor="address">Complete Address *</Label>
            <Textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your full address with city, state, and PIN code"
              disabled={isSubmitting}
              rows={3}
              required
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* Info Message */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
            <p className="mb-2">
              <strong>What happens next?</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li>Your account will be created instantly</li>
              <li>You'll receive a pre-approved loan limit of ₹2,00,000</li>
              <li>We'll assess your eligibility for higher amounts during the application</li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 justify-end pt-2">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose} 
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Registering...
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Register
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
