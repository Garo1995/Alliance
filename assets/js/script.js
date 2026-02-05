$(document).ready(function () {
    $(".phone").mask('+7 (999)-999-99-99');
});

if ($('.content__menu>ul>li').has('ul')){
    $('.content__menu>ul>li>ul').parent().addClass('menu__active');
}

$('.open__menu').on('click',function (e) {
    $('body').toggleClass('body__fix');
    $('.content__left').toggleClass('content__fix');
    e.stopPropagation()
});
$('.close__menu').on('click',function (e) {
    $('body').removeClass('body__fix');
    $('.content__left').removeClass('content__fix');
    e.stopPropagation()
});
$('.content__left').on('click',function (e) {
    e.stopPropagation()
});

$(window).on('click', function (e) {
    let menuSort = $('.content__left');
    if (e.target !== menuSort) {
        menuSort.removeClass('content__fix')
    }
});
$(window).on('click', function (e) {
    let bodySort = $('body');
    if (e.target !== bodySort) {
        bodySort.removeClass('body__fix')
    }
});




$('.open_modal').on('click', function () {
    var attr = $(this).attr('data-val');
    var modal = $('#' + attr);
    let isCopyText = $(this).attr('data-is-copy-text');
    if (isCopyText) {
        $('.add-text-btn')[0].innerText = $(this)[0].innerText;
    }
    modal.removeClass('out');
    modal.fadeIn();
});

$('.close').on('click', function () {
    var prt = $(this).parents('.modal');
    prt.addClass('out')
    setTimeout(function () {
        prt.fadeOut();
    }, 100);

});

$('.close_this').on('click', function () {
    var prt = $(this).parents('.modal');
    prt.addClass('out');
    setTimeout(function () {
        prt.fadeOut();
    }, 100)
});
$(window).on('click', function (event) {
    $('.modal').each(function () {
        var gtattr = $(this).attr('id');
        var new_mod = $('#' + gtattr);
        var md_cnt = $(new_mod).find('.modal-content');

        if (event.target === $(md_cnt)[0]) {
            setTimeout(function () {
                $(new_mod).addClass('out');
                $(new_mod).fadeOut()

            }, 100)
        }
        if (event.target === this) {
            setTimeout(function () {
                $(new_mod).addClass('out');
                $(new_mod).fadeOut()

            }, 100)
        }
    })
});


$('.content__menu ul li').on('click', function (){
    $('.content__menu ul li').removeClass('content-menu__act');
    $(this).toggleClass('content-menu__act');
});

$('.spare__box').on('click', function (){
    $('.spare__box').removeClass('spare-parts__act');
    $(this).addClass('spare-parts__act');
});


$('.fav-name').on('click',function (){
    $('.fav-name').removeClass('fav-act');
    $(this).addClass('fav-act');
});

$('.pag-click').on('click',function (){
    $('.pag-click').removeClass('pag-act');
    $(this).addClass('pag-act');
});









document.addEventListener('DOMContentLoaded', () => {

    const getSort = ({ target }) => {
        const order = (target.dataset.order = -(target.dataset.order || -1));
        const index = [...target.parentNode.cells].indexOf(target);
        const collator = new Intl.Collator(['en', 'ru'], { numeric: true });
        const comparator = (index, order) => (a, b) => order * collator.compare(
            a.children[index].innerHTML,
            b.children[index].innerHTML
        );

        for(const tBody of target.closest('table').tBodies)
            tBody.append(...[...tBody.rows].sort(comparator(index, order)));

        for(const cell of target.parentNode.cells)
            cell.classList.toggle('sorted', cell === target);
    };

    document.querySelectorAll('.table_sort thead').forEach(tableTH => tableTH.addEventListener('click', () => getSort(event)));

});
