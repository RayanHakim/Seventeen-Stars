
class TennisScene {

    constructor() {
        this.month = "DECEMBER 2026";
        this.title = "TENNIS";
        this.subtitle = "A little match with the Seventeen Stars.";
        this.buttonText = "BACK TO MEMORIES";

        // NINE STARS - KEEP ORIGINAL CHARACTERS
        this.stars = [
            "FA", "AR", "ZA",
            "ST", "BE", "SH",
            "PU", "GE", "AD"
        ];

        this.starColors = [
            [255, 190, 120],
            [130, 190, 255],
            [255, 145, 170],
            [170, 220, 180],
            [210, 175, 255],
            [255, 220, 130],
            [130, 220, 220],
            [255, 165, 110],
            [190, 200, 255]
        ];

        // GAME STATE
        this.state = "select";
        this.selectedStar = 0;

        this.playerStar = "FA";
        this.botStar = "AR";

        this.playerIndex = 0;
        this.botIndex = 1;

        // PROGRESS
        this.playerHits = 0;
        this.targetHits = 3;

        // MATCH SCORE
        this.playerScore = 0;
        this.botScore = 0;

        this.lastPoint = "";

        // PLAYER
        this.playerX = 0;
        this.playerY = 0;
        this.playerVy = 0;
        this.playerSpeed = 5;

        this.swingTimer = 0;
        this.hitCooldown = 0;
        this.hitKeyWasDown = false;

        // BOT
        this.botX = 0;
        this.botY = 0;
        this.botVy = 0;
        this.botSwingTimer = 0;
        this.botCooldown = 0;

        // BALL
        this.ballX = 0;
        this.ballY = 0;
        this.ballVX = 0;
        this.ballVY = 0;
        this.ballRadius = 8;
        this.ballActive = false;

        // COURT
        this.groundY = 0;
        this.netX = 0;
        this.courtLeft = 0;
        this.courtRight = 0;

        // GAME FEEDBACK
        this.message = "";
        this.messageTimer = 0;
        this.gameTime = 0;
        this.pointPause = 0;

        // INPUT
        this.hitboxes = [];
    }


    // =========================================
    // ENTER
    // =========================================

    enter() {
        this.state = "select";
        this.selectedStar = 0;

        this.playerHits = 0;
        this.playerScore = 0;
        this.botScore = 0;

        this.message = "";
        this.messageTimer = 0;

        this.hitboxes = [];
        this.hitKeyWasDown = false;

        this.buttonText = "BACK TO MEMORIES";
    }


    // =========================================
    // EXIT
    // =========================================

    exit() {
        this.hitboxes = [];
        this.ballActive = false;
    }


    // =========================================
    // UPDATE
    // =========================================

