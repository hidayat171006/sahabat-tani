import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/OIP.jpg";


function Sidebar({ openMenu, setOpenMenu }) {

const location = useLocation();


const navItems = useMemo(()=>[
{
to:"/dashboard",
label:"Dashboard",
icon:"📊"
},
{
to:"/lahan",
label:"Manajemen Lahan",
icon:"🌱"
},
{
to:"/panen",
label:"Panen",
icon:"🌾"
},
{
to:"/pupuk",
label:"Pupuk",
icon:"🧪"
},
{
to:"/penggunaan-pupuk",
label:"Penggunaan Pupuk",
icon:"🚜"
},
{
to:"/cuaca",
label:"Cuaca",
icon:"🌦️"
},
{
to:"/jadwal",
label:"Jadwal",
icon:"📅"
},
{
to:"/berita",
label:"Berita",
icon:"📰"
},
{
to:"/laporan",
label:"Laporan",
icon:"📑"
}

],[]);



const isActive=(path)=>{

return location.pathname===path;

};



return (

<>


{/* BACKDROP MOBILE */}

{
openMenu &&

<div

onClick={()=>setOpenMenu(false)}

className="
fixed
inset-0
bg-black/40
z-40
md:hidden
"

/>

}





<aside

className={`
fixed
md:static
z-50

top-0
left-0

h-screen

w-72

transition-transform
duration-300


${openMenu
?
"translate-x-0"
:
"-translate-x-full md:translate-x-0"
}


`}

>


<div

className="
h-full
overflow-y-auto
p-4
"

>



<div

className="
min-h-full
rounded-[32px]

bg-gradient-to-b
from-emerald-50
via-white
to-white

border
border-emerald-100

shadow-xl

"

>



{/* HEADER SIDEBAR */}

<div

className="
p-6
"

>


<div className="
flex
items-center
gap-4
">


<img
src={logo}
alt="Logo Sahabat Tani"
className="h-10 w-10"
/>


<div>

<h1 className="
font-bold
text-xl
text-gray-900
">

Sahabat Tani

</h1>


<p className="
text-xs
text-gray-500
">

Smart Farming App

</p>


</div>


</div>



<p

className="
mt-5
text-sm
text-gray-600
leading-relaxed
"

>

Kelola lahan, panen, pupuk dan laporan pertanian dengan mudah.

</p>



</div>






{/* MENU */}


<div className="
px-4
pb-6
">


<p

className="
text-xs
font-bold
uppercase
tracking-widest
text-gray-400
mb-4

"

>

Menu Utama

</p>



<div className="
space-y-2
">


{

navItems.map((item)=>(


<Link

key={item.to}

to={item.to}

onClick={()=>setOpenMenu(false)}


className={

`
flex
items-center
gap-4

px-4
py-3

rounded-2xl

transition-all

duration-300


${

isActive(item.to)

?

`
bg-emerald-600
text-white
shadow-lg
shadow-emerald-200
`

:

`

text-gray-700
hover:bg-emerald-50
hover:text-emerald-700

`

}

`

}



>


<div

className={

`
h-10
w-10

rounded-xl

flex
items-center
justify-center

text-xl


${

isActive(item.to)

?

"bg-white/20"

:

"bg-gray-100"

}

`

}

>

{item.icon}

</div>



<span

className="
font-medium
text-sm
"

>

{item.label}

</span>



{

isActive(item.to)

&&

<span className="
ml-auto
">

›

</span>

}



</Link>


))


}


</div>


</div>





{/* FOOTER CARD */}


<div

className="
mx-5
mb-6

rounded-3xl

bg-gray-900

p-5

text-white

"

>


<p className="
text-xs
text-gray-400
uppercase
tracking-widest
">

Tips

</p>


<p className="
mt-3
text-sm
leading-relaxed
">

Perbarui data pertanian secara rutin agar laporan lebih akurat.

</p>



</div>




</div>


</div>


</aside>



</>

)

}



export default Sidebar;