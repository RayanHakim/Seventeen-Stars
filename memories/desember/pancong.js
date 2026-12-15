
/* =========================================
   SEVENTEEN STARS
   DECEMBER 2026
   PANCONG MAKER MINI GAME
========================================= */

class PancongScene {

    constructor() {

        this.month = "DECEMBER 2026";
        this.title = "PANCONG MAKER";
        this.subtitle = "Let's make some delicious pancong!";
        this.buttonText = "Next";

        // GAME STATE
        this.state = "intro";

        // INGREDIENTS
        this.doughOptions = [
            {
                name: "ORIGINAL",
                description: "Classic coconut flavor",
                color: [235, 210, 160]
            },
            {
                name: "CHOCOLATE",
                description: "Rich chocolate mixture",
                color: [130, 80, 55]
            },
            {
                name: "PANDAN",
                description: "Fresh pandan aroma",
                color: [130, 180, 110]
            }
        ];

        this.selectedDough = 0;

        // TOPPINGS
        this.toppingOptions = [
            { name: "CHEESE", icon: "▤", points: 20 },
            { name: "CHOCOLATE", icon: "●", points: 20 },
            { name: "MESES", icon: "▪", points: 15 },
            { name: "CONDENSED MILK", icon: "〰", points: 20 },
            { name: "PEANUT", icon: "◆", points: 15 },
            { name: "SUGAR", icon: "✧", points: 10 }
        ];

        this.selectedToppings = [];

        // COOKING
        this.cookingTime = 0;
        this.maxCookingTime = 240;
        this.cookingProgress = 0;
        this.cookingFinished = false;

        // RESULT
        this.score = 0;
        this.rating = "";
        this.feedback = "";

        // INTERACTION
        this.hitboxes = [];

        // ANIMATION
        this.steamOffset = 0;
        this.sparkleOffset = 0;
    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.state = "intro";

        this.selectedDough = 0;
        this.selectedToppings = [];

        this.cookingTime = 0;
        this.cookingProgress = 0;
        this.cookingFinished = false;

        this.score = 0;
        this.rating = "";
        this.feedback = "";

        this.hitboxes = [];

        this.buttonText = "Next";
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

        this.steamOffset += 0.04;
        this.sparkleOffset += 0.025;

        if (this.state === "cooking" && !this.cookingFinished) {

            this.cookingTime++;

            this.cookingProgress = constrain(
                this.cookingTime / this.maxCookingTime,
                0,
                1
            );

            if (this.cookingTime >= this.maxCookingTime) {

                this.cookingFinished = true;

                this.state = "topping";
            }
        }
    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.drawBackground();

        if (this.state === "intro") {
            this.drawIntro();
            return;
        }

        if (this.state === "dough") {
            this.drawDoughSelection();
            return;
        }

        if (this.state === "pour") {
            this.drawPourScreen();
            return;
        }

        if (this.state === "cooking") {
            this.drawCookingScreen();
            return;
        }

        if (this.state === "topping") {
            this.drawToppingScreen();
            return;
        }

        if (this.state === "result") {
            this.drawResultScreen();
            return;
        }
    }


    // =========================================
    // BACKGROUND
    // =========================================

    drawBackground() {

        background(12, 15, 25);

        noStroke();

        // Ambient light
        fill(110, 75, 45, 18);

        ellipse(
            width * 0.5,
            height * 0.45,
            width * 0.85,
            height * 0.85
        );

        // Stars
        for (let i = 0; i < 35; i++) {

            const x = (i * 173) % width;
            const y = (i * 97) % height;

            const pulse = sin(
                frameCount * 0.025 + i
            );

            fill(
                255,
                230,
                190,
                35 + pulse * 15
            );

            circle(x, y, 1.5);
        }

        // Bottom glow
        fill(180, 110, 55, 12);

        ellipse(
            width / 2,
            height * 0.95,
            width * 0.8,
            height * 0.35
        );
    }


    // =========================================
    // COMMON HEADER
    // =========================================

    drawHeader(title, subtitle) {

        noStroke();

        textAlign(CENTER, CENTER);

        fill(245, 220, 180);
        textStyle(BOLD);
        textSize(min(width * 0.055, 25));

        text(
            title,
            width / 2,
            height * 0.075
        );

        fill(180, 185, 195);
        textStyle(NORMAL);
        textSize(min(width * 0.027, 12));

        text(
            subtitle,
            width / 2,
            height * 0.125
        );
    }


    // =========================================
    // COMMON BUTTON
    // =========================================

