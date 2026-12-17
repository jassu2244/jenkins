import { expect, it } from "vitest";
import behavior from "../../../war/src/main/webapp/scripts/behavior.js?raw";
import hudsonBehavior from "../../../war/src/main/webapp/scripts/hudson-behavior.js?raw";

(0, eval)(behavior);
(0, eval)(hudsonBehavior);

it("links the label to the ID assigned by the optional block", () => {
  document.body.innerHTML = `
    <div class="tr optional-block-start">
      <span class="jenkins-checkbox">
        <input type="checkbox">
        <label class="attach-previous">Discard old builds</label>
      </span>
    </div>
    <div class="tr rowvg-start"></div>
    <div class="tr rowvg-end"></div>`;
  Behaviour.applySubtree(document.body);

  const input = document.querySelector("input");
  const label = document.querySelector("label");
  expect(label.control).toBe(input);
  label.click();
  expect(input.checked).toBe(true);
});

it("links each newly added checkbox to its own entry title", () => {
  document.body.replaceChildren();
  for (const title of ["First", "Second"]) {
    const row = document.body.appendChild(document.createElement("div"));
    row.innerHTML = `<div class="jenkins-form-label"></div>
      <div class="setting-main">
        <span class="jenkins-checkbox">
          <input type="checkbox">
          <label class="attach-previous js-checkbox-label-empty"></label>
        </span>
      </div>`;
    row.querySelector(".jenkins-form-label").innerText = title;
    Behaviour.applySubtree(row, true);

    const input = row.querySelector("input");
    expect(input.labels[0]?.textContent).toBe(title);
    input.labels[0].click();
    expect(input.checked).toBe(true);
  }
});
