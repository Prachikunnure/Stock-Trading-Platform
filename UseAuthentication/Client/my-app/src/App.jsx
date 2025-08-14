

// import './App.css'

// function App() {
 

//   return (
//     <div className='app'>
//      <h1>Hello</h1>
//     </div>
//   )
// }

// export default App

import { Route, Routes } from "react-router-dom";
import { Login, SignUp } from "./pages";
import Home from "./pages/Home";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </div>
  );
}

export default App;