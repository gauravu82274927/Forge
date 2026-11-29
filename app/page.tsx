import Link from "next/link";
import { ArrowRight, ArrowUpRight, Flag, GitPullRequest, School } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ForgeHeroVisual } from "@/components/forge-hero-visual";
import { RecentListings } from "@/components/recent-listings";

const paths = [
  { href: "/hackathons", icon: Flag, title: "Join a hackathon", detail: "Meet builders entering the same event." },
  { href: "/teams/new", icon: GitPullRequest, title: "Recruit a teammate", detail: "Post your project and its open roles." },
  { href: "/organizers", icon: School, title: "Bring your community", detail: "Set up team discovery for your college or event." },
];

export default function Home() {
  return (
    <>
      <section className="launch-hero">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.03fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <p className="launch-label"><span /> Student project network</p>
            <h1 className="launch-title">Build with<br /><em>your people.</em></h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">Find a hackathon crew or a teammate for your next project. Start with the skills you bring.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button size="lg" asChild><Link href="/teams">Explore teams <ArrowRight className="ml-3" size={16}/></Link></Button>
              <Button size="lg" variant="outline" asChild><Link href="/teams/new">Post a project</Link></Button>
            </div>
          </div>
          <ForgeHeroVisual />
        </div>
      </section>
      <nav id="how-it-works" aria-label="Ways to use Forge" className="path-grid mx-auto grid max-w-6xl gap-3 px-4 py-7 sm:px-6 md:grid-cols-3">
        {paths.map(({href, icon: Icon, title, detail}) => <Link key={href} href={href} className="route-tile">
          <div><Icon size={22}/><ArrowUpRight size={17}/></div><h2>{title}</h2><p>{detail}</p>
        </Link>)}
      </nav>
      <RecentListings />
    </>
  );
}
