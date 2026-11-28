
/*
================================================================
QUALITY MONTH - GOLDEN PHOTOBOOTH
================================================================
Lokasi:
Seventeen Stars/memories/november/quality-month.js

FEATURES:
- Camera POV group photo
- 10 participants in two rows
- Black outfit with navy blue for ME and SH
- Five selectable poses
- Countdown camera
- Camera flash effect
- Actual captured photo preview
- Retake photo
- Compatible with existing Story system
================================================================
*/

class QualityMonthScene {

    constructor() {

        this.title = "Quality Month";
        this.subtitle = "Together We Create Quality";

        // =====================================
        // PARTICIPANTS
        // =====================================

        this.participants = [
            "ME", "SH", "BE", "PU", "GE",
            "AD", "FA", "HA", "ST", "ZA"
        ];

        // Camera POV: left to right
        // Front: PU, SH, BE, GE
        // Back : AD, ZA, ME, ST, FA, HA
        // ME is directly behind SH.

        this.frontRow = [
            { code: "PU", x: 0.29 },
            { code: "SH", x: 0.43 },
            { code: "BE", x: 0.57 },
            { code: "GE", x: 0.71 }
        ];

        this.backRow = [
            { code: "AD", x: 0.19 },
            { code: "ZA", x: 0.31 },
            { code: "ME", x: 0.43 },
            { code: "ST", x: 0.55 },
            { code: "FA", x: 0.67 },
            { code: "HA", x: 0.79 }
        ];

        // =====================================
        // POSES
        // =====================================

        this.poses = [
            {
                name: "HUMAN TRAIN",
                description: "Stand sideways and hold shoulders"
            },
            {
                name: "POWER POSE",
                description: "Both fists raised at elbow height"
            },
            {
                name: "COBRA POSE",
                description: "Hands shaped like a cobra"
            },
            {
                name: "PEACE SIGN",
                description: "Show two fingers"
            },
            {
                name: "ONE FINGER BITE",
                description: "One finger near the mouth"
            }
        ];

        this.currentPose = 0;

        // =====================================
        // CAMERA STATE
        // =====================================

        this.countdown = 0;
        this.countdownTimer = 0;

        this.photoTaken = false;
        this.photoSnapshot = null;

        this.photoCount = 0;

        this.flashTimer = 0;
        this.cameraFlashAlpha = 0;
        this.cameraShake = 0;

        // =====================================
        // ANIMATION
        // =====================================

        this.animationFrame = 0;

        this.poseButtons = [];
        this.captureButton = null;
        this.retakeButton = null;

        this.goldParticles = [];
        this.backgroundStars = [];

        for (let i = 0; i < 55; i++) {

            this.backgroundStars.push({
                x: random(),
                y: random(),
                size: random(1, 3),
                alpha: random(60, 180)
            });

        }

    }


    // ============================================================
    // ENTER
    // ============================================================

    enter() {

        this.currentPose = 0;

        this.countdown = 0;
        this.countdownTimer = 0;

        this.photoTaken = false;
        this.photoSnapshot = null;

        this.photoCount = 0;

        this.flashTimer = 0;
        this.cameraFlashAlpha = 0;
        this.cameraShake = 0;

        this.animationFrame = 0;

        this.goldParticles = [];

        this.poseButtons = [];
        this.captureButton = null;
        this.retakeButton = null;

    }


    // ============================================================
    // UPDATE
    // ============================================================

    update() {

        this.animationFrame++;

        let dt = min(deltaTime / 1000, 0.05);

        // Countdown
        if (this.countdownTimer > 0) {

            this.countdownTimer -= dt;

            if (this.countdownTimer <= 0) {

                this.countdown--;

                if (this.countdown <= 0) {

                    this.takePhoto();

                } else {

                    this.countdownTimer = 1;

                }

            }

        }

        // Camera flash
        if (this.flashTimer > 0) {

            this.flashTimer -= dt;

            this.cameraFlashAlpha = map(
                this.flashTimer,
                0,
                0.45,
                0,
                255
            );

            this.cameraFlashAlpha = constrain(
                this.cameraFlashAlpha,
                0,
                255
            );

        } else {

            this.cameraFlashAlpha = 0;

        }

        // Camera shake
        if (this.cameraShake > 0) {

            this.cameraShake *= 0.85;

            if (this.cameraShake < 0.2) {
                this.cameraShake = 0;
            }

        }

        this.updateGoldParticles();

    }


    // ============================================================
    // UPDATE GOLD PARTICLES
    // ============================================================

