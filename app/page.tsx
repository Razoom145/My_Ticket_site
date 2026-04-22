"use client"
import{useState} from "react";
import{useRouter} from "next/navigation";
import Image from "next/image";


export default function Home() {
    const router = useRouter();

    const [avatar, setAvatar] = useState("");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [userName, setUserName] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value, files} = e.target;
        if (name === "fullName") {
            setFullName(value);
        } else if (name === "email") {
            setEmail(value);
        } else if (name === "userName") {
            setUserName(value);
        }

        if (files && files[0]){
            const file = files[0];
            const reader = new FileReader();
            reader.onloadend = (e) => {setAvatar(e.target?.result as string);};
            reader.readAsDataURL(file);
        }
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (fullName === "" || email === "" || userName === "" || avatar === "") {
            alert("Massage about mistakes");
            return;
        }
        localStorage.setItem("avatar", avatar);
        localStorage.setItem("fullName", fullName);
        localStorage.setItem("email", email);
        localStorage.setItem("userName", userName);

        router.push("/ticket");
        console.log("Submit успешен!");
    }

    return (
        <div>
            <h3 className="text-center m-7 text-white font-bold font-serif text-xl">Coding Conf</h3>

            <h1 className="text-center text-white m-20 text-6xl font-bold font-serif">Your Journey to Coding Conf<br />2025 Starts Here!</h1>

            <h4 className="text-center text-white/70 text-xl font-serif">Secure your spot at next year's biggest coding conference</h4>

            <form className="text-center mt-13 ml-130 mr-130 text-white" onSubmit={handleSubmit}>
                <p>Upload Avatar</p>
                <label htmlFor="fileInput" className="border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer border-indigo-400">
                    <Image
                        src="/images/icon-upload.svg"
                        alt="upload"
                        width={80}
                        height={80}
                    />
                    <p>Drag and drop or click to upload</p>
                </label>
                <input type="file" id="fileInput" name="avatar"  hidden onChange={handleChange} />

                <p>Full Name</p>
                <input type="text" placeholder="Your name" id="fullName" name="fullName" value={fullName} onChange={handleChange} />

                <p>Email Add</p>
                <input type="email" placeholder="example@email.com" id="email" name="email" value={email} onChange={handleChange}/>

                <p>GitHub Username</p>
                <input type="text" placeholder="@yourusername" id="userName" name="userName" value={userName} onChange={handleChange}/>
                <button type="submit" className="backgraund-color=(230 123 106) ">Submit</button>
            </form>
        </div>
    );
}
