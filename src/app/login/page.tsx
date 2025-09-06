"use client";
import React, {useEffect} from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { toast } from 'react-hot-toast';

export default function LoginPage() {
    const router = useRouter();
    const [user, setUser] = React.useState({
        email: '',
        password: '',
    })
    const [buttonDisabled, setButtonDisabled] = React.useState(false);
    const [loading , setLoading] = React.useState(false);

    const onLogin = async () => {
        try {
            setLoading(true);
            const response = await axios.post("/api/users/login", user);
            console.log("Login successful",response.data);
            toast.success("Login successful");
            // router.replace("/profile"); // Await navigation
            router.push("/profile");
            
        } catch (error: any) {
            console.log("Login failed", error.message); 
            toast.error("Login failed. Please try again");
        } finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        if(user.email.length > 0 && user.password.length > 0){
            setButtonDisabled(false);
        } else{
            setButtonDisabled(true);
        }
    }, [user]);

     
    return(
        <div className='flex flex-col items-center justify-center min-h-screen py-2'>
            <h1>{loading ? "Processing" : "Login"}</h1>
            <hr />
            <label htmlFor="email">Email</label>
            <input className='border border-gray-300 p-2 rounded-md w-64'
            type="email"
            id="email"
            placeholder='email'
            value={user.email}
            onChange={(e) => setUser({...user, email: e.target.value})}
             />
             <hr />
            <label htmlFor="password">Password</label>
            <input className='border border-gray-300 p-2 rounded-md w-64'
            type="password"
            id="password"
            placeholder='password'
            value={user.password}
            onChange={(e) => setUser({...user, password: e.target.value})}
             />

             <button className='bg-blue-500 text-white p-2 rounded-md w-64 mt-4'
             onClick={onLogin}
             >
            Login here
             </button>
             <Link href="/signup">Visit Signup page</Link>
        </div>
    )
}