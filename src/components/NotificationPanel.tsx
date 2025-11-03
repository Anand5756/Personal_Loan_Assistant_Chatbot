import { Bell, Mail, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Card } from './ui/card';

interface Notification {
  type: 'email' | 'sms';
  message: string;
  timestamp: Date;
  status: 'sent' | 'pending';
}

interface NotificationPanelProps {
  notifications: Notification[];
}

export function NotificationPanel({ notifications }: NotificationPanelProps) {
  if (notifications.length === 0) return null;

  return (
    <Card className="p-4 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
      <div className="flex items-center gap-2 mb-3">
        <Bell className="w-4 h-4 text-purple-600" />
        <h3 className="text-purple-900">Notifications Sent</h3>
      </div>
      
      <div className="space-y-2">
        {notifications.map((notification, index) => (
          <div key={index} className="flex items-start gap-2 text-sm bg-white rounded-lg p-2">
            {notification.type === 'email' ? (
              <Mail className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            ) : (
              <MessageSquare className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <p className="text-gray-700">{notification.message}</p>
              <p className="text-xs text-gray-400 mt-1">
                {notification.timestamp.toLocaleTimeString('en-IN')}
              </p>
            </div>
            {notification.status === 'sent' && (
              <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
