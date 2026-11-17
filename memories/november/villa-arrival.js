
class VillaArrivalScene {

    constructor() {

        // =====================================
        // SCENE INFORMATION
        // =====================================

        this.month = "NOVEMBER 2026";
        this.title = "HOME FOR A NIGHT";
        this.subtitle = "We finally arrived. A new chapter of memories begins.";
        this.buttonText = "CONTINUE";


        // =====================================
        // ANIMATION
        // =====================================

        this.time = 0;
        this.starOffset = 0;
        this.windowGlow = 0;
        this.carLight = 0;


        // =====================================
        // INTERACTION
        // =====================================

        this.hitboxes = [];

        this.selectedObject = null;

        this.doorOpen = false;

        this.lightsOn = true;


        // =====================================
        // MEMORY DATA
        // =====================================

        this.memories = {

            villa: {
                title: "OUR TEMPORARY HOME",
                description: "A villa surrounded by the beauty of Bogor.",
                detail: "One place where everyone would share stories, laughter, and unforgettable moments."
            },

            cars: {
                title: "THREE CARS, ONE JOURNEY",
                description: "All three cars finally reached the destination.",
                detail: "The journey from Bekasi brought everyone together."
            },

            luggage: {
                title: "LET'S UNPACK",
                description: "Bags, suitcases, and everything we brought.",
                detail: "Time to settle in and enjoy our stay."
            },

            garden: {
                title: "A BREATH OF FRESH AIR",
                description: "A quiet evening surrounded by nature.",
                detail: "A little escape from the daily routine."
            }

        };


        // =====================================
        // MESSAGE
        // =====================================

        this.message =
            "WELCOME TO OUR VILLA";

    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.time = 0;

        this.starOffset = 0;

        this.windowGlow = 0;

        this.carLight = 0;

        this.hitboxes = [];

        this.selectedObject = null;

        this.doorOpen = false;

        this.lightsOn = true;

        this.message =
            "WELCOME TO OUR VILLA";

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.012;

        this.starOffset += 0.035;

        this.windowGlow =
            sin(this.time * 2) * 8;

        this.carLight =
            sin(this.time * 1.5) * 3;

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.hitboxes = [];


        this.drawSky();

        this.drawStars();

        this.drawMountains();

        this.drawBackgroundTrees();

        this.drawGround();

        this.drawVilla();

        this.drawGarden();

        this.drawDriveway();

        this.drawCars();

        this.drawLuggage();

        this.drawInformation();

        this.drawMemoryCard();

    }


    // =========================================
    // SKY
    // =========================================

