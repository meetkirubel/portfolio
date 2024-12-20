import BoxReveal from "@/components/ui/BoxReveal";

const H2 = ({ title, container , center = false}: { title: string; container?: boolean; center?: boolean;}) => {
    return (
        <BoxReveal duration={.5}>
            <h2 className={`${container && "container"}  ${center && "text-center"} text-[1rem] md:text-[1.1rem] uppercase text-left w-full tracking-[.5rem] inline-block`}>
                {title}
            </h2>
        </BoxReveal>
    )
}

export default H2