// src/services/firestoreService.ts
import { db } from "../firebaseConfig";
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc 
} from "firebase/firestore";

// Referencia a la colección en Firestore
const itemsCollection = collection(db, "items");

/**
 * Crear un nuevo item
 */
export const createItem = async (data: any) => {
  return await addDoc(itemsCollection, data);
};

/**
 * Leer todos los items
 */
export const getItems = async () => {
  const querySnapshot = await getDocs(itemsCollection);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

/**
 * Actualizar un item por ID
 */
export const updateItem = async (id: string, data: any) => {
  const itemDoc = doc(db, "items", id);
  return await updateDoc(itemDoc, data);
};

/**
 * Eliminar un item por ID
 */
export const deleteItem = async (id: string) => {
  const itemDoc = doc(db, "items", id);
  return await deleteDoc(itemDoc);
};
