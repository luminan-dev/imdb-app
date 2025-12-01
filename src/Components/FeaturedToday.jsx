import assets from "../assets";

export const FeaturedToday = () => {
  return (
    <section className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-yellow-400 mb-8">Featured today</h2>

        <div className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-10 flex items-center gap-4">
            <div>
              <div className="flex   overflow-x-auto pb-4 scrollbar-hide">
                <img src={assets.zootopia2} alt="Zootopia 2" className="w-48 object-cover flex-shrink-0 rounded-lg shadow-lg snap-center" />
                <img src={assets.strangerThings} alt="Stranger Things" className="w-48 object-cover flex-shrink-0 rounded-lg shadow-lg snap-center" />
                <img src={assets.eternity} alt="Eternity" className="w-48 flex-shrink-0 rounded-lg object-cover shadow-lg snap-center" />
              </div>

              <div className="mt-6">
                <a className="text-xl block font-semibold">Staff Picks: What to Watch in November</a>
                <a href="#" className="text-cyan-400 hover:text-cyan-300 text-sm font-medium inline-flex items-center gap-1 mt-2">
                  See our picks
                </a>
              </div>
            </div>

            {/* <div>
              <div className="flex pb-4">
                <img src={assets.memoriam} alt="Actor" className="w-[192px] h-[300px] object-fill rounded-lg shadow-lg snap-center" />
                <img src={assets.memoriam} alt="Actor" className="w-[192px] h-[300px] object-fill rounded-lg shadow-lg snap-center" />
                
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-semibold flex items-center gap-3">
                  <img src={assets.menu} alt="" />
                  In Memoriam: Stars We Lost in 2025
                </h3>
                <a href="#" className="text-cyan-400 hover:text-cyan-300 text-sm font-medium inline-flex items-center gap-1 mt-2">
                  See the gallery
                </a>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};
