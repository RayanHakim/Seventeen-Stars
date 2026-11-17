
class KopiKlotokScene {

    constructor() {

        // =====================================
        // SCENE INFORMATION
        // =====================================

        this.month = "NOVEMBER 2026";
        this.title = "A LITTLE BREAK";
        this.subtitle = "Good food tastes better when shared together.";
        this.buttonText = "CONTINUE";


        // =====================================
        // ANIMATION
        // =====================================

        this.time = 0;
        this.steamOffset = 0;
        this.leafOffset = 0;


        // =====================================
        // INTERACTION
        // =====================================

        this.selectedItem = null;

        this.hitboxes = [];

        this.message =
            "CLICK SOMETHING TO DISCOVER A MEMORY";


        // =====================================
        // MEMORY DATA
        // =====================================

        this.memories = {

            food: {
                title: "A TABLE FULL OF FOOD",
                description: "A little stop to enjoy a meal together.",
                detail: "Good food, good company, and a journey worth remembering."
            },

            drink: {
                title: "A LITTLE REFRESHMENT",
                description: "Taking a break before continuing the journey.",
                detail: "Sometimes the smallest breaks become beautiful memories."
            },

            table: {
                title: "TOGETHER AT ONE TABLE",
                description: "Everyone gathers to enjoy the moment.",
                detail: "Different cars, one destination, and one shared experience."
            }

        };


    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.time = 0;

        this.steamOffset = 0;

        this.leafOffset = 0;

        this.selectedItem = null;

        this.hitboxes = [];

        this.message =
            "CLICK SOMETHING TO DISCOVER A MEMORY";

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.015;

        this.steamOffset += 0.045;

        this.leafOffset += 0.025;

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.hitboxes = [];


        this.drawSky();

        this.drawMountains();

        this.drawGarden();

        this.drawRestaurant();

        this.drawRestaurantInterior();

        this.drawTables();

        this.drawFriends();

        this.drawFood();

        this.drawDrinks();

        this.drawInformation();

        this.drawMemoryCard();

    }


    // =========================================
    // SKY
    // =========================================

    drawSky() {

        let top = color(25, 48, 69);

        let bottom = color(151, 177, 173);


        noStroke();

        for (let y = 0; y < height * 0.55; y += 3) {

            let amount = map(
                y,
                0,
                height * 0.55,
                0,
                1
            );

            fill(
                lerpColor(
                    top,
                    bottom,
                    amount
                )
            );

            rect(
                0,
                y,
                width,
                4
            );

        }


        // Sunlight

        fill(255, 215, 153, 180);

        circle(
            width * 0.82,
            height * 0.16,
            47
        );

    }


    // =========================================
    // MOUNTAINS
    // =========================================

    drawMountains() {

        noStroke();


        // Distant mountain

        fill(88, 118, 123);

        beginShape();

        vertex(0, height * 0.49);

        vertex(width * 0.14, height * 0.24);
        vertex(width * 0.33, height * 0.39);
        vertex(width * 0.53, height * 0.18);
        vertex(width * 0.77, height * 0.41);
        vertex(width, height * 0.25);

        vertex(width, height * 0.58);

        vertex(0, height * 0.58);

        endShape(CLOSE);


        // Front mountain

        fill(63, 105, 83);

        beginShape();

        vertex(0, height * 0.46);

        vertex(width * 0.20, height * 0.37);
        vertex(width * 0.42, height * 0.48);
        vertex(width * 0.68, height * 0.34);
        vertex(width, height * 0.47);

        vertex(width, height * 0.65);

        vertex(0, height * 0.65);

        endShape(CLOSE);

    }


    // =========================================
    // GARDEN
    // =========================================

    drawGarden() {

        noStroke();

        fill(39, 91, 60);

        rect(
            0,
            height * 0.48,
            width,
            height * 0.52
        );


        // Grass

        fill(58, 112, 72);

        beginShape();

        vertex(0, height * 0.65);

        vertex(width * 0.25, height * 0.57);
        vertex(width * 0.54, height * 0.63);
        vertex(width * 0.80, height * 0.55);
        vertex(width, height * 0.61);

        vertex(width, height);

        vertex(0, height);

        endShape(CLOSE);


        // Decorative plants

        for (let i = 0; i < 9; i++) {

            let x = i * width / 8;

            let wave = sin(
                this.leafOffset + i
            ) * 3;

            fill(19, 70, 47);

            ellipse(
                x,
                height * 0.60 + wave,
                27,
                56
            );

        }

    }


