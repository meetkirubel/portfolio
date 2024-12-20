import H2 from "@/components/ui/H2";
import { IconCloud } from "@/components/ui/Skill";

const iconSlugs = [
    "typescript",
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
];


export default function Skill() {
    return (
        <section className="my-[4rem]">

            <div className=" lg:min-h-[40rem]  container"

            >
                <H2 title="technical skills" />
                <IconCloud iconSlugs={iconSlugs} />
            </div>
        </section>
    );
}
