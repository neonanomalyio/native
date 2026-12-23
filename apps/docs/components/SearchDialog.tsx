// Invoker attributes, spread because React's types don't have them yet.
const closeSearch = { commandfor: "site-search", command: "close" };

/**
 * The site's search: a native modal dialog with a search field and a list of links.
 * The header's button opens it with command="show-modal"; /search.js fills in the results.
 */
export function SearchDialog() {
  return (
    <dialog id="site-search" aria-label="Search the docs" closedby="any">
      <search>
        <form>
          <input type="search" name="q" aria-label="Search the docs" placeholder="Search the docs" autoComplete="off" enterKeyHint="go" autoFocus />
          <button type="button" {...closeSearch} aria-label="Close">
            <svg aria-hidden="true">
              <use href="/icons.svg#x" />
            </svg>
          </button>
        </form>
      </search>
      <p role="status" />
      <ol aria-label="Results" />
    </dialog>
  );
}
