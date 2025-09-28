import './CactusDouble2.css'

function CactusDouble2() {  
    const Cacti = [<div id='cactus' className='cactus small'></div>, <div id='cactus' className='cactus tall'></div>];

    return (
        <div className='grid-col-double'>
            {Cacti.map(function (d){ return d; })}
        </div>
    )
}

export default CactusDouble2