    update() {
        this.hitboxes = [];

        if (this.state !== "playing") {
            return;
        }

        this.gameTime++;

        this.updateTimers();

        // Wait briefly after a point before serving again.
        if (this.pointPause > 0) {
            this.pointPause--;

            if (this.pointPause === 0) {
                this.resetBall();
            }

            return;
        }

        this.updatePlayer();
        this.updateBot();
        this.updateBall();
        this.updateKeyboard();
    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {
        this.drawBackground();

        if (this.state === "select") {
            this.drawSelectionScreen();
            return;
        }

        this.drawCourt();
        this.drawAudience();
        this.drawNet();
        this.drawCharacters();
        this.drawBall();
        this.drawScore();
        this.drawMessage();
        this.drawMobileControls();
    }


    // =========================================
    // BACKGROUND
    // =========================================

    drawBackground() {
        background(5, 9, 18);

        noStroke();

        for (let i = 0; i < 45; i++) {
            const x = (i * 173) % width;
            const y = (i * 97) % height;

            const pulse = sin(frameCount * 0.025 + i);

            fill(
                220,
                235,
                255,
                30 + pulse * 15
            );

            circle(x, y, 1.5);
        }

        fill(40, 100, 160, 12);

        ellipse(
            width / 2,
            height / 2,
            width * 0.9,
            height * 0.9
        );
    }


    // =========================================
    // SELECTION SCREEN
    // ORIGINAL CHARACTER DESIGN PRESERVED
    // =========================================

    drawSelectionScreen() {

        // MAIN TITLE
        noStroke();
        fill(255);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);

        textSize(min(width * 0.065, 34));

        text(
            "TENNIS",
            width / 2,
            height * 0.075
        );

        // SECOND TITLE
        fill(220, 235, 250);
        textSize(min(width * 0.045, 23));

        text(
            "CHOOSE YOUR STAR",
            width / 2,
            height * 0.145
        );

        // DESCRIPTION
        fill(165, 190, 215);
        textStyle(NORMAL);
        textSize(min(width * 0.028, 14));

        text(
            "Choose your character and enter the tennis court.",
            width / 2,
            height * 0.205
        );

        // CHARACTER GRID
        const columns = 3;
        const mobile = width < 600;

        const cardWidth = min(
            mobile ? width * 0.27 : width * 0.21,
            125
        );

        const cardHeight = min(
            height * 0.115,
            85
        );

        const gapX = mobile ? 9 : 15;
        const gapY = mobile ? 10 : 13;

        const totalWidth =
            columns * cardWidth +
            (columns - 1) * gapX;

        const startX =
            width / 2 -
            totalWidth / 2 +
            cardWidth / 2;

        // Grid moved slightly down.
        const startY = height * 0.365;

        for (let i = 0; i < this.stars.length; i++) {

            const col = i % columns;
            const row = floor(i / columns);

            const x =
                startX +
                col * (cardWidth + gapX);

            const y =
                startY +
                row * (cardHeight + gapY);

            const selected = i === this.selectedStar;
            const c = this.starColors[i];

            // CARD BACKGROUND
            noStroke();

            if (selected) {
                fill(c[0], c[1], c[2], 48);
            } else {
                fill(20, 32, 49, 245);
            }

            rect(
                x - cardWidth / 2,
                y - cardHeight / 2,
                cardWidth,
                cardHeight,
                12
            );

            // CARD BORDER
            noFill();

            if (selected) {
                stroke(c[0], c[1], c[2]);
                strokeWeight(2);
            } else {
                stroke(75, 100, 130);
                strokeWeight(1);
            }

            rect(
                x - cardWidth / 2,
                y - cardHeight / 2,
                cardWidth,
                cardHeight,
                12
            );

            // CHARACTER ILLUSTRATION
            this.drawMiniCharacter(
                x,
                y - cardHeight * 0.12,
                c,
                selected
            );

            // STAR CODE
            noStroke();
            fill(255);
            textStyle(BOLD);
            textSize(mobile ? 12 : 14);

            text(
                this.stars[i],
                x,
                y + cardHeight * 0.32
            );

            // SELECTION INDICATOR
            if (selected) {
                fill(c[0], c[1], c[2]);

                circle(
                    x + cardWidth * 0.38,
                    y - cardHeight * 0.35,
                    7
                );
            }

            // CLICK AREA
            this.hitboxes.push({
                x: x - cardWidth / 2,
                y: y - cardHeight / 2,
                w: cardWidth,
                h: cardHeight,
                action: "select",
                index: i
            });
        }

        // SELECTED CHARACTER
        const selectedColor =
            this.starColors[this.selectedStar];

        fill(
            selectedColor[0],
            selectedColor[1],
            selectedColor[2]
        );

        textStyle(BOLD);
        textSize(min(width * 0.038, 18));

        text(
            "PLAYER: " + this.stars[this.selectedStar],
            width / 2,
            height * 0.785
        );

        // EXTRA DESCRIPTION
        fill(160, 185, 210);
        textStyle(NORMAL);
        textSize(min(width * 0.026, 12));

        text(
            "Your opponent will be another Star.",
            width / 2,
            height * 0.825
        );

        // START BUTTON
        const buttonW = min(width * 0.48, 235);
        const buttonH = 42;
        const buttonY = height * 0.92;

        noStroke();
        fill(90, 190, 240);

        rect(
            width / 2 - buttonW / 2,
            buttonY - buttonH / 2,
            buttonW,
            buttonH,
            22
        );

        fill(5, 15, 27);
        textStyle(BOLD);
        textSize(12);

        text(
            "ENTER THE COURT",
            width / 2,
            buttonY
        );

        this.hitboxes.push({
            x: width / 2 - buttonW / 2,
            y: buttonY - buttonH / 2,
            w: buttonW,
            h: buttonH,
            action: "start"
        });
    }