    drawButton(
        label,
        x,
        y,
        w,
        h,
        action,
        color = [210, 155, 90]
    ) {

        noStroke();

        fill(
            color[0],
            color[1],
            color[2]
        );

        rect(
            x - w / 2,
            y - h / 2,
            w,
            h,
            10
        );

        fill(35, 25, 18);

        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(min(13, w * 0.065));

        text(label, x, y);

        this.hitboxes.push({
            x: x - w / 2,
            y: y - h / 2,
            w: w,
            h: h,
            action: action
        });
    }


    // =========================================
    // INTRO SCREEN
    // =========================================

    drawIntro() {

        this.drawHeader(
            "PANCONG MAKER",
            "A LITTLE SWEET MEMORY"
        );

        // PANCONG ILLUSTRATION
        this.drawPancong(
            width / 2,
            height * 0.39,
            min(width * 0.75, 290),
            0
        );

        fill(255, 230, 190);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(min(width * 0.045, 21));

        text(
            "LET'S MAKE PANCONG!",
            width / 2,
            height * 0.64
        );

        fill(195, 190, 180);
        textStyle(NORMAL);
        textSize(min(width * 0.028, 13));

        text(
            "Choose your ingredients, cook it,",
            width / 2,
            height * 0.70
        );

        text(
            "and decorate it with your favorite toppings.",
            width / 2,
            height * 0.735
        );

        this.drawButton(
            "START COOKING",
            width / 2,
            height * 0.86,
            min(width * 0.65, 250),
            48,
            "start"
        );
    }


    // =========================================
    // DOUGH SELECTION
    // =========================================

    drawDoughSelection() {

        this.drawHeader(
            "CHOOSE YOUR DOUGH",
            "Every delicious pancong starts here."
        );

        const cardW = min(width * 0.76, 300);
        const cardH = min(height * 0.14, 85);

        const gap = 13;

        const startY = height * 0.31;

        for (
            let i = 0;
            i < this.doughOptions.length;
            i++
        ) {

            const option = this.doughOptions[i];

            const y = startY + i * (cardH + gap);

            const selected = this.selectedDough === i;

            // Card
            noStroke();

            fill(
                selected ? 80 : 28,
                selected ? 65 : 35,
                selected ? 48 : 48,
                230
            );

            rect(
                width / 2 - cardW / 2,
                y,
                cardW,
                cardH,
                12
            );

            // Border
            noFill();

            stroke(
                selected ? 240 : 90,
                selected ? 190 : 100,
                selected ? 120 : 110
            );

            strokeWeight(selected ? 2 : 1);

            rect(
                width / 2 - cardW / 2,
                y,
                cardW,
                cardH,
                12
            );

            // Dough color
            noStroke();

            fill(
                option.color[0],
                option.color[1],
                option.color[2]
            );

            circle(
                width / 2 - cardW * 0.34,
                y + cardH / 2,
                30
            );

            // Name
            fill(255, 235, 205);

            textAlign(LEFT, CENTER);
            textStyle(BOLD);
            textSize(13);

            text(
                option.name,
                width / 2 - cardW * 0.23,
                y + cardH * 0.40
            );

            fill(185, 180, 170);
            textStyle(NORMAL);
            textSize(10);

            text(
                option.description,
                width / 2 - cardW * 0.23,
                y + cardH * 0.67
            );

            if (selected) {

                fill(245, 205, 145);
                textAlign(RIGHT, CENTER);
                textSize(17);

                text(
                    "✓",
                    width / 2 + cardW * 0.40,
                    y + cardH / 2
                );
            }

            this.hitboxes.push({
                x: width / 2 - cardW / 2,
                y: y,
                w: cardW,
                h: cardH,
                action: "selectDough",
                index: i
            });
        }

        this.drawButton(
            "NEXT",
            width / 2,
            height * 0.88,
            min(width * 0.55, 210),
            45,
            "nextPour"
        );
    }


    // =========================================
    // POUR SCREEN
    // =========================================

    drawPourScreen() {

        this.drawHeader(
            "PREPARE YOUR PANCONG",
            "Pour the mixture into the mold."
        );

        this.drawPancong(
            width / 2,
            height * 0.42,
            min(width * 0.75, 290),
            0
        );

        fill(245, 220, 180);

        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(15);

        text(
            this.doughOptions[this.selectedDough].name +
            " DOUGH",
            width / 2,
            height * 0.68
        );

        fill(185, 180, 170);
        textStyle(NORMAL);
        textSize(11);

        text(
            "Make sure every mold is filled evenly.",
            width / 2,
            height * 0.73
        );

        this.drawButton(
            "POUR THE DOUGH",
            width / 2,
            height * 0.86,
            min(width * 0.68, 255),
            48,
            "pour"
        );
    }


    // =========================================
    // COOKING SCREEN
    // =========================================

