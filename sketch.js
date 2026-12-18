
let ronaldoImg;
let posenet;
let noseX, noseY;
let reyeX, reyeY;
let leyeX, leyeY;
let singlePose;
let skeleton;
let specs, cigar;


function preload() {
    ronaldoImg = loadImage(
        './images/Ronaldo.png',
        function() {
            console.log("Ronaldo image loaded!");
        },
        function(error) {
            console.error("Image loading failed:", error);
        }
    );

    specs = loadImage(
        './images/specs.png',
        function() {
            console.log("specs image loaded!");
        },
        function(error) {
            console.error("specs loading failed:", error);
        }
    );

    cigar = loadImage(
        './images/cigar.png',
        function() {
            console.log("cigar image loaded!");
        },
        function(error) {
            console.error("cigar loading failed:", error);
        }
    );
}

function setup() {
    createCanvas(800, 600);
    capture = createCapture(VIDEO)
    capture.hide();

    posenet = ml5.poseNet(capture, modelLoaded);
    posenet.on('pose', receivedPoses)
    console.log(capture.width, capture.height);
}

function receivedPoses(poses) {
    if (poses.length > 0) {
        singlePose = poses[0].pose;
        skeleton = poses[0].skeleton
        
    }
}

function modelLoaded() {
    console.log('Model has Loaded');
}


function draw() {

    image(capture, 0, 0, 800, 600);

    let scaledX = 800 / capture.width;
    let scaledY = 600 / capture.height;

    
    // Check whether PoseNet has detected a pose
    if (singlePose) {

        fill(0, 255, 0);
        stroke(0, 255, 0);

        // Calculate distance between eyes
        let eyeDistance = dist(
            a = singlePose.leftEye.x,
            b = singlePose.leftEye.y,
            c = singlePose.rightEye.x,
            d = singlePose.rightEye.y
            
        );
        // if (frameCount % 60 === 0) {
        //     console.log("Eye Distance:", eyeDistance);
        // }

        // Calculate image size according to distance
        let imgSize;

        if (eyeDistance < 35) {
            imgSize = 100;
        }
        else if (eyeDistance < 45) {
            imgSize = 130;
        }
        else if (eyeDistance < 55) {
            imgSize = 170;
        }
        else if (eyeDistance < 65) {
            imgSize = 220;
        }
        else {
            imgSize = 300;
        }

        // Nose position
        let noseX = singlePose.nose.x * scaledX;
        let noseY = singlePose.nose.y * scaledY;

        // Display Ronaldo image
        image(
            ronaldoImg,
            noseX - imgSize / 2,
            noseY - imgSize / 2,
            imgSize,
            imgSize
        );

        // Draw keypoints
        for (let i = 0; i < singlePose.keypoints.length; i++) {

            let x = singlePose.keypoints[i].position.x * scaledX;
            let y = singlePose.keypoints[i].position.y * scaledY;

            ellipse(x, y, 15, 15);
        }

        // Draw skeleton
        stroke(0, 255, 0);
        strokeWeight(3);

        for (let j = 0; j < skeleton.length; j++) {

            let partA = skeleton[j][0];
            let partB = skeleton[j][1];

            line(
                partA.position.x * scaledX,
                partA.position.y * scaledY,
                partB.position.x * scaledX,
                partB.position.y * scaledY
            );
        }

        // Sunglasses
        image(
            specs,
            noseX - imgSize / 2,
            noseY - imgSize / 2,
            imgSize,
            imgSize
        );

        let cigarSize = imgSize * (2 / 3);

        // Dynamic position relative to nose
        let cigarX = noseX - cigarSize * 0;
        let cigarY = noseY + imgSize * 0.18;

        image(
            cigar,
            cigarX,
            cigarY,
            cigarSize,
            cigarSize
        );
    }
}