    // =========================================
    // MINI CHARACTER
    // =========================================

    drawMiniCharacter(x, y, color, selected) {
        push();

        translate(x, y);

        const s = 0.68;
        scale(s);

        stroke(color[0], color[1], color[2]);
        strokeWeight(3);
        strokeCap(ROUND);
        noFill();

        // HEAD
        circle(0, -23, 13);

        // BODY
        line(0, -16, 0, 3);

        // ARMS
        line(0, -12, -12, -2);
        line(0, -12, 12, -2);

        // LEGS
        line(0, 3, -9, 17);
        line(0, 3, 9, 17);

        // RACKET
        stroke(230, 240, 255);
        strokeWeight(1.5);

        line(12, -3, 19, -15);

        noFill();
        ellipse(21, -18, 8, 12);

        pop();
    }


    // =========================================
    // START MATCH
    // =========================================

    startMatch() {

        this.playerIndex = this.selectedStar;
        this.playerStar = this.stars[this.playerIndex];

        this.botIndex =
            (this.playerIndex + 1) % this.stars.length;

        this.botStar = this.stars[this.botIndex];

        this.playerHits = 0;
        this.playerScore = 0;
        this.botScore = 0;

        this.lastPoint = "";

        this.groundY = height * 0.77;
        this.courtLeft = width * 0.07;
        this.courtRight = width * 0.93;
        this.netX = width * 0.5;

        this.playerX = width * 0.25;
        this.playerY = this.groundY;
        this.playerVy = 0;

        this.botX = width * 0.75;
        this.botY = this.groundY;
        this.botVy = 0;

        this.swingTimer = 0;
        this.botSwingTimer = 0;

        this.hitCooldown = 0;
        this.botCooldown = 0;

        this.hitKeyWasDown = false;
        this.gameTime = 0;
        this.pointPause = 0;

        this.state = "playing";

        this.message = "GET READY!";
        this.messageTimer = 80;

        this.resetBall();
    }


    // =========================================
    // RESET BALL
    // BALL STARTS FROM ABOVE
    // =========================================

    resetBall() {

        // Alternate serve direction.
        const serveToPlayer =
            (this.playerScore + this.botScore) % 2 === 0;

        this.ballX = this.netX;
        this.ballY = height * 0.30;

        if (serveToPlayer) {
            this.ballVX = -3.8;
        } else {
            this.ballVX = 3.8;
        }

        this.ballVY = 1.0;
        this.ballActive = true;

        this.hitCooldown = 18;
        this.botCooldown = 25;
    }


    // =========================================
    // PLAYER UPDATE
    // =========================================

    updatePlayer() {

        let movement = 0;

        if (
            keyIsDown(LEFT_ARROW) ||
            keyIsDown(65)
        ) {
            movement--;
        }

        if (
            keyIsDown(RIGHT_ARROW) ||
            keyIsDown(68)
        ) {
            movement++;
        }

        // TOUCH MOVEMENT
        if (mouseIsPressed) {

            const controlY = height * 0.91;

            if (
                mouseY > controlY - 30 &&
                mouseY < controlY + 30
            ) {

                if (mouseX < width * 0.18) {
                    movement--;
                }

                if (
                    mouseX > width * 0.18 &&
                    mouseX < width * 0.35
                ) {
                    movement++;
                }
            }
        }

        this.playerX += movement * this.playerSpeed;

        this.playerX = constrain(
            this.playerX,
            this.courtLeft + 20,
            this.netX - 35
        );

        // JUMP
        if (
            keyIsDown(UP_ARROW) ||
            keyIsDown(87) ||
            keyIsDown(32)
        ) {
            if (this.playerY >= this.groundY) {
                this.playerVy = -10;
            }
        }

        // GRAVITY
        this.playerY += this.playerVy;
        this.playerVy += 0.55;

        if (this.playerY >= this.groundY) {
            this.playerY = this.groundY;
            this.playerVy = 0;
        }
    }


