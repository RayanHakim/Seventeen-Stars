
class KeychainScene {

    constructor() {

        this.month = "DECEMBER 2026";
        this.title = "KEYCHAIN";
        this.subtitle = "A little farewell gift from AJ.";
        this.buttonText = "NEXT";

        this.state = "intro";
        this.time = 0;

        this.hitboxes = [];

        this.particles = [];

        this.note = "a lil note to say a lot of thanks warm wishes AJ";

        this.characters = [
            {
                name: "SPONGEBOB",
                color: [255, 220, 65]
            },
            {
                name: "PATRICK",
                color: [245, 145, 175]
            },
            {
                name: "MR. KRABS",
                color: [220, 65, 65]
            }
        ];

        this.createParticles();

    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.state = "intro";

        this.time = 0;

        this.hitboxes = [];

        this.createParticles();

    }


    // =========================================
    // EXIT
    // =========================================

    exit() {

        this.hitboxes = [];

    }


    // =========================================
    // CREATE PARTICLES
    // =========================================

    createParticles() {

        this.particles = [];

        for (let i = 0; i < 45; i++) {

            this.particles.push({

                x: random(width),
                y: random(height),

                size: random(2, 5),

                speed: random(0.2, 0.8),

                phase: random(TWO_PI)

            });

        }

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.025;

        for (let p of this.particles) {

            p.y -= p.speed;

            p.x += sin(this.time + p.phase) * 0.25;

            if (p.y < -10) {

                p.y = height + 10;

                p.x = random(width);

            }

        }

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.hitboxes = [];

        this.drawBackground();

        this.drawParticles();

        this.drawHeading();

        if (this.state === "intro") {

            this.drawGift();

        }

        else if (this.state === "opened") {

            this.drawKeychain();

        }

        else if (this.state === "note") {

            this.drawFinalNote();

        }

        this.drawFooter();

    }


    // =========================================
    // BACKGROUND
    // =========================================

    drawBackground() {

        background(17, 29, 49);

        noStroke();

        // Soft blue atmosphere

        fill(37, 65, 91, 100);

        ellipse(
            width * 0.5,
            height * 0.43,
            width * 0.85,
            height * 0.9
        );

        fill(70, 93, 125, 35);

        ellipse(
            width * 0.2,
            height * 0.2,
            width * 0.35,
            height * 0.35
        );

        fill(70, 93, 125, 35);

        ellipse(
            width * 0.82,
            height * 0.75,
            width * 0.4,
            height * 0.4
        );

    }


    // =========================================
    // PARTICLES
    // =========================================

    drawParticles() {

        noStroke();

        for (let p of this.particles) {

            fill(255, 235, 190, 100);

            circle(
                p.x,
                p.y,
                p.size
            );

        }

    }


    // =========================================
    // HEADING
    // =========================================

    drawHeading() {

        textAlign(CENTER, CENTER);

        fill(255, 224, 170);

        textStyle(BOLD);

        textSize(
            constrain(width * 0.026, 16, 25)
        );

        text(
            "A LITTLE GIFT",
            width / 2,
            height * 0.12
        );

        fill(225, 233, 243);

        textStyle(NORMAL);

        textSize(
            constrain(width * 0.014, 10, 14)
        );

        text(
            "SOMETHING TO REMEMBER",
            width / 2,
            height * 0.16
        );

    }


    // =========================================
    // INTRO - GIFT BOX
    // =========================================

