
class SharingSectionScene {

    constructor() {

        this.month = "NOVEMBER 2026";
        this.title = "SHARING SECTION";
        this.subtitle = "A little gift, a meaningful memory.";

        this.time = 0;

        this.selectedGift = -1;

        this.hitboxes = [];

        // 15 participants including ME.
        // AJ and NA have been removed.

        this.participants = [
            "ME", "SH", "KI", "BE",
            "PU", "GE", "SA", "AD",
            "AR", "EK", "FA", "HA",
            "ST", "ZA", "AL"
        ];

        this.gifts = [

            {
                name: "A LITTLE SURPRISE",
                description: "A wrapped gift waiting to be exchanged.",
                detail: "Everyone had something to share during this special moment.",
                color: [193, 104, 112]
            },

            {
                name: "A THOUGHTFUL GIFT",
                description: "A gift given with good intentions.",
                detail: "The value of a gift is not always about its price, but the thought behind it.",
                color: [91, 145, 124]
            },

            {
                name: "A SHARED MEMORY",
                description: "A simple moment worth remembering.",
                detail: "The exchange made the evening feel more meaningful.",
                color: [105, 125, 181]
            },

            {
                name: "THE LAST GIFT",
                description: "Another little package to open.",
                detail: "A lovely way to enjoy the evening together.",
                color: [190, 148, 91]
            }

        ];

        this.decorations = [];

        for (let i = 0; i < 24; i++) {

            this.decorations.push({

                x: random(width),
                y: random(height * 0.65),
                size: random(2, 5),
                phase: random(TWO_PI)

            });

        }

    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.time = 0;

        this.selectedGift = -1;

        this.hitboxes = [];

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
        this.drawLights();
        this.drawRoom();
        this.drawTitle();
        this.drawParticipants();
        this.drawGiftTable();
        this.drawGiftBoxes();
        this.drawInformation();
        this.drawGiftCard();

    }


    // =========================================
    // BACKGROUND
    // =========================================

    drawBackground() {

        background(25, 27, 42);

        noStroke();

        // Wall

        fill(44, 43, 65);

        rect(
            0,
            0,
            width,
            height * 0.73
        );

        // Floor

        fill(75, 53, 53);

        rect(
            0,
            height * 0.73,
            width,
            height * 0.27
        );

        // Warm atmosphere

        fill(245, 174, 103, 20);

        ellipse(
            width * 0.5,
            height * 0.45,
            width * 0.85,
            height * 0.65
        );

    }


    // =========================================
    // LIGHTS
    // =========================================

    drawLights() {

        stroke(111, 88, 91);
        strokeWeight(2);

        noFill();

        beginShape();

        for (let i = 0; i <= 10; i++) {

            let x = width * (0.08 + i * 0.084);

            let y =
                height * 0.12 +
                sin(i * 0.7) * height * 0.025;

            vertex(x, y);

        }

        endShape();

        noStroke();

        for (let i = 0; i < 11; i++) {

            let x = width * (0.08 + i * 0.084);

            let y =
                height * 0.12 +
                sin(i * 0.7) * height * 0.025;

            let glow = 45 + sin(this.time * 2 + i) * 15;

            fill(255, 194, 119, glow);

            circle(x, y, 25);

            fill(255, 222, 166);

            circle(x, y, 7);

        }

    }


    // =========================================
    // ROOM
    // =========================================

    drawRoom() {

        // Windows

        for (let i = 0; i < 2; i++) {

            let x = width * (0.12 + i * 0.68);

            fill(36, 42, 66);

            rect(
                x,
                height * 0.24,
                width * 0.17,
                height * 0.24,
                5
            );

            stroke(107, 93, 119);
            strokeWeight(4);

            noFill();

            rect(
                x,
                height * 0.24,
                width * 0.17,
                height * 0.24,
                5
            );

            line(
                x + width * 0.085,
                height * 0.24,
                x + width * 0.085,
                height * 0.48
            );

            line(
                x,
                height * 0.36,
                x + width * 0.17,
                height * 0.36
            );

        }

        noStroke();

    }


    // =========================================
    // TITLE
    // =========================================

    drawTitle() {

        textAlign(CENTER, CENTER);

        fill(255, 218, 170);

        textStyle(BOLD);

        textSize(
            constrain(width * 0.035, 19, 28)
        );

        text(
            "SHARING SECTION",
            width / 2,
            height * 0.075
        );

        textStyle(NORMAL);

        fill(225, 208, 207);

        textSize(
            constrain(width * 0.017, 10, 14)
        );

        text(
            "A MOMENT OF GIVING AND RECEIVING",
            width / 2,
            height * 0.12
        );

    }


    // =========================================
    // PARTICIPANTS
    // =========================================

    drawParticipants() {

        let count = this.participants.length;

        let startX = width * 0.13;

        let spacing = width * 0.74 / (count - 1);

        for (let i = 0; i < count; i++) {

            let x = startX + i * spacing;

            let y = height * 0.57;

            let bob = sin(this.time * 2 + i * 0.5) * 2;

            // Body

            fill(
                85 + (i * 17) % 100,
                95 + (i * 13) % 90,
                130 + (i * 11) % 100
            );

            noStroke();

            rect(
                x - 8,
                y + bob,
                16,
                27,
                5
            );

            // Head

            fill(211, 166, 132);

            circle(
                x,
                y - 9 + bob,
                17
            );

            // Participant code

            fill(255, 235, 216);

            textAlign(CENTER, CENTER);

            textSize(
                constrain(width * 0.012, 7, 10)
            );

            text(
                this.participants[i],
                x,
                y + 34
            );

        }

    }


