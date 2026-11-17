
class RoadTripScene {

    constructor() {

        // =====================================
        // SCENE INFORMATION
        // =====================================

        this.month = "NOVEMBER 2026";
        this.title = "THE ROAD TO BOGOR";
        this.subtitle = "Three cars. One journey. Countless memories.";
        this.buttonText = "CONTINUE";


        // =====================================
        // ANIMATION
        // =====================================

        this.time = 0;
        this.roadOffset = 0;

        this.selectedCar = null;
        this.carHitboxes = [];

        this.message = "CLICK THE CAR YOU RODE IN";


        // =====================================
        // ENVIRONMENT
        // =====================================

        this.horizon = 0;

        this.skyTop = null;
        this.skyBottom = null;

    }


    // =========================================
    // ENTER SCENE
    // =========================================

    enter() {

        this.time = 0;
        this.roadOffset = 0;

        this.selectedCar = null;

        this.carHitboxes = [];

        this.message = "CLICK THE CAR YOU RODE IN";

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.012;

        this.roadOffset += 2.5;

        if (this.roadOffset > 100) {

            this.roadOffset = 0;

        }

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.carHitboxes = [];

        this.horizon = height * 0.40;


        // =====================================
        // BACKGROUND
        // =====================================

        this.drawSky();

        this.drawSun();

        this.drawMountains();

        this.drawLandscape();

        this.drawRoad();

        this.drawRoadLines();

        this.drawTrees();


        // =====================================
        // THREE CARS
        // =====================================

        this.drawConvoy();


        // =====================================
        // INFORMATION
        // =====================================

        this.drawInformation();

    }


    // =========================================
    // SKY
    // =========================================

    drawSky() {

        let topColor = color(10, 23, 48);
        let bottomColor = color(89, 132, 164);

        noStroke();

        for (let i = 0; i < height * 0.65; i += 2) {

            let amount = map(
                i,
                0,
                height * 0.65,
                0,
                1
            );

            let skyColor = lerpColor(
                topColor,
                bottomColor,
                amount
            );

            fill(skyColor);

            rect(
                0,
                i,
                width,
                3
            );

        }

    }


    // =========================================
    // SUN
    // =========================================

    drawSun() {

        let sunX = width * 0.78;
        let sunY = height * 0.19;

        let pulse = sin(this.time * 2) * 4;

        noStroke();

        // Outer glow

        for (let i = 5; i >= 1; i--) {

            fill(
                255,
                208,
                140,
                10
            );

            circle(
                sunX,
                sunY,
                55 + i * 18 + pulse
            );

        }

        // Sun

        fill(255, 218, 163);

        circle(
            sunX,
            sunY,
            44 + pulse
        );

    }


    // =========================================
    // MOUNTAINS
    // =========================================

    drawMountains() {

        noStroke();

        // Background mountain

        fill(55, 91, 111);

        beginShape();

        vertex(0, this.horizon);

        vertex(width * 0.13, height * 0.20);
        vertex(width * 0.28, height * 0.35);
        vertex(width * 0.43, height * 0.18);
        vertex(width * 0.60, height * 0.36);
        vertex(width * 0.76, height * 0.22);
        vertex(width, height * 0.39);

        vertex(width, this.horizon + 40);

        vertex(0, this.horizon + 40);

        endShape(CLOSE);


        // Foreground mountain

        fill(38, 75, 83);

        beginShape();

        vertex(0, this.horizon + 25);

        vertex(width * 0.20, height * 0.31);
        vertex(width * 0.36, height * 0.42);
        vertex(width * 0.58, height * 0.30);
        vertex(width * 0.80, height * 0.43);
        vertex(width, height * 0.32);

        vertex(width, this.horizon + 70);

        vertex(0, this.horizon + 70);

        endShape(CLOSE);

    }


    // =========================================
    // LANDSCAPE
    // =========================================

    drawLandscape() {

        noStroke();

        fill(30, 76, 65);

        rect(
            0,
            this.horizon,
            width,
            height - this.horizon
        );

        fill(39, 99, 76);

        beginShape();

        vertex(0, this.horizon + 35);

        vertex(width * 0.18, this.horizon + 10);
        vertex(width * 0.40, this.horizon + 45);
        vertex(width * 0.68, this.horizon + 15);
        vertex(width, this.horizon + 40);

        vertex(width, height);

        vertex(0, height);

        endShape(CLOSE);

    }


