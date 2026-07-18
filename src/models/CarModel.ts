class Car {
    #model: string = '';

    public constructor(model:string) {
        this.#model = model;
        console.log("Created Car:", this.#model);
    }

    public getModel() {
        return this.#model;
    }
}

export default Car;