    // =========================================
    // BOT UPDATE
    // =========================================

    updateBot() {

        if (!this.ballActive) return;

        // Bot follows the ball when it approaches its side.
        let targetX = width * 0.76;

        if (
            this.ballX > this.netX &&
            this.ballVX > 0
        ) {
            targetX = this.ballX + 12;
        }

        targetX = constrain(
            targetX,
            this.netX + 35,
            this.courtRight - 25
        );

        this.botX += constrain(
            targetX - this.botX,
            -3.8,
            3.8
        );

        // Bot jump
        if (
            this.ballX > this.netX &&
            this.ballY < this.groundY - 55 &&
            abs(this.ballX - this.botX) < 75
        ) {
            if (this.botY >= this.groundY) {
                this.botVy = -9;
            }
        }

        this.botY += this.botVy;
        this.botVy += 0.55;

        if (this.botY >= this.groundY) {
            this.botY = this.groundY;
            this.botVy = 0;
        }
    }


    // =========================================
    // BALL UPDATE
    // =========================================

    updateBall() {

        if (!this.ballActive) return;

        const previousX = this.ballX;

        this.ballX += this.ballVX;
        this.ballY += this.ballVY;

        this.ballVY += 0.13;

        // CEILING
        if (this.ballY < height * 0.13) {
            this.ballY = height * 0.13;
            this.ballVY = abs(this.ballVY) * 0.65;
        }

        // NET: NO STUCK BALLS
        // The ball passes over the net if it is high enough.
        // A low ball touching the net is deflected down.
        const netTop = this.groundY - height * 0.19;

        const crossedNet =
            (previousX < this.netX && this.ballX >= this.netX) ||
            (previousX > this.netX && this.ballX <= this.netX);

        if (crossedNet && this.ballY > netTop - this.ballRadius) {

            // Push the ball away from the net.
            this.ballX =
                this.netX +
                (this.ballVX > 0 ? 5 : -5);

            this.ballVY = max(this.ballVY, 2.8);

            // Send it back toward the side it came from.
            this.ballVX *= -0.45;
        }

        // PLAYER HIT DETECTION
        if (
            this.ballVX < 0 &&
            this.ballX < this.netX &&
            this.hitCooldown <= 0
        ) {
            const playerDistance = dist(
                this.ballX,
                this.ballY,
                this.playerX + 18,
                this.playerY - 40
            );

            if (playerDistance < 43) {
                this.playerHit();
            }
        }

        // BOT HIT DETECTION
        if (
            this.ballVX > 0 &&
            this.ballX > this.netX &&
            this.botCooldown <= 0
        ) {
            const botDistance = dist(
                this.ballX,
                this.ballY,
                this.botX - 18,
                this.botY - 40
            );

            if (botDistance < 48) {
                this.botReturn();
            }
        }

        // BALL TOUCHES THE FLOOR
        if (this.ballY + this.ballRadius >= this.groundY) {

            this.ballY = this.groundY - this.ballRadius;

            this.awardPoint();

            return;
        }

        // OUT OF COURT - AWARD POINT TO OPPONENT
        if (this.ballX < this.courtLeft - 15) {

            this.awardPoint("bot");
            return;
        }

        if (this.ballX > this.courtRight + 15) {

            this.awardPoint("player");
            return;
        }

        // SAFETY: PREVENT BALL FROM FREEZING
        if (abs(this.ballVX) < 1.2) {
            this.ballVX =
                this.ballVX < 0 ? -2.5 : 2.5;
        }

        if (this.hitCooldown > 0) {
            this.hitCooldown--;
        }

        if (this.botCooldown > 0) {
            this.botCooldown--;
        }
    }


    // =========================================
    // AWARD POINT
    // =========================================

