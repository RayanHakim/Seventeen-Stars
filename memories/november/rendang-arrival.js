
class RendangArrivalScene {

    constructor() {

        // =====================================
        // SCENE INFORMATION
        // =====================================

        this.month = "NOVEMBER 2026";
        this.title = "A TASTE OF HOME";
        this.subtitle = "Someone brought rendang for everyone to enjoy.";
        this.buttonText = "CONTINUE";


        // =====================================
        // ANIMATION
        // =====================================

        this.time = 0;
        this.steam = [];
        this.glow = 0;


        // =====================================
        // INTERACTION
        // =====================================

        this.hitboxes = [];
        this.selectedObject = null;

        this.rendangServed = false;
        this.platesReady = false;


        // =====================================
        // MEMORY DATA
        // =====================================

        this.memories = {

            rendang: {
                title: "THE RENDANG",
                description: "A special dish brought along for the trip.",
                detail: "A familiar taste that made our villa dinner even more memorable."
            },

            rice: {
                title: "RICE FOR EVERYONE",
                description: "A simple meal is better when shared together.",
                detail: "Everyone could enjoy the food after the journey from Bekasi."
            },

            table: {
                title: "GATHER AROUND",
                description: "Food was ready to be shared.",
                detail: "The best part was not only the food, but the people around the table."
            }

        };


        // =====================================
        // MESSAGE
        // =====================================

        this.message = "A SPECIAL DISH FOR THE GROUP";

    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.time = 0;
        this.steam = [];
        this.glow = 0;

        this.hitboxes = [];
        this.selectedObject = null;

        this.rendangServed = false;
        this.platesReady = false;

        this.message = "A SPECIAL DISH FOR THE GROUP";

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.025;

        this.glow = sin(this.time * 2) * 8;


        if (this.rendangServed && frameCount % 6 === 0) {

            this.steam.push({

                x: width * 0.50 + random(-18, 18),
                y: height * 0.46,
                size: random(4, 9),
                alpha: 170,
                speed: random(0.5, 1.2)

            });

        }


        for (let particle of this.steam) {

            particle.y -= particle.speed;

            particle.x += sin(this.time + particle.y) * 0.3;

            particle.alpha -= 1.2;

        }


        this.steam = this.steam.filter(
            particle => particle.alpha > 0
        );

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.hitboxes = [];

        this.drawBackground();
        this.drawWindow();
        this.drawWallDecoration();
        this.drawDiningTable();
        this.drawRendangContainer();
        this.drawRiceBowls();
        this.drawSideDishes();
        this.drawPlates();
        this.drawSteam();
        this.drawInformation();
        this.drawMemoryCard();

    }


    // =========================================
    // BACKGROUND
    // =========================================

    drawBackground() {

        background(35, 30, 27);


        // Wall

        noStroke();

        fill(103, 75, 57);

        rect(
            0,
            0,
            width,
            height * 0.70
        );


        // Wooden floor

        fill(65, 45, 35);

        rect(
            0,
            height * 0.70,
            width,
            height * 0.30
        );


        // Floor details

        stroke(91, 65, 48);
        strokeWeight(2);

        for (let i = 0; i < 7; i++) {

            let y = height * (0.74 + i * 0.045);

            line(
                0,
                y,
                width,
                y
            );

        }

        noStroke();

    }


    // =========================================
    // WINDOW
    // =========================================

    drawWindow() {

        let x = width * 0.08;
        let y = height * 0.12;
        let w = width * 0.24;
        let h = height * 0.27;


        // Frame

        fill(65, 43, 31);

        rect(
            x - 7,
            y - 7,
            w + 14,
            h + 14,
            4
        );


        // Night sky

        fill(25, 43, 62);

        rect(
            x,
            y,
            w,
            h
        );


        // Stars

        fill(255, 231, 181);

        for (let i = 0; i < 12; i++) {

            let sx = x + (i * 37 % w);

            let sy = y + (i * 19 % h);

            circle(
                sx,
                sy,
                2
            );

        }


        // Moon

        fill(255, 222, 165);

        circle(
            x + w * 0.73,
            y + h * 0.27,
            25
        );


        // Hills

        fill(29, 65, 57);

        beginShape();

        vertex(x, y + h * 0.77);

        vertex(x + w * 0.25, y + h * 0.53);
        vertex(x + w * 0.50, y + h * 0.80);
        vertex(x + w * 0.75, y + h * 0.58);
        vertex(x + w, y + h * 0.82);

        vertex(x + w, y + h);

        vertex(x, y + h);

        endShape(CLOSE);


        // Window frame divider

        stroke(75, 51, 38);
        strokeWeight(5);

        line(
            x + w / 2,
            y,
            x + w / 2,
            y + h
        );

        line(
            x,
            y + h / 2,
            x + w,
            y + h / 2
        );

        noStroke();

    }


