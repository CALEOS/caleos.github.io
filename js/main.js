
(function($) {

    "use strict";
    var cfg = {
        scrollDuration : 800, // smoothscroll duration
        mailChimpURL   : 'https://caleos.us18.list-manage.com/subscribe/post?u=18a9bea01ed1b972bce976289&amp;id=14ac6f99ad'   // mailchimp url

    },

    $WIN = $(window);

    var doc = document.documentElement;
    doc.setAttribute('data-useragent', navigator.userAgent);

    var clPreloader = function() {

        $("html").addClass('cl-preload');

        $WIN.on('load', function() {
            // will first fade out the loading animation
            $("#loader").fadeOut("slow", function() {
                // will fade out the whole DIV that covers the website.
                $("#preloader").delay(300).fadeOut("slow");
            });

            $("html").removeClass('cl-preload');
            $("html").addClass('cl-loaded');

            setCopyListener();
            setQrListener();

        });
    };

    var setQrListener = function() {
      $(".qr-code").on("click", function() {
        if ($(this).css("width") == "200px"){
          $(this).css("width", "20px")
          .css("height","20px")
          .css("margin-left", "0px");
        }else{
          $(this).css("width", "200px")
          .css("height","200px")
          .css("margin-left", "100px");
        }
      });
    }

    var setCopyListener = function() {
      $(".copy-icon").on("click", function() {
        var addressElement = $(this).siblings('.address').get(0);
        copyToClipboard(addressElement);
      });
    }

    var copyToClipboard = function(elem) {
	     // create hidden text element, if it doesn't already exist
       var targetId = "_hiddenCopyText_";
        var startingChar = 6; //ignore 3 letter coin name, colon, and space

         target = document.getElementById(targetId);
         if (!target) {
            var target = document.createElement("textarea");
            target.style.position = "absolute";
            target.style.left = "-9999px";
            target.style.top = "0";
            target.id = targetId;
            document.body.appendChild(target);
          }
          target.textContent = elem.textContent;
        // select the content
        var currentFocus = document.activeElement;
        target.focus();
        target.setSelectionRange(startingChar, target.value.length);

        // copy the selection
        var succeed;
        try {
    	     succeed = document.execCommand("copy");
         } catch(e) {
           succeed = false;
         }

         target.textContent = "";
         return succeed;
       }

    var clPlaceholder = function() {
        $('input, textarea, select').placeholder();
    };

    var clAjaxChimp = function() {

        $('#mc-form').ajaxChimp({
            language: 'es',
            url: cfg.mailChimpURL
        });

        $.ajaxChimp.translations.es = {
            'submit': 'Submitting...',
            0: '<i class="fa fa-check"></i> Thank you for expressing interest in CALEOS! You will receive a confirmation email within 24 hours.',
            1: '<i class="fa fa-warning"></i> You must enter a valid e-mail address.',
            2: '<i class="fa fa-warning"></i> E-mail address is not valid.',
            3: '<i class="fa fa-warning"></i> E-mail address is not valid.',
            4: '<i class="fa fa-warning"></i> E-mail address is not valid.',
            5: '<i class="fa fa-warning"></i> E-mail address is not valid.'
        }

    };

    (function ssInit() {

        clPreloader();
        clPlaceholder();
        clAjaxChimp();
    })();


})(jQuery);
