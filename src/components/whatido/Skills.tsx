import H2 from '@/components/ui/H2';
import Titles from '@/components/whatido/Title';


const data = [
    {
        title: "Creative UI/UX",
        speed: 0.7
    },
    {
        title: "cms",
        speed: 0.8
    },
    {
        title: "erp system",
        speed: 0.7
    },
    {
        title: "web app",
        speed: 0.9
    },
    {
        title: "telegram bot",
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
