
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import AuthContext from './AuthContext';
import auth from '../Firebase/Firebase.init';
import { useEffect, useState } from 'react';

const googleprovider = new GoogleAuthProvider()

const AuthProvider = ({ children }) => {

    const [user, setuser] = useState(null)
    const [loading, setloading] = useState(true)
    
    const createuser = (email, password) => {
         setloading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const updateprofile = async (updatedData) => {
        setloading(true);
        try {
            await updateProfile(auth.currentUser, updatedData);
            
            setuser({ ...auth.currentUser });
        } finally {
            setloading(false);
        }
    }

    const loginuser = (email, password) => {
        setloading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    const signInwithGoogle = () => {
         setloading(true)
        
        return signInWithPopup(auth, googleprovider)
    }

    const signOutuser = () => {
          setloading(true)

        return signOut(auth)
    }

    const setpassword = (email) => {

      return  sendPasswordResetEmail(auth, email)
    }

    useEffect(() => {


     const  unsubscribe = onAuthStateChanged(auth, currentUser => {
         setuser(currentUser)
         setloading(false)
        })

        return () => {
                unsubscribe()
        }
    },[])

    const authInfo = {
        createuser,
        updateprofile,
        signInwithGoogle,
        loginuser,
        user,
        signOutuser,
        loading,
        setuser,
        setpassword,
        setloading

     }
    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;