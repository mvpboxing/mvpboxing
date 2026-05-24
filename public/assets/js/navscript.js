"use strict";

var menusDataVar = new Array();
var menusHgtVar = new Array();

function getMenuData(submenu) {
    if (typeof submenu == "undefined") {
        var sub_menu = '';
        var chkAlias = '';
    } else {
        var sub_menu = submenu.id;
        var chkAlias = sub_menu.split('_')[0];
    }
    if (typeof menusDataVar[chkAlias] == 'undefined' || chkAlias == '') {
        // var aurl = '<?php echo base_url() . 'managemenu/getmainmenu'; ?>/' + sub_menu;
        // var xmlhttp = new XMLHttpRequest();
        // xmlhttp.open('GET', aurl, true);
        // xmlhttp.onreadystatechange = function() {
        // if (xmlhttp.readyState === 4 && xmlhttp.status == 200) {
        var menuData = JSON.parse(atob($("#hdn").val()));
        var menuHtml = '';
        if (sub_menu == '') {
            $.each((menuData.navigation), function(k, v) {
                var link = 'javascript:void(0);';
                var call_back = '';
                if (v.link_to == 'custom') {
                    if (v.custom_url == '#') {
                        link = 'javascript:void(0);';
                    } else {
                        link = v.custom_url.replace("_", "-");
                    }
                }
                if (link.indexOf('javascript:void(0);') > -1 || link.indexOf('.com') > -1 || link.indexOf('.loc') > -1 || link.indexOf('.org') > -1) {} else {
                    link = base_url + link;
                }

                if (v.link_to == 'dropdown') {
                    call_back = ' onmouseenter="return getMenuData(this);"';
                }
                menuHtml += '<li class="menuHover"><a id="' + (v.menu_alias) + '_' + (v.menu_id) + '" href="' + link + '"' + call_back + '>' + (v.menu_name) + '</a>';
                if (v.link_to == 'dropdown') {
                    menuHtml += '<ul class="' + (v.menu_alias) + '-dropdown" id="' + (v.menu_alias) + '_dropdown" class="' + (v.menu_alias) + '-dropdown"><li class="text-center" id="' + (v.drop_menu_title) + '"><img title="Loading data.." class="dataLoader lazyload" data-src="' + base_url + 'assets/images/ajax-loader.gif" alt="loading..." /></li></ul>';
                }
                menuHtml += '</li>';
            });
            $('#main_menu_list').html(menuHtml);
        } else {
            var index = sub_menu.split('_');
            var menu = menuData.navigation.find(item => item.menu_alias == index[0]);

            var submenusdata = menu.sub_menus;
            var imagemenusdata = menu.image_menus;
            prepareSubMenusHTML(submenusdata, imagemenusdata, sub_menu);
        }
        // }
        // };
        // xmlhttp.send();
    }
}

