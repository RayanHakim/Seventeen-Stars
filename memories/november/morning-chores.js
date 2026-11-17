
class MorningChoresScene {

    constructor() {

        this.month = "NOVEMBER 2026";
        this.title = "A PRODUCTIVE MORNING";
        this.subtitle = "Some people make a difference through small actions.";
        this.buttonText = "CONTINUE";

        this.time = 0;
        this.hitboxes = [];
        this.selectedObject = null;

        this.sweepingDone = false;
        this.dishesDone = false;

        this.leaves = [];

        this.memories = {

            sweeping: {
                title: "SWEEPING THE FLOOR",
                description: "SH started the morning by cleaning the villa.",
                detail: "While others were still enjoying their rest, SH was already helping with the chores."
            },

            dishes: {
                title: "WASHING THE DISHES",
                description: "SH also helped wash the dishes.",
                detail: "A simple contribution that made the shared space more comfortable for everyone."
            },

            morning: {
                title: "LITTLE ACTS MATTER",
                description: "A memorable morning at the villa.",
                detail: "Sometimes the smallest actions leave a lasting impression."
            }

        };

        this.message = "A NEW DAY AT THE VILLA";

        for (let i = 0; i < 15; i++) {

            this.leaves.push({

                x: random(width),
                y: random(height * 0.2, height * 0.8),
                size: random(3, 7),
                speed: random(0.3, 0.8)

            });

        }

    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.time = 0;

        this.hitboxes = [];
        this.selectedObject = null;

        this.sweepingDone = false;
        this.dishesDone = false;

        this.message = "A NEW DAY AT THE VILLA";

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.025;

        for (let leaf of this.leaves) {

            leaf.x += leaf.speed;

            leaf.y += sin(this.time + leaf.x * 0.02) * 0.15;

            if (leaf.x > width + 10) {

                leaf.x = -10;
                leaf.y = random(height * 0.2, height * 0.8);

            }

        }

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.hitboxes = [];

        this.drawBackground();
        this.drawSunlight();
        this.drawGarden();
        this.drawVilla();
        this.drawFloor();
        this.drawSweepingArea();
        this.drawDishwashingArea();
        this.drawSH();
        this.drawLeaves();
        this.drawInformation();
        this.drawMemoryCard();

    }


    // =========================================
    // BACKGROUND
    // =========================================

    drawBackground() {

        background(164, 202, 211);

        noStroke();

        // Sky

        fill(164, 202, 211);

        rect(
            0,
            0,
            width,
            height * 0.58
        );

        // Distant garden

        fill(94, 139, 93);

        rect(
            0,
            height * 0.48,
            width,
            height * 0.30
        );

        // Distant trees

        for (let i = 0; i < 6; i++) {

            let x = width * (0.05 + i * 0.18);

            fill(65, 111, 75);

            circle(
                x,
                height * 0.48,
                75
            );

            fill(78, 127, 80);

            circle(
                x + 18,
                height * 0.43,
                60
            );

        }

    }


    // =========================================
    // SUNLIGHT
    // =========================================

    drawSunlight() {

        noStroke();

        let pulse = sin(this.time * 1.5) * 5;

        fill(255, 230, 163, 80);

        circle(
            width * 0.87,
            height * 0.15,
            85 + pulse
        );

        fill(255, 232, 170);

        circle(
            width * 0.87,
            height * 0.15,
            48
        );

        // Sun rays

        stroke(255, 232, 170, 120);
        strokeWeight(2);

        for (let i = 0; i < 8; i++) {

            let angle = TWO_PI * i / 8;

            let x1 = width * 0.87 + cos(angle) * 32;
            let y1 = height * 0.15 + sin(angle) * 32;

            let x2 = width * 0.87 + cos(angle) * 43;
            let y2 = height * 0.15 + sin(angle) * 43;

            line(x1, y1, x2, y2);

        }

        noStroke();

    }


    // =========================================
    // GARDEN
    // =========================================

    drawGarden() {

        noStroke();

        fill(68, 111, 69);

        rect(
            0,
            height * 0.72,
            width,
            height * 0.28
        );

        // Bushes

        for (let i = 0; i < 8; i++) {

            let x = width * (0.03 + i * 0.14);

            fill(54, 97, 62);

            ellipse(
                x,
                height * 0.75,
                75,
                38
            );

        }

    }


    // =========================================
    // VILLA
    // =========================================

