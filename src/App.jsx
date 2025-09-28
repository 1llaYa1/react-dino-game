import { useEffect, useState, useRef } from 'react'
import './App.css'

import Character from './Character/Character';
import CactusSpawner from './CactusSpawner/CactusSpawner';

function App() {
  
  const [state, setState] = useState(0); // 0 - not started; 1 - running; 2 - death
  const startingAnimationDuration = 5;
  const minimumAnimationDuration = 1;
  const scoreMultiplier = 0.001;
  
  //Jump

  const airTime = 1000;
  const jumpHeight = 8;
  const [jump, setJump] = useState(false);

  const triggerJump = () => {
    if (jump) return;
    switch(state){
      case 0:
        triggerStart();
        break;
      case 1:
        setJump(true);
        setTimeout(() => {
          setJump(false);
        }, airTime - 50);
        break;
      case 2:
        triggerRestart();
        break;
    }
  }

  //Score Counter

  const [score, setScore] = useState(0);
  const [topScore, setTopScore] = useState(0);

  useEffect(() => {
    let intervalId;
    if (state == 1) {
      intervalId = setInterval(() => {
        setScore((prevScore) => prevScore + 1);
        setTopScore(score > topScore ? score : topScore);
      }, 100);
    }
    return () => clearInterval(intervalId); 
  }, [state, score]);

  const [animationDuration, setAnimationDuration] = useState(5);

  // Spawn Cacti

  const cactiSequenceLength = 10;
  const [spawn, setSpawn] = useState(false);

  useEffect(() => {
    setAnimationDuration((startingAnimationDuration - minimumAnimationDuration) * (1 - ((Math.atan(score * scoreMultiplier) / (Math.PI / 2)))) + minimumAnimationDuration);     
    if (score % 20 == 0) {
      setSpawn(true);
      setTimeout(() => {
        setSpawn(false);
      }, airTime);    
    }
  }, [score]);

  // Check Death

  useEffect(() => {
    const isAlive = setInterval(function () {
      var char = document.querySelector("#character").getBoundingClientRect();
      var cacti = document.querySelectorAll("#cactus");
      cacti.forEach(c => {
        var cactus = c.getBoundingClientRect();
        if (Math.abs((char.left + char.right) - (cactus.left + cactus.right)) < char.width & char.bottom >= cactus.top){
          triggerDeath();
        }
      });
    }, 10);

    return () => clearInterval(isAlive);
  }, []);
  
  //Game States

  const [reloadKey, setReloadKey] = useState(0);

  const triggerDeath = () => {
    setState(2);
    setScore(0);
  }

  const triggerStart = () => {
    setState(1);
  }

  const triggerRestart = () => {
    setReloadKey(prev => prev + 1);
    setState(1);
  }

  return (
    <div className='game-field-container' style={{ '--jump-height': `-${jumpHeight}rem`, 
      '--jump-duration': `${airTime / 1000}s`}}>
      <h1>DINO GAME!</h1>
      <div onClick={triggerJump} className='game-field'>
        <div style={{'opacity': state == 1 ? 1 : 0.25}} className='game-data'>
          <p>Score: {score}</p>
          <p>Top Score: {topScore}</p>
        </div>
        <div style={{'opacity': state == 2 ? 1 : 0}} className='overlay'>You have lost! <br/> Top score: {topScore} <br/> Press on screen to continue! </div>
        <div style={{'opacity': state == 0 ? 1 : 0}} className='overlay'>Press on screen to start! </div>
        <div key={reloadKey} style={{'opacity': state == 1 ? 1 : 0.25}} className='game-field-row'>
          <div id='character-wrapper' className='game-field-col'>
            <Character jumpHeight={jumpHeight} airTime={airTime} jumped={jump}/>
          </div>
          <div className='game-field-col' style={{'--animation-state': `${state == 1 ? "running" : "paused"}`}}>
            <CactusSpawner score={score} animationDuration={animationDuration} cactiSequenceLength={cactiSequenceLength} className='game-field-row' spawn={spawn}/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
