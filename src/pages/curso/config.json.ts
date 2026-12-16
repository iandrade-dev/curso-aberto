export function GET() {
  return Response.json({ contas: import.meta.env.PUBLIC_CURSO_CONTAS === '1' });
}
