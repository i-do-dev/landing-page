

export const prerender = false; // ensure runtime redirect

export async function GET() {
  // ✅ Redirect user to /startup-basic dynamically
  return new Response(null, {
    status: 302,
    headers: {
       Location: "/startup-basic",
      
   
    },
  });
}


