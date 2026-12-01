import Avatar from "./components/Avatar";
import Info from "./components/info/Info";
import Services from "../services/Services";

export default function Profile() {
    return (
        <div className="w-full lg:w-fit lg:h-fit flex lg:flex-col items-center lg:justify-center gap-5 sm:gap-5.5 md:gap-6 lg:gap-2 xl:gap-2.5 2xl:gap-3 lg:p-4.5 xl:p-5 2xl:p-5.5 lg:border lg:rounded-[20px] xl:rounded-[22px] 2xl:rounded-3xl shrink-0 lg:bg-default lg:border-default">
            <div className="w-full lg:h-fit flex lg:flex-col items-center lg:justify-center gap-5 sm:gap-5.5 md:gap-6 lg:gap-2.5 xl:gap-3 2xl:gap-3.5">
                <Avatar />
                <Info />
            </div>
            <Services />
        </div>
    )
}