import { library } from "@fortawesome/fontawesome-svg-core";

// Importamos los iconos específicos que vamos a usar en toda la app
import { 
  faTrash, 
  faSignOutAlt, 
  faEdit, 
  faSpinner, 
  faPlusCircle, 
  faPhone, 
  faEnvelope, 
  faMapMarkedAlt, 
  faLock,
  faCheck // <--- ESTE ES EL NUEVO
} from "@fortawesome/free-solid-svg-icons";

const Icons = () => {
  // Los añadimos a la librería global
  return library.add(
    faTrash, 
    faSignOutAlt, 
    faEdit, 
    faSpinner, 
    faPlusCircle, 
    faPhone, 
    faEnvelope, 
    faMapMarkedAlt, 
    faLock,
    faCheck // <--- IMPORTANTE AÑADIRLO AQUÍ TAMBIÉN
  );
};

export default Icons;