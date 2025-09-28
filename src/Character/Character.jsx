import { useState } from 'react';
import './Character.css'
import dino_logo from '../assets/dino.png'

function Character(props) {
    const jumped = props.jumped;  
    return (       
        <div 
            id='character'
            className={jumped ? 'jump character' : 'character'}
        />
    )
}

export default Character
