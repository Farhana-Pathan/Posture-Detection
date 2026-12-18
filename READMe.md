# 🎭 Posture Detection & Face Tracking

An interactive computer vision project built using **JavaScript, p5.js, and ml5.js**. The application uses a webcam and the PoseNet model to detect human body keypoints in real time and enables interactive visual overlays that respond to facial movement.

## ✨ Features

- **Real-Time Pose Detection:** Detects human body keypoints using the PoseNet model.
- **Webcam Integration:** Captures live video through the device camera.
- **Interactive Image Overlays:** Displays visual elements such as sunglasses and a cigar based on detected facial positions.
- **Dynamic Image Scaling:** Adjusts overlay sizes based on the distance between the eyes.
- **Real-Time Tracking:** Updates overlay positions as the user moves.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Basic styling |
| JavaScript | Application logic |
| p5.js | Webcam capture and visual rendering |
| ml5.js | Machine learning integration |
| PoseNet | Real-time human pose estimation |

## 📂 Project Structure

```text
Posture-Detection/
│
├── index.html
├── sketch.js
├── style.css
│
├── images/
│   ├── Ronaldo.png
│   ├── specs.png
│   └── cigar.png
│
└── README.md
```

*Adjust the filenames above to match your actual repository.*

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Farhana-Pathan/Posture-Detection.git
```

### 2. Navigate to the project folder

```bash
cd Posture-Detection
```

### 3. Run the application

Open the project in VS Code and launch `index.html` using Live Server.

### 4. Allow camera access

Grant webcam permission when your browser requests it.

## 🧠 How It Works

1. The webcam captures live video using p5.js.
2. PoseNet processes the video and detects body keypoints.
3. Facial reference points, such as the nose and eyes, are used to calculate overlay positions.
4. The distance between the eyes determines the dynamic scaling of visual elements.
5. The canvas continuously updates to display the interactive overlays.

## 📚 Learning Objectives

This project helped me explore:

- Fundamentals of computer vision.
- Machine learning models in JavaScript.
- Real-time human pose estimation.
- Working with webcam input.
- Coordinate mapping and image positioning.
- Dynamic scaling and interactive graphics.

## 🔮 Future Improvements

- Improve facial landmark tracking for more accurate overlay positioning.
- Add additional interactive filters and effects.
- Improve tracking stability and reduce visual fluctuations.
- Explore face detection models for more precise facial feature tracking.

## 👩‍💻 Author

**Farhana Pathan**

B.Sc. Computer Science Student | Aspiring Full Stack Developer

[GitHub](https://github.com/Farhana-Pathan)

---

*Built as a hands-on exploration of machine learning, computer vision, and interactive web development.*
