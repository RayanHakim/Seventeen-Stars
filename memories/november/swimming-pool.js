
class SwimmingPoolScene {

    constructor() {

        this.month = "NOVEMBER 2026";
        this.title = "POOL TIME!";
        this.subtitle = "Water, laughter, and an unforgettable game.";

        this.time = 0;

        this.hitboxes = [];

        this.selectedPerson = -1;

        this.balloon = {

            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
            active: false,
            launched: false

        };

        this.balloonCount = 0;

        this.showBalloonMessage = false;

        this.message = "EVERYONE IS ENJOYING THE POOL!";

        this.participants = [
    "ME", "SH", "KI", "BE",
    "PU", "GE", "SA", "AD",
    "AR", "EK", "FA", "HA",
    "ST", "ZA", "AL"
];

        this.colors = [
    [104, 147, 190],
    [185, 111, 119],
    [104, 158, 129],
    [185, 147, 99],
    [132, 119, 173],
    [104, 155, 164],
    [182, 119, 145],
    [105, 137, 174],
    [170, 143, 107],
    [112, 157, 132],
    [175, 119, 105],
    [118, 132, 180],
    [177, 146, 119],
    [106, 151, 151],
    [160, 119, 165]
];

        this.waterWaves = [];

        for (let i = 0; i < 35; i++) {

            this.waterWaves.push({

                x: random(width),
                y: random(height * 0.52, height * 0.85),
                size: random(15, 50),
                phase: random(TWO_PI)

            });

        }

        this.splashParticles = [];

        this.memory = {

            title: "POOL TIME",
            description: "Everyone gathered around the swimming pool.",
            detail: "The group enjoyed the water and played a balloon game using sarongs."

        };

    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.time = 0;

        this.selectedPerson = -1;

        this.balloonCount = 0;

        this.balloon.active = false;

        this.balloon.launched = false;

        this.splashParticles = [];

        this.hitboxes = [];

        this.message = "EVERYONE IS ENJOYING THE POOL!";

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.04;

        this.updateBalloon();

        this.updateSplash();

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.hitboxes = [];

        this.drawBackground();
        this.drawSun();
        this.drawClouds();
        this.drawVilla();
        this.drawPool();
        this.drawWaterWaves();
        this.drawParticipants();
        this.drawBalloonGame();
        this.drawSplash();
        this.drawTitle();
        this.drawMessage();
        this.drawSelectedCard();

    }


    // =========================================
    // BACKGROUND
    // =========================================

    drawBackground() {

        background(139, 201, 220);

        noStroke();

        // Sky

        fill(171, 218, 231);

        rect(
            0,
            0,
            width,
            height * 0.58
        );


        // Garden

        fill(91, 151, 102);

        rect(
            0,
            height * 0.50,
            width,
            height * 0.50
        );

    }


    // =========================================
    // SUN
    // =========================================

    drawSun() {

        fill(255, 224, 151, 50);

        circle(
            width * 0.83,
            height * 0.15,
            85
        );

        fill(255, 225, 158);

        circle(
            width * 0.83,
            height * 0.15,
            48
        );

    }


    // =========================================
    // CLOUDS
    // =========================================

    drawClouds() {

        noStroke();

        for (let i = 0; i < 3; i++) {

            let x =
                (width * (0.10 + i * 0.35) +
                this.time * 6) % (width + 100);

            let y = height * (0.16 + i * 0.07);

            fill(255, 255, 255, 200);

            ellipse(x, y, 55, 24);

            ellipse(x + 18, y - 9, 35, 29);

            ellipse(x + 35, y, 48, 22);

        }

    }


    // =========================================
    // VILLA
    // =========================================

    drawVilla() {

        let x = width * 0.12;

        let y = height * 0.32;

        let w = width * 0.33;

        let h = height * 0.22;


        fill(216, 199, 171);

        rect(
            x,
            y,
            w,
            h,
            5
        );


        // Roof

        fill(120, 81, 67);

        triangle(
            x - 15,
            y,
            x + w / 2,
            y - height * 0.14,
            x + w + 15,
            y
        );


        // Windows

        fill(86, 133, 148);

        rect(
            x + w * 0.12,
            y + h * 0.25,
            w * 0.23,
            h * 0.35,
            3
        );

        rect(
            x + w * 0.65,
            y + h * 0.25,
            w * 0.23,
            h * 0.35,
            3
        );

    }


    // =========================================
    // POOL
    // =========================================

