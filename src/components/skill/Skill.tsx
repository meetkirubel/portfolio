import H2 from "@/components/ui/H2";
import { IconCloud } from "@/components/ui/Skill";

const slugs = [
    "typescript",
    "nestjs",
    "javascript",
    "java",
    "react",
    "html5",
    "css3",
    "nodedotjs",
    "express",
    "nextdotjs",
    "prisma",
    "amazonaws",
    "postgresql",
    "firebase",
    "nginx",
    "vercel",
    "jest",
    "docker",
    "git",
    "redux",
    "springboot",
    "graphql",
    "github",
    "tailwindcss",
    "figma",
    "go",
];


export default function Skill() {

    return (
        <section className="my-[4rem]">

            <div className=" lg:min-h-[40rem]  container"

            >
                <H2 title="technical skills" />
                <div className="relative">
                    <div className="absolute top-0 left-[50%] translate-x-[-50%] translate-Y-[0%] w-[50%] md:w-0 h-[40rem]" />
                    <IconCloud iconSlugs={slugs} />
                </div>
            </div>
        </section>
    );
}