    // =========================================
    // GIFT TABLE
    // =========================================

    drawGiftTable() {

        let tableW = width * 0.64;

        let tableX = (width - tableW) / 2;

        let tableY = height * 0.68;

        // Table shadow

        fill(0, 0, 0, 60);

        rect(
            tableX + 5,
            tableY + 7,
            tableW,
            height * 0.09,
            8
        );

        // Table surface

        fill(115, 75, 58);

        rect(
            tableX,
            tableY,
            tableW,
            height * 0.08,
            8
        );

        // Table legs

        fill(77, 51, 45);

        rect(
            tableX + 15,
            tableY + height * 0.08,
            12,
            height * 0.10
        );

        rect(
            tableX + tableW - 27,
            tableY + height * 0.08,
            12,
            height * 0.10
        );

        // Table highlight

        stroke(164, 119, 85);
        strokeWeight(2);

        line(
            tableX + 10,
            tableY + 8,
            tableX + tableW - 10,
            tableY + 8
        );

        noStroke();

    }


    // =========================================
    // GIFT BOXES
    // =========================================

    drawGiftBoxes() {

        let boxW = width * 0.095;

        let boxH = height * 0.105;

        let gap = width * 0.035;

        let totalW =
            this.gifts.length * boxW +
            (this.gifts.length - 1) * gap;

        let startX = (width - totalW) / 2;

        let y = height * 0.56;

        for (let i = 0; i < this.gifts.length; i++) {

            let x = startX + i * (boxW + gap);

            let gift = this.gifts[i];

            let selected = this.selectedGift === i;

            let lift = selected ? -8 : 0;

            // Shadow

            fill(0, 0, 0, 70);

            rect(
                x + 4,
                y + 5,
                boxW,
                boxH,
                5
            );

            // Gift body

            fill(
                gift.color[0],
                gift.color[1],
                gift.color[2]
            );

            rect(
                x,
                y + lift,
                boxW,
                boxH,
                5
            );

            // Ribbon vertical

            fill(255, 222, 172);

            rect(
                x + boxW * 0.43,
                y + lift,
                boxW * 0.14,
                boxH
            );

            // Ribbon horizontal

            rect(
                x,
                y + boxH * 0.42 + lift,
                boxW,
                boxH * 0.14
            );

            // Gift lid

            fill(
                min(gift.color[0] + 35, 255),
                min(gift.color[1] + 35, 255),
                min(gift.color[2] + 35, 255)
            );

            rect(
                x - 4,
                y - 7 + lift,
                boxW + 8,
                14,
                4
            );

            // Selection highlight

            if (selected) {

                noFill();

                stroke(255, 229, 184);
                strokeWeight(3);

                rect(
                    x - 7,
                    y - 12 + lift,
                    boxW + 14,
                    boxH + 17,
                    8
                );

                noStroke();

            }

            this.hitboxes.push({

                index: i,

                x: x + boxW / 2,

                y: y + boxH / 2,

                w: boxW + 15,

                h: boxH + 20

            });

        }

    }


    // =========================================
    // INFORMATION
    // =========================================

    drawInformation() {

        textAlign(CENTER, CENTER);

        fill(255, 222, 181);

        textSize(
            constrain(width * 0.019, 11, 15)
        );

        text(
            "A GIFT IS A SMALL WAY TO SHARE HAPPINESS",
            width / 2,
            height * 0.91
        );

    }


    // =========================================
    // GIFT CARD
    // =========================================

    drawGiftCard() {

        if (this.selectedGift === -1) {

            return;

        }

        let gift = this.gifts[this.selectedGift];

        let cardW = width * 0.55;

        let cardH = height * 0.18;

        let x = (width - cardW) / 2;

        let y = height * 0.19;

        // Card background

        noStroke();

        fill(25, 28, 45, 245);

        rect(
            x,
            y,
            cardW,
            cardH,
            13
        );

        // Accent

        fill(
            gift.color[0],
            gift.color[1],
            gift.color[2]
        );

        rect(
            x + 12,
            y + 12,
            5,
            cardH - 24,
            3
        );

        // Title

        textAlign(LEFT, CENTER);

        fill(255, 220, 175);

        textSize(
            constrain(width * 0.022, 13, 17)
        );

        text(
            gift.name,
            x + 30,
            y + cardH * 0.27
        );

        // Description

        fill(255);

        textSize(
            constrain(width * 0.017, 10, 13)
        );

        text(
            gift.description,
            x + 30,
            y + cardH * 0.52
        );

        // Detail

        fill(206, 208, 225);

        textSize(
            constrain(width * 0.014, 9, 11)
        );

        text(
            gift.detail,
            x + 30,
            y + cardH * 0.76,
            cardW - 55,
            35
        );

        // Close icon

        fill(255, 220, 175);

        circle(
            x + cardW - 18,
            y + 18,
            20
        );

        fill(35, 35, 45);

        textAlign(CENTER, CENTER);

        textSize(14);

        text(
            "×",
            x + cardW - 18,
            y + 18
        );

    }


    // =========================================
    // MOUSE PRESSED
    // =========================================

    mousePressed() {

        // Close selected gift card

        if (this.selectedGift !== -1) {

            this.selectedGift = -1;

            return;

        }

        // Select gift

        for (let item of this.hitboxes) {

            let insideX =
                mouseX >= item.x - item.w / 2 &&
                mouseX <= item.x + item.w / 2;

            let insideY =
                mouseY >= item.y - item.h / 2 &&
                mouseY <= item.y + item.h / 2;

            if (insideX && insideY) {

                this.selectedGift = item.index;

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

        this.selectedGift = -1;

        this.hitboxes = [];

    }

}
