import { FeaturedToday } from "../Components/FeaturedToday"
import { Videocard } from "../Components/Videocard"

export const Home = () => {
    return (
        <div>
            <Videocard />
            <FeaturedToday />
        </div>
    )
}