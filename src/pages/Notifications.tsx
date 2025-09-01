import React, { useState } from 'react';
import { Bell, Check, Info, AlertTriangle, XCircle } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { faker } from '@faker-js/faker';
import { clsx } from 'clsx';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>(() =>
    Array.from({ length: 20 }, () => ({
      id: faker.string.uuid(),
      title: faker.lorem.sentence(3),
      message: faker.lorem.sentence(10),
      type: faker.helpers.arrayElement(['info', 'success', 'warning', 'error']),
      read: faker.datatype.boolean(),
      createdAt: faker.date.recent({ days: 7 }).toISOString(),
    }))
  );

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const typeInfo = {
    info: { icon: Info, color: 'blue' },
    success: { icon: Check, color: 'green' },
    warning: { icon: AlertTriangle, color: 'yellow' },
    error: { icon: XCircle, color: 'red' },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notifications</h1>
        <Button variant="outline" onClick={markAllAsRead}>
          <Check className="h-4 w-4 mr-2" />
          Mark all as read
        </Button>
      </div>

      <Card>
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {notifications.map(notification => {
            const Icon = typeInfo[notification.type].icon;
            const color = typeInfo[notification.type].color;
            return (
              <li key={notification.id} className={clsx('p-4 flex items-start space-x-4', !notification.read && 'bg-blue-50 dark:bg-gray-800')}>
                <div className={`p-2 rounded-full bg-${color}-100 dark:bg-${color}-900`}>
                    <Icon className={`h-6 w-6 text-${color}-600 dark:text-${color}-400`} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{notification.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(notification.createdAt).toLocaleString()}</p>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{notification.message}</p>
                </div>
                {!notification.read && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full self-center"></div>}
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
};

export default Notifications;
