import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Components/Header';  
import Home from './Components/Home';
import Skills from './Components/Skills';
import Projects from './Components/Projects';
import Section1 from './Components/Section1';
import Section2 from './Components/Section2'; 
import Section3 from './Components/Section3';

function App() {
  return (
    <Router>
      <Header /> 
      <Routes>
        <Route path='/' element={<Home />}>
        
           <Route path='project/1sec' element={<Section1 />} />
           <Route path='project/2sec' element={<Section2 />} />
           <Route path='project/3sec' element={<Section3 />} />
        </Route>
        
        <Route path='/skill' element={<Skills />} />
        <Route path='/project' element={<Projects />}>
          <Route path='1sec' element={<Section1 />} />
          <Route path='2sec' element={<Section2 />} />
          <Route path='3sec' element={<Section3 />} />
        </Route>
      </Routes>
    </Router>
  );
}
export default App;