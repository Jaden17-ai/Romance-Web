import { useState, MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Heart, Stars, Sparkles, Smile, MessageCircle } from 'lucide-react';
import { FloatingMemoryItem } from '../types';

interface FloatingMemoriesProps {
  images: FloatingMemoryItem[];
  themeEmoji: string[];
}

export default function FloatingMemories({ images, themeEmoji }: FloatingMemoriesProps) {
  const [letters, setLetters] = useState([
    { id: 'l1', text: "The sound of your laugh is my sweetest melody.", color: 'bg-yellow-50 dark:bg-yellow-950/40 border-yellow-250' },
    { id: 'l2', text: "Happy 2nd Monthiversary! Holding you close is my favorite place in the world.", color: 'bg-rose-50 dark:bg-rose-950/40 border-rose-250' },
    { id: 'l3', text: "I promise to love you more with each rising sun.", color: 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-250' },
    { id: 'l4', text: "You make my grey skies turn to soft baby pinks.", color: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-250' },
    { id: 'l5', text: "Loved you yesterday, love you still, always have, always will. 💖", color: 'bg-pink-50 dark:bg-pink-950/40 border-pink-250' },
  ]);

  const [poppedEmojis, setPoppedEmojis] = useState<{ id: number; char: string; x: number; y: number }[]>([]);

  const triggerEmojiPop = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const chosenChar = themeEmoji[Math.floor(Math.random() * themeEmoji.length)];
    const newPop = {
      id: Date.now(),
      char: chosenChar,
      x,
      y,
    };

    setPoppedEmojis((prev) => [...prev, newPop]);

    // Cleanup after 1s
    setTimeout(() => {
      setPoppedEmojis((prev) => prev.filter((item) => item.id !== newPop.id));
    }, 1000);
  };

  return (
    <div 
      className="relative w-full h-[550px] border border-dashed border-rose-200/60 dark:border-rose-900/60 rounded-3xl overflow-hidden cursor-crosshair group bg-stone-50/40 dark:bg-stone-950/30"
      onClick={triggerEmojiPop}
    >
      {/* Dynamic Instruction Overlay */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-white/80 dark:bg-stone-900/85 backdrop-blur-md px-4 py-1.5 rounded-full border border-rose-100 dark:border-rose-950 text-xs text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-1.5 z-10 pointer-events-none transition duration-300 shadow-sm shadow-rose-100 dark:shadow-none animate-cute-pulse">
        <Sparkles className="w-3.5 h-3.5" /> Drag anything & Click the canvas to trigger sweet love emojis!
      </div>

      {/* Real-time Emoji Pop Container */}
      {poppedEmojis.map((emoji) => (
        <span
          key={emoji.id}
          className="absolute z-40 text-3xl pointer-events-none select-none animate-ping duration-1000"
          style={{ left: emoji.x - 15, top: emoji.y - 15 }}
        >
          {emoji.char}
        </span>
      ))}

      {/* Floating interactive memories list (Draggable) */}
      {images.map((item, index) => {
        // Form random grid positions across quadrants so they don't block each other
        const leftArr = [8, 48, 12];
        const topArr = [15, 8, 45];
        return (
          <motion.div
            key={item.id}
            drag
            dragConstraints={{ left: 10, right: 380, top: 10, bottom: 250 }}
            className="absolute z-20 cursor-grab active:cursor-grabbing p-3 pb-6 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-lg hover:shadow-2xl transition-shadow rounded-sm w-[150px] xs:w-[180px]"
            initial={{ 
              x: leftArr[index % leftArr.length] * 4, 
              y: topArr[index % topArr.length] * 4,
              rotate: item.rotation 
            }}
            whileDrag={{ scale: 1.08, zIndex: 30 }}
          >
            <div className="bg-stone-100 dark:bg-stone-950 rounded overflow-hidden aspect-square relative">
              <img
                src={item.imageUrl}
                alt={item.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded pointer-events-none"
              />
              <div className="absolute top-1 right-1 bg-white/70 backdrop-blur-sm rounded-full w-5 h-5 flex items-center justify-center text-[10px]">
                💖
              </div>
            </div>
            <div className="mt-3 font-serif italic text-xs text-stone-600 dark:text-stone-300 text-center tracking-tight leading-tight select-none">
              {item.caption}
            </div>
          </motion.div>
        );
      })}

      {/* Short letter stickers (Draggable) */}
      {letters.map((note, idx) => {
        const xPos = [55, 12, 60, 25, 68];
        const yPos = [55, 65, 15, 38, 70];
        return (
          <motion.div
            key={note.id}
            drag
            dragConstraints={{ left: 10, right: 380, top: 10, bottom: 280 }}
            className={`absolute z-10 cursor-grab active:cursor-grabbing p-4 rounded-2xl ${note.color} border-2 border-dashed shadow-md hover:shadow-xl w-[150px] xs:w-[170px] select-none`}
            initial={{
              x: xPos[idx] * 5.2,
              y: yPos[idx] * 4.2,
              rotate: (idx * 6) - 15,
            }}
            whileDrag={{ scale: 1.1, zIndex: 30 }}
          >
            <div className="flex items-center gap-1.5 mb-2 border-b border-rose-100 dark:border-rose-950 pb-1">
              <MessageCircle className="w-3 h-3 text-rose-500" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-rose-500">Love Note</span>
            </div>
            <p className="font-serif italic text-xs leading-relaxed text-stone-700 dark:text-stone-200">
              "{note.text}"
            </p>
          </motion.div>
        );
      })}

      {/* Floating decorative canvas backgrounds */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-stone-50/10 pointer-events-none flex items-center justify-center">
        <div className="text-rose-200 dark:text-rose-950/20 text-[10vw] font-black pointer-events-none opacity-20 select-none">
          Two Months of Us 💍
        </div>
      </div>
    </div>
  );
}
