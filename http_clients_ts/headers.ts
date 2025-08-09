function getContentType(resp: Response): string {
  console.log(resp);
  return resp.headers.get("Content-Type") ?? "";
}

export { getContentType };

console.log(
  getContentType(
    new Response(null, {
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer token123",
      },
    })
  )
);
