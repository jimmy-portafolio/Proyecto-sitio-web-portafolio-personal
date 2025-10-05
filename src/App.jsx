import {Routes,Route} from "react-router-dom"
import Inicio from "./pages/Inicio"
import Proyectos from "./pages/Proyectos"
import SobreMi from "./pages/SobreMi"
import Contacto from "./pages/Contacto"
import NotFound from "./pages/NotFound"
import "./App.css"
import Header from "./components/Header"
import Footer from "./components/Footer"
/* ------- ------ */
import ProyectosEcommerce from "./pages/ProyectosEcommerce";
import ProyectosBlog from "./pages/ProyectosBlog";
import ProyectosTareas from "./pages/ProyectosTareas"

function App() {
  return (
    <div>
      <Header></Header>
      <Routes>
        <Route path="/" element={<Inicio></Inicio>}></Route>

        <Route path="/Proyectos" element={<Proyectos></Proyectos>}></Route>
        <Route path="/SobreMi" element={<SobreMi></SobreMi>}></Route>
        <Route path="/Contacto" element={<Contacto></Contacto>}></Route>

        <Route path="/Proyecto/Ecommerce" element={<ProyectosEcommerce/>}></Route>
        <Route path="/Proyecto/Blog" element={<ProyectosBlog/>}></Route>
        <Route path="/Proyecto/Tareas" element={<ProyectosTareas/>}></Route>

        <Route path="/*" element={<NotFound></NotFound>}></Route>
      </Routes>
      <Footer></Footer>
    </div>
  )
}

export default App