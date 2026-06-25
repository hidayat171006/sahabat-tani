
import Logo from "../assets/OIP.jpg";
import { Link } from "react-router-dom";

function HomeNavbar() {
  return (
    <nav
      className="
        sticky top-0 z-50
        bg-white/80
        backdrop-blur
        border-b
        border-green-100
      "
    >
    <div className="
      max-w-7xl
      mx-auto
      px-6
      py-4
      flex
      justify-between
      items-center
    ">
      <div className="flex items-center gap-3">

        <div className="
w-14 h-14
          rounded-2xl
          overflow-hidden
        ">
          <img
            src={Logo}
            alt="Logo Sahabat Tani"
            className="w-full h-full object-contain"
          />
        </div>

        <div>
          <h1 className="
            font-bold
            text-xl
            text-green-700
          ">
            Sahabat Tani
          </h1>

          <p className="
            text-xs
            text-gray-500
          ">
            Platform Pertanian Digital
          </p>
        </div>

      </div>

      <div className="
        hidden
        md:flex
        gap-8
        text-gray-700
        font-medium
      ">
        <a href="#fitur">Fitur</a>
        <a href="#statistik">Statistik</a>
        <a href="#testimoni">Testimoni</a>

        <Link
          to="/dashboard"
          className="
            bg-green-600
            text-white
            px-5
            py-2
            rounded-full
          "
        >
          Dashboard
        </Link>
      </div>

      <button className="
        md:hidden
        text-3xl
      ">
        ☰
      </button>

    </div>
  </nav>
  );
}

export default HomeNavbar;

