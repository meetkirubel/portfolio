import p1 from "@/assets/images/projects/p1.webp";
import p2 from "@/assets/images/projects/p2.webp";
import p3 from "@/assets/images/projects/p3.webp";

export type TProject = {
  title: string;
  lung: string;
  img: string;
  liveLink: string;
};
export type TPortfolioData = TProject[];

export const PortfolioData: TPortfolioData = [
  {
    title: "Dashen Bank",
    lung: "Backend",
    img: p1,
    liveLink:
      "https://play.google.com/store/apps/details?id=com.dashen.dashensuperapp&hl=en",
  },
  {
    title: "CBE Superapp",
    lung: "Backend",
    img: p2,
    liveLink:
      "https://play.google.com/store/apps/details?id=com.cbe.superapp&hl=en",
  },
  {
    title: "Ui/Ux Design",
    lung: "Figma",
    img: p3,
    liveLink:
      "https://www.figma.com/design/pcgEDldm7q2FT00arczEri/Dev-Portfolio?node-id=0-1&t=UMWj4JavPtpLmTio-1",
  },
];
