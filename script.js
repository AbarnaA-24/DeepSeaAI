// PARTICLE BACKGROUND

particlesJS("particles-js", {
  particles: {
    number: {
      value: 80
    },
    size: {
      value: 3
    },
    color: {
      value: "#00e5ff"
    },
    line_linked: {
      enable: true,
      color: "#00e5ff"
    },
    move: {
      speed: 2
    }
  }
});

// MOCK AI PREDICTION

function predictDNA(){

  const input =
    document.getElementById("dnaInput").value;

  const result =
    document.getElementById("predictionResult");

  if(input.length < 20){

    result.innerHTML =
      "⚠ Please enter a valid DNA sequence.";

    return;
  }

  // Mock AI predictions

  const predictions = [
    "Amorphea",
    "SAR",
    "Archaeplastida",
    "Discoba"
  ];

  const randomPrediction =
    predictions[
      Math.floor(Math.random()*predictions.length)
    ];

  const confidence =
    (80 + Math.random()*19).toFixed(2);

  result.innerHTML = `
    🌊 Predicted Phylum:
    <strong>${randomPrediction}</strong>
    <br><br>
    Confidence Score:
    <strong>${confidence}%</strong>
  `;
}
// BIODIVERSITY CHART

const ctx =
document.getElementById('biodiversityChart');

new Chart(ctx, {

  type: 'doughnut',

  data: {

    labels: [
      'Amorphea',
      'SAR',
      'Archaeplastida',
      'Discoba'
    ],

    datasets: [{

      data: [40, 30, 20, 10],

      backgroundColor: [
        '#00e5ff',
        '#00ff95',
        '#ff9800',
        '#e91e63'
      ]

    }]
  },

  options: {

    plugins: {

      legend: {
        labels: {
          color: 'white'
        }
      }
    }
  }
});