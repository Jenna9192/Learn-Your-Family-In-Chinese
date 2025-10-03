import { useState } from 'react'
import './App.css'

function App() {
  const cards = [
    { question: "妈妈 (māma)", answer: "Mother" },
    { question: "爸爸 (bàba)", answer: "Father" },
    { question: "哥哥 (gēge)", answer: "Older Brother" },
    { question: "弟弟 (dìdi)", answer: "Younger Brother" },
    { question: "姐姐 (jiějie)", answer: "Older Sister" },
    { question: "妹妹 (mèimei)", answer: "Younger Sister" },
    { question: "爷爷 (yéye)", answer: "Grandfather (paternal)" },
    { question: "奶奶 (nǎinai)", answer: "Grandmother (paternal)" },
    { question: "外公 (wàigōng)", answer: "Grandfather (maternal)" },
    { question: "外婆 (wàipó)", answer: "Grandmother (maternal)" },
  ];

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [guess, setGuess] = useState('');
  const [feedback, setFeedback] = useState(null);

  const handleFlip = () => {
    setFlipped(!flipped);
  };

  const handleNext = () => {
    if (index < cards.length - 1) {
      setIndex(index + 1);
      setFlipped(false);
      setGuess("");
      setFeedback(null);
    }
  };

  const handlePrev = () => {
    if (index > 0) {
      setIndex(index - 1);
      setFlipped(false);
      setGuess("");
      setFeedback(null);
    }
  };

  const handleSubmit = () => {
    if (guess.trim().toLowerCase() === cards[index].answer.toLowerCase()) {
      setFeedback("correct");
    } else {
      setFeedback("incorrect");
    }

  };

  const currCard = cards[index];

  return (
    <div className="App">
      <div className="header">
        <h1>Chinese Vocabulary: Family Members</h1>
        <p>Learn basic family member terms in Chinese.</p>
        <p>Number of Cards: {cards.length}</p>
      </div>

      <div className={`card ${flipped ? "flipped" : ""}` } onClick={handleFlip}>
        <div className="card-inner">
          <div className="card-front">
            <p>{currCard.question}</p>
          </div>
          <div className="card-back">
            <p>{currCard.answer}</p>
          </div>
        </div>
      </div>

      <div className='guess'>
         <input
          type="text"
          placeholder="Enter your guess..."
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          className={feedback || ""}
        />
        <button onClick={handleSubmit}>Submit</button>
      </div>

      <div className="buttons">
        <button onClick={handlePrev} disabled={index === 0}>
          Previous
        </button>
        <button onClick={handleNext} disabled={index === cards.length - 1}>
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
