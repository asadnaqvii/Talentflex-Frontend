"use client";

import { useState } from "react";
import TopBar from "@/components/layout/TopBar";
import { useRouter } from "next/navigation";

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'job' | 'course' | 'challenge' | 'system';
  read: boolean;
}

const notifications: Notification[] = [
  {
    id: '1',
    title: 'New Job Match',
    message: 'Creative Vision posted a new Graphic Designer position that matches your profile',
    time: '2 hours ago',
    type: 'job',
    read: false
  },
  {
    id: '2',
    title: 'Course Reminder',
    message: 'Your "Graphic Design Fundamentals" course continues in 30 minutes',
    time: '3 hours ago',
    type: 'course',
    read: false
  },
  {
    id: '3',
    title: 'Challenge Completed',
    message: 'Congratulations! You completed the Logo Redesign Challenge',
    time: '1 day ago',
    type: 'challenge',
    read: true
  },
  {
    id: '4',
    title: 'Profile Views',
    message: 'Your profile was viewed by 5 recruiters this week',
    time: '2 days ago',
    type: 'system',
    read: true
  },
  {
    id: '5',
    title: 'Interview Scheduled',
    message: 'Your interview with Moonlight Creatives is scheduled for tomorrow at 10 AM',
    time: '3 days ago',
    type: 'job',
    read: true
  }
];

export default function NotificationsPage() {
  const router = useRouter();
  const [notificationList, setNotificationList] = useState(notifications);
  
  const markAsRead = (id: string) => {
    setNotificationList(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotificationList(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'job': return 'bg-[#E1FFDE]';
      case 'course': return 'bg-[#E2ECFF]';
      case 'challenge': return 'bg-[#FFE2EF]';
      case 'system': return 'bg-[#F6F6F6]';
      default: return 'bg-[#F6F6F6]';
    }
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'job': return '💼';
      case 'course': return '📚';
      case 'challenge': return '🎯';
      case 'system': return '🔔';
      default: return '📌';
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    
    switch(notification.type) {
      case 'job':
        router.push('/jobs');
        break;
      case 'course':
        router.push('/skills');
        break;
      case 'challenge':
        router.push('/challenges');
        break;
      default:
        break;
    }
  };

  return (
    <div className="flex-1 bg-white rounded-tl-[24px] min-h-screen">
      <TopBar title="Notifications" showBack={true} />
      
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold text-[#1A1A1A]">All Notifications</h2>
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                {notificationList.filter(n => !n.read).length}
              </span>
            </div>
            <button 
              onClick={markAllAsRead}
              className="text-sm text-[#3D80F8] hover:text-[#2A5CC5] font-medium"
            >
              Mark all as read
            </button>
          </div>

          {/* Notifications List */}
          <div className="space-y-3">
            {notificationList.map(notification => (
              <div
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                className={`bg-white border border-[#EDEDED] rounded-xl p-4 cursor-pointer hover:shadow-md transition-all ${
                  !notification.read ? 'border-l-4 border-l-[#3D80F8]' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${getTypeColor(notification.type)}`}>
                    <span className="text-xl">{getTypeIcon(notification.type)}</span>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className={`text-sm font-bold text-[#1A1A1A] ${!notification.read ? 'font-bold' : 'font-medium'}`}>
                          {notification.title}
                        </h3>
                        <p className="text-sm text-[#676767] mt-1">
                          {notification.message}
                        </p>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-[#3D80F8] rounded-full mt-1"></div>
                      )}
                    </div>
                    <span className="text-xs text-[#969699] mt-2 inline-block">
                      {notification.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {notificationList.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-[#F6F6F6] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🔔</span>
              </div>
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">No notifications</h3>
              <p className="text-sm text-[#676767]">You're all caught up!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}