    updateGoldParticles() {

        for (
            let i = this.goldParticles.length - 1;
            i >= 0;
            i--
        ) {

            let p = this.goldParticles[i];

            p.x += p.vx;
            p.y += p.vy;

            p.vy += 0.035;

            p.alpha -= 3;

            if (p.alpha <= 0) {

                this.goldParticles.splice(i, 1);

            }

        }

    }


    // ============================================================
    // DISPLAY
    // ============================================================

    display() {

        background(8, 9, 15);

        this.drawBackground();

        this.drawStage();

        this.drawPhotoFrame();

        this.drawParticipants();

        this.drawGoldParticles();

        this.drawHeader();

        if (this.photoTaken) {

            this.drawPhotoResult();

        } else {

            this.drawPoseControls();

            this.drawCaptureButton();

        }

        if (this.countdown > 0) {

            this.drawCountdown();

        }

        if (this.cameraFlashAlpha > 0) {

            this.drawFlash();

        }

    }


    // ============================================================
    // BACKGROUND
    // ============================================================

    drawBackground() {

        noStroke();

        for (let y = 0; y < height; y++) {

            let t = y / height;

            fill(
                lerp(20, 5, t),
                lerp(19, 8, t),
                lerp(27, 13, t)
            );

            rect(0, y, width, 1);

        }

        // Background stars
        for (let star of this.backgroundStars) {

            fill(220, 180, 90, star.alpha);

            circle(
                star.x * width,
                star.y * height,
                star.size
            );

        }

        // Side lights
        let glow =
            sin(this.animationFrame * 0.035) * 25 + 55;

        fill(190, 145, 55, glow);

        ellipse(
            width * 0.03,
            height * 0.43,
            120,
            250
        );

        fill(190, 145, 55, glow);

        ellipse(
            width * 0.97,
            height * 0.43,
            120,
            250
        );

        // Vertical gold lines
        stroke(190, 145, 55, 90);

        strokeWeight(2);

        line(
            width * 0.07,
            0,
            width * 0.07,
            height * 0.82
        );

        line(
            width * 0.93,
            0,
            width * 0.93,
            height * 0.82
        );

        noStroke();

    }


    // ============================================================
    // STAGE
    // ============================================================

    drawStage() {

        noStroke();

        // Floor
        fill(18, 17, 20);

        rect(
            0,
            height * 0.79,
            width,
            height * 0.21
        );

        // Floor perspective
        stroke(170, 130, 55, 80);

        strokeWeight(1);

        for (let i = 0; i < 9; i++) {

            let x = width * i / 8;

            line(
                width / 2,
                height * 0.79,
                x,
                height
            );

        }

        noStroke();

        // Spotlight
        fill(220, 180, 90, 18);

        ellipse(
            width / 2,
            height * 0.57,
            width * 0.8,
            height * 0.65
        );

        // Stage title
        fill(220, 180, 90);

        textAlign(CENTER, CENTER);

        textStyle(BOLD);

        textSize(min(width * 0.027, 23));

        text(
            "QUALITY MONTH",
            width / 2,
            height * 0.105
        );

        fill(225, 215, 185);

        textStyle(NORMAL);

        textSize(min(width * 0.012, 12));

        text(
            "TOGETHER WE CREATE QUALITY",
            width / 2,
            height * 0.145
        );

        this.drawStar(width * 0.16, height * 0.19, 13);

        this.drawStar(width * 0.84, height * 0.19, 13);

        this.drawStar(width * 0.11, height * 0.48, 8);

        this.drawStar(width * 0.89, height * 0.48, 8);

    }


    // ============================================================
    // STAR
    // ============================================================

    drawStar(x, y, size) {

        push();

        translate(x, y);

        rotate(this.animationFrame * 0.004);

        fill(225, 185, 90);

        noStroke();

        beginShape();

        for (let i = 0; i < 10; i++) {

            let angle =
                TWO_PI * i / 10 - HALF_PI;

            let radius = i % 2 === 0
                ? size
                : size * 0.42;

            vertex(
                cos(angle) * radius,
                sin(angle) * radius
            );

        }

        endShape(CLOSE);

        pop();

    }


    // ============================================================
    // PHOTO FRAME
    // ============================================================

