
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";



const firebaseConfig = {
  apiKey: "AIzaSyCLonOwjvRe9BaPPAfUZHeYAN1AU9hLE5g",
  authDomain: "netflix-clone-aa0da.firebaseapp.com",
  projectId: "netflix-clone-aa0da",
  storageBucket: "netflix-clone-aa0da.firebasestorage.app",
  messagingSenderId: "803090366387",
  appId: "1:803090366387:web:8af7108a0c372d4b8095c6"
};


const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const db=getFirestore(app)


const signup=async(name,email,password)=>{

    try {

       const res= await createUserWithEmailAndPassword(auth,email,password)
        
       const user = res.user;

       await addDoc(collection(db,"user"),{

        uid:user.uid,
        name,
        authProvider:"local",
        email,

       })
        
    } catch (error) {
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(' '));
        
    }

}
const login= async(email,password)=>{
    try {

       await signInWithEmailAndPassword(auth,email,password)
        
    } catch (error) {
        console.log(error);
       toast.error(error.code.split('/')[1].split('-').join(' '));
        
    }

}

const logout=()=>{
    signOut(auth)
}

export {auth,db,login,signup,logout}