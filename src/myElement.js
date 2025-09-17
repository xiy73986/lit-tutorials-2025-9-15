import { LitElement, html } from "lit";

export class MyElement extends LitElement {

  static properties = {
    name: {},
  };

  constructor() {
    super();
    this.name = 'Hello again.';
  }

  changeName(event) {
    const input = event.target;
    this.name = input.value;
  }

  render() {
    return html`
    <p>${this.name}</p>
    <input @input=${this.changeName} placeholder="Enter your name">
    `;
  }
}

// customElements.define('my-element', MyElement);