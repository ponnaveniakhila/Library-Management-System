import logo from './logo.svg';
import './App.css';


import 'bootstrap/dist/css/bootstrap.min.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './Home';
import Getdata from './Getdata';
import Updatebook from "./Updatebook";
function App() {
  return (
    <div className="App">
      <h1>App component</h1>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}> 
          </Route>
          <Route path="/get" element={<Getdata/>}> </Route>
          <Route path="/edit/:bookid" element={<Updatebook/>}>
          </Route>
           </Routes>
          </BrowserRouter>
     
        
   
     
    </div>
  );
}

export default App;
