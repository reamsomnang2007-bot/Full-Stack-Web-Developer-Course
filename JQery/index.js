// $("h1").css("color", "red");
// $("h1").addClass("big-title margin-title");
// //$("h1").removeClass("big-title");
// $("button").css("color", "black");

// // $("h1").text("Hello, World!");
// // $("button").text("Click Me Please");
// // $("button").html("<em>Click</em>");
// $("a").attr("href", "https://www.google.com");

// $("h1").addClass("big-title");
// // for(var i = 0; i < 5; i++) {
// //     document.querySelectorAll("button")[i].addEventListener("click", function() {
// //         document.querySelector("h1").style.color = "gray";
// //     });
// // }

// $("button").click(function() {
//     $("h1").css("color", "purple");
// });
// $("h1").addClass("big-title");
// $("body").keypress(function(action) {
//     $("h1").text(action.key);
// });
$("h1").addClass("big-title");

$("button").on("click", function() {
    $("h1").slideUp().slideDown().animate({margin : 70})
});