    awardPoint(explicitWinner = null) {

        if (this.pointPause > 0) return;

        let winner = explicitWinner;

        if (!winner) {

            // Determine which side the ball landed on.
            if (this.ballX < this.netX) {
                winner = "bot";
            } else {
                winner = "player";
            }
        }

        if (winner === "player") {

            this.playerScore++;

            this.message =
                this.playerStar + " SCORES! +1";

        } else {

            this.botScore++;

            this.message =
                this.botStar + " SCORES! +1";
        }

        this.lastPoint = winner;

        this.messageTimer = 85;

        this.pointPause = 55;

        this.ballActive = false;

        this.swingTimer = 0;
        this.botSwingTimer = 0;
    }


    // =========================================
    // BOT RETURN
    // =========================================

    botReturn() {

        this.botSwingTimer = 15;
        this.botCooldown = 35;

        // Stronger upward shot.
        // This helps the ball clear the net.
        this.ballVX = -5.0;
        this.ballVY = -5.8;

        this.message = this.botStar + " RETURNS!";
        this.messageTimer = 40;
    }


    // =========================================
    // KEYBOARD HIT
    // =========================================

    updateKeyboard() {

        const hitDown =
            keyIsDown(74) ||
            keyIsDown(13);

        if (hitDown && !this.hitKeyWasDown) {
            this.playerHit();
        }

        this.hitKeyWasDown = hitDown;
    }


    // =========================================
    // PLAYER HIT
    // =========================================

    playerHit() {

        if (
            this.state !== "playing" ||
            this.hitCooldown > 0 ||
            !this.ballActive
        ) {
            return;
        }

        const distance = dist(
            this.playerX,
            this.playerY - 35,
            this.ballX,
            this.ballY
        );

        if (
            distance < 105 &&
            this.ballVX < 0 &&
            this.ballX < this.netX
        ) {
            this.successfulHit();
        } else {
            this.swingTimer = 9;
            this.message = "MISS!";
            this.messageTimer = 25;
        }
    }


    // =========================================
    // SUCCESSFUL HIT
    // =========================================

    successfulHit() {

        this.playerHits++;

        this.swingTimer = 15;
        this.hitCooldown = 32;

        // Ball travels toward opponent with a high arc.
        this.ballVX = 5.2;
        this.ballVY = -6.0;

        this.message =
            "NICE HIT! " +
            this.playerHits +
            " / " +
            this.targetHits;

        if (this.playerHits >= this.targetHits) {
            this.message =
                "TARGET REACHED! KEEP PLAYING!";
        }

        this.messageTimer = 65;
    }


    // =========================================
    // TIMERS
    // =========================================

    updateTimers() {

        if (this.swingTimer > 0) {
            this.swingTimer--;
        }

        if (this.botSwingTimer > 0) {
            this.botSwingTimer--;
        }

        if (this.messageTimer > 0) {
            this.messageTimer--;
        }
    }


    // =========================================
    // DRAW COURT
    // =========================================

    drawCourt() {

        this.groundY = height * 0.77;
        this.courtLeft = width * 0.07;
        this.courtRight = width * 0.93;
        this.netX = width * 0.5;

        noStroke();

        fill(18, 75, 88);

        rect(
            this.courtLeft,
            this.groundY,
            this.courtRight - this.courtLeft,
            height * 0.23
        );

        fill(25, 105, 120);

        rect(
            this.courtLeft + 18,
            this.groundY + 15,
            this.courtRight - this.courtLeft - 36,
            height * 0.18
        );

        // COURT LINES
        stroke(225, 245, 245, 180);
        strokeWeight(2);
        noFill();

        rect(
            this.courtLeft,
            this.groundY,
            this.courtRight - this.courtLeft,
            height * 0.23
        );

        line(
            this.netX,
            this.groundY,
            this.netX,
            height
        );

        line(
            this.courtLeft + 18,
            this.groundY + height * 0.11,
            this.courtRight - 18,
            this.groundY + height * 0.11
        );
    }


    // =========================================
    // DRAW NET
    // =========================================

    drawNet() {

        const netTop =
            this.groundY - height * 0.19;

        stroke(220, 230, 240, 180);
        strokeWeight(2);

        line(
            this.netX,
            netTop,
            this.netX,
            this.groundY
        );

        stroke(220, 230, 240, 65);
        strokeWeight(1);

        for (
            let y = netTop;
            y < this.groundY;
            y += 10
        ) {
            line(
                this.netX - 8,
                y,
                this.netX + 8,
                y
            );
        }
    }


