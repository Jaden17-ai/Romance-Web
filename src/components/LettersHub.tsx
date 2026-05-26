import { useState, useEffect, FormEvent } from 'react';
import { Mail, Send, History, Heart, CheckCircle, Trash2 } from 'lucide-react';
import { LoveLetter } from '../types';

interface LettersHubProps {
  themeColor: string;
  emojiOptions: string[];
}

export default function LettersHub({ themeColor, emojiOptions }: LettersHubProps) {
  const [letters, setLetters] = useState<LoveLetter[]>([]);
  const [sender, setSender] = useState('');
  const [content, setContent] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('💖');
  const [success, setSuccess] = useState(false);

  // Initialize from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('monthiversary_letters');
    if (saved) {
      try {
        setLetters(JSON.parse(saved));
      } catch (err) {
        console.error(err);
      }
    } else {
      // Put some sweet starting letters from the couple
      const initialLetters: LoveLetter[] = [
        {
          id: 'initial-1',
          sender: 'Your Sweetheart',
          content: 'Happy 2nd Monthiversary! These past 60 days have been absolute magic. Every call, every laugh, and every message makes my heart flutter. Can’t wait for all our next milestones together. I love you to the stars and back!',
          timestamp: 'May 26, 2026',
          emoji: '💖',
        },
        {
          id: 'initial-2',
          sender: 'Me',
          content: 'Thank you for entering my life and filling it with so much warmth, kindness, and infinite laughter. You are my favorite person, and this website is a little token of my love for you! Happy 2-Month Anniversary!',
          timestamp: 'May 26, 2026',
          emoji: '🌹',
        }
      ];
      setLetters(initialLetters);
      localStorage.setItem('monthiversary_letters', JSON.stringify(initialLetters));
    }
  }, []);

  const handleSaveLetter = (e: FormEvent) => {
    e.preventDefault();
    if (!sender.trim() || !content.trim()) return;

    const newLetter: LoveLetter = {
      id: Date.now().toString(),
      sender: sender.trim(),
      content: content.trim(),
      timestamp: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      emoji: selectedEmoji,
    };

    const updated = [newLetter, ...letters];
    setLetters(updated);
    localStorage.setItem('monthiversary_letters', JSON.stringify(updated));

    // Clear and show success
    setSender('');
    setContent('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleDeleteLetter = (id: string) => {
    const updated = letters.filter((l) => l.id !== id);
    setLetters(updated);
    localStorage.setItem('monthiversary_letters', JSON.stringify(updated));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-serif">
      
      {/* Stationery Envelope Form */}
      <div className="lg:col-span-6 flex flex-col justify-between bg-amber-50/70 dark:bg-stone-900/40 p-6 rounded-3xl border-2 border-dashed border-rose-200 dark:border-rose-950 shadow-inner relative overflow-hidden">
        
        {/* Cute stamp decoration */}
        <div className="absolute top-4 right-4 w-12 h-14 border border-rose-300 dark:border-rose-900 bg-rose-50 dark:bg-stone-950/80 p-1 rounded-sm rotate-6 flex flex-col items-center justify-between select-none shadow">
          <span className="text-[8px] text-rose-500 font-bold tracking-widest leading-none">LOVE</span>
          <span className="text-lg">💌</span>
          <span className="text-[7px] text-rose-400 font-mono">05.26</span>
        </div>

        <form onSubmit={handleSaveLetter} className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Mail className="w-5 h-5 text-rose-500" />
            <h3 className="text-xl font-bold text-stone-800 dark:text-rose-100 font-serif">Write Me a Love Note</h3>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            Leave some sweet words before you step away from this magical station. They'll be preserved in our shared lockbox forever!
          </p>

          <div>
            <label className="block text-xs font-bold text-stone-600 dark:text-stone-300 uppercase tracking-wider mb-1">
              From (Your Name / Sweetheart)
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Your Princess, Chloe, Me"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              className="w-full px-4 py-2 border border-rose-200 dark:border-rose-950 rounded-xl bg-white/70 dark:bg-stone-950/40 text-stone-800 dark:text-rose-200 focus:outline-none focus:ring-1 focus:ring-rose-400 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-600 dark:text-stone-300 uppercase tracking-wider mb-1">
              Select our Letter Seal Emoji
            </label>
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {['💖', '🌸', '🧸', '🍷', '✨', '🌹', '💌', '🥐'].map((emoji) => (
                <button
                  type="button"
                  key={emoji}
                  onClick={() => setSelectedEmoji(emoji)}
                  className={`w-9 h-9 text-lg rounded-full flex items-center justify-center transition hover:scale-110 active:scale-95 cursor-pointer ${
                    selectedEmoji === emoji 
                      ? 'bg-rose-500 text-white shadow-md' 
                      : 'bg-white/80 dark:bg-stone-900 text-stone-700 border border-rose-100 dark:border-rose-950'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-600 dark:text-stone-300 uppercase tracking-wider mb-1">
              Your Letter Details
            </label>
            <textarea
              required
              rows={4}
              placeholder="Write anything sweet... e.g., 'Loved our virtual date yesterday!' or 'Let's eat pasta together tomorrow.' "
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-4 py-3 border border-rose-200 dark:border-rose-950 rounded-xl bg-white/70 dark:bg-stone-950/40 text-stone-800 dark:text-rose-200 focus:outline-none focus:ring-1 focus:ring-rose-400 text-sm italic"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-rose-500 hover:bg-rose-600 dark:bg-rose-600 dark:hover:bg-rose-700 text-white font-bold h-11 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition transform hover:scale-[1.01] active:scale-95 shadow-md shadow-rose-200/40 dark:shadow-none"
          >
            <Send className="w-4 h-4" /> Send and Seal Letter
          </button>
        </form>

        {success && (
          <div className="mt-4 p-3 bg-emerald-100/80 border border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-300 rounded-xl flex items-center gap-2 text-xs font-medium animate-cute-pulse">
            <CheckCircle className="w-4 h-4" /> Letter added to timeline! You are amazing.
          </div>
        )}
      </div>

      {/* History Timeline Columns */}
      <div className="lg:col-span-6 space-y-4 flex flex-col">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-rose-500" />
            <h3 className="text-xl font-bold text-stone-800 dark:text-rose-100 font-serif">Our Letterbox</h3>
          </div>
          <span className="text-xs font-mono bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 px-2.5 py-1 rounded-full uppercase tracking-wider font-bold">
            {letters.length} stored letters
          </span>
        </div>

        {/* letters listing container */}
        <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
          {letters.length === 0 ? (
            <div className="text-center py-10 border border-dashed border-stone-200 dark:border-stone-850 rounded-2xl">
              <span className="text-3xl">📭</span>
              <p className="text-stone-500 dark:text-stone-400 text-sm mt-3">The mailbox is currently empty. Write the first note!</p>
            </div>
          ) : (
            letters.map((letter) => (
              <div 
                key={letter.id} 
                className="bg-white/95 dark:bg-stone-900/90 border border-rose-100 dark:border-rose-950 p-4 rounded-2xl shadow-sm hover:shadow-md transition relative group overflow-hidden"
              >
                {/* letter seal badge icon */}
                <span className="absolute -top-1 -right-1 bg-rose-50 dark:bg-stone-950 w-8 h-8 rounded-bl-xl border-l border-b border-rose-100 dark:border-rose-950 flex items-center justify-center text-base">
                  {letter.emoji}
                </span>

                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-rose-100 dark:bg-rose-950 flex items-center justify-center text-[10px] text-rose-600 dark:text-rose-400">
                    💖
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-stone-800 dark:text-rose-200 leading-tight">From: {letter.sender}</h4>
                    <span className="text-[10px] text-stone-400 font-mono tracking-tighter">{letter.timestamp}</span>
                  </div>
                </div>

                <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed font-serif italic border-l-2 border-rose-200 dark:border-rose-900 plo-3 py-1 bg-stone-50/50 dark:bg-stone-950/20 pr-1 select-all">
                  "{letter.content}"
                </p>

                {/* delete capability for added items */}
                {!letter.id.toString().startsWith('initial') && (
                  <button
                    onClick={() => handleDeleteLetter(letter.id)}
                    className="absolute bottom-2.5 right-2.5 text-stone-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition duration-200 p-1 hover:bg-rose-50 dark:hover:bg-stone-950 rounded"
                    title="Delete note"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
