import { createContext, useContext, useState, useEffect } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  getDoc,
  doc,
  serverTimestamp,
  addDoc,
  collection,
  setDoc,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { db, auth } from "../services/firebase";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const registerUser = async (email, password, extraData = {}) => {
    // extraData can contain any additional fields you want to store in Firestore (e.g., name, phone, imageUrl)
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      console.log("user registered successfully");
    } catch (err) {
      console.log(`error creating the user: ${err.message}`);
    }
    try {
      const collectionRef = collection(db, "users");
      const docRef = await addDoc(collectionRef, {
        ...extraData,
        email,
        role: "user",
        createdAt: serverTimestamp(),
      });
      await setDoc(docRef, { id: docRef.id }, { merge: true });
      console.log("user stored successfully");
    } catch (err) {
      console.log(err.message);
    }
  };

  const login = async (email, password) => {
    try {
      return await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      console.log(err.message);
      throw err;
    }
  };

  const logout = async () =>{
    try{
      await signOut(auth)
    }catch(err){
      console.log(err.message)
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const q = query(
            collection(db, "users"),
            where("email", "==", user.email)
          );
          const snapShot = await getDocs(q);

          snapShot.docs.map((doc) => {
            setCurrentUser(doc.data());
          });
        } catch (err) {
          console.log(err.message);
        }
      } else {
        setCurrentUser(null);
        console.log("user is logged out");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const getAllUsers = async () => {
    const querySnapshot = await getDocs(collection(db, "users"));
    const docsData = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return docsData;
  };

  return (
    <AuthContext.Provider value={{ registerUser, login, currentUser, logout, getAllUsers }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);
