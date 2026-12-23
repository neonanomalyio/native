# Sign-in page

A short form. Only `<main>` is shown.

```html
<main>
  <h1>Sign in</h1>
  <form method="post">
    <div>
      <label for="email">Email</label>
      <input id="email" name="email" type="email" autocomplete="username" required>
    </div>
    <div>
      <label for="password">Password</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required>
    </div>
    <button>Sign in</button>
    <p><a href="/reset">Forgot your password?</a></p>
  </form>
</main>
```
