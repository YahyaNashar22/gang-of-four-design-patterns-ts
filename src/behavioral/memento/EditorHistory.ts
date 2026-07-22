import type Editor from "./Editor.js";
import type EditorState from "./EditorState.js";

// CareTaker
class EditorHistory {
 private states: EditorState[] = [];
 private editor: Editor;

 public constructor(editor: Editor) {
    this.editor = editor;
 }

 public backup(): void {
    this.states.push(this.editor.createState());
 }

 public undo(): void {
    if (this.states.length === 0) {
        return;
    }
    this.states.pop();
    const prevState: EditorState = this.states.at(-1) as EditorState;
    this.editor.restoreState(prevState);
    console.log(`removed state: ${prevState.getName()}`)
 }

 public showHistory(): void {
    console.log(`History: here's the list of mementos:`);
    this.states.forEach(state => (
        console.log(`${state.getName()}`)
    ));
 }
}

export default EditorHistory;