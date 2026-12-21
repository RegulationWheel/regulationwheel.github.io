// Each wheel keeps its own randomisation count.
class RandomisationCounter {
    static milestones = {
        6: "baker's regulation",
        69: 'nice',
        98: 'summer of 98',
        420: 'blaze it'
    };

    constructor(element) {
        this.element = element;
        this.count = 0;
    }

    increment() {
        this.count++;
        this.render();
    }

    render() {
        const { element, count } = this;
        element.title = `${count} randomisations`;
        if (count >= 17 && count <= 20) {
            const actual = document.createElement('span');
            actual.style.opacity = '0.7';
            actual.textContent = `(${count})`;
            element.replaceChildren('16 ', actual);
        } else {
            element.textContent = RandomisationCounter.milestones[count] ?? count;
        }
    }
}
