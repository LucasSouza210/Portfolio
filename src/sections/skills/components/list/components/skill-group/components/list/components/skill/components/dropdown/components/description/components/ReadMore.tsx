import { useTranslate } from "../../../../../../../../../../../../../../../hooks/useTranslate"

export default function ReadMore({ expanded, onClick }: { expanded: boolean, onClick: () => void }) {

    const { line } = useTranslate()

    return (
        <button type="button" aria-expanded={expanded} className="text-xs sm:text-[13px] md:text-sm lg:text-[10px] xl:text-[11px] 2xl:text-xs font-semibold tracking-wider leading-5 sm:leading-5.5 md:leading-6 lg:leading-4.5 xl:leading-5 2xl:leading-5.5 text-action-brand" onClick={onClick}>
            {
                line(expanded ? "readLess" : "readMore")
            }
        </button>
    )
}