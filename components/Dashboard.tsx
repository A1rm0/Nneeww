
import React from 'react';
import { VideoFile, AppRoute } from '../types';

interface DashboardProps {
  videos: VideoFile[];
  onNavigate: (route: AppRoute) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ videos, onNavigate }) => {
  const stats = [
    { label: 'Queued', value: videos.filter(v => v.status === 'ready' || v.status === 'scheduled').length, color: 'text-blue-400' },
    { label: 'Published', value: videos.filter(v => v.status === 'published').length, color: 'text-green-400' },
    { label: 'AI Processing', value: videos.filter(v => v.status === 'processing').length, color: 'text-pink-400' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
        <p className="text-slate-400">Manage your TikTok content pipeline from one simple dashboard.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-effect p-6 rounded-2xl">
            <p className="text-slate-400 text-sm font-medium mb-1">{stat.label}</p>
            <p className={`text-4xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-effect rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <h3 className="font-bold">Recent Uploads</h3>
            <button onClick={() => onNavigate(AppRoute.UPLOADER)} className="text-pink-500 text-sm hover:underline">View All</button>
          </div>
          <div className="divide-y divide-slate-800">
            {videos.length === 0 ? (
              <div className="p-12 text-center text-slate-500">
                No videos uploaded yet. Start by adding some content!
              </div>
            ) : (
              videos.slice(0, 5).map(video => (
                <div key={video.id} className="p-4 flex items-center space-x-4">
                  <div className="w-12 h-16 bg-slate-800 rounded overflow-hidden">
                    <video src={video.previewUrl} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{video.caption}</p>
                    <p className="text-xs text-slate-500 uppercase">{video.status}</p>
                  </div>
                  <div className="text-xs text-slate-500">
                    {new Date().toLocaleDateString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="glass-effect rounded-2xl p-6">
          <h3 className="font-bold mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => onNavigate(AppRoute.UPLOADER)} className="p-4 bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/20 rounded-xl text-center group transition-all">
              <div className="mb-2 flex justify-center text-pink-500 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
              </div>
              <span className="text-sm font-medium">Bulk Upload</span>
            </button>
            <button onClick={() => onNavigate(AppRoute.SCHEDULE)} className="p-4 bg-slate-800 hover:bg-slate-700 rounded-xl text-center group transition-all">
              <div className="mb-2 flex justify-center text-slate-300 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 00-2 2z" /></svg>
              </div>
              <span className="text-sm font-medium">Calendar</span>
            </button>
          </div>
          
          <div className="mt-8 bg-slate-900 rounded-xl p-4 border border-slate-800">
            <h4 className="text-sm font-bold mb-2">cPanel Hosting Tip</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              When hosting on cPanel, ensure your `php.ini` has `upload_max_filesize` and `post_max_size` set to at least 512M for bulk video processing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
