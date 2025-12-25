import { use, useEffect, useState } from "react";
import { shuffleArray } from "./shuffleArray";

import Card from "./Card";

//1 Prepare the Dataset
//2 Select Cards  (Click on it)
//2.1 ignore if its flipped or matched
//2.2 process to flip it ---> filtre it ---> compare it
//3 Compare 2 Cards
//3.1 if matched ignore
//3.2 verify the card imgUrl
//3.2.1 if ok (either card1 or  card2 (to find both))===> match : true
//3.2.2 if not ===>retry

function startGame(images) {
  const shuffled = shuffleArray(images);
  const result = [...shuffled, ...shuffled];
  return result;
}

function MemoryGame({ images }) {
  const initialCards = startGame(images).map((imgUrl, index) => ({
    id: index,
    imgUrl,
    isFlipped: false,
    isMatch: false,
  }));
  //States :
  const [cards, setCards] = useState(initialCards);

  function handleClickCard(card) {
    if (card.isFlipped || card.isMatch) return;
    //1 Flip the Card --(can refactor it into a function !)
    setCards((prev) => {
      //run along the array
      const newCards = prev.map((el) =>
        card.id === el.id ? { ...el, isFlipped: true } : el
      );

      //2 Filter the clicked one (on the updated array)
      const flippedCards = newCards.filter((c) => c.isFlipped && !c.isMatch);

      //3 check we need 2 flip
      if (flippedCards.length === 2) {
        handleMatchCards(flippedCards[0], flippedCards[1]);
      }

      return newCards;
    });
  }

  function handleMatchCards(fCard, sCard) {
    // optional defensive check
    if (fCard.isMatch || sCard.isMatch) return;

    if (fCard.imgUrl === sCard.imgUrl) {
      setCards((prev) => {
        return prev.map((card) =>
          card.id === fCard.id || card.id === sCard.id
            ? { ...card, isMatch: true }
            : card
        );
      });
    } else {
      //set timeout to play with the css
      setTimeout(() => {
        setCards((prev) => {
          return prev.map((c) =>
            c.id === fCard.id || c.id === sCard.id
              ? { ...c, isFlipped: false }
              : c
          );
        });
      }, 800);
    }
  }

  //AUTO RESET GAME
  useEffect(() => {
    if (cards.every((el) => el.isMatch === true)) {
      const newGame = startGame(images).map((imgUrl, index) => ({
        id: index,
        imgUrl,
        isFlipped: false,
        isMatch: false,
      }));
      setTimeout(() => {
        setCards(newGame);
      }, 500);
    }
  }, [cards]);

  return (
    <div className="memory-game">
      {cards.map((el) => (
        <Card
          onClick={() => handleClickCard(el)}
          key={el.id}
          image={el.imgUrl}
          isFlipped={el.isFlipped}
          isMatch={el.isMatch}
        />
      ))}
    </div>
  );
}

export default MemoryGame;
