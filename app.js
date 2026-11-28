function checkScam() {
  let text = document.getElementById("text").value.toLowerCase();
  let score = 0;
  let reasons = [];
  let scamWords = [
    ["double your money", 30, "Uthembisa ukuphinda imali"],
    ["send r", 25, "Ucela uthumele imali kuqala"],
    ["whatsapp me", 20, "Ufuna ukukukhipha kuReddit uye kuWhatsApp"],
    ["guaranteed profit", 25, "Akukho profit e-guaranteed"],
    ["quick money", 15, "Imali esheshayo = scam"],
    ["crypto giveaway", 30, "Ama-crypto giveaway amaningi yi-scam"],
    ["dm me", 10, "Ufuna ukukhuluma ngasese"]
  ];
  scamWords.forEach(word => {
    if (text.includes(word[0])) {
      score += word[1];
      reasons.push("⚠️ " + word[2]);
    }
  });
  let result = document.getElementById("result");
  if (score >= 50) {
    result.innerHTML = `<h2 style="color:red">🔴 SCAM! ${score}% - UNGAYIFAKI IMALI!</h2>` + reasons.join("<br>");
  } else if (score >= 20) {
    result.innerHTML = `<h2 style="color:orange">🟡 QAPHELA! ${score}% - Kungaba yi-scam</h2>` + reasons.join("<br>");
  } else {
    result.innerHTML = `<h2 style="color:green">🟢 IBONAKALA IPHEPHILE ${score}%</h2><p>Kodwa hlala uqaphile!</p>`;
  }
}