    // =========================================
    // RESTAURANT
    // =========================================

    drawRestaurant() {

        let buildingX = width * 0.12;

        let buildingY = height * 0.28;

        let buildingW = width * 0.76;

        let buildingH = height * 0.39;


        // Building shadow

        noStroke();

        fill(20, 33, 29, 100);

        rect(
            buildingX + 10,
            buildingY + 12,
            buildingW,
            buildingH,
            5
        );


        // Wooden structure

        fill(99, 63, 39);

        rect(
            buildingX,
            buildingY,
            buildingW,
            buildingH
        );


        // Wall

        fill(171, 122, 78);

        rect(
            buildingX + 13,
            buildingY + 17,
            buildingW - 26,
            buildingH - 25
        );


        // Main roof

        fill(74, 43, 31);

        beginShape();

        vertex(width * 0.07, buildingY + 20);

        vertex(width * 0.50, height * 0.13);

        vertex(width * 0.93, buildingY + 20);

        vertex(width * 0.88, buildingY + 43);

        vertex(width * 0.50, height * 0.20);

        vertex(width * 0.12, buildingY + 43);

        endShape(CLOSE);


        // Roof highlight

        stroke(139, 94, 55);

        strokeWeight(4);

        line(
            width * 0.13,
            buildingY + 27,
            width * 0.50,
            height * 0.17
        );

        line(
            width * 0.50,
            height * 0.17,
            width * 0.87,
            buildingY + 27
        );

        noStroke();


        // Wooden support columns

        fill(75, 45, 30);

        rect(
            width * 0.15,
            buildingY + 25,
            width * 0.035,
            buildingH - 25
        );

        rect(
            width * 0.81,
            buildingY + 25,
            width * 0.035,
            buildingH - 25
        );


        // Restaurant sign

        fill(60, 40, 27);

        rect(
            width * 0.37,
            buildingY + 10,
            width * 0.26,
            30,
            5
        );


        fill(255, 220, 165);

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.026, 12, 18)
        );

        text(
            "KOPI KLOtok".toUpperCase(),
            width * 0.50,
            buildingY + 25
        );

    }


    // =========================================
    // RESTAURANT INTERIOR
    // =========================================

    drawRestaurantInterior() {

        let y = height * 0.39;


        // Open windows

        fill(34, 57, 51);

        rect(
            width * 0.22,
            y,
            width * 0.22,
            height * 0.18
        );

        rect(
            width * 0.56,
            y,
            width * 0.22,
            height * 0.18
        );


        // Window scenery

        fill(73, 121, 94);

        rect(
            width * 0.23,
            y + 5,
            width * 0.20,
            height * 0.16
        );

        rect(
            width * 0.57,
            y + 5,
            width * 0.18,
            height * 0.16
        );


        // Window frames

        stroke(97, 62, 39);

        strokeWeight(6);

        line(
            width * 0.32,
            y,
            width * 0.32,
            y + height * 0.18
        );

        line(
            width * 0.66,
            y,
            width * 0.66,
            y + height * 0.18
        );

        noStroke();


        // Interior shadow

        fill(55, 36, 25, 90);

        rect(
            width * 0.19,
            height * 0.59,
            width * 0.62,
            height * 0.06
        );

    }


    // =========================================
    // TABLES
    // =========================================

    drawTables() {

        let tableY = height * 0.74;


        // Table legs

        noStroke();

        fill(74, 43, 28);

        rect(
            width * 0.20,
            tableY,
            width * 0.035,
            height * 0.19
        );

        rect(
            width * 0.76,
            tableY,
            width * 0.035,
            height * 0.19
        );


        // Table surface

        fill(137, 86, 49);

        rect(
            width * 0.15,
            tableY - 15,
            width * 0.70,
            height * 0.07,
            8
        );


        // Table highlight

        fill(185, 128, 77, 110);

        rect(
            width * 0.17,
            tableY - 12,
            width * 0.66,
            5,
            3
        );


        // Table hitbox

        this.hitboxes.push({

            type: "table",

            x: width * 0.50,

            y: tableY,

            w: width * 0.70,

            h: height * 0.10

        });

    }


    // =========================================
    // FRIENDS
    // =========================================

    drawFriends() {

        let positions = [

            width * 0.24,
            width * 0.39,
            width * 0.61,
            width * 0.76

        ];


        for (let i = 0; i < positions.length; i++) {

            this.drawPerson(
                positions[i],
                height * 0.69,
                i
            );

        }

    }


    // =========================================
    // PERSON
    // =========================================

    drawPerson(x, y, index) {

        let shirtColors = [

            [55, 83, 111],
            [157, 95, 70],
            [71, 112, 84],
            [110, 89, 124]

        ];

        let c = shirtColors[index];


        push();

        translate(x, y);


        // Body

        noStroke();

        fill(
            c[0],
            c[1],
            c[2]
        );

        ellipse(
            0,
            20,
            47,
            68
        );


        // Head

        fill(190, 145, 111);

        ellipse(
            0,
            -27,
            30,
            35
        );


        // Hair

        fill(35, 29, 27);

        arc(
            0,
            -34,
            32,
            23,
            PI,
            TWO_PI
        );


        // Face

        fill(42, 34, 30);

        circle(
            -6,
            -27,
            3
        );

        circle(
            6,
            -27,
            3
        );


        // Smile

        noFill();

        stroke(89, 49, 41);

        strokeWeight(1.5);

        arc(
            0,
            -20,
            10,
            7,
            0,
            PI
        );

        noStroke();


        pop();

    }


    // =========================================
    // FOOD
    // =========================================

    drawFood() {

        let x = width * 0.40;

        let y = height * 0.77;


        // Plate shadow

        noStroke();

        fill(0, 0, 0, 45);

        ellipse(
            x + 2,
            y + 5,
            width * 0.19,
            height * 0.045
        );


        // Plate

        fill(228, 226, 213);

        ellipse(
            x,
            y,
            width * 0.19,
            height * 0.045
        );


        fill(249, 244, 226);

        ellipse(
            x,
            y - 2,
            width * 0.15,
            height * 0.034
        );


        // Rice

        fill(255, 248, 225);

        ellipse(
            x,
            y - 5,
            width * 0.045,
            height * 0.021
        );


        // Side dishes

        fill(190, 107, 47);

        ellipse(
            x - width * 0.035,
            y - 4,
            width * 0.024,
            height * 0.015
        );


        fill(80, 128, 67);

        ellipse(
            x + width * 0.035,
            y - 5,
            width * 0.024,
            height * 0.014
        );


        // Food label

        fill(255, 232, 189);

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.020, 10, 13)
        );

        text(
            "FOOD",
            x,
            y + height * 0.048
        );


        // Food hitbox

        this.hitboxes.push({

            type: "food",

            x: x,

            y: y,

            w: width * 0.23,

            h: height * 0.10

        });


        // Steam

        this.drawSteam(
            x,
            y - height * 0.03
        );

    }


    // =========================================
    // STEAM
    // =========================================

    drawSteam(x, y) {

        noFill();

        stroke(255, 244, 210, 110);

        strokeWeight(2);


        for (let i = 0; i < 3; i++) {

            let offset =
                sin(this.steamOffset + i) * 5;

            let steamY =
                y - 15 -
                (this.steamOffset * 8 + i * 12) % 35;


            beginShape();

            curveVertex(
                x - 8 + offset,
                steamY + 10
            );

            curveVertex(
                x - 8 + offset,
                steamY + 10
            );

            curveVertex(
                x + offset,
                steamY
            );

            curveVertex(
                x + 5 + offset,
                steamY - 10
            );

            curveVertex(
                x + 5 + offset,
                steamY - 10
            );

            endShape();

        }

        noStroke();

    }


    // =========================================
    // DRINKS
    // =========================================

    drawDrinks() {

        let positions = [

            {
                x: width * 0.65,
                y: height * 0.76,
                type: "tea"
            },

            {
                x: width * 0.73,
                y: height * 0.76,
                type: "coffee"
            }

        ];


        for (let drink of positions) {

            this.drawDrink(
                drink.x,
                drink.y,
                drink.type
            );

        }


        // Drink hitbox

        this.hitboxes.push({

            type: "drink",

            x: width * 0.69,

            y: height * 0.76,

            w: width * 0.18,

            h: height * 0.12

        });

    }


    // =========================================
    // SINGLE DRINK
    // =========================================

    drawDrink(x, y, type) {

        let drinkColor =
            type === "tea"
                ? color(187, 117, 54)
                : color(87, 55, 35);


        // Cup shadow

        noStroke();

        fill(0, 0, 0, 50);

        ellipse(
            x,
            y + 12,
            34,
            10
        );


        // Cup body

        fill(239, 224, 196);

        rect(
            x - 12,
            y - 12,
            24,
            27,
            3,
            3,
            8,
            8
        );


        // Drink surface

        fill(drinkColor);

        ellipse(
            x,
            y - 10,
            22,
            6
        );


        // Cup handle

        noFill();

        stroke(239, 224, 196);

        strokeWeight(4);

        arc(
            x + 13,
            y,
            15,
            17,
            -HALF_PI,
            HALF_PI
        );

        noStroke();

    }


    // =========================================
    // INFORMATION
    // =========================================

    drawInformation() {

        noStroke();

        textAlign(CENTER, CENTER);


        fill(255, 235, 201);

        textSize(
            constrain(width * 0.027, 13, 19)
        );

        text(
            "A MOMENT TO SLOW DOWN",
            width / 2,
            height * 0.075
        );


        fill(255);

        textSize(
            constrain(width * 0.021, 11, 14)
        );

        text(
            this.message,
            width / 2,
            height * 0.955
        );

    }


    // =========================================
    // MEMORY CARD
    // =========================================

    drawMemoryCard() {

        if (this.selectedItem === null) {

            return;

        }


        let memory =
            this.memories[this.selectedItem];


        if (!memory) {

            return;

        }


        let cardW = width * 0.72;

        let cardH = height * 0.19;

        let cardX = (width - cardW) / 2;

        let cardY = height * 0.08;


        // Card background

        noStroke();

        fill(18, 29, 34, 235);

        rect(
            cardX,
            cardY,
            cardW,
            cardH,
            14
        );


        // Accent line

        fill(228, 178, 111);

        rect(
            cardX + 12,
            cardY + 12,
            4,
            cardH - 24,
            3
        );


        // Text

        textAlign(LEFT, CENTER);

        fill(255, 222, 168);

        textSize(
            constrain(width * 0.022, 11, 16)
        );

        text(
            memory.title,
            cardX + 28,
            cardY + cardH * 0.26
        );


        fill(246);

        textSize(
            constrain(width * 0.017, 10, 13)
        );

        text(
            memory.description,
            cardX + 28,
            cardY + cardH * 0.52
        );


        fill(194, 203, 199);

        textSize(
            constrain(width * 0.015, 9, 12)
        );

        text(
            memory.detail,
            cardX + 28,
            cardY + cardH * 0.76,
            cardW - 50,
            35
        );


        // Close button

        fill(255, 220, 170);

        circle(
            cardX + cardW - 17,
            cardY + 17,
            19
        );

        fill(50);

        textAlign(CENTER, CENTER);

        textSize(12);

        text(
            "×",
            cardX + cardW - 17,
            cardY + 17
        );

    }


    // =========================================
    // MOUSE PRESSED
    // =========================================

    mousePressed() {

        // Close memory card on outside click

        if (this.selectedItem !== null) {

            let cardW = width * 0.72;

            let cardH = height * 0.19;

            let cardX = (width - cardW) / 2;

            let cardY = height * 0.08;

            let closeX = cardX + cardW - 17;

            let closeY = cardY + 17;


            if (
                dist(
                    mouseX,
                    mouseY,
                    closeX,
                    closeY
                ) < 18
            ) {

                this.selectedItem = null;

                return;

            }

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

                this.selectedItem = item.type;

                this.message =
                    "A MEMORY WORTH KEEPING";

                return;

            }

        }


        // Click outside closes the card

        this.selectedItem = null;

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

        this.selectedItem = null;

    }

}
