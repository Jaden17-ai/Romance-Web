import { useState, useEffect } from 'react';
import { ROMANCE_THEMES } from './themes';
import { FloatingMemoryItem } from './types';
import FallingParticles from './components/FallingParticles';
import AudioPlayer from './components/AudioPlayer';
import UnlockScreen from './components/UnlockScreen';
import FloatingMemories from './components/FloatingMemories';
import LettersHub from './components/LettersHub';
import { 
  Heart, 
  MapPin, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle, 
  Sparkles, 
  BookOpen, 
  Music, 
  Smile, 
  Calendar, 
  Award,
  PenTool,
  MessageCircle,
  ThumbsUp,
  RotateCcw
} from 'lucide-react';

const heroImg = '/src/assets/images/love_hero_landscape_1779785080821.png';
const handsImg = '/src/assets/images/couple_hand_holding_1779785104048.png';
const sparklerImg = '/src/assets/images/couple_sparkler_1779785123569.png';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [activePage, setActivePage] = useState(1);
  const [themeIndex, setThemeIndex] = useState(0);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [doubleClickCount, setDoubleClickCount] = useState(0);
  const [themeToast, setThemeToast] = useState('');
  
  // Custom interactive date state count (Calculating of 2nd Monthiversary - e.g. 60 days of magic!)
  const daysInLove = 60; 

  const activeTheme = ROMANCE_THEMES[themeIndex];

  // Detect and set dynamic App URL from env or current window
  const appUrl = ((import.meta as any).env?.VITE_APP_URL || window.location.href).replace('/api', '');

  // Keep track of double click
  const handleDoubleClickButton = () => {
    // Increment theme index randomly
    const nextIndex = (themeIndex + 1) % ROMANCE_THEMES.length;
    setThemeIndex(nextIndex);
    
    // Play music once they interact with the sweet romantic button
    setIsPlayingMusic(true);

    // Show beautiful toast
    setThemeToast(`💕 Romance Style Unlocked: ${ROMANCE_THEMES[nextIndex].name}!`);
    setTimeout(() => {
      setThemeToast('');
    }, 4000);
  };

  // Safe manual bypass if user wants to play with count
  const handleSingleClickButton = () => {
    setDoubleClickCount((prev) => {
      if (prev === 1) {
        handleDoubleClickButton();
        return 0;
      }
      return prev + 1;
    });
    // Reset click count after a short timer to enforce genuine double click
    setTimeout(() => {
      setDoubleClickCount(0);
    }, 500);
  };

  const handlePageNext = () => {
    if (activePage < 5) setActivePage((p) => p + 1);
  };

  const handlePagePrev = () => {
    if (activePage > 1) setActivePage((p) => p - 1);
  };

  const currentThemeEmoji = activeTheme.emojiType;

  // Preparing image assets for floating page (Portraits + Landscapes)
  const floatingImages: FloatingMemoryItem[] = [
    {
      id: 'f1',
      imageUrl: heroImg,
      caption: "Our Warm Cozy Sunset Date 🌅",
      rotation: -5,
    },
    {
      id: 'f2',
      imageUrl: handsImg,
      caption: "Holding Hands, Feeling Warmth 💕",
      rotation: 6,
    },
    {
      id: 'f3',
      imageUrl: sparklerImg,
      caption: "Our Heartfelt Sparkler Spark ✨",
      rotation: -2,
    }
  ];

  // Render Lock Status
  if (!isUnlocked) {
    return (
      <UnlockScreen 
        onUnlock={() => {
          setIsUnlocked(true);
          // Play background music on unlock
          setIsPlayingMusic(true);
        }} 
        appUrl={appUrl} 
      />
    );
  }

  return (
    <div className={`min-h-screen relative flex flex-col justify-between transition-all duration-700 ease-in-out pb-4 overflow-x-hidden ${activeTheme.bgClass} ${activeTheme.fontFamily}`}>
      
      {/* Falling Particle Stars, Hearts or Blossom Petals falling */}
      <FallingParticles type={activeTheme.particles} />

      {/* Ed Sheeran Background Music Player Widget */}
      <AudioPlayer 
        isPlaying={isPlayingMusic} 
        onPlayToggle={setIsPlayingMusic} 
        themeColor={activeTheme.accentColor} 
      />

      {/* Floating global theme toast notification */}
      {themeToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-stone-900/95 dark:bg-rose-950/95 text-stone-100 px-6 py-3 rounded-2xl border-2 border-rose-300 dark:border-rose-900 flex items-center gap-2.5 shadow-2xl animate-bounce">
          <Sparkles className="text-yellow-400 w-5 h-5 animate-pulse" />
          <span className="text-sm font-semibold tracking-wide font-sans">{themeToast}</span>
        </div>
      )}

      {/* Header Panel */}
      <header className="max-w-6xl mx-auto w-full px-4 pt-6 pb-2 flex flex-col sm:flex-row items-center justify-between gap-4 z-10 relative">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-rose-500 rounded-full flex items-center justify-center text-white shadow-lg animate-cute-pulse text-xl">
            💝
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-stone-800 dark:text-rose-100 flex items-center gap-1.5">
              Sweet memories of Us <span className="text-xs font-mono font-medium py-0.5 px-2 bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-300 rounded-full">Month 2</span>
            </h1>
            <p className="text-xs text-stone-500 dark:text-stone-300">
              Happy 2nd Monthiversary - Our Interactive Love Book
            </p>
          </div>
        </div>

        {/* Global Progress Indicators (Hanging Locks tab selector) */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1">
          {[1, 2, 3, 4, 5].map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => setActivePage(pageNum)}
              className={`px-3 py-1.5 text-xs rounded-xl font-bold transition-all duration-300 cursor-pointer flex items-center gap-1 outline-none ${
                activePage === pageNum
                  ? 'bg-rose-500 text-white scale-110 shadow-md shadow-rose-300 dark:shadow-none'
                  : 'bg-white/70 dark:bg-stone-900/40 text-stone-600 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-900'
              }`}
            >
              <Heart className={`w-3 h-3 ${activePage === pageNum ? 'fill-current animate-ping' : ''}`} />
              <span className="hidden xs:inline">Page</span> {pageNum}
            </button>
          ))}
        </div>
      </header>

      {/* Main Pages Content Frame */}
      <main className="max-w-5xl mx-auto w-full px-4 py-4 flex-grow flex items-center justify-center z-10 relative">
        <div className={`w-full max-w-4xl p-6 md:p-8 rounded-3xl transition-all duration-500 ${activeTheme.cardClass}`}>
          
          {/* PAGE 1: If You Love Me Click Twice */}
          {activePage === 1 && (
            <div className="flex flex-col items-center justify-center text-center space-y-6 animate-fade-in">
              <span className="px-3.5 py-1.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 mx-auto">
                <Sparkles className="w-3.5 h-3.5" /> Welcome Sweetheart
              </span>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-800 dark:text-rose-200">
                Happy {daysInLove}-Day Monthiversary!
              </h2>

              {/* Sweet sunset scene generated photo inside elegant frame */}
              <div className="relative shadow-2xl rounded-2xl overflow-hidden border-4 border-white dark:border-stone-900 max-w-xl mx-auto group">
                <img
                  src={heroImg}
                  alt="Our Sunset Date illustration"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover max-h-[280px] group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end justify-center pb-3">
                  <p className="text-white text-xs font-serif italic tracking-wide select-none drop-shadow">
                    "Two months of incredible smiles, cozy nights, and sweet moments."
                  </p>
                </div>
              </div>

              <p className="text-sm text-stone-600 dark:text-stone-300 max-w-lg mx-auto leading-relaxed italic">
                They say time flies when you’re happy. These past two months with you have been proof of that. Every single conversation is a sweet memory preserved in my soul.
              </p>

              {/* Shuffler double-click heart button */}
              <div className="pt-4 flex flex-col items-center">
                <button
                  onDoubleClick={handleDoubleClickButton}
                  onClick={handleSingleClickButton}
                  className="px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-full font-bold text-base shadow-xl hover:shadow-2xl transition duration-300 transform hover:scale-105 active:scale-95 cursor-pointer relative overflow-hidden group flex items-center gap-2.5 outline-none"
                >
                  <Heart className="w-5 h-5 fill-current animate-cute-pulse group-hover:scale-110" />
                  <span>If you love me Click this Twice ❤️</span>
                  
                  {/* shine effect */}
                  <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/30 opacity-40 group-hover:animate-shine" />
                </button>

                <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-2">
                  Double Click to instantly change the romance design, playmusic, and light up stardust sparkles!
                </p>
                {doubleClickCount === 1 && (
                  <span className="text-xs text-rose-500 mt-1 font-bold animate-ping">Click once more!</span>
                )}
              </div>
            </div>
          )}

          {/* PAGE 2: Left Our Memory Photo, Right Love Letter */}
          {activePage === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center animate-fade-in font-serif">
              {/* Left Side: Polaroid Photo of hands */}
              <div className="md:col-span-5 flex justify-center">
                <div className="bg-white dark:bg-stone-900 p-4 pb-8 rounded-sm shadow-xl border border-stone-150 rotate-[-2deg] transition duration-300 hover:rotate-0 hover:scale-105 flex flex-col items-center max-w-[280px]">
                  {/* Photo container */}
                  <div className="w-full aspect-[3/4] bg-stone-100 rounded-sm overflow-hidden border border-stone-200/50">
                    <img
                      src={handsImg}
                      alt="Holding Hands Polaroid"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Tape decoration */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-yellow-200/60 dark:bg-yellow-950/40 rotate-1 shadow-sm border-dashed border-stone-300/40 border"></div>
                  
                  <h3 className="text-sm font-semibold text-stone-800 dark:text-rose-200 font-serif italic text-center mt-3 tracking-wide">
                    "Our cozy handholding magic."
                  </h3>
                  <span className="text-[10px] text-stone-400 font-mono tracking-tight text-center mt-1">Day 45 - Spring Evening</span>
                </div>
              </div>

              {/* Right Side: Love Letter Typing Style */}
              <div className="md:col-span-7 space-y-4">
                <div className="border-l-4 border-rose-400 dark:border-rose-900 pl-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-rose-500 font-sans">Beloved Letter</span>
                  <h3 className="text-2xl font-bold text-stone-800 dark:text-rose-100 leading-tight">To my Sweetheart,</h3>
                </div>

                <div className="text-stone-700 dark:text-stone-200 text-sm leading-relaxed space-y-3.5 italic max-h-[300px] overflow-y-auto pr-1">
                  <p>
                    Happy 2nd Monthiversary! I’m typing these words because my heart overflows whenever I think of you. Two months ago, we decided to build our beautiful universe step-by-step, and every single day has been brighter since.
                  </p>
                  <p>
                    I cherish the sound of your laugh, the comforting tone of your voice when you say goodnight, and the beautiful excitement you bring to everything. You make even the simplest texting sessions feel like absolute starlight.
                  </p>
                  <p>
                    Thank you for being my constant warm hug, my confidant, and the owner of my heart. Here's to 60 days of absolute magic, of hand-holding, of supporting each other, and a million more sweet chapters we have yet to write!
                  </p>
                  <p className="font-bold text-rose-600 dark:text-rose-400 font-sans not-italic text-right mt-3">
                    Yours and yours alone, ❤️
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* PAGE 3: Thank you letter for loving me with Some Romance Words */}
          {activePage === 3 && (
            <div className="space-y-6 animate-fade-in font-serif">
              <div className="text-center">
                <span className="px-3.5 py-1.5 rounded-full bg-rose-50 dark:bg-rose-950 text-rose-500 dark:text-rose-400 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 max-w-fit mx-auto">
                  <Award className="w-3.5 h-3.5" /> Gratitude & Sweets
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-stone-800 dark:text-rose-200 mt-2 leading-tight">
                  Thank You for Loving Me
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 italic">
                  "For the big things, the small things, and everything in between."
                </p>
              </div>

              {/* Custom Gratitude grids of warm notes */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4.5 pt-3">
                <div className="bg-rose-50/50 dark:bg-stone-900/30 p-4 rounded-xl border border-rose-100 dark:border-rose-950 transition hover:scale-105 duration-200">
                  <span className="text-3xl select-none">🌸</span>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-rose-600 dark:text-rose-400 mt-1 font-sans">Your Sweet Kindness</h4>
                  <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 italic">
                    Thank you for listening patiently to my late-night stories, laughing at my weak jokes, and always checking in on me with beautiful warm affection.
                  </p>
                </div>

                <div className="bg-indigo-50/50 dark:bg-stone-900/30 p-4 rounded-xl border border-indigo-100 dark:border-indigo-950 transition hover:scale-105 duration-200">
                  <span className="text-3xl select-none">🌟</span>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-650 dark:text-indigo-400 mt-1 font-sans">Making Me Smile</h4>
                  <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 italic">
                    Thank you for holding my dreams high, always believing in us, and inserting so much light on days when things felt a little dark.
                  </p>
                </div>

                <div className="bg-amber-50/50 dark:bg-stone-900/30 p-4 rounded-xl border border-amber-100 dark:border-amber-950 transition hover:scale-105 duration-200">
                  <span className="text-3xl select-none">🧸</span>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-amber-700 dark:text-amber-400 mt-1 font-sans">Being My Person</h4>
                  <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 italic">
                    Thank you for just being yourself. You are my home, my Favorite safe space, and the prettiest person to hold in my thoughts.
                  </p>
                </div>
              </div>

              {/* Romance Quotes Banner Slider */}
              <div className="text-center bg-rose-50/40 dark:bg-stone-950/30 p-4 rounded-2xl border-l-4 border-rose-500/80 mt-2">
                <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed font-semibold italic">
                  “I saw that you were perfect, and so I loved you. Then I saw that you were not perfect and I loved you even more.” — Angelita Lim
                </p>
              </div>
            </div>
          )}

          {/* PAGE 4: Floating Memory Photos & short letters */}
          {activePage === 4 && (
            <div className="space-y-4 animate-fade-in">
              <div className="text-center mb-1">
                <span className="px-3.5 py-1.5 rounded-full bg-rose-50 dark:bg-rose-950 text-rose-500 dark:text-rose-400 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 max-w-fit mx-auto">
                  <Smile className="w-3.5 h-3.5" /> Drag & Play Sandbox
                </span>
                <h2 className="text-2xl font-bold text-stone-800 dark:text-rose-200 mt-1 font-serif">
                  Floating Memories & Sweet Echoes
                </h2>
              </div>

              {/* Draggable photo interactive frame sandbox */}
              <FloatingMemories images={floatingImages} themeEmoji={currentThemeEmoji} />
            </div>
          )}

          {/* PAGE 5: Write Some Letter Before Leaving */}
          {activePage === 5 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center">
                <span className="px-3 py-1 bg-rose-50 dark:bg-rose-950 rounded-full text-xs font-bold text-rose-500 dark:text-rose-400 flex items-center gap-2 max-w-fit mx-auto">
                  <PenTool className="w-4 h-4" /> Letter Envelope Desk
                </span>
                <h2 className="text-2xl font-bold font-serif text-stone-800 dark:text-rose-200 mt-2">
                  Seal Your Love Before Leaving
                </h2>
              </div>

              {/* Letters Form & lockbox Timeline list */}
              <LettersHub themeColor={activeTheme.accentColor} emojiOptions={currentThemeEmoji} />
            </div>
          )}

          {/* Book Navigation Footer */}
          <div className="flex justify-between items-center border-t border-stone-200/50 dark:border-stone-800/50 pt-5 mt-6 relative z-10 select-none">
            <button
              onClick={handlePagePrev}
              disabled={activePage === 1}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-1 ${
                activePage === 1
                  ? 'opacity-40 pointer-events-none text-stone-405'
                  : 'bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:bg-stone-200'
              }`}
            >
              <ChevronLeft className="w-4 h-4" /> Prev Page
            </button>

            <span className="text-xs text-stone-400 font-mono tracking-wider font-semibold">
              PAGE {activePage} OF 5
            </span>

            <button
              onClick={handlePageNext}
              disabled={activePage === 5}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-1 ${
                activePage === 5
                  ? 'opacity-40 pointer-events-none text-stone-405'
                  : 'bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:bg-stone-200'
              }`}
            >
              Next Page <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </main>

      {/* Footer System details */}
      <footer className="max-w-6xl mx-auto w-full px-4 text-center z-10 relative mt-4">
        <p className="text-[10px] text-stone-400 dark:text-stone-500 font-serif italic flex items-center justify-center gap-1 leading-normal select-none">
          Two Months of Infinite Smiles, Soft Touches, and Starry Conversations. Designed with absolute devotion. 💍
        </p>
      </footer>
    </div>
  );
}