    drawCookingScreen() {

        this.drawHeader(
            "LET IT COOK!",
            "Good things take a little patience."
        );

        // PAN
        this.drawPancong(
            width / 2,
            height * 0.40,
            min(width * 0.75, 290),
            this.cookingProgress
        );

        // PROGRESS BAR
        const barW = min(width * 0.72, 290);
        const barH = 12;

        const barY = height * 0.66;

        noStroke();
        fill(45, 45, 48);

        rect(
            width / 2 - barW / 2,
            barY,
            barW,
            barH,
            8
        );

        fill(220, 160, 90);

        rect(
            width / 2 - barW / 2,
            barY,
            barW * this.cookingProgress,
            barH,
            8
        );

        fill(245, 220, 180);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(13);

        const remaining = ceil(
            (this.maxCookingTime - this.cookingTime) / 60
        );

        text(
            this.cookingFinished
                ? "READY!"
                : "COOKING... " + max(0, remaining) + "s",
            width / 2,
            height * 0.73
        );

        fill(180, 175, 165);
        textStyle(NORMAL);
        textSize(10);

        text(
            "Watch the color change as it cooks.",
            width / 2,
            height * 0.78
        );
    }


    // =========================================
    // TOPPING SCREEN
    // =========================================

    drawToppingScreen() {

        this.drawHeader(
            "ADD YOUR TOPPINGS",
            "Choose up to 3 toppings for your pancong."
        );

        const columns = 2;

        const cardW = min(width * 0.41, 165);
        const cardH = 58;

        const gapX = 12;
        const gapY = 12;

        const totalW = columns * cardW + gapX;

        const startX = width / 2 - totalW / 2 + cardW / 2;

        const startY = height * 0.28;

        for (
            let i = 0;
            i < this.toppingOptions.length;
            i++
        ) {

            const option = this.toppingOptions[i];

            const col = i % columns;
            const row = floor(i / columns);

            const x = startX + col * (cardW + gapX);
            const y = startY + row * (cardH + gapY);

            const selected = this.selectedToppings.includes(i);

            noStroke();

            fill(
                selected ? 105 : 30,
                selected ? 75 : 38,
                selected ? 45 : 48
            );

            rect(
                x - cardW / 2,
                y,
                cardW,
                cardH,
                9
            );

            noFill();

            stroke(
                selected ? 240 : 90,
                selected ? 190 : 100,
                selected ? 135 : 110
            );

            strokeWeight(selected ? 2 : 1);

            rect(
                x - cardW / 2,
                y,
                cardW,
                cardH,
                9
            );

            noStroke();

            fill(245, 220, 180);

            textAlign(CENTER, CENTER);
            textStyle(BOLD);
            textSize(13);

            text(
                option.icon,
                x,
                y + 17
            );

            fill(235, 225, 205);
            textSize(9);

            text(
                option.name,
                x,
                y + 39
            );

            if (selected) {

                fill(245, 205, 140);
                textSize(12);

                text(
                    "✓",
                    x + cardW / 2 - 13,
                    y + 12
                );
            }

            this.hitboxes.push({
                x: x - cardW / 2,
                y: y,
                w: cardW,
                h: cardH,
                action: "toggleTopping",
                index: i
            });
        }

        fill(245, 220, 180);

        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(12);

        text(
            "SELECTED: " +
            this.selectedToppings.length +
            " / 3",
            width / 2,
            height * 0.77
        );

        this.drawButton(
            "SERVE PANCONG",
            width / 2,
            height * 0.88,
            min(width * 0.68, 255),
            46,
            "serve"
        );
    }


    // =========================================
    // RESULT SCREEN
    // =========================================

    drawResultScreen() {

        this.drawHeader(
            "YOUR PANCONG IS READY!",
            "A little treat made with love."
        );

        this.drawPancong(
            width / 2,
            height * 0.34,
            min(width * 0.72, 270),
            1
        );

        fill(245, 215, 160);

        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(27);

        text(
            this.score + " POINTS",
            width / 2,
            height * 0.61
        );

        fill(255, 235, 200);
        textSize(17);

        text(
            this.rating,
            width / 2,
            height * 0.68
        );

        fill(190, 185, 175);
        textStyle(NORMAL);
        textSize(11);

        text(
            this.feedback,
            width / 2,
            height * 0.74
        );

        this.drawButton(
            "MAKE ANOTHER",
            width / 2,
            height * 0.85,
            min(width * 0.65, 240),
            43,
            "restart"
        );

        fill(155, 165, 175);
        textSize(9);

        text(
            "YOUR LITTLE PANCONG ADVENTURE",
            width / 2,
            height * 0.94
        );
    }


