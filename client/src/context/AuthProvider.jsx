import {useState,useEffect} from 'react'
import AuthContext from './AuthContext'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AuthProvider = ({children}) => {
    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(true);
    const navigate = useNavigate();

    const getUser = async()=>{
        setLoading(true);
        try{
            const response = await axios.get(`${import.meta.env.VITE_API}/user/details`,{withCredentials:true});
            setUser(response.data.user);
            navigate("/dashboard");
        }catch(error){
            setUser(null);
            console.log("Error fetching user details:", error.response?.data?.message || error.message);
        }finally{
            setLoading(false);
        }
    }

    useEffect(()=>{
        getUser();
    },[])

  return (
    <AuthContext.Provider value ={{user,setUser,getUser,loading}}> 
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
