class MysteryBoxScene {

    constructor() {

        this.month = "NOVEMBER 2026";
        this.title = "THE MYSTERY BOX GAME";
        this.subtitle = "A game created by ME, enjoyed by everyone.";
        this.buttonText = "CONTINUE";

        this.time = 0;

        this.hitboxes = [];
        this.selectedBox = -1;

        this.openedBoxes = [];

        this.totalBoxes = 6;

        this.gameStarted = false;

        this.message = "CHOOSE A MYSTERY BOX";

        this.boxes = [

            {
                title: "A SURPRISE",
                description: "Something unexpected appeared.",
                detail: "The fun of Mystery Box was never knowing what would come next.",
                color: [211, 153, 77],
                symbol: "?"
            },

            {
                title: "A CHALLENGE",
                description: "A little challenge for the player.",
                detail: "Everyone waited to see how the chosen player would react.",
                color: [91, 151, 122],
                symbol: "!"
            },

            {
                title: "A FUN MOMENT",
                description: "A moment that made everyone smile.",
                detail: "The reactions were part of what made the game memorable.",
                color: [112, 126, 190],
                symbol: "*"
            },

            {
                title: "A TWIST",
                description: "The game had an unexpected turn.",
                detail: "Every box brought a different possibility.",
                color: [174, 103, 130],
                symbol: "?"
            },

            {
                title: "A GROUP MOMENT",
                description: "Everyone became part of the game.",
                detail: "It was not only about winning. It was about enjoying the time together.",
                color: [184, 145, 83],
                symbol: "+"
            },

            {
                title: "THE LAST BOX",
                description: "The final mystery of the game.",
                detail: "One more surprise to complete the Mystery Box experience.",
                color: [117, 104, 160],
                symbol: "★"
            }

        ];

        this.memories = {

            game: {
                title: "MYSTERY BOX",
                description: "A game prepared by ME for the group.",
                detail: "The villa became a little game room as everyone gathered to play."
            },

            host: {
                title: "THE GAME CREATOR",
                description: "ME prepared the Mystery Box game.",
                detail: "Creating a game was one way to bring everyone together and make the trip more memorable."
            }

        };

        this.stars = [];

        for (let i = 0; i < 35; i++) {

            this.stars.push({

                x: random(width),
                y: random(height),
                size: random(1, 3),
                phase: random(TWO_PI)

            });

        }

    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.time = 0;

        this.hitboxes = [];

        this.selectedBox = -1;

        this.openedBoxes = [];

        this.gameStarted = false;

        this.message = "CHOOSE A MYSTERY BOX";

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.025;

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.hitboxes = [];

        this.drawBackground();
        this.drawStars();
        this.drawRoom();
        this.drawDecorations();
        this.drawTitle();
        this.drawParticipants();
        this.drawMysteryBoxes();
        this.drawProgress();
        this.drawInformation();
        this.drawMemoryCard();

    }


    // =========================================
    // BACKGROUND
    // =========================================

    drawBackground() {

        background(20, 22, 43);

        noStroke();

        // Dark room

        fill(28, 29, 54);

        rect(
            0,
            0,
            width,
            height * 0.72
        );

        // Floor

        fill(49, 38, 54);

        rect(
            0,
            height * 0.72,
            width,
            height * 0.28
        );

        // Center spotlight

        fill(129, 105, 182, 25);

        ellipse(
            width * 0.50,
            height * 0.43,
            width * 0.75,
            height * 0.70
        );

    }


    // =========================================
    // STARS
    // =========================================

    drawStars() {

        noStroke();

        for (let star of this.stars) {

            let brightness =
                130 + sin(this.time * 2 + star.phase) * 90;

            fill(
                230,
                220,
                255,
                brightness
            );

            circle(
                star.x,
                star.y,
                star.size
            );

        }

    }


    // =========================================
    // ROOM
    // =========================================

