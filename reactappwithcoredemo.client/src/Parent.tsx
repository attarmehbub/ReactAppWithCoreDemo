import { useState } from 'react';
import ChildComponent from './Child';

function ParentComponent() {
  const [dataFromChild, setDataFromChild] = useState<string | null>(null);

  // Callback function to receive data
  const handleChildData = (data: string) => {
    setDataFromChild(data);
    console.log('Data received from child:', data);
  };

  return (
    <div>
      <h2>Parent Component</h2>
      {dataFromChild && <p>Received: {dataFromChild}</p>}
      <ChildComponent onDataReceive={handleChildData} />
    </div>
  );
}

export default ParentComponent;