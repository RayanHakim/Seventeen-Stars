
class BBQPreparationScene {

    constructor() {

        this.month = "NOVEMBER 2026";
        this.title = "GETTING THE BBQ READY";
        this.subtitle = "Four people, one preparation, and a shared evening.";
        this.buttonText = "CONTINUE";

        this.time = 0;
        this.hitboxes = [];
        this.selectedObject = null;

        this.charcoalReady = false;
        this.grillReady = false;

        this.embers = [];
        this.smoke = [];

        this.memories = {

            charcoal: {
                title: "PREPARING THE CHARCOAL",
                description: "ME, AD, EK, and HA handled the charcoal.",
                detail: "Before the BBQ could begin, the group had to prepare the charcoal and get everything ready."
            },

            grill: {
                title: "THE BBQ GRILL",
                description: "The grill was prepared for the evening.",
                detail: "A little teamwork made the preparation easier."
            },

            teamwork: {
                title: "TEAMWORK",
                description: "Everyone had a part to play.",
                detail: "It was not just about cooking. It was about preparing something together."
            }

        };

        this.message = "THE BBQ PREPARATION BEGINS";

        this.people = [

            { name: "ME", x: 0.22, color: [70, 115, 153] },
            { name: "AD", x: 0.40, color: [173, 112, 76] },
            { name: "EK", x: 0.60, color: [91, 139, 102] },
            { name: "HA", x: 0.78, color: [143, 105, 156] }

        ];

    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.time = 0;

        this.hitboxes = [];
        this.selectedObject = null;

        this.charcoalReady = false;
        this.grillReady = false;

        this.embers = [];
        this.smoke = [];

        this.message = "THE BBQ PREPARATION BEGINS";

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.025;

        // Embers

        if (this.charcoalReady && frameCount % 5 === 0) {

            this.embers.push({

                x: width * 0.50 + random(-35, 35),
                y: height * 0.67,
                size: random(2, 5),
                alpha: 230,
                speed: random(0.5, 1.3)

            });

        }


        // Smoke

        if (this.grillReady && frameCount % 8 === 0) {

            this.smoke.push({

                x: width * 0.50 + random(-20, 20),
                y: height * 0.55,
                size: random(5, 10),
                alpha: 100,
                speed: random(0.4, 0.9)

            });

        }


        for (let ember of this.embers) {

            ember.y -= ember.speed;

            ember.x += sin(this.time + ember.y) * 0.4;

            ember.alpha -= 2;

        }


        for (let particle of this.smoke) {

            particle.y -= particle.speed;

            particle.x += sin(this.time + particle.y) * 0.3;

            particle.alpha -= 1;

            particle.size += 0.04;

        }


        this.embers = this.embers.filter(
            ember => ember.alpha > 0
        );

        this.smoke = this.smoke.filter(
            particle => particle.alpha > 0
        );

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.hitboxes = [];

        this.drawBackground();
        this.drawGarden();
        this.drawVilla();
        this.drawGround();
        this.drawStringLights();
        this.drawBBQGrill();
        this.drawCharcoal();
        this.drawSmoke();
        this.drawEmbers();
        this.drawPeople();
        this.drawInformation();
        this.drawMemoryCard();

    }


    // =========================================
    // BACKGROUND
    // =========================================

    drawBackground() {

        background(24, 31, 44);

        noStroke();


        // Night sky

        fill(24, 31, 44);

        rect(
            0,
            0,
            width,
            height * 0.70
        );


        // Stars

        fill(255, 232, 194);

        for (let i = 0; i < 35; i++) {

            let x = (i * 83) % width;

            let y = (i * 47) % (height * 0.48);

            circle(
                x,
                y,
                2
            );

        }


        // Moon

        fill(245, 223, 177);

        circle(
            width * 0.85,
            height * 0.16,
            45
        );


        // Distant hills

        fill(34, 62, 58);

        beginShape();

        vertex(0, height * 0.58);

        vertex(width * 0.20, height * 0.42);
        vertex(width * 0.40, height * 0.58);
        vertex(width * 0.65, height * 0.43);
        vertex(width, height * 0.57);

        vertex(width, height * 0.75);

        vertex(0, height * 0.75);

        endShape(CLOSE);

    }


    // =========================================
    // GARDEN
    // =========================================

