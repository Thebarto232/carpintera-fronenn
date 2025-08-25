import { loginView, loginLogic } from '../vistas/login.js';
import { adminView } from '../vistas/admin.js';
import { clienteView } from '../vistas/cliente.js';

export const router = (main) => {
  const hash = window.location.hash;

  switch (hash) {
    case '#login':
      main.innerHTML = loginView();
      loginLogic();
      break;
    case '#admin':
      main.innerHTML = adminView();
      break;
    case '#cliente':
      main.innerHTML = clienteView();
      break;
    default:
      main.innerHTML = '<h2>Ruta no encontrada</h2>';
  }
};
