import { useTranslate } from "../../../../../../../../../hooks/useTranslate"

export default function Title({ title }: { title: string }) {

    const { line } = useTranslate()

    return (
        <p className="text-sm sm:text-base md:text-lg lg:text-[11px] xl:text-[13px] 2xl:text-[15px] font-medium tracking-wider text-default">
            {line(title)}
        </p>
    )
}