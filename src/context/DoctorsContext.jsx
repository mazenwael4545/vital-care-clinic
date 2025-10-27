import {
  addDoc,
  collection,
  getDocs,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { createContext, useContext, useState } from "react";
import { auth, db } from "../services/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

const DoctorsContext = createContext();

export const DoctorsProvider = ({ children }) => {
  const [doctors, setDoctors] = useState([]);

  const uploadImage = async (imageFile) => {
    const data = new FormData();
    data.append("file", imageFile);
    data.append("upload_preset", "doctors");
    data.append("cloud_name", "dwnqwdgey");

    try {
      const response = await fetch(
        "https://api.cloudinary.com/v1_1/dwnqwdgey/image/upload",
        {
          method: "POST",
          body: data,
        }
      );
      const result = await response.json();
      return result.secure_url;
    } catch (err) {
      console.log(err.message);
    }
  };

  const registerDoctor = async (email, password, extraData, imageFile) => {
    try {
      // create the doctor in authentication
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      console.log("user created successfully in authentication");

      // generate the doctor public image
      try {
        let imageUrl = "";
        if (imageFile) {
          imageUrl = await uploadImage(imageFile);
        }
        // store the doctor's data in the firestore using the auth uid
        const collectionRef = collection(db, "doctors");
        const docRef = await addDoc(collectionRef, {
          ...extraData,
          email: email,
          role: "doctor",
          uid: user.uid,
          imageUrl: imageUrl,
          createdAt: serverTimestamp(),
        });

        // update the document with its own id
        await setDoc(docRef, { id: docRef.id }, { merge: true });

        console.log("user stored successfully in firestore", docRef.id);
      } catch (firestoreError) {
        console.log(firestoreError.message);
      }
    } catch (authError) {
      console.log(authError.message);
    }
  };

  const fetchDoctors = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "doctors"));
      const docsData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      return docsData;
    } catch (err) {
      console.log(`error fetching doctors: ${err.message}`);
    }
  };

  return (
    <DoctorsContext.Provider
      value={{
        doctors,
        registerDoctor,
        fetchDoctors,
      }}
    >
      {children}
    </DoctorsContext.Provider>
  );
};

export const useDoctorsContext = () => useContext(DoctorsContext);
