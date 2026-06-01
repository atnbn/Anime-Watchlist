async function saveAnimeId(id: number) {
  const res = await fetch("http://localhost:6004/save-anime-id", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id }),
  });

  if (!res.ok) {
    throw new Error("Failed to save anime ID");
  }

  return await res.json();
}

export { saveAnimeId };
