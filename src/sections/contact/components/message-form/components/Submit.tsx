import { useTranslate } from "../../../../../hooks/useTranslate"

type SubmitProps = {
    loading: boolean
}

export default function Submit({ loading }: SubmitProps) {

    const { line } = useTranslate()

    return (
        <button type="submit" disabled={loading} aria-busy={loading} className="min-w-24 sm:min-w-26 md:min-w-28 lg:min-w-16 xl:min-w-19 2xl:min-w-22 h-11 sm:h-12 md:h-13 lg:h-8 xl:h-9 2xl:h-10 flex items-center justify-center px-4 sm:px-4.5 md:px-5 lg:px-4 xl:px-4.5 2xl:px-5 rounded-[10px] sm:rounded-[11px] md:rounded-xl lg:rounded-[7px] xl:rounded-lg 2xl:rounded-[9px] text-sm sm:text-base md:text-lg lg:text-[11px] xl:text-xs 2xl:text-[13px] font-medium tracking-wider disabled:opacity-60 disabled:cursor-not-allowed focus-ring focus-visible:outline-offset-2 action-brand text-action-inverse">
            {line(loading ? 'sendingButton' : 'submitButton')}
        </button>
    )
}