    drawVilla() {

        let x = width * 0.12;
        let y = height * 0.24;
        let w = width * 0.38;
        let h = height * 0.40;

        noStroke();

        // Villa wall

        fill(220, 198, 166);

        rect(
            x,
            y,
            w,
            h
        );

        // Roof

        fill(91, 57, 44);

        triangle(
            x - 20,
            y,
            x + w / 2,
            y - height * 0.18,
            x + w + 20,
            y
        );

        // Door

        fill(105, 70, 48);

        rect(
            x + w * 0.40,
            y + h * 0.35,
            w * 0.22,
            h * 0.65,
            4
        );

        fill(224, 184, 112);

        circle(
            x + w * 0.59,
            y + h * 0.69,
            6
        );

        // Window

        fill(92, 145, 160);

        rect(
            x + w * 0.08,
            y + h * 0.28,
            w * 0.23,
            h * 0.27
        );

        stroke(220, 198, 166);
        strokeWeight(4);

        line(
            x + w * 0.195,
            y + h * 0.28,
            x + w * 0.195,
            y + h * 0.55
        );

        line(
            x + w * 0.08,
            y + h * 0.415,
            x + w * 0.31,
            y + h * 0.415
        );

        noStroke();

    }


    // =========================================
    // FLOOR
    // =========================================

    drawFloor() {

        noStroke();

        fill(174, 139, 103);

        rect(
            0,
            height * 0.64,
            width,
            height * 0.36
        );

        // Floor tiles

        stroke(137, 104, 77);
        strokeWeight(1);

        for (let i = 0; i < 5; i++) {

            let y = height * (0.69 + i * 0.075);

            line(
                0,
                y,
                width,
                y
            );

        }

        for (let i = 0; i < 8; i++) {

            let x = width * i / 7;

            line(
                x,
                height * 0.64,
                x,
                height
            );

        }

        noStroke();

    }


    // =========================================
    // SWEEPING AREA
    // =========================================

    drawSweepingArea() {

        let x = width * 0.66;
        let y = height * 0.72;

        // Dust and leaves

        noStroke();

        fill(112, 87, 58, 160);

        for (let i = 0; i < 8; i++) {

            ellipse(
                x - 55 + i * 13,
                y + 35 + sin(this.time + i) * 2,
                8,
                4
            );

        }

        // Broom handle

        push();

        translate(x, y);

        rotate(-0.20);

        stroke(113, 75, 45);
        strokeWeight(6);

        line(
            0,
            -95,
            0,
            25
        );

        noStroke();

        fill(188, 148, 88);

        triangle(
            -15,
            25,
            15,
            25,
            0,
            48
        );

        pop();


        // Broom label

        fill(255, 235, 199);

        textAlign(CENTER, CENTER);

        textSize(12);

        text(
            this.sweepingDone ? "CLEANED" : "BROOM",
            x,
            y + 65
        );


        this.hitboxes.push({

            type: "sweeping",

            x: x,

            y: y,

            w: 90,

            h: 170

        });

    }


    // =========================================
    // DISHWASHING AREA
    // =========================================

    drawDishwashingArea() {

        let x = width * 0.88;
        let y = height * 0.58;

        // Sink stand

        fill(90, 94, 91);

        rect(
            x - 55,
            y + 15,
            110,
            85,
            5
        );

        // Sink

        fill(181, 194, 192);

        rect(
            x - 58,
            y - 8,
            116,
            28,
            6
        );

        fill(92, 116, 116);

        rect(
            x - 42,
            y - 3,
            84,
            17,
            5
        );

        // Faucet

        noFill();

        stroke(180, 195, 193);
        strokeWeight(5);

        arc(
            x,
            y - 20,
            35,
            35,
            PI,
            TWO_PI
        );

        line(
            x + 17,
            y - 20,
            x + 17,
            y - 5
        );

        noStroke();


        // Plates

        if (!this.dishesDone) {

            fill(235, 229, 211);

            ellipse(
                x - 15,
                y - 13,
                42,
                12
            );

            ellipse(
                x + 17,
                y - 14,
                38,
                12
            );

        } else {

            fill(255, 249, 228);

            ellipse(
                x - 15,
                y - 13,
                42,
                12
            );

            ellipse(
                x + 17,
                y - 14,
                38,
                12
            );

        }


        fill(255, 235, 199);

        textAlign(CENTER, CENTER);

        textSize(12);

        text(
            this.dishesDone ? "DONE" : "DISHES",
            x,
            y + 118
        );


        this.hitboxes.push({

            type: "dishes",

            x: x,

            y: y + 25,

            w: 125,

            h: 145

        });

    }


    // =========================================
    // SH CHARACTER
    // =========================================

