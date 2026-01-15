$(".text").click(function() {
    $(this).parent().css("background-color", "#eef");
  });
  
  $("#list").click(function(e) {
    $(e.target).parents().css("border", "1px solid red");
  });
  
  $("#box").click(function() {
    $(this).children().css("background-color", "#ddd");
  });
  
  $("#list").on("click", "li", function(e) {
    e.stopPropagation();
    $(this).siblings().css("background-color", "yellow");
    $("#list li").removeClass("active");
    $(this).addClass("active");
  });
  
  $("#box").find("span").css("color", "red");
  
  $("#box").find("a").attr("target", "_blank");
  
  $("#parentBtn").click(function() {
    let names = $(".active").parents().map(function() {
      return this.tagName;
    }).get().join(" → ");
    $("#output").text(names);
  });
  
  $("#childrenBtn").click(function() {
    let names = $(".active").children().map(function() {
      return this.tagName;
    }).get().join(", ");
    $("#output").text(names);
  });
  