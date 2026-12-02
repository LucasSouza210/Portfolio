import Name from "./components/Name";
import Description from "./components/Description";

export default function Info({ name, description, soon }: { name: string, description: string, soon: boolean | undefined }) {
    return (
        <div className="flex flex-col gap-2.5 sm:gap-2.75 md:gap-3 lg:gap-1.75 xl:gap-2.25 2xl:gap-2.75">
            <Name name={name} soon={soon} />
            <Description desc={soon ? 'developmentDescription' : description} />
        </div>
    )
}