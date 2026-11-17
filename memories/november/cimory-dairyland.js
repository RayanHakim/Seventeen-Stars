
class CimoryDairylandScene {

    constructor() {

        // =====================================
        // SCENE INFORMATION
        // =====================================

        this.month = "NOVEMBER 2026";
        this.title = "CAPTURE THE MOMENT";
        this.subtitle = "A camera full of memories from Cimory Dairyland.";
        this.buttonText = "CONTINUE";


        // =====================================
        // ANIMATION
        // =====================================

        this.time = 0;
        this.cloudOffset = 0;
        this.flashTimer = 0;
        this.sparkleTimer = 0;


        // =====================================
        // PHOTO SPOTS
        // =====================================

        this.photoSpots = [

            {
                id: 0,
                name: "THE FARM VIEW",
                description: "A beautiful view of the countryside.",
                x: 0.19,
                y: 0.57,
                color: [103, 157, 111]
            },

            {
                id: 1,
                name: "THE COLORFUL CORNER",
                description: "A cheerful place for memorable pictures.",
                x: 0.41,
                y: 0.53,
                color: [210, 145, 106]
            },

            {
                id: 2,
                name: "THE GARDEN",
                description: "A little moment surrounded by greenery.",
                x: 0.64,
                y: 0.58,
                color: [112, 155, 129]
            },

            {
                id: 3,
                name: "THE HIGHLAND VIEW",
                description: "A lovely landscape worth remembering.",
                x: 0.83,
                y: 0.54,
                color: [113, 139, 172]
            }

        ];


        this.selectedSpot = null;

        this.photos = [];

        this.selectedPhotoIndex = null;


        // =====================================
        // UI
        // =====================================

        this.spotHitboxes = [];

        this.shutterButton = null;
        this.galleryButton = null;
        this.closeButton = null;

        this.galleryHitboxes = [];

        this.galleryOpen = false;


        // =====================================
        // MESSAGE
        // =====================================

        this.message =
            "CHOOSE A PHOTO SPOT TO BEGIN";

    }


    // =========================================
    // ENTER
    // =========================================

    enter() {

        this.time = 0;

        this.cloudOffset = 0;

        this.flashTimer = 0;

        this.sparkleTimer = 0;

        this.selectedSpot = null;

        this.photos = [];

        this.selectedPhotoIndex = null;

        this.galleryOpen = false;

        this.message =
            "CHOOSE A PHOTO SPOT TO BEGIN";

    }


    // =========================================
    // UPDATE
    // =========================================

    update() {

        this.time += 0.015;

        this.cloudOffset += 0.35;

        this.sparkleTimer += 0.05;


        if (this.cloudOffset > width + 120) {

            this.cloudOffset = -120;

        }


        if (this.flashTimer > 0) {

            this.flashTimer--;

        }

    }


    // =========================================
    // DISPLAY
    // =========================================

    display() {

        this.spotHitboxes = [];

        this.galleryHitboxes = [];

        this.shutterButton = null;

        this.galleryButton = null;

        this.closeButton = null;


        this.drawSky();

        this.drawSun();

        this.drawClouds();

        this.drawMountains();

        this.drawLandscape();

        this.drawFarmBuildings();

        this.drawFence();

        this.drawGarden();

        this.drawPhotoSpots();

        this.drawVisitors();

        this.drawInformation();

        this.drawCameraPanel();

        this.drawFlashEffect();


        if (this.galleryOpen) {

            this.drawGallery();

        }

        if (this.selectedPhotoIndex !== null) {

            this.drawPhotoPreview();

        }

    }


    // =========================================
    // SKY
    // =========================================