    // =========================================
    // ROAD
    // =========================================

    drawRoad() {

        noStroke();

        fill(38, 43, 51);

        beginShape();

        vertex(width * 0.46, this.horizon);
        vertex(width * 0.54, this.horizon);

        vertex(width * 0.98, height);
        vertex(width * 0.02, height);

        endShape(CLOSE);


        // Road edges

        stroke(215, 210, 183, 180);

        strokeWeight(3);

        line(
            width * 0.46,
            this.horizon,
            width * 0.02,
            height
        );

        line(
            width * 0.54,
            this.horizon,
            width * 0.98,
            height
        );

        noStroke();

    }


    // =========================================
    // ROAD LINES
    // =========================================

    drawRoadLines() {

        let spacing = 85;

        for (let i = -1; i < 12; i++) {

            let position =
                (i * spacing + this.roadOffset) % 850;

            let normalized = position / 850;

            let y = lerp(
                this.horizon,
                height + 50,
                normalized
            );

            if (y < this.horizon || y > height) {

                continue;

            }

            let roadWidth = map(
                y,
                this.horizon,
                height,
                width * 0.08,
                width * 0.46
            );

            let lineWidth = map(
                y,
                this.horizon,
                height,
                2,
                12
            );

            let lineHeight = map(
                y,
                this.horizon,
                height,
                5,
                38
            );

            noStroke();

            fill(235, 226, 185, 220);

            rect(
                width / 2 - lineWidth / 2,
                y,
                lineWidth,
                lineHeight
            );

        }

    }


    // =========================================
    // TREES
    // =========================================

    drawTrees() {

        let treePositions = [
            0.04, 0.12, 0.22, 0.31,
            0.68, 0.78, 0.88, 0.96
        ];

        for (let i = 0; i < treePositions.length; i++) {

            let x = width * treePositions[i];

            let depth = (i % 4) / 4;

            let y = this.horizon + 10 + depth * 75;

            let size = map(
                y,
                this.horizon,
                this.horizon + 90,
                15,
                65
            );

            this.drawTree(
                x,
                y,
                size
            );

        }

    }


    drawTree(x, y, size) {

        noStroke();

        // Trunk

        fill(62, 49, 39);

        rect(
            x - size * 0.07,
            y,
            size * 0.14,
            size * 0.55
        );


        // Leaves

        fill(17, 65, 51);

        triangle(
            x,
            y - size,
            x - size * 0.42,
            y + size * 0.15,
            x + size * 0.42,
            y + size * 0.15
        );

        fill(28, 87, 63);

        triangle(
            x,
            y - size * 0.55,
            x - size * 0.34,
            y + size * 0.30,
            x + size * 0.34,
            y + size * 0.30
        );

    }


    // =========================================
    // THREE-CAR CONVOY
    // =========================================

    drawConvoy() {

        let carData = [

            {
                id: 1,
                depth: 0.30,
                lane: -0.45,
                color: [183, 195, 204]
            },

            {
                id: 2,
                depth: 0.48,
                lane: 0.45,
                color: [55, 111, 158]
            },

            {
                id: 3,
                depth: 0.67,
                lane: -0.30,
                color: [185, 83, 65]
            }

        ];


        for (let car of carData) {

            let y = lerp(
                this.horizon + 40,
                height * 0.91,
                car.depth
            );

            let roadHalf = map(
                y,
                this.horizon,
                height,
                width * 0.08,
                width * 0.46
            );

            let x =
                width / 2 +
                roadHalf * car.lane;


            let scale = map(
                y,
                this.horizon,
                height,
                0.35,
                1.15
            );


            this.drawCar(
                x,
                y,
                scale,
                car
            );

        }

    }


    // =========================================
    // DRAW CAR
    // =========================================

