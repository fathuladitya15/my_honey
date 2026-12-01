$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});

$('document').ready(function(){
	var balloonsFlying = false;
	var wishShown = false;

	var wishRows = [
		['#b1', '#b2', '#b3', '#b4', '#b5'],
		['#b6', '#b7', '#b8', '#b9', '#b10', null, '#b11', '#b12', '#b13'],
		['#b14', '#b15', '#b16', '#b17', '#b18', '#b19', '#b20', '#b21'],
		['#b22', '#b23', '#b24', '#b25', '#b26']
	];

	function layoutWishBalloons(duration) {
		var winW = $(window).width();
		var winH = $(window).height();
		var isDesktop = winW >= 768;
		var bw = isDesktop ? 50 : Math.max(32, Math.floor((winW - 24) / 9.2));
		var bh = Math.round(bw * 275 / 150);
		var fontSize = isDesktop ? 26 : Math.max(16, Math.round(bw * 0.52));
		var colStep = isDesktop ? bw + 6 : bw + 2;
		var gapWidth = Math.round(colStep * 0.45);
		var rowStep = Math.round(bh * 0.6);

		var $bannar = $('.bannar');
		var scrollTop = $(window).scrollTop();
		var bannerBottom = $bannar.length ? ($bannar.offset().top + $bannar.outerHeight() - scrollTop) : 180;
		var totalWishH = (wishRows.length - 1) * rowStep + bh;
		var maxStartTop = Math.max(60, Math.round(winH * 0.66 - totalWishH));
		var startTop = Math.min(Math.max(65, Math.round(bannerBottom - 15)), maxStartTop);

		$('.balloons h2').css('font-size', fontSize + 'px');

		for (var r = 0; r < wishRows.length; r++) {
			var row = wishRows[r];
			var rowWidth = 0;
			for (var c = 0; c < row.length; c++) {
				if (row[c] === null) {
					rowWidth += gapWidth;
				} else {
					rowWidth += (c === row.length - 1) ? bw : colStep;
				}
			}

			var cursorX = Math.round((winW - rowWidth) / 2);
			var targetTop = startTop + r * rowStep;

			for (var c = 0; c < row.length; c++) {
				var selector = row[c];
				if (selector === null) {
					cursorX += gapWidth;
					continue;
				}
				var $b = $(selector);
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
		var $cakeCover = $('.cake-cover');
		if ($cakeCover.length) {
			var cakeCoverTop = $cakeCover.offset().top - scrollTop;
			var cakeCoverBottom = cakeCoverTop + $cakeCover.outerHeight();
			var cakeTop = Math.max(0, Math.round(wishBottom - cakeCoverTop - 105));
			$('.cake').css('top', cakeTop + 'px');

			var msgMarginTop = Math.max(20, Math.round(wishBottom - cakeCoverBottom + 18));
			$('.message').css('margin-top', msgMarginTop + 'px');
		}
	}

	$(window).resize(function(){
		if (wishShown) {
			layoutWishBalloons(400);
		}
	});

	$('#turn_on').click(function(){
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
		var audio = $('.song')[0];
		audio.play();
		$('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').css('background-color', '#FFF');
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
		var maxLeft = Math.max(100, $(window).width() - 100);
		var maxBottom = Math.max(220, $(window).height() - 200);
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

	$('#wish_message').click(function(){
		balloonsFlying = false;
		wishShown = true;

		$('.balloons').each(function(){
			var $b = $(this);
			var curTop = $b.offset().top - $(window).scrollTop();
			$b.stop(true, false).css({ top: curTop + 'px', bottom: 'auto' });
		});

		layoutWishBalloons(600);
		$('.balloons').css('opacity', '0.9');
		$('.balloons h2').fadeIn(3000);
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#story').fadeIn('slow');
		});
	});

	$('#story').click(function(){
		var $messages = $('.message p');
		var totalMessages = $messages.length;

		function showMessage(idx) {
			if (idx >= totalMessages) {
				$('.cake').fadeIn('fast');
				return;
			}
			var holdMs = (idx === totalMessages - 1) ? 2500 : 1200;
			$messages.eq(idx).fadeIn('slow').delay(holdMs).fadeOut('slow', function(){
				showMessage(idx + 1);
			});
		}

		$(this).fadeOut('slow');
		$('.cake').fadeOut('fast').promise().done(function(){
			if (wishShown) {
				layoutWishBalloons(0);
			}
			$('.message').fadeIn('slow');
			showMessage(0);
		});
	});
});
