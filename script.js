//sayac
let sayac = 0;
let sayacElementi = document.getElementById("suSayaci");
let progressBar = document.getElementById("progressBar");


let maxDeger = 5000; 

setInterval(() => {
  sayac += 50; 
  if (sayac > maxDeger) sayac = maxDeger; 

 
  sayacElementi.textContent = sayac.toLocaleString();

  
  let yuzde = (sayac / maxDeger) * 100;
  progressBar.style.width = yuzde + "%";
  progressBar.textContent = Math.floor(yuzde) + "%";
}, 1000);


document.addEventListener("DOMContentLoaded", function() {
  const backToTopButton = document.getElementById('backToTop');

  window.addEventListener("scroll", function() {
    if (window.scrollY > 200) {
      backToTopButton.style.display = "block";
    } else {
      backToTopButton.style.display = "none";
    }
  });

  backToTopButton.addEventListener("click", function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});

// farkındalık

 document.getElementById("surveyForm").addEventListener("submit", function(e){
      e.preventDefault();

      let totalScore = 0;
      let questions = ["q1","q2","q3","q4","q5"];

      questions.forEach(q => {
        let answer = document.querySelector('input[name="'+q+'"]:checked');
        if(answer){
          totalScore += parseInt(answer.value);
        }
      });


      let maxScore = 11;
      let percent = Math.round((totalScore / maxScore) * 100);

      let scoreText = "";
      if(percent < 40){
        scoreText = "💧 Su bilincinizi artırmaya ihtiyacınız var.";
      } else if(percent < 70){
        scoreText = "🌿 İyi gidiyorsunuz, daha dikkatli olabilirsiniz!";
      } else {
        scoreText = "🌟 Harika! Su bilinci çok yüksek.";
      }

      document.getElementById("scoreText").innerText = scoreText;
      let progressBar = document.getElementById("progressBar");
      progressBar.style.width = percent + "%";
      progressBar.innerText = percent + "%";

      if(percent < 40){
        progressBar.className = "progress-bar bg-danger";
      } else if(percent < 70){
        progressBar.className = "progress-bar bg-warning text-dark";
      } else {
        progressBar.className = "progress-bar bg-success";
      }

      document.getElementById("result").style.display = "block";
      document.getElementById("result").scrollIntoView({behavior:"smooth"});
    });

      // bağış
    
  document.addEventListener("DOMContentLoaded", function () {
  const amountButtons = document.querySelectorAll(".amount-btn");
  const customAmountInput = document.getElementById("customAmount");
  const donationForm = document.getElementById("donationForm");
  const emailInput = document.getElementById("email");

  let selectedAmount = null;

  
  amountButtons.forEach(button => {
    button.addEventListener("click", function () {
     
      amountButtons.forEach(btn => btn.classList.remove("selected"));
    
      button.classList.add("selected");

 
      selectedAmount = parseInt(button.textContent.replace("TL", "").trim());

      customAmountInput.value = "";
    });
  });

 
  customAmountInput.addEventListener("input", function () {
    amountButtons.forEach(btn => btn.classList.remove("selected"));
    selectedAmount = parseInt(customAmountInput.value);
  });


  donationForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = emailInput.value.trim();
    const amount = selectedAmount;

    if (!email || !validateEmail(email)) {
      alert("Lütfen geçerli bir e-mail adresi girin.");
      return;
    }

    if (!amount || amount <= 0) {
      alert("Lütfen geçerli bir bağış miktarı girin veya seçin.");
      return;
    }

   
    alert("Teşekkürler! " + amount + " TL tutarında bağışınız için e-posta adresinize bilgi gönderildi: " + email);
    donationForm.reset();
    amountButtons.forEach(btn => btn.classList.remove("selected"));
    selectedAmount = null;
  });

  function validateEmail(email) {
    
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }
});




