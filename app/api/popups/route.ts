import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const popups = await prisma.popup.findMany({
            orderBy: { updatedAt: 'desc' },
        });
        return NextResponse.json(popups);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch popups" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const json = await request.json();
        const popup = await prisma.popup.create({
            data: {
                id: crypto.randomUUID(),
                title: json.title,
                content: json.content,
                isActive: json.isActive ?? true,
            },
        });
        return NextResponse.json(popup);
    } catch (error) {
        return NextResponse.json({ error: "Failed to create popup" }, { status: 500 });
    }
}
