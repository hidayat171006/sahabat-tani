import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Lahan from "./pages/Lahan";
import Panen from "./pages/Panen";
import Pupuk from "./pages/Pupuk";
import Jadwal from "./pages/Jadwal";
import Laporan from "./pages/Laporan";
import PenggunaanPupuk from "./pages/PenggunaanPupuk";
import Cuaca from "./pages/Cuaca";
import Berita from "./pages/Berita";
import LandingLayout from "./layouts/LandingLayout";
import MainLayout from "./layouts/MainLayout";


function App() {

return (

<BrowserRouter>

<Routes>


{/* HALAMAN UTAMA */}

<Route
path="/"
element={
<LandingLayout>
<Home/>
</LandingLayout>
}
/>


{/* DASHBOARD */}

<Route
path="/dashboard"
element={
<MainLayout>
<Dashboard/>
</MainLayout>
}
/>




{/* MENU APLIKASI */}

<Route
path="/lahan"
element={
<MainLayout>
<Lahan/>
</MainLayout>
}
/>


<Route
path="/panen"
element={
<MainLayout>
<Panen/>
</MainLayout>
}
/>


<Route
path="/pupuk"
element={
<MainLayout>
<Pupuk/>
</MainLayout>
}
/>


<Route
path="/penggunaan-pupuk"
element={
<MainLayout>
<PenggunaanPupuk/>
</MainLayout>
}
/>


<Route
path="/jadwal"
element={
<MainLayout>
<Jadwal/>
</MainLayout>
}
/>


<Route
path="/laporan"
element={
<MainLayout>
<Laporan/>
</MainLayout>
}
/>


<Route
path="/cuaca"
element={
<MainLayout>
<Cuaca/>
</MainLayout>
}
/>


<Route
path="/berita"
element={
<MainLayout>
<Berita/>
</MainLayout>
}
/>



</Routes>

</BrowserRouter>

)

}


export default App;