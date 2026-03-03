
import React, { useState, useRef } from 'react';
import { VideoFile } from '../types';
import { generateVideoMetadata } from '../services/geminiService';

interface BulkUploaderProps {
  videos: VideoFile[];
  setVideos: React.Dispatch<React.SetStateAction<VideoFile[]>>;
}

const BulkUploader: React.FC<BulkUploaderProps> = ({ videos, setVideos }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const newFiles = Array.from(files) as File[];
    let completed = 0;

    for (const file of newFiles) {
      const id = Math.random().toString(36).substr(2, 9);
      
      // 1. Upload file to server
      const formData = new FormData();
      formData.append('video', file);
      
      try {
        const uploadRes = await fetch('api/upload.php', {
          method: 'POST',
          body: formData
        });
        const uploadResult = await uploadRes.json();
        
        if (!uploadResult.success) throw new Error("Upload failed");

        // 2. Add to local state (optimistic)
        const initialVideo: VideoFile = {
          id,
          file,
          previewUrl: uploadResult.url,
          status: 'processing',
          caption: 'Generating AI magic...',
          hashtags: [],
        };
        setVideos(prev => [...prev, initialVideo]);

        // 3. Generate metadata
        const metadata = await generateVideoMetadata(file.name);
        
        // 4. Save to DB
        await fetch('api/videos.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id,
            filename: file.name,
            file_path: uploadResult.url,
            caption: metadata.caption,
            hashtags: metadata.hashtags,
            status: 'ready'
          })
        });

        // 5. Update local state
        setVideos(prev => prev.map(v => v.id === id ? {
          ...v,
          caption: metadata.caption,
          hashtags: metadata.hashtags,
          status: 'ready'
        } : v));

      } catch (err) {
        console.error("Upload error for file:", file.name, err);
      }

      completed++;
      setProgress(Math.round((completed / newFiles.length) * 100));
    }

    setIsUploading(false);
    setProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDelete = async (id: string) => {
    await fetch(`api/videos.php?id=${id}`, { method: 'DELETE' });
    setVideos(prev => prev.filter(v => v.id !== id));
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="glass-effect rounded-2xl p-12 text-center border-2 border-dashed border-slate-700 hover:border-pink-500/50 transition-colors">
        <input
          type="file"
          multiple
          accept="video/*"
          className="hidden"
          ref={fileInputRef}
          onChange={handleFileChange}
        />
        <div className="flex flex-col items-center">
          <div className="p-4 bg-slate-900 rounded-full mb-4 group-hover:scale-110 transition-transform">
            <svg className="w-12 h-12 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-2">Upload Bulk Videos</h3>
          <p className="text-slate-400 mb-6 max-w-sm">Files are uploaded to your server and Gemini AI writes viral captions automatically.</p>
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="px-8 py-3 bg-pink-500 hover:bg-pink-600 disabled:bg-slate-700 text-white font-semibold rounded-xl shadow-lg shadow-pink-500/20 transition-all active:scale-95 flex items-center space-x-2"
          >
            {isUploading ? (
              <>
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Syncing {progress}%
              </>
            ) : (
              'Select Files'
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.filter(v => v.status !== 'published').map(video => (
          <div key={video.id} className="glass-effect rounded-xl overflow-hidden group">
            <div className="aspect-[9/16] relative bg-slate-900">
              <video src={video.previewUrl} className="w-full h-full object-cover" controls />
              {video.status === 'processing' && (
                <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-pink-500 mx-auto mb-2"></div>
                    <p className="text-sm text-slate-300">Syncing with DB...</p>
                  </div>
                </div>
              )}
            </div>
            <div className="p-4 space-y-3">
              <textarea
                value={video.caption}
                onChange={(e) => setVideos(prev => prev.map(v => v.id === video.id ? { ...v, caption: e.target.value } : v))}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-lg p-2 text-sm text-slate-300 resize-none h-20 outline-none focus:border-pink-500/50"
              />
              <div className="flex flex-wrap gap-1">
                {video.hashtags.map((tag, idx) => (
                  <span key={idx} className="text-xs bg-pink-500/10 text-pink-400 px-2 py-1 rounded">#{tag.replace('#', '')}</span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <span className="text-xs text-slate-500">Video Sync Active</span>
                <button
                   onClick={() => handleDelete(video.id)}
                   className="text-slate-500 hover:text-red-400 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BulkUploader;
