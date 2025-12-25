import { useEffect, useState } from "react";
import Card from "./Card";

export default function MemoryGame({ images }) {
  const [firstFlip, setFirstFlip] = useState(null);
  const [secondFlip, setSecondFlip] = useState(null);
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState(false);
  const [flippedCards, setFlippedCards] = useState({}); // { 0 : true  , 1 : false } card status

  function handleVerify(a, b) {
    return a === b;
  }

  function handleGame(image, index) {
    //if flipped ignore
    if (flippedCards[index]) return;

    // flip card
    setFlippedCards((prev) => ({ ...prev, [index]: true }));

    if (!firstFlip) {
      setFirstFlip({ image, index });
      return;
    }

    if (!secondFlip) {
      setSecondFlip({ image, index });
    }
  }

  useEffect(() => {
    if (!firstFlip || !secondFlip) return;

    const isMatch = handleVerify(firstFlip.image, secondFlip.image);

    if (isMatch) {
      console.log("matching yey");
      setScore((s) => s + 1);
    } else {
      // clear
      setTimeout(() => {
        setFlippedCards((prev) => ({
          ...prev,
          [firstFlip.index]: false,
          [secondFlip.index]: false,
        }));
      }, 1000);
    }

    setTimeout(() => {
      setFirstFlip(null);
      setSecondFlip(null);
    }, 1000);
  }, [firstFlip, secondFlip]);

  useEffect(() => {
    if (score === images.length / 2) {
      setIsCorrect(true);
      console.log("reset all");
    }
  }, [score]);

  return (
    <div className="memory-game">
      {images.map((el, index) => (
        <Card
          key={index}
          index={index} //index
          image={el}
          handleGame={handleGame}
          isFlipped={!!flippedCards[index]}
          isCorrect={isCorrect}
        />
      ))}
      <h3>{score}</h3>
    </div>
  );
}
