$(document).ready(function() {
    var searchPageNum = 1;
    $("#load_more_srchlist").click(function() {
        $("#listingLoader").show();
        $("#load_more_srchlist").hide();
        searchPageNum = parseInt(searchPageNum) + parseInt(1);
        var curURL = window.location.href;
        var queryString = curURL.split('?');
        if (queryString.length >= 2) {
            $.get("/loadMoreSearchList?page_no=" + searchPageNum + "&" + queryString[1], function(data) {
                $("#listingLoader").hide();
                $("#load_more_srchlist").show();
                $("#add_dynamic_list").append(data);
            });
        }
    });

    var hgt = $(window).height();
    var hdrHgt = $('header').height();
    var footHgt = $('#service_footer').height();
    var totalHgt = hgt - (parseInt(hdrHgt) + parseInt(footHgt));
    $(".service_content").css('min-height', totalHgt + 'px');
    $(window).resize(function() {
        var rszhgt = $(window).height();
        var rszhdrHgt = $('header').height();
        var rszfootHgt = $('#service_footer').height();
        var rsztotalHgt = rszhgt - (parseInt(rszhdrHgt) + parseInt(rszfootHgt));
        $(".service_content").css('min-height', rsztotalHgt + 'px');
    });

    getStreams();

    $("#accordion .collapse").on('show.bs.collapse', function(e) {
        // $("#accordion .header .question .arrow").removeClass("fa-arrow-down fa-arrow-right").addClass("fa-arrow-right");
        $(this).parents(".card").find(".arrow").removeClass("fa-arrow-right fa-arrow-down").addClass('fa-arrow-down');
    });
    $("#accordion .collapse").on('hide.bs.collapse', function(e) {
        // $("#accordion .header .question .arrow").removeClass("fa-arrow-down fa-arrow-right").addClass("fa-arrow-right");
        $(this).parents(".card").find(".arrow").removeClass("fa-arrow-right fa-arrow-down").addClass('fa-arrow-right');
    });
    /*
    $('.news_link').on('click', function(e) {
    	e.preventDefault();
    	var url = $(this).attr('href');
    	var params = getUrlVars(url);
    	url = url.replace(window.location.origin+'/news/', '');
    	var slug = url.split('/')
    	var type = slug[0];
    	var id = slug[1];
    	var ref = params['ref'];

    	localStorage.setItem("news", JSON.stringify({'type' : type, 'id' : id, 'ref' : ref}));

    	window.location.href = window.location.origin + '/tempnews';
    });
    */
    // // add padding top to show content behind navbar
    // $('body').css('padding-top', $('.smart-scroll').outerHeight() + 'px')

    // // detect scroll top or down
    // if ($('.smart-scroll').length > 0) { // check if element exists
    // 	var last_scroll_top = 0;
    // 	var init_scroll_block = $('.smart-scroll').outerHeight();
    // 	$(window).on('scroll', function() {
    // 		scroll_top = $(this).scrollTop();
    // 		if(scroll_top < last_scroll_top) {
    // 			// if(scroll_top > init_scroll_block) {
    // 				$('.smart-scroll').removeClass('scrolled-down').addClass('scrolled-up');
    // 				$('.smart-scroll').css('position', '');
    // 				$('.smart-scroll').css('top', '');
    // 				$('body').css('padding-top', '0px')
    // 			// }
    // 		} else {
    // 			if(scroll_top > init_scroll_block) {
    // 				$('.smart-scroll').css('position', 'fixed');
    // 				$('.smart-scroll').css('top', '0');
    // 				$('.smart-scroll').css('left', '0');
    // 				$('.smart-scroll').css('right', '0');
    // 				$('.smart-scroll').removeClass('scrolled-up').addClass('scrolled-down');
    // 				$('body').css('padding-top', $('.smart-scroll').outerHeight() + 'px')
    // 			} else {
    // 				$('.smart-scroll').css('position', '');
    // 				$('.smart-scroll').css('top', '');
    // 				$('body').css('padding-top', '0px')
    // 			}
    // 		}
    // 		last_scroll_top = scroll_top;
    // 	});
    // }
});

function getUrlVars(url) {
    var vars = [],
        hash;
    var hashes = url.slice(url.indexOf('?') + 1).split('&');
    for (var i = 0; i < hashes.length; i++) {
        hash = hashes[i].split('=');
        vars.push(hash[0]);
        vars[hash[0]] = hash[1];
    }
    return vars;
}

function checkForSearch(type) {
    if (type == '2') {
        var search_str = $("#keyword").val();
        var formId = 'mainsearch_page_form';
    } else {
        var search_str = $("#search_keyword").val();
        var formId = 'search_form_head';
    }
    search_str = search_str.trim();
    if (search_str == "" || search_str == null) {
        alert("Enter valid keyword for search");
        return false;
    } else if (search_str.length < 3) {
        alert("Enter atleast 3 words for Search");
        return false;
    }
    $("#" + formId).submit();
}

function getStreams() {
    var list = [];
    var domain = document.location.hostname;
    $(".news-caption").each(function(index, value) {
        var url = $(this).attr('href').split(domain + '/');
        if (url.length == 2) {
            list.push(url[1]);
        }
    });

    if (list.length > 0) {
        var data = {
            "feeds": list
        };
        $.ajax({
            type: 'post',
            url: window.location.origin + '/api/comments/getcommentscount',
            data: 'feeds=' + JSON.stringify(data),
            success: function(response) {
                response = JSON.parse(response);
                $.each(response, function(i, v) {

                    $(".news-caption").each(function(index, value) {
                        var url = $(this).attr('href').split(domain + '/');
                        if (url.length == 2 && v.uri == url[1]) {
                            if (v.comment_count > 0) {
                                $(this).parents('.feed').find('.comment-count').html(v.comment_count);
                                $(this).parents('.feed').find('.comment-count-block').css('visibility', 'visible');
                            }
                        }
                    });
                });


            }
        });
    }

}