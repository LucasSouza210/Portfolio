import { IoClose } from "react-icons/io5";
import useOverlay from "../../../../../../hooks/ui/useOverlay";

export default function Close() {

    const { closeOverlay } = useOverlay()

    return (
        <button type="button" className="size-fit rounded-full cursor-pointer focus-ring text-action-muted p-1 sm:p-1.25 md:p-1.5 -m-1 sm:-m-1.25 md:-m-1.5" onClick={closeOverlay}>
            <IoClose className="size-6 sm:size-7 md:size-8" />
        </button>
    )
}