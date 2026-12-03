import H2 from '@/components/ui/H2';
import Titles from '@/components/whatido/Title';


const data = [

    {
        title: "Fintech & Banking",
        speed: 0.8
    },
    {
        title: "Transport Tech",
        speed: 0.7
    },
    {
        title: "Creative UI/UX",
        speed: 0.7
    },
    {
        title: "web app",
        speed: 0.9
    },
    {
        title: "LMS",
        speed: 0.9
    },

]

export default function Projects() {
    return (
        <div className="container grid gap-[4rem]">
            <H2 title='What I Do' />
            <Titles data={data} />
        </div>
    )
}
