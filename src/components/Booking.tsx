// Booking Box
import { useState, type ChangeEvent } from 'react';

export default function BookingBox() {
  const [checkIn, setCheckIn] = useState<string>('2026-06-15');
  const [checkOut, setCheckOut] = useState<string>('2026-06-20');
  const [guests, setGuests] = useState<string>('2');

  return (
    <div id="booking" className="bg-card border border-white/10 p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
      <div className="flex flex-col px-2">
        <label className="text-xs text-zinc-400 font-medium mb-1">When are you arriving?</label>
        <input 
          type="date" 
          value={checkIn} 
          onChange={(e: ChangeEvent<HTMLInputElement>) => setCheckIn(e.target.value)}
          className="bg-transparent text-white text-sm font-semibold focus:outline-none w-full cursor-pointer white-calendar-icon"
        />
      </div>
      
      <div className="flex flex-col px-2 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0">
        <label className="text-xs text-zinc-400 font-medium mb-1">When are you leaving?</label>
        <input 
          type="date" 
          value={checkOut} 
          onChange={(e: ChangeEvent<HTMLInputElement>) => setCheckOut(e.target.value)}
          className="bg-transparent text-white text-sm font-semibold focus:outline-none w-full cursor-pointer white-calendar-icon"
        />
      </div>
      
      <div className="flex flex-col px-2 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0">
        <label className="text-xs text-zinc-400 font-medium mb-1">How many guests?</label>
        <select 
          value={guests} 
          onChange={(e: ChangeEvent<HTMLSelectElement>) => setGuests(e.target.value)}
          className="bg-transparent text-white text-sm font-semibold focus:outline-none w-full cursor-pointer appearance-none"
        >
          <option value="1" className="bg-neutral-900 text-white">1 Guest</option>
          <option value="2" className="bg-neutral-900 text-white">2 Guests</option>
          <option value="4" className="bg-neutral-900 text-white">Family Suite (Up to 4)</option>
        </select>
      </div>
      
      <button className="bg-accent hover:bg-dark hover:text-accent text-black h-full py-4 text-xs font-bold uppercase tracking-widest transition-colors mt-2 md:mt-0">
        Check Availability Dates
      </button>
    </div>
  );
}