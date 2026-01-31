class Menu {

    public startRef: HTMLButtonElement
    public clearRef: HTMLButtonElement
    public stopRef: HTMLButtonElement
    public RandomRef: HTMLButtonElement
    public generationRef: HTMLElement
    constructor() {
        this.startRef = document.getElementById('start') as HTMLButtonElement
        this.clearRef = document.getElementById('clear') as HTMLButtonElement
        this.stopRef = document.getElementById('stop') as HTMLButtonElement
        this.RandomRef = document.getElementById('random') as HTMLButtonElement
        this.generationRef = document.getElementById('generation_num')!
    }
    setGeneration(generation: number) {
        this.generationRef.textContent = generation.toString()
    }
    onStart(startHandler: () => void) {
        this.startRef.addEventListener('click', startHandler);
    }
    onClear(clearHandler: () => void) {
        this.clearRef.addEventListener('click', clearHandler);
    }
    onStop(stopHandler: () => void) {
        this.stopRef.addEventListener('click', stopHandler);
    }
    onRandom(randomHandler: () => void) {
        this.RandomRef.addEventListener('click', randomHandler);
    }

}

export default Menu