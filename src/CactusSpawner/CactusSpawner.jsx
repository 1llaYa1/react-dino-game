import './CactusSpawner.css'

import CactusDouble1 from '../CactusDouble1/CactusDouble1';
import CactusDouble2 from '../CactusDouble2/CactusDouble2';
import CactusTriple1 from '../CactusTriple1/CactusTriple1';
import CactusTriple2 from '../CactusTriple2/CactusTriple2';
import CactusTriple3 from '../CactusTriple3/CactusTriple3';
import CactusTall from '../CactusTall/CactusTall'
import CactusSmall from '../CactusSmall/CactusSmall'
import { useState, useEffect } from 'react';

function CactusSpawner(props) {
    const spawn = props.spawn;
    const animationDuration = props.animationDuration;
    const cactiSequenceLength = props.cactiSequenceLength;
    const Cacti = [CactusSmall, CactusTall, CactusDouble1, CactusDouble2, CactusTriple1, CactusTriple2, CactusTriple3];
    const [CactiList, setCactiList] = useState([]);
    const [pauseSpawn, setPauseSpawn] = useState(false);

    const getRandomCactus = () => {   
        const randomIndex = Math.floor(Math.random() * (Cacti.length));
        CactiList.push(Cacti[randomIndex]);
    };

    const doSpawn = (spawn) => {
        if (spawn & !pauseSpawn){ 
            getRandomCactus();
        }
    };

    useEffect(() => {
        if (CactiList.length > cactiSequenceLength & !pauseSpawn) {
            setPauseSpawn(true);
            setTimeout(() => {
                setCactiList(CactiList.slice(0, -cactiSequenceLength));
                setPauseSpawn(false);
            }, (animationDuration * 1000));
        }
    }, [doSpawn]);

    useEffect(() => {
        doSpawn(spawn);
    }, [spawn]);
    
    return (
        <div className='flex-row' style={{'--animation-duration': `${animationDuration}s`}}>
            {CactiList.map(function (d){ if(d != null){ return d.apply(); }})}
        </div>
    )
}

export default CactusSpawner
