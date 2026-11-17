
class MorningExerciseScene {

    constructor() {

        this.month = "NOVEMBER 2026";
        this.title = "MORNING EXERCISE";
        this.subtitle = "Starting the day with energy and laughter.";

        this.time = 0;

        this.hitboxes = [];

        this.selectedPerson = -1;

        // 15 participants including ME.
        // AJ and NA have been removed.

        this.participants = [
            "ME", "SH", "KI", "BE",
            "PU", "GE", "SA", "AD",
            "AR", "EK", "FA", "HA",
            "ST", "ZA", "AL"
        ];

        // 15 colors for 15 participants.

        this.colors = [

            [104, 147, 190],
            [185, 111, 119],
            [104, 158, 129],
            [185, 147, 99],
            [132, 119, 173],
            [104, 155, 164],
            [182, 119, 145],
            [105, 137, 174],
            [170, 143, 107],
            [112, 157, 132],
            [175, 119, 105],
            [118, 132, 180],
            [177, 146, 119],
            [106, 151, 151],
            [160, 119, 165]

        ];

        this.stars = [];

        for (let i = 0; i < 35; i++) {

            this.stars.push({

                x: random(width),
                y: random(height * 0.5),
                size: random(1, 3),
                phase: random(TWO_PI)

            });

        }

        this.memory = {

            title: "A FRESH MORNING",
            description: "Everyone joined the morning exercise.",
            detail: "A simple activity to start the day together after spending the night at the villa."

        };

    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.time = 0;

        this.selectedPerson = -1;

        this.hitboxes = [];

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.045;

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.hitboxes = [];

        this.drawBackground();
        this.drawSun();
        this.drawClouds();
        this.drawVilla();
        this.drawGarden();
        this.drawTitle();
        this.drawExerciseArea();
        this.drawParticipants();
        this.drawGround();
        this.drawInformation();
        this.drawSelectedCard();

    }


    // =========================================
    // BACKGROUND
    // =========================================

    drawBackground() {

        background(144, 185, 205);

        noStroke();

        // Morning sky

        fill(176, 210, 222);

        rect(
            0,
            0,
            width,
            height * 0.70
        );

        // Distant mountains

        fill(106, 142, 151);

        triangle(
            0,
            height * 0.65,
            width * 0.25,
            height * 0.28,
            width * 0.52,
            height * 0.65
        );

        fill(91, 130, 143);

        triangle(
            width * 0.36,
            height * 0.65,
            width * 0.72,
            height * 0.31,
            width,
            height * 0.65
        );

        // Distant hills

        fill(111, 157, 124);

        ellipse(
            width * 0.20,
            height * 0.69,
            width * 0.65,
            height * 0.30
        );

        ellipse(
            width * 0.80,
            height * 0.69,
            width * 0.65,
            height * 0.30
        );

    }


    // =========================================
    // SUN
    // =========================================

    drawSun() {

        let x = width * 0.83;

        let y = height * 0.17;

        fill(255, 225, 157, 45);

        circle(
            x,
            y,
            95
        );

        fill(255, 226, 158);

        circle(
            x,
            y,
            52
        );

    }


    // =========================================
    // CLOUDS
    // =========================================

    drawClouds() {

        noStroke();

        for (let i = 0; i < 3; i++) {

            let x =
                (width * (0.13 + i * 0.32) +
                this.time * 8) % (width + 100);

            let y = height * (0.17 + i * 0.08);

            fill(255, 255, 255, 190);

            ellipse(
                x,
                y,
                55,
                24
            );

            ellipse(
                x + 17,
                y - 8,
                35,
                30
            );

            ellipse(
                x + 34,
                y,
                48,
                23
            );

        }

    }


    // =========================================
    // VILLA
    // =========================================

    drawVilla() {

        let x = width * 0.08;

        let y = height * 0.39;

        let w = width * 0.30;

        let h = height * 0.26;

        // Building

        fill(207, 192, 165);

        rect(
            x,
            y,
            w,
            h,
            4
        );

        // Roof

        fill(112, 79, 68);

        triangle(
            x - 15,
            y,
            x + w / 2,
            y - height * 0.15,
            x + w + 15,
            y
        );

        // Windows

        fill(91, 120, 126);

        rect(
            x + w * 0.12,
            y + h * 0.25,
            w * 0.22,
            h * 0.36,
            3
        );

        rect(
            x + w * 0.65,
            y + h * 0.25,
            w * 0.22,
            h * 0.36,
            3
        );

        // Door

        fill(117, 83, 66);

        rect(
            x + w * 0.42,
            y + h * 0.38,
            w * 0.17,
            h * 0.62,
            3
        );

    }


    // =========================================
    // GARDEN
    // =========================================

    drawGarden() {

        noStroke();

        fill(93, 148, 105);

        rect(
            0,
            height * 0.65,
            width,
            height * 0.35
        );

        // Trees

        for (let i = 0; i < 5; i++) {

            let x = width * (0.04 + i * 0.23);

            let y = height * 0.52;

            fill(104, 79, 58);

            rect(
                x - 6,
                y,
                12,
                height * 0.16
            );

            fill(62, 119, 78);

            circle(
                x,
                y - 12,
                53
            );

            fill(80, 140, 87);

            circle(
                x - 14,
                y - 25,
                34
            );

            circle(
                x + 15,
                y - 24,
                35
            );

        }

    }


    // =========================================
    // TITLE
    // =========================================

