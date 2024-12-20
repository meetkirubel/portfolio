import p1 from "@/assets/images/projects/p1.jpg";
import p2 from "@/assets/images/projects/p2.jpg";
import p3 from "@/assets/images/projects/p3.jpg";
import p4 from "@/assets/images/projects/p4.jpg";
import p5 from "@/assets/images/projects/p5.jpg";

export type TProject = {
    title: string;
    lung: string;
    img: string;
    liveLink: string;
}
export type TPortfolioData = TProject[]

export const PortfolioData: TPortfolioData = [
    {
        title: "Ad Pictuer Website",
        lung: "Next js, Framer Motion, lenis Scroll, Express js",
        img: p1,
        liveLink: "https://adpicturesethio.com/en",
    },
    {
        title: "Oda Award Website",
        lung: "Next js, Framer Motion, lenis Scroll, Strapi js",
        img: p2,
        liveLink: "https://www.odaaward.com/en",

    },
    {
        title: "Abkem PLC Website",
        lung: "Next js, Framer Motion, lenis Scroll",
        img: p3,
        liveLink: "https://abkem.com/",

    },
    {
        title: "BTM Ethiopia Website",
        lung: "CMS, Wordpress, PHP",
        img: p4,
        liveLink: "https://www.figma.com/design/pcgEDldm7q2FT00arczEri/Dev-Portfolio?node-id=0-1&t=UMWj4JavPtpLmTio-1",
    },
    {
        title: "Ui/Ux Design",
        lung: "Figma",
        img: p5,
        liveLink: "https://www.figma.com/design/pcgEDldm7q2FT00arczEri/Dev-Portfolio?node-id=0-1&t=UMWj4JavPtpLmTio-1",
    },
]
