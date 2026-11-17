
class KitchenTeamScene {

    constructor() {

        // =====================================
        // SCENE INFORMATION
        // =====================================

        this.month = "NOVEMBER 2026";
        this.title = "THE KITCHEN TEAM";
        this.subtitle = "ST and GE prepared the food for everyone.";
        this.buttonText = "CONTINUE";


        // =====================================
        // ANIMATION
        // =====================================

        this.time = 0;
        this.steamParticles = [];
        this.foodAnimation = 0;


        // =====================================
        // INTERACTION
        // =====================================

        this.hitboxes = [];
        this.selectedObject = null;

        this.cookingStarted = false;
        this.servingFinished = false;


        // =====================================
        // MEMORY DATA
        // =====================================

        this.memories = {

            ST: {
                title: "ST — THE COOK",
                description: "ST was one of the people in charge of cooking.",
                detail: "Preparing food for everyone and making sure nobody went hungry."
            },

            GE: {
                title: "GE — THE COOK",
                description: "GE joined ST in preparing the meals.",
                detail: "Two people working together to prepare dinner at the villa."
            },

            stove: {
                title: "LET'S START COOKING",
                description: "The stove was ready, and the kitchen became busy.",
                detail: "Pots, pans, and ingredients were waiting to become a meal."
            },

            table: {
                title: "FOOD FOR EVERYONE",
                description: "A meal prepared for the whole group.",
                detail: "After a long journey, everyone could finally enjoy some food together."
            }

        };


        // =====================================
        // MESSAGE
        // =====================================

        this.message = "DINNER PREPARATION";

    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.time = 0;
        this.steamParticles = [];
        this.foodAnimation = 0;

        this.hitboxes = [];
        this.selectedObject = null;

        this.cookingStarted = false;
        this.servingFinished = false;

        this.message = "DINNER PREPARATION";

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.025;
        this.foodAnimation += 0.04;

        if (this.cookingStarted) {

            if (frameCount % 5 === 0) {

                this.steamParticles.push({

                    x: width * 0.52 + random(-12, 12),
                    y: height * 0.47,
                    size: random(4, 9),
                    alpha: 180,
                    speed: random(0.5, 1.3)

                });

            }

        }


        for (let particle of this.steamParticles) {

            particle.y -= particle.speed;
            particle.x += sin(this.time + particle.y) * 0.3;
            particle.alpha -= 1.2;

        }


        this.steamParticles =
            this.steamParticles.filter(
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
        this.drawKitchenShelves();
        this.drawCounter();
        this.drawStove();
        this.drawCookingPot();
        this.drawIngredients();
        this.drawKitchenTable();
        this.drawCharacters();
        this.drawSteam();
        this.drawInformation();
        this.drawMemoryCard();

    }


    // =========================================
    // BACKGROUND
    // =========================================

    drawBackground() {

        background(35, 37, 39);

        noStroke();

        // Wall

        fill(103, 83, 69);

        rect(
            0,
            0,
            width,
            height * 0.72
        );


        // Wall tiles

        stroke(133, 111, 94, 100);
        strokeWeight(1);

        let tileSize = width * 0.08;

        for (let x = 0; x < width; x += tileSize) {

            line(
                x,
                0,
                x,
                height * 0.72
            );

        }

        for (let y = 0; y < height * 0.72; y += tileSize) {

            line(
                0,
                y,
                width,
                y
            );

        }

        noStroke();


        // Floor

        fill(69, 56, 48);

        rect(
            0,
            height * 0.72,
            width,
            height * 0.28
        );


        // Floor tiles

        stroke(96, 78, 65, 130);

        for (let x = 0; x < width; x += tileSize) {

            line(
                x,
                height * 0.72,
                x,
                height
            );

        }

        line(
            0,
            height * 0.86,
            width,
            height * 0.86
        );

        noStroke();

    }


    // =========================================
    // WINDOW
    // =========================================

    drawWindow() {

        let x = width * 0.08;
        let y = height * 0.12;
        let w = width * 0.25;
        let h = height * 0.27;


        // Window frame

        fill(54, 40, 33);

        rect(
            x - 7,
            y - 7,
            w + 14,
            h + 14,
            5
        );


        // Night outside

        fill(30, 52, 70);

        rect(
            x,
            y,
            w,
            h
        );


        // Moon

        fill(255, 224, 169);

        circle(
            x + w * 0.72,
            y + h * 0.28,
            22
        );


        // Distant hills

        fill(25, 65, 60);

        beginShape();

        vertex(x, y + h * 0.80);

        vertex(x + w * 0.25, y + h * 0.50);
        vertex(x + w * 0.48, y + h * 0.78);
        vertex(x + w * 0.72, y + h * 0.55);
        vertex(x + w, y + h * 0.82);

        vertex(x + w, y + h);

        vertex(x, y + h);

        endShape(CLOSE);


        // Window dividers

        stroke(79, 55, 40);
        strokeWeight(6);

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
    // KITCHEN SHELVES
    // =========================================

    drawKitchenShelves() {

        let x = width * 0.42;
        let y = height * 0.12;
        let w = width * 0.47;


        // Shelf board

        fill(74, 48, 34);

        rect(
            x,
            y + height * 0.20,
            w,
            12,
            3
        );


        // Shelf background

        fill(78, 61, 48);

        rect(
            x,
            y,
            w,
            height * 0.20,
            3
        );


        // Jars

        let jars = [

            { x: 0.46, c: [202, 167, 112] },
            { x: 0.55, c: [165, 192, 157] },
            { x: 0.64, c: [204, 144, 113] },
            { x: 0.73, c: [195, 183, 145] },
            { x: 0.82, c: [161, 183, 197] }

        ];


        for (let jar of jars) {

            let jarX = width * jar.x;

            fill(222, 204, 176);

            rect(
                jarX,
                y + 15,
                24,
                40,
                4
            );

            fill(
                jar.c[0],
                jar.c[1],
                jar.c[2]
            );

            rect(
                jarX + 3,
                y + 25,
                18,
                27,
                3
            );

            fill(87, 59, 41);

            rect(
                jarX + 4,
                y + 10,
                16,
                7,
                2
            );

        }


        // Hanging utensils

        stroke(190, 178, 155);
        strokeWeight(3);

        for (let i = 0; i < 4; i++) {

            let ux = width * (0.47 + i * 0.09);

            line(
                ux,
                y + height * 0.25,
                ux,
                y + height * 0.34
            );

        }

        noStroke();

    }


    // =========================================
    // COUNTER
    // =========================================

    drawCounter() {

        let y = height * 0.59;


        // Counter shadow

        fill(0, 0, 0, 70);

        rect(
            width * 0.05,
            y + 12,
            width * 0.90,
            height * 0.18,
            5
        );


        // Counter front

        fill(105, 72, 49);

        rect(
            width * 0.05,
            y,
            width * 0.90,
            height * 0.18,
            5
        );


        // Counter top

        fill(178, 145, 108);

        rect(
            width * 0.05,
            y - 12,
            width * 0.90,
            17,
            4
        );


        // Counter details

        stroke(73, 51, 38);
        strokeWeight(3);

        line(
            width * 0.34,
            y + 12,
            width * 0.34,
            y + height * 0.17
        );

        line(
            width * 0.66,
            y + 12,
            width * 0.66,
            y + height * 0.17
        );

        noStroke();

    }


    // =========================================
    // STOVE
    // =========================================

    drawStove() {

        let x = width * 0.47;
        let y = height * 0.49;


        // Stove body

        fill(48, 48, 50);

        rect(
            x - 48,
            y,
            96,
            30,
            5
        );


        // Burner

        fill(24, 25, 27);

        ellipse(
            x,
            y,
            75,
            18
        );


        // Flame

        if (this.cookingStarted) {

            let flameHeight =
                12 + sin(this.time * 8) * 4;

            fill(255, 139, 45, 220);

            triangle(
                x - 19,
                y - 2,
                x,
                y - flameHeight,
                x + 19,
                y - 2
            );

            fill(255, 218, 99, 220);

            triangle(
                x - 9,
                y - 2,
                x,
                y - flameHeight * 0.65,
                x + 9,
                y - 2
            );

        }


        // Control knobs

        fill(189, 183, 166);

        circle(
            x - 28,
            y + 17,
            7
        );

        circle(
            x + 28,
            y + 17,
            7
        );


        this.hitboxes.push({

            type: "stove",

            x: x,

            y: y,

            w: 120,

            h: 70

        });

    }


    // =========================================
    // COOKING POT
    // =========================================

    drawCookingPot() {

        let x = width * 0.47;
        let y = height * 0.39;


        // Handles

        stroke(61, 65, 69);
        strokeWeight(6);

        line(
            x - 36,
            y + 20,
            x - 52,
            y + 20
        );

        line(
            x + 36,
            y + 20,
            x + 52,
            y + 20
        );


        noStroke();


        // Pot body

        fill(111, 119, 123);

        arc(
            x,
            y + 18,
            78,
            60,
            0,
            PI,
            CHORD
        );


        // Pot rim

        fill(167, 172, 170);

        ellipse(
            x,
            y + 18,
            78,
            15
        );


        // Food inside

        fill(175, 103, 47);

        ellipse(
            x,
            y + 17,
            62,
            10
        );


        // Lid

        fill(139, 147, 148);

        arc(
            x,
            y + 10,
            76,
            27,
            PI,
            TWO_PI
        );


        fill(60, 65, 67);

        circle(
            x,
            y - 3,
            10
        );


        // Pot hitbox

        this.hitboxes.push({

            type: "stove",

            x: x,

            y: y + 15,

            w: 100,

            h: 65

        });

    }


    // =========================================
    // INGREDIENTS
    // =========================================

    drawIngredients() {

        let items = [

            {
                x: width * 0.17,
                y: height * 0.54,
                c: [195, 71, 54],
                label: "TOMATO"
            },

            {
                x: width * 0.27,
                y: height * 0.54,
                c: [111, 151, 75],
                label: "VEGETABLES"
            },

            {
                x: width * 0.77,
                y: height * 0.54,
                c: [224, 190, 126],
                label: "SPICES"
            },

            {
                x: width * 0.87,
                y: height * 0.54,
                c: [211, 173, 115],
                label: "INGREDIENTS"
            }

        ];


        for (let item of items) {

            // Bowl

            fill(211, 198, 177);

            arc(
                item.x,
                item.y,
                54,
                35,
                0,
                PI,
                CHORD
            );


            // Ingredient

            fill(
                item.c[0],
                item.c[1],
                item.c[2]
            );

            for (let i = 0; i < 4; i++) {

                circle(
                    item.x + random(-12, 12),
                    item.y + random(-4, 5),
                    9
                );

            }


            fill(255, 231, 195);

            textAlign(CENTER, CENTER);

            textSize(
                constrain(width * 0.010, 7, 9)
            );

            text(
                item.label,
                item.x,
                item.y + 29
            );

        }

    }


    // =========================================
    // KITCHEN TABLE
    // =========================================

    drawKitchenTable() {

        let x = width * 0.74;
        let y = height * 0.72;


        // Table legs

        fill(75, 48, 33);

        rect(
            x - 65,
            y + 10,
            12,
            65
        );

        rect(
            x + 53,
            y + 10,
            12,
            65
        );


        // Table surface

        fill(137, 91, 56);

        rect(
            x - 90,
            y - 5,
            180,
            19,
            4
        );


        // Serving plate

        fill(231, 221, 198);

        ellipse(
            x,
            y - 10,
            75,
            18
        );


        // Food

        fill(173, 111, 51);

        ellipse(
            x,
            y - 13,
            54,
            11
        );


        fill(77, 122, 65);

        for (let i = 0; i < 5; i++) {

            circle(
                x - 20 + i * 10,
                y - 14,
                5
            );

        }


        // Table hitbox

        this.hitboxes.push({

            type: "table",

            x: x,

            y: y,

            w: 190,

            h: 95

        });

    }


    // =========================================
    // CHARACTERS
    // =========================================

    drawCharacters() {

        this.drawCook(
            width * 0.23,
            height * 0.43,
            "ST",
            [95, 142, 169]
        );


        this.drawCook(
            width * 0.77,
            height * 0.43,
            "GE",
            [176, 119, 91]
        );

    }


    // =========================================
    // SINGLE COOK
    // =========================================

    drawCook(x, y, code, shirtColor) {

        push();

        translate(x, y);


        // Shadow

        noStroke();

        fill(0, 0, 0, 60);

        ellipse(
            0,
            height * 0.16,
            70,
            15
        );


        // Legs

        fill(42, 47, 54);

        rect(
            -17,
            65,
            14,
            48,
            4
        );

        rect(
            4,
            65,
            14,
            48,
            4
        );


        // Shoes

        fill(30, 31, 34);

        ellipse(
            -10,
            113,
            25,
            10
        );

        ellipse(
            12,
            113,
            25,
            10
        );


        // Body

        fill(
            shirtColor[0],
            shirtColor[1],
            shirtColor[2]
        );

        rect(
            -26,
            12,
            52,
            60,
            12
        );


        // Apron

        fill(221, 209, 185);

        rect(
            -18,
            27,
            36,
            42,
            5
        );


        // Arms

        stroke(
            190,
            151,
            119
        );

        strokeWeight(12);

        line(
            -23,
            25,
            -38,
            53
        );

        line(
            23,
            25,
            39,
            48
        );

        noStroke();


        // Head

        fill(211, 170, 137);

        circle(
            0,
            0,
            38
        );


        // Hair

        fill(43, 35, 31);

        arc(
            0,
            -5,
            40,
            30,
            PI,
            TWO_PI
        );


        // Chef hat

        fill(245, 239, 223);

        rect(
            -17,
            -26,
            34,
            11,
            3
        );

        circle(
            -9,
            -29,
            17
        );

        circle(
            0,
            -33,
            19
        );

        circle(
            9,
            -29,
            17
        );


        // Face

        fill(45, 39, 35);

        circle(
            -7,
            1,
            3
        );

        circle(
            7,
            1,
            3
        );


        // Smile

        noFill();

        stroke(110, 65, 54);

        strokeWeight(2);

        arc(
            0,
            8,
            12,
            7,
            0,
            PI
        );

        noStroke();


        // Code label

        fill(255);

        textAlign(CENTER, CENTER);

        textSize(13);

        textStyle(BOLD);

        text(
            code,
            0,
            49
        );

        textStyle(NORMAL);


        pop();


        // Character hitbox

        this.hitboxes.push({

            type: code,

            x: x,

            y: y + 25,

            w: 90,

            h: 145

        });

    }


    // =========================================
    // STEAM
    // =========================================

    drawSteam() {

        noStroke();

        for (let particle of this.steamParticles) {

            fill(
                255,
                245,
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


        fill(255, 224, 183);

        textSize(
            constrain(width * 0.027, 14, 20)
        );

        text(
            "A BUSY KITCHEN AT THE VILLA",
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


        // Card background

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

        fill(232, 183, 124);

        rect(
            cardX + 12,
            cardY + 12,
            4,
            cardH - 24,
            3
        );


        // Title

        textAlign(LEFT, CENTER);

        fill(255, 221, 174);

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

        fill(194, 205, 210);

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

        fill(237, 195, 139);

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

        // Close memory card

        if (this.selectedObject !== null) {

            this.selectedObject = null;

            return;

        }


        // Check interactive objects

        for (let item of this.hitboxes) {

            let insideX =
                mouseX >= item.x - item.w / 2 &&
                mouseX <= item.x + item.w / 2;

            let insideY =
                mouseY >= item.y - item.h / 2 &&
                mouseY <= item.y + item.h / 2;


            if (insideX && insideY) {

                if (item.type === "ST") {

                    this.selectedObject = "ST";

                    this.message = "ST IS PREPARING THE MEAL";

                    return;

                }


                if (item.type === "GE") {

                    this.selectedObject = "GE";

                    this.message = "GE IS HELPING IN THE KITCHEN";

                    return;

                }


                if (item.type === "stove") {

                    this.cookingStarted =
                        !this.cookingStarted;

                    this.selectedObject = "stove";

                    this.message = this.cookingStarted
                        ? "THE COOKING HAS BEGUN!"
                        : "THE STOVE IS RESTING";

                    return;

                }


                if (item.type === "table") {

                    this.selectedObject = "table";

                    this.message = "READY TO SERVE";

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

        this.steamParticles = [];

    }

}
