export default function Index({ index }: { index: number }) {
    return (
        <p className="block lg:hidden text-xs sm:text-[13px] md:text-sm font-medium tracking-wider leading-min absolute top-3.5 sm:top-4 md:top-4.5 left-3.5 sm:left-4 md:left-4.5 text-muted">
            {
                `0${index + 1}`
            }
        </p>
    )
}