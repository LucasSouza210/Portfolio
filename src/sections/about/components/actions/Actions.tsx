import Resume from "./components/Resume";
import Projects from "./components/Projects";

export default function Actions() {
    return (
        <div className="flex items-center gap-2.5 sm:gap-3 md:gap-3.5 lg:gap-2 xl:gap-2.25 2xl:gap-2.5">
            <Resume />
            <Projects />
        </div>
    )
}