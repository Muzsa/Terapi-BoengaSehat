// Footer year
document.getElementById('year').innerText = new Date().getFullYear();

// Sample open chat function
function openChat(){
  window.open('https://wa.me/6285855161665?text=Halo%20Boenga%20Sehat%2C%20saya%20mau%20konsultasi','_blank');
}

// Handle contact form (mock) — replace with backend integration when ready
function handleSubmit(e){
  e.preventDefault();
  var name = document.getElementById('name').value.trim();
  var phone = document.getElementById('phone').value.trim();
  var branch = document.getElementById('branch').value;
  var note = document.getElementById('note').value.trim();

  // Basic validation
  if(!name || !phone){
    document.getElementById('formMsg').innerText = 'Isi nama dan no. WA terlebih dahulu.';
    return false;
  }

  // Simulate send
  document.getElementById('formMsg').innerText = 'Terkirim! Admin akan menghubungi Anda via WA.';
  // Optionally open WA prefilled chat
  var msg = encodeURIComponent('Halo, saya '+name+' dari '+branch+'. '+(note?('Pesan: '+note):''));
  setTimeout(function(){
    window.open('https://wa.me/'+phone.replace(/\D/g,'')+'?text='+msg,'_blank');
  },600);

  // reset form partially
  document.getElementById('note').value = '';
  return false;
}

// Accessibility: reduce motion if user prefers
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.querySelectorAll('.device').forEach(function(el){
    el.style.transition='none';
    el.style.transform='none';
  });
}