    drawSky() {

        let topColor = color(9, 20, 39);

        let bottomColor = color(65, 83, 111);


        noStroke();

        for (let y = 0; y < height * 0.75; y += 3) {

            let amount = map(
                y,
                0,
                height * 0.75,
                0,
                1
            );

            fill(
                lerpColor(
                    topColor,
                    bottomColor,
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

    }


    // =========================================
    // STARS
    // =========================================

    drawStars() {

        randomSeed(41);

        noStroke();

        for (let i = 0; i < 65; i++) {

            let x = random(width);

            let y = random(height * 0.48);

            let twinkle =
                sin(this.starOffset * 3 + i) * 65;

            fill(
                255,
                235,
                193,
                120 + twinkle
            );

            let size = random(1.5, 3.5);

            circle(
                x,
                y,
                size
            );

        }

        randomSeed();

    }


    // =========================================
    // MOUNTAINS
    // =========================================

    drawMountains() {

        noStroke();


        // Distant mountain

        fill(43, 68, 87);

        beginShape();

        vertex(0, height * 0.57);

        vertex(width * 0.12, height * 0.26);
        vertex(width * 0.30, height * 0.45);
        vertex(width * 0.47, height * 0.21);
        vertex(width * 0.69, height * 0.46);
        vertex(width * 0.88, height * 0.25);
        vertex(width, height * 0.43);

        vertex(width, height * 0.75);

        vertex(0, height * 0.75);

        endShape(CLOSE);


        // Foreground mountain

        fill(29, 59, 63);

        beginShape();

        vertex(0, height * 0.60);

        vertex(width * 0.19, height * 0.46);
        vertex(width * 0.38, height * 0.59);
        vertex(width * 0.63, height * 0.44);
        vertex(width * 0.82, height * 0.59);
        vertex(width, height * 0.47);

        vertex(width, height * 0.80);

        vertex(0, height * 0.80);

        endShape(CLOSE);

    }


    // =========================================
    // BACKGROUND TREES
    // =========================================

    drawBackgroundTrees() {

        let positions = [
            0.03, 0.10, 0.18,
            0.83, 0.91, 0.98
        ];


        for (let i = 0; i < positions.length; i++) {

            let x = width * positions[i];

            let y = height * 0.67;

            let s = map(
                i % 3,
                0,
                2,
                0.55,
                0.85
            );

            this.drawTree(x, y, s);

        }

    }


    // =========================================
    // TREE
    // =========================================

    drawTree(x, y, s) {

        noStroke();


        // Trunk

        fill(48, 39, 34);

        rect(
            x - 5 * s,
            y - 20 * s,
            10 * s,
            45 * s
        );


        // Leaves

        fill(16, 52, 46);

        triangle(
            x,
            y - 95 * s,
            x - 37 * s,
            y - 3 * s,
            x + 37 * s,
            y - 3 * s
        );


        fill(25, 76, 57);

        triangle(
            x,
            y - 65 * s,
            x - 29 * s,
            y + 15 * s,
            x + 29 * s,
            y + 15 * s
        );

    }


    // =========================================
    // GROUND
    // =========================================

    drawGround() {

        noStroke();

        fill(25, 65, 53);

        rect(
            0,
            height * 0.67,
            width,
            height * 0.33
        );


        // Grass foreground

        fill(35, 79, 59);

        beginShape();

        vertex(0, height * 0.79);

        vertex(width * 0.23, height * 0.73);
        vertex(width * 0.50, height * 0.81);
        vertex(width * 0.76, height * 0.72);
        vertex(width, height * 0.78);

        vertex(width, height);

        vertex(0, height);

        endShape(CLOSE);

    }


    // =========================================
    // VILLA
    // =========================================

    drawVilla() {

        let x = width * 0.29;

        let y = height * 0.34;

        let w = width * 0.43;

        let h = height * 0.37;


        // Building shadow

        noStroke();

        fill(0, 0, 0, 75);

        rect(
            x + 8,
            y + 12,
            w,
            h,
            5
        );


        // Main wall

        fill(173, 155, 128);

        rect(
            x,
            y,
            w,
            h,
            4
        );


        // Upper floor

        fill(197, 176, 144);

        rect(
            x + 5,
            y + 7,
            w - 10,
            h * 0.43
        );


        // Roof

        fill(65, 47, 43);

        beginShape();

        vertex(x - 30, y + 17);

        vertex(x + w * 0.50, y - h * 0.42);

        vertex(x + w + 30, y + 17);

        vertex(x + w + 20, y + 37);

        vertex(x + w * 0.50, y - h * 0.30);

        vertex(x - 20, y + 37);

        endShape(CLOSE);


        // Roof detail

        fill(94, 66, 55);

        triangle(
            x - 19,
            y + 22,
            x + w * 0.50,
            y - h * 0.32,
            x + w + 19,
            y + 22
        );


        // Balcony

        fill(89, 76, 64);

        rect(
            x + 10,
            y + h * 0.43,
            w - 20,
            8
        );


        stroke(86, 73, 60);

        strokeWeight(5);

        line(
            x + 10,
            y + h * 0.43,
            x + 10,
            y + h * 0.69
        );

        line(
            x + w - 10,
            y + h * 0.43,
            x + w - 10,
            y + h * 0.69
        );


        for (let i = 1; i < 8; i++) {

            let px =
                x + 10 + (w - 20) * i / 8;

            line(
                px,
                y + h * 0.43,
                px,
                y + h * 0.69
            );

        }

        noStroke();


        // Windows

        this.drawWindow(
            x + w * 0.16,
            y + h * 0.16,
            w * 0.19,
            h * 0.23
        );

        this.drawWindow(
            x + w * 0.65,
            y + h * 0.16,
            w * 0.19,
            h * 0.23
        );

        this.drawWindow(
            x + w * 0.16,
            y + h * 0.51,
            w * 0.19,
            h * 0.21
        );


        // Main door

        this.drawDoor(
            x + w * 0.40,
            y + h * 0.46,
            w * 0.20,
            h * 0.52
        );


        // Villa sign

        fill(69, 48, 37);

        rect(
            width * 0.43,
            y + 4,
            width * 0.14,
            25,
            4
        );


        fill(255, 226, 178);

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.018, 10, 14)
        );

        text(
            "THE VILLA",
            width * 0.50,
            y + 16
        );


        // Villa hitbox

        this.hitboxes.push({

            type: "villa",

            x: width * 0.50,

            y: height * 0.50,

            w: width * 0.43,

            h: height * 0.40

        });

    }


    // =========================================
    // WINDOW
    // =========================================

    drawWindow(x, y, w, h) {

        noStroke();


        // Frame

        fill(77, 55, 41);

        rect(
            x - 5,
            y - 5,
            w + 10,
            h + 10,
            3
        );


        // Window glass

        if (this.lightsOn) {

            fill(
                255,
                191 + this.windowGlow,
                105,
                235
            );

        } else {

            fill(46, 63, 73);

        }


        rect(
            x,
            y,
            w,
            h,
            2
        );


        // Window divider

        stroke(99, 64, 41);

        strokeWeight(3);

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
    // DOOR
    // =========================================

    drawDoor(x, y, w, h) {

        noStroke();


        fill(79, 51, 38);

        rect(
            x,
            y,
            w,
            h,
            3
        );


        if (this.doorOpen) {

            fill(255, 200, 118, 230);

            rect(
                x + w * 0.12,
                y + h * 0.08,
                w * 0.76,
                h * 0.84
            );

            fill(50, 39, 33);

            rect(
                x + w * 0.70,
                y + h * 0.08,
                w * 0.30,
                h * 0.84
            );

        } else {

            // Door panels

            fill(103, 70, 48);

            rect(
                x + w * 0.14,
                y + h * 0.08,
                w * 0.72,
                h * 0.84,
                2
            );


            // Door handle

            fill(234, 189, 104);

            circle(
                x + w * 0.77,
                y + h * 0.52,
                5
            );

        }


        // Door hitbox

        this.hitboxes.push({

            type: "door",

            x: x + w / 2,

            y: y + h / 2,

            w: w,

            h: h

        });

    }


    // =========================================
    // GARDEN
    // =========================================

    drawGarden() {

        let flowers = [

            { x: 0.17, y: 0.78 },
            { x: 0.23, y: 0.83 },
            { x: 0.79, y: 0.79 },
            { x: 0.87, y: 0.84 }

        ];


        for (let i = 0; i < flowers.length; i++) {

            this.drawFlower(
                width * flowers[i].x,
                height * flowers[i].y,
                i
            );

        }


        // Garden trees

        this.drawTree(
            width * 0.09,
            height * 0.82,
            0.75
        );

        this.drawTree(
            width * 0.92,
            height * 0.82,
            0.72
        );


        // Garden hitbox

        this.hitboxes.push({

            type: "garden",

            x: width * 0.50,

            y: height * 0.84,

            w: width * 0.88,

            h: height * 0.20

        });

    }


    // =========================================
    // FLOWERS
    // =========================================

    drawFlower(x, y, index) {

        let colors = [

            [255, 190, 161],
            [255, 218, 133],
            [208, 179, 238],
            [255, 229, 196]

        ];

        let c = colors[index];


        stroke(48, 110, 67);

        strokeWeight(2);

        line(
            x,
            y,
            x,
            y + 18
        );

        noStroke();


        fill(c[0], c[1], c[2]);

        for (let i = 0; i < 5; i++) {

            let angle =
                TWO_PI * i / 5;

            ellipse(
                x + cos(angle) * 7,
                y + sin(angle) * 7,
                10,
                10
            );

        }


        fill(255, 223, 114);

        circle(
            x,
            y,
            6
        );

    }


    // =========================================
    // DRIVEWAY
    // =========================================

    drawDriveway() {

        noStroke();


        fill(58, 61, 65);

        beginShape();

        vertex(width * 0.39, height * 0.65);

        vertex(width * 0.61, height * 0.65);

        vertex(width * 0.92, height);

        vertex(width * 0.08, height);

        endShape(CLOSE);


        // Driveway lights

        for (let i = 0; i < 4; i++) {

            let x = width * (
                0.17 + i * 0.22
            );

            fill(255, 212, 145, 80);

            circle(
                x,
                height * 0.89,
                20
            );

            fill(255, 219, 158);

            circle(
                x,
                height * 0.89,
                5
            );

        }

    }


    // =========================================
    // CARS
    // =========================================

    drawCars() {

        let cars = [

            {
                id: 1,
                x: width * 0.23,
                y: height * 0.87,
                color: [165, 184, 195]
            },

            {
                id: 2,
                x: width * 0.50,
                y: height * 0.91,
                color: [56, 109, 155]
            },

            {
                id: 3,
                x: width * 0.77,
                y: height * 0.87,
                color: [179, 88, 72]
            }

        ];


        for (let car of cars) {

            this.drawCar(
                car.x,
                car.y,
                car.color,
                car.id
            );

        }


        // Cars hitbox

        this.hitboxes.push({

            type: "cars",

            x: width * 0.50,

            y: height * 0.89,

            w: width * 0.88,

            h: height * 0.18

        });

    }


    // =========================================
    // SINGLE CAR
    // =========================================

    drawCar(x, y, carColor, id) {

        let carW = width * 0.16;

        let carH = height * 0.09;


        push();

        translate(x, y);


        // Shadow

        noStroke();

        fill(0, 0, 0, 95);

        ellipse(
            0,
            carH * 0.50,
            carW * 1.15,
            carH * 0.38
        );


        // Wheels

        fill(17, 20, 25);

        rect(
            -carW * 0.38,
            carH * 0.18,
            carW * 0.18,
            carH * 0.36,
            4
        );

        rect(
            carW * 0.20,
            carH * 0.18,
            carW * 0.18,
            carH * 0.36,
            4
        );


        // Body

        fill(
            carColor[0],
            carColor[1],
            carColor[2]
        );

        rect(
            -carW / 2,
            -carH * 0.10,
            carW,
            carH * 0.55,
            10
        );


        // Roof

        fill(
            carColor[0] + 15,
            carColor[1] + 15,
            carColor[2] + 15
        );

        quad(
            -carW * 0.32,
            -carH * 0.10,

            -carW * 0.19,
            -carH * 0.67,

            carW * 0.19,
            -carH * 0.67,

            carW * 0.32,
            -carH * 0.10
        );


        // Windows

        fill(34, 61, 77);

        quad(
            -carW * 0.26,
            -carH * 0.17,

            -carW * 0.15,
            -carH * 0.57,

            -carW * 0.02,
            -carH * 0.57,

            -carW * 0.02,
            -carH * 0.17
        );

        quad(
            carW * 0.03,
            -carH * 0.17,

            carW * 0.03,
            -carH * 0.57,

            carW * 0.15,
            -carH * 0.57,

            carW * 0.26,
            -carH * 0.17
        );


        // Headlights

        fill(255, 220, 152);

        rect(
            -carW * 0.48,
            carH * 0.02,
            carW * 0.09,
            carH * 0.13,
            3
        );

        rect(
            carW * 0.39,
            carH * 0.02,
            carW * 0.09,
            carH * 0.13,
            3
        );


        // Label

        fill(255);

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.012, 8, 10)
        );

        text(
            "CAR " + id,
            0,
            carH * 0.78
        );


        pop();

    }


