const avatarBox = document.querySelector('.avatar-preview-wrapper');
const avatarInput = document.getElementById('avatar');
const avatarPreview = document.getElementById('avatar-preview');
const placeholder = document.querySelector('.avatar-placeholder');

const form = document.getElementById('ticket-form');
const ticketSection = document.getElementById('ticket');
const successSection = document.getElementById('success');

const ticketName = document.getElementById('ticket-name');
const ticketEmail = document.getElementById('ticket-email');
const ticketAvatar = document.getElementById('ticket-avatar');

const successName = document.getElementById('success-name');
const successEmail = document.getElementById('success-email');
const successAvatar = document.getElementById('success-avatar');


avatarBox.addEventListener('click', () => {
  avatarInput.click();
});


avatarInput.addEventListener('change', function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      avatarPreview.src = e.target.result;
      avatarPreview.style.display = 'block';
      placeholder.style.display = 'none';
    };
    reader.readAsDataURL(file);
  } else {
    avatarPreview.style.display = 'none';
    placeholder.style.display = 'block';
  }
});


form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = form.fname.value;
  const email = form.eaddress.value;

  ticketName.textContent = name;
  ticketEmail.textContent = email;
  successName.textContent = name;
  successEmail.textContent = email;

  const file = avatarInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (event) {
      ticketAvatar.src = event.target.result;
      successAvatar.src = event.target.result;
    };
    reader.readAsDataURL(file);
  } else {
    ticketAvatar.src = '';
    successAvatar.src = '';
  }

  form.classList.add('hidden');
  ticketSection.classList.add('hidden');
  successSection.classList.remove('hidden');
});
