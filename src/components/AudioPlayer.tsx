import { useEffect, useRef, useState, ChangeEvent } from 'react';
import { Volume2, VolumeX, Play, Pause, Music, Disc } from 'lucide-react';

interface AudioPlayerProps {
  isPlaying: boolean;
  onPlayToggle: (playing: boolean) => void;
  themeColor: string;
}

export default function AudioPlayer({ isPlaying, onPlayToggle, themeColor }: AudioPlayerProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(50);
  const [systemLoaded, setSystemLoaded] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Send control messages to the YouTube interactive iframe api
  const sendYoutubeCommand = (func: string, args: any[] = []) => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func, args }),
          '*'
        );
      } catch (err) {
        console.warn('Unable to control video player', err);
      }
    }
  };

  useEffect(() => {
    // Wait for frame rendering
    const timer = setTimeout(() => {
      setSystemLoaded(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isPlaying) {
      sendYoutubeCommand('playVideo');
      sendYoutubeCommand('setVolume', [volume]);
      if (isMuted) {
        sendYoutubeCommand('mute');
      } else {
        sendYoutubeCommand('unMute');
      }
    } else {
      sendYoutubeCommand('pauseVideo');
    }
  }, [isPlaying, systemLoaded]);

  useEffect(() => {
    if (isMuted) {
      sendYoutubeCommand('mute');
    } else {
      sendYoutubeCommand('unMute');
      sendYoutubeCommand('setVolume', [volume]);
    }
  }, [isMuted, volume]);

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setVolume(val);
    if (val > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col items-end">
      {/* Invisible YouTube Iframe Playing Photograph by Ed Sheeran */}
      <iframe
        ref={iframeRef}
        id="youtube-player"
        src="https://www.youtube.com/embed/nSDgHBxUbVQ?enablejsapi=1&controls=0&disablekb=1&fs=0&loop=1&playlist=nSDgHBxUbVQ&origin=https://ais-dev-cs6xakobidgxibg3mmnjr7-827729846764.asia-east1.run.app"
        allow="autoplay"
        className="w-0 h-0 absolute pointer-events-none opacity-0"
        title="Photograph - Ed Sheeran Background Music"
      />

      {/* Styled Vinyl Record Widget */}
      <div className="bg-white/90 dark:bg-stone-900/95 p-3 rounded-2xl shadow-xl border border-rose-100 dark:border-rose-950 flex items-center gap-3 backdrop-blur-md transition-all duration-300 hover:scale-105">
        
        {/* Needle & Vinyl Group */}
        <div className="relative w-12 h-12 flex items-center justify-center">
          {/* Black Vinyl Disc */}
          <div 
            onClick={() => onPlayToggle(!isPlaying)}
            className={`w-12 h-12 bg-zinc-950 rounded-full border border-stone-800 flex items-center justify-center cursor-pointer shadow-md select-none relative overflow-hidden ${isPlaying ? 'animate-vinyl' : ''}`}
            style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
          >
            {/* Grooves */}
            <div className="absolute inset-1 rounded-full border border-zinc-900 opacity-60"></div>
            <div className="absolute inset-2 rounded-full border border-zinc-800 opacity-60"></div>
            <div className="absolute inset-3 rounded-full border border-zinc-900 opacity-60"></div>
            
            {/* Record Label Center */}
            <div className="w-5 h-5 rounded-full bg-rose-400 dark:bg-rose-600 flex items-center justify-center z-10">
              <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
            </div>
          </div>

          {/* Tonearm needle */}
          <div 
            className="absolute -top-1 -right-1 w-5 h-6 pointer-events-none transition-transform duration-500 origin-top-right"
            style={{
              transform: isPlaying ? 'rotate(15deg) translateY(1px)' : 'rotate(-10deg)',
            }}
          >
            {/* Arm Shaft */}
            <div className="w-0.5 h-5 bg-stone-400 shadow-sm mx-auto rounded-full"></div>
            {/* Arm Cartridge head */}
            <div className="w-1.5 h-2 bg-stone-600 rounded-sm mx-auto -mt-1 shadow"></div>
          </div>
        </div>

        {/* Info & Sound System Controls */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-rose-600 dark:text-rose-400 font-serif animate-pulse max-w-[120px] truncate">
              {isPlaying ? "Ed Sheeran's Photograph" : "Music Paused"}
            </span>
            <Music className={`w-3 h-3 text-rose-500 ${isPlaying ? 'animate-bounce' : ''}`} />
          </div>

          <div className="flex items-center gap-2 mt-1">
            <button
              onClick={() => onPlayToggle(!isPlaying)}
              className="p-1 rounded-full hover:bg-rose-50 dark:hover:bg-neutral-800 text-rose-600 dark:text-rose-400 transition"
              title={isPlaying ? "Pause Music" : "Play Music"}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={handleMuteToggle}
              className="p-1 rounded-full hover:bg-rose-50 dark:hover:bg-neutral-800 text-rose-600 dark:text-rose-400 transition"
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>

            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className="w-16 h-1 accent-rose-500 rounded-lg cursor-pointer bg-neutral-200 dark:bg-neutral-700"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