    drawCar(x, y, scale, car) {

        let carWidth = 90 * scale;
        let carHeight = 43 * scale;

        let isSelected =
            this.selectedCar === car.id;


        push();

        translate(x, y);

        // Shadow

        noStroke();

        fill(0, 0, 0, 90);

        ellipse(
            0,
            carHeight * 0.52,
            carWidth * 1.15,
            carHeight * 0.42
        );


        // Wheels

        fill(17, 20, 25);

        rect(
            -carWidth * 0.40,
            carHeight * 0.22,
            carWidth * 0.17,
            carHeight * 0.40,
            4
        );

        rect(
            carWidth * 0.23,
            carHeight * 0.22,
            carWidth * 0.17,
            carHeight * 0.40,
            4
        );


        // Main body

        fill(
            car.color[0],
            car.color[1],
            car.color[2]
        );

        rect(
            -carWidth / 2,
            -carHeight * 0.12,
            carWidth,
            carHeight * 0.52,
            10 * scale
        );


        // Roof

        fill(
            car.color[0] + 15,
            car.color[1] + 15,
            car.color[2] + 15
        );

        beginShape();

        vertex(-carWidth * 0.30, -carHeight * 0.12);

        vertex(-carWidth * 0.19, -carHeight * 0.70);

        vertex(carWidth * 0.19, -carHeight * 0.70);

        vertex(carWidth * 0.32, -carHeight * 0.12);

        endShape(CLOSE);


        // Windows

        fill(37, 66, 83);

        quad(
            -carWidth * 0.25,
            -carHeight * 0.17,

            -carWidth * 0.16,
            -carHeight * 0.60,

            -carWidth * 0.02,
            -carHeight * 0.60,

            -carWidth * 0.02,
            -carHeight * 0.17
        );

        quad(
            carWidth * 0.03,
            -carHeight * 0.17,

            carWidth * 0.03,
            -carHeight * 0.60,

            carWidth * 0.15,
            -carHeight * 0.60,

            carWidth * 0.25,
            -carHeight * 0.17
        );


        // Headlights

        fill(255, 231, 168);

        rect(
            -carWidth * 0.45,
            carHeight * 0.01,
            carWidth * 0.09,
            carHeight * 0.13,
            3
        );

        rect(
            carWidth * 0.36,
            carHeight * 0.01,
            carWidth * 0.09,
            carHeight * 0.13,
            3
        );


        // Selection highlight

        if (isSelected) {

            noFill();

            stroke(255, 222, 135);

            strokeWeight(3 * scale);

            rect(
                -carWidth * 0.56,
                -carHeight * 0.80,
                carWidth * 1.12,
                carHeight * 1.48,
                12 * scale
            );

            noStroke();

        }


        pop();


        // Save hitbox

        this.carHitboxes.push({

            id: car.id,

            x: x,
            y: y,

            w: carWidth * 1.25,
            h: carHeight * 1.8

        });


        // Car label

        fill(255);

        noStroke();

        textAlign(CENTER, CENTER);

        textSize(11 * scale);

        text(
            "CAR " + String(car.id).padStart(2, "0"),
            x,
            y + carHeight * 0.85
        );

    }


    // =========================================
    // INFORMATION
    // =========================================

    drawInformation() {

        // Top small label

        fill(255, 230);

        noStroke();

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.025, 11, 16)
        );

        text(
            "BEKASI  →  BOGOR",
            width / 2,
            height * 0.07
        );


        // Main message

        fill(255);

        textSize(
            constrain(width * 0.035, 14, 21)
        );

        text(
            this.message,
            width / 2,
            height * 0.94
        );


        // Selected car information

        if (this.selectedCar !== null) {

            fill(255, 221, 145);

            textSize(
                constrain(width * 0.025, 11, 15)
            );

            text(
                "ME IS RIDING IN CAR " +
                String(this.selectedCar).padStart(2, "0"),

                width / 2,
                height * 0.975
            );

        }

    }


    // =========================================
    // MOUSE PRESSED
    // =========================================

    mousePressed() {

        for (let car of this.carHitboxes) {

            let insideX =
                mouseX >= car.x - car.w / 2 &&
                mouseX <= car.x + car.w / 2;

            let insideY =
                mouseY >= car.y - car.h / 2 &&
                mouseY <= car.y + car.h / 2;


            if (insideX && insideY) {

                this.selectedCar = car.id;

                this.message =
                    "THE JOURNEY STARTS TOGETHER";

                break;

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

        this.carHitboxes = [];

    }

}
