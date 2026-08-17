

const modal = document.querySelector('.modal');
const openModalBtn = document.querySelector('#btn-get');
const closeModalBtn = document.querySelector('.modal_close');

const openModal = ()  => {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

const closeModal = ( )  => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

const modalInterval = setTimeout(() => {
    openModal();
}, 10000)

const openModalByScroll = () => {
    if (window.scrollY + document.documentElement.clientHeight >= document.documentElement.scrollHeight - 5) {
        openModal()
        window.removeEventListener('scroll', openModalByScroll);
    }
}

openModalBtn.onclick = openModal;
closeModalBtn.onclick = closeModal;
modal.onclick = event => event.target.classList.contains('modal') && closeModal()
window.addEventListener('scroll', openModalByScroll);