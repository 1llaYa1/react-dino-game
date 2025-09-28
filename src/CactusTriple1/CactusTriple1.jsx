import './CactusTriple1.css'

function CactusTriple1() {  
    const Cacti = [<div id='cactus' className='cactus tall'></div>, <div id='cactus' className='cactus tall'></div>, <div id='cactus' className='cactus small'></div>];

    return (
        <div className='grid-col-triple'>
            {Cacti.map(function (d){ return d; })}
        </div>
    )
}

export default CactusTriple1
