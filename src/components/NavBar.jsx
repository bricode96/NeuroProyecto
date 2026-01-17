import { Link } from "react-router-dom";

export const NavBar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm px-2 sm:px-4">
      {/* Inicio de la barra */}
      <div className="navbar-start">
        {/* Dropdown para móviles */}
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52"
          >
            <li>
              <Link to="/panelcontrol">
                <button className="btn btn-primary w-full">Panel de control</button>
              </Link>
            </li>
            <li>
              <Link to="/triajehospitalario">
                <button className="btn btn-secondary w-full">Triaje prehospitalario</button>
              </Link>
            </li>
            <li>
              <Link to="/protocoloagudo">
                <button className="btn btn-accent w-full">Protocolo agudo</button>
              </Link>
            </li>
            <li>
              <Link to="/unidadictus">
                <button className="btn btn-success w-full">Unidad de ictus</button>
              </Link>
            </li>
            <li>
              <Link to="/prevencionsecundaria">
                <button className="btn btn-warning w-full">Prevención secundaria</button>
              </Link>
            </li>
            <li>
              <Link to="/calculadoraclicnicas">
                <button className="btn btn-error w-full">Calculadora clínicas</button>
              </Link>
            </li>
            <li>
              <Link to="/referencias">
                <button className="btn btn-info w-full">Referencias</button>
              </Link>
            </li>
          </ul>
        </div>

        {/* Título de la aplicación */}
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold ml-2">StrokeWay</h1>
      </div>

      {/* Menú horizontal para pantallas grandes */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link to="/panelcontrol">
              <button className="btn btn-primary lg:ml-0">Panel de control</button>
            </Link>
          </li>
          <li>
            <Link to="/triajehospitalario">
              <button className="btn btn-secondary lg:ml-4">Triaje prehospitalario</button>
            </Link>
          </li>
          <li>
            <Link to="/protocoloagudo">
              <button className="btn btn-accent lg:ml-4">Protocolo agudo</button>
            </Link>
          </li>
          <li>
            <Link to="/unidadictus">
              <button className="btn btn-success lg:ml-4">Unidad de ictus</button>
            </Link>
          </li>
          <li>
            <Link to="/prevencionsecundaria">
              <button className="btn btn-warning lg:ml-4">Prevención secundaria</button>
            </Link>
          </li>
          <li>
            <Link to="/calculadoraclicnicas">
              <button className="btn btn-error lg:ml-4">Calculadora clínicas</button>
            </Link>
          </li>
          <li>
            <Link to="/referencias">
              <button className="btn btn-info lg:ml-4">Referencias</button>
            </Link>
          </li>
        </ul>
      </div>
    </div>

    
    
  );
};
