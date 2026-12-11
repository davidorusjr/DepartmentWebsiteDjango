/**
 * Custom JS for Department of Computer Engineering Website
 */

jQuery(function($){

  /* ----------------------------------------------------------- */
  /*  1. SITE SEARCH OVERLAY & INSTANT FILTER
  /* ----------------------------------------------------------- */
  function renderSearchResults(query) {
    var $results = $('#mu-search-results');
    var items = window.CEN_SEARCH_ITEMS || [];
    var q = (query || '').trim().toLowerCase();

    if (!q) {
      $results.empty();
      return;
    }

    var matches = items.filter(function(item) {
      return item.title.toLowerCase().indexOf(q) !== -1 ||
             item.desc.toLowerCase().indexOf(q) !== -1;
    });

    if (!matches.length) {
      $results.html('<div class="mu-search-empty">No matching sections found for "' + $('<div/>').text(query).html() + '".</div>');
      return;
    }

    var html = matches.map(function(item) {
      return '<a class="mu-search-result-item" href="' + item.url + '">' +
               '<strong>' + item.title + '</strong>' +
               '<span>' + item.desc + '</span>' +
             '</a>';
    }).join('');

    $results.html(html);
  }

  $('#mu-search-icon').on('click', function(event) {
    event.preventDefault();
    $('#mu-search').addClass('mu-search-open');
    $('#mu-search-input').focus();
  });

  $('.mu-search-close').on('click', function() {
    $('#mu-search').removeClass('mu-search-open');
  });

  $(document).on('keydown', function(event) {
    if (event.key === 'Escape' && $('#mu-search').hasClass('mu-search-open')) {
      $('#mu-search').removeClass('mu-search-open');
    }
  });

  $('#mu-search-input').on('input', function() {
    renderSearchResults($(this).val());
  });

  $('#mu-site-search-form').on('submit', function(event) {
    event.preventDefault();
    renderSearchResults($('#mu-search-input').val());
  });

  $(document).on('click', '.mu-search-result-item', function() {
    $('#mu-search').removeClass('mu-search-open');
  });

  /* ----------------------------------------------------------- */
  /*  2. ABOUT US VIDEO POPUP
  /* ----------------------------------------------------------- */
  $('#mu-abtus-video').on('click', function(event) {
    event.preventDefault();
    $('body').append(
      "<div id='about-video-popup'>" +
        "<span id='mu-video-close' class='fa fa-close' role='button' aria-label='Close video'></span>" +
        "<iframe id='mutube-video' name='mutube-video' frameborder='0' allowfullscreen></iframe>" +
      "</div>"
    );
    $("#mutube-video").attr("src", $(this).attr("href"));
  });

  $(document).on('click', '#mu-video-close', function(event) {
    event.stopPropagation();
    $('#about-video-popup').remove();
  });

  $(document).on('click', '#about-video-popup', function(event) {
    if (event.target.id === 'about-video-popup') {
      $(this).remove();
    }
  });

  /* ----------------------------------------------------------- */
  /*  3. TOP SLIDER (SLICK SLIDER)
  /* ----------------------------------------------------------- */
  if ($('#mu-slider').length) {
    $('#mu-slider').slick({
      dots: false,
      infinite: true,
      arrows: true,
      speed: 500,
      autoplay: true,
      autoplaySpeed: 5000,
      cssEase: 'ease-in-out'
    });
  }

  /* ----------------------------------------------------------- */
  /*  4. TESTIMONIAL SLIDER (SLICK SLIDER)
  /* ----------------------------------------------------------- */
  if ($('#mu-testimonial-slide').length) {
    $('#mu-testimonial-slide').slick({
      dots: true,
      infinite: true,
      arrows: false,
      speed: 500,
      autoplay: true,
      autoplaySpeed: 5500,
      cssEase: 'ease-in-out'
    });
  }

  /* ----------------------------------------------------------- */
  /*  5. STUDENT PROJECTS SHOWREEL SLIDER (SLICK SLIDER)
  /* ----------------------------------------------------------- */
  if ($('#mu-latest-course-slide').length) {
    $('#mu-latest-course-slide').slick({
      dots: true,
      arrows: false,
      infinite: true,
      speed: 400,
      slidesToShow: 3,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3500,
      responsive: [
        {
          breakpoint: 992,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            infinite: true,
            dots: true
          }
        },
        {
          breakpoint: 640,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1
          }
        }
      ]
    });
  }

  /* ----------------------------------------------------------- */
  /*  6. STUDENT PROJECT DETAILS MODAL
  /* ----------------------------------------------------------- */
  $(document).on('click', '.js-project-details', function(event) {
    event.preventDefault();
    var $el = $(this);
    $('#projectModalTitle').text($el.data('title') || '');
    $('#projectModalCategory').text($el.data('category') || '');
    $('#projectModalImg').attr('src', $el.data('img') || '').attr('alt', $el.data('title') || 'Project image');
    $('#projectModalDesc').text($el.data('desc') || '');
    $('#projectDetailModal').modal('show');
  });

  /* ----------------------------------------------------------- */
  /*  7. COUNTER
  /* ----------------------------------------------------------- */
  if ($('.counter').length) {
    $('.counter').counterUp({
      delay: 10,
      time: 800
    });
  }

  /* ----------------------------------------------------------- */
  /*  8. NEWSLETTER SUBSCRIPTION FEEDBACK
  /* ----------------------------------------------------------- */
  $('#mu-newsletter-form').on('submit', function(event) {
    event.preventDefault();
    var $input = $(this).find('input[type="email"]');
    var $feedback = $(this).find('.mu-subscribe-feedback');
    if ($input.val().trim()) {
      $feedback.text('Thank you for subscribing to department updates!');
      $input.val('');
    }
  });

  /* ----------------------------------------------------------- */
  /*  9. HOVER DROPDOWN MENU (DESKTOP ONLY)
  /* ----------------------------------------------------------- */
  $('ul.nav li.dropdown').hover(
    function() {
      if (window.innerWidth >= 768) {
        $(this).find('.dropdown-menu').stop(true, true).delay(120).fadeIn(180);
      }
    },
    function() {
      if (window.innerWidth >= 768) {
        $(this).find('.dropdown-menu').stop(true, true).delay(120).fadeOut(180);
      }
    }
  );

  /* ----------------------------------------------------------- */
  /*  10. SCROLL TOP BUTTON
  /* ----------------------------------------------------------- */
  $(window).scroll(function() {
    if ($(this).scrollTop() > 300) {
      $('.scrollToTop').fadeIn();
    } else {
      $('.scrollToTop').fadeOut();
    }
  });

  $('.scrollToTop').click(function() {
    $('html, body').animate({ scrollTop: 0 }, 600);
    return false;
  });

});
