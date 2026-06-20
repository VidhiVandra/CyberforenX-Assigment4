document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('booking-form');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      // Gather form values
      const name = form.querySelector('input[type="text"]').value;
      const selectBoxes = form.querySelectorAll('select');
      const guests = selectBoxes[0].value;
      const date = form.querySelector('input[type="date"]').value;
      const time = selectBoxes[1].value;

      // Create main toast container
      const toast = document.createElement('div');
      toast.className = 'bh-toast';

      // Create an eye-catching gold checkmark icon
      const icon = document.createElement('span');
      icon.className = 'bh-toast-icon';
      icon.textContent = '✦'; // Premium spark/star icon

      // Create text area
      const textContainer = document.createElement('div');
      textContainer.className = 'bh-toast-text';
      textContainer.textContent = `Reservation confirmed for ${name} (${guests} guests on ${date} at ${time}).`;

      // Assemble and add to body
      toast.appendChild(icon);
      toast.appendChild(textContainer);
      document.body.appendChild(toast);

      // Trigger slide in animation smoothly
      setTimeout(() => {
        toast.classList.add('show');
      }, 50);

      // Slide away and delete after 4 seconds
      setTimeout(() => {
        toast.classList.replace('show', 'hide');
        setTimeout(() => toast.remove(), 400);
      }, 4000);

      form.reset();
    });
  }
});