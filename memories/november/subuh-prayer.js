
class SubuhPrayerScene {

    constructor() {

        this.month = "NOVEMBER 2026";
        this.title = "04:30 AM — SUBUH";
        this.subtitle = "A quiet morning before everyone wakes up.";

        this.time = 0;

        this.currentMessage = 0;

        this.messages = [

            "04:30 AM — ME WAKES UP.",

            "TIME TO PREPARE FOR SUBUH PRAYER.",

            "ME TRIES TO WAKE UP THE BOYS.",

            "AD AND ST ARE STILL ASLEEP.",

            "THE VILLA REMAINS QUIET."

        ];

        this.messageTimer = 0;

        this.messageInterval = 220;

        this.showClock = true;

        this.showInformation = false;

        this.hitboxes = [];

        this.characters = [

            {
                code: "ME",
                x: 0.25,
                y: 0.64,
                state: "awake",
                color: [105, 139, 177]
            },

            {
                code: "AD",
                x: 0.52,
                y: 0.66,
                state: "sleeping",
                color: [139, 104, 135]
            },

            {
                code: "ST",
                x: 0.70,
                y: 0.66,
                state: "sleeping",
                color: [111, 139, 115]
            }

        ];

        this.stars = [];

        for (let i = 0; i < 65; i++) {

            this.stars.push({

                x: random(width),
                y: random(height * 0.68),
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

        this.currentMessage = 0;

        this.messageTimer = 0;

        this.showInformation = false;

        this.hitboxes = [];

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.015;

        this.messageTimer++;


        if (
            this.messageTimer > this.messageInterval &&
            this.currentMessage < this.messages.length - 1
        ) {

            this.currentMessage++;

            this.messageTimer = 0;

        }

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.hitboxes = [];

        this.drawNightBackground();
        this.drawStars();
        this.drawMoon();
        this.drawVilla();
        this.drawGround();
        this.drawClock();
        this.drawRoom();
        this.drawCharacters();
        this.drawMessage();
        this.drawBottomText();
        this.drawInformation();

    }


    // =========================================
    // NIGHT BACKGROUND
    // =========================================

    drawNightBackground() {

        background(13, 19, 39);

        noStroke();

        // Distant horizon

        fill(34, 43, 70);

        rect(
            0,
            height * 0.56,
            width,
            height * 0.25
        );


        // Slight dawn glow

        fill(88, 76, 117, 28);

        ellipse(
            width * 0.55,
            height * 0.65,
            width * 0.85,
            height * 0.35
        );

    }


    // =========================================
    // STARS
    // =========================================

    drawStars() {

        noStroke();

        for (let star of this.stars) {

            let brightness =
                130 + sin(this.time * 2 + star.phase) * 100;

            fill(
                220,
                225,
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
    // MOON
    // =========================================

    drawMoon() {

        let moonX = width * 0.82;

        let moonY = height * 0.18;

        fill(235, 225, 190, 30);

        circle(
            moonX,
            moonY,
            75
        );

        fill(244, 235, 209);

        circle(
            moonX,
            moonY,
            40
        );

        fill(13, 19, 39);

        circle(
            moonX + 13,
            moonY - 8,
            38
        );

    }


    // =========================================
    // VILLA
    // =========================================

    drawVilla() {

        let villaX = width * 0.12;

        let villaY = height * 0.36;

        let villaW = width * 0.76;

        let villaH = height * 0.36;


        // Main building

        fill(52, 54, 75);

        rect(
            villaX,
            villaY,
            villaW,
            villaH,
            5
        );


        // Roof

        fill(38, 39, 59);

        triangle(
            villaX - 15,
            villaY,
            width / 2,
            villaY - height * 0.18,
            villaX + villaW + 15,
            villaY
        );


        // Windows

        for (let i = 0; i < 4; i++) {

            let x = villaX + villaW * (0.12 + i * 0.23);

            fill(255, 191, 112, 35);

            rect(
                x - 4,
                villaY + height * 0.09 - 4,
                width * 0.09 + 8,
                height * 0.14 + 8,
                4
            );

            fill(255, 195, 117);

            rect(
                x,
                villaY + height * 0.09,
                width * 0.09,
                height * 0.14,
                3
            );

            fill(88, 65, 57);

            rect(
                x + width * 0.043,
                villaY + height * 0.09,
                3,
                height * 0.14
            );

        }


        // Door

        fill(48, 43, 57);

        rect(
            width * 0.44,
            villaY + height * 0.18,
            width * 0.12,
            height * 0.18,
            4
        );


        // Door handle

        fill(217, 181, 111);

        circle(
            width * 0.535,
            villaY + height * 0.28,
            5
        );

    }


    // =========================================
    // GROUND
    // =========================================

    drawGround() {

        noStroke();

        fill(25, 34, 48);

        rect(
            0,
            height * 0.72,
            width,
            height * 0.28
        );


        // Ground lines

        stroke(56, 66, 81);
        strokeWeight(1);

        for (let i = 0; i < 5; i++) {

            let y = height * (0.77 + i * 0.05);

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
    // DIGITAL CLOCK
    // =========================================

    drawClock() {

        let clockW = width * 0.23;

        let clockH = height * 0.11;

        let x = (width - clockW) / 2;

        let y = height * 0.045;


        // Clock body

        noStroke();

        fill(22, 26, 43);

        rect(
            x,
            y,
            clockW,
            clockH,
            9
        );


        // Clock screen

        fill(15, 21, 31);

        rect(
            x + 8,
            y + 7,
            clockW - 16,
            clockH - 14,
            5
        );


        // Time

        fill(255, 172, 117);

        textAlign(CENTER, CENTER);

        textStyle(BOLD);

        textSize(
            constrain(width * 0.045, 22, 35)
        );

        text(
            "04:30",
            width / 2,
            y + clockH * 0.43
        );


        textStyle(NORMAL);

        fill(194, 195, 213);

        textSize(
            constrain(width * 0.012, 8, 10)
        );

        text(
            "AM",
            width / 2,
            y + clockH * 0.78
        );

    }


    // =========================================
    // ROOM
    // =========================================

    drawRoom() {

        // Interior sleeping area

        fill(31, 34, 52);

        rect(
            width * 0.10,
            height * 0.43,
            width * 0.80,
            height * 0.34,
            8
        );


        // Warm light from inside

        fill(255, 178, 105, 18);

        ellipse(
            width * 0.50,
            height * 0.57,
            width * 0.60,
            height * 0.30
        );


        // Floor

        fill(46, 43, 57);

        rect(
            width * 0.10,
            height * 0.72,
            width * 0.80,
            height * 0.05
        );

    }


    // =========================================
    // CHARACTERS
    // =========================================

    drawCharacters() {

        for (let person of this.characters) {

            let x = width * person.x;

            let y = height * person.y;

            if (person.state === "awake") {

                this.drawAwakeCharacter(
                    x,
                    y,
                    person
                );

            } else {

                this.drawSleepingCharacter(
                    x,
                    y,
                    person
                );

            }


            // Code label

            fill(225, 225, 238);

            textAlign(CENTER, CENTER);

            textSize(
                constrain(width * 0.016, 10, 13)
            );

            text(
                person.code,
                x,
                y + 50
            );

        }

    }


    // =========================================
    // AWAKE CHARACTER
    // =========================================

    drawAwakeCharacter(x, y, person) {

        let bob = sin(this.time * 2) * 2;


        // Body

        fill(
            person.color[0],
            person.color[1],
            person.color[2]
        );

        rect(
            x - 15,
            y + bob,
            30,
            48,
            7
        );


        // Head

        fill(207, 164, 131);

        circle(
            x,
            y - 12 + bob,
            28
        );


        // Eyes

        fill(40, 42, 51);

        circle(
            x - 6,
            y - 13 + bob,
            3
        );

        circle(
            x + 6,
            y - 13 + bob,
            3
        );


        // Standing legs

        stroke(45, 48, 65);
        strokeWeight(5);

        line(
            x - 7,
            y + 43 + bob,
            x - 8,
            y + 61 + bob
        );

        line(
            x + 7,
            y + 43 + bob,
            x + 8,
            y + 61 + bob
        );

        noStroke();

    }


    // =========================================
    // SLEEPING CHARACTER
    // =========================================

    drawSleepingCharacter(x, y, person) {

        // Blanket

        fill(
            person.color[0],
            person.color[1],
            person.color[2]
        );

        rect(
            x - 42,
            y + 3,
            84,
            35,
            12
        );


        // Pillow

        fill(205, 202, 195);

        rect(
            x - 35,
            y - 12,
            35,
            23,
            8
        );


        // Head

        fill(207, 164, 131);

        circle(
            x - 18,
            y - 4,
            25
        );


        // Closed eyes

        stroke(57, 48, 49);
        strokeWeight(2);

        line(
            x - 25,
            y - 6,
            x - 20,
            y - 6
        );

        line(
            x - 15,
            y - 6,
            x - 10,
            y - 6
        );

        noStroke();


        // Sleeping Z symbols

        fill(190, 204, 238);

        textAlign(CENTER, CENTER);

        textSize(15);

        text(
            "Z",
            x + 25,
            y - 30 + sin(this.time * 2) * 3
        );

        textSize(11);

        text(
            "z",
            x + 38,
            y - 43 + sin(this.time * 2 + 1) * 3
        );

    }


    // =========================================
    // MESSAGE
    // =========================================

    drawMessage() {

        let message =
            this.messages[this.currentMessage];

        textAlign(CENTER, CENTER);

        fill(255, 222, 180);

        textStyle(BOLD);

        textSize(
            constrain(width * 0.019, 11, 15)
        );

        text(
            message,
            width / 2,
            height * 0.84
        );

        textStyle(NORMAL);

    }


    // =========================================
    // BOTTOM TEXT
    // =========================================

    drawBottomText() {

        fill(170, 178, 203);

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.014, 9, 11)
        );

        text(
            "SOME WERE READY TO WAKE UP. SOME NEEDED MORE SLEEP.",
            width / 2,
            height * 0.91
        );

    }


    // =========================================
    // INFORMATION
    // =========================================

    drawInformation() {

        // Reserved for future interactive information.

    }


    // =========================================
    // MOUSE PRESSED
    // =========================================

    mousePressed() {

        // Click the clock to replay the timeline

        let clockX = width / 2;

        let clockY = height * 0.10;

        if (
            dist(
                mouseX,
                mouseY,
                clockX,
                clockY
            ) < width * 0.15
        ) {

            this.currentMessage = 0;

            this.messageTimer = 0;

            return;

        }


        // Click ME

        let meX = width * 0.25;

        let meY = height * 0.64;

        if (
            dist(
                mouseX,
                mouseY,
                meX,
                meY
            ) < 55
        ) {

            this.currentMessage = 1;

            this.messageTimer = 0;

            return;

        }


        // Click AD or ST

        for (let person of this.characters) {

            let x = width * person.x;

            let y = height * person.y;

            if (
                dist(mouseX, mouseY, x, y) < 60
            ) {

                if (person.state === "sleeping") {

                    this.currentMessage =
                        person.code === "AD" || person.code === "ST"
                            ? 3
                            : 4;

                } else {

                    this.currentMessage = 2;

                }

                this.messageTimer = 0;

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

    }

}
