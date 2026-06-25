import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/OIP.jpg";


function LandingNavbar(){

const [open,setOpen] = useState(false);


return(

<header className="bg-white shadow-sm fixed top-0 w-full z-50">


<div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">


{/* LOGO */}

<div className="flex items-center gap-3">

<div className="w-12 h-12 rounded-xl overflow-hidden">
  <img
    src={Logo}
    alt="Logo Sahabat Tani"
    className="w-full h-full object-cover"
  />
</div>


<h1 className="font-bold text-xl text-green-700">
Sahabat Tani
</h1>


</div>



{/* DESKTOP MENU */}

<nav className="hidden md:flex gap-8 items-center">


<Link to="/" className="hover:text-green-600">
Home
</Link>


<a href="#fitur" className="hover:text-green-600">
Fitur
</a>


<a href="#tentang" className="hover:text-green-600">
Tentang
</a>



<Link
to="/dashboard"
className="bg-green-600 text-white px-5 py-2 rounded-full"
>
Masuk Aplikasi
</Link>


</nav>



{/* MOBILE BUTTON */}

<button

onClick={()=>setOpen(!open)}

className="md:hidden text-3xl"

>

☰

</button>



</div>




{/* MOBILE MENU */}

{
open && (

<div className="md:hidden bg-white border-t px-6 py-5">


<div className="flex flex-col gap-4">


<Link to="/">
Home
</Link>


<a href="#fitur">
Fitur
</a>


<a href="#tentang">
Tentang
</a>


<Link
to="/dashboard"
className="bg-green-600 text-white px-4 py-2 rounded-xl text-center"
>
Masuk Aplikasi
</Link>


</div>


</div>

)
}


</header>


)

}


export default LandingNavbar;