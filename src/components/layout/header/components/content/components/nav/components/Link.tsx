import type { Ref } from "react"
import { useTranslate } from "../../../../../../../../hooks/useTranslate"

type Props = {
    href: string
    label: string
    isActive: boolean
    onNavigate: (href: string) => void
    ref?: Ref<HTMLAnchorElement>
}

export default function Link({ href, label, isActive, onNavigate, ref }: Props) {

    const { line } = useTranslate()

    return (
        <a ref={ref} href={`#${href}`} aria-current={isActive ? "location" : undefined} className={`lg:rounded-md xl:rounded-[7px] 2xl:rounded-lg lg:-m-2 xl:-m-2.25 2xl:-m-2.5 lg:p-2 xl:p-2.25 2xl:p-2.5 font-medium tracking-wider leading-min focus-ring focus-visible:outline-offset-0 lg:text-xs xl:text-[13px] 2xl:text-sm ${isActive ? 'text-zinc-700 dark:text-zinc-100' : 'text-action'}`} style={{ transitionProperty: "color, opacity" }}
            onClick={(event) => {
                event.preventDefault()
                onNavigate(href)
            }}>
            {
                line(label)
            }
        </a>
    )
}