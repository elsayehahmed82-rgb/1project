window.addEventListener('DOMContentLoaded', function() {
  document.body.classList.add('body-animate');
  setTimeout(function() {
    document.body.classList.add('visible');
  }, 100); // تأخير بسيط للحركة
});