import { PinballCard } from "./card.js";

export class PinballMiniCard extends PinballCard {
  mini = true;

  static getConfigElement() {
    const editor = PinballCard.getConfigElement();
    editor.mini = true;
    return editor;
  }

  getGridOptions() {
    return this.open ? { columns: 12, min_columns: 6 } : { columns: 6, min_columns: 6 };
  }
}