    // =========================================
    // WALL DECORATION
    // =========================================

    drawWallDecoration() {

        // Hanging lamp

        stroke(64, 45, 34);
        strokeWeight(3);

        line(
            width * 0.70,
            0,
            width * 0.70,
            height * 0.15
        );

        noStroke();


        // Lamp shade

        fill(87, 57, 37);

        arc(
            width * 0.70,
            height * 0.16,
            75,
            45,
            PI,
            TWO_PI,
            CHORD
        );


        // Warm light

        fill(
            255,
            190,
            108,
            55 + this.glow
        );

        circle(
            width * 0.70,
            height * 0.24,
            105
        );


        fill(255, 214, 145);

        circle(
            width * 0.70,
            height * 0.19,
            12
        );

    }


    // =========================================
    // DINING TABLE
    // =========================================

    drawDiningTable() {

        let x = width * 0.50;
        let y = height * 0.69;


        // Table shadow

        fill(0, 0, 0, 75);

        noStroke();

        rect(
            x - width * 0.39,
            y + 10,
            width * 0.78,
            height * 0.19,
            8
        );


        // Table legs

        fill(76, 48, 32);

        rect(
            x - width * 0.31,
            y + 15,
            22,
            height * 0.19
        );

        rect(
            x + width * 0.29,
            y + 15,
            22,
            height * 0.19
        );


        // Table surface

        fill(145, 94, 57);

        rect(
            x - width * 0.40,
            y - 12,
            width * 0.80,
            28,
            7
        );


        // Wood lines

        stroke(111, 69, 42);
        strokeWeight(2);

        for (let i = 0; i < 5; i++) {

            let lineY = y - 5 + i * 4;

            line(
                x - width * 0.38,
                lineY,
                x + width * 0.38,
                lineY
            );

        }

        noStroke();


        this.hitboxes.push({

            type: "table",

            x: x,

            y: y,

            w: width * 0.80,

            h: height * 0.18

        });

    }


    // =========================================
    // RENDANG CONTAINER
    // =========================================

