import assets from "../assets";

export const Menu = () => {
  return (
    <div className="flex items-center gap-6">
      <img src={assets.logo} alt="" />
      <button className="flex items-center gap-2 hover:bg-[#3a3939] px-4 py-1 rounded-3xl">
        <img src={assets.menu} alt="menu icon" />
        <span className="font-semibold text-[14px]">Menu</span>
      </button>
    </div>
  );
};
