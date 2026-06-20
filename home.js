document.addEventListener('DOMContentLoaded', () => {
  const orderButtons = document.querySelectorAll('.btn-add-order');

  orderButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      const menuCard = event.target.closest('.menu-card');
      let itemTitle = 'Item';

      if (menuCard) {
        const titleElement = menuCard.querySelector('.item-title');
        if (titleElement) {
          itemTitle = titleElement.textContent.trim();
        }
      }

      const toast = document.createElement('div');
      toast.className = 'bh-order-toast'; 
      const icon = document.createElement('span');
      icon.className = 'bh-order-toast-icon';
      icon.textContent = '✦';
      const textContainer = document.createElement('div');
      textContainer.className = 'bh-order-toast-text';
      textContainer.textContent = `${itemTitle} has been added to your order!`;
      toast.appendChild(icon);
      toast.appendChild(textContainer);
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.classList.add('show');
      }, 50);

      setTimeout(() => {
        toast.classList.replace('show', 'hide');
        setTimeout(() => toast.remove(), 400);
      }, 4000);
    });
  });
});