import EditorState from "./EditorState.js";

// Originator
class Editor {
    public title   : string = "";
    public content : string = "";

    public createState(): EditorState {
        return new EditorState(this.title, this.content);
    }

    public restoreState(state: EditorState): void {
        this.title   = state.getTitle();
        this.content = state.getContent();
    }
}

export default Editor;