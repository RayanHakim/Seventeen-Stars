class GroupPhotoScene {
    constructor() {
        this.title = "One Last Photo";
        this.subtitle = "A memory before heading home";

        this.photoTaken = false;
        this.countdown = 3;
        this.countdownTimer = 0;
        this.flashAlpha = 0;

        this.cameraX = 0;
        this.cameraY = 0;

        this.participants = [
            "ME", "SH", "KI", "BE", "PU", "GE",
            "SA", "AD", "AR", "EK", "FA", "HA",
            "ST", "ZA", "AL"
        ];

        this.photoMessage = "ONE LAST PHOTO BEFORE HEADING HOME";
        this.finished = false;
    }

    enter() {
        this.photoTaken = false;
        this.countdown = 3;
        this.countdownTimer = 0;
        this.flashAlpha = 0;
        this.finished = false;
    }

    update() {
        if (!this.photoTaken) {
            this.countdownTimer++;

            if (this.countdownTimer >= 60) {
                this.countdownTimer = 0;
                this.countdown--;

                if (this.countdown <= 0) {
                    this.takePhoto();
                }
            }
        }

        if (this.flashAlpha > 0) {
            this.flashAlpha -= 8;
        }
    }

    display() {
        background(13, 20, 32);

        this.drawBackground();
        this.drawScenery();
        this.drawGroup();
        this.drawCamera();

        if (!this.photoTaken) {
            this.drawCountdown();
        } else {
            this.drawPhotoResult();
        }

        this.drawFlash();
    }

    drawBackground() {
        // Sky
        for (let y = 0; y < height; y++) {
            let amount = map(y, 0, height, 0, 1);

            let r = lerp(24, 12, amount);
            let g = lerp(42, 37, amount);
            let b = lerp(65, 48, amount);

            stroke(r, g, b);
            line(0, y, width, y);
        }

        noStroke();

        // Distant stars
        for (let i = 0; i < 45; i++) {
            let x = (i * 97) % width;
            let y = (i * 53) % (height * 0.55);

            fill(255, 255, 255, 100);
            circle(x, y, 2);
        }
    }

    drawScenery() {
        // Mountains
        noStroke();

        fill(35, 62, 72);
        beginShape();
        vertex(0, height * 0.58);
        vertex(width * 0.18, height * 0.28);
        vertex(width * 0.37, height * 0.57);
        vertex(width * 0.59, height * 0.25);
        vertex(width * 0.82, height * 0.56);
        vertex(width, height * 0.34);
        vertex(width, height);
        vertex(0, height);
        endShape(CLOSE);

        fill(25, 48, 55);
        beginShape();
        vertex(0, height * 0.72);
        vertex(width * 0.25, height * 0.46);
        vertex(width * 0.48, height * 0.70);
        vertex(width * 0.75, height * 0.43);
        vertex(width, height * 0.68);
        vertex(width, height);
        vertex(0, height);
        endShape(CLOSE);

        // Ground
        fill(31, 65, 54);
        rect(0, height * 0.72, width, height * 0.28);

        // Grass details
        stroke(65, 103, 70, 130);

        for (let i = 0; i < 55; i++) {
            let x = (i * 61) % width;
            let y = height * 0.74 + ((i * 17) % (height * 0.22));

            line(x, y, x - 3, y - 8);
            line(x, y, x + 4, y - 6);
        }

        noStroke();
    }

    drawGroup() {
        let total = this.participants.length;
        let spacing = min(width / 19, 42);
        let startX = width / 2 - ((total - 1) * spacing) / 2;

        let baseY = height * 0.69;

        for (let i = 0; i < total; i++) {
            let x = startX + i * spacing;
            let y = baseY;

            let bodyColor = [
                [80, 145, 190],
                [210, 135, 105],
                [120, 165, 125],
                [170, 130, 190],
                [210, 180, 110]
            ][i % 5];

            // Body
            fill(bodyColor[0], bodyColor[1], bodyColor[2]);
            rect(x - 8, y - 2, 16, 28, 5);

            // Head
            fill(224, 185, 150);
            circle(x, y - 12, 17);

            // Hair
            fill(45, 35, 30);
            arc(x, y - 15, 18, 14, PI, TWO_PI);

            // Participant code
            fill(255);
            textAlign(CENTER, CENTER);
            textSize(8);
            textStyle(BOLD);
            text(this.participants[i], x, y + 35);
            textStyle(NORMAL);
        }
    }

    drawCamera() {
        let cameraY = height * 0.16;

        // Camera body
        fill(20, 24, 32);
        rect(width / 2 - 65, cameraY, 130, 75, 12);

        // Top section
        fill(38, 43, 54);
        rect(width / 2 - 35, cameraY - 13, 45, 15, 5);

        // Lens outer ring
        fill(95, 105, 120);
        circle(width / 2, cameraY + 37, 52);

        // Lens
        fill(20, 40, 60);
        circle(width / 2, cameraY + 37, 39);

        fill(55, 100, 145);
        circle(width / 2, cameraY + 37, 22);

        fill(180, 210, 230, 180);
        circle(width / 2 - 5, cameraY + 30, 7);

        // Flash
        fill(255, 245, 190);
        rect(width / 2 + 40, cameraY + 10, 15, 10, 3);

        // Camera label
        fill(230);
        textAlign(CENTER);
        textSize(10);
        text("MEMORIES CAMERA", width / 2, cameraY + 91);
    }

    drawCountdown() {
        fill(255, 255, 255, 220);
        textAlign(CENTER, CENTER);

        textSize(15);
        text("GET READY!", width / 2, height * 0.39);

        textSize(48);
        textStyle(BOLD);
        text(this.countdown, width / 2, height * 0.48);
        textStyle(NORMAL);

        textSize(11);
        fill(210);
        text("Taking our last group photo...", width / 2, height * 0.55);
    }

    takePhoto() {
        this.photoTaken = true;
        this.flashAlpha = 255;
        this.finished = true;
    }

    drawPhotoResult() {
        // Photo frame
        let frameW = min(width * 0.76, 460);
        let frameH = 65;

        fill(255, 255, 255, 235);
        rect(
            width / 2 - frameW / 2,
            height * 0.86,
            frameW,
            frameH,
            10
        );

        fill(25, 35, 45);
        textAlign(CENTER, CENTER);

        textSize(12);
        textStyle(BOLD);
        text(this.photoMessage, width / 2, height * 0.885);

        textStyle(NORMAL);
        textSize(10);
        text("15 PEOPLE • ONE UNFORGETTABLE JOURNEY", width / 2, height * 0.92);

        fill(255, 220);
        textSize(13);
        text("Click to take another photo", width / 2, height * 0.97);
    }

    drawFlash() {
        if (this.flashAlpha > 0) {
            noStroke();
            fill(255, this.flashAlpha);
            rect(0, 0, width, height);
        }
    }

    mousePressed() {
        if (this.photoTaken) {
            this.photoTaken = false;
            this.countdown = 3;
            this.countdownTimer = 0;
            this.finished = false;
        }
    }

    canContinue() {
        return true;
    }

    exit() {
        // No additional cleanup required.
    }
}