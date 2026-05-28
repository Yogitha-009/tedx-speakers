import { NextResponse } from "next/server";

export async function GET() {
    try {

        const response = await fetch(
            "https://speakers-backend.onrender.com/api/v1/speakers",
            {
                cache: "no-store",
            }
        );

        if (!response.ok) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Failed to fetch speakers",
                },
                {
                    status: response.status,
                }
            );
        }

        const data = await response.json();

        return NextResponse.json(data);

    } catch (error) {

        return NextResponse.json(
            {
                success: false,
                message: "Server error",
            },
            {
                status: 500,
            }
        );
    }
}