    drawPool() {

        let poolX = width * 0.06;

        let poolY = height * 0.55;

        let poolW = width * 0.88;

        let poolH = height * 0.37;


        // Pool shadow

        noStroke();

        fill(36, 94, 125);

        rect(
            poolX + 5,
            poolY + 8,
            poolW,
            poolH,
            15
        );


        // Pool border

        fill(224, 218, 193);

        rect(
            poolX,
            poolY,
            poolW,
            poolH,
            15
        );


        // Water

        fill(45, 157, 194);

        rect(
            poolX + 10,
            poolY + 10,
            poolW - 20,
            poolH - 20,
            11
        );


        // Deep water

        fill(30, 130, 177, 100);

        rect(
            poolX + 10,
            poolY + poolH * 0.56,
            poolW - 20,
            poolH * 0.38,
            10
        );


        // Pool edge lines

        stroke(255, 255, 255, 130);

        strokeWeight(2);

        line(
            poolX + 15,
            poolY + 10,
            poolX + poolW - 15,
            poolY + 10
        );

        noStroke();

    }


    // =========================================
    // WATER WAVES
    // =========================================

    drawWaterWaves() {

        noFill();

        stroke(177, 238, 245, 140);

        strokeWeight(2);

        for (let wave of this.waterWaves) {

            let x =
                (wave.x + this.time * 10) % width;

            let y =
                wave.y + sin(this.time + wave.phase) * 4;

            arc(
                x,
                y,
                wave.size,
                wave.size * 0.25,
                PI,
                TWO_PI
            );

        }

        noStroke();

    }


    // =========================================
    // PARTICIPANTS
    // =========================================

    drawParticipants() {

        let count = this.participants.length;

        let startX = width * 0.11;

        let spacing = width * 0.78 / (count - 1);

        for (let i = 0; i < count; i++) {

            let x = startX + i * spacing;

            let y = height * 0.68;

            let bob = sin(this.time * 2 + i) * 4;

            let selected = this.selectedPerson === i;


            // Head

            fill(213, 172, 139);

            circle(
                x,
                y - 12 + bob,
                22
            );


            // Swimwear / upper body

            fill(
                this.colors[i][0],
                this.colors[i][1],
                this.colors[i][2]
            );

            rect(
                x - 12,
                y + bob,
                24,
                20,
                6
            );


            // Water line

            fill(37, 148, 190, 180);

            rect(
                x - 14,
                y + 14 + bob,
                28,
                10,
                4
            );


            // Name

            fill(255);

            textAlign(CENTER, CENTER);

            textSize(
                constrain(width * 0.011, 7, 9)
            );

            text(
                this.participants[i],
                x,
                y + 33
            );


            if (selected) {

                noFill();

                stroke(255, 239, 171);

                strokeWeight(2);

                circle(
                    x,
                    y,
                    43
                );

                noStroke();

            }


            this.hitboxes.push({

                index: i,

                x: x,

                y: y,

                radius: 25

            });

        }

    }


    // =========================================
    // BALLOON GAME
    // =========================================

    drawBalloonGame() {

        // Sarong

        let sarongX = width * 0.48;

        let sarongY = height * 0.48;


        push();

        translate(sarongX, sarongY);

        rotate(sin(this.time * 3) * 0.08);

        fill(181, 104, 126);

        rect(
            -width * 0.09,
            -8,
            width * 0.18,
            16,
            5
        );


        // Sarong pattern

        stroke(255, 224, 198);

        strokeWeight(2);

        line(
            -width * 0.07,
            -7,
            -width * 0.07,
            7
        );

        line(
            -width * 0.03,
            -7,
            -width * 0.03,
            7
        );

        line(
            width * 0.01,
            -7,
            width * 0.01,
            7
        );

        line(
            width * 0.05,
            -7,
            width * 0.05,
            7
        );

        pop();

        noStroke();


        // Balloon

        if (!this.balloon.active) {

            this.drawBalloon(
                width * 0.50,
                height * 0.43
            );

        }

    }


    // =========================================
    // BALLOON
    // =========================================

    drawBalloon(x, y) {

        fill(255, 110, 128, 50);

        circle(
            x,
            y,
            42
        );

        fill(255, 111, 136);

        ellipse(
            x,
            y,
            23,
            30
        );

        fill(255, 200, 207);

        circle(
            x - 5,
            y - 6,
            6
        );


        // Balloon knot

        fill(242, 96, 122);

        triangle(
            x - 3,
            y + 14,
            x + 3,
            y + 14,
            x,
            y + 19
        );

    }


    // =========================================
    // UPDATE BALLOON
    // =========================================

    updateBalloon() {

        if (!this.balloon.active) {

            return;

        }

        this.balloon.x += this.balloon.vx;

        this.balloon.y += this.balloon.vy;

        this.balloon.vy += 0.20;


        // Hit the water

        if (
            this.balloon.y > height * 0.86 ||
            this.balloon.x > width * 0.95 ||
            this.balloon.x < width * 0.05
        ) {

            this.createSplash(
                this.balloon.x,
                min(this.balloon.y, height * 0.86)
            );

            this.balloon.active = false;

            this.balloon.launched = false;

            this.balloonCount++;

            this.message = "SPLASH! BALLOON GAME CONTINUES!";

        }

    }


