export class FixtureElement {
  dataset = {};
  constructor(tag) {
    this.tag = tag;
    this.children = [];
  }
  get lastChild() {
    return this.children.at(-1);
  }
  get firstElementChild() {
    return this.children[0];
  }
  click() {
    return this.onclick();
  }
  remove() {
    const siblings = this.parent.children;
    siblings.splice(siblings.indexOf(this), 1);
  }
  append(...nodes) {
    for (const node of nodes) node.parent = this;
    this.children.push(...nodes);
  }
  replaceChildren(...nodes) {
    this.children = [];
    this.append(...nodes);
  }
  setAttribute(name, value) {
    this[name] = value;
  }
  focus() {}
}
