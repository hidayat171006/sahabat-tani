import { useEffect, useState, useRef } from "react";
import { getLaporan } from "../services/laporanService";
import Footer from "../components/Footer";
import Testimoni from "../components/Testimoni";
import TestimoniForm from "../components/TestimoniForm";
import hero from "../assets/hero-farm.jpg";
import tentangImg from "../assets/Penerapan-Teknologi-Pertanian-4-0-091019-pf-2_2.jpg";





// eslint-disable-next-line no-unused-vars
function Home(){


  const homeRef = useRef(null);




  const [statistik, setStatistik] = useState({
    total_lahan: 0,
    total_panen: 0,
    total_produksi: 0,
    total_pendapatan: 0,
  });


  useEffect(() => {
    getLaporan()
      .then((res) => {
        setStatistik(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);




return(

<div 
ref={homeRef}
className="pt-24"
>

<nav
  className="
    fixed
    top-0
    left-0
    right-0
    z-40
    bg-white/80
    backdrop-blur-xl
    shadow-sm
    border-b
    border-green-100
  "
>
  <div
    className="
      max-w-7xl
      mx-auto
      px-6
      py-4
      flex
      justify-between
      items-center
    "
  >
    <h1
      className="
        text-2xl
        font-bold
        text-green-700
      "
    >
      🌱 Sahabat Tani
    </h1>

    <div
      className="
        hidden
        md:flex
        gap-6
        font-medium
      "
    >
      <button
        onClick={() =>
          homeRef.current.scrollIntoView({
            behavior: "smooth",
          })
        }
        className="hover:text-green-600"
      >
        Home
      </button>

      <a href="#tentang" className="hover:text-green-600">
        Tentang
      </a>

      <a href="#fitur" className="hover:text-green-600">
        Fitur
      </a>

      <a href="#statistik" className="hover:text-green-600">
        Statistik
      </a>

      <a href="#testimoni" className="hover:text-green-600">
        Testimoni
      </a>
    </div>
  </div>
</nav>



<section className="min-h-screen bg-gradient-to-b from-green-50 to-white">


<div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">



<div>


<p className="text-green-600 font-semibold mb-3">
PERTANIAN DIGITAL
</p>


<h1 className="text-5xl font-bold text-gray-900 leading-tight">

Kelola Pertanian
Lebih Mudah Dengan
Sahabat Tani

</h1>


<p className="mt-6 text-gray-600 text-lg">

Sistem manajemen pertanian untuk mengelola lahan,
panen, pupuk, laporan dan informasi cuaca.

</p>



<div className="mt-8 flex gap-4">


<a
href="/dashboard"
className="bg-green-600 text-white px-7 py-3 rounded-full"
>

Mulai Sekarang

</a>


<a
href="#fitur"
className="border border-green-600 text-green-700 px-7 py-3 rounded-full"
>

Pelajari

</a>


</div>


</div>




<div
className="
rounded-[40px]
overflow-hidden
shadow-2xl
animate-pulse
"
>

<img

src={hero}

alt="Pertanian"

className="
w-full
h-[450px]
object-cover
"

/>


</div>




</div>


</section>




<section
  id="tentang"
  className="
    py-20
    px-6
    bg-white
  "
>

  <div
    className="
      max-w-6xl
      mx-auto
      grid
      md:grid-cols-2
      gap-10
      items-center
    "
  >
    <div>
      <h2
        className="
          text-4xl
          font-bold
          text-gray-900
        "
      >
        Tentang Sahabat Tani
      </h2>

      <p
        className="
          mt-5
          text-gray-600
          text-lg
          leading-relaxed
        "
      >
        Sahabat Tani adalah aplikasi manajemen pertanian
        digital yang membantu petani mengelola data lahan,
        panen, pupuk, laporan, serta informasi pertanian
        dalam satu platform.
      </p>

      <p
        className="
          mt-4
          text-gray-600
        "
      >
        Kami hadir untuk membantu pertanian menjadi lebih
        modern, terukur, dan mudah dipantau.
      </p>
    </div>

    <div
      className="
        rounded-3xl
        overflow-hidden
        shadow-xl
      "
    >
      <img
        src={tentangImg}
        alt="Teknologi Pertanian 4.0"
        className="
          w-full
          h-[350px]
          object-cover
        "
      />
    </div>
  </div>
</section>


<section id="statistik" className="py-16 px-6">


<div className="max-w-7xl mx-auto">


<div className="flex items-center justify-between">


<h2 className="text-3xl font-bold text-gray-900">

🌾 Statistik Sahabat Tani

</h2>


</div>



<div className="grid md:grid-cols-3 gap-6 mt-10">


<div className="bg-white shadow rounded-2xl p-6">


<h3>

🌱 Total Lahan

</h3>


<p className="text-4xl font-bold text-green-600">

{statistik.total_lahan}

</p>


</div>



<div className="bg-white shadow rounded-2xl p-6">


<h3>

🌾 Total Panen

</h3>


<p className="text-4xl font-bold text-yellow-600">

{statistik.total_panen}

</p>


</div>



<div className="bg-white shadow rounded-2xl p-6">


<h3>

⚖️ Produksi

</h3>


<p className="text-4xl font-bold text-blue-600">

{statistik.total_produksi} Kg

</p>


</div>



</div>


</div>


</section>




<section id="fitur" className="py-20 px-6 bg-gray-50">


<h2 className="text-3xl font-bold text-center text-gray-900">
Fitur Sahabat Tani
</h2>


<p className="text-center text-gray-600 mt-3">
Kelola seluruh aktivitas pertanian dalam satu aplikasi
</p>



<div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-12">



<div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">
<div className="text-4xl">
🌱
</div>

<h3 className="font-bold text-lg mt-4">
Manajemen Lahan
</h3>

<p className="text-gray-600 mt-2 text-sm">
Kelola data lahan, luas area, lokasi, tanaman, dan perkiraan panen.
</p>

</div>



<div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">

<div className="text-4xl">
🌾
</div>

<h3 className="font-bold text-lg mt-4">
Manajemen Panen
</h3>

<p className="text-gray-600 mt-2 text-sm">
Catat hasil panen, produksi, harga jual, dan pendapatan.
</p>

</div>



<div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">

<div className="text-4xl">
🧪
</div>

<h3 className="font-bold text-lg mt-4">
Manajemen Pupuk
</h3>

<p className="text-gray-600 mt-2 text-sm">
Kelola stok pupuk, jenis pupuk, harga, dan penggunaan.
</p>

</div>




<div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">

<div className="text-4xl">
🚜
</div>

<h3 className="font-bold text-lg mt-4">
Penggunaan Pupuk
</h3>

<p className="text-gray-600 mt-2 text-sm">
Pantau pemakaian pupuk berdasarkan lahan dan tanggal.
</p>

</div>




<div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">

<div className="text-4xl">
📅
</div>

<h3 className="font-bold text-lg mt-4">
Jadwal Pertanian
</h3>

<p className="text-gray-600 mt-2 text-sm">
Atur jadwal kegiatan pertanian agar lebih terorganisir.
</p>

</div>




<div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">

<div className="text-4xl">
📑
</div>

<h3 className="font-bold text-lg mt-4">
Laporan Pertanian
</h3>

<p className="text-gray-600 mt-2 text-sm">
Lihat laporan produksi, pendapatan, dan keuntungan.
</p>

</div>




<div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">

<div className="text-4xl">
🌦️
</div>

<h3 className="font-bold text-lg mt-4">
Informasi Cuaca
</h3>

<p className="text-gray-600 mt-2 text-sm">
Pantau kondisi cuaca untuk membantu keputusan bertani.
</p>

</div>




<div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">

<div className="text-4xl">
📰
</div>

<h3 className="font-bold text-lg mt-4">
Berita Pertanian
</h3>

<p className="text-gray-600 mt-2 text-sm">
Dapatkan informasi terbaru dunia pertanian.
</p>

</div>




</div>


</section>




<section
id="testimoni"
className="
py-20
px-6
bg-green-700
"
>


<h2
className="
text-3xl
font-bold
text-center
text-white
"
>
Apa Kata Petani?
</h2>



<div
className="
max-w-6xl
mx-auto
grid
md:grid-cols-3
gap-6
mt-10
"
>


<Testimoni
nama="Pak Budi"
isi="Sahabat Tani membantu saya mengetahui perkembangan lahan."
/>


<Testimoni
nama="Bu Ani"
isi="Pencatatan panen sekarang lebih cepat dan rapi."
/>


<Testimoni
nama="Pak Joko"
isi="Penggunaan pupuk menjadi lebih terkontrol."
/>



</div>


</section>


<TestimoniForm/>

<Footer/>

</div>



)

}


export default Home;