    // =========================================
    // CREATE SPLASH
    // =========================================

    createSplash(x, y) {

        for (let i = 0; i < 15; i++) {

            this.splashParticles.push({

                x: x,

                y: y,

                vx: random(-3, 3),

                vy: random(-5, -1),

                life: 35

            });

        }

    }


    // =========================================
    // UPDATE SPLASH
    // =========================================

    updateSplash() {

        for (
            let i = this.splashParticles.length - 1;
            i >= 0;
            i--
        ) {

            let particle = this.splashParticles[i];

            particle.x += particle.vx;

            particle.y += particle.vy;

            particle.vy += 0.15;

            particle.life--;

            if (particle.life <= 0) {

                this.splashParticles.splice(i, 1);

            }

        }

    }


    // =========================================
    // DRAW SPLASH
    // =========================================

    drawSplash() {

        noStroke();

        for (let particle of this.splashParticles) {

            fill(
                191,
                240,
                255,
                particle.life * 5
            );

            circle(
                particle.x,
                particle.y,
                5
            );

        }

    }


    // =========================================
    // TITLE
    // =========================================

    drawTitle() {

        textAlign(CENTER, CENTER);

        fill(255);

        textStyle(BOLD);

        textSize(
            constrain(width * 0.035, 19, 28)
        );

        text(
            "POOL TIME!",
            width / 2,
            height * 0.075
        );

        textStyle(NORMAL);

        fill(240, 250, 255);

        textSize(
            constrain(width * 0.017, 10, 14)
        );

        text(
            "A LITTLE WATER, A LOT OF FUN",
            width / 2,
            height * 0.12
        );

    }


    // =========================================
    // MESSAGE
    // =========================================

    drawMessage() {

        fill(255);

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.017, 10, 14)
        );

        text(
            this.message,
            width / 2,
            height * 0.94
        );

    }


    // =========================================
    // SELECTED PERSON CARD
    // =========================================

    drawSelectedCard() {

        if (this.selectedPerson === -1) {

            return;

        }

        let code = this.participants[this.selectedPerson];

        let cardW = width * 0.36;

        let cardH = height * 0.10;

        let x = (width - cardW) / 2;

        let y = height * 0.27;


        noStroke();

        fill(24, 75, 102, 230);

        rect(
            x,
            y,
            cardW,
            cardH,
            10
        );


        fill(255);

        textAlign(CENTER, CENTER);

        textStyle(BOLD);

        textSize(
            constrain(width * 0.023, 14, 18)
        );

        text(
            code,
            width / 2,
            y + cardH * 0.36
        );


        textStyle(NORMAL);

        textSize(
            constrain(width * 0.014, 9, 11)
        );

        text(
            "ENJOYING THE POOL",
            width / 2,
            y + cardH * 0.72
        );

    }


    // =========================================
    // MOUSE PRESSED
    // =========================================

    mousePressed() {

        // Close selected participant

        if (this.selectedPerson !== -1) {

            this.selectedPerson = -1;

            return;

        }


        // Select participant

        for (let item of this.hitboxes) {

            if (
                dist(
                    mouseX,
                    mouseY,
                    item.x,
                    item.y
                ) < item.radius
            ) {

                this.selectedPerson = item.index;

                return;

            }

        }


        // Launch water balloon by clicking the sarong area

        if (
            mouseX > width * 0.35 &&
            mouseX < width * 0.65 &&
            mouseY > height * 0.38 &&
            mouseY < height * 0.56 &&
            !this.balloon.active
        ) {

            this.balloon.x = width * 0.50;

            this.balloon.y = height * 0.43;

            this.balloon.vx = random(-3, 3);

            this.balloon.vy = -7;

            this.balloon.active = true;

            this.balloon.launched = true;

            this.message = "THE WATER BALLOON IS FLYING!";

            return;

        }


        // Click pool to create a splash

        if (
            mouseY > height * 0.55 &&
            mouseY < height * 0.90
        ) {

            this.createSplash(
                mouseX,
                mouseY
            );

            this.message = "SPLASH!";

        }

    }


    // =========================================
    // CAN CONTINUE
    // =========================================

    canContinue() {

        return true;

    }


    // =========================================
    // EXIT
    // =========================================

    exit() {

        this.selectedPerson = -1;

        this.hitboxes = [];

        this.splashParticles = [];

        this.balloon.active = false;

    }

}
