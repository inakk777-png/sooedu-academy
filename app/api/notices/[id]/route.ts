import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request, props: { params: Promise<{ id: string }> }) {
    try {
        const params = await props.params;
        const id = parseInt(params.id);

        if (isNaN(id)) {
            return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
        }

        const notice = await prisma.notice.findUnique({
            where: { id },
            include: { attachments: true },
        });

        if (!notice) {
            return NextResponse.json({ error: "Notice not found" }, { status: 404 });
        }

        return NextResponse.json(notice);
    } catch (error) {
        console.error("GET Notice Error:", error);
        return NextResponse.json({ error: "Failed to fetch notice" }, { status: 500 });
    }
}

export async function PUT(request: Request, props: { params: Promise<{ id: string }> }) {
    try {
        const params = await props.params;
        const id = parseInt(params.id);
        if (isNaN(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

        const json = await request.json();
        const notice = await prisma.notice.update({
            where: { id },
            data: {
                title: json.title,
                content: json.content,
                isImportant: json.isImportant,
                isPopup: json.isPopup,
                attachments: {
                    deleteMany: {},
                    create: json.attachments?.map((a: any) => ({
                        url: a.url,
                        name: a.name,
                        type: a.type
                    })) || [],
                },
            },
            include: { attachments: true }
        });
        return NextResponse.json(notice);
    } catch (error) {
        console.error("PUT Notice Error:", error);
        return NextResponse.json({ error: "Failed to update notice" }, { status: 500 });
    }
}

export async function DELETE(request: Request, props: { params: Promise<{ id: string }> }) {
    try {
        const params = await props.params;
        const id = parseInt(params.id);
        if (isNaN(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

        const notice = await prisma.notice.findUnique({ where: { id }, include: { attachments: true } });
        if (!notice) return NextResponse.json({ error: "Notice not found" }, { status: 404 });

        // Manual delete safety net
        if (notice.attachments && notice.attachments.length > 0) {
            try {
                await prisma.attachment.deleteMany({
                    where: { noticeId: id }
                });
            } catch (err) {
                console.error("Attachment manual delete error:", err);
            }
        }

        await prisma.notice.delete({
            where: { id },
        });
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("DELETE Notice Error:", error);
        return NextResponse.json({ error: "Failed to delete notice" }, { status: 500 });
    }
}
