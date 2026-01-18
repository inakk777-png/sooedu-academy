import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic'; // Ensure no caching for latest data

const YOUTUBE_CHANNEL_ID = "UCY93oGJ5W7R7o99xMtQ1LiQ";
const NAVER_BLOG_ID = "soo68111";

async function fetchYoutubeFeed() {
    try {
        const response = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`);
        const text = await response.text();

        const items = [];
        const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
        let match;

        while ((match = entryRegex.exec(text)) !== null) {
            const entry = match[1];
            const titleMatch = /<title>(.*?)<\/title>/.exec(entry);
            const linkMatch = /<link rel="alternate" href="(.*?)"\/>/.exec(entry);
            const publishedMatch = /<published>(.*?)<\/published>/.exec(entry);
            const thumbnailMatch = /<media:thumbnail url="(.*?)"/.exec(entry);

            if (titleMatch && linkMatch && publishedMatch) {
                items.push({
                    id: linkMatch[1], // Use URL as ID
                    type: "YOUTUBE",
                    title: titleMatch[1],
                    url: linkMatch[1],
                    thumbnailUrl: thumbnailMatch ? thumbnailMatch[1] : "",
                    publishedAt: new Date(publishedMatch[1]),
                });
            }
        }
        return items;
    } catch (e) {
        console.error("Youtube Feed Error", e);
        return [];
    }
}

async function fetchNaverBlogFeed() {
    try {
        const response = await fetch(`https://rss.blog.naver.com/${NAVER_BLOG_ID}`);
        // Response might need decoding if generic fetch messes up encoding (Naver often uses UTF-8, but sometimes EUC-KR? RSS is usually XML/UTF-8).
        // Next.js fetch usually handles text() well.
        const text = await response.text();

        const items = [];
        const itemRegex = /<item>([\s\S]*?)<\/item>/g;
        let match;

        while ((match = itemRegex.exec(text)) !== null) {
            const item = match[1];
            // Naver RSS titles and links often have CDATA
            const titleMatch = /<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/.exec(item);
            const linkMatch = /<link>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/link>/.exec(item);
            const dateMatch = /<pubDate>(.*?)<\/pubDate>/.exec(item);
            const descMatch = /<description>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/description>/.exec(item);

            let thumbnailUrl = "";
            if (descMatch) {
                const imgMatch = /<img[^>]+src=["'](.*?)["']/.exec(descMatch[1]);
                if (imgMatch) {
                    thumbnailUrl = imgMatch[1];
                }
            }

            if (titleMatch && linkMatch && dateMatch) {
                items.push({
                    id: linkMatch[1],
                    type: "BLOG",
                    title: titleMatch[1],
                    url: linkMatch[1],
                    thumbnailUrl: thumbnailUrl,
                    publishedAt: new Date(dateMatch[1]),
                });
            }
        }
        return items;
    } catch (e) {
        console.error("Naver Blog Feed Error", e);
        return [];
    }
}

export async function GET() {
    const [youtubeItems, blogItems] = await Promise.all([
        fetchYoutubeFeed(),
        fetchNaverBlogFeed()
    ]);

    const result = [];
    if (youtubeItems.length > 0) result.push(youtubeItems[0]);
    if (blogItems.length > 0) result.push(blogItems[0]);

    return NextResponse.json(result);
}
