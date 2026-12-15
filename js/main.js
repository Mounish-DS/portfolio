/**
 * Personal Resume & Biodata Website - Interactive Scripts (JavaScript + jQuery)
 * Features:
 * 1. Light/Dark Theme Switcher with localStorage persistence
 * 2. Responsive Mobile Navigation Toggle
 * 3. Smooth Back-to-Top Button
 * 4. Home Page Role Rotator & Interactive Overview Tabs
 * 5. Resume Page Skill Filter, Animated Progress Bars, Project Expand/Collapse, Print
 * 6. Biodata Page Copy-to-Clipboard Toast & Validated Contact Form
 */

(function () {
  "use strict";

  // Apply saved theme immediately before DOM paints completely to avoid flash
  var savedTheme = localStorage.getItem("site-theme");
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  // Ensure jQuery is loaded before running jQuery-dependent features
  if (typeof window.jQuery === "undefined") {
    return;
  }

  jQuery(function ($) {
    /* -------------------------------------------------------
       1. Dynamic Footer Year
       ------------------------------------------------------- */
    $("#current-year").text(new Date().getFullYear());

    /* -------------------------------------------------------
       2. Light / Dark Theme Toggle (JS + jQuery)
       ------------------------------------------------------- */
    $("#theme-toggle").on("click", function () {
      var isDark = $("html").attr("data-theme") === "dark";
      if (isDark) {
        $("html").removeAttr("data-theme");
        localStorage.setItem("site-theme", "light");
      } else {
        $("html").attr("data-theme", "dark");
        localStorage.setItem("site-theme", "dark");
      }
    });

    /* -------------------------------------------------------
       3. Responsive Mobile Navigation Toggle
       ------------------------------------------------------- */
    var $nav = $("#primary-nav");
    var $navToggle = $("#nav-toggle");

    $navToggle.on("click", function () {
      var isOpen = $nav.hasClass("open");
      $nav.stop(true, true).slideToggle(200, function () {
        $nav.toggleClass("open", !isOpen);
        // Clear inline display style on larger screens after resize
        if ($(window).width() > 768) {
          $nav.css("display", "");
        }
      });
      $navToggle.attr("aria-expanded", String(!isOpen));
    });

    // Reset nav inline style if window is resized back to desktop
    $(window).on("resize", function () {
      if ($(window).width() > 768) {
        $nav.removeClass("open").css("display", "");
        $navToggle.attr("aria-expanded", "false");
      }
    });

    /* -------------------------------------------------------
       4. Back-to-Top Button
       ------------------------------------------------------- */
    var $backToTop = $("#back-to-top");

    $(window).on("scroll", function () {
      if ($(this).scrollTop() > 280) {
        $backToTop.fadeIn(200).css("display", "inline-flex");
      } else {
        $backToTop.fadeOut(200);
      }
    });

    $backToTop.on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 450);
    });

    /* -------------------------------------------------------
       5. Home Page: Role Rotator & Overview Tabs
       ------------------------------------------------------- */
    var $roleRotator = $("#role-rotator");
    if ($roleRotator.length) {
      var roles = [
        "Computer Science Engineering Student",
        "Full-Stack Web Developer",
        "Generative AI & Data Science Learner",
        "DSA Problem Solver (LeetCode)"
      ];
      var roleIndex = 0;

      setInterval(function () {
        roleIndex = (roleIndex + 1) % roles.length;
        $roleRotator.fadeOut(220, function () {
          $(this).text(roles[roleIndex]).fadeIn(220);
        });
      }, 3200);
    }

    $(".tab-btn").on("click", function () {
      var targetId = $(this).data("tab");

      $(".tab-btn").removeClass("active").attr("aria-selected", "false");
      $(this).addClass("active").attr("aria-selected", "true");

      $(".tab-panel").hide().removeClass("active").attr("hidden", true);
      $("#" + targetId)
        .removeAttr("hidden")
        .addClass("active")
        .fadeIn(220);
    });

    /* -------------------------------------------------------
       6. Resume Page: Skill Progress Bars, Filters & Projects
       ------------------------------------------------------- */
    function animateSkillBars() {
      $(".progress-fill").each(function () {
        var level = $(this).data("level");
        $(this).css("width", level + "%");
      });
    }

    if ($("#skills-container").length) {
      // Trigger animation shortly after page load
      setTimeout(animateSkillBars, 150);

      $(".filter-btn").on("click", function () {
        var category = $(this).data("filter");

        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        if (category === "all") {
          $(".skill-card").fadeIn(220);
        } else {
          $(".skill-card").each(function () {
            if ($(this).data("category") === category) {
              $(this).fadeIn(220);
            } else {
              $(this).fadeOut(150);
            }
          });
        }
      });
    }

    // Individual Project Details Toggle
    $(".project-toggle-btn").on("click", function () {
      var $btn = $(this);
      var $details = $btn.siblings(".project-details");
      var isExpanded = $btn.attr("aria-expanded") === "true";

      $details.stop(true, true).slideToggle(220);
      $btn.attr("aria-expanded", String(!isExpanded));
      $btn.text(isExpanded ? "View Details" : "Hide Details");
    });

    // Expand / Collapse All Projects Button
    $("#toggle-all-projects").on("click", function () {
      var $btn = $(this);
      var shouldExpand = $btn.text().trim() === "Expand All";

      $(".project-card").each(function () {
        var $details = $(this).find(".project-details");
        var $toggleBtn = $(this).find(".project-toggle-btn");

        if (shouldExpand) {
          $details.slideDown(220);
          $toggleBtn.attr("aria-expanded", "true").text("Hide Details");
        } else {
          $details.slideUp(220);
          $toggleBtn.attr("aria-expanded", "false").text("View Details");
        }
      });

      $btn.text(shouldExpand ? "Collapse All" : "Expand All");
    });

    // Print / Save as PDF Button (Resume & Biodata)
    $("#print-page-btn").on("click", function () {
      window.print();
    });

    /* -------------------------------------------------------
       7. Biodata Page: Copy to Clipboard & Contact Form Validation
       ------------------------------------------------------- */
    var toastTimer = null;

    function showToast(message) {
      var $toast = $("#toast");
      $toast.text(message).removeAttr("hidden").stop(true, true).fadeIn(180);

      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        $toast.fadeOut(220, function () {
          $(this).attr("hidden", true);
        });
      }, 2200);
    }

    $(".copy-btn").on("click", function () {
      var textToCopy = $(this).data("copy");
      var $btn = $(this);

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(function () {
          showToast("Copied: " + textToCopy);
          $btn.text("Copied!");
          setTimeout(function () {
            $btn.text("Copy");
          }, 1500);
        });
      } else {
        // Fallback for older browsers
        var $tempInput = $("<input>");
        $("body").append($tempInput);
        $tempInput.val(textToCopy).select();
        document.execCommand("copy");
        $tempInput.remove();
        showToast("Copied: " + textToCopy);
      }
    });

    // Contact Form Validation
    $("#contact-form").on("submit", function (e) {
      e.preventDefault();

      var $name = $("#sender-name");
      var $email = $("#sender-email");
      var $message = $("#sender-message");
      var $feedback = $("#form-feedback");

      var nameVal = $.trim($name.val());
      var emailVal = $.trim($email.val());
      var messageVal = $.trim($message.val());
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      var isValid = true;

      // Reset previous errors
      $(".field-error").text("");
      $(".input-error").removeClass("input-error");
      $feedback.hide().attr("hidden", true);

      if (nameVal.length < 2) {
        $("#error-name").text("Please enter your full name (at least 2 characters).");
        $name.addClass("input-error");
        isValid = false;
      }

      if (!emailPattern.test(emailVal)) {
        $("#error-email").text("Please enter a valid email address.");
        $email.addClass("input-error");
        isValid = false;
      }

      if (messageVal.length < 10) {
        $("#error-message").text("Please enter a message of at least 10 characters.");
        $message.addClass("input-error");
        isValid = false;
      }

      if (isValid) {
        $feedback
          .text("Thank you, " + nameVal + "! Your message has been validated and recorded locally.")
          .removeAttr("hidden")
          .fadeIn(220);

        this.reset();
      }
    });
  });
})();
