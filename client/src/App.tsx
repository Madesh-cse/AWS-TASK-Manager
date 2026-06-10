import { BrowserRouter,Routes,Route } from "react-router-dom";

import Register from "./Pages/Register";
import Login from "./Pages/Login";
import Dashboard from "./Pages/DashBoard";

function App(){

  return(

    <BrowserRouter>

      <Routes>

        <Route
        path="/"
        element={<Login/>}
        />

        <Route
        path="/register"
        element={<Register/>}
        />

        <Route
        path="/dashboard"
        element={<Dashboard/>}
        />

      </Routes>

    </BrowserRouter>

  )
}

export default App;