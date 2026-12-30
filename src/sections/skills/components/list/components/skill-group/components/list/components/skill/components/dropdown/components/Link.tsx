import { FiArrowUpRight } from "react-icons/fi";

export default function Link({ url }: { url: string }) {
    return (
        <a href={url} className="size-7 sm:size-8.5 md:size-10 lg:size-6 xl:size-7 2xl:size-8 flex items-center justify-center border rounded-full focus-ring focus-visible:-outline-offset-1 action-elevated text-action-muted border-action" target="_blank" rel="noopener noreferrer">
            <FiArrowUpRight className="size-65/100" />
        </a>
    )
}