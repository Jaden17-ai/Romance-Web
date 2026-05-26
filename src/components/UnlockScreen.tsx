import { useState, useEffect } from 'react';
import { Lock, Smartphone, RefreshCw, Sparkles, AlertCircle, Heart } from 'lucide-react';

interface UnlockScreenProps {
  onUnlock: () => void;
  appUrl: string;
}

export default function UnlockScreen({ onUnlock, appUrl }: UnlockScreenProps) {
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [qrLoaded, setQrLoaded] = useState(false);
  const [unlockedState, setUnlockedState] = useState(false);

  // Suggested code on screen or anniversary
  const defaultPasscode = '0326'; // e.g. March 26, standard romantic date

  const handleKeyPress = (num: string) => {
    if (passcode.length < 4) {
      setPasscode((p) => p + num);
      setErrorMsg('');
    }
  };

  const handleBackspace = () => {
    setPasscode((p) => p.slice(0, -1));
  };

  const handleClear = () => {
    setPasscode('');
  };

  const handleSubmit = (overrideCode?: string) => {
    const codeToVerify = overrideCode || passcode;
    if (!codeToVerify) {
      setErrorMsg('Please enter a sweetheart code or scan the QR!');
      return;
    }

    setUnlockedState(true);
    setTimeout(() => {
      onUnlock();
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-rose-50 via-rose-100 to-pink-200 dark:from-stone-900 dark:via-rose-950 dark:to-stone-900 flex items-center justify-center p-4 relative overflow-hidden font-serif">
      
      {/* Absolute hearts background decorative */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-[10%] left-[20%] text-6xl animate-bounce" style={{ animationDuration: '6s' }}>💖</div>
        <div className="absolute bottom-[20%] right-[15%] text-5xl animate-bounce" style={{ animationDuration: '4s' }}>🧸</div>
        <div className="absolute top-[60%] left-[8%] text-4xl animate-bounce" style={{ animationDuration: '5s' }}>🌸</div>
        <div className="absolute bottom-[70%] right-[25%] text-5xl animate-bounce" style={{ animationDuration: '7s' }}>✨</div>
      </div>

      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/80 dark:bg-stone-950/90 backdrop-blur-xl p-6 md:p-10 rounded-3xl shadow-2xl shadow-rose-200/50 dark:shadow-none border border-rose-100 dark:border-rose-950/50 relative z-10 transition-all duration-300">
        
        {/* Left Column: QR Code scanner for Login */}
        <div className="flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-rose-100 dark:border-rose-950 pb-8 md:pb-0 md:pr-8">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Smartphone className="w-3.5 h-3.5" /> Mobile Scan Access
            </span>
            <h2 className="text-2xl font-bold text-stone-800 dark:text-rose-200">QR Login Link</h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-[280px] mx-auto">
              Scan with your phone to sync love notes & view this romantic memory book directly on mobile!
            </p>
          </div>

          <div className="relative p-4 bg-white dark:bg-stone-900 rounded-2xl shadow-inner shadow-rose-50 border-2 border-rose-200 dark:border-rose-900 w-[220px] h-[220px] flex items-center justify-center overflow-hidden">
            {/* Real QR Code API fetching standard QR using public QR Server encode to APP_URL */}
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(appUrl)}&color=e11d48&bgcolor=ffffff`}
              alt="Romantic Login QR Link"
              referrerPolicy="no-referrer"
              className={`w-full h-full transition-opacity duration-500 ${qrLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setQrLoaded(true)}
            />
            {!qrLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-rose-400">
                <RefreshCw className="w-8 h-8 animate-spin" />
                <span className="text-xs mt-2">Generating Love QR...</span>
              </div>
            )}
            
            {/* Hearts floating pulse overlays */}
            <div className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center animate-cute-pulse text-[10px] text-white">💖</div>
          </div>

          <div className="mt-5 text-center">
            <button 
              onClick={() => {
                setPasscode('02');
                handleSubmit('02');
              }}
              className="text-xs text-rose-600 hover:text-rose-500 dark:text-rose-400 font-medium underline cursor-pointer hover:scale-105 transition duration-200 inline-flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" /> Quick bypass QR & Log In directly
            </button>
          </div>
        </div>

        {/* Right Column: Passcode Unlock Screen */}
        <div className="flex flex-col justify-center pt-4 md:pt-0">
          <div className="text-center mb-6">
            <div className="mx-auto w-12 h-12 rounded-full bg-rose-50 dark:bg-rose-950 flex items-center justify-center mb-3">
              <Lock className="w-5 h-5 text-rose-500 dark:text-rose-400" />
            </div>
            <h2 className="text-2xl font-bold text-stone-800 dark:text-rose-100">Unlock Memory Book</h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              Enter our secret anniversary day (Hint: month & day like <span className="font-mono underline">0326</span> or <span className="font-mono">0327</span>)
            </p>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mb-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className={`w-4 h-4 rounded-full border-2 transition-all duration-200 ${
                  index < passcode.length
                    ? 'bg-rose-500 border-rose-500 scale-125 shadow-lg shadow-rose-400/50'
                    : 'border-rose-300 dark:border-rose-700 bg-transparent'
                }`}
              />
            ))}
          </div>

          {/* Numeric Keypad */}
          <div className="grid grid-cols-3 gap-3 max-w-[260px] mx-auto w-full">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
              <button
                key={num}
                onClick={() => handleKeyPress(num)}
                disabled={unlockedState}
                className="w-16 h-16 rounded-full bg-rose-50/50 dark:bg-stone-900 border border-rose-100/30 dark:border-rose-950/60 flex items-center justify-center text-lg font-bold text-stone-800 dark:text-rose-200 hover:bg-rose-100 dark:hover:bg-rose-950 hover:scale-105 active:scale-95 transition-all outline-none"
              >
                {num}
              </button>
            ))}
            <button
              onClick={handleClear}
              disabled={unlockedState}
              className="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-900 text-xs text-stone-500 dark:text-stone-400 font-semibold flex items-center justify-center hover:bg-stone-200 hover:scale-105 active:scale-95 transition-all"
            >
              Clear
            </button>
            <button
              onClick={() => handleKeyPress('0')}
              disabled={unlockedState}
              className="w-16 h-16 rounded-full bg-rose-50/50 dark:bg-stone-900 border border-rose-100/30 dark:border-rose-950/60 flex items-center justify-center text-lg font-bold text-stone-800 dark:text-rose-200 hover:bg-rose-100 dark:hover:bg-rose-950 hover:scale-105 active:scale-95 transition-all"
            >
              0
            </button>
            <button
              onClick={handleBackspace}
              disabled={unlockedState}
              className="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-900 text-xs text-stone-500 dark:text-stone-400 font-semibold flex items-center justify-center hover:bg-stone-200 hover:scale-105 active:scale-95 transition-all"
            >
              ⌫
            </button>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col gap-2 max-w-[260px] mx-auto w-full">
            <button
              onClick={() => handleSubmit()}
              disabled={unlockedState}
              className="w-full h-11 bg-rose-500 hover:bg-rose-600 dark:bg-rose-600 dark:hover:bg-rose-700 rounded-xl font-bold text-white flex items-center justify-center gap-2 shadow-lg shadow-rose-300 dark:shadow-none hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
            >
              <Heart className="w-4 h-4" /> Log In
            </button>
            
            {errorMsg && (
              <div className="text-xs text-rose-500 dark:text-rose-400 flex items-center gap-1 justify-center mt-2 animate-bounce">
                <AlertCircle className="w-3 H-3" /> {errorMsg}
              </div>
            )}
          </div>
        </div>
      </div>

      {unlockedState && (
        <div className="absolute inset-0 bg-white dark:bg-stone-950 flex flex-col items-center justify-center z-50 text-center animate-fade-in transition duration-1000">
          <Heart className="w-16 h-16 text-rose-500 animate-bounce" />
          <h1 className="text-3xl font-bold text-rose-600 mt-4 animate-pulse">Opening our Book of Love... 💖</h1>
          <p className="text-stone-400 mt-2 text-sm italic font-serif">Prepare your heart for a sweet journey!</p>
        </div>
      )}
    </div>
  );
}