    drawTitle() {

        textAlign(CENTER, CENTER);

        fill(255, 255, 245);

        textStyle(BOLD);

        textSize(
            constrain(width * 0.035, 19, 28)
        );

        text(
            "MORNING EXERCISE",
            width / 2,
            height * 0.075
        );

        textStyle(NORMAL);

        fill(244, 250, 239);

        textSize(
            constrain(width * 0.017, 10, 14)
        );

        text(
            "A NEW DAY, A NEW ENERGY",
            width / 2,
            height * 0.12
        );

    }


    // =========================================
    // EXERCISE AREA
    // =========================================

    drawExerciseArea() {

        // Exercise mat

        noStroke();

        fill(58, 105, 79, 110);

        rect(
            width * 0.12,
            height * 0.80,
            width * 0.76,
            height * 0.035,
            10
        );

        // Movement indicators

        fill(255, 255, 255, 130);

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.019, 11, 15)
        );

        text(
            "MOVE TOGETHER",
            width / 2,
            height * 0.22
        );

    }


    // =========================================
    // PARTICIPANTS
    // =========================================

    drawParticipants() {

        let count = this.participants.length;

        let startX = width * 0.12;

        let spacing = width * 0.76 / (count - 1);

        for (let i = 0; i < count; i++) {

            let x = startX + i * spacing;

            let baseY = height * 0.57;

            let phase = this.time * 2.5 + i * 0.4;

            let armAngle = sin(phase);

            let bounce = abs(sin(phase)) * 5;

            let selected = this.selectedPerson === i;

            let personY = baseY - bounce;

            this.drawExerciseCharacter(
                x,
                personY,
                this.colors[i],
                armAngle,
                selected
            );

            // Participant code

            fill(255);

            textAlign(CENTER, CENTER);

            textSize(
                constrain(width * 0.012, 7, 10)
            );

            text(
                this.participants[i],
                x,
                personY + 57
            );

            this.hitboxes.push({

                index: i,

                x: x,

                y: personY,

                radius: 27

            });

        }

    }


    // =========================================
    // CHARACTER
    // =========================================

    drawExerciseCharacter(x, y, color, armAngle, selected) {

        push();

        translate(x, y);

        // Shadow

        noStroke();

        fill(35, 65, 47, 65);

        ellipse(
            0,
            62,
            35,
            9
        );

        // Arms

        stroke(
            211,
            169,
            139
        );

        strokeWeight(5);

        let armY = armAngle * 17;

        line(
            -8,
            4,
            -19 - armY,
            -13 - abs(armAngle) * 13
        );

        line(
            8,
            4,
            19 + armY,
            -13 - abs(armAngle) * 13
        );

        // Body

        noStroke();

        fill(
            color[0],
            color[1],
            color[2]
        );

        rect(
            -12,
            -1,
            24,
            35,
            6
        );

        // Legs

        stroke(48, 59, 67);

        strokeWeight(5);

        let legMotion = sin(this.time * 2.5) * 4;

        line(
            -6,
            33,
            -8 + legMotion,
            55
        );

        line(
            6,
            33,
            8 - legMotion,
            55
        );

        // Head

        noStroke();

        fill(215, 174, 142);

        circle(
            0,
            -15,
            25
        );

        // Eyes

        fill(50, 48, 47);

        circle(
            -5,
            -16,
            2.5
        );

        circle(
            5,
            -16,
            2.5
        );

        // Selection ring

        if (selected) {

            noFill();

            stroke(255, 239, 175);

            strokeWeight(2);

            circle(
                0,
                14,
                68
            );

        }

        pop();

    }


    // =========================================
    // GROUND
    // =========================================

    drawGround() {

        // Grass details

        stroke(126, 174, 117);
        strokeWeight(1);

        for (let i = 0; i < 30; i++) {

            let x = (i / 30) * width;

            let y = height * (0.87 + (i % 3) * 0.025);

            line(
                x,
                y,
                x - 3,
                y - 5
            );

        }

        noStroke();

    }


    // =========================================
    // INFORMATION
    // =========================================

    drawInformation() {

        fill(255, 255, 242);

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.019, 11, 15)
        );

        text(
            "EVERYONE STARTS THE DAY TOGETHER",
            width / 2,
            height * 0.93
        );

    }


    // =========================================
    // SELECTED PERSON
    // =========================================

    drawSelectedCard() {

        if (this.selectedPerson === -1) {

            return;

        }

        let code = this.participants[this.selectedPerson];

        let cardW = width * 0.42;

        let cardH = height * 0.12;

        let x = (width - cardW) / 2;

        let y = height * 0.27;

        noStroke();

        fill(30, 53, 46, 235);

        rect(
            x,
            y,
            cardW,
            cardH,
            12
        );

        fill(255, 238, 197);

        textAlign(CENTER, CENTER);

        textStyle(BOLD);

        textSize(
            constrain(width * 0.025, 15, 20)
        );

        text(
            code,
            width / 2,
            y + cardH * 0.36
        );

        textStyle(NORMAL);

        fill(238, 245, 231);

        textSize(
            constrain(width * 0.015, 9, 12)
        );

        text(
            "JOINING THE MORNING EXERCISE",
            width / 2,
            y + cardH * 0.72
        );

    }


    // =========================================
    // MOUSE PRESSED
    // =========================================

    mousePressed() {

        if (this.selectedPerson !== -1) {

            this.selectedPerson = -1;

            return;

        }

        for (let item of this.hitboxes) {

            if (
                dist(
                    mouseX,
                    mouseY,
                    item.x,
                    item.y
                ) < item.radius
            ) {

                this.selectedPerson = item.index;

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

        this.selectedPerson = -1;

        this.hitboxes = [];

    }

}
