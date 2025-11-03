import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { CheckCircle2, FileSignature } from 'lucide-react';

interface ESignatureModalProps {
  open: boolean;
  onClose: () => void;
  documentName: string;
  documentPreview: string;
  onSign: (signature: string) => Promise<void>;
}

export function ESignatureModal({ open, onClose, documentName, documentPreview, onSign }: ESignatureModalProps) {
  const [signature, setSignature] = useState('');
  const [isSigning, setIsSigning] = useState(false);
  const [signed, setSigned] = useState(false);

  const handleSign = async () => {
    if (!signature.trim()) return;

    setIsSigning(true);
    try {
      await onSign(signature);
      setSigned(true);
      setTimeout(() => {
        onClose();
        setSignature('');
        setSigned(false);
      }, 2000);
    } catch (error) {
      console.error('Error signing document:', error);
      alert('Failed to sign document. Please try again.');
    } finally {
      setIsSigning(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileSignature className="w-5 h-5" />
            E-Signature Required
          </DialogTitle>
          <DialogDescription>
            Please review and sign the {documentName}
          </DialogDescription>
        </DialogHeader>

        {signed ? (
          <div className="flex flex-col items-center justify-center py-8">
            <CheckCircle2 className="w-16 h-16 text-green-600 mb-4" />
            <h3 className="text-green-600 mb-2">Document Signed Successfully!</h3>
            <p className="text-sm text-gray-500">You will receive a copy via email.</p>
          </div>
        ) : (
          <>
            {/* Document Preview */}
            <div className="border rounded-lg p-4 bg-gray-50 max-h-64 overflow-y-auto mb-4">
              <pre className="text-xs whitespace-pre-wrap">{documentPreview}</pre>
            </div>

            {/* Signature Input */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="signature">Type your full name to sign</Label>
                <Input
                  id="signature"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-1"
                  disabled={isSigning}
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
                <p>
                  <strong>Legal Notice:</strong> By typing your name and clicking "Sign Document", you are agreeing to electronically sign this document. 
                  This has the same legal effect as a handwritten signature.
                </p>
              </div>

              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={onClose} disabled={isSigning}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleSign} 
                  disabled={!signature.trim() || isSigning}
                >
                  {isSigning ? 'Signing...' : 'Sign Document'}
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
