import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import app from "./firebaseConfig";

// Inicializar Firebase Auth
const auth = getAuth(app);

/**
 * Función para registrar un usuario con email y contraseña
 */
export const registerWithEmail = (email: string, password: string) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

/**
 * Función para iniciar sesión con email y contraseña
 */
export const loginWithEmail = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};

/**
 * Función para cerrar sesión
 */
export const logout = () => {
  return signOut(auth);
};
