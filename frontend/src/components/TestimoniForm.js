import { useState } from "react";
import { tambahTestimoni } from "../services/testimoniService";


function TestimoniForm(){

const [data,setData]=useState({

nama:"",
isi:""

});


const handleSubmit=(e)=>{

e.preventDefault();


tambahTestimoni(data)

.then(()=>{

alert("Terima kasih, testimoni berhasil dikirim");


setData({

nama:"",
isi:""

});


})

.catch(err=>{

console.log(err);

});


};



return(

<section
className="
max-w-3xl
mx-auto
px-6
py-16
"
>


<div
className="
bg-white
rounded-[2.5rem]
shadow-xl
border
border-gray-100
p-8
md:p-10
"
>


{/* Header */}

<div
className="
text-center
"
>

<div
className="
mx-auto
w-16
h-16
rounded-full
bg-green-100
flex
items-center
justify-center
text-3xl
"
>

💬

</div>


<h2
className="
mt-5
text-3xl
font-bold
text-gray-900
"
>

Bagikan Pengalaman Anda

</h2>


<p
className="
mt-3
text-gray-500
"
>

Ceritakan pengalaman menggunakan Sahabat Tani

</p>


</div>





<form
onSubmit={handleSubmit}
className="
mt-8
space-y-5
"
>



{/* Nama */}

<div>

<label
className="
text-sm
font-semibold
text-gray-700
"
>

Nama Petani

</label>


<input

type="text"

placeholder="Masukkan nama Anda"

className="
mt-2
w-full
rounded-2xl
border
border-gray-200
px-5
py-3
outline-none
focus:border-green-500
focus:ring-4
focus:ring-green-100
transition
"

value={data.nama}

onChange={(e)=>

setData({

...data,

nama:e.target.value

})

}

/>


</div>





{/* Isi */}

<div>


<label
className="
text-sm
font-semibold
text-gray-700
"
>

Testimoni

</label>



<textarea

placeholder="Tulis pengalaman Anda..."

className="
mt-2
w-full
h-36
rounded-2xl
border
border-gray-200
px-5
py-4
outline-none
resize-none
focus:border-green-500
focus:ring-4
focus:ring-green-100
transition
"

value={data.isi}

onChange={(e)=>

setData({

...data,

isi:e.target.value

})

}

/>



</div>






<button

type="submit"

className="
w-full
rounded-full
bg-gradient-to-r
from-green-600
to-emerald-500
py-3
text-white
font-semibold
shadow-lg
shadow-green-200
hover:scale-[1.02]
transition
"

>

Kirim Testimoni 🌱

</button>




</form>



</div>



</section>


)

}


export default TestimoniForm;