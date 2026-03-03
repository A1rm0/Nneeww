
import React, { useState, useEffect } from 'react';
import { AppRoute, VideoFile, TikTokUser } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import BulkUploader from './components/BulkUploader';
import ScheduleManager from './components/ScheduleManager';
import Settings from './components/Settings';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.LOGIN);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [videos, setVideos] = useState<VideoFile[]>([]);
  const [tiktokUser, setTiktokUser] = useState<TikTokUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [backendError, setBackendError] = useState<string | null>(null);

  useEffect(() => {
    const initApp = async () => {
      try {
        const authRes = await fetch('api/auth.php?action=check');
        
        // Handle 404 specifically (API folder not uploaded or PHP not supported in current environment)
        if (authRes.status === 404) {
          console.warn("TokFlow API not detected. Ensure the 'api' folder is uploaded to your server and PHP is enabled.");
          setIsAuthenticated(false);
          setCurrentRoute(AppRoute.LOGIN);
          setIsLoading(false);
          return;
        }

        if (!authRes.ok) {
          throw new Error(`Auth check failed: ${authRes.status}`);
        }
        
        const authData = await authRes.json();
        
        if (authData.authenticated) {
          setIsAuthenticated(true);
          setCurrentRoute(AppRoute.DASHBOARD);
          
          // Fetch data
          const [videosRes, tiktokRes] = await Promise.all([
            fetch('api/videos.php'),
            fetch('api/tiktok.php')
          ]);
          
          if (videosRes.ok) {
            const videosData = await videosRes.json();
            if (Array.isArray(videosData)) setVideos(videosData);
          }
          
          if (tiktokRes.ok) {
            const tiktokData = await tiktokRes.json();
            if (tiktokData && tiktokData.tiktok_username) {
              setTiktokUser({
                id: tiktokData.id,
                username: tiktokData.tiktok_username,
                avatar: tiktokData.avatar,
                connected: !!tiktokData.connected,
                isVerified: !!tiktokData.is_verified
              });
            }
          }
        }
      } catch (err) {
        console.error("Initialization error:", err);
        setBackendError(err instanceof Error ? err.message : "An unexpected error occurred during startup.");
      } finally {
        setIsLoading(false);
      }
    };
    
    initApp();
  }, [isAuthenticated]);

  const handleLogin = (success: boolean) => {
    if (success) {
      setIsAuthenticated(true);
      setCurrentRoute(AppRoute.DASHBOARD);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('api/auth.php?action=logout');
    } catch (e) {}
    setIsAuthenticated(false);
    setCurrentRoute(AppRoute.LOGIN);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-slate-400 animate-pulse">Initializing TokFlow...</p>
        </div>
      </div>
    );
  }

  if (backendError) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
        <div className="max-w-md w-full glass-effect rounded-2xl p-8 text-center border border-red-500/20">
          <div className="bg-red-500/20 text-red-400 p-4 rounded-full inline-block mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <h2 className="text-xl font-bold mb-2">Startup Error</h2>
          <p className="text-slate-400 mb-6 text-sm">{backendError}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-all"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (currentRoute) {
      case AppRoute.DASHBOARD:
        return <Dashboard videos={videos} onNavigate={setCurrentRoute} />;
      case AppRoute.UPLOADER:
        return <BulkUploader videos={videos} setVideos={setVideos} />;
      case AppRoute.SCHEDULE:
        return <ScheduleManager videos={videos} setVideos={setVideos} tiktokUser={tiktokUser} onNavigate={setCurrentRoute} />;
      case AppRoute.SETTINGS:
        return <Settings tiktokUser={tiktokUser} setTiktokUser={setTiktokUser} />;
      default:
        return <Dashboard videos={videos} onNavigate={setCurrentRoute} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      <Sidebar currentRoute={currentRoute} onNavigate={setCurrentRoute} onLogout={handleLogout} />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
