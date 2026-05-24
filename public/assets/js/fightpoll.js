$(document).ready(function() {

    $('.poll_options_chk').click(function() {
        if (this.checked) {
            $(this).closest('.voteform').find('.vote_button').removeAttr("vote");
        }
    });

    $('.vote_button').click(function(e) {
        if ($(this).attr("vote") == "no") {
            e.preventDefault();
            $(this).closest('.voteform').find(".vote-error").show();
            // alert("Please select any one option first");
        } else {
            $(this).closest(".voteform").submit();
        }
    });

});