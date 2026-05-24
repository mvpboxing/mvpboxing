$(document).ready(function() {

    let width = window.innerWidth

    $(".lazy").slick({
        dots: true,
        infinite: true,
        speed: 700,
        autoplay: true,
        autoplaySpeed: 2000,
        arrows: false,
        slidesToShow: 1,
        slidesToScroll: 1
    });


    $(".slider").on("afterChange", function() {
        carouselCaption();
    })

    function carouselCaption() {
        $(".slider img, #caption-list").removeClass('d-none').addClass('d-show');
        let captionId;
        let id = $('.slick-slide.slick-current').children().children().children('img');
        captionId = $(id).attr('id')
        $('.slick-caption').hide();
        $('.' + captionId).fadeIn();
    }
    carouselCaption();
});