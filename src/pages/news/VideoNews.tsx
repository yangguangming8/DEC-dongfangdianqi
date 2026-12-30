import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { Youtube, ExternalLink } from 'lucide-react';
import videosData from '../../data/videos.json';

interface VideoItem {
  id: string;
  videoType: string;
  youtubeId?: string;
  src?: string;
  poster?: string;
  channelUrl: string;
  title: string;
  description: string;
  category: string;
  date: string;
}

export default function VideoNews() {
  const { t } = useTranslation();
  const { lang } = useParams();
  const videos = videosData as VideoItem[];

  return (
    <>
      {/* Header Banner */}
      <div className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/30 border border-red-500/40 text-red-400 text-xs font-bold uppercase tracking-wider mb-4 rounded-full">
                <Youtube className="w-4 h-4 text-red-500" />
                <span>{t('videoNewsSection.officialChannel')}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                {t('videoNewsSection.title')}
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
                {t('videoNewsSection.subtitle')}
              </p>
            </div>

            <a
              href="https://www.youtube.com/@TunnelBoringMachinery"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-red-600 hover:bg-red-700 text-white px-6 py-3.5 rounded-sm font-bold text-sm shadow-md hover:shadow-red-600/30 transition-all shrink-0 cursor-pointer"
            >
              <Youtube className="w-5 h-5 fill-white" />
              <span>{t('videoNewsSection.visitYoutubeBtn')}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Video Grid */}
      <div className="py-16 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {videos.map((video) => {
              const displayTitle = video.title;
              const displayDesc = video.description;

              return (
                <div key={video.id} className="bg-white rounded-sm border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
                  {/* Media Container */}
                  <div className="relative pt-[56.25%] bg-slate-950 group">
                    {video.videoType === 'youtube' && video.youtubeId ? (
                      <iframe 
                        className="absolute inset-0 w-full h-full"
                        src={`https://www.youtube.com/embed/${video.youtubeId}`} 
                        title={displayTitle}
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        referrerPolicy="strict-origin-when-cross-origin" 
                        allowFullScreen
                      ></iframe>
                    ) : (
                      <video
                        className="absolute inset-0 w-full h-full object-cover"
                        controls
                        preload="metadata"
                        poster={video.poster}
                      >
                        <source src={video.src} type="video/mp4" />
                        <span>Video unavailable</span>
                      </video>
                    )}
                  </div>

                  {/* Card Info */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-sm border border-blue-100">
                        {video.category}
                      </span>
                      <span className="text-xs text-slate-500 font-semibold">
                        {new Date(video.date).toLocaleDateString()}
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-slate-900 mb-3 leading-snug hover:text-blue-700 transition-colors">
                      {displayTitle}
                    </h2>

                    <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-1">
                      {displayDesc}
                    </p>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <a
                        href={video.channelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 transition-colors"
                      >
                        <Youtube className="w-4 h-4" />
                        <span>{t('videoNewsSection.watchOnYoutube')}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