    drawRoom() {

        // Side curtains

        fill(66, 44, 79);

        rect(
            0,
            0,
            width * 0.08,
            height * 0.72
        );

        rect(
            width * 0.92,
            0,
            width * 0.08,
            height * 0.72
        );

        // Curtain details

        stroke(105, 76, 113);
        strokeWeight(3);

        for (let i = 0; i < 5; i++) {

            let x = width * (0.015 + i * 0.015);

            line(
                x,
                0,
                x,
                height * 0.70
            );

            let rightX = width - x;

            line(
                rightX,
                0,
                rightX,
                height * 0.70
            );

        }

        noStroke();

        // Floor pattern

        stroke(79, 62, 84);
        strokeWeight(1);

        for (let i = 0; i < 6; i++) {

            let y = height * (0.76 + i * 0.045);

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
    // DECORATIONS
    // =========================================

    drawDecorations() {

        // Hanging bulbs

        for (let i = 0; i < 5; i++) {

            let x = width * (0.20 + i * 0.15);

            let y = height * 0.13 + sin(this.time + i) * 3;

            fill(255, 190, 112, 45);

            circle(
                x,
                y,
                45
            );

            fill(255, 218, 155);

            circle(
                x,
                y,
                9
            );

        }

        // Decorative stars

        fill(232, 198, 255);

        textAlign(CENTER, CENTER);

        textSize(25);

        text(
            "✦",
            width * 0.13,
            height * 0.29
        );

        text(
            "✧",
            width * 0.87,
            height * 0.35
        );

    }


    // =========================================
    // TITLE
    // =========================================

    drawTitle() {

        textAlign(CENTER, CENTER);

        fill(255, 218, 167);

        textSize(
            constrain(width * 0.035, 19, 28)
        );

        textStyle(BOLD);

        text(
            "MYSTERY BOX",
            width / 2,
            height * 0.075
        );

        textStyle(NORMAL);

        fill(211, 202, 229);

        textSize(
            constrain(width * 0.017, 10, 14)
        );

        text(
            "A GAME CREATED BY ME",
            width / 2,
            height * 0.12
        );

    }


    // =========================================
    // PARTICIPANTS
    // =========================================

    drawParticipants() {

        // Exactly 14 participants.
        // ME is the game creator, not included here.
        // NA and AJ are not included.

        let participants = [
            
            "ME",
            "SH",
            "KI",
            "BE",
            "PU",
            "GE",
            "SA",
            "AD",
            "AR",
            "EK",
            "FA",
            "HA",
            "ST",
            "ZA"        
        ];

        let startX = width * 0.15;

        let spacing =
            (width * 0.70) / (participants.length - 1);

        for (let i = 0; i < participants.length; i++) {

            let x = startX + i * spacing;

            let y = height * 0.27;

            let bob = sin(this.time * 2 + i) * 2;

            // Body

            fill(
                75 + (i * 13) % 100,
                95 + (i * 9) % 90,
                130 + (i * 7) % 90
            );

            noStroke();

            rect(
                x - 8,
                y + bob,
                16,
                28,
                5
            );

            // Head

            fill(205, 159, 124);

            circle(
                x,
                y - 8 + bob,
                18
            );

            // Name

            fill(255, 235, 215);

            textAlign(CENTER, CENTER);

            textSize(
                constrain(width * 0.012, 7, 10)
            );

            text(
                participants[i],
                x,
                y + 37
            );

        }

    }


    // =========================================
    // MYSTERY BOXES
    // =========================================

    drawMysteryBoxes() {

        let boxW = width * 0.115;
        let boxH = height * 0.18;

        let gap = width * 0.025;

        let totalW =
            this.totalBoxes * boxW +
            (this.totalBoxes - 1) * gap;

        let startX = (width - totalW) / 2;

        let y = height * 0.52;

        for (let i = 0; i < this.totalBoxes; i++) {

            let x = startX + i * (boxW + gap);

            let box = this.boxes[i];

            let isOpened =
                this.openedBoxes.includes(i);

            let isSelected =
                this.selectedBox === i;

            let pulse =
                sin(this.time * 3 + i) * 3;

            // Shadow

            noStroke();

            fill(0, 0, 0, 90);

            rect(
                x + 4,
                y + 8,
                boxW,
                boxH,
                8
            );

            // Glow

            if (!isOpened) {

                fill(
                    box.color[0],
                    box.color[1],
                    box.color[2],
                    30
                );

                rect(
                    x - 8 - pulse,
                    y - 8 - pulse,
                    boxW + 16 + pulse * 2,
                    boxH + 16 + pulse * 2,
                    12
                );

            }

            // Box body

            fill(
                box.color[0],
                box.color[1],
                box.color[2]
            );

            rect(
                x,
                y,
                boxW,
                boxH,
                8
            );

            // Box lid

            fill(
                min(box.color[0] + 35, 255),
                min(box.color[1] + 35, 255),
                min(box.color[2] + 35, 255)
            );

            rect(
                x - 4,
                y - 12,
                boxW + 8,
                20,
                5
            );

            // Ribbon

            fill(255, 218, 156);

            rect(
                x + boxW * 0.43,
                y - 12,
                boxW * 0.14,
                boxH + 12
            );

            // Symbol

            fill(255);

            textAlign(CENTER, CENTER);

            textSize(
                constrain(width * 0.045, 22, 34)
            );

            text(
                isOpened ? "✓" : box.symbol,
                x + boxW / 2,
                y + boxH * 0.53
            );

            // Box number

            fill(255, 245, 225);

            textSize(
                constrain(width * 0.016, 10, 13)
            );

            text(
                "BOX " + (i + 1),
                x + boxW / 2,
                y + boxH + 19
            );

            // Selected outline

            if (isSelected) {

                noFill();

                stroke(255, 235, 190);
                strokeWeight(3);

                rect(
                    x - 5,
                    y - 17,
                    boxW + 10,
                    boxH + 10,
                    10
                );

                noStroke();

            }

            // Save hitbox

            this.hitboxes.push({

                index: i,

                x: x + boxW / 2,

                y: y + boxH / 2,

                w: boxW + 12,

                h: boxH + 25

            });

        }

    }


    // =========================================
    // PROGRESS
    // =========================================

    drawProgress() {

        let completed = this.openedBoxes.length;

        let barW = width * 0.42;

        let x = (width - barW) / 2;

        let y = height * 0.83;

        // Background bar

        noStroke();

        fill(65, 59, 83);

        rect(
            x,
            y,
            barW,
            10,
            5
        );

        // Progress

        fill(221, 173, 116);

        if (completed > 0) {

            rect(
                x,
                y,
                barW * completed / this.totalBoxes,
                10,
                5
            );

        }

        fill(224, 214, 237);

        textAlign(CENTER, CENTER);

        textSize(11);

        text(
            completed + " / " + this.totalBoxes + " BOXES OPENED",
            width / 2,
            y + 25
        );

    }


    // =========================================
    // INFORMATION
    // =========================================

    drawInformation() {

        textAlign(CENTER, CENTER);

        noStroke();

        fill(255, 225, 185);

        textSize(
            constrain(width * 0.020, 11, 15)
        );

        text(
            this.message,
            width / 2,
            height * 0.92
        );

    }


    // =========================================
    // MEMORY CARD
    // =========================================

    drawMemoryCard() {

        if (this.selectedBox === -1) {

            return;

        }

        let box = this.boxes[this.selectedBox];

        if (!box) {

            return;

        }

        let cardW = width * 0.66;
        let cardH = height * 0.20;

        let cardX = (width - cardW) / 2;
        let cardY = height * 0.13;

        noStroke();

        fill(22, 25, 46, 245);

        rect(
            cardX,
            cardY,
            cardW,
            cardH,
            15
        );

        fill(
            box.color[0],
            box.color[1],
            box.color[2]
        );

        rect(
            cardX + 12,
            cardY + 12,
            5,
            cardH - 24,
            3
        );

        textAlign(LEFT, CENTER);

        fill(255, 224, 181);

        textSize(
            constrain(width * 0.023, 13, 18)
        );

        text(
            box.title,
            cardX + 30,
            cardY + cardH * 0.25
        );

        fill(255);

        textSize(
            constrain(width * 0.017, 10, 13)
        );

        text(
            box.description,
            cardX + 30,
            cardY + cardH * 0.49
        );

        fill(205, 206, 224);

        textSize(
            constrain(width * 0.015, 9, 12)
        );

        text(
            box.detail,
            cardX + 30,
            cardY + cardH * 0.75,
            cardW - 55,
            35
        );

        // Close button

        fill(255, 222, 177);

        circle(
            cardX + cardW - 19,
            cardY + 19,
            21
        );

        fill(35);

        textAlign(CENTER, CENTER);

        textSize(14);

        text(
            "×",
            cardX + cardW - 19,
            cardY + 19
        );

    }


    // =========================================
    // MOUSE PRESSED
    // =========================================

    mousePressed() {

        // Close selected box

        if (this.selectedBox !== -1) {

            this.selectedBox = -1;

            return;

        }

        // Click mystery boxes

        for (let item of this.hitboxes) {

            let insideX =
                mouseX >= item.x - item.w / 2 &&
                mouseX <= item.x + item.w / 2;

            let insideY =
                mouseY >= item.y - item.h / 2 &&
                mouseY <= item.y + item.h / 2;

            if (insideX && insideY) {

                this.selectedBox = item.index;

                if (
                    !this.openedBoxes.includes(item.index)
                ) {

                    this.openedBoxes.push(item.index);

                }

                let box = this.boxes[item.index];

                this.message =
                    "BOX " + (item.index + 1) + " HAS BEEN OPENED!";

                return;

            }

        }

        // Click the creator area

        if (
            dist(
                mouseX,
                mouseY,
                width * 0.50,
                height * 0.27
            ) < 60
        ) {

            this.selectedBox = -1;

            this.message = "ME CREATED THE MYSTERY BOX GAME";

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

        this.selectedBox = -1;

    }

}