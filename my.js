/*global jQuery, window */
jQuery(function ($) {
    "use strict";
    const track = $(".track");
    const total = track.children("img").length;
    const mobile = window.matchMedia("(max-width: 767px)");
    let page = 0;

    function update() {
        const visible = mobile.matches ? 1 : 3;
        const pages = Math.ceil(total / visible);
        page = Math.max(0, Math.min(page, pages - 1));
        const first = Math.min(page * visible, total - visible);
        track.css("transform", "translateX(-" + first * 100 / visible + "%)");
        $("#pager").text("Страница " + (page + 1) + " из " + pages);
        $("#prev").prop("disabled", page === 0);
        $("#next").prop("disabled", page === pages - 1);
    }

    $("#prev").on("click", function () {
        page -= 1;
        update();
    });
    $("#next").on("click", function () {
        page += 1;
        update();
    });
    $(window).on("resize", update);
    update();
});
