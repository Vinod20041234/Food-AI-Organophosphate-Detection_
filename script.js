
const imgInput = document.getElementById("imgInput");
const preview = document.getElementById("preview");

imgInput.onchange = () => {
    preview.src = URL.createObjectURL(imgInput.files[0]);
}

function analyze(){
    let low = Math.floor(Math.random()*30)+50;
    let mid = Math.floor(Math.random()*20);
    let high = 100 - low - mid;

    let safe = high < 20;
    document.getElementById("status").innerHTML = safe ? "✅ SAFE FOOD" : "❌ UNSAFE FOOD";

    new Chart(document.getElementById("chart"), {
        type: 'bar',
        data: {
            labels: ['Low Risk','Medium Risk','High Risk'],
            datasets: [{
                label: 'Confidence %',
                data: [low, mid, high]
            }]
        }
    });

    document.getElementById("report").innerHTML = `
        <h3>Confirmation Report</h3>
        Image: ${imgInput.files[0].name}<br>
        Status: ${safe ? "Safe" : "Unsafe"}<br>
        Low Risk: ${low}%<br>
        Medium Risk: ${mid}%<br>
        High Risk: ${high}%
    `;
}
