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
        this.looped = false;
    }

    increment() {
        this.count++;
        if (!this.looped) {
            if (this.count === 196) {
                this.count++;
            } else if (this.count > 206) {
                this.looped = true;
                this.count = 1;
            }
        }
        this.render();
    }

    render() {N
        const { element, count } = this;
        element.title = `${count} randomisations`;

        if (this.looped || (count >= 17 && count <= 20)) {
            const actual = document.createElement('span');
            actual.style.opacity = '0.7';
            actual.textContent = `(${this.looped ? count + 206 : count})`;
            element.replaceChildren(this.looped ? `${count} ` : '16 ', actual);
        } else {
            element.textContent = RandomisationCounter.milestones[count] ?? count;
        }
    }
}