    drawPhotoFrame() {

        let frameX = width * 0.105;
        let frameY = height * 0.205;

        let frameW = width * 0.79;
        let frameH = height * 0.585;

        // Shadow
        fill(0, 0, 0, 100);

        rect(
            frameX - 7,
            frameY - 7,
            frameW + 14,
            frameH + 14,
            16
        );

        // Gold frame
        fill(190, 145, 65);

        rect(
            frameX - 5,
            frameY - 5,
            frameW + 10,
            frameH + 10,
            13
        );

        // Inner area
        fill(12, 13, 17);

        rect(
            frameX,
            frameY,
            frameW,
            frameH,
            10
        );

        // Border
        noFill();

        stroke(235, 195, 110, 170);

        strokeWeight(2);

        rect(
            frameX + 7,
            frameY + 7,
            frameW - 14,
            frameH - 14,
            7
        );

        noStroke();

        // Corner decorations
        fill(240, 205, 125);

        let corners = [

            [frameX + 18, frameY + 18],

            [frameX + frameW - 18, frameY + 18],

            [frameX + 18, frameY + frameH - 18],

            [frameX + frameW - 18, frameY + frameH - 18]

        ];

        for (let c of corners) {

            this.drawStar(c[0], c[1], 6);

        }

    }


    // ============================================================
    // PARTICIPANTS
    // ============================================================

    drawParticipants() {

        push();

        // Camera shake
        if (this.cameraShake > 0) {

            translate(
                random(-this.cameraShake, this.cameraShake),
                random(-this.cameraShake, this.cameraShake)
            );

        }

        // Back row
        for (let person of this.backRow) {

            this.drawPerson(
                person.code,
                width * person.x,
                height * 0.425,
                0.76,
                true
            );

        }

        // Front row
        for (let person of this.frontRow) {

            this.drawPerson(
                person.code,
                width * person.x,
                height * 0.605,
                1,
                false
            );

        }

        pop();

    }


    // ============================================================
    // DRAW PERSON
    // ============================================================

    drawPerson(code, x, y, personScale, isBackRow) {

        push();

        translate(x, y);

        // FIX:
        // personScale does not overwrite p5.js scale() function.
        scale(personScale);

        let isBlue =
            code === "ME" || code === "SH";

        let shirtColor = isBlue
            ? [20, 43, 79]
            : [24, 25, 29];

        let headSize = 29;

        let bodyW = 37;
        let bodyH = 72;

        let bob = this.photoTaken
            ? 0
            : sin(
                this.animationFrame * 0.045 + x
            ) * 1.2;

        // Ground shadow
        noStroke();

        fill(0, 0, 0, 100);

        ellipse(
            0,
            bodyH * 0.83,
            bodyW * 1.8,
            13
        );

        // Arms
        this.drawArms(
            code,
            shirtColor,
            bodyW,
            bodyH
        );

        // Body
        fill(
            shirtColor[0],
            shirtColor[1],
            shirtColor[2]
        );

        rect(
            -bodyW / 2,
            -5 + bob,
            bodyW,
            bodyH,
            9
        );

        // Neck
        fill(190, 150, 125);

        rect(
            -7,
            -30 + bob,
            14,
            18,
            4
        );

        // Head
        fill(220, 180, 150);

        ellipse(
            0,
            -48 + bob,
            headSize,
            headSize * 1.12
        );

        // Hair
        fill(30, 25, 23);

        arc(
            0,
            -54 + bob,
            headSize + 2,
            23,
            PI,
            TWO_PI
        );

        // Eyes
        fill(35, 28, 25);

        circle(-6, -47 + bob, 2.4);

        circle(6, -47 + bob, 2.4);

        // Smile
        noFill();

        stroke(90, 50, 40);

        strokeWeight(1.2);

        arc(
            0,
            -39 + bob,
            9,
            6,
            0,
            PI
        );

        noStroke();

        // Participant code
        fill(255);

        textAlign(CENTER, CENTER);

        textStyle(BOLD);

        textSize(12);

        text(
            code,
            0,
            bodyH + 15
        );

        // Navy highlight
        if (isBlue) {

            noFill();

            stroke(70, 125, 205, 180);

            strokeWeight(2);

            rect(
                -bodyW / 2 - 2,
                -7 + bob,
                bodyW + 4,
                bodyH + 4,
                10
            );

            noStroke();

        }

        pop();

    }


    // ============================================================
    // POSE ARMS
    // ============================================================

