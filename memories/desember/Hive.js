class HiveScene {

    constructor() {
        this.month = "DECEMBER 2026";
        this.title = "HIVE";
        this.subtitle = "Coffee, conversations, and our usual little hangout.";

        this.buttonText = "NEXT";

        this.stars = [
            "ME", "SH", "ZA", "AD",
            "BE", "PU", "ST", "FA"
        ];

        this.colors = [
            [230, 80, 55],
            [190, 55, 45],
            [215, 70, 45],
            [240, 100, 55],
            [180, 50, 40],
            [225, 85, 50],
            [200, 65, 40],
            [235, 90, 55]
        ];

        this.time = 0;
        this.steam = [];
        this.hitboxes = [];
    }

    enter() {
        this.time = 0;
        this.hitboxes = [];

        this.steam = Array.from({ length: 20 }, () => ({
            x: random(-12, 12),
            y: random(0, 45),
            alpha: random(50, 150),
            speed: random(0.3, 0.8)
        }));
    }

    exit() {
        this.hitboxes = [];
    }

    update() {
        this.time += 0.02;

        this.steam.forEach(p => {
            p.y -= p.speed;
            p.alpha -= 0.4;

            if (p.y < -50 || p.alpha < 10) {
                p.y = random(5, 35);
                p.x = random(-12, 12);
                p.alpha = random(80, 150);
            }
        });
    }

    drawCoffee(x, y, s) {
        push();
        translate(x, y);
        scale(s);

        // Coffee cup
        noStroke();
        fill(190, 70, 45);
        rectMode(CENTER);
        rect(0, 0, 85, 65, 10);

        fill(255, 225, 170);
        rect(0, -29, 80, 10, 5);

        fill(255, 240, 205);
        ellipse(0, -30, 75, 14);

        fill(95, 50, 35);
        ellipse(0, -30, 60, 9);

        noFill();
        stroke(190, 70, 45);
        strokeWeight(9);
        ellipse(48, 0, 30, 35);

        // Steam
        this.steam.forEach(p => {
            noFill();
            stroke(255, 255, 255, p.alpha);
            strokeWeight(2);
            bezier(
                p.x,
                p.y,
                p.x - 10,
                p.y - 12,
                p.x + 10,
                p.y - 24,
                p.x,
                p.y - 38
            );
        });

        pop();
    }

    drawStarCard(star, index, x, y) {
        const color = this.colors[index];

        push();
        translate(x, y);

        noStroke();
        fill(255, 240, 170);
        rectMode(CENTER);
        rect(0, 0, 94, 45, 13);

        fill(...color);
        circle(-28, 0, 25);

        fill(255, 245, 200);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(11);
        text("★", -28, 0);

        fill(180, 45, 35);
        textSize(15);
        text(star, 14, 0);

        pop();
    }

    display() {
        background(255, 220, 65);

        const cx = width / 2;

        // Decorative yellow shapes
        noStroke();
        fill(255, 235, 130);
        circle(width * 0.08, height * 0.18, 130);
        circle(width * 0.91, height * 0.82, 180);

        fill(190, 45, 35);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(35);
        text("HIVE", cx, 95);

        textSize(13);
        textStyle(NORMAL);
        text("COFFEE • FRIENDS • GOOD TIMES", cx, 125);

        // Cafe table
        fill(160, 75, 40);
        rectMode(CENTER);
        rect(cx, height * 0.58, Math.min(410, width * 0.8), 28, 10);

        fill(125, 60, 35);
        rect(cx, height * 0.74, 24, height * 0.3, 8);

        // Coffee
        this.drawCoffee(cx, height * 0.42, 1);

        // Eight stars around the table
        const cols = 4;
        const cardW = Math.min(110, width * 0.23);
        const gap = Math.min(14, width * 0.025);
        const totalW = cols * cardW + (cols - 1) * gap;
        const startX = cx - totalW / 2 + cardW / 2;

        this.stars.forEach((star, i) => {
            const row = Math.floor(i / cols);
            const col = i % cols;

            const x = startX + col * (cardW + gap);
            const y = height * 0.81 + row * 53;

            this.drawStarCard(star, i, x, y);
        });

        fill(180, 45, 35);
        textStyle(BOLD);
        textSize(14);
        text(
            "Same coffee, same laughter, same people.",
            cx,
            height - 22
        );
    }

    mousePressed() {}

    canContinue() {
        return true;
    }
}
