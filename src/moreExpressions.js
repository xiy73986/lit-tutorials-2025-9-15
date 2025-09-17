import { LitElement, html } from "lit";

export class MoreExpressions extends LitElement {
  static properties = {
    checked: {},
  };

  constructor() {
    super();
    this.checked = false;
  }

  render() {
    return html`
      <div>
        <input type="text" value="Hello there." ?disabled=${!this.checked} />
        <label>
          <input type="checkbox" @change="${this.setChecked}" /> Enable
          editing
        </label>
      </div>
    `;
  }

  setChecked(event) {
    this.checked = event.target.checked;
  }
}
