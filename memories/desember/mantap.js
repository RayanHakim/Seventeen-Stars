
class MantapScene {

    constructor() {

        this.month = "DECEMBER 2026";
        this.title = "MANTAP";
        this.subtitle = "A little evaluation, a lot of appreciation.";
        this.buttonText = "BACK TO MEMORIES";

        // =========================================
        // EVALUATION CRITERIA
        // =========================================

        this.criteria = [
            "Komunikasi",
            "Inisiatif",
            "Analisis Masalah",
            "Solusi",
            "Teamwork",
            "Penyesuaian Diri",
            "Pengambilan Kesimpulan"
        ];

        this.ratingOptions = [
            { label: "SK", value: 1, description: "Sangat Kurang" },
            { label: "K", value: 2, description: "Kurang" },
            { label: "B", value: 3, description: "Baik" },
            { label: "SB", value: 4, description: "Sangat Baik" }
        ];

        // =========================================
        // STATE
        // =========================================

        this.state = "form";

        this.ratings = {};

        this.totalScore = 0;
        this.averageScore = 0;
        this.resultLabel = "";

        this.hitboxes = [];

        this.hovered = null;
    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.state = "form";

        this.ratings = {};

        this.totalScore = 0;
        this.averageScore = 0;
        this.resultLabel = "";

        this.hitboxes = [];

        this.buttonText = "BACK TO MEMORIES";
    }


    // =========================================
    // EXIT
    // =========================================

