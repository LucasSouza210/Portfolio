import { useTranslate } from "../../../../../../../../../../../../../../../hooks/useTranslate"

export default function ReadMore({ expanded, onClick }: { expanded: boolean, onClick: () => void }) {

    const { line } = useTranslate()

    return (
        <button type="button" aria-expanded={expanded} className="text-xs sm:text-sm md:text-base lg:text-[10px] xl:text-[11px] 2xl:text-xs font-semibold tracking-wider leading-5 sm:leading-5.5 md:leading-6 lg:leading-4.5 xl:leading-5 2xl:leading-5.5 lg:underline-offset-4 xl:underline-offset-5 2xl:underline-offset-6 decoration-2 focus-visible:underline focus-visible:outline-hidden text-action-brand decoration-indigo-500" onClick={onClick}>
            {
                line(expanded ? "readLess" : "readMore")
            }
        </button>
    )
}