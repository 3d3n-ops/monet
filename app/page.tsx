'use client'
import { useState } from "react";
import { useRouter } from "next/navigation";
import SubHeader from "./components/subHeader";

export default function Home() {
  const router = useRouter();
  const [journalEntries] = useState([
    {
      id: 1,
      title: "Introducing Monet",
      subtitle: "The creative writing studio for everyone...",
      date: "Today"
    },
    {
      id: 2,
      title: "Art is the cure to burnout",
      subtitle: "You are sick because you haven't created something...",
      date: "Yesterday"
    }
  ]);

  const handleNewEntry = () => {
    router.push('/post/new');
  };

  return (
    <div className="min-h-screen bg-[#E9D2A8] relative">
      {/* Top Right Login/Sign-up Button */}
      <div className="absolute top-6 right-6">
        <button className="bg-[#D4B896] hover:bg-[#C4A886] text-black px-6 py-2 rounded-full font-medium transition-colors duration-200">
          Login / Sign Up
        </button>
      </div>

      {/* Main Content Container */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="text-left mb-16">
          <h1 className="logo text-6xl md:text-7xl font-normal text-black mb-4">
            Monet
          </h1>
          <SubHeader />
        </div>

        {/* Journal Entries */}
        <div className="space-y-8 mb-16">
          {journalEntries.map((entry) => (
            <div key={entry.id} className="group cursor-pointer">
              {/* Placeholder Image */}
              <div className="w-full h-64 bg-[#FFEDCA] rounded-lg mb-4 transition-transform duration-200 group-hover:scale-[1.02] shadow-sm">
                {/* Placeholder content - could be replaced with actual journal preview */}
              </div>
              
              {/* Entry Details */}
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-black">
                  {entry.title}
                </h2>
                <p className="text-black/70 font-normal">
                  {entry.subtitle}
                </p>
                <p className="text-sm text-black/50">
                  {entry.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Journal Entry Button - Bottom Right */}
      <div className="fixed bottom-6 right-6">
        <button 
          onClick={handleNewEntry}
          className="bg-[#D4B896] hover:bg-[#C4A886] text-black px-6 py-3 rounded-full font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          + New Journal Entry
        </button>
      </div>
    </div>
  );
}