    drawGift() {

        let cx = width / 2;

        let cy = height * 0.48;

        let boxW = min(width * 0.35, 250);

        let boxH = min(height * 0.25, 165);

        let bounce = sin(this.time * 2) * 5;

        push();

        translate(0, bounce);

        // Shadow

        noStroke();

        fill(0, 0, 0, 65);

        ellipse(
            cx,
            cy + boxH * 0.75,
            boxW * 1.25,
            22
        );

        // Box body

        fill(224, 181, 132);

        rectMode(CENTER);

        rect(
            cx,
            cy,
            boxW,
            boxH,
            12
        );

        // Vertical ribbon

        fill(164, 71, 77);

        rect(
            cx,
            cy,
            boxW * 0.17,
            boxH,
            2
        );

        // Horizontal ribbon

        rect(
            cx,
            cy,
            boxW,
            boxH * 0.16,
            2
        );

        // Lid

        fill(242, 204, 155);

        rect(
            cx,
            cy - boxH * 0.48,
            boxW * 1.12,
            boxH * 0.2,
            8
        );

        // Bow

        noFill();

        stroke(164, 71, 77);

        strokeWeight(8);

        ellipse(
            cx - 14,
            cy - boxH * 0.65,
            32,
            22
        );

        ellipse(
            cx + 14,
            cy - boxH * 0.65,
            32,
            22
        );

        noStroke();

        fill(164, 71, 77);

        circle(
            cx,
            cy - boxH * 0.65,
            13
        );

        pop();

        // Gift label

        fill(255, 239, 210);

        textAlign(CENTER, CENTER);

        textStyle(BOLD);

        textSize(
            constrain(width * 0.019, 12, 17)
        );

        text(
            "FROM AJ",
            cx,
            cy + boxH * 0.12
        );

        textStyle(NORMAL);

        fill(255, 235, 200);

        textSize(
            constrain(width * 0.016, 11, 15)
        );

        text(
            "A small gift, a lasting memory.",
            cx,
            height * 0.75
        );

        this.drawActionHint(
            "CLICK THE GIFT TO OPEN",
            height * 0.83
        );

        this.hitboxes.push({

            x: cx,
            y: cy,
            w: boxW * 1.5,
            h: boxH * 1.7,
            action: "open"

        });

    }


    // =========================================
    // OPENED - KEYCHAIN
    // =========================================

    drawKeychain() {

        let cx = width / 2;

        let topY = height * 0.28;

        let scaleFactor = min(
            width / 900,
            height / 650,
            1
        );

        push();

        translate(cx, topY);

        scale(scaleFactor);

        // Card

        rectMode(CENTER);

        noStroke();

        fill(255, 249, 231);

        rect(
            0,
            130,
            510,
            330,
            22
        );

        // Card border

        noFill();

        stroke(218, 190, 150);

        strokeWeight(2);

        rect(
            0,
            130,
            490,
            310,
            18
        );

        // Top title

        noStroke();

        fill(82, 76, 67);

        textAlign(CENTER, CENTER);

        textStyle(BOLD);

        textSize(21);

        text(
            "A GIFT TO KEEP",
            0,
            5
        );

        textStyle(NORMAL);

        // Key ring

        noFill();

        stroke(155, 160, 170);

        strokeWeight(9);

        ellipse(
            0,
            65,
            70,
            70
        );

        stroke(210, 213, 218);

        strokeWeight(3);

        ellipse(
            0,
            65,
            58,
            58
        );

        // Connecting chain

        stroke(165, 170, 180);

        strokeWeight(5);

        line(
            0,
            100,
            0,
            130
        );

        // Three small links

        noFill();

        stroke(185, 190, 200);

        strokeWeight(4);

        ellipse(0, 110, 12, 16);

        ellipse(0, 122, 12, 16);

        // Character chains

        stroke(180, 185, 195);

        strokeWeight(4);

        line(-125, 130, -125, 165);

        line(0, 130, 0, 165);

        line(125, 130, 125, 165);

        // Character charms

        this.drawSpongeBob(-125, 235, 0.75);

        this.drawPatrick(0, 235, 0.75);

        this.drawMrKrabs(125, 235, 0.75);

        // Names

        noStroke();

        fill(70, 70, 75);

        textStyle(BOLD);

        textSize(13);

        text("SPONGEBOB", -125, 340);

        text("PATRICK", 0, 340);

        text("MR. KRABS", 125, 340);

        pop();

        // Hint

        this.drawActionHint(
            "CLICK THE KEYCHAIN TO READ THE NOTE",
            height * 0.87
        );

        this.hitboxes.push({

            x: cx,
            y: height * 0.57,
            w: min(width * 0.8, 500),
            h: height * 0.58,
            action: "note"

        });

    }