    exit() {

        this.hitboxes = [];

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.hitboxes = [];

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.drawBackground();

        if (this.state === "form") {

            this.drawForm();

        } else if (this.state === "result") {

            this.drawResult();

        }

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
                25 + pulse * 12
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
    // HEADER
    // =========================================

    drawHeader() {

        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        noStroke();

        fill(255);

        textSize(min(width * 0.065, 34));

        text(
            "MANTAP",
            width / 2,
            height * 0.075
        );

        fill(220, 235, 250);

        textSize(min(width * 0.035, 18));

        text(
            "A LITTLE EVALUATION",
            width / 2,
            height * 0.125
        );

        fill(165, 190, 215);

        textStyle(NORMAL);
        textSize(min(width * 0.025, 13));

        text(
            "Choose one rating for every aspect.",
            width / 2,
            height * 0.165
        );

    }


    // =========================================
    // FORM SCREEN
    // =========================================

    drawForm() {

        this.drawHeader();

        const mobile = width < 600;

        const cardWidth = min(
            width * 0.88,
            650
        );

        const cardX = (width - cardWidth) / 2;

        const startY = height * 0.215;

        const rowHeight = min(
            height * 0.075,
            mobile ? 55 : 58
        );

        const optionAreaWidth = mobile
            ? cardWidth * 0.48
            : 260;

        const optionStartX =
            cardX + cardWidth - optionAreaWidth;

        // COLUMN LABELS

        fill(150, 180, 210);

        textAlign(LEFT, CENTER);
        textStyle(BOLD);

        textSize(mobile ? 9 : 11);

        text(
            "ASPEK PENILAIAN",
            cardX + 12,
            startY - 12
        );

        textAlign(CENTER, CENTER);

        for (let i = 0; i < 4; i++) {

            const optionX =
                optionStartX +
                (i + 0.5) * (optionAreaWidth / 4);

            text(
                this.ratingOptions[i].label,
                optionX,
                startY - 12
            );

        }


        // CRITERIA ROWS

        for (let i = 0; i < this.criteria.length; i++) {

            const y = startY + i * rowHeight;

            const selected = this.ratings[i];

            // ROW BACKGROUND

            noStroke();

            if (selected !== undefined) {

                fill(20, 55, 75, 220);

            } else {

                fill(15, 27, 43, 220);

            }

            rect(
                cardX,
                y,
                cardWidth,
                rowHeight - 5,
                10
            );


            // CRITERIA NAME

            fill(235, 245, 255);

            textAlign(LEFT, CENTER);
            textStyle(NORMAL);

            textSize(
                mobile
                    ? min(width * 0.027, 11)
                    : 13
            );

            text(
                this.criteria[i],
                cardX + 12,
                y + (rowHeight - 5) / 2
            );


            // RATING OPTIONS

            for (let j = 0; j < 4; j++) {

                const optionWidth = optionAreaWidth / 4;

                const x =
                    optionStartX +
                    j * optionWidth +
                    optionWidth / 2;

                const buttonSize = mobile ? 27 : 34;

                const isSelected = selected === j;

                // OPTION BACKGROUND

                if (isSelected) {

                    fill(40, 145, 210);

                } else {

                    fill(35, 50, 68);

                }

                stroke(
                    isSelected
                        ? color(100, 200, 255)
                        : color(75, 100, 125)
                );

                strokeWeight(1);

                rectMode(CENTER);

                rect(
                    x,
                    y + (rowHeight - 5) / 2,
                    buttonSize,
                    buttonSize,
                    8
                );

                rectMode(CORNER);

                noStroke();

                fill(255);

                textAlign(CENTER, CENTER);
                textStyle(BOLD);

                textSize(mobile ? 10 : 12);

                text(
                    this.ratingOptions[j].label,
                    x,
                    y + (rowHeight - 5) / 2
                );


                // HITBOX

                this.hitboxes.push({

                    x: x - optionWidth / 2,
                    y: y,
                    w: optionWidth,
                    h: rowHeight - 5,

                    action: "rating",

                    criterion: i,
                    rating: j

                });

            }

        }


        // =========================================
        // PROGRESS
        // =========================================

        const completed = Object.keys(this.ratings).length;

        const progressY =
            startY + this.criteria.length * rowHeight + 5;

        fill(150, 180, 210);

        textAlign(LEFT, CENTER);
        textStyle(NORMAL);

        textSize(11);

        text(
            "PROGRESS",
            cardX,
            progressY
        );

        textAlign(RIGHT, CENTER);

        text(
            completed + " / " + this.criteria.length,
            cardX + cardWidth,
            progressY
        );


        // PROGRESS BAR

        const progressWidth = cardWidth;
        const progressHeight = 7;

        fill(30, 45, 65);

        rect(
            cardX,
            progressY + 13,
            progressWidth,
            progressHeight,
            5
        );

        fill(40, 170, 220);

        rect(
            cardX,
            progressY + 13,
            progressWidth *
                (completed / this.criteria.length),
            progressHeight,
            5
        );


        // =========================================
        // SUBMIT BUTTON
        // =========================================

        const buttonY = min(
            progressY + 48,
            height - 65
        );

        const buttonWidth = min(
            cardWidth * 0.65,
            260
        );

        const enabled =
            completed === this.criteria.length;

        fill(
            enabled
                ? color(25, 135, 195)
                : color(45, 60, 75)
        );

        noStroke();

        rect(
            width / 2 - buttonWidth / 2,
            buttonY,
            buttonWidth,
            40,
            10
        );

        fill(
            enabled
                ? 255
                : color(145, 160, 175)
        );

        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(12);

        text(
            enabled
                ? "SUBMIT EVALUATION"
                : "COMPLETE ALL RATINGS",
            width / 2,
            buttonY + 20
        );

        this.hitboxes.push({

            x: width / 2 - buttonWidth / 2,
            y: buttonY,
            w: buttonWidth,
            h: 40,

            action: "submit"

        });

    }


    // =========================================
    // RESULT SCREEN
    // =========================================

    drawResult() {

        const mobile = width < 600;

        this.drawHeader();

        const centerX = width / 2;
        const centerY = height * 0.47;

        const cardWidth = min(
            width * 0.86,
            420
        );

        const cardHeight = min(
            height * 0.52,
            330
        );

        const cardX = centerX - cardWidth / 2;
        const cardY = centerY - cardHeight / 2;


        // RESULT CARD

        noStroke();

        fill(15, 30, 48);

        rect(
            cardX,
            cardY,
            cardWidth,
            cardHeight,
            18
        );


        // TITLE

        fill(170, 205, 230);

        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(13);

        text(
            "EVALUATION COMPLETED",
            centerX,
            cardY + 38
        );


        // TOTAL SCORE

        fill(255);

        textSize(mobile ? 54 : 65);

        text(
            this.totalScore,
            centerX,
            cardY + cardHeight * 0.40
        );


        fill(145, 180, 210);

        textStyle(NORMAL);
        textSize(12);

        text(
            "TOTAL SCORE / 28",
            centerX,
            cardY + cardHeight * 0.57
        );


        // AVERAGE

        fill(70, 190, 240);

        textStyle(BOLD);
        textSize(22);

        text(
            this.averageScore.toFixed(2),
            centerX,
            cardY + cardHeight * 0.72
        );


        fill(190, 215, 235);

        textStyle(NORMAL);
        textSize(12);

        text(
            this.resultLabel,
            centerX,
            cardY + cardHeight * 0.83
        );


        // =========================================
        // ACTION BUTTONS
        // =========================================

        const buttonY = cardY + cardHeight + 22;

        const buttonWidth = mobile ? 135 : 155;

        // BACK TO FORM

        fill(35, 90, 130);

        rect(
            centerX - buttonWidth - 8,
            buttonY,
            buttonWidth,
            38,
            9
        );

        fill(255);

        textStyle(BOLD);
        textSize(11);

        text(
            "REVIEW",
            centerX - buttonWidth / 2 - 8,
            buttonY + 19
        );

        this.hitboxes.push({

            x: centerX - buttonWidth - 8,
            y: buttonY,
            w: buttonWidth,
            h: 38,

            action: "review"

        });


        // RESET

        fill(30, 135, 180);

        rect(
            centerX + 8,
            buttonY,
            buttonWidth,
            38,
            9
        );

        fill(255);

        text(
            "START AGAIN",
            centerX + buttonWidth / 2 + 8,
            buttonY + 19
        );

        this.hitboxes.push({

            x: centerX + 8,
            y: buttonY,
            w: buttonWidth,
            h: 38,

            action: "reset"

        });

    }


    // =========================================
    // CALCULATE RESULT
    // =========================================

    calculateResult() {

        this.totalScore = 0;

        for (let i = 0; i < this.criteria.length; i++) {

            const selectedIndex = this.ratings[i];

            const rating =
                this.ratingOptions[selectedIndex];

            this.totalScore += rating.value;

        }

        this.averageScore =
            this.totalScore / this.criteria.length;


        // RESULT LABEL

        if (this.averageScore >= 3.5) {

            this.resultLabel = "SANGAT BAIK";

        } else if (this.averageScore >= 2.5) {

            this.resultLabel = "BAIK";

        } else if (this.averageScore >= 1.5) {

            this.resultLabel = "KURANG";

        } else {

            this.resultLabel = "SANGAT KURANG";

        }

    }


    // =========================================
    // MOUSE / TOUCH INPUT
    // =========================================

    mousePressed() {

        const x = mouseX;
        const y = mouseY;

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

        if (box.action === "rating") {

            this.ratings[box.criterion] = box.rating;

            return;

        }


        if (box.action === "submit") {

            if (
                Object.keys(this.ratings).length !==
                this.criteria.length
            ) {

                return;

            }

            this.calculateResult();

            this.state = "result";

            return;

        }


        if (box.action === "review") {

            this.state = "form";

            return;

        }


        if (box.action === "reset") {

            this.enter();

            return;

        }

    }


    // =========================================
    // CONTINUE CONDITION
    // =========================================

    canContinue() {

        return this.state === "result";

    }

}