    // =========================================
    // LUGGAGE
    // =========================================

    drawLuggage() {

        let items = [

            {
                x: width * 0.12,
                y: height * 0.91,
                color: [119, 84, 130]
            },

            {
                x: width * 0.88,
                y: height * 0.91,
                color: [65, 122, 142]
            }

        ];


        for (let item of items) {

            this.drawSuitcase(
                item.x,
                item.y,
                item.color
            );

        }


        this.hitboxes.push({

            type: "luggage",

            x: width * 0.12,

            y: height * 0.91,

            w: width * 0.16,

            h: height * 0.12

        });

        this.hitboxes.push({

            type: "luggage",

            x: width * 0.88,

            y: height * 0.91,

            w: width * 0.16,

            h: height * 0.12

        });

    }


    // =========================================
    // SUITCASE
    // =========================================

    drawSuitcase(x, y, suitcaseColor) {

        push();

        translate(x, y);


        // Handle

        noFill();

        stroke(34, 37, 45);

        strokeWeight(3);

        arc(
            0,
            -15,
            16,
            18,
            PI,
            TWO_PI
        );


        // Body

        noStroke();

        fill(
            suitcaseColor[0],
            suitcaseColor[1],
            suitcaseColor[2]
        );

        rect(
            -15,
            -10,
            30,
            34,
            4
        );


        // Center stripe

        fill(255, 255, 255, 40);

        rect(
            -3,
            -9,
            6,
            32,
            2
        );


        // Wheels

        fill(25, 26, 30);

        circle(
            -9,
            25,
            5
        );

        circle(
            9,
            25,
            5
        );


        pop();

    }


