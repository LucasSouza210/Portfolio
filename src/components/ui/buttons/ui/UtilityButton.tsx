import type { MouseEventHandler } from "react";

export default function UtilityButton({ children, className, menu, label, onClick }: { children: React.ReactNode, className?: string, menu?: boolean, label: string, onClick: MouseEventHandler }) {
    return (
        <button className={`items-center justify-center focus-ring ${menu ? 'flex lg:hidden rounded-md text-action-muted' : 'flex h-10 sm:h-11 md:h-12 lg:size-auto lg:-m-0.75 xl:-m-1 2xl:-m-1.25 lg:p-0.75 xl:p-1 2xl:p-1.25 max-lg:border rounded-lg sm:rounded-[9px] md:rounded-[10px] lg:rounded-full lg:focus-visible:outline-offset-0 max-lg:action-default text-action lg:text-action-muted border-default'} ${className}`} aria-label={label} onClick={onClick}>
            {children}
        </button>
    )
}