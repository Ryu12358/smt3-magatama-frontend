import './App.css'
import Index from './pages/MagatamaIndex'
import { MagatamaProvider } from './context/MagatamaProvider'

function App() {

  return (
    <>
      <MagatamaProvider>
        <Index/>
      </MagatamaProvider>
    </>
  )
}

export default App
