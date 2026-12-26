class BloodDonationScene {

    constructor() {
        this.month = "DECEMBER 2026";
        this.title = "BLOOD DONATION";
        this.subtitle = "A little act of kindness can save lives.";
        this.buttonText = "NEXT";

        this.stars = Array.from({ length: 17 }, (_, i) =>
            "STAR " + String(i + 1).padStart(2, "0")
        );

        this.bloodTypes = [
            "A+", "A-", "B+", "B-",
            "AB+", "AB-", "O+", "O-"
        ];

        this.hb = 13.5;
        this.systolic = 120;
        this.diastolic = 80;
        this.bloodType = "O+";

        this.state = "form";
        this.result = null;
        this.hitboxes = [];
        this.animationFrame = 0;
        this.bagFill = 0;
        this.particles = [];
    }

    enter() {
        this.state = "form";
        this.hb = 13.5;
        this.systolic = 120;
        this.diastolic = 80;
        this.bloodType = "O+";
        this.result = null;
        this.hitboxes = [];
        this.animationFrame = 0;
        this.bagFill = 0;
        this.buttonText = "NEXT";
    }

    exit() {
        this.hitboxes = [];
    }

    update() {
        if (this.state === "donating") {
            this.animationFrame++;

            this.bagFill = Math.min(
                1,
                this.animationFrame / 420
            );

            if (this.animationFrame >= 420) {
                this.state = "complete";
            }
        }

        if (this.state === "donating" && frameCount % 8 === 0) {
            this.particles.push({
                x: width * 0.5 + random(-3, 3),
                y: height * 0.68 + random(-4, 4),
                alpha: 220
            });
        }

        this.particles = this.particles.filter(p => p.alpha > 0);

        this.particles.forEach(p => {
            p.y += 1;
            p.alpha -= 2;
        });
    }

    evaluate() {
        const hbLow = this.hb < 12.5;
        const hbHigh = this.hb > 17.0;

        const bpLow =
            this.systolic < 90 ||
            this.diastolic < 60;

        const bpHigh =
            this.systolic > 160 ||
            this.diastolic > 100;

        if (hbLow || bpLow) {
            return {
                status: "BELOW RANGE",
                color: [220, 110, 100],
                message: "Some values are below the example range.",
                detail: "A real donor screening may require postponement and further assessment."
            };
        }

        if (hbHigh || bpHigh) {
            return {
                status: "ABOVE RANGE",
                color: [220, 150, 65],
                message: "Some values are above the example range.",
                detail: "A real donor screening may require further assessment by medical staff."
            };
        }

        return {
            status: "WITHIN EXAMPLE RANGE",
            color: [90, 165, 125],
            message: "Your entered values are within this example range.",
            detail: "This does not mean you are medically cleared to donate blood."
        };
    }

    addHitbox(x, y, w, h, action) {
        this.hitboxes.push({ x, y, w, h, action });
    }

    drawButton(label, x, y, w, h, active = true) {
        push();

        rectMode(CENTER);
        noStroke();

        fill(active ? 45 : 190, active ? 100 : 190, active ? 95 : 190);
        rect(x, y, w, h, 12);

        fill(255);
        textAlign(CENTER, CENTER);
        textSize(14);
        textStyle(BOLD);
        text(label, x, y);

        pop();
    }

    drawStars() {
        push();

        textAlign(CENTER, CENTER);

        const total = 17;
        const cols = 9;
        const gap = Math.min(43, width / 12);
        const startX = width / 2 - (cols - 1) * gap / 2;

        for (let i = 0; i < total; i++) {
            const row = Math.floor(i / cols);
            const col = i % cols;
            const x = startX + col * gap;
            const y = height * 0.83 + row * 25;

            fill(245, 190, 90);
            textSize(17);
            text("★", x, y);

            fill(75, 80, 90);
            textSize(9);
            text(String(i + 1), x, y + 13);
        }

        pop();
    }

    drawCounter(label, value, unit, x, y, key, step, min, max) {
        const boxW = Math.min(300, width * 0.68);

        fill(55, 65, 75);
        textAlign(LEFT, CENTER);
        textSize(14);
        textStyle(BOLD);
        text(label, x - boxW / 2, y - 29);

        fill(245);
        rectMode(CENTER);
        noStroke();
        rect(x, y + 5, boxW, 43, 12);

        fill(45, 55, 65);
        textAlign(CENTER, CENTER);
        textSize(18);
        text(
            String(value) + " " + unit,
            x,
            y + 5
        );

        const minusX = x - boxW / 2 - 26;
        const plusX = x + boxW / 2 + 26;

        this.drawButton("−", minusX, y + 5, 40, 38);
        this.drawButton("+", plusX, y + 5, 40, 38);

        this.addHitbox(minusX - 22, y - 20, 44, 50, () => {
            this[key] = Math.max(min, +(this[key] - step).toFixed(1));
        });

        this.addHitbox(plusX - 22, y - 20, 44, 50, () => {
            this[key] = Math.min(max, +(this[key] + step).toFixed(1));
        });
    }

    drawForm() {
        background(242, 246, 245);

        this.hitboxes = [];

        const centerX = width / 2;
        const compact = width < 600;
        const top = compact ? 125 : 145;

        fill(40, 65, 65);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(compact ? 18 : 23);
        text("LET'S CHECK YOUR DONOR PROFILE", centerX, top);

        fill(105, 115, 115);
        textStyle(NORMAL);
        textSize(12);
        text(
            "Adjust the values manually using the + and − buttons.",
            centerX,
            top + 27
        );

        const gap = compact ? 83 : 91;

        this.drawCounter(
            "HEMOGLOBIN (HB)",
            this.hb,
            "g/dL",
            centerX,
            top + 95,
            "hb",
            0.5,
            5,
            25
        );

        this.drawCounter(
            "SYSTOLIC BLOOD PRESSURE",
            this.systolic,
            "mmHg",
            centerX,
            top + 95 + gap,
            "systolic",
            5,
            50,
            220
        );

        this.drawCounter(
            "DIASTOLIC BLOOD PRESSURE",
            this.diastolic,
            "mmHg",
            centerX,
            top + 95 + gap * 2,
            "diastolic",
            5,
            30,
            150
        );

        const bloodY = top + 95 + gap * 3 + 24;

        fill(55, 65, 75);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(14);
        text("SELECT YOUR BLOOD TYPE", centerX, bloodY);

        const buttonW = compact ? 54 : 64;
        const buttonGap = 8;
        const totalW = 4 * buttonW + 3 * buttonGap;
        const startX = centerX - totalW / 2 + buttonW / 2;

        this.bloodTypes.forEach((type, i) => {
            const row = Math.floor(i / 4);
            const col = i % 4;
            const x = startX + col * (buttonW + buttonGap);
            const y = bloodY + 34 + row * 38;

            const selected = this.bloodType === type;

            fill(selected ? 170 : 255, selected ? 65 : 255, selected ? 65 : 255);
            stroke(selected ? 150 : 210, selected ? 50 : 215, selected ? 50 : 215);
            rectMode(CENTER);
            rect(x, y, buttonW, 31, 9);

            noStroke();
            fill(selected ? 255 : 65, selected ? 255 : 75, selected ? 255 : 85);
            textSize(12);
            textStyle(BOLD);
            text(type, x, y);

            this.addHitbox(x - buttonW / 2, y - 18, buttonW, 36, () => {
                this.bloodType = type;
            });
        });

        const submitY = Math.min(
            height - 80,
            bloodY + 115
        );

        this.drawButton(
            "CHECK MY RESULT",
            centerX,
            submitY,
            210,
            45
        );

        this.addHitbox(centerX - 110, submitY - 25, 220, 50, () => {
            this.result = this.evaluate();
            this.state = "result";
        });

        fill(120, 125, 125);
        textSize(10);
        textStyle(NORMAL);
        text(
            "Educational simulation only • Not a medical screening",
            centerX,
            height - 25
        );
    }

    drawResult() {
        background(244, 247, 245);

        const centerX = width / 2;

        fill(45, 65, 65);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(25);
        text("YOUR DONOR PROFILE", centerX, 155);

        fill(255);
        noStroke();
        rectMode(CENTER);
        rect(centerX, height * 0.43, Math.min(420, width * 0.84), 210, 22);

        fill(55, 65, 75);
        textSize(15);
        textStyle(NORMAL);
        text(
            "HB: " + this.hb + " g/dL",
            centerX,
            height * 0.43 - 62
        );

        text(
            "Blood pressure: " + this.systolic + "/" + this.diastolic + " mmHg",
            centerX,
            height * 0.43 - 30
        );

        text(
            "Blood type: " + this.bloodType,
            centerX,
            height * 0.43 + 2
        );

        fill(...this.result.color);
        textStyle(BOLD);
        textSize(18);
        text(this.result.status, centerX, height * 0.43 + 48);

        fill(65, 75, 75);
        textStyle(NORMAL);
        textSize(12);
        text(this.result.message, centerX, height * 0.43 + 135);

        textSize(11);
        text(
            "The real decision belongs to trained medical staff.",
            centerX,
            height * 0.43 + 157
        );

        this.hitboxes = [];

        this.drawButton(
            "START DONATION ANIMATION",
            centerX,
            height - 75,
            260,
            46
        );

        this.addHitbox(
            centerX - 135,
            height - 101,
            270,
            52,
            () => {
                this.state = "donating";
                this.animationFrame = 0;
                this.bagFill = 0;
                this.particles = [];
            }
        );
    }

    drawDonation() {
        // Hapus hitbox dari layar sebelumnya agar tombol lama
        // tidak bisa memulai ulang animasi.
        this.hitboxes = [];

        background(247, 242, 240);

        const cx = width / 2;

        fill(70, 55, 55);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(23);
        text("A LITTLE GIFT OF LIFE", cx, 145);

        fill(115, 90, 90);
        textStyle(NORMAL);
        textSize(13);
        text("Every donation begins with kindness.", cx, 175);

        // Donor arm
        push();
        noStroke();
        fill(230, 185, 155);
        rectMode(CENTER);
        rect(cx - 95, height * 0.55, 180, 44, 22);

        fill(190, 85, 85);
        circle(cx - 18, height * 0.55, 13);
        pop();

        // Tube
        stroke(160, 65, 65);
        strokeWeight(5);
        noFill();
        bezier(
            cx - 18, height * 0.55,
            cx + 15, height * 0.55,
            cx + 5, height * 0.73,
            cx + 65, height * 0.73
        );

        // Blood bag
        push();
        rectMode(CENTER);
        stroke(155, 80, 80);
        strokeWeight(3);
        fill(255, 255, 255, 220);
        rect(cx + 105, height * 0.54, 78, 120, 12);

        noStroke();
        fill(190, 55, 65);
        const fillHeight = 92 * this.bagFill;
        rect(
            cx + 105,
            height * 0.54 + 57 - fillHeight / 2,
            65,
            fillHeight,
            6
        );

        fill(140, 55, 55);
        textSize(11);
        textStyle(BOLD);
        text("BLOOD", cx + 105, height * 0.54 - 70);
        pop();

        this.particles.forEach(p => {
            noStroke();
            fill(190, 55, 65, p.alpha);
            circle(p.x, p.y, 5);
        });

        fill(85, 65, 65);
        textAlign(CENTER, CENTER);
        textSize(15);
        text(
            Math.floor(this.bagFill * 100) + "% COMPLETE",
            cx,
            height * 0.78
        );

        fill(135, 100, 100);
        textSize(12);
        text(
            "A small donation can make a big difference.",
            cx,
            height * 0.78 + 27
        );

        if (this.state === "complete") {
            fill(65, 135, 100);
            textStyle(BOLD);
            textSize(19);
            text("THANK YOU, HERO!", cx, height * 0.87);
        }
    }

    display() {
        if (this.state === "form") {
            this.drawForm();
        } else if (this.state === "result") {
            this.drawResult();
        } else {
            this.drawDonation();
        }

        if (this.state === "complete") {
            this.drawStars();
        }
    }

    mousePressed() {
        // Tidak ada interaksi canvas selama atau setelah donasi.
        // Pengguna melanjutkan melalui tombol NEXT utama.
        if (
            this.state === "donating" ||
            this.state === "complete"
        ) {
            return;
        }

        for (let i = this.hitboxes.length - 1; i >= 0; i--) {
            const h = this.hitboxes[i];

            if (
                mouseX >= h.x &&
                mouseX <= h.x + h.w &&
                mouseY >= h.y &&
                mouseY <= h.y + h.h
            ) {
                h.action();
                return;
            }
        }
    }

    canContinue() {
        return this.state === "complete";
    }
}
