import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please provide a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  budget: z.string().min(1, "Please select a budget range"),
  message: z.string().min(5, "Message or notes must be at least 5 characters"),
  preferredSlot: z.string().optional(),
  type: z.enum(["inquiry", "discovery-call"]).optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = contactSchema.parse(body);

    // Logging contact request (In production, replace with Resend/SendGrid via env PROCESS_EMAIL_KEY)
    console.log("----------------------------------------");
    console.log("NEW CONTACT SUBMISSION RECEIVED:");
    console.log("Type:", validatedData.type || "inquiry");
    console.log("Name:", validatedData.name);
    console.log("Email:", validatedData.email);
    console.log("Company:", validatedData.company || "N/A");
    console.log("Service:", validatedData.service);
    console.log("Budget:", validatedData.budget);
    if (validatedData.preferredSlot) {
      console.log("Preferred Meeting Slot:", validatedData.preferredSlot);
    }
    console.log("Message:", validatedData.message);
    console.log("----------------------------------------");

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out! We will respond within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          errors: error.issues.map((i) => i.message),
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error. Please try again later.",
      },
      { status: 500 }
    );
  }
}
