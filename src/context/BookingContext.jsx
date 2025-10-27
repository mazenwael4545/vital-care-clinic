import { createContext, useContext } from "react";
import { db } from "../services/firebase";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const createBooking = async (userId, doctorId, day, time) => {
    try {
      // get the doctordata from his id
      const docRef = doc(db, "doctors", doctorId);
      const docSnap = await getDoc(docRef);
      const { name, speciality, imageUrl } = docSnap.data();
      // create the booking by the doctor data
      const bookingsCollection = collection(db, "bookings");
      const bookingRef = await addDoc(bookingsCollection, {
        userId,
        doctorId,
        day,
        name,
        speciality,
        imageUrl,
        time,
        status: "pending",
        createdAt: serverTimestamp(),
      });
      console.log("booking created sucessfully", bookingRef.id);
    } catch (err) {
      console.log(err.message);
    }
  };

  const getUserBookings = async (userId) => {
    const q = query(collection(db, "bookings"), where("userId", "==", userId));
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  };

  const getAllBookings = async () => {
    const querySnapshot = await getDocs(collection(db, "bookings"));
    const docsData = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return docsData
  };

  const getDoctorAppointments = async (doctorId) => {
    const q = query(
      collection(db, "bookings"),
      where("doctorId", "==", doctorId)
    );
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  };

  return (
    <BookingContext.Provider
      value={{ createBooking, getDoctorAppointments, getUserBookings, getAllBookings }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBookingsContext = () => useContext(BookingContext);
