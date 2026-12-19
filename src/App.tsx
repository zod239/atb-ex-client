import { useState, useEffect } from 'react'
import './App.css'
import './thing.css'

type Price = {
    [key: string]: number;
}

const prices: Price = {
    'zz': 10000,
    'yy': 50,
    'xx': 10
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
    const [socket, setSocket] = useState<any>(null);
    const [socketOpen, setSocketOpen] = useState(false)

    useEffect(() => {
        console.log(prices[props.symbol])
        const deltaTime = new Date(duration).getTime() - (new Date()).getTime()
        console.log(deltaTime / 100)

        const timer: any = stream && socket && setInterval(() => {
            // socket.send(' server!')
            // console.log(socket)
            console.log('running')
            setPaying(prev => (prev + prices[props.symbol]*100/deltaTime))
        }, 100);
        
        return () => clearInterval(timer);
    }, [duration, stream, socket]);
  
    useEffect(() => {
        
        if(socket){
                
            console.log(new Date(duration).getTime())
            console.log(stream)
            
            socket.onopen = () => {
                console.log('openning')
                setSocketOpen(true)
            }

            socket.onmessage = (event: any) => {/*setPaying(prev => prev + 1);*/console.log(event)};
            socket.onerror = () => {console.log('ERR')};
            socket.onclose = () => {console.log('closed'); setSocket(new WebSocket(`ws://${props.rpc}/ws`))};
        }
    
    }, [duration, socket])

    useEffect(() => {
        try {
            setSocket(new WebSocket(`ws://${props.rpc}/ws`))
        } catch(err){
                            
        }
    }, [props.rpc, stream])
    
    useEffect(() => {}, [socketOpen])

    return (
        <>
            <div className='App' style={{margin: 'auto'}}>
                <div className='symbol'>
                  {props.symbol} @ ${prices[props.symbol]}
                </div>   
                <br/>
                <div className='date-container'>
                <input type='date' placeholder={'duration'} style={{textAlign: 'center', padding: 'auto', width: '50%'}} onChange={(e: any) => setDuration(e.target.value)}></input>
                </div>
                <br/>
                <div className='date-container'>
                {socketOpen && duration ? <button className='button' onClick={() => setStream(!stream)}>
                    {stream ? 'end' : 'start'} stream
                </button> : null}
                </div>
                <br/>
                <div style={{textAlign: 'center'}}>
                    ${paying.toFixed(6)}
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
                <Checkout rpc={rpc} symbol={symbol}/>
        }
    </>
  )
}

export default App
