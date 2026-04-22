"use client"

import Image from "next/image";
import {useEffect, useState} from "react";



export default function Ticket(){
    const [avatar, setAvatar] = useState("");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [userName, setUserName] = useState("");

    useEffect(() => {
        const avatar = localStorage.getItem("avatar");
        setAvatar(avatar);
        const fullName = localStorage.getItem("fullName");
        setFullName(fullName);
        const email = localStorage.getItem("email");
        setEmail(email);
        const userName = localStorage.getItem("userName");
        setUserName(userName);

    }, []);

    return (
       <div>
           <h3 className="text-center m-7 text-white font-bold font-serif text-xl">Coding Conf</h3>
           <h1 className="text-center text-white m-15 text-6xl font-serif">Congrats,{fullName}!<br />Your ticket is ready.</h1>
           <h4 className="text-center text-white/80 text-xl font-serif">We've emailed your ticket to {email}<br /> and will send updates in<br /> the run up to the event.</h4>

           <div className="text-center mt-13 ml-130 mr-130 text-white" >
               <Image src="/images/pattern-ticket.svg" alt="ticket"  width={500} height={200} className="w-540 h-65 z-10" ></Image>
               <h3 className="text-left text-white font-bold font-serif text-xl">Coding Conf</h3>
               <p className="mr-30 text-white/50 text-m font-serif">Jan 31, 2025 / Austin, TX</p>
               <Image src={avatar} alt="user avatar" width={100} height={100} />
               <p>{fullName}</p>
               <p>{userName}</p>

           </div>
       </div>
    );
}