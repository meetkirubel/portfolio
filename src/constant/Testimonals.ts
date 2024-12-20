import p1 from "@/assets/images/testimonials/p1.jpg"
import p2 from "@/assets/images/testimonials/p2.jpg"
import p3 from "@/assets/images/testimonials/p3.jpg"

export type TTestimonals = {
    message: string;
    name: string;
    job: string;
    img: string;
}

export const testimonalsData:TTestimonals[] = [
    {
        name:"Bantamlak Tilahun",
        job: "Backend Developer",
        message:"Boss excels as a creative, talented frontend developer.",
        img:p1
    },
    {
        name:"Zerubabel Yonas",
        job: "Frontend Developer",
        message:"Kira makes designs feel alive and effortless to use.",
        img:p2
    },
    {
        name:"Million Mulugeta",
        job: "FullStack Developer",
        message:"He simplifies the hardest problems into clean, solid code.",
        img:p3
    },
] 