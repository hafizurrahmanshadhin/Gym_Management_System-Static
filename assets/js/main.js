jQuery(document).ready(function ($) {

  // datepicker
    $("#datepicker").datepicker();

    $(".counter").counterUp({
      delay: 10,
      time: 1000,
    });

    // birthdate input icon

    // Text alert email enabler
    $(".text-alerts").change(function () {
      $("#alertTextEmail").prop("disabled", !this.checked);
    });

    // flatpkr
    var optional_config = {
      altInput: true,
      altFormat: "F j, Y",
      dateFormat: "Y-m-d",
    };

    $("#birthdate").flatpickr(optional_config);

    
    // nice select
    $("select").niceSelect();


    // Login password show

    $(".password-toggler").click(function () {
      var input = $($(this).attr("toggle"));
      if (input.attr("type") == "password") {
        input.attr("type", "text");
      } else {
        input.attr("type", "password");
      }
    });


    // magnific popup

    if($('.hero-swiper-slider').length > 0){
      $('.hero-swiper-slider').magnificPopup({
        delegate: 'a', // child items selector, by clicking on it popup will open
        type: 'image',
        
        // other options
      });
  
    }

    // BMR calculator

  $('.bmr-calc').click(function(){

    var age = $('#year').val();
    var weight = $("#weight").val();
    var height = $("#height").val();
    var gender = $('#gender').val();


    if( gender == 'male' ){

      if( height <= 10){

        height *= 30.48;

        var bmr = Math.round(((10 * weight) + (6.25 * height) - (5 * age) + 5));

      }else {

        height *= 2.54;

        var bmr = Math.round(((10 * weight) + (6.25 * height) - (5 * age) + 5));

      }

      

      $('.age-calculator-form').addClass('hidden');
      $('.calculation-result').addClass('active');
      $('.bmr-result').text(bmr);


    }

    if( gender == 'female' ){


      if( height <= 10){

        height *= 30.48;

        var bmr = Math.round(((10 * weight) + (6.25 * height) - (5 * age) - 161));

      }else {

        height *= 2.54;

        var bmr = Math.round(((10 * weight) + (6.25 * height) - (5 * age) - 161));

      }


      $('.age-calculator-form').addClass('invisible');
      $('.calculation-result').addClass('active');
      $('.bmr-result').text(bmr);

    }

    $('.bmr-calc-again').click(function(){
      $('.age-calculator-form').removeClass('invisible');
      $('.calculation-result').removeClass('active');
    });


  });


  // admin option open

  $('.admin-option-opener').click(function(){

    $('.header-admin-option .admin-option').slideToggle();
    $('.admin-option-opener').toggleClass("active");

  });


});