    drawGarden() {

        noStroke();

        fill(35, 75, 55);

        rect(
            0,
            height * 0.67,
            width,
            height * 0.33
        );


        // Bushes

        for (let i = 0; i < 7; i++) {

            let x = width * (0.05 + i * 0.15);

            fill(28, 61, 46);

            ellipse(
                x,
                height * 0.70,
                85,
                42
            );

        }

    }


    // =========================================
    // VILLA
    // =========================================

    drawVilla() {

        let x = width * 0.08;
        let y = height * 0.30;
        let w = width * 0.28;
        let h = height * 0.34;

        noStroke();

        fill(132, 103, 81);

        rect(
            x,
            y,
            w,
            h
        );


        // Roof

        fill(77, 52, 43);

        triangle(
            x - 15,
            y,
            x + w / 2,
            y - height * 0.16,
            x + w + 15,
            y
        );


        // Door

        fill(65, 47, 38);

        rect(
            x + w * 0.60,
            y + h * 0.35,
            w * 0.23,
            h * 0.65,
            3
        );


        // Window light

        fill(255, 198, 115, 180);

        rect(
            x + w * 0.10,
            y + h * 0.25,
            w * 0.32,
            h * 0.30
        );

    }


    // =========================================
    // GROUND
    // =========================================

    drawGround() {

        noStroke();

        fill(74, 66, 48);

        rect(
            0,
            height * 0.78,
            width,
            height * 0.22
        );


        // Ground details

        stroke(100, 88, 61);
        strokeWeight(1);

        for (let i = 0; i < 8; i++) {

            let x = width * i / 7;

            line(
                x,
                height * 0.80,
                x + 20,
                height
            );

        }

        noStroke();

    }


    // =========================================
    // STRING LIGHTS
    // =========================================

    drawStringLights() {

        stroke(100, 84, 69);
        strokeWeight(2);

        noFill();

        beginShape();

        vertex(0, height * 0.16);

        bezierVertex(
            width * 0.30,
            height * 0.32,
            width * 0.65,
            height * 0.02,
            width,
            height * 0.18
        );

        endShape();


        noStroke();

        for (let i = 0; i < 8; i++) {

            let x = width * (i / 7);

            let y = height * (
                0.16 +
                sin(i / 7 * PI) * 0.12
            );


            fill(255, 195, 105, 45);

            circle(
                x,
                y,
                24
            );

            fill(255, 222, 155);

            circle(
                x,
                y,
                9
            );

        }

    }


    // =========================================
    // BBQ GRILL
    // =========================================

    drawBBQGrill() {

        let x = width * 0.50;
        let y = height * 0.68;


        // Grill legs

        stroke(49, 48, 45);
        strokeWeight(7);

        line(
            x - 55,
            y + 15,
            x - 68,
            y + 95
        );

        line(
            x + 55,
            y + 15,
            x + 68,
            y + 95
        );


        // Grill body

        noStroke();

        fill(65, 65, 63);

        rect(
            x - 75,
            y - 30,
            150,
            55,
            12
        );


        // Grill edge

        fill(115, 112, 103);

        rect(
            x - 78,
            y - 35,
            156,
            10,
            5
        );


        // Grill bars

        stroke(40, 40, 38);
        strokeWeight(3);

        for (let i = 0; i < 9; i++) {

            let grillX = x - 65 + i * 16;

            line(
                grillX,
                y - 29,
                grillX,
                y - 5
            );

        }

        noStroke();


        // Grill label

        fill(255, 221, 174);

        textAlign(CENTER, CENTER);

        textSize(12);

        text(
            this.grillReady ? "READY" : "BBQ GRILL",
            x,
            y + 115
        );


        this.hitboxes.push({

            type: "grill",

            x: x,

            y: y,

            w: 180,

            h: 160

        });

    }


    // =========================================
    // CHARCOAL
    // =========================================

    drawCharcoal() {

        let x = width * 0.50;
        let y = height * 0.67;


        if (!this.charcoalReady) {

            // Charcoal bag

            fill(135, 108, 76);

            rect(
                x - 170,
                y + 30,
                75,
                95,
                7
            );


            fill(231, 211, 174);

            textAlign(CENTER, CENTER);

            textSize(11);

            text(
                "CHARCOAL",
                x - 132,
                y + 75
            );


            // Loose charcoal

            fill(40, 38, 35);

            for (let i = 0; i < 6; i++) {

                ellipse(
                    x - 125 + i * 15,
                    y + 28 + (i % 2) * 8,
                    17,
                    12
                );

            }

        } else {

            // Charcoal inside grill

            fill(38, 34, 31);

            for (let i = 0; i < 8; i++) {

                ellipse(
                    x - 52 + i * 14,
                    y - 14 + (i % 2) * 5,
                    17,
                    9
                );

            }


            // Glowing charcoal

            for (let i = 0; i < 5; i++) {

                fill(
                    255,
                    103 + sin(this.time * 4 + i) * 35,
                    35,
                    190
                );

                circle(
                    x - 35 + i * 18,
                    y - 12,
                    7
                );

            }

        }


        this.hitboxes.push({

            type: "charcoal",

            x: x - 130,

            y: y + 75,

            w: 100,

            h: 110

        });

    }


