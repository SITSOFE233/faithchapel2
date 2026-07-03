
document.addEventListener('DOMContentLoaded', function () {


  var toggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
  }


  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});


function handleContactSubmit(event) {
  event.preventDefault();

  var form = event.target;
  var name = form.querySelector('#name').value.trim();
  var phone = form.querySelector('#phone').value.trim();
  var message = form.querySelector('#message').value.trim();

  var successBox = document.getElementById('form-success');
  var errorBox = document.getElementById('form-error');

  if (!name || !phone || !message) {
    errorBox.textContent = 'Please fill in your name, phone number, and message before sending.';
    errorBox.style.display = 'block';
    successBox.style.display = 'none';
    return false;
  }

  errorBox.style.display = 'none';
  successBox.style.display = 'block';
  form.reset();

  setTimeout(function () {
    successBox.style.display = 'none';
  }, 7000);

  return false;
}
