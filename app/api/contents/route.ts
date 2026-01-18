import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const contents = await prisma.externalContent.findMany({
            orderBy: { publishedAt: "desc" },
        });
        return NextResponse.json(contents);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch contents" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const json = await request.json();
        const content = await prisma.externalContent.create({
            data: {
                type: json.type,
                title: json.title,
                url: json.url,
                thumbnailUrl: json.thumbnailUrl,
                publishedAt: new Date(json.publishedAt),
                isActive: true,
            },
        });
        return NextResponse.json(content);
    } catch (error) {
        return NextResponse.json({ error: "Failed to create content" }, { status: 500 });
    }
}
