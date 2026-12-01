import { useTranslate } from "../../../../../hooks/useTranslate"
import type { PersonalSkill } from "../../../../../utils/constants"

export default function Badge({ skill }: { skill: PersonalSkill }) {

    const { line } = useTranslate()

    const Icon = skill.icon

    return (
        <span className="lg:w-fit flex items-center gap-1.25 sm:gap-1.5 md:gap-1.75 lg:gap-1.25 xl:gap-1.5 2xl:gap-1.75 px-2.5 sm:px-3 md:px-3.5 lg:px-1.75 xl:px-2.25 2xl:px-2.75 py-2 sm:py-2.25 md:py-2.5 lg:py-1.5 xl:py-1.75 2xl:py-2 border rounded-[7px] sm:rounded-lg md:rounded-[9px] lg:rounded-[5px] xl:rounded-md 2xl:rounded-[7px] text-xs sm:text-[13px] md:text-sm lg:text-[10px] xl:text-[11px] 2xl:text-xs font-medium tracking-wider bg-default border-default text-default">
            <Icon className="text-indigo-500" />
            {
                line(skill.title)
            }
        </span>
    )
}