import type { Tech } from "../../../../../../../../../../utils/constants"
import useDropdown from "../../../../../../../../../../hooks/ui/useDropdown"
import Card from "./components/card/Card"
import Dropdown from "./components/dropdown/Dropdown"

export default function Skill({ skill, align, column }: { skill: Tech, align: 'start' | 'center' | 'end', column: number }) {

    const { ref, open, toggle } = useDropdown()

    return (
        <div ref={ref}>
            <Card skill={skill} toggle={toggle} open={open} />
            <Dropdown open={open} align={align} column={column} skill={skill} />
        </div>
    )
}