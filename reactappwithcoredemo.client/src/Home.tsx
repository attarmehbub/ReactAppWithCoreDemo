import { Routes, Route } from 'react-router-dom';
import ParentComponent from "./Parent";
import Student from "./Student";
import App from './App';

// src/Home.tsx Container for all components
function Home() {
    return (
        <Routes>
            <Route path="/" element={
                <div>
                    <h1>Welcome to the Home Page</h1>
                    <p>This is the home page of our React application.</p>
                    <ParentComponent />
                </div>
            } />
            <Route path="/Student" element={<Student />} />
            <Route path="/App" element={<App />} />
        </Routes>
    );
}

export default Home