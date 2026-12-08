import {Feed} from "feed";
import { getAllUpdates} from "@/lib/updates"


const feed = new Feed({
    title: "Belmontpark HOA updates",
    link: "https://www.belmontparkhoa.net",
    description: "Website for the Belmontpark HOA",
});

export async function GET() {
    const allposts = getAllUpdates()
    allposts.forEach((post) => {
        feed.addItem({
            title: `${post._meta.title ?? ""}`,
            link: `https://www.belmontparkhoa.net/updates/${post._meta.path}`,
            date: new Date(`${post.publishedAt}`),
            description: `${post.summary}`,

        })
    })
    return new Response(feed.rss2(), {
        headers: {
            "Content-Type": "application/rss+xml"
        },
    })
}