    drawSky() {

        let topColor = color(29, 74, 111);

        let bottomColor = color(157, 196, 194);


        noStroke();

        for (
            let y = 0;
            y < height * 0.58;
            y += 3
        ) {

            let amount = map(
                y,
                0,
                height * 0.58,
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

            rect(
                0,
                y,
                width,
                4
            );

        }

    }


    // =========================================
    // SUN
    // =========================================

    drawSun() {

        let x = width * 0.83;

        let y = height * 0.16;

        noStroke();


        // Glow

        for (let i = 4; i > 0; i--) {

            fill(
                255,
                220,
                153,
                12
            );

            circle(
                x,
                y,
                42 + i * 22
            );

        }


        // Sun

        fill(255, 222, 164);

        circle(
            x,
            y,
            43
        );

    }


    // =========================================
    // CLOUDS
    // =========================================

    drawClouds() {

        noStroke();

        fill(255, 255, 255, 160);


        for (let i = 0; i < 4; i++) {

            let x =
                (
                    i * width * 0.34 +
                    this.cloudOffset
                ) % (width + 180);

            let y = height * (
                0.15 + (i % 2) * 0.10
            );


            ellipse(
                x,
                y,
                65,
                25
            );

            ellipse(
                x + 24,
                y - 10,
                45,
                32
            );

            ellipse(
                x + 47,
                y,
                62,
                24
            );

        }

    }


    // =========================================
    // MOUNTAINS
    // =========================================

    drawMountains() {

        noStroke();


        // Distant mountains

        fill(99, 139, 151);

        beginShape();

        vertex(0, height * 0.48);

        vertex(width * 0.13, height * 0.25);
        vertex(width * 0.31, height * 0.42);
        vertex(width * 0.49, height * 0.22);
        vertex(width * 0.72, height * 0.43);
        vertex(width * 0.91, height * 0.23);
        vertex(width, height * 0.38);

        vertex(width, height * 0.63);

        vertex(0, height * 0.63);

        endShape(CLOSE);


        // Closer hills

        fill(66, 126, 91);

        beginShape();

        vertex(0, height * 0.48);

        vertex(width * 0.21, height * 0.41);
        vertex(width * 0.43, height * 0.53);
        vertex(width * 0.65, height * 0.39);
        vertex(width * 0.84, height * 0.50);
        vertex(width, height * 0.42);

        vertex(width, height);

        vertex(0, height);

        endShape(CLOSE);

    }


    // =========================================
    // LANDSCAPE
    // =========================================

    drawLandscape() {

        noStroke();

        fill(91, 147, 92);

        rect(
            0,
            height * 0.58,
            width,
            height * 0.42
        );


        // Foreground grass

        fill(111, 161, 91);

        beginShape();

        vertex(0, height * 0.72);

        vertex(width * 0.25, height * 0.61);
        vertex(width * 0.52, height * 0.70);
        vertex(width * 0.78, height * 0.61);
        vertex(width, height * 0.69);

        vertex(width, height);

        vertex(0, height);

        endShape(CLOSE);


        // Ground

        fill(115, 132, 79);

        rect(
            0,
            height * 0.82,
            width,
            height * 0.18
        );

    }


    // =========================================
    // FARM BUILDINGS
    // =========================================

    drawFarmBuildings() {

        let x = width * 0.39;

        let y = height * 0.40;

        let buildingW = width * 0.22;

        let buildingH = height * 0.24;


        // Building shadow

        noStroke();

        fill(36, 65, 48, 80);

        rect(
            x + 5,
            y + 7,
            buildingW,
            buildingH
        );


        // Main building

        fill(223, 211, 174);

        rect(
            x,
            y,
            buildingW,
            buildingH
        );


        // Roof

        fill(147, 65, 53);

        triangle(
            x - 18,
            y + 3,

            x + buildingW / 2,
            y - height * 0.10,

            x + buildingW + 18,
            y + 3
        );


        // Door

        fill(86, 57, 42);

        rect(
            x + buildingW * 0.40,
            y + buildingH * 0.48,
            buildingW * 0.20,
            buildingH * 0.52
        );


        // Windows

        fill(103, 164, 182);

        rect(
            x + buildingW * 0.10,
            y + buildingH * 0.23,
            buildingW * 0.21,
            buildingH * 0.24
        );

        rect(
            x + buildingW * 0.69,
            y + buildingH * 0.23,
            buildingW * 0.21,
            buildingH * 0.24
        );


        // Window frames

        stroke(102, 70, 51);

        strokeWeight(3);

        line(
            x + buildingW * 0.205,
            y + buildingH * 0.23,
            x + buildingW * 0.205,
            y + buildingH * 0.47
        );

        line(
            x + buildingW * 0.10,
            y + buildingH * 0.35,
            x + buildingW * 0.31,
            y + buildingH * 0.35
        );

        noStroke();


        // Barn decoration

        fill(255, 228, 179);

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.016, 9, 12)
        );

