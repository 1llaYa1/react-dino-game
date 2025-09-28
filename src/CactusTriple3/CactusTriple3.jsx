import './CactusTriple3.css'

function CactusTriple3() {  
    const Cacti = [<div id='cactus' className='cactus small'></div>, <div id='cactus' className='cactus tall'></div>, <div id='cactus' className='cactus tall'></div>];

    return (
        <div className='grid-col-triple'>
            {Cacti.map(function (d){ return d; })}
        </div>
    )
}

export default CactusTriple3
