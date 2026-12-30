import Lang from "../../../../../../ui/buttons/utility/lang/Lang";
import Mode from "../../../../../../ui/buttons/utility/Mode";
import MenuButton from "./components/MenuButton";

export default function Actions() {
    return (
        <div className="flex items-center lg:gap-2 xl:gap-2.25 2xl:gap-2.5">
            <Lang/>
            <Mode />
            <MenuButton />
        </div>
    )
}