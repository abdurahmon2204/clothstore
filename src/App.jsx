import Navbar from './Components/Navbar/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Collections from './Pages/Collections/Collections'
import New from './Pages/New/New'
import Error from './Pages/Error/Error'
import Login from './Pages/Login/Login'

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collections' element={<Collections />} />
        <Route path='/new' element={<New />} />
        <Route  path='/*' element={< Error/>}/>
        <Route path='/login' element={<Login/>}/>
      </Routes>
    </div>
  )
}

export default App
