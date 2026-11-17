
class CarSingalongScene {

    constructor() {

        // =====================================
        // SCENE INFORMATION
        // =====================================

        this.month = "NOVEMBER 2026";
        this.title = "CAR SING-ALONG";
        this.subtitle = "Three cars, one playlist, and everyone singing along.";
        this.buttonText = "CONTINUE";

        // =====================================
        // ANIMATION
        // =====================================

        this.time = 0;
        this.sceneryOffset = 0;
        this.musicOffset = 0;

        this.musicPlaying = true;
        this.trackIndex = 0;

        // =====================================
        // PLAYLIST
        // =====================================

        this.playlist = [
            "GALAU PLAYLIST 01",
            "GALAU PLAYLIST 02",
            "GALAU PLAYLIST 03",
            "GALAU PLAYLIST 04",
            "GALAU PLAYLIST 05"
        ];

        // =====================================
        // MUSIC NOTES
        // =====================================

        this.notes = [];

        // =====================================
        // INTERACTION
        // =====================================

        this.radioButton = null;
        this.nextTrackButton = null;

        this.message = "SING IT LOUD, EVEN IF IT HURTS";

    }


    // =========================================
    // ENTER SCENE
    // =========================================

    enter() {

        this.time = 0;
        this.sceneryOffset = 0;
        this.musicOffset = 0;

        this.musicPlaying = true;
        this.trackIndex = 0;

        this.notes = [];

        this.message = "SING IT LOUD, EVEN IF IT HURTS";

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.015;
        this.sceneryOffset += 1.6;

        if (this.sceneryOffset > width) {
            this.sceneryOffset = 0;
        }

        if (this.musicPlaying) {
            this.musicOffset += 0.12;
        }

        if (
            this.musicPlaying &&
            frameCount % 22 === 0
        ) {

            this.notes.push({

                x: random(
                    width * 0.25,
                    width * 0.75
                ),

                y: height * 0.62,

                speed: random(0.7, 1.6),

                size: random(14, 25),

                symbol: random(["♪", "♫", "♬"])

            });

        }

        for (let note of this.notes) {

            note.y -= note.speed;

            note.x += sin(
                this.time * 3 + note.y
            ) * 0.5;

        }

        this.notes = this.notes.filter(
            note => note.y > height * 0.12
        );

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.radioButton = null;
        this.nextTrackButton = null;

        this.drawOutsideBackground();
        this.drawLandscape();
        this.drawClouds();
        this.drawWindowFrame();
        this.drawFriends();
        this.drawDashboard();
        this.drawRadio();
        this.drawMusicNotes();
        this.drawInformation();

    }


    // =========================================
    // OUTSIDE BACKGROUND
    // =========================================