    // =========================================
    // SMOKE
    // =========================================

    drawSmoke() {

        noStroke();

        for (let particle of this.smoke) {

            fill(
                215,
                218,
                216,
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
    // EMBERS
    // =========================================

    drawEmbers() {

        noStroke();

        for (let ember of this.embers) {

            fill(
                255,
                143,
                55,
                ember.alpha
            );

            circle(
                ember.x,
                ember.y,
                ember.size
            );

        }

    }


    // =========================================
    // PEOPLE
    // =========================================

    drawPeople() {

        for (let person of this.people) {

            this.drawCharacter(
                width * person.x,
                height * 0.69,
                person.name,
                person.color
            );

        }

    }


    // =========================================
    // CHARACTER
    // =========================================

    drawCharacter(x, y, name, color) {

        let bob = sin(this.time * 2 + x) * 2;

        push();

        translate(x, y + bob);


        // Legs

        fill(42, 45, 48);

        rect(
            -14,
            43,
            11,
            39,
            4
        );

        rect(
            4,
            43,
            11,
            39,
            4
        );


        // Shoes

        fill(30, 31, 33);

        ellipse(
            -9,
            83,
            22,
            9
        );

        ellipse(
            10,
            83,
            22,
            9
        );


        // Body

        fill(
            color[0],
            color[1],
            color[2]
        );

        rect(
            -21,
            -9,
            42,
            55,
            9
        );


        // Arms

        fill(197, 151, 115);

        rect(
            -31,
            0,
            11,
            35,
            5
        );

        rect(
            20,
            0,
            11,
            35,
            5
        );


        // Head

        fill(197, 151, 115);

        circle(
            0,
            -29,
            39
        );


        // Hair

        fill(43, 34, 30);

        arc(
            0,
            -35,
            40,
            31,
            PI,
            TWO_PI,
            CHORD
        );


        // Eyes

        fill(35, 30, 27);

        circle(-7, -28, 3);
        circle(7, -28, 3);


        // Name

        fill(255, 240, 211);

        textAlign(CENTER, CENTER);

        textSize(11);

        textStyle(BOLD);

        text(
            name,
            0,
            15
        );

        textStyle(NORMAL);

        pop();

    }


    // =========================================
    // INFORMATION
    // =========================================

    drawInformation() {

        textAlign(CENTER, CENTER);

        noStroke();

        fill(255, 221, 175);

        textSize(
            constrain(width * 0.029, 15, 22)
        );

        text(
            "BBQ PREPARATION",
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
            height * 0.96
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

        fill(20, 27, 34, 245);

        rect(
            cardX,
            cardY,
            cardW,
            cardH,
            14
        );


        fill(235, 159, 92);

        rect(
            cardX + 12,
            cardY + 12,
            4,
            cardH - 24,
            3
        );


        textAlign(LEFT, CENTER);

        fill(255, 220, 177);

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


        fill(198, 205, 211);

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


        fill(255, 220, 177);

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

                if (item.type === "charcoal") {

                    this.charcoalReady = true;

                    this.selectedObject = "charcoal";

                    this.message = "THE CHARCOAL IS READY";

                    return;

                }


                if (item.type === "grill") {

                    this.grillReady = true;

                    this.charcoalReady = true;

                    this.selectedObject = "grill";

                    this.message = "THE BBQ GRILL IS READY";

                    return;

                }

            }

        }


        // Click the characters

        for (let person of this.people) {

            let px = width * person.x;
            let py = height * 0.69;

            if (
                dist(mouseX, mouseY, px, py) < 35
            ) {

                this.selectedObject = "teamwork";

                this.message = "FOUR PEOPLE WORKING TOGETHER";

                return;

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

        this.embers = [];

        this.smoke = [];

    }

}
