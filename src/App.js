import logo from './logo.svg';
import './App.css';

import { Trainform} from './Trainform';
import { Train } from './Train';

function App() {
  return (
    <div >
      <Train></Train>
      <Trainform></Trainform>
     
      
    </div>
  );
}

export default App;

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { Trainform } from "./Trainform";
// import { Train } from "./Train"; // your main train table component

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Train />} />
//         <Route path="/add" element={<Trainform />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
