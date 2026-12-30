import { useTranslate } from "../../../../../../../hooks/useTranslate"
import { LuDownload } from "react-icons/lu"

export default function Resume() {

    const { line } = useTranslate()

    return (
        <button className="h-11 sm:h-12 md:h-13 lg:h-8 xl:h-9.5 2xl:h-11 flex items-center justify-center gap-1 sm:gap-1.25 md:gap-1.5 lg:gap-1 xl:gap-1.25 2xl:gap-1.5 px-4 sm:px-4.5 md:px-5 lg:px-3 xl:px-3.5 2xl:px-4 rounded-lg sm:rounded-[9px] md:rounded-[10px] lg:rounded-md xl:rounded-[7px] 2xl:rounded-lg text-sm sm:text-[15px] md:text-base lg:text-[10px] xl:text-xs 2xl:text-sm font-medium tracking-wider focus-ring focus-visible:outline-offset-2 action-brand text-action-inverse">
            {
                line('resume')
            }
            <LuDownload />
        </button>
    )
}