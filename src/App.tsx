
import {Link,Routes,Route} from 'react-router-dom'
import './App.css'
import Home from './Components/Home'
import Pagination from './Components/Pagination'

function App() {


  return (
    <>
      <nav>
            
            <p className='nav'>
              <Link to="/">Home</Link>
              <Link to="/pagination">Pagination</Link>
            </p>
          
            
          </nav>
          <hr />
          <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/pagination' element={<Pagination/>} />
          </Routes>
    </>
  )
}

export default App
