import { BrowserRouter as Router, Routes, Route,Navigate } from 'react-router-dom';
import {useAuthContext} from "./Hooks/useAuthContext"
import Home from "./pages/Home/Home"
import Navbar from './components/Navbar/Navbar';
import Login from "./pages/Login/Login"
import Signup from "./pages/Signup/Signup"

function App() {
  const{user} = useAuthContext()
  return (
    <div className="App" >
      <Router>
        <Navbar />
        {/* by declaing navbar here it will be available in each and every page we dont need to declare it again&again */}
        <Routes>
          <Route path='/' element={user ? <Home /> : <Navigate to="/login" />}></Route>
          <Route path='/login' element={!user ? <Login /> : <Navigate to="/"/>}></Route>
          <Route path='/signup' element={!user ? <Signup /> : <Navigate to="/"/>}></Route>         
        </Routes>
      </Router>
    </div>
  );
}

export default App;
