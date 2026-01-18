import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const isPopup = searchParams.get("isPopup") === "true";

        const where = isPopup ? { isPopup: true } : {};

        const notices = await prisma.notice.findMany({
            where,
            orderBy: { createdAt: "desc" },
            include: { attachments: true },
        });
        return NextResponse.json(notices);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch notices" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const json = await request.json();
        const notice = await prisma.notice.create({
            data: {
                title: json.title,
                content: json.content,
                isImportant: json.isImportant || false,
                isPopup: json.isPopup || false,
                attachments: {
                    create: json.attachments,
                },
            },
            include: {
                attachments: true,
            }
        });
        return NextResponse.json(notice);
    } catch (error) {
        return NextResponse.json({ error: "Failed to create notice" }, { status: 500 });
    }
}
