import { useTranslate } from "../../../hooks/useTranslate"

export default function Heading({ text, translate = true, className }: { text: string, translate?: boolean, className?: string }) {

    const { line } = useTranslate()

    return (
        <p className={`font-medium tracking-wider text-title ${className ?? 'text-base sm:text-lg md:text-xl lg:text-xs xl:text-sm 2xl:text-base'}`}>
            {
                translate ? line(text) : text
            }
        </p>
    )
}