function prepareSubMenusHTML(submenusdata, imagemenusdata, sub_menu) {
    var sub_menus_len = submenusdata.length;
    var img_menus_len = imagemenusdata.length;
    var alias_value = sub_menu.split('_')[0];
    menusDataVar[alias_value] = '';
    var el = $("#" + alias_value + "_dropdown").find("li");
    // Loading dropdown menus
    if (sub_menus_len > 0) {
        var dropMenuTitle = el.attr("id");
        if (dropMenuTitle != '') {
            menusDataVar[alias_value] += '<div class="left menus-set">';
        } else {
            menusDataVar[alias_value] += '<div>';
        }
        if (dropMenuTitle != '') {
            menusDataVar[alias_value] += '<div class="left main_menu_label">' + dropMenuTitle + '</div><div class="left arrow-right"></div>';
        }
        $.each(submenusdata, function(k, v) {
            var addLastClass = '';
            var menuLink = 'javascript:void(0)';
            if (k == (sub_menus_len - 1) && dropMenuTitle != '') {
                var addLastClass = ' class="lastmenu"';
            }
            if (v.link_to == 'custom') {
                if (v.custom_url == '#') {
                    menuLink = 'javascript:void(0);';
                } else {
                    menuLink = v.custom_url.replace("_", "-");
                }
            } else if (v.link_to == "article") {
                menuLink = (v.page_type).replace(/_/g, "-");
                menuLink = 'article/' + menuLink;
            }

            if (menuLink.indexOf('javascript:void(0);') > -1 || menuLink.indexOf('.com') > -1 || menuLink.indexOf('.loc') > -1 || menuLink.indexOf('.org') > -1) {} else {
                menuLink = base_url + menuLink;
            }

            var hTarget = (v.open_tab == "new") ? ' target="_blank"' : "";
            menusDataVar[alias_value] += '<div' + addLastClass + '><a href="' + menuLink + '"' + hTarget + ' title="' + (v.menu_name) + '">' + (v.menu_name) + '</a><i class="fa fa-chevron-right"></i></div>';
        });
        menusDataVar[alias_value] += '</div>';
        if (dropMenuTitle != '') {
            menusDataVar[alias_value] += '<div class="left menu_partiton_border"></div>';
        }
    }

    // Loading images menu
    if (img_menus_len > 0) {
        if (img_menus_len == 3) {
            $.each(imagemenusdata, function(k, v) {
                var hLink = "javascript:void(0);";
                if (v.link_type == 'custom') {
                    if (v.custom_url == '#') {
                        hLink = 'javascript:void(0);';
                    } else {
                        hLink = v.custom_url.replace("_", "-");
                    }
                } else if (v.link_type == "existing") {
                    hLink = (v.page_type).replace(/_/g, "-");
                    hLink = 'article/' + hLink;
                }

                if (hLink.indexOf('javascript:void(0);') > -1 || hLink.indexOf('.com') > -1 || hLink.indexOf('.loc') > -1 || hLink.indexOf('.org') > -1) {} else {
                    hLink = base_url + hLink;
                }

                var hTarget = (v.link_type == "custom") ? ' target="_blank"' : "";
                menusDataVar[alias_value] += '<div class=left><div class="left main_menu_label">' + v.title + '</div><div class="left arrow-right"></div><div class=image-main-frame><div class=frame-image>';
                menusDataVar[alias_value] += (hLink != "") ? '<a href="' + hLink + '"' + hTarget + '><img alt="" class="lazyload" height="145" data-src="' + base_url + 'assets/menusImg/' + v.image + '" width="205"></a>' : '<img alt="' + v.caption + '" class="lazyload" height="145" data-src="' + base_url + 'assets/menusImg/' + v.image + '" width="205">';
                menusDataVar[alias_value] += '</div><div class=frame-caption>' + v.caption + '</div></div></div>';
                if ((k + 1) < img_menus_len) {
                    menusDataVar[alias_value] += '<div class="left menu_partiton_border"></div>';
                } else {
                    menusDataVar[alias_value] += '<div class="clear"></div>';
                }
            });
        } else {
            menusDataVar[alias_value] += '<div class="left menu-bigdataframe"><div>';
            if (1) { // for 2 images set
                // if (alias_value == "mvp-fit") { // for 2 images set
                var j = 1;
                var topSection = '';
                var bottomSection = '<div><div class="menu-bigdataframe"><div class="image-main-frame">';
                $.each(imagemenusdata, function(k, v) {
                    var hLink = "";
                    if (v.link_type == 'custom') {
                        if (v.custom_url == '#') {
                            hLink = 'javascript:void(0);';
                        } else {
                            hLink = v.custom_url.replace("_", "-");
                        }
                    } else if (v.link_type == "existing") {
                        hLink = (v.page_type).replace(/_/g, "-");
                        hLink = 'article/' + hLink;
                    }

                    if (hLink.indexOf('javascript:void(0);') > -1 || hLink.indexOf('.com') > -1 || hLink.indexOf('.loc') > -1 || hLink.indexOf('.org') > -1) {} else {
                        hLink = base_url + hLink;
                    }

                    var hTarget = (v.link_type == "custom") ? ' target="_blank"' : "";

                    topSection += '<div class="left menu-equalframe">';
                    topSection += '<div class="left main_menu_label">' + v.title + '</div>';
                    topSection += '<div class="left arrow-right"></div>';
                    topSection += '</div>';

                    if (j == 2) {
                        bottomSection += '<div class="left text-partition mrgn-0"></div>';
                    }
                    bottomSection += '<div class="left menu-equalframe">';
                    bottomSection += '<div class="left"><div class="frame-image">';

                    bottomSection += (hLink != "") ? '<a href="' + hLink + '"' + hTarget + '>' : '';
                    bottomSection += '<img class="lazyload" alt="' + v.caption + '" height="145" data-src="' + base_url + 'assets/menusImg/' + v.image + '" width="205">';
                    bottomSection += (hLink != "") ? '</a>' : '';
                    bottomSection += '</div><div class="frame-caption">' + v.caption + '</div></div>';
                    bottomSection += '<div class="left frame-shorttext-1"><p>' + v.description + '</p></div>';
                    bottomSection += '</div>';
                    if (j == 2) {
                        topSection += '<div class="clear"></div>';
                        bottomSection += '<div class="clear"></div>';
                    }
                    j++;
                });
                bottomSection += '</div></div></div><div class="clear"></div>';
            } else { // for 1 image set
                var j = 1;
                var fClass, sClass, putLeft;
                var topSection = '';
                var bottomSection = '<div><div class="menu-bigdataframe"><div class="image-main-frame">';
                $.each(imagemenusdata, function(k, v) {
                    if (j == 1) {
                        fClass = " menu-bigframe";
                        sClass = "";
                        putLeft = "left ";
                    } else {
                        fClass = "";
                        sClass = " menu-avgframe pdLeft-11";
                        putLeft = "";
                    }
                    topSection += '<div class="left' + fClass + sClass + '">';
                    topSection += '<div class="left main_menu_label">' + v.title + '</div>';
                    topSection += '<div class="left arrow-right"></div>';
                    topSection += '</div>';
                    if (j == 2) {
                        bottomSection += '<div class="left text-partition"></div><div class="left menu-avgframe">';
                    } else {
                        bottomSection += '<div class="left ' + fClass + sClass + '">';
                    }
                    if (v.image != "" && v.image != null) {
                        bottomSection += '<div class="left"><div class="frame-image"><img alt="' + v.caption + '" class="lazyload" width="205" height="145" data-src="' + base_url + 'assets/menusImg/' + v.image + '" /></div><div class="frame-caption">' + v.caption + '</div></div>';
                    }
                    bottomSection += '<div class="' + putLeft + 'frame-shorttext"><p>' + v.description + '</p></div>';
                    if (j == 1) {
                        bottomSection += '<div class="clear"></div>';
                    }
                    bottomSection += '</div>';
                    if (j == 2) {
                        topSection += '<div class="clear"></div>';
                        bottomSection += '<div class="clear"></div>';
                    }
                    j++;
                });
                bottomSection += '</div></div></div><div class="clear"></div>';
            }
            menusDataVar[alias_value] += topSection + bottomSection;
            menusDataVar[alias_value] += '</div></div>';
        }
    }
    el.removeClass('text-center');
    el.html(menusDataVar[alias_value]);
    /*calculating height*/
    el.find(".image-main-frame").each(function() {
        menusHgtVar[alias_value + "_hgt"] = (menusHgtVar[alias_value + "_hgt"] > $(this).innerHeight()) ? menusHgtVar[alias_value + "_hgt"] : $(this).innerHeight();
    });
    if (menusHgtVar[alias_value + "_hgt"]) el.find(".image-main-frame").css("height", menusHgtVar[alias_value + "_hgt"] + "px");
    /*calculating height*/
}
getMenuData();