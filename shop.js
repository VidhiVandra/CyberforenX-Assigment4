document.addEventListener('DOMContentLoaded', () => {
  const addToOrderButtons = document.querySelectorAll('.btn-add-cart');

  addToOrderButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      const brewCard = event.target.closest('.brew-card');
      if (!brewCard) return;
      const itemTitle = brewCard.querySelector('.brew-title').textContent;
      const toast = document.createElement('div');
      toast.className = 'bh-shop-toast';


      const icon = document.createElement('span');
      icon.className = 'bh-shop-toast-icon';
      icon.textContent = '✦';
      const textContainer = document.createElement('div');
      textContainer.className = 'bh-shop-toast-text';
      textContainer.textContent = `${itemTitle} added to your order!`;

      toast.appendChild(icon);
      toast.appendChild(textContainer);
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.classList.add('show');
      }, 50);

      setTimeout(() => {
        toast.classList.replace('show', 'hide');
        setTimeout(() => toast.remove(), 400);
      }, 3500);
    });
  });
});