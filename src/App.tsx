import { Route,Routes } from "react-router"
import Layout from "./components/Layout"
import './styles.scss'


function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />} >
          <Route 
            path="/"
            element={<h1>Home</h1>}
          />
        </Route>
      </Routes>

    </>
  )
}

export default App