    // =========================================
    // INFORMATION
    // =========================================

    drawInformation() {

        noStroke();

        textAlign(CENTER, CENTER);


        fill(255, 224, 184);

        textSize(
            constrain(width * 0.027, 13, 19)
        );

        text(
            "WE HAVE ARRIVED",
            width / 2,
            height * 0.07
        );


        fill(255);

        textSize(
            constrain(width * 0.019, 10, 14)
        );

        text(
            this.message,
            width / 2,
            height * 0.965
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


        let cardW = width * 0.72;

        let cardH = height * 0.19;

        let cardX = (width - cardW) / 2;

        let cardY = height * 0.08;


        // Background

        noStroke();

        fill(14, 25, 37, 238);

        rect(
            cardX,
            cardY,
            cardW,
            cardH,
            14
        );


        // Accent

        fill(237, 191, 130);

        rect(
            cardX + 12,
            cardY + 12,
            4,
            cardH - 24,
            3
        );


        // Title

        textAlign(LEFT, CENTER);

        fill(255, 223, 175);

        textSize(
            constrain(width * 0.021, 11, 16)
        );

        text(
            memory.title,
            cardX + 28,
            cardY + cardH * 0.25
        );


        // Description

        fill(248);

        textSize(
            constrain(width * 0.017, 10, 13)
        );

        text(
            memory.description,
            cardX + 28,
            cardY + cardH * 0.50
        );


        // Detail

        fill(191, 202, 210);

        textSize(
            constrain(width * 0.015, 9, 12)
        );

        text(
            memory.detail,
            cardX + 28,
            cardY + cardH * 0.76,
            cardW - 50,
            32
        );


        // Close button

        fill(238, 196, 133);

        circle(
            cardX + cardW - 17,
            cardY + 17,
            19
        );

        fill(40);

        textAlign(CENTER, CENTER);

        textSize(13);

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

        // Close memory card

        if (this.selectedObject !== null) {

            let cardW = width * 0.72;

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

                this.selectedObject = null;

                return;

            }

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

                if (item.type === "door") {

                    this.doorOpen = !this.doorOpen;

                    this.message = this.doorOpen
                        ? "WELCOME INSIDE!"
                        : "THE VILLA DOOR IS CLOSED";

                    return;

                }


                if (item.type === "villa") {

                    this.selectedObject = "villa";

                    return;

                }


                if (item.type === "cars") {

                    this.selectedObject = "cars";

                    return;

                }


                if (item.type === "luggage") {

                    this.selectedObject = "luggage";

                    return;

                }


                if (item.type === "garden") {

                    this.selectedObject = "garden";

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
