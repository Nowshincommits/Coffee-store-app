// 56-5-2
// central place for handling auth related stuff
import React from "react";
import { AuthContext } from "./AuthContext";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase.init";

const AuthProvider = ({ children }) => {
  // taking email and password from what calls the createUser
  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };
// 56-5-6
const signInUser = (email,password) =>{
  return signInWithEmailAndPassword(auth,email,password)
}

  const userInfo = {
    // setting in the context
    createUser,
    signInUser
  };
  return (
    /* any bugs can be kept hidden by auth */
    <AuthContext value={userInfo}>{children}</AuthContext>
  );
};

export default AuthProvider;
