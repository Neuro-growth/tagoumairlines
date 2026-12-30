import { NextResponse } from 'next/server';
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {name,email,phone,message} = body;
    if (!name || !email || !phone || !message) return NextResponse.json({error:'Please complete all required fields.'},{status:400});
    const key = process.env.RESEND_API_KEY;
    const recipient = process.env.ENQUIRY_TO_EMAIL;
    if (!key || !recipient) return NextResponse.json({sent:false, message:'Email delivery is not configured. Continue via WhatsApp.'});
    const response = await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.ENQUIRY_FROM_EMAIL || 'Tagoum Aviation Website <onboarding@resend.dev>',to:[recipient],reply_to:email,subject:`Tagoum Aviation enquiry from ${name}`,text:`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nInterest: ${body.interest || 'Not specified'}\n\n${message}`})});
    if (!response.ok) return NextResponse.json({sent:false,message:'Email service could not send the enquiry. Continue via WhatsApp.'});
    return NextResponse.json({sent:true});
  } catch { return NextResponse.json({error:'Invalid enquiry.'},{status:400}); }
}
