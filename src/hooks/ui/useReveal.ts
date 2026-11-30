// useReveal.ts
import { useEffect, useRef, useState } from "react"

export default function useReveal<T extends HTMLElement>() {
    const ref = useRef<T>(null)
    const [isRevealed, setIsRevealed] = useState(false)

    useEffect(() => {
        const element = ref.current
        if (!element) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
                    setIsRevealed(true)
                    observer.disconnect()
                }
            },
            { rootMargin: "0px", threshold: 0 }
        )

        observer.observe(element)
        return () => observer.disconnect()
    }, [])

    return { ref, isRevealed }
}