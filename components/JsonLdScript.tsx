export function JsonLdScript({ data }: { data: object | object[] | null }) {
  if (!data) return null;
  const graph = Array.isArray(data) ? data : [data];
  const payload = graph.length === 1 ? graph[0] : graph;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}