/* этот скрипт использует такие классы:
✦ save-button — кнопка «Сохранить на память», открывает окно
✦ dialog — само модальное окно (закрывается кнопкой ОК внутри form method="dialog") */

const saveButton = document.querySelector('.save-button');
const dialog = document.querySelector('.dialog');

saveButton.addEventListener('click', () => dialog.showModal());