    drawRendangContainer() {

        let x = width * 0.50;
        let y = height * 0.48;


        // Container shadow

        fill(0, 0, 0, 70);

        ellipse(
            x,
            y + 45,
            210,
            35
        );


        // Container body

        fill(180, 176, 161);

        rect(
            x - 90,
            y - 10,
            180,
            70,
            12
        );


        // Container rim

        fill(220, 214, 193);

        ellipse(
            x,
            y - 10,
            185,
            30
        );


        // Rendang

        fill(103, 48, 25);

        ellipse(
            x,
            y - 12,
            165,
            24
        );


        // Pieces of rendang

        for (let i = 0; i < 9; i++) {

            let angle = TWO_PI * i / 9;

            let px = x + cos(angle) * 52;

            let py = y - 13 + sin(angle) * 8;

            fill(119, 58, 27);

            ellipse(
                px,
                py,
                27,
                18
            );


            fill(156, 82, 36);

            circle(
                px - 4,
                py - 3,
                5
            );

        }


        // Rendang sauce

        fill(72, 34, 21, 180);

        ellipse(
            x,
            y - 10,
            75,
            13
        );


        // Container handles

        fill(160, 157, 146);

        rect(
            x - 105,
            y + 7,
            18,
            20,
            4
        );

        rect(
            x + 87,
            y + 7,
            18,
            20,
            4
        );


        // Label

        fill(255, 227, 188);

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.018, 10, 14)
        );

        textStyle(BOLD);

        text(
            "RENDANG",
            x,
            y + 76
        );

        textStyle(NORMAL);


        this.hitboxes.push({

            type: "rendang",

            x: x,

            y: y,

            w: 220,

            h: 150

        });

    }


    // =========================================
    // RICE BOWLS
    // =========================================

    drawRiceBowls() {

        let bowls = [

            { x: width * 0.22, y: height * 0.58 },
            { x: width * 0.78, y: height * 0.58 }

        ];


        for (let bowl of bowls) {

            // Bowl

            fill(224, 218, 198);

            arc(
                bowl.x,
                bowl.y,
                80,
                45,
                0,
                PI,
                CHORD
            );


            // Rice

            fill(255, 250, 226);

            ellipse(
                bowl.x,
                bowl.y - 5,
                65,
                18
            );


            // Rice details

            fill(255);

            for (let i = 0; i < 12; i++) {

                circle(
                    bowl.x + random(-25, 25),
                    bowl.y - 5 + random(-5, 5),
                    3
                );

            }

        }


        this.hitboxes.push({

            type: "rice",

            x: width * 0.22,

            y: height * 0.58,

            w: 95,

            h: 55

        });

        this.hitboxes.push({

            type: "rice",

            x: width * 0.78,

            y: height * 0.58,

            w: 95,

            h: 55

        });

    }


    // =========================================
    // SIDE DISHES
    // =========================================

    drawSideDishes() {

        let dishes = [

            {
                x: width * 0.13,
                y: height * 0.72,
                color: [80, 126, 67]
            },

            {
                x: width * 0.87,
                y: height * 0.72,
                color: [209, 157, 75]
            }

        ];


        for (let dish of dishes) {

            fill(230, 222, 204);

            ellipse(
                dish.x,
                dish.y,
                75,
                23
            );


            fill(
                dish.color[0],
                dish.color[1],
                dish.color[2]
            );

            ellipse(
                dish.x,
                dish.y - 4,
                55,
                14
            );

        }

    }


    // =========================================
    // PLATES
    // =========================================

    drawPlates() {

        let positions = [

            width * 0.35,
            width * 0.65

        ];


        for (let x of positions) {

            fill(231, 226, 211);

            ellipse(
                x,
                height * 0.77,
                65,
                18
            );


            fill(255, 250, 235);

            ellipse(
                x,
                height * 0.77,
                45,
                11
            );

        }


        this.hitboxes.push({

            type: "plates",

            x: width * 0.50,

            y: height * 0.77,

            w: width * 0.42,

            h: 45

        });

    }


    // =========================================
    // STEAM
    // =========================================

    drawSteam() {

        noStroke();

        for (let particle of this.steam) {

            fill(
                255,
                246,
                225,
                particle.alpha
            );

            circle(
                particle.x,
                particle.y,
                particle.size
            );

        }

    }


    // =========================================
    // INFORMATION
    // =========================================

    drawInformation() {

        textAlign(CENTER, CENTER);

        noStroke();


        fill(255, 222, 178);

        textSize(
            constrain(width * 0.030, 15, 22)
        );

        text(
            "A MEAL TO SHARE",
            width / 2,
            height * 0.055
        );


        fill(255);

        textSize(
            constrain(width * 0.018, 10, 14)
        );

        text(
            this.message,
            width / 2,
            height * 0.96
        );

    }


    // =========================================
    // MEMORY CARD
    // =========================================

    drawMemoryCard() {

        if (this.selectedObject === null) {

            return;

        }


        let memory =
            this.memories[this.selectedObject];

        if (!memory) {

            return;

        }


        let cardW = width * 0.70;
        let cardH = height * 0.20;

        let cardX = (width - cardW) / 2;
        let cardY = height * 0.10;


        // Background

        noStroke();

        fill(17, 27, 36, 245);

        rect(
            cardX,
            cardY,
            cardW,
            cardH,
            14
        );


        // Accent

        fill(229, 181, 121);

        rect(
            cardX + 12,
            cardY + 12,
            4,
            cardH - 24,
            3
        );


        // Title

        textAlign(LEFT, CENTER);

        fill(255, 220, 173);

        textSize(
            constrain(width * 0.022, 12, 17)
        );

        text(
            memory.title,
            cardX + 28,
            cardY + cardH * 0.25
        );


        // Description

        fill(255);

        textSize(
            constrain(width * 0.017, 10, 13)
        );

        text(
            memory.description,
            cardX + 28,
            cardY + cardH * 0.49
        );


        // Detail

        fill(193, 204, 210);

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


        // Close button

        fill(236, 194, 137);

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

        // Close card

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

                if (item.type === "rendang") {

                    this.selectedObject = "rendang";

                    this.rendangServed = true;

                    this.message = "THE RENDANG IS READY TO ENJOY";

                    return;

                }


                if (item.type === "rice") {

                    this.selectedObject = "rice";

                    this.platesReady = true;

                    this.message = "RICE IS READY";

                    return;

                }


                if (
                    item.type === "table" ||
                    item.type === "plates"
                ) {

                    this.selectedObject = "table";

                    this.message = "EVERYONE CAN GATHER AROUND";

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

        this.steam = [];

    }

}