    // =========================================
    // SPONGEBOB CHARM
    // =========================================

    drawSpongeBob(x, y, s) {

        push();

        translate(x, y);

        scale(s);

        rectMode(CENTER);

        // Body

        stroke(190, 145, 30);

        strokeWeight(3);

        fill(255, 220, 55);

        rect(
            0,
            0,
            76,
            92,
            12
        );

        // Sponge holes

        noStroke();

        fill(220, 170, 30);

        circle(-27, -30, 7);

        circle(27, -23, 6);

        circle(-30, 15, 5);

        circle(28, 25, 7);

        // Eyes

        stroke(70, 65, 55);

        strokeWeight(2);

        fill(255);

        ellipse(-15, -13, 22, 27);

        ellipse(15, -13, 22, 27);

        noStroke();

        fill(65, 145, 205);

        circle(-15, -12, 11);

        circle(15, -12, 11);

        fill(25);

        circle(-15, -12, 5);

        circle(15, -12, 5);

        // Nose

        fill(245, 170, 70);

        ellipse(
            0,
            5,
            10,
            15
        );

        // Cheeks

        fill(245, 140, 120, 180);

        ellipse(-27, 10, 13, 8);

        ellipse(27, 10, 13, 8);

        // Smile

        noFill();

        stroke(100, 65, 35);

        strokeWeight(2);

        arc(
            0,
            13,
            30,
            18,
            0,
            PI
        );

        // Teeth

        noStroke();

        fill(255);

        rect(-5, 20, 7, 8, 2);

        rect(4, 20, 7, 8, 2);

        // Shirt and tie

        fill(255);

        rect(
            0,
            42,
            76,
            12
        );

        fill(180, 60, 60);

        triangle(
            0, 38,
            -7, 49,
            0, 56
        );

        triangle(
            0, 38,
            7, 49,
            0, 56
        );

        pop();

    }


    // =========================================
    // PATRICK CHARM
    // =========================================

    drawPatrick(x, y, s) {

        push();

        translate(x, y);

        scale(s);

        // Starfish body

        stroke(185, 85, 120);

        strokeWeight(3);

        fill(245, 150, 180);

        beginShape();

        vertex(0, -50);

        bezierVertex(
            12, -35,
            35, -42,
            34, -15
        );

        bezierVertex(
            55, 5,
            38, 25,
            20, 25
        );

        vertex(15, 45);

        vertex(0, 30);

        vertex(-15, 45);

        vertex(-20, 25);

        bezierVertex(
            -45, 25,
            -50, 5,
            -34, -15
        );

        bezierVertex(
            -35, -42,
            -12, -35,
            0, -50
        );

        endShape(CLOSE);

        // Eyes

        noStroke();

        fill(255);

        ellipse(-11, -10, 15, 19);

        ellipse(11, -10, 15, 19);

        fill(40);

        circle(-11, -8, 6);

        circle(11, -8, 6);

        // Smile

        noFill();

        stroke(125, 60, 75);

        strokeWeight(2);

        arc(
            0,
            10,
            23,
            15,
            0,
            PI
        );

        // Shorts

        noStroke();

        fill(125, 190, 110);

        arc(
            0,
            30,
            37,
            24,
            0,
            PI
        );

        fill(220, 110, 90);

        circle(-12, 31, 5);

        circle(11, 33, 5);

        pop();

    }


    // =========================================
    // MR KRABS CHARM
    // =========================================