    // =========================================
    // PANCONG ILLUSTRATION
    // =========================================

    drawPancong(x, y, size, progress) {

        push();

        translate(x, y);

        const panW = size;
        const panH = size * 0.52;

        // PAN SHADOW
        noStroke();
        fill(0, 0, 0, 65);

        ellipse(
            0,
            panH * 0.55,
            panW * 0.95,
            panH * 0.28
        );

        // PAN BODY
        fill(55, 58, 65);

        rect(
            -panW * 0.47,
            -panH * 0.28,
            panW * 0.94,
            panH * 0.65,
            18
        );

        // PAN INNER
        fill(90, 88, 78);

        rect(
            -panW * 0.43,
            -panH * 0.25,
            panW * 0.86,
            panH * 0.55,
            15
        );

        // PANCONG CAKES
        const cakeColors = [
            this.doughOptions[this.selectedDough].color,
            this.doughOptions[this.selectedDough].color,
            this.doughOptions[this.selectedDough].color
        ];

        for (let i = 0; i < 3; i++) {

            const cakeX = (i - 1) * panW * 0.27;

            const cooked = progress >= 1;

            const color = cakeColors[i];

            fill(
                cooked ? 205 : color[0],
                cooked ? 155 : color[1],
                cooked ? 100 : color[2]
            );

            ellipse(
                cakeX,
                -panH * 0.01,
                panW * 0.23,
                panH * 0.34
            );

            // Cake highlight
            fill(255, 235, 195, 90);

            ellipse(
                cakeX - panW * 0.025,
                -panH * 0.08,
                panW * 0.12,
                panH * 0.07
            );

            // Toppings on finished cake
            if (progress >= 1 && this.selectedToppings.length > 0) {

                for (
                    let j = 0;
                    j < this.selectedToppings.length;
                    j++
                ) {

                    const topping =
                        this.toppingOptions[
                            this.selectedToppings[j]
                        ];

                    fill(
                        topping.name === "CHEESE" ? 255 : 95,
                        topping.name === "CHEESE" ? 225 : 65,
                        topping.name === "CHEESE" ? 120 : 45
                    );

                    const tx =
                        cakeX + random(-panW * 0.07, panW * 0.07);

                    const ty =
                        -panH * 0.03 + random(-5, 5);

                    circle(tx, ty, 3);
                }
            }
        }

        // STEAM
        if (progress < 1) {

            noStroke();

            for (let i = 0; i < 3; i++) {

                const steamY =
                    -panH * 0.55 -
                    abs(sin(this.steamOffset + i)) * 18;

                fill(230, 225, 215, 65);

                ellipse(
                    (i - 1) * 25,
                    steamY,
                    7,
                    17
                );
            }
        }

        // HANDLE
        fill(55, 58, 65);

        rect(
            panW * 0.40,
            -panH * 0.10,
            panW * 0.30,
            panH * 0.15,
            8
        );

        pop();
    }


    // =========================================
    // SERVE
    // =========================================

    servePancong() {

        this.score = 50;

        // Dough selection
        this.score += 10;

        // Cooking quality
        if (this.cookingProgress >= 1) {
            this.score += 20;
        }

        // Toppings
        this.score += this.selectedToppings.length * 5;

        // Bonus for topping variety
        if (this.selectedToppings.length === 3) {
            this.score += 5;
        }

        this.score = min(this.score, 100);

        if (this.score >= 90) {

            this.rating = "MASTER PANCONG CHEF!";
            this.feedback = "Perfect! Your pancong looks amazing.";

        } else if (this.score >= 75) {

            this.rating = "GREAT JOB!";
            this.feedback = "A delicious pancong creation.";

        } else {

            this.rating = "NICE TRY!";
            this.feedback = "Every chef starts somewhere.";
        }

        this.state = "result";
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

        if (box.action === "start") {

            this.state = "dough";
            return;
        }

        if (box.action === "selectDough") {

            this.selectedDough = box.index;
            return;
        }

        if (box.action === "nextPour") {

            this.state = "pour";
            return;
        }

        if (box.action === "pour") {

            this.state = "cooking";

            this.cookingTime = 0;
            this.cookingProgress = 0;
            this.cookingFinished = false;

            return;
        }

        if (box.action === "toggleTopping") {

            const index = box.index;

            if (this.selectedToppings.includes(index)) {

                this.selectedToppings =
                    this.selectedToppings.filter(
                        item => item !== index
                    );

            } else if (this.selectedToppings.length < 3) {

                this.selectedToppings.push(index);
            }

            return;
        }

        if (box.action === "serve") {

            this.servePancong();
            return;
        }

        if (box.action === "restart") {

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
