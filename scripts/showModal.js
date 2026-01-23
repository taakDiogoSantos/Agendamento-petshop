const botaoAbrir = document.getElementById('btnNewSchedule');
const modal = document.getElementById('newScheduleWindow');

botaoAbrir.addEventListener('click', () => {
    modal.showModal();
});