        text(
            "DAIRY FARM",
            x + buildingW / 2,
            y + buildingH * 0.40
        );

    }


    // =========================================
    // FENCE
    // =========================================

    drawFence() {

        let fenceY = height * 0.68;


        stroke(141, 91, 52);

        strokeWeight(5);


        // Horizontal rails

        line(
            width * 0.04,
            fenceY,
            width * 0.96,
            fenceY
        );

        line(
            width * 0.04,
            fenceY + 20,
            width * 0.96,
            fenceY + 20
        );


        // Vertical posts

        for (let i = 0; i < 13; i++) {

            let x =
                width * 0.04 +
                i * width * 0.92 / 12;

            line(
                x,
                fenceY - 15,
                x,
                fenceY + 32
            );

        }


        noStroke();

    }


    // =========================================
    // GARDEN
    // =========================================

    drawGarden() {

        let flowers = [

            {
                x: 0.07,
                y: 0.80
            },

            {
                x: 0.28,
                y: 0.88
            },

            {
                x: 0.68,
                y: 0.84
            },

            {
                x: 0.92,
                y: 0.79
            }

        ];


        for (let i = 0; i < flowers.length; i++) {

            let flower = flowers[i];

            this.drawFlower(
                width * flower.x,
                height * flower.y,
                i
            );

        }

    }


    // =========================================
    // FLOWER
    // =========================================

    drawFlower(x, y, index) {

        let colors = [

            [255, 187, 190],
            [255, 218, 120],
            [220, 190, 255],
            [255, 239, 216]

        ];

        let c = colors[index];


        noStroke();


        // Stem

        stroke(47, 102, 51);

        strokeWeight(3);

        line(
            x,
            y,
            x,
            y + 24
        );

        noStroke();


        // Petals

        fill(
            c[0],
            c[1],
            c[2]
        );

        for (let i = 0; i < 5; i++) {

            let angle =
                TWO_PI * i / 5;

            ellipse(
                x + cos(angle) * 8,
                y + sin(angle) * 8,
                12,
                12
            );

        }


        // Center

        fill(255, 221, 108);

        circle(
            x,
            y,
            9
        );

    }


    // =========================================
    // PHOTO SPOTS
    // =========================================

    drawPhotoSpots() {

        for (let spot of this.photoSpots) {

            let x = width * spot.x;

            let y = height * spot.y;


            let selected =
                this.selectedSpot === spot.id;


            // Spot marker

            noStroke();

            fill(
                selected
                    ? color(255, 220, 132)
                    : color(255, 255, 255, 205)
            );

            circle(
                x,
                y,
                selected ? 35 : 27
            );


            fill(36, 62, 56);

            textAlign(CENTER, CENTER);

            textSize(15);

            text(
                "✦",
                x,
                y
            );


            // Spot name

            fill(255);

            textSize(
                constrain(width * 0.015, 9, 12)
            );

            text(
                "SPOT " + (spot.id + 1),
                x,
                y + 30
            );


            // Save hitbox

            this.spotHitboxes.push({

                id: spot.id,

                x: x,

                y: y,

                radius: 29

            });

        }

    }


    // =========================================
    // VISITORS
    // =========================================

    drawVisitors() {

        let positions = [

            {
                x: width * 0.30,
                y: height * 0.80,
                color: [53, 89, 133]
            },

            {
                x: width * 0.49,
                y: height * 0.82,
                color: [168, 105, 78]
            },

            {
                x: width * 0.68,
                y: height * 0.79,
                color: [69, 119, 89]
            }

        ];


        for (let person of positions) {

            this.drawVisitor(
                person.x,
                person.y,
                person.color
            );

        }

    }


    // =========================================
    // VISITOR
    // =========================================

    drawVisitor(x, y, shirtColor) {

        push();

        translate(x, y);

        let bounce =
            sin(this.time * 2 + x) * 2;


        // Body

        noStroke();

        fill(
            shirtColor[0],
            shirtColor[1],
            shirtColor[2]
        );

        ellipse(
            0,
            20 + bounce,
            31,
            48
        );


        // Head

        fill(190, 145, 111);

        ellipse(
            0,
            -13 + bounce,
            23,
            27
        );


        // Hair

        fill(39, 30, 27);

        arc(
            0,
            -21 + bounce,
            24,
            18,
            PI,
            TWO_PI
        );


        // Legs

        stroke(37, 47, 60);

        strokeWeight(5);

        line(
            -6,
            40 + bounce,
            -8,
            56
        );

        line(
            6,
            40 + bounce,
            8,
            56
        );

        pop();

    }


    // =========================================
    // INFORMATION
    // =========================================

    drawInformation() {

        noStroke();

        textAlign(CENTER, CENTER);


        fill(255);

        textSize(
            constrain(width * 0.026, 13, 19)
        );

        text(
            "CIMORY DAIRYLAND",
            width / 2,
            height * 0.055
        );


        fill(255, 231, 183);

        textSize(
            constrain(width * 0.018, 10, 14)
        );

        text(
            this.message,
            width / 2,
            height * 0.95
        );

    }


    // =========================================
    // CAMERA PANEL
    // =========================================

    drawCameraPanel() {

        let panelW = width * 0.48;

        let panelH = height * 0.10;

        let panelX = (width - panelW) / 2;

        let panelY = height * 0.85;


        // Panel background

        noStroke();

        fill(21, 34, 39, 230);

        rect(
            panelX,
            panelY,
            panelW,
            panelH,
            14
        );


        // Camera button

        let cameraX = width * 0.50;

        let cameraY = panelY + panelH / 2;


        fill(
            this.selectedSpot !== null
                ? color(235, 184, 111)
                : color(111, 124, 129)
        );

        circle(
            cameraX,
            cameraY,
            43
        );


        fill(39, 48, 52);

        this.drawCameraIcon(
            cameraX,
            cameraY
        );


        this.shutterButton = {

            x: cameraX,

            y: cameraY,

            radius: 23

        };


        // Gallery button

        let galleryX = width * 0.72;

        fill(87, 118, 134);

        circle(
            galleryX,
            cameraY,
            34
        );


        fill(255);

        textAlign(CENTER, CENTER);

        textSize(17);

        text(
            "▣",
            galleryX,
            cameraY
        );


        this.galleryButton = {

            x: galleryX,

            y: cameraY,

            radius: 19

        };


        // Photo count

        fill(255);

        textSize(
            constrain(width * 0.018, 10, 13)
        );

        text(
            "PHOTOS " + this.photos.length,
            width * 0.28,
            cameraY
        );

    }


    // =========================================
    // CAMERA ICON
    // =========================================

    drawCameraIcon(x, y) {

        push();

        translate(x, y);

        noStroke();

        fill(40, 47, 53);

        rect(
            -12,
            -8,
            24,
            17,
            4
        );


        rect(
            -6,
            -12,
            12,
            5,
            2
        );


        fill(230, 235, 220);

        circle(
            0,
            0,
            11
        );


        fill(82, 110, 118);

        circle(
            0,
            0,
            6
        );

        pop();

    }


    // =========================================
    // FLASH EFFECT
    // =========================================

    drawFlashEffect() {

        if (this.flashTimer <= 0) {

            return;

        }


        let opacity = map(
            this.flashTimer,
            1,
            12,
            0,
            220
        );


        noStroke();

        fill(
            255,
            255,
            255,
            opacity
        );

        rect(
            0,
            0,
            width,
            height
        );

    }


    // =========================================
    // TAKE PHOTO
    // =========================================

    takePhoto() {

        if (this.selectedSpot === null) {

            this.message =
                "SELECT A PHOTO SPOT FIRST";

            return;

        }


        let spot =
            this.photoSpots[this.selectedSpot];


        if (!spot) {

            return;

        }


        this.photos.push({

            spotId: spot.id,

            name: spot.name,

            description: spot.description,

            color: spot.color.slice(),

            number: this.photos.length + 1

        });


        this.flashTimer = 12;

        this.message =
            "PHOTO " + this.photos.length + " CAPTURED!";


        this.selectedPhotoIndex =
            this.photos.length - 1;

    }


    // =========================================
    // GALLERY
    // =========================================

    drawGallery() {

        // Dark overlay

        noStroke();

        fill(7, 14, 22, 220);

        rect(
            0,
            0,
            width,
            height
        );


        let panelW = width * 0.80;

        let panelH = height * 0.65;

        let panelX = (width - panelW) / 2;

        let panelY = (height - panelH) / 2;


        // Main panel

        fill(27, 39, 47);

        rect(
            panelX,
            panelY,
            panelW,
            panelH,
            16
        );


        // Heading

        fill(255, 224, 173);

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.03, 14, 21)
        );

        text(
            "OUR PHOTO GALLERY",
            width / 2,
            panelY + 35
        );


        // Close button

        let closeX = panelX + panelW - 23;

        let closeY = panelY + 22;


        fill(232, 188, 126);

        circle(
            closeX,
            closeY,
            27
        );


        fill(40);

        textSize(18);

        text(
            "×",
            closeX,
            closeY
        );


        this.closeButton = {

            x: closeX,

            y: closeY,

            radius: 16

        };


        if (this.photos.length === 0) {

            fill(210);

            textSize(
                constrain(width * 0.02, 11, 15)
            );

            text(
                "NO PHOTOS YET. TAKE YOUR FIRST PICTURE!",
                width / 2,
                height * 0.55
            );

            return;

        }


        // Gallery cards

        let cardWidth = panelW * 0.24;

        let cardHeight = panelH * 0.47;

        let gap = panelW * 0.04;


        let visibleCount = min(
            this.photos.length,
            3
        );


        let totalWidth =
            visibleCount * cardWidth +
            (visibleCount - 1) * gap;

        let startX =
            width / 2 - totalWidth / 2;


        for (let i = 0; i < visibleCount; i++) {

            let photo = this.photos[i];

            let x =
                startX + i * (cardWidth + gap);

            let y =
                panelY + panelH * 0.28;


            this.drawPolaroid(
                x,
                y,
                cardWidth,
                cardHeight,
                photo,
                false
            );


            this.galleryHitboxes.push({

                index: i,

                x: x + cardWidth / 2,

                y: y + cardHeight / 2,

                w: cardWidth,

                h: cardHeight

            });

        }


        // Extra photo counter

        fill(200);

        textSize(
            constrain(width * 0.017, 10, 13)
        );

        text(
            this.photos.length +
            " PHOTO(S) CAPTURED",

            width / 2,

            panelY + panelH * 0.88
        );

    }


    // =========================================
    // POLAROID
    // =========================================

    drawPolaroid(
        x,
        y,
        w,
        h,
        photo,
        large
    ) {

        push();

        // Paper

        noStroke();

        fill(244, 239, 221);

        rect(
            x,
            y,
            w,
            h,
            3
        );


        // Photo area

        fill(
            photo.color[0],
            photo.color[1],
            photo.color[2]
        );

        rect(
            x + w * 0.09,
            y + h * 0.08,
            w * 0.82,
            h * 0.65
        );


        // Mini landscape

        fill(77, 123, 102);

        beginShape();

        vertex(
            x + w * 0.09,
            y + h * 0.48
        );

        vertex(
            x + w * 0.34,
            y + h * 0.25
        );

        vertex(
            x + w * 0.54,
            y + h * 0.48
        );

        vertex(
            x + w * 0.74,
            y + h * 0.30
        );

        vertex(
            x + w * 0.91,
            y + h * 0.48
        );

        vertex(
            x + w * 0.91,
            y + h * 0.73
        );

        vertex(
            x + w * 0.09,
            y + h * 0.73
        );

        endShape(CLOSE);


        // Sun

        fill(255, 222, 152);

        circle(
            x + w * 0.76,
            y + h * 0.22,
            min(w, h) * 0.12
        );


        // Small visitors

        fill(41, 49, 58);

        circle(
            x + w * 0.41,
            y + h * 0.53,
            min(w, h) * 0.09
        );

        rect(
            x + w * 0.37,
            y + h * 0.57,
            w * 0.08,
            h * 0.13,
            3
        );


        // Photo label

        fill(57, 52, 43);

        textAlign(CENTER, CENTER);

        textSize(
            large ? 12 : 10
        );

        text(
            "MEMORY #" + photo.number,
            x + w / 2,
            y + h * 0.84
        );

        pop();

    }


    // =========================================
    // PHOTO PREVIEW
    // =========================================

    drawPhotoPreview() {

        let photo =
            this.photos[this.selectedPhotoIndex];


        if (!photo) {

            return;

        }


        // Overlay

        noStroke();

        fill(5, 12, 20, 215);

        rect(
            0,
            0,
            width,
            height
        );


        // Large Polaroid

        let cardW = width * 0.42;

        let cardH = height * 0.56;

        let cardX = (width - cardW) / 2;

        let cardY = height * 0.18;


        this.drawPolaroid(
            cardX,
            cardY,
            cardW,
            cardH,
            photo,
            true
        );


        // Spot name

        fill(255, 226, 179);

        textAlign(CENTER, CENTER);

        textSize(
            constrain(width * 0.024, 12, 17)
        );

        text(
            photo.name,
            width / 2,
            cardY + cardH + 22
        );


        // Close button

        let closeX = cardX + cardW - 5;

        let closeY = cardY - 6;


        fill(238, 197, 135);

        circle(
            closeX,
            closeY,
            30
        );


        fill(35);

        textSize(19);

        text(
            "×",
            closeX,
            closeY
        );


        this.closeButton = {

            x: closeX,

            y: closeY,

            radius: 18

        };

    }


    // =========================================
    // MOUSE PRESSED
    // =========================================

    mousePressed() {

        // Gallery is open

        if (this.galleryOpen) {

            if (this.closeButton) {

                let d = dist(
                    mouseX,
                    mouseY,
                    this.closeButton.x,
                    this.closeButton.y
                );

                if (d < this.closeButton.radius) {

                    this.galleryOpen = false;

                    return;

                }

            }


            // Open selected gallery photo

            for (let item of this.galleryHitboxes) {

                let insideX =
                    mouseX >= item.x - item.w / 2 &&
                    mouseX <= item.x + item.w / 2;

                let insideY =
                    mouseY >= item.y - item.h / 2 &&
                    mouseY <= item.y + item.h / 2;


                if (insideX && insideY) {

                    this.selectedPhotoIndex =
                        item.index;

                    this.galleryOpen = false;

                    return;

                }

            }

            return;

        }


        // Photo preview is open

        if (this.selectedPhotoIndex !== null) {

            if (this.closeButton) {

                let d = dist(
                    mouseX,
                    mouseY,
                    this.closeButton.x,
                    this.closeButton.y
                );

                if (d < this.closeButton.radius) {

                    this.selectedPhotoIndex = null;

                    return;

                }

            }

            return;

        }


        // Select photo spot

        for (let spot of this.spotHitboxes) {

            let d = dist(
                mouseX,
                mouseY,
                spot.x,
                spot.y
            );

            if (d <= spot.radius) {

                this.selectedSpot = spot.id;

                this.message =
                    "NOW TAKE A PICTURE!";

                return;

            }

        }


        // Camera shutter

        if (this.shutterButton) {

            let d = dist(
                mouseX,
                mouseY,
                this.shutterButton.x,
                this.shutterButton.y
            );

            if (d <= this.shutterButton.radius) {

                this.takePhoto();

                return;

            }

        }


        // Gallery button

        if (this.galleryButton) {

            let d = dist(
                mouseX,
                mouseY,
                this.galleryButton.x,
                this.galleryButton.y
            );

            if (d <= this.galleryButton.radius) {

                this.galleryOpen = true;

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

        this.spotHitboxes = [];

        this.galleryHitboxes = [];

        this.selectedPhotoIndex = null;

        this.galleryOpen = false;

    }

}
