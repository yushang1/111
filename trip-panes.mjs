const buttons = document.querySelectorAll('.trip-switch button');

export function showTripPane(target) {
  const pane = target?.closest('#tripPlan, #tripResources');
  if (!pane) return;
  for (const button of buttons) {
    const section = document.getElementById(button.getAttribute('aria-controls'));
    const selected = section === pane;
    section.hidden = !selected;
    button.setAttribute('aria-pressed', String(selected));
  }
}

for (const button of buttons) {
  button.addEventListener('click', () => {
    showTripPane(document.getElementById(button.getAttribute('aria-controls')));
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  });
}
