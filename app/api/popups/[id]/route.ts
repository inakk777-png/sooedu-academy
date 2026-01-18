import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function DELETE(request: Request, props: { params: Promise<{ id: string }> }) {
    try {
        const params = await props.params;
        await prisma.popup.delete({
            where: { id: params.id },
        });
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete popup" }, { status: 500 });
    }
}

export async function PUT(request: Request, props: { params: Promise<{ id: string }> }) {
    try {
        const params = await props.params;
        const json = await request.json();
        const popup = await prisma.popup.update({
            where: { id: params.id },
            data: {
                title: json.title,
                content: json.content,
                isActive: json.isActive,
            },
        });
        return NextResponse.json(popup);
    } catch (error) {
        return NextResponse.json({ error: "Failed to update popup" }, { status: 500 });
    }
}
