import {Feed} from "feed";
import { getAllUpdates} from "@/lib/updates"

export async function GET() {
    const feed = new Feed({
        title: "Belmontpark HOA updates",
        link: "https://www.belmontparkhoa.net",
        description: "Website for the Belmontpark HOA",
    });
    const allposts = await getAllUpdates()
    allposts.forEach((post) => {
        feed.addItem({
            title: `${post.title ?? ""}`,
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