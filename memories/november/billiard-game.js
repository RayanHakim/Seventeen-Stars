
class BilliardGameScene {

    constructor() {

        this.month = "NOVEMBER 2026";
        this.title = "A GAME OF BILLIARDS";
        this.subtitle = "AR and FA enjoying a little competition.";
        this.buttonText = "CONTINUE";

        this.time = 0;

        this.hitboxes = [];
        this.selectedObject = null;

        this.balls = [];

        this.shotCount = 0;
        this.lastPlayer = "AR";

        this.memories = {

            table: {
                title: "THE BILLIARD TABLE",
                description: "A green table in the villa became the center of attention.",
                detail: "A simple game gave AR and FA something fun to do together."
            },

            ar: {
                title: "AR'S TURN",
                description: "AR takes a turn with the billiard cue.",
                detail: "Every shot brings a little excitement to the game."
            },

            fa: {
                title: "FA'S TURN",
                description: "FA joins the friendly competition.",
                detail: "The game continues with both players taking their turns."
            },

            game: {
                title: "FRIENDLY COMPETITION",
                description: "AR and FA spend some time playing billiards.",
                detail: "Not every memorable moment needs a big event. Sometimes it is just a game at the villa."
            }

        };

        this.message = "AR AND FA ARE PLAYING BILLIARDS";

        this.initBalls();

    }


    // =========================================
    // INITIALIZE BALLS
    // =========================================

    initBalls() {

        this.balls = [

            { x: -35, y: -15, color: [245, 245, 235], number: 0 },
            { x: 20, y: -12, color: [230, 65, 55], number: 1 },
            { x: 35, y: 8, color: [235, 190, 40], number: 2 },
            { x: 20, y: 28, color: [50, 100, 210], number: 3 },
            { x: 0, y: 8, color: [220, 90, 180], number: 4 },
            { x: -20, y: 20, color: [45, 170, 100], number: 5 },
            { x: -10, y: -25, color: [235, 130, 35], number: 6 }

        ];

    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.time = 0;

        this.hitboxes = [];
        this.selectedObject = null;

        this.shotCount = 0;
        this.lastPlayer = "AR";

        this.initBalls();

        this.message = "AR AND FA ARE PLAYING BILLIARDS";

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.025;

        for (let ball of this.balls) {

            if (ball.vx !== undefined) {

                ball.x += ball.vx;
                ball.y += ball.vy;

                ball.vx *= 0.96;
                ball.vy *= 0.96;

                if (abs(ball.vx) < 0.05) {
                    ball.vx = 0;
                }

                if (abs(ball.vy) < 0.05) {
                    ball.vy = 0;
                }

            }

        }

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.hitboxes = [];

        this.drawBackground();
        this.drawWall();
        this.drawCeilingLights();
        this.drawFloor();
        this.drawTable();
        this.drawPockets();
        this.drawBalls();
        this.drawCue();
        this.drawPlayers();
        this.drawInformation();
        this.drawMemoryCard();

    }


    // =========================================
    // BACKGROUND
    // =========================================

    drawBackground() {

        background(29, 32, 42);

        noStroke();

        // Wall

        fill(65, 53, 48);

        rect(
            0,
            0,
            width,
            height * 0.67
        );

        // Floor

        fill(70, 49, 38);

        rect(
            0,
            height * 0.67,
            width,
            height * 0.33
        );

    }


    // =========================================
    // WALL
    // =========================================

    drawWall() {

        // Wall panels

        stroke(87, 70, 60);
        strokeWeight(3);

        for (let i = 0; i < 7; i++) {

            let x = width * i / 6;

            line(
                x,
                height * 0.10,
                x,
                height * 0.64
            );

        }

        noStroke();


        // Wall decoration

        fill(105, 76, 53);

        rect(
            width * 0.08,
            height * 0.19,
            width * 0.16,
            height * 0.21,
            5
        );

        fill(35, 62, 55);

        rect(
            width * 0.095,
            height * 0.21,
            width * 0.13,
            height * 0.17
        );


        // Small wall clock

        fill(230, 215, 184);

        circle(
            width * 0.85,
            height * 0.22,
            43
        );

        stroke(65, 55, 45);
        strokeWeight(2);

        line(
            width * 0.85,
            height * 0.22,
            width * 0.85,
            height * 0.10 + 30
        );

        line(
            width * 0.85,
            height * 0.22,
            width * 0.88,
            height * 0.22
        );

        noStroke();

    }


    // =========================================
    // CEILING LIGHTS
    // =========================================

    drawCeilingLights() {

        for (let i = 0; i < 3; i++) {

            let x = width * (0.25 + i * 0.25);

            fill(255, 207, 130, 45);

            circle(
                x,
                height * 0.15,
                85
            );

            fill(255, 221, 160);

            ellipse(
                x,
                height * 0.15,
                35,
                12
            );

        }

    }


    // =========================================
    // FLOOR
    // =========================================

