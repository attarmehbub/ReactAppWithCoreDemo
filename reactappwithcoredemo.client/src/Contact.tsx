import { useState } from 'react';
function Contacts(p:{content:string}) {
 const[dataFromChild, setDataFromChild] = useState("");


 const handlechildData = (childData:any)=>{
    setDataFromChild(childData);
 }

    return(
        <div>
            <div>                
            <h1>Parent Component</h1>
            <p>Data from Child: {dataFromChild}</p>
            </div>
            
           <h4>Welcome to {p.content}</h4>   
            <Counter onDataReceived={handlechildData}/>          
        </div>
       
    );
};

function Counter({onDataReceived}: {onDataReceived: (data: any) => void }) {
    const [count, setCount] = useState(4);
    const items=["React","ASP.NET Core","TypeScript","C#"];
    const [childData, setChildData] = useState("");

    const sendDataToParent = ()=>{
        onDataReceived("Data from Child Component");
    }

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={()=>setCount(count+1)}>Increment</button>
            
            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <div>
                <h2>child Component</h2>
                <input type="text" value={childData} onChange={(e)=>setChildData(e.target.value)} placeholder="Enter data to send to parent"/>
                <button onClick={sendDataToParent}>Send Data to Parent</button>
                <p>{childData}</p>
            </div>
        </div>
    );
}

export default Contacts;

