"use client"
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

export default function ProfilePage() {
    const router = useRouter();
    const [data, setData] = useState("nothing");
    const logout = async () => {
        try {
           await axios.get("/api/users/logout");
           console.log("Logout successful");
        router.push("/login");  
        } catch (error: any) {
            console.log("Logout failed", error.message);
        }
    }

    const getUserDetails = async () => {
        const res = await axios.get("/api/users/me");
        console.log(res.data);
        setData(res.data.data._id);
    }
    return(
        <div className='flex flex-col items-center justify-center min-h-screen py-2'>
            <h1>Profile</h1>
            <hr />
            <p>Profile page</p>
            <h2>{data === 'nothing' ? "Nothing" : <Link href={`/profile/${data}`}>{data}
            </Link>}</h2>
            <hr />
            <button 
             onClick={logout}
             className='bg-blue-500 text-white p-2 rounded-md w-64 mt-4'
             >
                Logout
            </button>

                        <button 
             onClick={getUserDetails}
             className='bg-green-800 text-white p-2 rounded-md w-64 mt-4'
             >
                GetUser Details
            </button>
        </div>
    )
}