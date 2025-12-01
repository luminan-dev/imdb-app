import assets from "../assets";

export const Footer = () => {
  return (
    <footer className="py-4 max-w-5xl mx-auto">
      <div className="flex-col justify-center align-center mx-auto w-fit">
        <div className="mx-auto w-fit justify-center">
          <a href="/" className="min-h-1 mx-auto px-9 mb-6 hover:bg-[rgb(216,179,44)] py-2 flex items-center h-fit rounded-3xl bg-[#f5c510]">
            <span className="overflow-hidden text-black font-semibold items-center text-[14px]">Sign in for more access</span>
          </a>
        </div>
        <div className="mx-auto flex gap-5 max-w-5xl">
          <div className="w-[401px] flex-col justify-center items-center border-2 px-12 font-semibold text-[20px]  border-[rgb(31,31,31)] rounded-[10px] pb-2 pt-4">
            <div className="text-white mx-auto w-fit">Follow IMDb on social</div>
            <div className="flex justify-between gap-2">
              <a className="hover:bg-[#1e1d1d] p-3 rounded-[50%]" href="/">
                <img src={assets.tiktok} alt="facebook img" />
              </a>
              <a className="hover:bg-[#1e1d1d] p-3 rounded-[50%]" href="/">
                <img src={assets.instagram} alt="facebook img" />
              </a>
              <a className="hover:bg-[#1e1d1d] p-3 rounded-[50%]" href="/">
                <img src={assets.xmeta} alt="facebook img" />
              </a>
              <a className="hover:bg-[#1e1d1d] p-3 rounded-[50%]" href="/">
                <img src={assets.youtube} alt="facebook img" />
              </a>
              <a className="hover:bg-[#1e1d1d] p-3 rounded-[50%]" href="/">
                <img src={assets.facebook} alt="facebook img" />
              </a>
            </div>
          </div>
          <div className="w-[401px] flex-col justify-center items-center border-2 px-6 font-semibold text-[20px]  border-[rgb(31,31,31)] rounded-[10px] pb-2 pt-4">
            <div className="text-white w-fit">Get the IMDb App</div>
            <div className="inline-block text-[#ffffffb3] text-[16px] font-normal">For Android and iOS</div>
          </div>
        </div>
        <div className="">
          <ul className="flex gap-3 mt-4 mx-auto w-fit">
            <li>
              <a href="/" className="text-white font-medium  p-2  hover:underline gap-1 flex items-center">
                Help
                <img className="w-3 h-3" src={assets.menu} alt="" />
              </a>
            </li>
            <li>
              <a href="/" className="text-white font-medium  p-2 hover:underline gap-1 flex items-center">
                Site Index
                <img className="w-3 h-3" src={assets.menu} alt="" />
              </a>
            </li>
            <li>
              <a href="/" className="text-white font-medium  p-2 hover:underline gap-1 flex items-center">
                IMDb Pro
                <img className="w-3 h-3" src={assets.menu} alt="" />
              </a>
            </li>
            <li>
              <a href="/" className="text-white font-medium  p-2 hover:underline gap-1 flex items-center">
                Box Office Mojo
                <img className="w-3 h-3" src={assets.menu} alt="" />
              </a>
            </li>
            <li>
              <a href="/" className="text-white font-medium  p-2 hover:underline gap-1 flex items-center">
                License ImDb Data
                <img className="w-3 h-3" src={assets.menu} alt="" />
              </a>
            </li>
          </ul>
        </div>
        <div className="">
          <ul className="flex gap-3 mt-4 mx-auto w-fit">
            <li>
              <a href="/" className="text-white font-medium  p-2  hover:underline gap-1 flex items-center">
                Press Room
              </a>
            </li>
            <li>
              <a href="/" className="text-white font-medium  p-2 hover:underline gap-1 flex items-center">
                Advertising
                <img className="w-3 h-3" src={assets.menu} alt="" />
              </a>
            </li>
            <li>
              <a href="/" className="text-white font-medium  p-2 hover:underline gap-1 flex items-center">
                Jobs
                <img className="w-3 h-3" src={assets.menu} alt="" />
              </a>
            </li>
            <li>
              <a href="/" className="text-white font-medium  p-2 hover:underline gap-1 flex items-center">
                Conditions of Use
              </a>
            </li>
            <li>
              <a href="/" className="text-white font-medium  p-2 hover:underline gap-1 flex items-center">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/" className="text-white font-medium  p-2 hover:underline gap-1 flex items-center">
                <img className="w-3 h-3" src={assets.menu} alt="" />
                Your Ads Privacy Choices
              </a>
            </li>
          </ul>
        </div>
        <div className="mx-auto w-fit mt-7">
          <a href="">
            <img className="bg-white" src={assets.amazon} alt="" />
          </a>
        </div>
        <div className="mx-auto w-fit mt-2 ">
          <span className="text-[rgba(255,255,255,0.7)] text-xs">© 1990-2025 by IMDb.com, Inc.</span>
        </div>
      </div>
    </footer>
  );
};
