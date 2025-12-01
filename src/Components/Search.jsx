import assets from "../assets";

export const Search = () => {
  return (
    <div className="flex-1 max-w-2xl mx-8">
      <div className="relative">
        <input type="text" placeholder="All" className="w-full h-[36px] bg-white text-black px-4 py-2 pr-12 rounded-[8px] focus:outline-yellow-500" />
        <div className="absolute right-0 top-0 h-full flex items-center pr-3">
          <button className="text-[#0000008a] hover:text-black">
            <img src={assets.search} alt="Search icon"/>
          </button>
        </div>
      </div>
    </div>
  );
};
