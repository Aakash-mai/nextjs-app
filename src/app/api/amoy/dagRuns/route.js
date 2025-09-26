let history = []; // array to keep all submissions

export async function POST(req) {
  const body = await req.json();
  console.log(body);
  const data = body;
  // const data = JSON.parse(body);

  const entry = { name: data.name, age: data.age, timestamp: new Date().toISOString() };
  history.push(entry);

  return Response.json({ message: "Data received", data: entry });
}

export async function GET() {
  return Response.json({ history });
}