    drawSH() {

        let x = width * 0.66;
        let y = height * 0.55;

        let bob = sin(this.time * 3) * 2;

        push();

        translate(x, y + bob);


        // Legs

        fill(45, 55, 65);

        rect(
            -17,
            42,
            13,
            42,
            4
        );

        rect(
            5,
            42,
            13,
            42,
            4
        );


        // Shoes

        fill(37, 39, 41);

        ellipse(
            -12,
            85,
            24,
            10
        );

        ellipse(
            12,
            85,
            24,
            10
        );


        // Body

        fill(92, 139, 111);

        rect(
            -24,
            -10,
            48,
            58,
            10
        );


        // Arms

        fill(202, 157, 118);

        rect(
            -34,
            0,
            12,
            42,
            6
        );

        rect(
            22,
            0,
            12,
            42,
            6
        );


        // Head

        fill(202, 157, 118);

        circle(
            0,
            -29,
            43
        );


        // Hair

        fill(43, 34, 29);

        arc(
            0,
            -37,
            44,
            35,
            PI,
            TWO_PI,
            CHORD
        );


        // Face

        fill(43, 34, 29);

        circle(-8, -29, 3);
        circle(8, -29, 3);

        stroke(90, 50, 43);
        strokeWeight(1.5);

        noFill();

        arc(
            0,
            -20,
            10,
            6,
            0,
            PI
        );

        noStroke();


        // Name tag

        fill(255, 240, 210);

        textAlign(CENTER, CENTER);

        textSize(11);

        textStyle(BOLD);

        text(
            "SH",
            0,
            15
        );

        textStyle(NORMAL);

        pop();

    }


    // =========================================
    // LEAVES
    // =========================================

    drawLeaves() {

        noStroke();

        for (let leaf of this.leaves) {

            fill(190, 211, 128, 170);

            ellipse(
                leaf.x,
                leaf.y,
                leaf.size,
                leaf.size * 0.55
            );

        }

    }


    // =========================================
    // INFORMATION
    // =========================================

    drawInformation() {

        textAlign(CENTER, CENTER);

        noStroke();

        fill(255, 244, 216);

        textSize(
            constrain(width * 0.028, 15, 22)
        );

        text(
            "MORNING CHORES",
            width / 2,
            height * 0.055
        );

        fill(255);

        textSize(
            constrain(width * 0.017, 10, 14)
        );

        text(
            this.message,
            width / 2,
            height * 0.95
        );

    }


    // =========================================
    // MEMORY CARD
    // =========================================

    drawMemoryCard() {

        if (!this.selectedObject) {

            return;

        }

        let memory = this.memories[this.selectedObject];

        if (!memory) {

            return;

        }

        let cardW = width * 0.70;
        let cardH = height * 0.21;

        let cardX = (width - cardW) / 2;
        let cardY = height * 0.10;


        noStroke();

        fill(19, 35, 35, 245);

        rect(
            cardX,
            cardY,
            cardW,
            cardH,
            14
        );


        fill(179, 207, 145);

        rect(
            cardX + 12,
            cardY + 12,
            4,
            cardH - 24,
            3
        );


        textAlign(LEFT, CENTER);

        fill(221, 240, 194);

        textSize(
            constrain(width * 0.022, 12, 17)
        );

        text(
            memory.title,
            cardX + 28,
            cardY + cardH * 0.25
        );


        fill(255);

        textSize(
            constrain(width * 0.017, 10, 13)
        );

        text(
            memory.description,
            cardX + 28,
            cardY + cardH * 0.49
        );


        fill(196, 214, 198);

        textSize(
            constrain(width * 0.015, 9, 12)
        );

        text(
            memory.detail,
            cardX + 28,
            cardY + cardH * 0.75,
            cardW - 50,
            35
        );


        fill(220, 237, 194);

        circle(
            cardX + cardW - 18,
            cardY + 18,
            20
        );

        fill(40);

        textAlign(CENTER, CENTER);

        textSize(14);

        text(
            "×",
            cardX + cardW - 18,
            cardY + 18
        );

    }


    // =========================================
    // MOUSE PRESSED
    // =========================================

    mousePressed() {

        if (this.selectedObject !== null) {

            this.selectedObject = null;

            return;

        }


        for (let item of this.hitboxes) {

            let insideX =
                mouseX >= item.x - item.w / 2 &&
                mouseX <= item.x + item.w / 2;

            let insideY =
                mouseY >= item.y - item.h / 2 &&
                mouseY <= item.y + item.h / 2;


            if (insideX && insideY) {

                if (item.type === "sweeping") {

                    this.sweepingDone = true;

                    this.selectedObject = "sweeping";

                    this.message = "THE VILLA FLOOR IS CLEAN";

                    return;

                }


                if (item.type === "dishes") {

                    this.dishesDone = true;

                    this.selectedObject = "dishes";

                    this.message = "THE DISHES ARE CLEAN";

                    return;

                }


                if (item.type === "table") {

                    this.selectedObject = "morning";

                    return;

                }

            }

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

        this.hitboxes = [];

        this.selectedObject = null;

    }

}