    drawArms(code, shirtColor, bodyW, bodyH) {

        let pose = this.currentPose;

        stroke(
            shirtColor[0],
            shirtColor[1],
            shirtColor[2]
        );

        strokeWeight(9);

        strokeCap(ROUND);

        let armY = 8;

        // HUMAN TRAIN
        if (pose === 0) {

            line(
                -bodyW / 2,
                armY,
                -bodyW / 2 - 20,
                armY + 13
            );

            line(
                bodyW / 2,
                armY,
                bodyW / 2 + 20,
                armY + 13
            );

            noStroke();

            fill(220, 180, 150);

            circle(
                -bodyW / 2 - 20,
                armY + 13,
                10
            );

            circle(
                bodyW / 2 + 20,
                armY + 13,
                10
            );

        }

        // POWER POSE
        else if (pose === 1) {

            line(
                -bodyW / 2,
                armY,
                -bodyW / 2 - 17,
                -10
            );

            line(
                bodyW / 2,
                armY,
                bodyW / 2 + 17,
                -10
            );

            this.drawFist(
                -bodyW / 2 - 17,
                -10
            );

            this.drawFist(
                bodyW / 2 + 17,
                -10
            );

        }

        // COBRA POSE
        else if (pose === 2) {

            line(
                -bodyW / 2,
                armY,
                -bodyW / 2 - 15,
                -13
            );

            line(
                bodyW / 2,
                armY,
                bodyW / 2 + 15,
                -13
            );

            strokeWeight(5);

            noFill();

            arc(
                -bodyW / 2 - 15,
                -24,
                18,
                25,
                PI,
                TWO_PI
            );

            arc(
                bodyW / 2 + 15,
                -24,
                18,
                25,
                PI,
                TWO_PI
            );

            noStroke();

            fill(220, 180, 150);

            circle(
                -bodyW / 2 - 15,
                -34,
                11
            );

            circle(
                bodyW / 2 + 15,
                -34,
                11
            );

        }

        // PEACE SIGN
        else if (pose === 3) {

            line(
                -bodyW / 2,
                armY,
                -bodyW / 2 - 16,
                -18
            );

            line(
                bodyW / 2,
                armY,
                bodyW / 2 + 16,
                -18
            );

            this.drawPeaceHand(
                -bodyW / 2 - 16,
                -18
            );

            this.drawPeaceHand(
                bodyW / 2 + 16,
                -18
            );

        }

        // ONE FINGER BITE
        else if (pose === 4) {

            line(
                -bodyW / 2,
                armY,
                -bodyW / 2 - 12,
                24
            );

            line(
                bodyW / 2,
                armY,
                13,
                -38
            );

            strokeWeight(5);

            line(
                13,
                -38,
                7,
                -57
            );

            noStroke();

            fill(220, 180, 150);

            circle(7, -57, 9);

            stroke(220, 180, 150);

            strokeWeight(4);

            line(
                7,
                -57,
                3,
                -47
            );

            noStroke();

            fill(120, 65, 65);

            ellipse(
                0,
                -39,
                8,
                5
            );

        }

        noStroke();

    }


    // ============================================================
    // FIST
    // ============================================================

    drawFist(x, y) {

        noStroke();

        fill(220, 180, 150);

        circle(x, y, 14);

        fill(190, 145, 120);

        rect(
            x - 5,
            y - 3,
            10,
            5,
            2
        );

    }


    // ============================================================
    // PEACE HAND
    // ============================================================

    drawPeaceHand(x, y) {

        noStroke();

        fill(220, 180, 150);

        circle(x, y, 10);

        stroke(220, 180, 150);

        strokeWeight(4);

        strokeCap(ROUND);

        line(
            x - 2,
            y - 2,
            x - 7,
            y - 15
        );

        line(
            x + 2,
            y - 2,
            x + 7,
            y - 15
        );

        noStroke();

    }


    // ============================================================
    // GOLD PARTICLES
    // ============================================================

    drawGoldParticles() {

        noStroke();

        for (let p of this.goldParticles) {

            fill(255, 205, 95, p.alpha);

            circle(
                p.x,
                p.y,
                p.size
            );

        }

    }


    createGoldBurst() {

        for (let i = 0; i < 75; i++) {

            let angle = random(TWO_PI);

            let speed = random(1, 5);

            this.goldParticles.push({

                x: width / 2,

                y: height * 0.53,

                vx: cos(angle) * speed,

                vy: sin(angle) * speed,

                size: random(2, 6),

                alpha: 255

            });

        }

    }


    // ============================================================
    // HEADER
    // ============================================================

    drawHeader() {

        fill(235, 205, 140);

        textAlign(CENTER, CENTER);

        textStyle(BOLD);

        textSize(11);

        text(
            "10 TEAM MEMBERS",
            width / 2,
            height * 0.175
        );

        textStyle(NORMAL);

    }


