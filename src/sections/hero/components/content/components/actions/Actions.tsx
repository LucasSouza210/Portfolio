import Resume from "./components/Resume";
import Contact from "./components/Contact";

export default function Actions() {
    return (
        <div className="flex gap-2.5 sm:gap-3 md:gap-3.5 lg:gap-2 xl:gap-2.5 2xl:gap-3">
            <Resume />
            <Contact />
        </div>
    )
}