class TMIIScene {

    constructor() {
        this.month = "DECEMBER 2026";
        this.title = "TMII CABLE CAR";
        this.subtitle = "A little ride above the beautiful scenery.";

        this.buttonText = "NEXT";

        this.stars = ["ME", "SH", "ZA", "AD", "BE", "PU"];

        this.colors = [
            [255, 190, 100],
            [140, 190, 255],
            [255, 145, 170],
            [170, 220, 180],
            [210, 175, 255],
            [255, 220, 130]
        ];

        this.clouds = [];
        this.starsY = [];
        this.hitboxes = [];
        this.time = 0;
    }

    enter() {
        this.time = 0;
        this.hitboxes = [];

        this.clouds = Array.from({ length: 7 }, () => ({
            x: random(width),
            y: random(60, height * 0.45),
            size: random(35, 75),
            speed: random(0.2, 0.7)
        }));

        this.starsY = this.stars.map((_, i) => ({
            offset: i * 0.7
        }));
    }

    exit() {
        this.hitboxes = [];
    }

    update() {
        this.time += 0.025;

        this.clouds.forEach(c => {
            c.x += c.speed;
            if (c.x > width + 60) c.x = -70;
        });
    }

    drawCloud(x, y, s) {
        push();
        noStroke();
        fill(255, 255, 255, 220);
        circle(x, y, s * 0.65);
        circle(x + s * 0.35, y - s * 0.15, s * 0.8);
        circle(x + s * 0.75, y, s * 0.65);
        rectMode(CENTER);
        rect(x + s * 0.38, y + s * 0.12, s * 0.8, s * 0.35, 20);
        pop();
    }

    drawCableCar(x, y, label, color, scaleFactor = 1) {
        push();
        translate(x, y);
        scale(scaleFactor);

        stroke(70, 75, 90);
        strokeWeight(3);
        line(0, -100, 0, -27);

        noStroke();
        fill(75, 90, 115);
        rectMode(CENTER);
        rect(0, 0, 90, 70, 14);

        fill(...color);
        rect(0, 5, 78, 53, 10);

        fill(210, 235, 245);
        rect(-23, -4, 25, 25, 5);
        rect(23, -4, 25, 25, 5);

        fill(255);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(15);
        text(label, 0, 25);

        pop();
    }

    display() {
        background(153, 207, 230);

        this.clouds.forEach(c => {
            this.drawCloud(c.x, c.y, c.size);
        });

        // Distant hills
        noStroke();
        fill(115, 175, 145);
        ellipse(width * 0.2, height * 0.85, width * 0.8, height * 0.5);
        fill(90, 155, 125);
        ellipse(width * 0.85, height * 0.9, width * 0.9, height * 0.55);

        // TMII landscape
        fill(70, 135, 100);
        rectMode(CORNER);
        rect(0, height * 0.77, width, height * 0.23);

        // Cable line
        stroke(65, 70, 80);
        strokeWeight(3);
        line(0, height * 0.28, width, height * 0.38);

        // Towers
        for (let i = 0; i < 3; i++) {
            const x = width * (0.18 + i * 0.34);

            stroke(80, 85, 90);
            strokeWeight(5);
            line(x, height * 0.24, x, height * 0.79);

            strokeWeight(3);
            line(x - 18, height * 0.24, x + 18, height * 0.24);
        }

        // Cable cars
        const carW = Math.min(95, width * 0.14);

        this.stars.forEach((star, i) => {
            const x = width * (0.13 + (i % 3) * 0.36);
            const y = height * (0.39 + Math.floor(i / 3) * 0.17) +
                Math.sin(this.time + i) * 5;

            this.drawCableCar(
                x,
                y,
                star,
                this.colors[i],
                carW / 90
            );
        });

        // Title overlay
        noStroke();
        fill(255, 255, 255, 225);
        rectMode(CENTER);
        rect(width / 2, 70, Math.min(430, width * 0.88), 75, 18);

        fill(45, 80, 95);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(23);
        text("ABOVE THE WORLD", width / 2, 57);

        textStyle(NORMAL);
        textSize(12);
        text("ME · SH · ZA · AD · BE · PU", width / 2, 88);

        fill(255);
        textSize(13);
        text(
            "Six friends, one cable car, countless little stories.",
            width / 2,
            height - 35
        );
    }

    mousePressed() {}

    canContinue() {
        return true;
    }
}
