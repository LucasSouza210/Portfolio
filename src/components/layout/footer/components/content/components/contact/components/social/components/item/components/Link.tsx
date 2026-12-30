export default function Link({ url, email, info }: { url: string, email: boolean | undefined, info: string }) {
    return (
        <a href={email ? `mailto:${url}` : url} className="text-sm sm:text-base md:text-lg lg:text-[10px] xl:text-xs 2xl:text-sm font-medium tracking-wider leading-min lg:underline-offset-4 xl:underline-offset-5 2xl:underline-offset-6 decoration-2 focus-visible:underline focus-visible:outline-hidden text-action decoration-indigo-500" target="_blank" rel="noopener noreferrer">
            {info}
        </a>
    )
}