    drawMrKrabs(x, y, s) {

        push();

        translate(x, y);

        scale(s);

        // Claws

        stroke(160, 45, 45);

        strokeWeight(3);

        fill(220, 65, 65);

        ellipse(
            -37,
            -5,
            24,
            34
        );

        ellipse(
            37,
            -5,
            24,
            34
        );

        // Body

        fill(220, 65, 65);

        ellipse(
            0,
            5,
            75,
            75
        );

        // Eyes stalks

        stroke(175, 50, 50);

        strokeWeight(5);

        line(-15, -25, -17, -42);

        line(15, -25, 17, -42);

        // Eye whites

        noStroke();

        fill(255);

        ellipse(-17, -45, 20, 24);

        ellipse(17, -45, 20, 24);

        fill(60, 120, 180);

        circle(-17, -44, 10);

        circle(17, -44, 10);

        fill(25);

        circle(-17, -44, 5);

        circle(17, -44, 5);

        // Smile

        noFill();

        stroke(100, 35, 35);

        strokeWeight(2);

        arc(
            0,
            8,
            32,
            20,
            0,
            PI
        );

        // Shirt

        noStroke();

        fill(240, 235, 220);

        rect(
            0,
            36,
            58,
            15,
            3
        );

        // Belt

        fill(65, 70, 85);

        rect(
            0,
            48,
            58,
            8
        );

        pop();

    }


    // =========================================
    // FINAL NOTE
    // =========================================

    drawFinalNote() {

        let cx = width / 2;

        let cy = height * 0.48;

        let cardW = min(width * 0.82, 580);

        let cardH = min(height * 0.43, 290);

        // Card shadow

        noStroke();

        fill(0, 0, 0, 60);

        rectMode(CENTER);

        rect(
            cx + 5,
            cy + 7,
            cardW,
            cardH,
            20
        );

        // Card

        fill(255, 249, 235);

        rect(
            cx,
            cy,
            cardW,
            cardH,
            20
        );

        // Decorative line

        stroke(215, 175, 130);

        strokeWeight(2);

        line(
            cx - cardW * 0.32,
            cy - cardH * 0.28,
            cx + cardW * 0.32,
            cy - cardH * 0.28
        );

        noStroke();

        fill(110, 82, 65);

        textAlign(CENTER, CENTER);

        textStyle(BOLD);

        textSize(
            constrain(width * 0.023, 17, 24)
        );

        text(
            "A LITTLE NOTE",
            cx,
            cy - cardH * 0.13
        );

        // Main message

        fill(95, 85, 75);

        textStyle(NORMAL);

        textSize(
            constrain(width * 0.022, 15, 22)
        );

        textLeading(32);

        text(
            "a lil note to say a lot of thanks\nwarm wishes AJ",
            cx,
            cy + cardH * 0.08
        );

        // Signature

        fill(170, 100, 90);

        textStyle(BOLD);

        textSize(
            constrain(width * 0.019, 13, 18)
        );

        text(
            "WITH LOVE, SEVENTEEN STARS",
            cx,
            cy + cardH * 0.34
        );

        // Closing message

        fill(255, 230, 185);

        textStyle(NORMAL);

        textSize(
            constrain(width * 0.018, 12, 16)
        );

        text(
            "Thank you for being part of our journey.",
            cx,
            height * 0.80
        );

    }


    // =========================================
    // ACTION HINT
    // =========================================

    drawActionHint(label, y) {

        fill(255, 235, 200, 210);

        textAlign(CENTER, CENTER);

        textStyle(BOLD);

        textSize(
            constrain(width * 0.014, 10, 13)
        );

        text(
            label,
            width / 2,
            y
        );

        textStyle(NORMAL);

    }


    // =========================================
    // FOOTER
    // =========================================

    drawFooter() {

        fill(255, 255, 255, 100);

        textAlign(CENTER, CENTER);

        textSize(10);

        text(
            "DECEMBER 2026  ·  SEVENTEEN STARS",
            width / 2,
            height * 0.96
        );

    }


    // =========================================
    // MOUSE PRESSED
    // =========================================

    mousePressed() {

        for (let item of this.hitboxes) {

            if (

                mouseX >= item.x - item.w / 2 &&

                mouseX <= item.x + item.w / 2 &&

                mouseY >= item.y - item.h / 2 &&

                mouseY <= item.y + item.h / 2

            ) {

                if (
                    item.action === "open" &&
                    this.state === "intro"
                ) {

                    this.state = "opened";

                    return;

                }


                if (
                    item.action === "note" &&
                    this.state === "opened"
                ) {

                    this.state = "note";

                    return;

                }

            }

        }

    }


    // =========================================
    // CAN CONTINUE
    // =========================================

    canContinue() {

        return this.state === "note";

    }

}
