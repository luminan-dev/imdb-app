import assets from "../assets";
import { Menu, Search } from "../Components";

export const Header = () => {
  return (
    // <header className="flex bg-[#121212]">
    //   <div className="container max-w-7xl mx-auto my-3 flex items-center">
    //     <img src={assets.logo} alt="company-logo" />
    //     {/* Menu sect */}
    //     <Menu />
    //     {/* Search sect */}
    //     <Search />
    //   </div>
    // </header>
    <header className="bg-[#121212] text-white">
      <div className="max-w-7xl mx-auto px-4 flex  items-center justify-between h-16">
        <Menu />

        <Search />

        <div className="flex items-center gap-6 text-sm">
          <a href="#" className="text-[16px] hover:bg-[#3a3939] px-4 py-2 rounded-3xl">
            <span className="text-white font-bold hover:text-gray-200">IMDb</span>
            <span className="text-cyan-400 font-bold hover:text-cyan-300">Pro</span>
          </a>

          <div className="w-[2px] h-9 bg-gray-500"></div>

          <button className="flex items-center gap-1 hover:bg-[#3a3939] px-4 py-2 rounded-3xl">
            <img src={assets.watchlist} alt="watchlist icon " />
            <span>Watchlist</span>
          </button>
          <a href="#" className="hover:bg-[#3a3939] px-4 py-2 rounded-3xl font-semibold">
            Sign In
          </a>
          <select className="bg-transparent hover:bg-[#3a3939] px-4 py-2 rounded-3xl font-semibold border-none outline-none cursor-pointer">
            <option>EN</option>
          </select>
        </div>
      </div>
    </header>
  );
};
