const email = "kumar@gmail.com";
const password = "252252";

async function testLogin() {
  try {
    const res = await fetch('http://localhost:8080/api/v1/auth/authenticate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    console.log("Token:", data.token);
    
    if (data.token) {
        const payloadStr = Buffer.from(data.token.split('.')[1], 'base64').toString();
        console.log("Payload:", payloadStr);
        const payload = JSON.parse(payloadStr);
        console.log("Parsed Payload:", payload);
        
        const role = payload.roles || payload.role || (payload.authorities && payload.authorities[0]?.authority?.replace('ROLE_', '')) || 'PATIENT';
        console.log("Extracted Role:", role);
    }
  } catch (e) {
    console.error(e);
  }
}

testLogin();
