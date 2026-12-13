import { useState, useEffect } from 'react'
import './App.css'
import './thing.css'

type Price = {
    [key: string]: number;
}

const prices: Price = {
    'zz': 100,
    'yy': 5,
    'xx': 1
}

function Thing(props: any) {
  return (
    <div className='thing'>
      <div className='symbol'>
      {props.symbol}
      </div>
      <div className="button-wrapper">
        <button className='button' onClick={() => {props.setSymbol(props.symbol);props.setView(1)}}>buy</button>
      </div>
    </div>
  );
}

function Checkout(props: any){
    const [paying, setPaying] = useState(0)
    const [duration, setDuration] = useState(0)
     const [stream, setStream] = useState(false);

  useEffect(() => {
    const timer: any = stream && setInterval(() => setPaying(prev => prev + 1), 100);
    return () => clearInterval(timer);
  }, [duration, stream]);
  
  useEffect(() => {
          console.log(new Date(duration).getTime())
          console.log(stream)

  }, [duration, stream])


    return (
        <>
            <div className='App' style={{margin: 'auto'}}>
                <div className='symbol'>
                  {props.symbol} @ ${prices[props.symbol]}
                </div>   
                <br/>
                <div className='date-container'>
                <input type='datetime-local' placeholder={'duration'} style={{textAlign: 'center', padding: 'auto', width: '50%'}} onChange={(e: any) => setDuration(e.target.value)}></input>
                </div>
                <br/>
                <div className='date-container'>
                <button className='button' onClick={() => setStream(!stream)}>
                    start stream
                </button>
                </div>
                <br/>
                <div style={{textAlign: 'center'}}>
                    ${paying}
                </div>
            </div>
        </>
    )
}

function App() {
  const [rpc, setRPC] = useState('localhost:8080')
  const [symbol, setSymbol] = useState(0)
  const [view, setView] = useState(0)
  const things = ['xx','yy','zz'].map((t, i) => <Thing key={i} setView={setView} setSymbol={setSymbol} symbol={t}/>)
  
  useEffect(() => {
      
      
  }, [rpc])
  
  return (
    <>
        <div style={{position: 'fixed', top: '40px', right: '40px'}}>
            <span>rpc: </span><input placeholder="rpc" value={rpc} onChange={(e) => setRPC(e.target.value)}></input>
        </div>
        {
            view == 0 
            
            ?
                <div className='container'>
                {things}
                </div>
            :
                <Checkout symbol={symbol}/>
        }
    </>
  )
}

export default App
