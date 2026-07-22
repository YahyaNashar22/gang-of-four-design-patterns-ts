// Memento
class EditorState {
    private readonly title      : string;
    private readonly content    : string;
    private readonly dateCreated: Date;

    public constructor(title: string, content: string) {
        this.title       = title;
        this.content     = content;
        this.dateCreated = new Date(Date.now());
    }

    public getTitle(): string{
        return this.title;
    }

    public getContent(): string{
        return this.content;
    }

    public getDate(): Date {
        return this.dateCreated;
    }

    public getName(): string {
        return `${this.dateCreated.getHours()}:${this.dateCreated.getMinutes()} - ${this.title}`
    }
}

export default EditorState;