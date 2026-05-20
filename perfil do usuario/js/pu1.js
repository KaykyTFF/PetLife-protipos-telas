const menuButton =
document.getElementById('menuButton');

const sidebar =
document.getElementById('sidebar');

/* MENU */

menuButton.addEventListener('click', () => {

    sidebar.classList.toggle('active');

});

/* FECHAR AO CLICAR FORA */

document.addEventListener('click', (event) => {

    const clicouNoMenu =
    sidebar.contains(event.target);

    const clicouNoBotao =
    menuButton.contains(event.target);

    if(
        !clicouNoMenu &&
        !clicouNoBotao
    ){
        sidebar.classList.remove('active');
    }

});

/* EDITAR */

const editBtn =
document.getElementById('editBtn');

editBtn.addEventListener('click', () => {

    alert('Abrir edição do perfil!');

});