let menu = document.querySelector('#menu-icon');
let close = document.querySelector('.ri-close-line');
let navlist = document.querySelector('.navbar2');
let body = document.querySelector('#body');

document.querySelectorAll('.img').forEach((imgContainer, index) => {
    const heartIcon = imgContainer.querySelector(`.ri-heart-2-fill`);

    imgContainer.addEventListener('mouseover', () => {
        heartIcon.classList.add('show-icon-heart');
    });

    imgContainer.addEventListener('mouseout', () => {
        heartIcon.classList.remove('show-icon-heart');
    });
});




menu.onclick = () => {
    close.classList.add('show');
    menu.classList.add('hide');
    navlist.classList.add('open');
    body.classList.add('overflow-hidden');
}
close.onclick = () => {
    close.classList.remove('show');
    menu.classList.remove('hide');
    navlist.classList.remove('open');
    body.classList.remove('overflow-hidden');
}

const toggleLinks = (downSelector, upSelector, linksSelector) => {
    let down = document.querySelector(downSelector);
    let up = document.querySelector(upSelector);
    let links = document.querySelector(linksSelector);

    down.onclick = () => {
        links.classList.add('show-links');
        up.classList.add('show');
        down.classList.add('hide');
    }
    up.onclick = () => {
        links.classList.remove('show-links');
        up.classList.remove('show');
        down.classList.remove('hide');
    }
}

toggleLinks('.down1', '.up1', '.nav-links1');
toggleLinks('.down2', '.up2', '.nav-links2');
toggleLinks('.down3', '.up3', '.nav-links3');
toggleLinks('.down4', '.up4', '.nav-links4');
toggleLinks('.down5', '.up5', '.nav-links5');

function openpage1() {
    document.querySelector('.collection-page').classList.add('show-menu');
}
document.querySelector('.collection').addEventListener('mouseover' , openpage1)

function closepage1() {
    document.querySelector('.collection-page').classList.remove('show-menu');
}
document.querySelector('.collection').addEventListener( 'mouseleave' , closepage1)

function openpage11() {
    document.querySelector('.collection-page').classList.add('show-menu');
}
document.querySelector('.collection-page').addEventListener('mouseover' , openpage11)

function closepage11() {
    document.querySelector('.collection-page').classList.remove('show-menu');
}
document.querySelector('.collection-page').addEventListener( 'mouseleave' , closepage11)

function openpage2() {
    document.querySelector('.new-page').classList.add('show-menu');
}
document.querySelector('.new-in').addEventListener('mouseover' , openpage2)

function closepage2() {
    document.querySelector('.new-page').classList.remove('show-menu');
}
document.querySelector('.new-in').addEventListener( 'mouseleave' , closepage2)

function openpage22() {
    document.querySelector('.new-page').classList.add('show-menu');
}
document.querySelector('.new-page').addEventListener('mouseover' , openpage22)

function closepage22() {
    document.querySelector('.new-page').classList.remove('show-menu');
}
document.querySelector('.new-page').addEventListener( 'mouseleave' , closepage22)


function openpage3() {
    document.querySelector('.modiweek-page').classList.add('show-menu');
}
document.querySelector('.modiweek').addEventListener('mouseover' , openpage3)

function closepage3() {
    document.querySelector('.modiweek-page').classList.remove('show-menu');
}
document.querySelector('.modiweek').addEventListener( 'mouseleave' , closepage3)

function openpage33() {
    document.querySelector('.modiweek-page').classList.add('show-menu');
}
document.querySelector('.modiweek-page').addEventListener('mouseover' , openpage33)

function closepage33() {
    document.querySelector('.modiweek-page').classList.remove('show-menu');
}
document.querySelector('.modiweek-page').addEventListener( 'mouseleave' , closepage33)




function openpage4() {
    document.querySelector('.plus-page').classList.add('show-menu');
}
document.querySelector('.plus').addEventListener('mouseover' , openpage4)

function closepage4() {
    document.querySelector('.plus-page').classList.remove('show-menu');
}
document.querySelector('.plus').addEventListener( 'mouseleave' , closepage4)

function openpage44() {
    document.querySelector('.plus-page').classList.add('show-menu');
}
document.querySelector('.plus-page').addEventListener('mouseover' , openpage44)

function closepage44() {
    document.querySelector('.plus-page').classList.remove('show-menu');
}
document.querySelector('.plus-page').addEventListener( 'mouseleave' , closepage44)




function openpage5() {
    document.querySelector('.sustainability-page').classList.add('show-menu');
}
document.querySelector('.sustainability').addEventListener('mouseover' , openpage5)

function closepage5() {
    document.querySelector('.sustainability-page').classList.remove('show-menu');
}
document.querySelector('.sustainability').addEventListener( 'mouseleave' , closepage5)

function openpage55() {
    document.querySelector('.sustainability-page').classList.add('show-menu');
}
document.querySelector('.sustainability-page').addEventListener('mouseover' , openpage55)

function closepage55() {
    document.querySelector('.sustainability-page').classList.remove('show-menu');
}
document.querySelector('.sustainability-page').addEventListener( 'mouseleave' , closepage55)


