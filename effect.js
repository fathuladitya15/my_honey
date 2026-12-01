$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});

$('document').ready(function(){
	var balloonsFlying = false;
	var wishShown = false;
	var storyPlaying = false;
	var wakeLockSentinel = null;
	var keepAwakeWanted = false;

	function requestWakeLock() {
		if (!('wakeLock' in navigator) || !navigator.wakeLock || typeof navigator.wakeLock.request !== 'function') {
			return;
		}
		if (wakeLockSentinel) {
			return;
		}
		try {
			navigator.wakeLock.request('screen').then(function(sentinel){
				wakeLockSentinel = sentinel;
				if (sentinel && typeof sentinel.addEventListener === 'function') {
					sentinel.addEventListener('release', function(){
						wakeLockSentinel = null;
					});
				}
			}).catch(function(){});
		} catch (e) {}
	}

	function requestFullscreenSafe() {
		var el = document.documentElement;
		var fn = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
		if (typeof fn === 'function') {
			try {
				var res = fn.call(el);
				if (res && typeof res.catch === 'function') {
					res.catch(function(){});
				}
			} catch (e) {}
		}
	}

	document.addEventListener('visibilitychange', function(){
		if (keepAwakeWanted && document.visibilityState === 'visible') {
			requestWakeLock();
		}
	});

	var wishRows = [
		['#b1', '#b2', '#b3', '#b4', '#b5', '#b6', '#b7', '#b8'],
		['#b9', '#b10', '#b11', '#b12', '#b13']
	];

	function positionCakeAndMessage(anchorBottom) {
		var winW = $(window).width();
		var winH = $(window).height();
		var isDesktop = winW >= 768;
		var scale = isDesktop ? 1 : 0.68;
		var flameOffset = Math.round(113 * scale);
		var scrollTop = $(window).scrollTop();
		var $cakeCover = $('.cake-cover');

		if (!$cakeCover.length) {
			return;
		}

		var cakeCoverTop = $cakeCover.offset().top - scrollTop;
		var cakeCoverBottom = cakeCoverTop + $cakeCover.outerHeight();
		var idealCakeTop = Math.round(anchorBottom + (isDesktop ? 12 : 2) - cakeCoverTop - flameOffset);
		var safeBottom = winH - (isDesktop ? 76 : 92);
		var badgeReserve = 78;
		var maxCakeTop = Math.round(safeBottom - badgeReserve - cakeCoverTop - 300 * scale);
		var cakeTop = Math.min(idealCakeTop, maxCakeTop);
		var minCakeTop = Math.round((isDesktop ? 160 : 120) - cakeCoverTop - flameOffset);
		cakeTop = Math.max(minCakeTop, cakeTop);

		$('.cake').css('top', cakeTop + 'px');

		var nameTop = cakeTop + Math.round(300 * scale) + 8;
		$('.birthday-name').css('top', nameTop + 'px');

		var msgMarginTop = Math.max(16, Math.round(anchorBottom + 14 - cakeCoverBottom));
		$('.message').css('margin-top', msgMarginTop + 'px');
	}

	function getBannerBottom() {
		var $bannar = $('.bannar');
		var scrollTop = $(window).scrollTop();
		return $bannar.length ? ($bannar.offset().top + $bannar.outerHeight() - scrollTop) : 150;
	}

	function layoutWishBalloons(duration) {
		var winW = $(window).width();
		var winH = $(window).height();
		var isDesktop = winW >= 768;
		var bw = isDesktop ? 60 : Math.max(36, Math.floor((winW - 24) / 8.6));
		var bh = Math.round(bw * 275 / 150);
		var fontSize = isDesktop ? 32 : Math.max(18, Math.round(bw * 0.52));
		var colStep = isDesktop ? bw + 8 : bw + 2;
		var rowStep = Math.round(bh * (isDesktop ? 0.58 : 0.54));

		var bannerBottom = getBannerBottom();
		var totalWishH = (wishRows.length - 1) * rowStep + bh;
		var maxStartTop = Math.max(isDesktop ? 64 : 52, Math.round(winH * 0.56 - totalWishH));
		var startTop = Math.min(Math.max(isDesktop ? 68 : 54, Math.round(bannerBottom + 4)), maxStartTop);

		$('.balloons h2').css('font-size', fontSize + 'px');

		for (var r = 0; r < wishRows.length; r++) {
			var row = wishRows[r];
			var rowWidth = (row.length - 1) * colStep + bw;
			var cursorX = Math.round((winW - rowWidth) / 2);
			var targetTop = startTop + r * rowStep;

			for (var c = 0; c < row.length; c++) {
				var $b = $(row[c]);
				if (duration > 0) {
					$b.stop(true, false).animate({
						top: targetTop,
						left: cursorX,
						width: bw,
						height: bh
					}, duration);
				} else {
					$b.stop(true, false).css({
						top: targetTop + 'px',
						left: cursorX + 'px',
						width: bw + 'px',
						height: bh + 'px'
					});
				}
				cursorX += colStep;
			}
		}

		var wishBottom = startTop + totalWishH;
		positionCakeAndMessage(wishBottom);
	}

	$(window).resize(function(){
		if (wishShown) {
			layoutWishBalloons(400);
		} else {
			positionCakeAndMessage(getBannerBottom() + 24);
		}
	});

	$('#turn_on').click(function(){
		keepAwakeWanted = true;
		requestWakeLock();
		requestFullscreenSafe();
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		$('body').addClass('peach');
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#play').fadeIn('slow');
		});
	});

	$('#play').click(function(){
		requestWakeLock();
		var audio = $('.song')[0];
		var playPromise = audio.play();
		if (playPromise && typeof playPromise.catch === 'function') {
			playPromise.catch(function(){});
		}
		$('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').addClass('peach-after');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#bannar_coming').fadeIn('slow');
		});
	});

	$('#bannar_coming').click(function(){
		$('.bannar').addClass('bannar-come');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#balloons_flying').fadeIn('slow');
		});
	});

	function loopBalloon($balloon) {
		if (!balloonsFlying) {
			return;
		}
		var maxLeft = Math.max(40, $(window).width() - ($balloon.outerWidth() || 100));
		var maxBottom = Math.max(200, $(window).height() - 200);
		var randLeft = maxLeft * Math.random();
		var randBottom = maxBottom * Math.random();
		var duration = 7000 + 4000 * Math.random();

		$balloon.animate({ left: randLeft, bottom: randBottom }, duration, function(){
			loopBalloon($balloon);
		});
	}

	$('#balloons_flying').click(function(){
		balloonsFlying = true;
		$('.balloon-border').animate({ top: -500 }, 8000);

		$('.balloons').each(function(index){
			var $b = $(this);
			if (index % 2 === 0) {
				$b.addClass('balloons-rotate-behaviour-one');
			} else {
				$b.addClass('balloons-rotate-behaviour-two');
			}
			loopBalloon($b);
		});

		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#cake_fadein').fadeIn('slow');
		});
	});

	$('#cake_fadein').click(function(){
		if (!wishShown) {
			positionCakeAndMessage(getBannerBottom() + 24);
		}
		$('.cake').fadeIn('slow');
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#light_candle').fadeIn('slow');
		});
	});

	$('#light_candle').click(function(){
		$('.fuego').fadeIn('slow');
		$(this).fadeOut('slow').promise().done(function(){
			$('#wish_message').fadeIn('slow');
		});
	});

	function launchCelebration(count) {
		var $fx = $('#celebration_fx');
		if (!$fx.length) {
			return;
		}
		var colors = ['#F2B300', '#FF6B8B', '#8377E4', '#20CFB4', '#C4515C', '#99C96A'];
		for (var i = 0; i < count; i++) {
			var isHeart = (i % 3 === 0);
			var color = colors[i % colors.length];
			var leftPct = (Math.random() * 96).toFixed(1);
			var durationSec = (3.4 + Math.random() * 2.4).toFixed(2);
			var delaySec = (Math.random() * 1.6).toFixed(2);
			var driftPx = Math.round((Math.random() - 0.5) * 90) + 'px';

			var $el = $('<span></span>')
				.addClass(isHeart ? 'confetti-heart' : 'confetti-piece')
				.css({
					left: leftPct + '%',
					'animation-duration': durationSec + 's',
					'animation-delay': delaySec + 's'
				});
			$el[0].style.setProperty('--drift', driftPx);

			if (isHeart) {
				$el.html('&hearts;').css('color', color);
			} else {
				$el.css('background-color', color);
			}

			$fx.append($el);
			(function($item, ms){
				setTimeout(function(){
					$item.remove();
				}, ms);
			})($el, Math.round((parseFloat(durationSec) + parseFloat(delaySec)) * 1000) + 200);
		}
	}

	$('#wish_message').click(function(){
		balloonsFlying = false;
		wishShown = true;

		$('.balloons').each(function(){
			var $b = $(this);
			var curTop = $b.offset().top - $(window).scrollTop();
			$b.stop(true, false).css({ top: curTop + 'px', bottom: 'auto' });
		});

		layoutWishBalloons(600);
		launchCelebration(36);
		$('.balloons').css('opacity', '0.92');
		$('.balloons h2').fadeIn(2500);
		$('.birthday-name').delay(600).fadeIn('slow');
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#story').fadeIn('slow');
		});
	});

	$('#story').click(function(){
		requestWakeLock();
		if (storyPlaying) {
			return;
		}
		storyPlaying = true;

		var $btn = $(this);
		var $messages = $('.message p');
		var totalMessages = $messages.length;
		var $progress = $('.message-progress span');

		$messages.stop(true, true).hide();
		$progress.css('width', '0%');

		function showMessage(idx) {
			if (idx >= totalMessages) {
				$('.message').fadeOut('slow', function(){
					$('.sender-signature').show();
					$('.cake, .birthday-name').fadeIn('slow');
					launchCelebration(28);
					$btn.html('Baca Pesan Lagi &#128140;').fadeIn('slow');
					storyPlaying = false;
				});
				return;
			}
			var $msg = $messages.eq(idx);
			var textLen = $.trim($msg.text()).length;
			var holdMs = (idx === totalMessages - 1)
				? 3500
				: Math.min(3400, Math.max(1500, 900 + textLen * 42));
			var pct = Math.round(((idx + 1) / totalMessages) * 100);
			$progress.css('width', pct + '%');

			$msg.fadeIn('slow').delay(holdMs).fadeOut('slow', function(){
				showMessage(idx + 1);
			});
		}

		$btn.fadeOut('slow');
		$('.cake, .birthday-name').fadeOut('fast').promise().done(function(){
			if (wishShown) {
				layoutWishBalloons(0);
			}
			$('.message').fadeIn('slow');
			showMessage(0);
		});
	});
});
