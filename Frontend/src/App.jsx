import {Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Chats from './pages/Chats';

function App() {
  

  return (
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/chats" element={<Chats/>}></Route>
      </Routes>
  );
}

export default App
