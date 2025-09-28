import './CactusDouble1.css'

function CactusDouble1() {  
    const Cacti = [<div id='cactus' className='cactus tall'></div>, <div id='cactus' className='cactus small'></div>];

    return (
        <div className='grid-col-double'>
            {Cacti.map(function (d){ return d; })}
        </div>
    )
}

export default CactusDouble1
