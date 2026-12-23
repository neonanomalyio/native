# Settings page

An app page with a sidebar: a form, a switch, and a dialog that confirms before deleting. This is a whole document.

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Settings</title>
<link rel="stylesheet" href="/native.css">
</head>
<body>
<a href="#content">Skip to content</a>
<header>
  <a href="/">Acme</a>
  <nav aria-label="Account">
    <ul><li><a href="/account">Account</a></li></ul>
  </nav>
</header>
<div>
  <aside>
    <nav aria-label="Main">
      <ul>
        <li><a href="/projects">Projects</a></li>
        <li><a href="/settings" aria-current="page">Settings</a></li>
      </ul>
    </nav>
  </aside>
  <main id="content">
    <h1>Settings</h1>
    <form method="post">
      <div>
        <label for="name">Project name</label>
        <input id="name" name="name" value="Website" required>
      </div>
      <fieldset>
        <legend>Who can see it</legend>
        <label><input type="radio" name="access" value="team" checked> Team</label>
        <label><input type="radio" name="access" value="public"> Anyone with the link</label>
      </fieldset>
      <label><input type="checkbox" role="switch" name="digest" checked> Send a weekly summary</label>
      <footer>
        <button>Save changes</button>
        <button type="reset">Undo changes</button>
      </footer>
    </form>
    <h2>Delete project</h2>
    <p>This removes the project and its history.</p>
    <button type="button" commandfor="delete" command="show-modal">Delete project…</button>
    <dialog id="delete" role="alertdialog" aria-labelledby="delete-title" aria-describedby="delete-text">
      <h2 id="delete-title">Delete this project?</h2>
      <p id="delete-text">You can't undo this.</p>
      <form method="post" action="/delete">
        <footer>
          <button type="button" commandfor="delete" command="close" autofocus>Cancel</button>
          <button>Delete project</button>
        </footer>
      </form>
    </dialog>
  </main>
</div>
</body>
</html>
```
