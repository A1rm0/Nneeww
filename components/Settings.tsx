
import React, { useState } from 'react';
import { TikTokUser } from '../types';

interface SettingsProps {
  tiktokUser: TikTokUser | null;
  setTiktokUser: React.Dispatch<React.SetStateAction<TikTokUser | null>>;
}

const Settings: React.FC<SettingsProps> = ({ tiktokUser, setTiktokUser }) => {
  const [isVerifying, setIsVerifying] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const saveToDb = async (user: TikTokUser | null) => {
    if (user) {
      await fetch('api/tiktok.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: user.username,
          avatar: user.avatar,
          connected: user.connected ? 1 : 0,
          is_verified: user.isVerified ? 1 : 0
        })
      });
    } else {
      await fetch('api/tiktok.php', { method: 'DELETE' });
    }
  };

  const handleConnect = () => {
    setIsConnecting(true);
    setTimeout(async () => {
      const newUser: TikTokUser = {
        id: 'tt_123',
        username: 'CreativeMaster',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CreativeMaster',
        connected: true,
        isVerified: false
      };
      setTiktokUser(newUser);
      await saveToDb(newUser);
      setIsConnecting(false);
    }, 1500);
  };

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(async () => {
      setTiktokUser(prev => {
        const updated = prev ? { ...prev, isVerified: true } : null;
        if (updated) saveToDb(updated);
        return updated;
      });
      setIsVerifying(false);
    }, 2000);
  };

  const handleDisconnect = async () => {
    setTiktokUser(null);
    await saveToDb(null);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <h2 className="text-3xl font-bold">Account Settings</h2>

      <section className="glass-effect rounded-2xl p-8">
        <h3 className="text-xl font-bold mb-6 flex items-center">
          <svg className="w-6 h-6 mr-2 text-pink-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.036 2.612.113 3.847.44V5.11c-.75-.24-1.53-.34-2.32-.31-1.06.04-1.92.42-2.52 1.05-.53.56-.81 1.35-.81 2.27v2.8h5.27l-.69 5.37h-4.58v13.6h-6.2v-13.6h-3.41v-5.37h3.41v-3.8c0-2.31.73-4.08 2.15-5.3C5.64.48 7.42.02 9.53.02z" /></svg>
          TikTok Connection
        </h3>
        
        {tiktokUser ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-900 rounded-xl border border-slate-800">
              <div className="flex items-center space-x-4">
                <img src={tiktokUser.avatar} alt="Avatar" className="w-12 h-12 rounded-full border-2 border-pink-500" />
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="font-bold">@{tiktokUser.username}</p>
                    {tiktokUser.isVerified && (
                      <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <p className={`text-xs ${tiktokUser.isVerified ? 'text-green-400' : 'text-yellow-400'}`}>
                    {tiktokUser.isVerified ? 'Credentials Verified' : 'Needs Verification'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleDisconnect}
                className="px-4 py-2 text-sm text-red-400 hover:bg-red-400/10 rounded-lg border border-red-400/20 transition-all"
              >
                Disconnect
              </button>
            </div>

            {!tiktokUser.isVerified && (
              <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                <p className="text-sm text-yellow-200 mb-3">Verification is required before you can publish videos.</p>
                <button
                  onClick={handleVerify}
                  disabled={isVerifying}
                  className="w-full py-2 bg-yellow-500 hover:bg-yellow-600 text-slate-950 font-bold rounded-lg transition-all flex items-center justify-center space-x-2"
                >
                  {isVerifying ? (
                    'Verifying...'
                  ) : (
                    'Verify Credentials Now'
                  )}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8 bg-slate-900 rounded-xl border border-dashed border-slate-700">
            <p className="text-slate-400 mb-6 font-medium">Connect your TikTok account to enable automatic publishing.</p>
            <button
              onClick={handleConnect}
              disabled={isConnecting}
              className="px-8 py-3 bg-pink-500 hover:bg-pink-600 disabled:bg-slate-700 text-white font-bold rounded-xl shadow-lg shadow-pink-500/20 transition-all flex items-center justify-center space-x-2 mx-auto"
            >
              {isConnecting ? 'Connecting...' : 'Connect TikTok Account'}
            </button>
          </div>
        )}
      </section>

      <section className="glass-effect rounded-2xl p-8">
        <h3 className="text-xl font-bold mb-6">App Preferences</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Auto-Generate Metadata</p>
              <p className="text-xs text-slate-500">Automatically use Gemini AI for captions on upload.</p>
            </div>
            <div className="w-12 h-6 bg-pink-500 rounded-full relative cursor-pointer shadow-inner">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Settings;
