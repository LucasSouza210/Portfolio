import SectionContainer from "../../components/ui/section-container/SectionContainer";
import List from "./components/List";

export default function Projects() {
    return (
        <SectionContainer id="projects" title="projectsTitle" className="lg:items-center lg:justify-center">
            <List />
        </SectionContainer>
    )
}