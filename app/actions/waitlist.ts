"use server";

export interface WaitlistFormData {
  email: string;
  interest: string;
  honeypot?: string; // Spam protection - should be empty
}

export interface WaitlistResponse {
  success: boolean;
  message: string;
}

export async function submitWaitlist(data: WaitlistFormData): Promise<WaitlistResponse> {
  // Honeypot check - if this field has a value, it's likely a bot
  if (data.honeypot) {
    // Pretend success to not alert the bot
    return { success: true, message: "Thank you for joining!" };
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return { success: false, message: "Please enter a valid email address." };
  }

  // TODO: Add rate limiting with Upstash Redis
  // const rateLimitResult = await rateLimit(ip);
  // if (!rateLimitResult.success) {
  //   return { success: false, message: "Too many requests. Please try again later." };
  // }

  // TODO: Save to Supabase
  // const { error } = await supabase.from("waitlist").insert({
  //   email: data.email,
  //   interest: data.interest,
  // });
  // if (error) {
  //   if (error.code === "23505") {
  //     return { success: false, message: "This email is already on the waitlist!" };
  //   }
  //   return { success: false, message: "Something went wrong. Please try again." };
  // }

  // Mock implementation - log to console
  console.log("📧 Waitlist signup:", {
    email: data.email,
    interest: data.interest,
    timestamp: new Date().toISOString(),
  });

  // TODO: Send confirmation email with Resend
  // await resend.emails.send({
  //   from: "Zombie Farm <noreply@zombiefarm.game>",
  //   to: data.email,
  //   subject: "Welcome to the Horde!",
  //   html: "...",
  // });

  return {
    success: true,
    message: "Welcome to the horde! Check your email for confirmation.",
  };
}
