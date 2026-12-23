/**
 * The site's search: a native modal dialog with a search field and a list of links.
 * The header's button opens it with command="show-modal"; /search.js fills in the results.
 * Escape or a click outside closes it (closedby="any").
 */
export function SearchDialog() {
  return (
    <dialog id="site-search" aria-label="Search the docs" closedby="any">
      <search>
        <form>
          <input type="search" name="q" aria-label="Search the docs" placeholder="Search the docs" autoComplete="off" enterKeyHint="go" autoFocus />
        </form>
      </search>
      <p role="status" />
      <ol aria-label="Results" />
    </dialog>
  );
}
