/*
 * Open an abstract when a shared URL targets its disclosure ID.
 * Normal navigation and abstract toggles use native HTML.
 */
function revealLinkedAbstract() {
  const sectionId = window.location.hash.slice(1);
  const target = document.getElementById(sectionId);

  if (target instanceof HTMLDetailsElement) {
    target.open = true;
    target.scrollIntoView();
  }
}

revealLinkedAbstract();
window.addEventListener("hashchange", revealLinkedAbstract);
