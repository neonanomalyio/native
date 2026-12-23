// A Server Component: it reads the data and renders plain HTML. Nothing here ships to the browser.
import { listProjects } from "../lib/projects";
import { NewProject } from "./new-project";

export default async function Page() {
  const projects = await listProjects();

  return (
    <>
      <header>
        <a href="/" aria-label="Acme home">
          Acme
        </a>
        <nav aria-label="Main">
          <ul>
            <li>
              <a href="/" aria-current="page">
                Projects
              </a>
            </li>
            <li>
              <a href="#usage">Usage</a>
            </li>
            <li>
              <a href="#settings">Settings</a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <hgroup>
          <h1>Projects</h1>
          <p>Everything your team deploys, in one list.</p>
        </hgroup>

        {projects.length === 0 ? (
          <p>
            No projects yet. <a href="#new-project">Create your first project</a> and it shows up here.
          </p>
        ) : (
          <table>
            <caption>{projects.length} projects</caption>
            <thead>
              <tr>
                <th scope="col">Project</th>
                <th scope="col">Framework</th>
                <th scope="col">Visibility</th>
                <th scope="col">Updated</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.slug}>
                  <th scope="row">
                    {p.name}
                    <br />
                    <small>{p.slug}.acme.app</small>
                  </th>
                  <td>{p.framework}</td>
                  <td>{p.visibility === "public" ? "Public" : "Private"}</td>
                  <td>{p.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <section aria-labelledby="new-project">
          <h2 id="new-project">New project</h2>
          <NewProject />
        </section>
      </main>
    </>
  );
}
