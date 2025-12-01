import assets from "../assets";

export const Videocard = () => {
  return (
    <div>
      <div className="mx-auto rounded-5xl w-full box-border w-full overflow-hidden relative mt-8 max-w-7xl">
        <a href="/">
          <img src={assets.posterOverlay} alt="posterOverlay" />
        </a>
        <div className="relative border-b-gray-400 border-b-2 rounded-lg overflow-hidden w-fit mt-[-250px] ml-6">
          <a href="/" className="w-fit">
            <img className="w-[166px] h-[244px]" src={assets.posterCard} alt="postercard" />
            <div className="absolute w-fit h-fit top-0 left-0">
              <button>
                <img className="w-[40px] h-[53px]" src={assets.watchlist} alt="" />
              </button>
            </div>
          </a>
        </div>
        <div className="flex">
          <div>
            <button>
              <img src={assets.startVideo} alt="startVideo img" className="hover:fill-yellow-400"/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
