# List of records

Search, a table that can scroll sideways, and pagination. Only `<main>` is shown.

```html
<main>
  <h1>Invoices</h1>
  <search>
    <form>
      <div>
        <label for="q">Search invoices</label>
        <input id="q" name="q" type="search">
      </div>
      <button>Search</button>
    </form>
  </search>
  <div role="region" aria-labelledby="invoices" tabindex="0">
    <table>
      <caption id="invoices">Last 30 days</caption>
      <thead>
        <tr><th scope="col">Invoice</th><th scope="col" aria-sort="descending">Date</th><th scope="col">Amount</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row"><a href="/invoices/104">104</a></th><td><time datetime="2026-12-18">Dec 18</time></td><td>$240</td></tr>
      </tbody>
    </table>
  </div>
  <nav aria-label="Pagination">
    <ul>
      <li><a href="?page=1" aria-current="page">1</a></li>
      <li><a href="?page=2" rel="next">Next</a></li>
    </ul>
  </nav>
</main>
```

When the search finds nothing, keep the search form with what was typed, and replace the table and pagination:

```html
<section aria-labelledby="no-invoices">
  <h2 id="no-invoices">No invoices match “acme”</h2>
  <p>Check the spelling, or search by invoice number. <a href="/invoices">Show all invoices</a></p>
</section>
```
