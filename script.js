const allSideMenu = document.querySelectorAll('#sidebar .side-menu.top li a');

allSideMenu.forEach(items=>{
  const lis = items.parentElement;

  items.addEventListener('click', function(){
    allSideMenu.forEach(ies=>{
      ies.parentElement.classList.remove('active');
    })
    lis.classList.add('active');
  });
});

// TOGGLE SIDEBAR
const menuBar = document.querySelector('#contents nav .bx.bx-menu');
const sidebars = document.getElementById('sidebar');

menuBar.addEventListener('click', function(){
  sidebars.classList.toggle('hide');
})