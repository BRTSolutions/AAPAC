import { BrowserRouter, Route, Routes } from "react-router-dom"
import MainLayout from "./Layout/MainLayout"
import Main from "./Pages/Main"
import Actualités from "./Pages/Actualités"


function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<MainLayout/>}>
              <Route path="" element={<Main/>}/>
              <Route path="/Actualités" element={<Actualités/>}/>
            </Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
