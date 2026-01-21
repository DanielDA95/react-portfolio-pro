import { library } from "@fortawesome/fontawesome-svg-core";

// Importamos los iconos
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
  faCheck,
  faArrowLeft, // <--- NUEVO
  faGlobe
} from "@fortawesome/free-solid-svg-icons";

const Icons = () => {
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
    faCheck,
    faArrowLeft, // <--- AÑADIDO
    faGlobe
  );
};

export default Icons;