    drawOutsideBackground() {

        noStroke();

        let topColor = color(16, 36, 62);
        let bottomColor = color(116, 159, 177);

        for (let y = 0; y < height * 0.65; y += 3) {

            let amount = map(
                y,
                0,
                height * 0.65,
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

            rect(0, y, width, 4);

        }

    }


    // =========================================
    // LANDSCAPE
    // =========================================

    drawLandscape() {

        noStroke();

        fill(74, 107, 122);

        beginShape();

        vertex(0, height * 0.48);

        vertex(width * 0.15, height * 0.25);
        vertex(width * 0.33, height * 0.45);
        vertex(width * 0.52, height * 0.24);
        vertex(width * 0.72, height * 0.44);
        vertex(width * 0.90, height * 0.28);
        vertex(width, height * 0.43);

        vertex(width, height * 0.65);
        vertex(0, height * 0.65);

        endShape(CLOSE);

        fill(37, 103, 77);

        beginShape();

        vertex(0, height * 0.49);

        vertex(width * 0.22, height * 0.46);
        vertex(width * 0.43, height * 0.53);
        vertex(width * 0.67, height * 0.45);
        vertex(width, height * 0.51);

        vertex(width, height * 0.70);
        vertex(0, height * 0.70);

        endShape(CLOSE);

        fill(30, 80, 59);

        rect(
            0,
            height * 0.60,
            width,
            height * 0.12
        );

        for (let i = 0; i < 9; i++) {

            let spacing = width / 8;

            let x = (
                i * spacing -
                this.sceneryOffset * 1.8
            ) % (width + spacing);

            if (x < 0) {
                x += width + spacing;
            }

            let treeY = height * 0.60;

            let treeSize = map(
                i % 4,
                0,
                3,
                35,
                70
            );

            this.drawOutsideTree(
                x,
                treeY,
                treeSize
            );

        }

    }


    // =========================================
    // OUTSIDE TREE
    // =========================================

    drawOutsideTree(x, y, size) {

        noStroke();

        fill(67, 48, 37);

        rect(
            x - size * 0.06,
            y,
            size * 0.12,
            size * 0.45
        );

        fill(17, 65, 49);

        triangle(
            x,
            y - size,
            x - size * 0.45,
            y + size * 0.12,
            x + size * 0.45,
            y + size * 0.12
        );

        fill(29, 88, 60);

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
    // CLOUDS
    // =========================================

    drawClouds() {

        noStroke();

        fill(255, 255, 255, 80);

        for (let i = 0; i < 4; i++) {

            let x = (
                i * width * 0.35 +
                this.sceneryOffset * 0.25
            ) % (width + 150);

            let y = height * (0.20 + i * 0.035);

            ellipse(x, y, 65, 22);
            ellipse(x + 22, y - 9, 45, 28);
            ellipse(x + 42, y, 60, 20);

        }

    }


    // =========================================
    // WINDOW FRAME
    // =========================================

    drawWindowFrame() {

        noFill();

        stroke(20, 23, 30);

        strokeWeight(
            constrain(width * 0.035, 12, 28)
        );

        rect(
            width * 0.08,
            height * 0.09,
            width * 0.84,
            height * 0.58,
            28
        );

        noStroke();

        fill(255, 255, 255, 22);

        beginShape();

        vertex(width * 0.15, height * 0.11);
        vertex(width * 0.28, height * 0.11);
        vertex(width * 0.17, height * 0.49);
        vertex(width * 0.10, height * 0.55);

        endShape(CLOSE);

        stroke(21, 28, 38);
        strokeWeight(7);

        line(
            width * 0.50,
            height * 0.10,
            width * 0.50,
            height * 0.66
        );

        noStroke();

    }


    // =========================================
    // FRIENDS INSIDE THE CAR
    // =========================================

    drawFriends() {

        noStroke();

        fill(24, 26, 35);

        rect(
            width * 0.12,
            height * 0.50,
            width * 0.26,
            height * 0.25,
            25,
            25,
            0,
            0
        );

        rect(
            width * 0.62,
            height * 0.50,
            width * 0.26,
            height * 0.25,
            25,
            25,
            0,
            0
        );

        this.drawPassenger(
            width * 0.25,
            height * 0.48,
            0.90,
            true
        );

        this.drawPassenger(
            width * 0.75,
            height * 0.48,
            0.90,
            false
        );

        this.drawPassenger(
            width * 0.50,
            height * 0.54,
            0.67,
            true
        );

    }


    // =========================================
    // PASSENGER
    // =========================================

    drawPassenger(x, y, passengerScale, singing) {

        push();

        translate(x, y);

        let s = constrain(passengerScale, 0.4, 1.2);

        // Head

        noStroke();

        fill(26, 29, 38);

        ellipse(
            0,
            -35 * s,
            43 * s,
            49 * s
        );

        // Body

        fill(31, 39, 52);

        ellipse(
            0,
            27 * s,
            80 * s,
            105 * s
        );

        // Hair detail

        fill(12, 17, 24);

        arc(
            0,
            -44 * s,
            44 * s,
            30 * s,
            PI,
            TWO_PI
        );

        // Singing visual

        if (singing && this.musicPlaying) {

            fill(255, 210, 140);

            textAlign(CENTER, CENTER);

            textSize(20 * s);

            text(
                "♪",
                31 * s,
                -75 * s - sin(this.time * 5) * 7
            );

        }

        pop();

    }


    // =========================================
    // DASHBOARD
    // =========================================

    drawDashboard() {

        noStroke();

        fill(13, 18, 27);

        beginShape();

        vertex(0, height * 0.72);
        vertex(width * 0.15, height * 0.68);
        vertex(width * 0.85, height * 0.68);
        vertex(width, height * 0.72);

        vertex(width, height);
        vertex(0, height);

        endShape(CLOSE);

        fill(46, 55, 69, 150);

        rect(
            width * 0.04,
            height * 0.75,
            width * 0.92,
            height * 0.03,
            10
        );

        fill(255, 173, 94, 180);

        circle(width * 0.17, height * 0.82, 7);
        circle(width * 0.21, height * 0.82, 7);
        circle(width * 0.25, height * 0.82, 7);

        noFill();

        stroke(36, 43, 55);
        strokeWeight(12);

        arc(
            width * 0.50,
            height * 0.96,
            width * 0.33,
            height * 0.32,
            PI,
            TWO_PI
        );

        noStroke();

    }


    // =========================================
    // RADIO
    // =========================================

    drawRadio() {

        let panelX = width * 0.34;
        let panelY = height * 0.78;

        let panelW = width * 0.32;
        let panelH = height * 0.15;

        fill(30, 38, 52);

        stroke(77, 91, 107);
        strokeWeight(1);

        rect(
            panelX,
            panelY,
            panelW,
            panelH,
            12
        );

        noStroke();

        fill(255, 220, 158);

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.022, 10, 14)
        );

        text(
            this.playlist[this.trackIndex],
            width * 0.50,
            height * 0.805
        );

        this.drawEqualizer(
            width * 0.50,
            height * 0.85
        );

        // Play / Pause

        let buttonX = width * 0.43;
        let buttonY = height * 0.895;

        fill(
            this.musicPlaying
                ? color(90, 170, 128)
                : color(110, 120, 140)
        );

        circle(buttonX, buttonY, 26);

        fill(255);

        textSize(12);

        text(
            this.musicPlaying ? "Ⅱ" : "▶",
            buttonX,
            buttonY + 1
        );

        this.radioButton = {
            x: buttonX,
            y: buttonY,
            r: 22
        };

        // Next track

        let nextX = width * 0.57;

        fill(74, 104, 142);

        circle(nextX, buttonY, 26);

        fill(255);

        textSize(15);

        text("»", nextX, buttonY);

        this.nextTrackButton = {
            x: nextX,
            y: buttonY,
            r: 22
        };

    }


