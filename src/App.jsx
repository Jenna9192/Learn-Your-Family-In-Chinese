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

  const handleFlip = () => {
    setFlipped(!flipped);
  }

  const currCard = cards[index];

  const handleNext = () => {
    let randomIndex = Math.floor(Math.random() * cards.length);

    while (randomIndex === index && cards.length > 1) {
      randomIndex = Math.floor(Math.random() * cards.length);
    }

    setIndex(randomIndex);
    setFlipped(false); 
  }

  return (
    <div className='App'>
      <div className='header'>
        <h1>Chinese Vocabulary: Family Members</h1>
        <p>Learn basic family member terms in Chinese.</p>
        <p>Number of Cards: 10</p>

      </div>
      <div className={`card ${flipped ? "flipped" : ""}`} onClick={handleFlip}>
        <div className="card-inner">
          <div className="card-front">
            <p>{currCard.question}</p>
          </div>
          <div className="card-back">
            <p>{currCard.answer}</p>
          </div>
        </div>
      </div>

      <button onClick={handleNext}> Next </button>

    </div>
  )
}

export default App