    // ============================================================
    // POSE CONTROLS
    // ============================================================

    drawPoseControls() {

        this.poseButtons = [];

        let buttonY = height * 0.825;

        let buttonW = min(width * 0.155, 145);

        let buttonH = 43;

        let gap = 7;

        let totalW =
            buttonW * 5 + gap * 4;

        let startX =
            width / 2 - totalW / 2;

        fill(230, 200, 130);

        textAlign(CENTER);

        textStyle(BOLD);

        textSize(12);

        text(
            "CHOOSE YOUR PHOTO POSE",
            width / 2,
            height * 0.805
        );

        for (
            let i = 0;
            i < this.poses.length;
            i++
        ) {

            let x =
                startX + i * (buttonW + gap);

            let selected =
                this.currentPose === i;

            this.poseButtons.push({

                x: x,

                y: buttonY,

                w: buttonW,

                h: buttonH,

                index: i

            });

            fill(
                selected ? 190 : 30,
                selected ? 145 : 30,
                selected ? 65 : 38
            );

            rect(
                x,
                buttonY,
                buttonW,
                buttonH,
                8
            );

            noFill();

            stroke(
                selected ? 255 : 130,
                selected ? 215 : 120,
                selected ? 135 : 75,
                selected ? 255 : 130
            );

            strokeWeight(selected ? 2 : 1);

            rect(
                x,
                buttonY,
                buttonW,
                buttonH,
                8
            );

            noStroke();

            fill(
                selected ? 15 : 235,
                selected ? 15 : 225,
                selected ? 15 : 200
            );

            textAlign(CENTER, CENTER);

            textStyle(BOLD);

            textSize(min(width * 0.0095, 10));

            text(
                this.poses[i].name,
                x + buttonW / 2,
                buttonY + buttonH / 2
            );

        }

        textStyle(NORMAL);

    }


    // ============================================================
    // CAMERA BUTTON
    // ============================================================

    drawCaptureButton() {

        let buttonW = 190;

        let buttonH = 45;

        let x = width / 2 - buttonW / 2;

        let y = height * 0.925;

        this.captureButton = {

            x: x,

            y: y,

            w: buttonW,

            h: buttonH

        };

        fill(190, 145, 65);

        rect(
            x,
            y,
            buttonW,
            buttonH,
            10
        );

        fill(255, 225, 155);

        circle(
            x + 24,
            y + buttonH / 2,
            17
        );

        fill(35, 30, 22);

        circle(
            x + 24,
            y + buttonH / 2,
            10
        );

        fill(20, 18, 15);

        textAlign(CENTER, CENTER);

        textStyle(BOLD);

        textSize(13);

        text(
            "TAKE PHOTO",
            width / 2 + 17,
            y + buttonH / 2
        );

        textStyle(NORMAL);

    }


    // ============================================================
    // COUNTDOWN
    // ============================================================

    drawCountdown() {

        fill(0, 0, 0, 115);

        rect(
            0,
            0,
            width,
            height
        );

        fill(255, 215, 125);

        textAlign(CENTER, CENTER);

        textStyle(BOLD);

        textSize(min(width * 0.18, 110));

        text(
            this.countdown,
            width / 2,
            height * 0.52
        );

        fill(255);

        textSize(16);

        text(
            "GET READY!",
            width / 2,
            height * 0.62
        );

        textStyle(NORMAL);

    }


    // ============================================================
    // FLASH
    // ============================================================

    drawFlash() {

        noStroke();

        fill(
            255,
            255,
            255,
            this.cameraFlashAlpha
        );

        rect(
            0,
            0,
            width,
            height
        );

    }


    // ============================================================
    // PHOTO RESULT
    // ============================================================

