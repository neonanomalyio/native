const members = [
  { name: "Alex Rivera", email: "alex@example.com", role: "Owner", active: "Today" },
  { name: "Jordan Lee", email: "jordan@example.com", role: "Editor", active: "Yesterday" },
  { name: "Priya Shah", email: "priya@example.com", role: "Viewer", active: "Dec 2" },
];

// Invoker commands aren't in React's types yet, so they ride along as a spread.
const invite = { commandfor: "invite", command: "show-modal" };
const closeInvite = { commandfor: "invite", command: "close" };

function Seats({ used, total }: { used: number; total: number }) {
  return (
    <p>
      <label htmlFor="seats">
        {used} of {total} seats used
      </label>
      <progress id="seats" max={total} value={used}>
        {used} of {total}
      </progress>
    </p>
  );
}

export default function App() {
  return (
    <>
      <header>
        <a href="#home" aria-label="Acme home">
          Acme
        </a>
        <nav aria-label="Settings">
          <ul>
            <li>
              <a href="#general">General</a>
            </li>
            <li>
              <a href="#team" aria-current="page">
                Team
              </a>
            </li>
            <li>
              <a href="#billing">Billing</a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <hgroup>
          <h1>Team</h1>
          <p>Invite people and choose what they can do.</p>
        </hgroup>

        <Seats used={3} total={5} />

        <div>
          <button type="button" {...invite}>
            Invite member
          </button>
          <button type="button" aria-pressed="false">
            Show pending
          </button>
        </div>

        <table>
          <caption>Members</caption>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Role</th>
              <th scope="col">Last active</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.email}>
                <th scope="row">
                  {m.name}
                  <br />
                  <small>{m.email}</small>
                </th>
                <td>{m.role}</td>
                <td>{m.active}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Permissions</h2>
        <details name="permissions" open>
          <summary>Editors</summary>
          <p>Can edit and publish, but can&apos;t change billing or remove people.</p>
        </details>
        <details name="permissions">
          <summary>Viewers</summary>
          <p>Can read everything and leave comments.</p>
        </details>

        <dialog id="invite" closedby="any" aria-labelledby="invite-title">
          <h2 id="invite-title">Invite a member</h2>
          <form method="dialog">
            <label htmlFor="invite-email">Email</label>
            <input id="invite-email" name="email" type="email" required autoComplete="off" />
            <label htmlFor="invite-role">Role</label>
            <select id="invite-role" name="role" defaultValue="Editor">
              <option>Viewer</option>
              <option>Editor</option>
            </select>
            <footer>
              <button type="button" {...closeInvite}>
                Cancel
              </button>
              <button value="invite">Send invite</button>
            </footer>
          </form>
        </dialog>
      </main>
    </>
  );
}
