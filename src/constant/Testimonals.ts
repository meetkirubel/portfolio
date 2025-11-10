import p1 from "@/assets/images/testimonials/p1.jpg";
import p2 from "@/assets/images/testimonials/p2.jpg";
import p3 from "@/assets/images/testimonials/p3.jpg";
import p4 from "@/assets/images/Frame.svg";

export type TTestimonals = {
  message: string;
  name: string;
  job: string;
  img: string;
};

export const testimonalsData: TTestimonals[] = [
  {
    name: "Bantamlak Tilahun",
    job: "Backend Developer",
    message: "Kira excels as a creative, talented frontend developer",
    img: p1,
  },
  {
    name: "Yohans Teshome",
    job: "Lead Developer",
    message:
      "Kira delivers high-quality, maintainable code with creative solutions.",
    img: p4,
  },
  {
    name: "Beshatu Tolemariam",
    job: "CEO",
    message: "Kira turns ideas into impactful digital experiences.",
    img: p4,
  },
  {
    name: "Hana Engdasew",
    job: "Content Creator",
    message:
      "Working with Kira is inspiring; projects feel fresh and user-focused.",
    img: p4,
  },

  {
    name: "Zerubabel Yonas",
    job: "Frontend Developer",
    message: "Kira makes designs feel alive and effortless to use.",
    img: p2,
  },
  {
    name: "Million Mulugeta",
    job: "FullStack Developer",
    message: "He simplifies the hardest problems into clean, solid code.",
    img: p3,
  },
];
