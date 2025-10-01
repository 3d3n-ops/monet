'use client'
import { useState, useEffect } from 'react';

const subHeaderMessages = [
    // Encouraging & Inspirational
    "The creative writing studio for everyone",
    "Bring your thoughts to life",
    "Write your way to freedom",
    "Express yourself, the world is waiting to hear your voice",
    "Your words have the power to change everything",
    "Every great story starts with a single word",
    "Dare to be different, dare to be you",
    "Turn your thoughts into art",
    "The world needs your unique voice",
    "Write like nobody's watching",
    
    // Inquisitive & Thought-provoking
    "What will you write today?",
    "What's on your mind, today?",
    "What story are you hiding?",
    "What if your words could change someone's life?",
    "What would you say if you weren't afraid?",
    "What dreams are you ready to share?",
    "What truth are you waiting to tell?",
    "What adventure lives in your imagination?",
    "What would you write if you had no limits?",
    "What story is begging to be told?",
    
    // Strong & Bold
    "Creative rebels, gather here!",
    "The canvas for your wildest fantasies",
    "The workshop for your thoughts",
    "Matisse had an easel, Carravagio had a brush, Monet had a pen, you have a keyboard. Write!",
    "Bach had an organ, Mozart had a piano, Paganini had a violin, you have Monet. Create!",
    "Break the silence, break the mold",
    "Your words are weapons of mass creation",
    "Write with fire, think with passion",
    "The revolution starts with your pen",
    "Make them listen, make them feel"
];

interface SubHeaderProps {
    className?: string;
}

export default function SubHeader({ className = "" }: SubHeaderProps) {
    const [currentMessage, setCurrentMessage] = useState("");
    const [messageIndex, setMessageIndex] = useState(0);
    const [isTyping, setIsTyping] = useState(true);
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
        const currentText = subHeaderMessages[messageIndex];
        
        if (isTyping) {
            if (charIndex < currentText.length) {
                const timeout = setTimeout(() => {
                    setCurrentMessage(currentText.slice(0, charIndex + 1));
                    setCharIndex(charIndex + 1);
                }, 50); // Typing speed
                return () => clearTimeout(timeout);
            } else {
                // Finished typing, wait before erasing
                const timeout = setTimeout(() => {
                    setIsTyping(false);
                }, 3500); // Pause before erasing
                return () => clearTimeout(timeout);
            }
        } else {
            // Erasing
            if (charIndex > 0) {
                const timeout = setTimeout(() => {
                    setCurrentMessage(currentText.slice(0, charIndex - 1));
                    setCharIndex(charIndex - 1);
                }, 30); // Erasing speed (faster than typing)
                return () => clearTimeout(timeout);
            } else {
                // Finished erasing, move to next message
                setIsTyping(true);
                setMessageIndex((prevIndex) => (prevIndex + 1) % subHeaderMessages.length);
            }
        }
    }, [charIndex, isTyping, messageIndex]);

    return (
        <p className={`text-lg text-black/80 font-medium ${className}`}>
            {currentMessage}
            <span className="animate-pulse">|</span>
        </p>
    );
}