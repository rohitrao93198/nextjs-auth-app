"use client";
import React, {useEffect} from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function SignupPage() {
    const router = useRouter();
    const [user, setUser] = React.useState({
        username: '',
        email: '',
        password: '',
    })
    const [buttonDisabled, setButtonDisabled] = React.useState(false);
    const [loading , setLoading] = React.useState(false);

    const onSignup = async () => {
        try {
            setLoading(true);
           const response = await axios.post("/api/users/signup", user);
            console.log("Signup successful",response.data);
            router.push("/login");
            
        } catch (error: any) {
            console.log("Signup failed", error.message);
        } finally {

        }
    }

    useEffect(() => {
        if(user.email.length > 0 && user.password.length > 0 && user.username.length > 0){
            setButtonDisabled(false);
        } else{
            setButtonDisabled(true);
        }
    }, [user]);

     
    return(
        <div className='flex flex-col items-center justify-center min-h-screen py-2'>
            <h1>{loading ? "Processing" : "Signup"}</h1>
            <hr />
            <label htmlFor="username">UserName</label>
            <input className='border border-gray-300 p-2 rounded-md w-64'
            type="text"
            id="username"
            placeholder='username'
            value={user.username}
            onChange={(e) => setUser({...user, username: e.target.value})}
             />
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

             <button 
             className='bg-blue-500 text-white p-2 rounded-md w-64 mt-4'
             onClick={onSignup}
             >{buttonDisabled ? "No signup" : "Signup"}</button>
             <Link href="/login">Visit login page</Link>
        </div>
    )
}