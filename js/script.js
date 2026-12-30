/**
 * Chandu.dev — Portfolio Interactions (jQuery 3.7.1)
 */
$(function () {
    'use strict';

    var currentPage = $('body').data('page');
    if (currentPage) {
        $('.cp-nav-link[data-nav="' + currentPage + '"]').addClass('is-active');
    }

    $('#mobileToggle').on('click', function () {
        var $nav = $('#primaryNav');
        var isOpen = $nav.toggleClass('is-open').hasClass('is-open');
        $(this).attr('aria-expanded', isOpen ? 'true' : 'false');
    });

    $('.js-current-year').text(new Date().getFullYear());
    $('.js-today-date').text(
        new Date().toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        })
    );

    $('a[href^="#"]').on('click', function (e) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            e.preventDefault();
            $('html, body').animate({ scrollTop: target.offset().top - 72 }, 420);
        }
    });

    var $scrollBtn = $('#scrollTopBtn');
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 220) {
            $scrollBtn.fadeIn(180);
        } else {
            $scrollBtn.fadeOut(180);
        }
    });

    $scrollBtn.on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 360);
    });

    $('#printResumeBtn, #printBiodataBtn').on('click', function () {
        window.print();
    });

    var params = new URLSearchParams(window.location.search);
    if (params.get('print') === '1' && currentPage === 'resume') {
        setTimeout(function () {
            window.print();
        }, 350);
    }

    $('#contactForm').on('submit', function (e) {
        e.preventDefault();
        var valid = true;
        var $name = $('#cName');
        var $email = $('#cEmail');
        var $msg = $('#cMessage');

        $('.cp-field').removeClass('has-err');
        $('.cp-err').text('');

        if ($.trim($name.val()).length < 2) {
            $name.closest('.cp-field').addClass('has-err').find('.cp-err').text('Please enter your name.');
            valid = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($.trim($email.val()))) {
            $email.closest('.cp-field').addClass('has-err').find('.cp-err').text('Please enter a valid email address.');
            valid = false;
        }
        if ($.trim($msg.val()).length < 10) {
            $msg.closest('.cp-field').addClass('has-err').find('.cp-err').text('Message must be at least 10 characters.');
            valid = false;
        }

        if (!valid) {
            return;
        }

        var subject = encodeURIComponent('Portfolio Inquiry from ' + $.trim($name.val()));
        var body = encodeURIComponent(
            'Sender: ' + $.trim($name.val()) + '\nEmail: ' + $.trim($email.val()) + '\n\n' + $.trim($msg.val())
        );

        $('#contactStatus')
            .text('Validation passed! Opening your email client for chandupujari858@gmail.com...')
            .removeAttr('hidden');

        window.location.href = 'mailto:chandupujari858@gmail.com?subject=' + subject + '&body=' + body;
    });
});