    // =========================================
    // AUDIENCE
    // =========================================

    drawAudience() {

        const audience = this.stars.filter(
            star =>
                star !== this.playerStar &&
                star !== this.botStar
        );

        const startX = width * 0.12;
        const endX = width * 0.88;
        const y = height * 0.34;

        for (let i = 0; i < audience.length; i++) {

            const x = map(
                i,
                0,
                audience.length - 1,
                startX,
                endX
            );

            const index =
                this.stars.indexOf(audience[i]);

            const c = this.starColors[index];

            this.drawMiniCharacter(
                x,
                y,
                c,
                false
            );

            noStroke();
            fill(185, 205, 225);

            textAlign(CENTER, CENTER);
            textStyle(BOLD);
            textSize(10);

            text(
                audience[i],
                x,
                y + 29
            );
        }

        fill(125, 150, 180);
        textStyle(NORMAL);
        textSize(10);

        text(
            "THE REST OF THE STARS ARE WATCHING",
            width / 2,
            height * 0.43
        );
    }


    // =========================================
    // CHARACTERS
    // =========================================

    drawCharacters() {

        this.drawStickman(
            this.playerX,
            this.playerY,
            1,
            this.starColors[this.playerIndex],
            this.swingTimer
        );

        this.drawStickman(
            this.botX,
            this.botY,
            1,
            this.starColors[this.botIndex],
            this.botSwingTimer
        );

        this.drawNameTag(
            this.playerX,
            this.playerY - 100,
            this.playerStar,
            this.starColors[this.playerIndex]
        );

        this.drawNameTag(
            this.botX,
            this.botY - 100,
            this.botStar,
            this.starColors[this.botIndex]
        );
    }


    // =========================================
    // STICKMAN
    // =========================================

    drawStickman(
        x,
        y,
        characterScale,
        color,
        swing
    ) {

        push();

        translate(x, y);
        scale(characterScale);

        stroke(color[0], color[1], color[2]);
        strokeWeight(3);
        strokeCap(ROUND);
        noFill();

        // HEAD
        circle(0, -57, 19);

        // BODY
        line(0, -47, 0, -18);

        // ARMS
        if (swing > 0) {

            line(0, -42, 20, -62);
            line(0, -42, -14, -28);

        } else {

            line(0, -42, -16, -28);
            line(0, -42, 16, -28);
        }

        // LEGS
        line(0, -18, -12, 0);
        line(0, -18, 12, 0);

        // RACKET
        stroke(235, 240, 255);
        strokeWeight(2);

        line(18, -45, 30, -64);

        noFill();
        ellipse(32, -68, 12, 17);

        pop();
    }


    // =========================================
    // NAME TAG
    // =========================================

    drawNameTag(x, y, name, color) {

        noStroke();

        fill(
            color[0],
            color[1],
            color[2],
            220
        );

        rect(
            x - 25,
            y - 11,
            50,
            22,
            10
        );

        fill(10, 20, 30);

        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(11);

        text(name, x, y);
    }


    // =========================================
    // BALL
    // =========================================

    drawBall() {

        if (!this.ballActive) return;

        noStroke();

        fill(210, 255, 80, 40);

        circle(
            this.ballX,
            this.ballY,
            27
        );

        fill(220, 255, 90);

        circle(
            this.ballX,
            this.ballY,
            this.ballRadius * 2
        );

        stroke(100, 140, 50);
        strokeWeight(1);
        noFill();

        arc(
            this.ballX,
            this.ballY,
            11,
            15,
            -HALF_PI,
            HALF_PI
        );
    }


    // =========================================
    // SCORE
    // =========================================