    drawPhotoResult() {

        // Dark overlay
        noStroke();

        fill(0, 0, 0, 190);

        rect(
            0,
            0,
            width,
            height
        );

        let photoW = min(width * 0.76, 760);

        let photoH = height * 0.61;

        let photoX =
            width / 2 - photoW / 2;

        let photoY =
            height * 0.19;

        // Outer gold card
        fill(190, 145, 65);

        rect(
            photoX - 5,
            photoY - 5,
            photoW + 10,
            photoH + 10,
            12
        );

        // Inner card
        fill(10, 11, 16);

        rect(
            photoX,
            photoY,
            photoW,
            photoH,
            9
        );

        // Actual captured group photo
        if (this.photoSnapshot) {

            push();

            imageMode(CORNER);

            image(
                this.photoSnapshot,
                photoX + 12,
                photoY + 12,
                photoW - 24,
                photoH - 85
            );

            pop();

        }

        // Photo caption
        fill(255, 215, 130);

        textAlign(CENTER, CENTER);

        textStyle(BOLD);

        textSize(15);

        text(
            "QUALITY MONTH • TEAM PHOTO",
            width / 2,
            photoY + photoH - 54
        );

        fill(225);

        textStyle(NORMAL);

        textSize(10);

        text(
            "10 MEMBERS • ONE TEAM • ONE QUALITY",
            width / 2,
            photoY + photoH - 29
        );

        // Retake button
        let buttonW = 200;

        let buttonH = 43;

        let bx =
            width / 2 - buttonW / 2;

        let by =
            photoY + photoH + 18;

        this.retakeButton = {

            x: bx,

            y: by,

            w: buttonW,

            h: buttonH

        };

        fill(190, 145, 65);

        rect(
            bx,
            by,
            buttonW,
            buttonH,
            9
        );

        fill(20);

        textStyle(BOLD);

        textSize(12);

        text(
            "RETAKE PHOTO",
            width / 2,
            by + buttonH / 2
        );

        textStyle(NORMAL);

    }


    // ============================================================
    // START COUNTDOWN
    // ============================================================

    startCountdown() {

        if (
            this.countdownTimer > 0 ||
            this.photoTaken
        ) {

            return;

        }

        this.countdown = 3;

        this.countdownTimer = 1;

    }


    // ============================================================
    // TAKE PHOTO
    // ============================================================

    takePhoto() {

        /*
        Capture the inside of the photo frame.
        This uses the previous rendered frame, so the participants
        and selected pose are included in the snapshot.
        */

        let frameX = floor(width * 0.105);

        let frameY = floor(height * 0.205);

        let frameW = floor(width * 0.79);

        let frameH = floor(height * 0.585);

        this.photoSnapshot = get(
            frameX,
            frameY,
            frameW,
            frameH
        );

        this.photoTaken = true;

        this.photoCount++;

        this.flashTimer = 0.45;

        this.cameraFlashAlpha = 255;

        this.cameraShake = 8;

        this.createGoldBurst();

    }


    // ============================================================
    // RESET PHOTO
    // ============================================================

    resetPhoto() {

        this.photoTaken = false;

        this.photoSnapshot = null;

        this.countdown = 0;

        this.countdownTimer = 0;

        this.flashTimer = 0;

        this.cameraFlashAlpha = 0;

        this.cameraShake = 0;

        this.goldParticles = [];

        this.retakeButton = null;

    }


    // ============================================================
    // INPUT
    // ============================================================

    mousePressed() {

        if (this.countdownTimer > 0) {

            return;

        }

        // Retake
        if (this.photoTaken) {

            if (
                this.retakeButton &&
                this.isInsideButton(this.retakeButton)
            ) {

                this.resetPhoto();

            }

            return;

        }

        // Pose selection
        for (let button of this.poseButtons) {

            if (this.isInsideButton(button)) {

                this.currentPose = button.index;

                return;

            }

        }

        // Camera shutter
        if (
            this.captureButton &&
            this.isInsideButton(this.captureButton)
        ) {

            this.startCountdown();

        }

    }


    // ============================================================
    // BUTTON COLLISION
    // ============================================================

    isInsideButton(button) {

        return (

            mouseX >= button.x &&

            mouseX <= button.x + button.w &&

            mouseY >= button.y &&

            mouseY <= button.y + button.h

        );

    }


    // ============================================================
    // KEYBOARD
    // ============================================================

    keyPressed() {

        if (this.countdownTimer > 0) {

            return false;

        }

        if (this.photoTaken) {

            if (
                keyCode === ENTER ||
                key === " "
            ) {

                this.resetPhoto();

            }

            return false;

        }

        if (key === "1") this.currentPose = 0;

        if (key === "2") this.currentPose = 1;

        if (key === "3") this.currentPose = 2;

        if (key === "4") this.currentPose = 3;

        if (key === "5") this.currentPose = 4;

        if (key === " ") {

            this.startCountdown();

            return false;

        }

    }


    // ============================================================
    // CAN CONTINUE
    // ============================================================

    canContinue() {

        return true;

    }


    // ============================================================
    // EXIT
    // ============================================================

    exit() {

        this.photoSnapshot = null;

        this.goldParticles = [];

    }

}
