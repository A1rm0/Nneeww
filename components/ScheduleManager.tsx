
import React, { useState } from 'react';
import { VideoFile, TikTokUser, AppRoute } from '../types';

interface ScheduleManagerProps {
  videos: VideoFile[];
  setVideos: React.Dispatch<React.SetStateAction<VideoFile[]>>;
  tiktokUser: TikTokUser | null;
  onNavigate: (route: AppRoute) => void;
}

const ScheduleManager: React.FC<ScheduleManagerProps> = ({ videos, setVideos, tiktokUser, onNavigate }) => {
  const [publishing, setPublishing] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handlePublishNow = (id: string) => {
    if (!tiktokUser || !tiktokUser.isVerified) {
      onNavigate(AppRoute.SETTINGS);
      return;
    }

    setPublishing(id);
    // Simulate real TikTok posting flow
    setTimeout(() => {
      setVideos(prev => prev.map(v => v.id === id ? { ...v, status: 'published' } : v));
      setPublishing(null);
      setSuccessMsg("Video published successfully! 🎉");
      setTimeout(() => setSuccessMsg(null), 3000);
    }, 2500);
  };

  const handleSchedule = (id: string) => {
    const video = videos.find(v => v.id === id);
    if (!video?.scheduledDate) {
      alert("Please select a date and time first.");
      return;
    }
    
    setVideos(prev => prev.map(v => v.id === id ? { ...v, status: 'scheduled' } : v));
    setSuccessMsg("Video scheduled successfully! ⏰");
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleDateChange = (id: string, date: string) => {
    setVideos(prev => prev.map(v => v.id === id ? { ...v, scheduledDate: date } : v));
  };

  const scheduleList = videos.filter(v => v.status !== 'published');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold">Automation Queue</h2>
          {tiktokUser ? (
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-xs text-slate-400">Target Profile:</span>
              <span className="text-xs font-bold text-pink-400">@{tiktokUser.username}</span>
              {tiktokUser.isVerified ? (
                <span className="bg-green-500/20 text-green-400 text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider border border-green-500/20">Verified</span>
              ) : (
                <span className="bg-yellow-500/20 text-yellow-400 text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider border border-yellow-500/20">Needs Verification</span>
              )}
            </div>
          ) : (
            <p className="text-xs text-red-400 mt-1">No TikTok account connected</p>
          )}
        </div>
        
        {successMsg && (
          <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-2 rounded-lg text-sm animate-bounce">
            {successMsg}
          </div>
        )}

        <div className="flex items-center space-x-2 bg-slate-900 rounded-lg p-1">
          <button className="px-4 py-2 text-sm font-medium bg-pink-500 rounded-md shadow-lg shadow-pink-500/20 transition-all">Queue</button>
          <button className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition-all">History</button>
        </div>
      </div>

      {!tiktokUser && (
        <div className="p-8 glass-effect rounded-2xl text-center border border-red-500/20">
          <p className="text-slate-400 mb-4 font-medium">You must connect your TikTok account before you can publish content.</p>
          <button
            onClick={() => onNavigate(AppRoute.SETTINGS)}
            className="px-6 py-2 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-pink-500/20"
          >
            Go to Connection Settings
          </button>
        </div>
      )}

      {tiktokUser && !tiktokUser.isVerified && (
        <div className="p-8 glass-effect rounded-2xl text-center border border-yellow-500/20">
          <p className="text-slate-400 mb-4 font-medium">Your account is connected but credentials are not yet verified.</p>
          <button
            onClick={() => onNavigate(AppRoute.SETTINGS)}
            className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-slate-950 font-bold rounded-xl transition-all"
          >
            Verify Credentials Now
          </button>
        </div>
      )}

      <div className="glass-effect rounded-2xl overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead className="bg-slate-900/50 border-b border-slate-800">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Video Content</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Metadata Snippet</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Schedule Time</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {scheduleList.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-16 text-center text-slate-500">
                  <div className="flex flex-col items-center">
                    <svg className="w-12 h-12 mb-4 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <p className="font-medium">The queue is currently empty.</p>
                    <button onClick={() => onNavigate(AppRoute.UPLOADER)} className="mt-4 text-pink-500 hover:underline">Upload some videos</button>
                  </div>
                </td>
              </tr>
            ) : (
              scheduleList.map(video => (
                <tr key={video.id} className="hover:bg-slate-900/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="w-16 h-24 bg-slate-800 rounded-lg overflow-hidden border border-slate-700 shadow-lg group-hover:scale-105 transition-transform">
                      <video src={video.previewUrl} className="w-full h-full object-cover" />
                    </div>
                  </td>
                  <td className="px-6 py-4 max-w-xs">
                    <p className="text-sm font-medium truncate mb-1 text-slate-200">{video.caption}</p>
                    <div className="flex flex-wrap gap-1">
                      {video.hashtags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700">#{tag.replace('#', '')}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-2">
                      <input 
                        type="datetime-local" 
                        value={video.scheduledDate || ''}
                        onChange={(e) => handleDateChange(video.id, e.target.value)}
                        className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-slate-300 focus:border-pink-500 outline-none"
                      />
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${video.status === 'processing' ? 'bg-pink-500 animate-ping' : video.status === 'scheduled' ? 'bg-green-500 animate-pulse' : 'bg-blue-500 animate-pulse'}`}></div>
                        <span className="text-xs text-slate-400 font-medium">
                          {video.status === 'processing' ? 'AI Optimizing...' : video.status === 'scheduled' ? `Scheduled for ${new Date(video.scheduledDate || '').toLocaleString()}` : 'Ready to Post'}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex flex-col space-y-2 items-end">
                      <button
                        onClick={() => handlePublishNow(video.id)}
                        disabled={publishing === video.id || video.status === 'processing' || !tiktokUser?.isVerified}
                        className={`w-32 py-2 text-xs font-bold rounded-lg transition-all active:scale-95 shadow-lg
                          ${tiktokUser?.isVerified 
                            ? 'bg-pink-500 hover:bg-pink-600 text-white shadow-pink-500/20' 
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                          }`}
                      >
                        {publishing === video.id ? (
                          <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-2 h-3 w-3 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                            Posting...
                          </span>
                        ) : 'Post Now'}
                      </button>
                      <button
                        onClick={() => handleSchedule(video.id)}
                        disabled={video.status === 'processing' || !tiktokUser?.isVerified || !video.scheduledDate}
                        className={`w-32 py-2 text-xs font-bold rounded-lg transition-all active:scale-95 border
                          ${tiktokUser?.isVerified && video.scheduledDate
                            ? 'border-pink-500 text-pink-500 hover:bg-pink-500/10' 
                            : 'border-slate-800 text-slate-600 cursor-not-allowed'
                          }`}
                      >
                        {video.status === 'scheduled' ? 'Reschedule' : 'Schedule'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ScheduleManager;
