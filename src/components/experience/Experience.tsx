import BoxReveal from "@/components/ui/BoxReveal";
import H2 from "@/components/ui/H2"
type TExperience = {
    time: string;
    job: string;
    company: string;
}
const Experience = () => {
    const data: TExperience[] = [
        {
            time: "Now",
            job: "Backend Developer",
            company: "EagleLion System Technology",
        },
        {
            time: "2025",
            job: "Full-Stack Engineer",
            company: "Beshatu Tolemariam Multimedia",
        },
        {
            time: "2024",
            job: "Full-Stack Engineer",
            company: "bluzon and go digital",
        },
        {
            time: "2023",
            job: "Frontend Dev & UI/UX Designer (USA remot)",
            company: "Wisepixel LLC",
        },
        {
            time: "2023",
            job: "Full-Stack Developer",
            company: "tednet",
        },
        {
            time: "since 2021",
            job: "full stack dev",
            company: "freelance",
        },

    ];

    return (
        <section className="my-[4rem]">
            <div className="container">
                <H2 title="History" />
            </div>
            <div className="mt-16 grid gap-[2rem]">
                {
                    data.map((item, idx) => (

                        <Comapany key={idx} data={item} />
                    )
                    )
                }
            </div>
        </section>
    )
}

export default Experience
type CompanyProps = {
    data: TExperience;
}
const Comapany = ({ data }: CompanyProps) => {
    return (

        <div className="grid gap-[2rem]">
            <div className="container">
                <div className="grid grid-cols-4 text-[1.8rem] sm:text-[1.8rem] md:text-[2rem] lg:text-[3rem]">
                    <div>
                        <BoxReveal duration={1}>
                            <p className="uppercase">{data.time}</p>
                        </BoxReveal>

                    </div>

                    <div className="capitalize col-span-3 grid gap-[.5rem] w-full">
                        <BoxReveal duration={.8}>
                            <p>{data.job}</p>
                        </BoxReveal>
                        <BoxReveal duration={.5}>
                            <p className="text-[1.2rem] font-light">{data.company}</p>
                        </BoxReveal>
                    </div>
                </div>
            </div>
            <hr className="border-[--foreground] opacity-20" />
        </div>
    )
}