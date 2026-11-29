import Link from "next/link";
import { ArrowRight, CalendarDays, Link2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "For organizers", description: "Help hackathon participants and campus builders find teammates." };

export default function Organizers() {
  return <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
    <section className="forge-page-heading">
      <p className="forge-eyebrow mb-4">For campus clubs and hackathon organizers</p>
      <h1 className="max-w-2xl text-5xl font-semibold">Give your event a place to form teams.</h1>
      <p className="my-6 max-w-xl leading-relaxed text-muted-foreground">Group participants around your official event link. Students can see who is looking for a team and which teams are recruiting.</p>
      <Button asChild><Link href="/hackathons?post=1">Start an event listing <ArrowRight size={16} className="ml-2"/></Link></Button>
    </section>
    <div className="grid gap-4 md:grid-cols-3">
      {[
        {icon: CalendarDays, title: "List the event", text: "Add the official event URL, dates and a short overview in the hackathon hub."},
        {icon: Link2, title: "Share the event board", text: "Open the event in Forge and copy its board link into your registration email or club chat."},
        {icon: Users, title: "Help participants connect", text: "Ask builders to post using the same official event URL so their listings appear together."}
      ].map(({icon: Icon,title,text}) => <article className="forge-panel p-6" key={title}><Icon className="mb-6" size={24}/><h2 className="text-xl font-semibold">{title}</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></article>)}
    </div>
  </div>;
}
