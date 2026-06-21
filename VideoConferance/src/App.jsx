import {Route,Routes,BrowserRouter as Router} from 'react-router-dom';
import LandingPage from "./pages/landingPage"
import Authentication from './pages/authentication';
import { AuthProvider } from './contexts/AuthContext';
import Videomeet from './pages/videomeet';
import HomeComponent from './pages/homeComponent';
import JoinAsGuest from './pages/joinAsGuest';
import History from './pages/history';
function App() {
  

  return (
    <>
    <Router>
      <AuthProvider>
         <Routes>
       <Route path="/" element={<LandingPage/>}/>
       <Route path="/auth" element={<Authentication/>}/>
       <Route path='/:url' element={<Videomeet/>}/>
       <Route path = '/home' element = {<HomeComponent/>}/>
       <Route path ="/guest" element = {<JoinAsGuest/>}/>
       <Route path='/history' element={<History />} />
      </Routes>
      </AuthProvider>
     
    </Router>
  </>
  )
}

export default App
