import styles from "./missions.module.css";

export const metadata = {
  title: "Missions",
  description:
    "Explore Frank’s interactive prototypes for guided work and sharing.",
};

export default function Missions() {
  return (
    <main id="main" className={styles.missions}>
      <div className={styles.kicker}>
        Frank Guglielmo　 /　 Interactive demos
      </div>
      <h1>Missions</h1>
      <p>
        Explore a prototype or press <kbd>⌘ K</kbd> to jump straight to a
        workspace.
      </p>
      <div className={styles.grid}>
        <article>
          <div aria-hidden="true" className={styles.studio}>
            <div className={styles.card}>
              <b>2027</b>
              <i>Wrapped</i>
              <span>✺</span>
            </div>
          </div>
          <div className={styles.details}>
            <small>01　/　Paradiso · Long-horizon tasks</small>
            <h2>your year, wrapped</h2>
            <p>
              Build a year in pictures with a team of agents. Switch to the
              operator view to set the rules and review the final cut.
            </p>
            <div className={styles.links}>
              <a href="/handshake-mission/paradiso/fellow">Fellow studio ↗</a>
              <a href="/handshake-mission/paradiso/operator">Operator ↗</a>
            </div>
          </div>
        </article>
        <article>
          <div aria-hidden="true" className={styles.inbox}>
            <div>
              <b>Share to inbox</b>
              <span>↗</span>
              <i />
              <i />
              <em>Send →</em>
            </div>
          </div>
          <div className={styles.details}>
            <small>02　/　Messaging</small>
            <h2>Share to Inbox</h2>
            <p>
              Pick a post from the feed, share it with a connection, and follow
              the conversation in a simulated inbox.
            </p>
            <div className={styles.links}>
              <a href="/handshake-mission/share-to-inbox">Open demo ↗</a>
              <a href="https://youtu.be/grqJSXwwD-M?si=BMrU2KLcild4nzC7" target="_blank" rel="noopener noreferrer">Video</a>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
