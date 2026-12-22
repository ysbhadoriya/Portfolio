import React, { useState, useEffect, useRef } from "react";
import "./WordLoop.css"; 

const Typewriter = () => {
  const phrases = [
    "FULL-STACK DEVELOPER",
    "Learning by Building",
    "Creating User-Centric Experiences",
    "Dream. Build. Deploy. Repeat.",
  ];

  const [displayedText, setDisplayedText] = useState("");
  const phraseIndexRef = useRef(0);
  const wordIndexRef = useRef(0);
  const isDeletingRef = useRef(false);
  const currentWordsRef = useRef([]);

  useEffect(() => {
    let timer;

    const type = () => {
      const currentPhrase = phrases[phraseIndexRef.current];
      const fullPhraseWords = currentPhrase.split(" ");

      if (isDeletingRef.current) {
       
        currentWordsRef.current.pop();
      } else {
        
        currentWordsRef.current.push(fullPhraseWords[wordIndexRef.current]);
        wordIndexRef.current++;
      }

      // State update karein screen par dikhane ke liye
      setDisplayedText(currentWordsRef.current.join(" "));

      // Speed control variables (in milliseconds)
      let currentSpeed = isDeletingRef.current ? 150 : 250;

      // Agar poori line print ho chuki hai
      if (!isDeletingRef.current && wordIndexRef.current === fullPhraseWords.length) {
        currentSpeed = 2000; // Poori line dikhne ke baad 2 second ka pause
        isDeletingRef.current = true;
      } 
      // Agar poori line delete ho chuki hai
      else if (isDeletingRef.current && currentWordsRef.current.length === 0) {
        isDeletingRef.current = false;
        wordIndexRef.current = 0;
        
        // Agli line par move karein, agar khatam ho jaye toh loop karein
        phraseIndexRef.current = (phraseIndexRef.current + 1) % phrases.length;
        currentSpeed = 500; // Nayi line shuru hone se pehle ka pause
      }

      timer = setTimeout(type, currentSpeed);
    };

    // Effect start karein
    timer = setTimeout(type, 500);

    // Cleanup function memory leaks se bachne ke liye
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="typewriter-container">
      <span className="text">{displayedText}</span>
      <span className="cursor"></span>
    </div>
  );
};

export default Typewriter;