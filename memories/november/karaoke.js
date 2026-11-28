class KaraokeScene {
    constructor() {
        this.title = "Karaoke Night";
        this.subtitle = "One microphone, one TV, and a room full of singers";

        this.participants = [
            "KI", "PU", "GE", "SA",
            "AR", "ZA", "AD", "ST"
        ];

        this.mainSinger = "ST";
        this.songTitle = "ARJUNA";
        this.artist = "DEWA 19";

        this.started = false;
        this.finished = false;

        this.score = 0;
        this.combo = 0;
        this.bestCombo = 0;
        this.hits = 0;
        this.misses = 0;
        this.perfects = 0;
        this.goods = 0;

        this.gameDuration = 45;
        this.gameTimer = 0;
        this.notes = [];
        this.spawnTimer = 0;
        this.spawnInterval = 0.82;
        this.noteSpeed = 250;
        this.hitLineY = 0;
        this.laneCenters = [];
        this.lastHitMessage = "";
        this.messageTimer = 0;
        this.messageColor = [255, 255, 255];

        this.floatingNotes = [];
        this.roomLights = [];
        this.animationFrame = 0;

        this.buttonBounds = {
            x: 0,
            y: 0,
            w: 0,
            h: 0
        };
    }

    enter() {
        this.started = false;
        this.finished = false;

        this.score = 0;
        this.combo = 0;
        this.bestCombo = 0;
        this.hits = 0;
        this.misses = 0;
        this.perfects = 0;
        this.goods = 0;

        this.gameTimer = 0;
        this.notes = [];
        this.spawnTimer = 0;
        this.spawnInterval = 0.82;
        this.noteSpeed = 250;

        this.lastHitMessage = "";
        this.messageTimer = 0;
        this.floatingNotes = [];
        this.animationFrame = 0;
    }

    update() {
        this.animationFrame++;

        if (this.messageTimer > 0) {
            this.messageTimer--;
        }

        if (this.started && !this.finished) {
            let dt = min(deltaTime / 1000, 0.05);
            this.gameTimer += dt;

            // Difficulty gradually increases as the song progresses.
            let progress = this.gameTimer / this.gameDuration;
            this.spawnInterval = max(0.43, 0.82 - progress * 0.30);
            this.noteSpeed = 250 + progress * 115;

            this.spawnTimer += dt;

            if (this.spawnTimer >= this.spawnInterval) {
                this.spawnTimer = 0;
                this.spawnNote();
            }

            this.hitLineY = height * 0.805 - 47;

            for (let i = this.notes.length - 1; i >= 0; i--) {
                let note = this.notes[i];
                note.y += note.speed * dt;

                if (note.y > this.hitLineY + 27) {
                    this.notes.splice(i, 1);
                    this.registerMiss("MISSED NOTE!");
                }
            }

            if (this.gameTimer >= this.gameDuration) {
                this.finishGame();
            }
        }

        this.updateFloatingNotes();
    }

    spawnNote() {
        let lane = floor(random(0, 3));
        let gold = random() < 0.13;

        this.notes.push({
            lane: lane,
            y: height * 0.505,
            speed: this.noteSpeed,
            gold: gold
        });
    }

    registerMiss(message) {
        this.misses++;
        this.combo = 0;
        this.showMessage(message || "MISS! COMBO BROKEN", [255, 105, 115]);
    }

    updateFloatingNotes() {
        if (this.animationFrame % 18 === 0) {
            this.floatingNotes.push({
                x: random(width * 0.25, width * 0.75),
                y: height * 0.48,
                size: random(12, 22),
                speed: random(0.7, 1.5),
                alpha: 230,
                symbol: random(["♪", "♫", "♬"])
            });
        }

        for (let i = this.floatingNotes.length - 1; i >= 0; i--) {
            let note = this.floatingNotes[i];

            note.y -= note.speed;
            note.x += sin(this.animationFrame * 0.03 + i) * 0.5;
            note.alpha -= 1.5;

            if (note.alpha <= 0) {
                this.floatingNotes.splice(i, 1);
            }
        }
    }

    display() {
        background(12, 13, 25);

        this.drawRoom();
        this.drawLights();
        this.drawTV();
        this.drawSofa();
        this.drawParticipants();
        this.drawMicrophone();
        this.drawFloatingNotes();

        if (!this.started) {
            this.drawIntro();
        } else if (!this.finished) {
            this.drawGame();
        } else {
            this.drawResult();
        }
    }

    drawRoom() {
        // Main wall
        noStroke();

        for (let y = 0; y < height * 0.75; y++) {
            let amount = map(y, 0, height * 0.75, 0, 1);

            fill(
                lerp(29, 15, amount),
                lerp(31, 19, amount),
                lerp(52, 35, amount)
            );

            rect(0, y, width, 1);
        }

        // Side wall panels
        fill(21, 22, 38);
        rect(0, 0, width * 0.09, height * 0.76);

        fill(21, 22, 38);
        rect(width * 0.91, 0, width * 0.09, height * 0.76);

        // Decorative wall lights
        fill(100, 65, 35, 100);
        rect(width * 0.11, height * 0.12, 4, height * 0.48);
        rect(width * 0.89, height * 0.12, 4, height * 0.48);

        // Floor
        fill(35, 29, 38);
        rect(0, height * 0.76, width, height * 0.24);

        stroke(75, 59, 58, 100);
        strokeWeight(1);

        for (let i = 0; i < 9; i++) {
            let x = (width / 8) * i;
            line(width / 2, height * 0.76, x, height);
        }

        line(0, height * 0.86, width, height * 0.86);
        line(0, height * 0.94, width, height * 0.94);

        noStroke();

        // Ceiling lights
        for (let i = 0; i < 5; i++) {
            let x = width * (0.15 + i * 0.175);

            fill(120, 90, 170, 35);
            ellipse(x, 0, 95, 35);

            fill(170, 135, 210, 150);
            ellipse(x, 5, 35, 8);
        }
    }

    drawLights() {
        let pulse = sin(this.animationFrame * 0.04) * 30 + 55;

        // Left purple light
        fill(120, 65, 190, pulse);
        ellipse(width * 0.13, height * 0.48, 110, 180);

        // Right blue light
        fill(45, 100, 200, pulse);
        ellipse(width * 0.87, height * 0.48, 110, 180);

        // Small decorative light dots
        for (let i = 0; i < 12; i++) {
            let x = (i * 137 + this.animationFrame * 0.4) % width;
            let y = height * 0.08 + (i % 3) * 15;

            fill(190, 150, 255, 100);
            circle(x, y, 4);
        }
    }

    drawTV() {
        let tvX = width * 0.27;
        let tvY = height * 0.08;
        let tvW = width * 0.46;
        let tvH = height * 0.32;

        // TV outer frame
        fill(5, 6, 12);
        rect(tvX - 9, tvY - 9, tvW + 18, tvH + 18, 12);

        // Screen background
        fill(18, 24, 48);
        rect(tvX, tvY, tvW, tvH, 5);

        // Screen gradient-style bands
        noStroke();

        for (let i = 0; i < 20; i++) {
            let alpha = map(i, 0, 19, 12, 2);

            fill(95, 70, 180, alpha);
            rect(
                tvX,
                tvY + i * tvH / 20,
                tvW,
                tvH / 20
            );
        }

        // Equalizer bars
        let barCount = 24;
        let barWidth = tvW / 36;

        for (let i = 0; i < barCount; i++) {
            let barHeight =
                10 +
                abs(sin(this.animationFrame * 0.08 + i * 0.7)) *
                tvH * 0.19;

            let x = tvX + 20 + i * (barWidth + 4);
            let y = tvY + tvH * 0.72 - barHeight;

            fill(
                90 + i * 4,
                90 + i * 2,
                220,
                190
            );

            rect(x, y, barWidth, barHeight, 3);
        }

        // Song title
        fill(255);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(min(width * 0.027, 25));

        text(
            this.songTitle,
            width / 2,
            tvY + tvH * 0.28
        );

        fill(195, 195, 225);
        textStyle(NORMAL);
        textSize(min(width * 0.012, 12));

        text(
            this.artist,
            width / 2,
            tvY + tvH * 0.45
        );

        // Karaoke label
        fill(190, 160, 255);
        textSize(min(width * 0.011, 11));

        text(
            "NOW SINGING",
            width / 2,
            tvY + tvH * 0.12
        );

        // TV stand
        fill(8, 9, 15);
        rect(width / 2 - 35, tvY + tvH + 9, 70, 8, 3);
        rect(width / 2 - 7, tvY + tvH + 15, 14, 15, 3);
    }

    drawSofa() {
        let sofaY = height * 0.66;

        // Sofa shadow
        fill(0, 0, 0, 90);
        ellipse(width / 2, sofaY + 55, width * 0.66, 35);

        // Sofa back
        fill(64, 42, 76);
        rect(width * 0.19, sofaY - 5, width * 0.62, 70, 18);

        // Sofa seat
        fill(91, 59, 99);
        rect(width * 0.17, sofaY + 40, width * 0.66, 45, 12);

        // Sofa cushions
        fill(118, 77, 120);
        rect(width * 0.22, sofaY + 5, width * 0.16, 53, 10);
        rect(width * 0.42, sofaY + 5, width * 0.16, 53, 10);
        rect(width * 0.62, sofaY + 5, width * 0.16, 53, 10);

        // Sofa arms
        fill(72, 47, 83);
        rect(width * 0.15, sofaY + 25, width * 0.055, 62, 10);
        rect(width * 0.795, sofaY + 25, width * 0.055, 62, 10);
    }

    drawParticipants() {
        let total = this.participants.length;
        let spacing = min(width * 0.073, 68);
        let startX = width / 2 - ((total - 1) * spacing) / 2;

        let baseY = height * 0.69;

        for (let i = 0; i < total; i++) {
            let code = this.participants[i];

            // ST is standing as the main singer
            let isSinger = code === this.mainSinger;

            let x = isSinger
                ? width * 0.84
                : startX + i * spacing;

            let y = isSinger
                ? height * 0.65
                : baseY;

            let bodyColors = [
                [75, 125, 180],
                [190, 115, 105],
                [100, 155, 120],
                [150, 115, 180],
                [190, 155, 90]
            ];

            let bodyColor = bodyColors[i % bodyColors.length];

            let bounce = isSinger
                ? sin(this.animationFrame * 0.12) * 4
                : sin(this.animationFrame * 0.06 + i) * 1.5;

            // Body
            fill(bodyColor[0], bodyColor[1], bodyColor[2]);

            if (isSinger) {
                rect(x - 12, y + bounce, 24, 55, 7);
            } else {
                rect(x - 9, y + bounce, 18, 35, 6);
            }

            // Head
            fill(225, 185, 150);
            circle(x, y - 15 + bounce, isSinger ? 23 : 18);

            // Hair
            fill(42, 31, 29);
            arc(
                x,
                y - 19 + bounce,
                isSinger ? 24 : 19,
                15,
                PI,
                TWO_PI
            );

            // Singer's microphone
            if (isSinger) {
                stroke(210);
                strokeWeight(3);
                line(x - 8, y + 7 + bounce, x - 18, y - 10 + bounce);
                noStroke();

                fill(35, 35, 42);
                rect(x - 21, y - 20 + bounce, 7, 16, 3);

                fill(190, 190, 205);
                circle(x - 17.5, y - 21 + bounce, 10);
            }

            // Participant code
            fill(255);
            textAlign(CENTER, CENTER);
            textSize(isSinger ? 11 : 9);
            textStyle(BOLD);
            text(code, x, y + (isSinger ? 68 : 47));
            textStyle(NORMAL);
        }

        // Singer spotlight
        noFill();
        stroke(180, 135, 255, 65);
        strokeWeight(3);
        ellipse(width * 0.84, height * 0.66, 95, 150);
        noStroke();

        // Singer label
        fill(220, 190, 255);
        textAlign(CENTER);
        textSize(11);
        textStyle(BOLD);
        text("ST • LEAD SINGER", width * 0.84, height * 0.87);
        textStyle(NORMAL);
    }

    drawMicrophone() {
        let x = width * 0.1;
        let y = height * 0.78;

        push();
        translate(x, y);
        rotate(-0.35);

        // Microphone handle
        fill(35, 37, 45);
        rect(-6, -4, 12, 75, 6);

        // Microphone head
        fill(150, 155, 170);
        ellipse(0, -8, 24, 34);

        fill(65, 70, 85);
        ellipse(0, -8, 16, 25);

        // Microphone grille
        stroke(180, 185, 200);
        strokeWeight(1);

        for (let i = 0; i < 5; i++) {
            line(-6, -17 + i * 4, 6, -17 + i * 4);
        }

        noStroke();
        pop();
    }

    drawFloatingNotes() {
        for (let note of this.floatingNotes) {
            fill(200, 175, 255, note.alpha);
            textAlign(CENTER);
            textSize(note.size);
            text(note.symbol, note.x, note.y);
        }
    }

    drawIntro() {
        let panelW = min(width * 0.76, 620);
        let panelH = 205;
        let panelX = width / 2 - panelW / 2;
        let panelY = height * 0.37;

        fill(8, 10, 22, 235);
        rect(panelX, panelY, panelW, panelH, 15);

        stroke(145, 105, 220, 190);
        strokeWeight(2);
        noFill();
        rect(panelX, panelY, panelW, panelH, 15);
        noStroke();

        fill(225, 205, 255);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(22);
        text("KARAOKE RHYTHM CHALLENGE", width / 2, panelY + 27);

        fill(255);
        textSize(15);
        text("ST is ready to sing " + this.songTitle, width / 2, panelY + 58);

        fill(190, 185, 210);
        textStyle(NORMAL);
        textSize(12);
        text("DEWA 19  •  " + this.songTitle, width / 2, panelY + 80);

        fill(220, 215, 245);
        textSize(12);
        text("Hit the notes when they reach the glowing line", width / 2, panelY + 111);

        fill(255, 215, 130);
        textStyle(BOLD);
        textSize(14);
        text("A  =  LEFT       S  =  CENTER       D  =  RIGHT", width / 2, panelY + 139);

        fill(190, 190, 215);
        textStyle(NORMAL);
        textSize(11);
        text("Gold notes give bonus points • Speed increases over time", width / 2, panelY + 162);

        this.buttonBounds = {
            x: width / 2 - 95,
            y: panelY + panelH - 31,
            w: 190,
            h: 38
        };

        fill(105, 75, 165);
        rect(this.buttonBounds.x, this.buttonBounds.y, this.buttonBounds.w, this.buttonBounds.h, 9);

        fill(255);
        textStyle(BOLD);
        textSize(12);
        text("START CHALLENGE", width / 2, this.buttonBounds.y + 19);
        textStyle(NORMAL);
    }

    drawGame() {
        let panelW = min(width * 0.72, 700);
        let panelX = width / 2 - panelW / 2;
        let panelY = height * 0.415;
        let panelH = height * 0.39;

        fill(7, 9, 22, 235);
        rect(panelX, panelY, panelW, panelH, 14);

        stroke(100, 90, 160, 150);
        strokeWeight(1.5);
        noFill();
        rect(panelX, panelY, panelW, panelH, 14);
        noStroke();

        let remaining = max(0, ceil(this.gameDuration - this.gameTimer));

        let level = this.gameTimer < 15 ? "LEVEL 1 • WARM UP" :
                    this.gameTimer < 30 ? "LEVEL 2 • FASTER" :
                    "LEVEL 3 • INTENSE";

        fill(255);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(15);
        text("SCORE  " + this.score, width / 2, panelY + 22);

        fill(255, 215, 130);
        textSize(11);
        text(level + "     •     TIME " + remaining + "s", width / 2, panelY + 43);

        let laneW = min(panelW * 0.22, 135);
        let gap = laneW * 0.16;
        let totalW = laneW * 3 + gap * 2;
        let startX = width / 2 - totalW / 2;
        let topY = panelY + 61;

        this.hitLineY = panelY + panelH - 47;
        this.laneCenters = [];

        let laneColors = [
            [90, 160, 255],
            [185, 115, 255],
            [80, 220, 175]
        ];

        let keys = ["A", "S", "D"];

        for (let lane = 0; lane < 3; lane++) {
            let x = startX + lane * (laneW + gap);
            let center = x + laneW / 2;

            this.laneCenters.push(center);

            fill(24, 27, 49, 220);
            rect(x, topY, laneW, this.hitLineY - topY + 15, 9);

            stroke(
                laneColors[lane][0],
                laneColors[lane][1],
                laneColors[lane][2],
                100
            );

            noFill();
            rect(x, topY, laneW, this.hitLineY - topY + 15, 9);
            noStroke();

            fill(
                laneColors[lane][0],
                laneColors[lane][1],
                laneColors[lane][2],
                35
            );

            rect(x + 5, this.hitLineY - 5, laneW - 10, 11, 5);

            fill(235);
            textStyle(BOLD);
            textSize(13);
            text(keys[lane], center, panelY + 53);
        }

        // Notes travel down their matching lanes.
        for (let note of this.notes) {
            let center = this.laneCenters[note.lane];
            let color = note.gold
                ? [255, 205, 75]
                : laneColors[note.lane];

            noStroke();
            fill(color[0], color[1], color[2], 65);
            circle(center, note.y, note.gold ? 38 : 31);

            fill(color[0], color[1], color[2]);
            rect(center - 13, note.y - 10, 26, 20, 7);

            fill(255);
            circle(center, note.y, 7);

            if (note.gold) {
                fill(255, 230, 150);
                textSize(9);
                textStyle(BOLD);
                text("★", center, note.y - 19);
            }
        }

        // Hit line and lane labels.
        stroke(255, 255, 255, 170);
        strokeWeight(2);
        line(
            startX - 8,
            this.hitLineY,
            startX + totalW + 8,
            this.hitLineY
        );
        noStroke();

        fill(255, 215, 130);
        textStyle(BOLD);
        textSize(10);
        text("HIT HERE", width / 2, this.hitLineY + 23);

        fill(255, 215, 130);
        textSize(12);
        text(
            "COMBO  " + this.combo +
            "     BEST  " + this.bestCombo +
            "     HITS  " + this.hits +
            "     MISSES  " + this.misses,
            width / 2,
            panelY + panelH - 13
        );

        if (this.messageTimer > 0) {
            fill(
                this.messageColor[0],
                this.messageColor[1],
                this.messageColor[2]
            );

            textSize(19);
            textStyle(BOLD);
            text(this.lastHitMessage, width / 2, panelY + 8);
        }

        textStyle(NORMAL);
    }

    drawResult() {
        let panelW = min(width * 0.68, 540);
        let panelH = 270;
        let panelX = width / 2 - panelW / 2;
        let panelY = height * 0.34;

        let totalAttempts = this.hits + this.misses;

        let accuracy = totalAttempts > 0
            ? round((this.hits / totalAttempts) * 100)
            : 0;

        let rank = this.score >= 4500 ? "S • KARAOKE LEGEND" :
                   this.score >= 3000 ? "A • SUPERSTAR" :
                   this.score >= 1700 ? "B • RISING STAR" :
                   "C • KEEP PRACTICING";

        fill(8, 10, 24, 240);
        rect(panelX, panelY, panelW, panelH, 16);

        stroke(160, 125, 220);
        strokeWeight(2);
        noFill();
        rect(panelX, panelY, panelW, panelH, 16);
        noStroke();

        fill(225, 205, 255);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(22);
        text("KARAOKE FINISHED!", width / 2, panelY + 30);

        fill(255, 215, 130);
        textSize(30);
        text(this.score, width / 2, panelY + 72);

        fill(190, 190, 220);
        textStyle(NORMAL);
        textSize(11);
        text("FINAL SCORE", width / 2, panelY + 96);

        fill(255);
        textStyle(BOLD);
        textSize(16);
        text(rank, width / 2, panelY + 126);

        fill(215, 215, 235);
        textStyle(NORMAL);
        textSize(12);

        text(
            "ACCURACY  " + accuracy + "%     PERFECT  " +
            this.perfects + "     GOOD  " + this.goods,
            width / 2,
            panelY + 160
        );

        text(
            "HITS  " + this.hits +
            "     MISSES  " + this.misses +
            "     BEST COMBO  " + this.bestCombo,
            width / 2,
            panelY + 184
        );

        fill(255, 210, 140);
        textStyle(BOLD);
        textSize(13);

        text(
            "ST  •  " + this.songTitle + "  •  " + this.artist,
            width / 2,
            panelY + 218
        );

        fill(190, 190, 215);
        textStyle(NORMAL);
        textSize(11);
        text("Click or press ENTER to play again", width / 2, panelY + 247);
    }

    hitBeat(lane) {
        if (!this.started || this.finished) return;

        let candidates = [];

        for (let i = 0; i < this.notes.length; i++) {
            if (this.notes[i].lane === lane) {
                candidates.push({
                    index: i,
                    distance: abs(this.notes[i].y - this.hitLineY)
                });
            }
        }

        if (candidates.length === 0) {
            this.registerMiss("WRONG LANE!");
            return;
        }

        candidates.sort((a, b) => a.distance - b.distance);
        let target = candidates[0];

        if (target.distance > 48) {
            this.registerMiss("TOO EARLY / TOO LATE!");
            return;
        }

        let note = this.notes[target.index];
        this.notes.splice(target.index, 1);

        let basePoints = target.distance <= 17 ? 150 :
                         target.distance <= 34 ? 100 : 50;

        let multiplier = min(5, 1 + floor(this.combo / 5));
        let points = basePoints * multiplier;

        if (note.gold) {
            points *= 2;
            this.showMessage("GOLD NOTE! +" + points, [255, 215, 90]);
        } else if (target.distance <= 17) {
            this.perfects++;
            this.showMessage("PERFECT! +" + points, [110, 255, 170]);
        } else if (target.distance <= 34) {
            this.goods++;
            this.showMessage("GOOD! +" + points, [255, 220, 120]);
        } else {
            this.showMessage("NICE! +" + points, [160, 205, 255]);
        }

        this.score += points;
        this.hits++;
        this.combo++;
        this.bestCombo = max(this.bestCombo, this.combo);
    }

    showMessage(message, color) {
        this.lastHitMessage = message;
        this.messageTimer = 45;
        this.messageColor = color;
    }

    startGame() {
        this.started = true;
        this.finished = false;

        this.score = 0;
        this.combo = 0;
        this.bestCombo = 0;
        this.hits = 0;
        this.misses = 0;
        this.perfects = 0;
        this.goods = 0;

        this.gameTimer = 0;
        this.notes = [];
        this.spawnTimer = 0;
        this.spawnInterval = 0.82;
        this.noteSpeed = 250;

        this.lastHitMessage = "";
        this.messageTimer = 0;
    }

    finishGame() {
        this.finished = true;
        this.started = false;
    }

    mousePressed() {
        if (!this.started && !this.finished) {
            this.startGame();
            return;
        }

        if (this.finished) {
            this.startGame();
            return;
        }

        let lane = 1;

        if (this.laneCenters.length === 3) {
            if (
                mouseX <
                this.laneCenters[0] +
                (this.laneCenters[1] - this.laneCenters[0]) / 2
            ) {
                lane = 0;
            } else if (
                mouseX >
                this.laneCenters[1] +
                (this.laneCenters[2] - this.laneCenters[1]) / 2
            ) {
                lane = 2;
            }
        }

        this.hitBeat(lane);
    }

    keyPressed() {
        if (!this.started && !this.finished) {
            if (key === " " || keyCode === ENTER) {
                this.startGame();
                return false;
            }
        } else if (this.finished) {
            if (keyCode === ENTER || key === " ") {
                this.startGame();
                return false;
            }
        } else {
            let pressed = key.toLowerCase();

            if (pressed === "a") {
                this.hitBeat(0);
            } else if (pressed === "s") {
                this.hitBeat(1);
            } else if (pressed === "d") {
                this.hitBeat(2);
            } else if (key === " ") {
                this.hitBeat(1);
            }
        }

        return false;
    }

    canContinue() {
        return true;
    }

    exit() {
        // No additional cleanup required.
    }
}