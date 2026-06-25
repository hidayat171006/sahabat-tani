import OIP from "../assets/OIP.jpg";

function Navbar({ setOpenMenu }) {
  return (
    <header
      className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-emerald-100 px-4 md:px-8 py-3"
    >
      <div className="flex items-center justify-between">
        {/* KIRI */}
        <div className="flex items-center gap-4">
          {/* BUTTON MOBILE */}
          <button
            onClick={() => setOpenMenu(true)}
            className="md:hidden h-10 w-10 rounded-xl bg-emerald-600 text-white text-xl shadow"
          >
            ☰
          </button>

          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-emerald-50 flex items-center justify-center">
              <img src={OIP} alt="Logo Sahabat Tani" className="h-8 w-8" />
            </div>

            <div>
              <h1 className="font-bold text-gray-900">Sahabat Tani</h1>
              <p className="hidden md:block text-xs text-gray-500">
                Smart Farming System
              </p>
            </div>
          </div>
        </div>

        {/* SEARCH DESKTOP */}
        <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-5 py-2 w-96">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Cari data pertanian..."
            className="bg-transparent outline-none ml-3 w-full text-sm"
          />
        </div>

        {/* PROFILE */}
        <div className="flex items-center gap-3">
          <button className="hidden sm:block h-10 px-4 rounded-xl bg-emerald-50 text-emerald-700 text-sm font-medium">
            🔔
          </button>

          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/100"
              alt="Foto profil admin"
              className="h-10 w-10 rounded-full ring-2 ring-emerald-100"
            />

            <div className="hidden md:block">
              <p className="text-sm font-semibold">Admin</p>
              <p className="text-xs text-gray-500">Pengelola</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;

