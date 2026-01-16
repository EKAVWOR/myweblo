// // src/context/AuthContext.jsx
// import { createContext, useContext, useEffect, useState } from "react";
// import { auth, db } from "../firebase/config";
// import {
//   onAuthStateChanged,
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
//   signOut,
//   sendPasswordResetEmail,
// } from "firebase/auth";
// import { doc, setDoc, getDoc } from "firebase/firestore";

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);   // Firebase user + extra Firestore data
//   const [loading, setLoading] = useState(true); // While checking auth state

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
//       try {
//         if (currentUser) {
//           // Fetch additional user data from Firestore
//           const docRef = doc(db, "users", currentUser.uid);
//           const docSnap = await getDoc(docRef);

//           if (docSnap.exists()) {
//             setUser({ ...currentUser, ...docSnap.data() });
//           } else {
//             setUser(currentUser);
//           }
//         } else {
//           setUser(null);
//         }
//       } catch (err) {
//         console.error("Error loading user profile:", err);
//         setUser(currentUser || null);
//       } finally {
//         setLoading(false);
//       }
//     });

//     return () => unsubscribe();
//   }, []);

//   // Signup: create Firebase user, then Firestore profile
//   const signup = async (email, password, username) => {
//     const res = await createUserWithEmailAndPassword(auth, email, password);

//     const userDoc = {
//       uid: res.user.uid,
//       email,
//       username,
//       isPublic: false,
//       portfolio: {},
//       createdAt: new Date(),
//     };

//     await setDoc(doc(db, "users", res.user.uid), userDoc);

//     setUser({ ...res.user, ...userDoc });

//     return res.user;
//   };

//   // Login
//   const login = (email, password) =>
//     signInWithEmailAndPassword(auth, email, password);

//   // Logout
//   const logout = () => signOut(auth);

//   // NEW: Forgot password / reset password
//   const resetPassword = async (email) => {
//     if (!email) {
//       throw new Error("Please provide an email address.");
//     }
//     try {
//       await sendPasswordResetEmail(auth, email);
//       // Caller can show its own success message
//       return true;
//     } catch (err) {
//       // Normalize Firebase error messages a bit
//       let message = "Failed to send password reset email.";
//       if (err?.code === "ser-not-found") {
//         // For security, you may *not* want to reveal this.
//         message = "If an account exists for that email, a reset link has been sent.";
//       } else if (err?.message) {
//         message = err.message;
//       }
//       throw new Error(message);
//     }
//   };

//   const value = {
//     user,
//     loading,
//     signup,
//     login,
//     logout,
//     resetPassword, // exposed to components like Login
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {/* Optionally: only render children when initial auth state is known */}
//       {!loading && children}
//     </AuthContext.Provider>
//   );
// }

// export const useAuth = () => useContext(AuthContext);


// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebase/config";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);   // Firebase user + Firestore profile
  const [loading, setLoading] = useState(true);

  // Helper to get merged user (auth user + Firestore data)
  const loadUserProfile = async (firebaseUser) => {
    if (!firebaseUser) return null;

    try {
      const docRef = doc(db, "users", firebaseUser.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return { ...firebaseUser, ...docSnap.data() };
      }
      return firebaseUser;
    } catch (err) {
      console.error("Error loading user profile:", err);
      return firebaseUser;
    }
  };

  // Watch auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (currentUser) {
          const merged = await loadUserProfile(currentUser);
          setUser(merged);
        } else {
          setUser(null);
        }
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // Signup: create Firebase user then Firestore profile (includes username)
  const signup = async (email, password, username) => {
    const res = await createUserWithEmailAndPassword(auth, email, password);

    const userDoc = {
      uid: res.user.uid,
      email,
      username,
      isPublic: false,
      portfolio: {},
      createdAt: new Date(),
    };

    await setDoc(doc(db, "users", res.user.uid), userDoc);

    const mergedUser = { ...res.user, ...userDoc };
    setUser(mergedUser);

    return mergedUser;
  };

  // Login: sign in then load Firestore profile (so username is available)
  const login = async (email, password) => {
    const res = await signInWithEmailAndPassword(auth, email, password);
    const mergedUser = await loadUserProfile(res.user);
    setUser(mergedUser);
    return mergedUser;
  };

  const logout = () => signOut(auth);

  const resetPassword = async (email) => {
    if (!email) {
      throw new Error("Please provide an email address.");
    }
    try {
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (err) {
      let message = "Failed to send password reset email.";
      if (err?.code === "auth/user-not-found") {
        message = "If an account exists for that email, a reset link has been sent.";
      } else if (err?.message) {
        message = err.message;
      }
      throw new Error(message);
    }
  };

  const value = {
    user,
    loading,
    signup,
    login,
    logout,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {/* if you want to hide app until auth is resolved, keep this; otherwise remove */}
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);