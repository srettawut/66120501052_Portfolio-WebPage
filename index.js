function toggleMenu(){
    const sidebar = document.getElementById('sidebar');
    const main = document.getElementById('main-content');

    if(sidebar.style.left==='0px'){
        sidebar.style.left='-250px';
        main.style.marginLeft='0';
    }
    else{
        sidebar.style.left='0px';
        main.style.marginLeft='250px';
    }
}

function goHome(){
    toggleMenu();
}

function goProject(){
    window.location.href='project.html';
}