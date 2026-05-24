"use strict";

$(document).ready(function() {

    var galleries = $('.news-gallery').adGallery({
        loader_image: base_url + '/assets/images/ajax-loader.gif',
        effect: 'fade',
        animation_speed: 500,
        slideshow: {
            enable: true,
            autostart: true,
            speed: 5000
        }
    });

    var video_galleries = $('.video-gallery').adGallery({
        loader_image: base_url + '/assets/images/ajax-loader.gif',
        effect: 'fade',
        animation_speed: 500,
        slideshow: {
            enable: true,
            autostart: true,
            speed: 5000
        }
    });

    $(".img").hover(function() {
        $(".img").stop(true, false).addClass('hvr-bounce-in');
        $(".img").stop(true, false).removeClass('hvr-bounce-out');
    }, function() {
        $(".img").stop(true, false).removeClass('hvr-bounce-in');
        $(".img").stop(true, false).addClass('hvr-bounce-out');
    });
    var getUrlParameter = function getUrlParameter(sParam) {
        var sPageURL = decodeURIComponent(window.location.search.substring(1)),
            sURLVariables = sPageURL.split('&'),
            sParameterName,
            i;

        for (i = 0; i < sURLVariables.length; i++) {
            sParameterName = sURLVariables[i].split('=');

            if (sParameterName[0] === sParam) {
                return sParameterName[1] === undefined ? true : sParameterName[1];
            }
        }
    };


    if (getUrlParameter('scan') != 0) {
        $("#scan").toggle(function() {
            $(this).animate({
                height: 0,
                width: 235
            }, 500);
            $('.scan01, .bodyscans-item').css('opacity', '1');
            $(".scan01, .bodyscans-item").hide();
            $(".scan01, .bodyscans-item").delay(1500).fadeIn(500);

        });
        $("#scan").toggle(function() {
            $(this).animate({
                height: 210,
                width: 235
            }, 500);
            $('.scan01').css('opacity', '1');
        });


    } else {

        $("#scan").fadeOut(0, function() {
            $("#scan").css("background", "none");
            $("#scan").fadeIn();
            $('.scan01').css('opacity', '1');
            $('.scan01, .bodyscans-item').css('opacity', '1');
        })
    }

});