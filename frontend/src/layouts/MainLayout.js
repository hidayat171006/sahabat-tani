import { useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";


function MainLayout({children}){


const [openMenu,setOpenMenu]=useState(false);



return(

<div className="
min-h-screen
bg-gray-50
">


{/* NAVBAR */}

<Navbar

setOpenMenu={setOpenMenu}

/>





<div className="flex">



<Sidebar

openMenu={openMenu}

setOpenMenu={setOpenMenu}

/>





<main

className="
flex-1
p-4
md:p-6
overflow-x-hidden
"

>


{/* Tombol kembali Home */}

<Link

to="/"

className="
inline-flex
items-center
gap-2
mb-5

bg-white

px-5
py-2

rounded-full

shadow

text-green-700

hover:bg-green-50

"

>

← Home

</Link>



{children}


</main>


</div>


</div>

)


}


export default MainLayout;