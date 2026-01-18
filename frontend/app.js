const BASE_URL = "http://127.0.0.1:8000";
const resultDiv = document.getElementById("result");

/* ===========================
   ANALYZE COINS
=========================== */
async function analyzeCoins() {
  const coinsInput = document.getElementById("analyzeCoins").value;

  if (!coinsInput.trim()) {
    alert("Enter at least one coin (e.g. bitcoin, ethereum)");
    return;
  }

  const coins = coinsInput.split(",").map(c => c.trim());

  resultDiv.innerHTML = "<p>🔍 Analyzing coins...</p>";

  try {
    const response = await fetch(`${BASE_URL}/crypto/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ coins })
    });

    const data = await response.json();

    // Safety check
    if (!data.analysis || data.analysis.length === 0) {
      resultDiv.innerHTML = "<p>No analysis data found.</p>";
      return;
    }

    // Clear previous output
    resultDiv.innerHTML = "";

    // Loop through all analyzed coins
    data.analysis.forEach((item, index) => {
      const { coin, summery, sentiment, key_factors, insights } = item;

      const keyFactorsHTML = key_factors.map((kf, i) => `
        <li>
          <strong>${i + 1}. ${kf.factor}</strong><br/>
          <span>${kf.impact}</span>
        </li>
      `).join("");

      const insightsHTML = insights.map(ins => `
        <li>${ins.prediction} — <strong>${ins.confidence}%</strong></li>
      `).join("");

      resultDiv.innerHTML += `
        <div style="border:1px solid #444; padding:15px; margin-bottom:20px; border-radius:8px;">
          <h2>🪙 ${coin}</h2>

          <p><strong>Summary:</strong><br/>${summery}</p>

          <p><strong>Sentiment:</strong> 
            <span style="color:${sentiment === "bullish" ? "green" : "red"}">
              ${sentiment.toUpperCase()}
            </span>
          </p>

          <h3>📌 Key Factors</h3>
          <ul>${keyFactorsHTML}</ul>

          <h3>📊 Insights</h3>
          <ul>${insightsHTML}</ul>
        </div>
      `;
    });

  } catch (error) {
    resultDiv.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
  }
}

/* ===========================
   COMPARE COINS
=========================== */
async function compareCoins() {
  const coinsInput = document.getElementById("compareCoins").value;

  if (!coinsInput.trim()) {
    alert("Enter coins to compare (e.g. bitcoin, ethereum)");
    return;
  }

  const coins = coinsInput.split(",").map(c => c.trim());

  resultDiv.innerHTML = "<p>⚖️ Comparing coins...</p>";

  try {
    const response = await fetch(`${BASE_URL}/crypto/compare`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ coins })
    });

    const data = await response.json();

    // Pretty display compare result
    resultDiv.innerHTML = `
      <h2>🔁 Coin Comparison Result</h2>
      <pre style="background:#111; padding:15px; border-radius:8px;">
${JSON.stringify(data, null, 2)}
      </pre>
    `;

  } catch (error) {
    resultDiv.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
  }
}
