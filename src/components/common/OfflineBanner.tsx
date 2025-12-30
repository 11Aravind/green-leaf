import React from 'react';
import { Wifi, WifiOff } from 'lucide-react';

interface OfflineBannerProps {
  isOnline: boolean;
  showOfflineMessage: boolean;
}

const OfflineBanner: React.FC<OfflineBannerProps> = ({ isOnline, showOfflineMessage }) => {
  if (isOnline && !showOfflineMessage) return null;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 px-4 py-3 text-center text-sm font-medium transition-all duration-300 ${
        isOnline
          ? 'bg-green-600 text-white'
          : 'bg-orange-600 text-white'
      }`}
    >
      <div className="flex items-center justify-center gap-2 max-w-md mx-auto">
        {isOnline ? (
          <>
            <Wifi size={16} />
            <span>Back online! Your data is syncing...</span>
          </>
        ) : (
          <>
            <WifiOff size={16} />
            <span>You're offline. Changes will sync when you reconnect.</span>
          </>
        )}
      </div>
    </div>
  );
};

export default OfflineBanner;