    // =========================================
    // EQUALIZER
    // =========================================

    drawEqualizer(centerX, centerY) {

        let barCount = 15;
        let barWidth = 4;
        let spacing = 7;

        for (let i = 0; i < barCount; i++) {

            let barHeight = 3;

            if (this.musicPlaying) {

                barHeight =
                    4 +
                    abs(
                        sin(
                            this.musicOffset * 5 +
                            i * 0.65
                        )
                    ) * 17;

            }

            let x =
                centerX -
                ((barCount - 1) * spacing) / 2 +
                i * spacing;

            fill(
                lerpColor(
                    color(91, 196, 145),
                    color(248, 190, 116),
                    i / barCount
                )
            );

            rect(
                x,
                centerY - barHeight / 2,
                barWidth,
                barHeight,
                3
            );

        }

    }


    // =========================================
    // MUSIC NOTES
    // =========================================

    drawMusicNotes() {

        if (!this.musicPlaying) {
            return;
        }

        textAlign(CENTER, CENTER);
        noStroke();

        for (let note of this.notes) {

            fill(255, 218, 157, 210);

            textSize(note.size);

            text(
                note.symbol,
                note.x,
                note.y
            );

        }

    }


    // =========================================
    // INFORMATION
    // =========================================

    drawInformation() {

        fill(255);

        noStroke();

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.025, 12, 17)
        );

        text(
            "CAR SING-ALONG",
            width / 2,
            height * 0.045
        );

        fill(255, 221, 160);

        textSize(
            constrain(width * 0.023, 11, 15)
        );

        text(
            this.message,
            width / 2,
            height * 0.965
        );

    }


    // =========================================
    // MOUSE PRESSED
    // =========================================

    mousePressed() {

        if (!this.radioButton || !this.nextTrackButton) {
            return;
        }

        // Play / Pause

        let playDistance = dist(
            mouseX,
            mouseY,
            this.radioButton.x,
            this.radioButton.y
        );

        if (playDistance < this.radioButton.r) {

            this.musicPlaying = !this.musicPlaying;

            this.message = this.musicPlaying
                ? "THE MUSIC IS BACK ON"
                : "A LITTLE MOMENT OF SILENCE";

            return;

        }

        // Next track

        let nextDistance = dist(
            mouseX,
            mouseY,
            this.nextTrackButton.x,
            this.nextTrackButton.y
        );

        if (nextDistance < this.nextTrackButton.r) {

            this.trackIndex++;

            if (this.trackIndex >= this.playlist.length) {
                this.trackIndex = 0;
            }

            this.musicPlaying = true;

            this.message = "NEXT SONG, SAME MEMORIES";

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

        this.notes = [];

        this.radioButton = null;
        this.nextTrackButton = null;

    }

}
