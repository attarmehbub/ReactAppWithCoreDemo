
interface ChildComponentProps {
  onDataReceive: (data: string) => void;
}

// The onDataReceive function is passed in as a prop
function ChildComponent({ onDataReceive }: ChildComponentProps) {

  const sendDataToParent = () => {
    const dataToSend = "Hello from the child!";
    // Call the parent's function with the data
    onDataReceive(dataToSend);
  };

  return (
    <div>
      <h3>Child Component</h3>
      <button onClick={sendDataToParent}>Send Data Up</button>
    </div>
  );
}

export default ChildComponent;