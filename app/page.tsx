export default function Home() {
  return (
    <div className="container">
      <h1>Pastebin Lite</h1>
      <textarea id="content" rows={8}></textarea>
      <input id="ttl" type="number" placeholder="TTL seconds" />
      <input id="views" type="number" placeholder="Max views" />
      <button onClick={() => (window as any).createPaste()}>Create</button>
      <p id="result"></p>
      <script src="/app.js"></script>
    </div>
  );
}