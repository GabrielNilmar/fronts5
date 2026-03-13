import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Dashboards from "./AKA/Dashboards";
import Relatorios from "./AKA/relatorios";
import Config from "./AKA/config";
import Suporte from "./AKA/suporte";

function App() {
  return (
    <Router>
      <div>
        <nav>
          <ul>
            <li><Link to="/">Dashboards</Link></li>
            <li><Link to="/relatorios">Relatorios</Link></li>
            <li><Link to="/config">Config</Link></li>
            <li><Link to="/suporte">Suporte</Link></li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboards />} />
          <Route path="/relatorios" element={<Relatorios />} />
          <Route path="/config" element={<Config />} />
          <Route path="/suporte" element={<Suporte />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;