    drawScore() {

        // MATCH SCORE
        fill(255);
        noStroke();

        textAlign(CENTER, CENTER);
        textStyle(BOLD);

        textSize(min(width * 0.065, 32));

        text(
            this.playerScore +
            "  -  " +
            this.botScore,
            width / 2,
            height * 0.10
        );

        fill(155, 180, 205);
        textStyle(NORMAL);
        textSize(11);

        text(
            "MATCH SCORE",
            width / 2,
            height * 0.145
        );

        // PLAYER
        fill(
            this.starColors[this.playerIndex][0],
            this.starColors[this.playerIndex][1],
            this.starColors[this.playerIndex][2]
        );

        textStyle(BOLD);
        textSize(12);

        text(
            this.playerStar,
            width * 0.22,
            height * 0.10
        );

        // BOT
        fill(
            this.starColors[this.botIndex][0],
            this.starColors[this.botIndex][1],
            this.starColors[this.botIndex][2]
        );

        text(
            this.botStar,
            width * 0.78,
            height * 0.10
        );

        // HIT PROGRESS
        fill(220, 235, 250);
        textStyle(NORMAL);
        textSize(10);

        text(
            "HITS: " +
            this.playerHits +
            " / " +
            this.targetHits,
            width / 2,
            height * 0.175
        );
    }


    // =========================================
    // MESSAGE
    // =========================================

    drawMessage() {

        if (this.messageTimer <= 0) return;

        fill(255);
        noStroke();

        textAlign(CENTER, CENTER);
        textStyle(BOLD);

        textSize(min(width * 0.04, 20));

        text(
            this.message,
            width / 2,
            height * 0.23
        );
    }


    // =========================================
    // MOBILE CONTROLS
    // =========================================

    drawMobileControls() {

        if (this.state !== "playing") return;

        const y = height * 0.91;
        const size = 43;

        this.drawControlButton(
            width * 0.10,
            y,
            size,
            "◀"
        );

        this.drawControlButton(
            width * 0.25,
            y,
            size,
            "▶"
        );

        this.drawControlButton(
            width * 0.75,
            y,
            size,
            "↑"
        );

        this.drawControlButton(
            width * 0.90,
            y,
            size,
            "HIT"
        );
    }


    // =========================================
    // CONTROL BUTTON
    // =========================================

    drawControlButton(x, y, size, label) {

        noStroke();
        fill(20, 35, 55, 220);

        circle(x, y, size);

        stroke(110, 160, 190);
        strokeWeight(1);
        noFill();

        circle(x, y, size);

        noStroke();
        fill(235, 245, 255);

        textAlign(CENTER, CENTER);
        textStyle(BOLD);

        textSize(label === "HIT" ? 10 : 17);

        text(label, x, y);
    }


    // =========================================
    // MOUSE / TOUCH INPUT
    // =========================================

    mousePressed() {

        const x = mouseX;
        const y = mouseY;

        if (this.state === "playing") {

            const controlY = height * 0.91;

            // HIT BUTTON
            if (
                dist(
                    x,
                    y,
                    width * 0.90,
                    controlY
                ) < 30
            ) {
                this.playerHit();
                return;
            }

            // JUMP BUTTON
            if (
                dist(
                    x,
                    y,
                    width * 0.75,
                    controlY
                ) < 30
            ) {
                if (this.playerY >= this.groundY) {
                    this.playerVy = -10;
                }

                return;
            }

            // MOVEMENT BUTTONS
            if (
                y > controlY - 30 &&
                y < controlY + 30 &&
                x < width * 0.35
            ) {
                return;
            }

            // DESKTOP CLICK TO HIT
            this.playerHit();
            return;
        }

        // CHARACTER SELECTION
        for (
            let i = this.hitboxes.length - 1;
            i >= 0;
            i--
        ) {

            const box = this.hitboxes[i];

            if (
                x >= box.x &&
                x <= box.x + box.w &&
                y >= box.y &&
                y <= box.y + box.h
            ) {
                this.handleHitbox(box);
                return;
            }
        }
    }


    // =========================================
    // HITBOX ACTIONS
    // =========================================

    handleHitbox(box) {

        if (box.action === "select") {
            this.selectedStar = box.index;
            return;
        }

        if (box.action === "start") {
            this.startMatch();
            return;
        }
    }


    // =========================================
    // CONTINUE CONDITION
    // =========================================

    canContinue() {

        // Three successful hits unlock continuation.
        // The match itself never ends automatically.
        return this.playerHits >= this.targetHits;
    }

}
