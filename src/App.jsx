import React, { useState } from 'react';
import earthsImage from './earths.jpg'; 
import cardBackgroundImage from './earths.jpg'; 
import './App.css';

const flashcards = [
  { front: 'Where does Earth come in the order of planets orbiting the sun?', back: 'Third' },
  { front: 'Roughly what percentage of the Earth’s surface is covered with water?', back: '71%' },
  { front: 'What is the most abundant gas in the Earth’s atmosphere?', back: 'Nitrogen' },
  { front: 'What are the four agents of erosion?', back: 'Gravity, glaciers, wind, water' },
  { front: 'The entire arrangement of horizons are called', back: 'Profiles' },
  { front: 'Process by which rocks break down as a result of chemical reactions', back: 'Chemical Weathering' },
  { front: 'Constant erosion reduces the __________ of the soil by removing the A horizon, which contains humus.', back: 'fertility' },
  { front: 'The slow, downslope flow of soil saturated with water over hard or frozen layers in areas surrounding glaciers at high elevations is called', back: 'Solifuction' },
  { front: 'Found in western half of U.S. where rainfall is less than 25 inches a year, basic soil.', back: 'Pedocal' },
  { front: 'Found in the eastern half of the U.S. where amount of rainfall exceeds 25 inches a year, a lot of vegetation and acidic soil.', back: 'Pedalfers' },
];

function App() {
  const [currentCard, setCurrentCard] = useState(0);
  const [showFront, setShowFront] = useState(true);
  const [guess, setGuess] = useState('');
  const [isCorrect, setIsCorrect] = useState(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const flipCard = () => {
    if (hasSubmitted) {
      setShowFront(!showFront);
      setHasSubmitted(false);
    }
  };

  const nextCard = () => {
    setCurrentCard((currentCard + 1) % flashcards.length);
    setShowFront(true);
    setIsCorrect(null);
    setGuess('');
  };

  const previousCard = () => {
    setCurrentCard((currentCard - 1 + flashcards.length) % flashcards.length);
    setShowFront(true);
    setIsCorrect(null);
    setGuess('');
  };

  const getCardColor = (index) => {
    if (index < 3) return '#90ee90'; 
    if (index < 6) return '#ffff99'; 
    return '#ff7f7f'; 
  };

  const checkAnswer = () => {
    if (guess.toLowerCase() === flashcards[currentCard].back.toLowerCase()) {
      setIsCorrect(true);
    } else {
      setIsCorrect(false);
    }
    setHasSubmitted(true);
  };

  const handleGuessChange = (event) => {
    setGuess(event.target.value);
  };

  return (
    <div style={{ backgroundImage: `url(${earthsImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <h1>Rock & Roll: Mastering Earth Science One Flash at a Time</h1>
      <p style={{ fontWeight: 'bold', color: 'black', fontSize: '20px' }}>This is a fun and interactive way to learn about Earth Science. Click on the 10 cards to flip them and learn something new!</p>
      <div id="card" onClick={flipCard} style={{ width: '400px', height: '400px', border: '1px solid black', perspective: '1000px', backgroundImage: `url(${cardBackgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', textAlign: 'center', transition: 'transform 0.8s', transformStyle: 'preserve-3d', transform: showFront ? 'rotateY(0)' : 'rotateY(180deg)' }}>
          <div style={{ position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden', backgroundColor: getCardColor(currentCard), display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '24px', fontWeight: 'bold', color: 'black' }}>
            {flashcards[currentCard].front}
          </div>
          <div style={{ position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden', backgroundColor: getCardColor(currentCard), display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '24px', fontWeight: 'bold', color: 'black', transform: 'rotateY(180deg)' }}>
            {flashcards[currentCard].back}
          </div>
        </div>
      </div>
      <input type="text" value={guess} onChange={handleGuessChange} placeholder="Enter your guess here" />
      <button onClick={checkAnswer}>Submit</button>
      {hasSubmitted && (
        <p>{isCorrect ? 'Correct!' : 'Incorrect, try again.'}</p>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '400px', marginTop: '20px' }}>
        <button id="prev" onClick={previousCard}>Previous</button>
        <button id="next" onClick={nextCard}>Next</button>
      </div>
    </div>
  );
}

export default App;