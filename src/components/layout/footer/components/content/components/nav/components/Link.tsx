import { useTranslate } from "../../../../../../../../hooks/useTranslate"
import type { NavLink } from "../../../../../../../../utils/constants"

export default function Link({ link }: { link: NavLink }) {

    const { line } = useTranslate()

    return (
        <a href={`#${link.href}`} className="w-fit text-sm sm:text-base md:text-lg lg:text-[10px] xl:text-xs 2xl:text-sm font-medium tracking-wider leading-min lg:underline-offset-4 xl:underline-offset-5 2xl:underline-offset-6 decoration-2 focus-visible:underline focus-visible:outline-hidden text-action decoration-indigo-500">
            {
                line(link.label)
            }
        </a>
    )
}