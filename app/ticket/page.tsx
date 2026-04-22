"use client"

import Image from "next/image";
import {useEffect, useState} from "react";



export default function Ticket(){
    const [avatar, setAvatar] = useState("");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [userName, setUserName] = useState("");

    const [ticketNumber, setTicketNumber] = useState("");

    useEffect(() => {
        const avatar = localStorage.getItem("avatar") ?? "";
        setAvatar(avatar);
        const fullName = localStorage.getItem("fullName") ?? "";
        setFullName(fullName);
        const email = localStorage.getItem("email") ?? "";
        setEmail(email);
        const userName = localStorage.getItem("userName") ?? "";
        setUserName(userName);

        const ticketNumber = Math.floor(100000 + Math.random() * 100000)
        .toString()
        .padStart(5, "0");

        setTicketNumber(`#${ticketNumber}`);

    }, []);

    return (
        <div className="text-white">
            <h3 className="text-center mt-7 text-white font-bold font-serif text-xl">
                Coding Conf
            </h3>

            <h1 className="text-center mt-10 text-6xl font-serif font-bold">
                Congrats,{" "}
                <span className="bg-gradient-to-r from-orange-300 via-orange-400 to-white bg-clip-text text-transparent">{fullName}!</span>
                <br />
                Your ticket is ready.
            </h1>

            <h4 className="text-center mt-6 text-white/80 text-xl font-serif">We've emailed your ticket to{" "}
                <span className="bg-gradient-to-r from-orange-300 via-orange-400 to-white bg-clip-text text-transparent">{email}</span><br />
                and will send updates in the run up to the event.
            </h4>

            <div className="relative max-w-[520px] mx-auto mt-16">
                <Image
                    src="/images/pattern-ticket.svg"
                    alt="ticket"
                    width={520}
                    height={250}
                    className="w-full h-auto"
                />

                {/* Верхний левый блок */}
                <div className="absolute top-6 left-6">
                    <h3 className="text-3xl font-bold">Coding Conf</h3>
                    <p className="text-white/70 text-sm mt-1">
                        Jan 31, 2025 / Austin, TX
                    </p>
                </div>

                {/* Нижний левый блок */}
                <div className="absolute left-6 bottom-6 flex items-center gap-4">
                    <Image
                        src={avatar}
                        alt="user avatar"
                        width={60}
                        height={60}
                        className="rounded-xl"
                    />

                    <div>
                        <p className="font-semibold text-lg">{fullName}</p>
                        <p className="text-white/70 text-sm">@{userName}</p>
                    </div>
                </div>

                {/* Номер билета справа */}
                <p className="absolute right-6 top-1/2 -translate-y-1/2 rotate-90 text-white/40 text-lg">
                    #{ticketNumber}
                </p>
            </div>
        </div>
    );
}