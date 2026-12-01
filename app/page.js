import announcements from "../data/announcements.json";

export default function Home() {
  return (
    <main>
      <small>Deploy using CI/CD</small>
      <h1>Class Board (Update)</h1>
      <h4>Btech Class Practical Excesises</h4>
      <p className="sub">DevOps demo: same code, two ways to deploy.</p>

      {announcements.map((a) => (
        <article key={a.id}>
          <h2>{a.title}</h2>
          <p>{a.body}</p>
        </article>
      ))}

      <p className="sub">
        <b>Note:</b> This is a demo application for educational purposes. It is not
      </p>

      <footer>
        {/* <p>Just footer content Updated to Check CI/CD via SSH</p> */}
        {/* <div><b>Version:</b> {process.env.NEXT_PUBLIC_VERSION}</div> 
        <div><b>Built:</b> {process.env.NEXT_PUBLIC_BUILD_TIME}</div>
        <div><b>Commit:</b> {process.env.NEXT_PUBLIC_COMMIT}</div>
        <div><b>Running on:</b> {process.env.NEXT_PUBLIC_TARGET}</div> */}
      </footer>
    </main>
  );
}