    drawFloor() {

        stroke(103, 75, 56);
        strokeWeight(2);

        for (let i = 0; i < 5; i++) {

            let y = height * (0.73 + i * 0.065);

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
    // TABLE
    // =========================================

    drawTable() {

        let x = width * 0.50;
        let y = height * 0.53;

        let w = width * 0.65;
        let h = height * 0.34;


        // Table shadow

        fill(0, 0, 0, 90);

        rect(
            x - w / 2 + 10,
            y - h / 2 + 15,
            w,
            h,
            12
        );


        // Table legs

        fill(76, 48, 32);

        rect(
            x - w * 0.39,
            y + h * 0.30,
            22,
            height * 0.22
        );

        rect(
            x + w * 0.35,
            y + h * 0.30,
            22,
            height * 0.22
        );


        // Wooden border

        fill(118, 74, 45);

        rect(
            x - w / 2,
            y - h / 2,
            w,
            h,
            12
        );


        // Green playing surface

        fill(36, 111, 75);

        rect(
            x - w / 2 + 18,
            y - h / 2 + 15,
            w - 36,
            h - 30,
            5
        );


        // Table edge details

        stroke(173, 126, 74);
        strokeWeight(3);

        noFill();

        rect(
            x - w / 2 + 7,
            y - h / 2 + 7,
            w - 14,
            h - 14,
            9
        );

        noStroke();


        this.hitboxes.push({

            type: "table",

            x: x,

            y: y,

            w: w,

            h: h

        });

    }


    // =========================================
    // POCKETS
    // =========================================

    drawPockets() {

        let x = width * 0.50;
        let y = height * 0.53;

        let w = width * 0.65;
        let h = height * 0.34;

        let pocketPositions = [

            [x - w / 2 + 22, y - h / 2 + 19],
            [x, y - h / 2 + 19],
            [x + w / 2 - 22, y - h / 2 + 19],
            [x - w / 2 + 22, y + h / 2 - 19],
            [x, y + h / 2 - 19],
            [x + w / 2 - 22, y + h / 2 - 19]

        ];


        for (let p of pocketPositions) {

            fill(20, 24, 24);

            circle(
                p[0],
                p[1],
                22
            );

        }

    }


    // =========================================
    // BALLS
    // =========================================

    drawBalls() {

        let centerX = width * 0.50;
        let centerY = height * 0.53;

        for (let ball of this.balls) {

            let x = centerX + ball.x;
            let y = centerY + ball.y;

            // Ball shadow

            fill(0, 0, 0, 60);

            ellipse(
                x + 2,
                y + 4,
                19,
                12
            );


            // Ball

            fill(
                ball.color[0],
                ball.color[1],
                ball.color[2]
            );

            circle(
                x,
                y,
                18
            );


            // Highlight

            fill(255, 255, 255, 130);

            circle(
                x - 4,
                y - 5,
                5
            );


            // Number

            if (ball.number > 0) {

                fill(255);

                circle(
                    x,
                    y,
                    8
                );

                fill(25);

                textAlign(CENTER, CENTER);

                textSize(6);

                text(
                    ball.number,
                    x,
                    y
                );

            }

        }

    }


    // =========================================
    // CUE
    // =========================================

    drawCue() {

        let x = width * 0.50;
        let y = height * 0.53;

        push();

        translate(x, y);

        rotate(
            -0.25 + sin(this.time * 1.5) * 0.015
        );

        stroke(183, 133, 79);
        strokeWeight(5);

        line(
            -125,
            65,
            -35,
            18
        );

        stroke(235, 225, 205);
        strokeWeight(3);

        line(
            -35,
            18,
            -25,
            13
        );

        pop();

    }


    // =========================================
    // PLAYERS
    // =========================================

    drawPlayers() {

        this.drawCharacter(
            width * 0.17,
            height * 0.70,
            "AR",
            [77, 132, 164]
        );

        this.drawCharacter(
            width * 0.83,
            height * 0.70,
            "FA",
            [171, 108, 78]
        );

    }


    // =========================================
    // CHARACTER
    // =========================================

    drawCharacter(x, y, name, color) {

        let bob = sin(this.time * 2 + x) * 2;

        push();

        translate(x, y + bob);


        // Legs

        fill(43, 47, 53);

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

        fill(30, 31, 34);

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

        fill(198, 151, 116);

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

        fill(198, 151, 116);

        circle(
            0,
            -29,
            39
        );


        // Hair

        fill(43, 34, 29);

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

        fill(255, 235, 208);

        textAlign(CENTER, CENTER);

        textSize(12);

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

        fill(255, 222, 177);

        textSize(
            constrain(width * 0.029, 15, 22)
        );

        text(
            "BILLIARD TIME",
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


        fill(222, 216, 199);

        textSize(11);

        text(
            "SHOTS: " + this.shotCount,
            width / 2,
            height * 0.91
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

        fill(18, 29, 32, 245);

        rect(
            cardX,
            cardY,
            cardW,
            cardH,
            14
        );


        fill(91, 172, 123);

        rect(
            cardX + 12,
            cardY + 12,
            4,
            cardH - 24,
            3
        );


        textAlign(LEFT, CENTER);

        fill(190, 236, 198);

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


        fill(196, 211, 201);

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


        fill(190, 236, 198);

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


        // Click AR

        if (
            dist(
                mouseX,
                mouseY,
                width * 0.17,
                height * 0.70
            ) < 45
        ) {

            this.selectedObject = "ar";

            this.lastPlayer = "AR";

            this.message = "AR TAKES A SHOT";

            return;

        }


        // Click FA

        if (
            dist(
                mouseX,
                mouseY,
                width * 0.83,
                height * 0.70
            ) < 45
        ) {

            this.selectedObject = "fa";

            this.lastPlayer = "FA";

            this.message = "FA TAKES A SHOT";

            return;

        }


        // Click table

        let tableX = width * 0.50;
        let tableY = height * 0.53;

        if (
            mouseX > tableX - width * 0.34 &&
            mouseX < tableX + width * 0.34 &&
            mouseY > tableY - height * 0.18 &&
            mouseY < tableY + height * 0.18
        ) {

            this.selectedObject = "game";

            this.shotCount++;

            this.message = "ANOTHER SHOT!";

            // Move the balls slightly

            for (let ball of this.balls) {

                ball.vx = random(-2.5, 2.5);

                ball.vy = random(-2.5, 2.5);

            }

            return;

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