// header swiper slider
var swiper1 = new Swiper(".mySwiper-wrapper", {
  slidesPerView: 1,
  spaceBetween: 30,
  effect: "fade",
  loop: true,
  pagination: {
    el: ".swiper-pagination-1",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// Testimonial swiper slider
var swiper2 = new Swiper(".testimonial-Swiper-wrapper", {
  slidesPerView: 1,
  spaceBetween: 30,
  parallax: true,
  speed: 600,
  loop: true,
  pagination: {
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});




// Multistep Form

jQuery(document).ready(function ($) {




  //  Step One
  //  Button Enable
  $('.step-one-checkbox').change(function() {
    // Check if at least one checkbox is checked
    if ($('.step-one-checkbox:checked').length > 0) {
      // If at least one checkbox is checked, enable the button
      $('.step-one-next').prop('disabled', false);
    } else {
      // If no checkbox is checked, disable the button
      $('.step-one-next').prop('disabled', true);
    }
  });



  //  Step Two
  //  Button Enable
  $('.step-two-checkbox').change(function() {
    // Check if at least one checkbox is checked
    if ($('.step-two-checkbox:checked').length > 0) {
      // If at least one checkbox is checked, enable the button
      $('.step-two-next').prop('disabled', false);
    } else {
      // If no checkbox is checked, disable the button
      $('.step-two-next').prop('disabled', true);
    }
  });


  //  Step Three
  //  Button Enable
  $('.step-three-checkbox').change(function() {
    // Check if at least one checkbox is checked
    if ($('.step-three-checkbox:checked').length > 0) {
      // If at least one checkbox is checked, enable the button
      $('.step-three-next').prop('disabled', false);
    } else {
      // If no checkbox is checked, disable the button
      $('.step-three-next').prop('disabled', true);
    }
  });

  //  Step Four
  //  Button Enable
  $('.step-four-checkbox').change(function() {
    // Check if at least one checkbox is checked
    if ($('.step-four-checkbox:checked').length > 0) {
      // If at least one checkbox is checked, enable the button
      $('.step-four-next').prop('disabled', false);
    } else {
      // If no checkbox is checked, disable the button
      $('.step-four-next').prop('disabled', true);
    }
  });


   //  Step Five
  //  Button Enable
  $('.step-five-checkbox').change(function() {
    // Check if at least one checkbox is checked
    if ($('.step-five-checkbox:checked').length > 0) {
      // If at least one checkbox is checked, enable the button
      $('.step-five-next').prop('disabled', false);
    } else {
      // If no checkbox is checked, disable the button
      $('.step-five-next').prop('disabled', true);
    }
  });

   //  Step Six
  //  Button Enable
  $('.step-six-checkbox').change(function() {
    // Check if at least one checkbox is checked
    if ($('.step-six-checkbox:checked').length > 0) {
      // If at least one checkbox is checked, enable the button
      $('.step-six-next').prop('disabled', false);
    } else {
      // If no checkbox is checked, disable the button
      $('.step-six-next').prop('disabled', true);
    }
  });


   //  Step Seven
  //  Button Enable
  $('.step-seven-checkbox').change(function() {
    // Check if at least one checkbox is checked
    if ($('.step-seven-checkbox:checked').length > 0) {
      // If at least one checkbox is checked, enable the button
      $('.step-seven-next').prop('disabled', false);
    } else {
      // If no checkbox is checked, disable the button
      $('.step-seven-next').prop('disabled', true);
    }
  });


   //  Step Eight
  //  Button Enable
  $('.step-eight-checkbox').change(function() {
    // Check if at least one checkbox is checked
    if ($('.step-eight-checkbox:checked').length > 0) {
      // If at least one checkbox is checked, enable the button
      $('.step-eight-next').prop('disabled', false);
    } else {
      // If no checkbox is checked, disable the button
      $('.step-eight-next').prop('disabled', true);
    }
  });


  // multistep form block

  // Step One

  $('.step-one-next').click(function(){

    $('.form-block-inner').removeClass('active');
    $('.form-block-inner.form-block-two').addClass('active');

  });


  // Step Two

  $('.step-two-next').click(function(){

    $('.form-block-inner').removeClass('active');
    $('.form-block-inner.form-block-three').addClass('active');

  });


  // Step Three

  $('.step-three-next').click(function(){

    $('.form-block-inner').removeClass('active');
    $('.form-block-inner.form-block-four').addClass('active');

  });


  // Step Four

  $('.step-four-next').click(function(){

    $('.form-block-inner').removeClass('active');
    $('.form-block-inner.form-block-five').addClass('active');

  });



  // Step Five

  $('.step-five-next').click(function(){

    $('.form-block-inner').removeClass('active');
    $('.form-block-inner.form-block-six').addClass('active');

  });


  // Step Six

  $('.step-six-next').click(function(){

    $('.form-block-inner').removeClass('active');
    $('.form-block-inner.form-block-seven').addClass('active');

  });


  // Step Seven

  $('.step-seven-next').click(function(){

    $('.form-block-inner').removeClass('active');
    $('.form-block-inner.form-block-eight').addClass('active');

  });


  // Step Eight

  $('.step-eight-next').click(function(){

    $('.form-block-inner').removeClass('active');
    $('.form-block-inner.form-block-nine').addClass('active');

  });


  // Step Nine

  $('.step-nine-next').click(function(){

    $('.form-block-inner').removeClass('active');
    $('.form-block-inner.form-block-success').addClass('active');

  });


});

