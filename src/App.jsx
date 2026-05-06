import { Routes,Route,Link } from "react-router-dom"
import Home from "./assets/Components/Home";
import About from "./assets/Components/About";
import Navbar from "./assets/Components/Navbar";
function App(){
return (
<>
  Navbar

  <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        
      </Routes>
      </div>
    </>
)
}
export default App