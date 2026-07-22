import Editor from "./behavioral/memento/Editor.js";
import EditorHistory from "./behavioral/memento/EditorHistory.js";

class Main {
  public start(): void {
    console.log("Started application");
  }

  public run(): void {
    let editor  = new Editor();
    let history = new EditorHistory(editor);
    history.backup();
    editor.title   = "New Title";
    editor.content = "Changed the content";
    history.backup();
    history.showHistory();
    console.log(editor.title, editor.content);
    editor.title   = "Extra New";
    editor.content = "New CHANGES";
    history.backup();
    console.log(editor.title, editor.content);
    history.undo();
    console.log(editor.title, editor.content);
    history.showHistory();
  }
}

export default Main;
