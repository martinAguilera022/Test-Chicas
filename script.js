/* Imágenes de los números de pregunta */ var IMG = {
	next: "img/numero-ext.webp",
	n9: "img/numero-9.webp",
	n7: "img/numero-7.webp",
	n5: "img/numero-5.webp",
	n8: "img/numero-8.webp",
	n14: "img/numero-14.webp",
	n13: "img/numero-13.webp",
	n1: "img/numero-1.webp",
	n15: "img/numero-15.webp",
	n4: "img/numero-4.webp",
	n10: "img/numero-10.webp",
};
var CUT = {
	2: ["#f4c7d0", "#1b2a5c"],
	3: ["#9fd0f0", "#7a1f3d"],
	6: ["#f6e24a", "#c2284f"],
};
function numHTML(n) {
	var k = {
		1: "n1",
		4: "n4",
		5: "n5",
		7: "n7",
		8: "n8",
		9: "n9",
		10: "n10",
		13: "n13",
		14: "n14",
		15: "n15",
	};
	function im(x) {
		return '<img alt="" src="' + IMG[x] + '">';
	}
	function cut(d, i) {
		var c = CUT[d];
		return (
			'<span class="cut" style="background:' +
			c[0] +
			";color:" +
			c[1] +
			";--r:" +
			(i ? 3 : -3) +
			'deg">' +
			d +
			"</span>"
		);
	}
	if (k[n]) return im(k[n]);
	if (n == 11) return im("n1") + im("n1");
	if (n == 12) return im("n1") + cut(2, 1);
	return cut(n, 0);
}

(function () {
	var CH = ["Bian", "Marti", "Flor", "Sofí", "Clarilu"];
	var QS = [
		[
			0,
			"No puedo empezar el día ni funcionar correctamente si antes no tuve mi dosis de café.",
		],
		[
			0,
			"Cuando algo se rompe o deja de funcionar, antes de llamar a alguien intento desarmarlo y descubrir cómo arreglarlo.",
		],
		[
			0,
			"Me gusta encontrar soluciones prácticas y funcionales, incluso cuando eso implica hacer las cosas de una manera poco convencional.",
		],
		[
			1,
			"Me gusta comer saludable y cuidar lo que como, aunque nunca le diría que no a un buen alfajor después de una comida fit.",
		],
		[
			1,
			"Me sale naturalmente retar a mis amigas cuando hacen algo que sé que después les va a traer problemas.",
		],
		[
			1,
			"Cuando estoy con mis amigas, cualquier excusa es buena para tirar un emote o empezar a bailar.",
		],
		[
			2,
			"En un grupo, suelo ser la que recuerda los horarios, organiza los planes y se asegura de que nadie se olvide de nada.",
		],
		[
			2,
			"Si pasa algo divertido o inesperado, mi primer impulso es sacar el celular para grabarlo o sacarle una foto.",
		],
		[
			2,
			"Me encanta contar anécdotas, compartir lo que me pasa y mantener a mis amigas al tanto de todo.",
		],
		[
			3,
			"Cuando alguien se mete con mis cosas, salto a defenderlas sin pensarlo demasiado.",
		],
		[
			3,
			"Puedo pasar de estar completamente tranquila a hacer un drama por una situación mínima por la simple razón de estar aburrida.",
		],
		[
			3,
			"Me encanta molestar a mis amigas, discutirles o llevarles la contra, aunque sea solo un juego.",
		],
		[
			4,
			"Tengo un talento especial para meter la pata justo cuando menos conviene. A veces ni siquiera sé cómo terminé involucrada.",
		],
		[
			4,
			"Aunque me expliquen algo varias veces, probablemente termine haciendo cualquier otra cosa y preguntando qué pasó.",
		],
		[
			4,
			"Me cuesta concentrarme en una sola cosa; puedo estar cocinando, picando algo y pensando qué voy a comer después.",
		],
	];
	var OPTS = [
		"Totalmente de acuerdo.",
		"De acuerdo.",
		"En desacuerdo.",
		"Totalmente en desacuerdo.",
	];
	var PTS = [3, 2, 1, 0];
	var $ = function (i) {
		return document.getElementById(i);
	};

	/* estrellas */
	var sp = [
		[2, 2],
		[10, 6],
		[20, 3],
		[6, 16],
		[28, 12],
		[14, 24],
		[92, 4],
		[84, 10],
		[96, 18],
		[88, 26],
		[3, 84],
		[10, 92],
		[18, 78],
		[90, 86],
		[80, 94],
		[96, 76],
	];
	var sh = "";
	sp.forEach(function (p, i) {
		var s = 22 + ((i * 7) % 30);
		sh +=
			'<i class="star' +
			(i % 5 == 4 ? " silver" : "") +
			'" style="left:' +
			p[0] +
			"%;top:" +
			p[1] +
			"%;--s:" +
			s +
			"px;--r:" +
			(((i * 47) % 90) - 45) +
			'deg"></i>';
	});
	$("stars").innerHTML = sh;

	/* letras recortadas */
	var STY = [
		[
			"#b22a2f",
			"#fff",
			"'Playfair Display',serif;font-style:italic;font-weight:900",
		],
		["#f7b267", "#6a2c1a", "'Abril Fatface',serif"],
		[
			"#9fd0f0",
			"#e14d8a",
			"'Playfair Display',serif;font-style:italic;font-weight:900",
		],
		["#e9e9e4", "#111", "'Special Elite',monospace"],
		["#f4c7d0", "#1a1a1a", "'Bevan',serif"],
		["#2f8f6f", "#f6f0d8", "'Abril Fatface',serif"],
		["#f4a63a", "#d6245c", "'Rye',serif"],
		["#7a8fe0", "#fff", "'Bevan',serif"],
		["#e8236b", "#fff3a8", "'Abril Fatface',serif"],
		[
			"#f6e24a",
			"#8e3aa8",
			"'Playfair Display',serif;font-style:italic;font-weight:900",
		],
		[
			"#b49be0",
			"#d62839",
			"'Playfair Display',serif;font-style:italic;font-weight:900",
		],
	];
	function ransom(el, text, seed) {
		var k = seed || 0,
			h = "";
		text.split(" ").forEach(function (w) {
			h += '<span class="w">';
			w.split("").forEach(function (c) {
				var s = STY[(k * 7 + 3) % STY.length],
					r = (((k * 53) % 9) - 4) * 0.9,
					y = ((k * 31) % 7) - 3;
				var up = k % 3 == 0 ? c.toLowerCase() : c.toUpperCase();
				if (/[¿?]/.test(c)) up = c;
				h +=
					'<b style="background:' +
					s[0] +
					";color:" +
					s[1] +
					";font-family:" +
					s[2] +
					";--r:" +
					r +
					"deg;--y:" +
					y +
					'px">' +
					up +
					"</b>";
				k++;
			});
			h += "</span>";
		});
		el.innerHTML = h;
	}
	ransom($("t1"), "¿Qué chica soy?", 1);

	function show(id) {
		["start", "quiz", "result"].forEach(function (s) {
			$(s).classList.toggle("on", s === id);
		});
		document.body.className = id;
		window.scrollTo(0, 0);
	}

	var order, idx, score, sel;
	function shuffle(a) {
		for (var i = a.length - 1; i > 0; i--) {
			var j = Math.floor(Math.random() * (i + 1));
			var t = a[i];
			a[i] = a[j];
			a[j] = t;
		}
		return a;
	}
	function start() {
		order = shuffle(
			QS.map(function (_, i) {
				return i;
			}),
		);
		idx = 0;
		score = [0, 0, 0, 0, 0];
		draw();
		show("quiz");
	}
	function draw() {
		var q = QS[order[idx]];
		sel = null;
		$("num").innerHTML = numHTML(idx + 1);
		$("num").setAttribute("aria-label", "Pregunta " + (idx + 1));
		$("q").textContent = q[1];
		$("count").textContent = idx + 1 + " de " + QS.length;
		var h = "";
		OPTS.forEach(function (t, i) {
			h +=
				'<label class="opt"><input type="radio" name="a" value="' +
				i +
				'"><span class="ring"></span><span>' +
				t +
				"</span></label>";
		});
		var f = $("opts");
		f.querySelectorAll(".opt").forEach(function (n) {
			n.remove();
		});
		f.insertAdjacentHTML("beforeend", h);
		f.querySelectorAll("input").forEach(function (r) {
			r.addEventListener("change", function () {
				sel = +r.value;
				$("next").disabled = false;
			});
		});
		$("next").disabled = true;
	}
	function finish() {
		var tot = [3, 3, 3, 3, 3].map(function () {
			return 9;
		});
		var best = 0;
		score.forEach(function (s, i) {
			if (s > score[best]) best = i;
		});
		var ties = [];
		score.forEach(function (s, i) {
			if (s === score[best]) ties.push(i);
		});
		best = ties[Math.floor(Math.random() * ties.length)];
		ransom($("name"), CH[best], best * 2 + 1);
		var b = "";
		CH.map(function (n, i) {
			return [n, Math.round((score[i] / 9) * 100)];
		})
			.sort(function (a, c) {
				return c[1] - a[1];
			})
			.forEach(function (p) {
				b +=
					'<div class="bar"><span>' +
					p[0] +
					'</span><div><i style="width:' +
					p[1] +
					'%"></i></div><span>' +
					p[1] +
					"%</span></div>";
			});
		$("bars").innerHTML = b;
		show("result");
	}
	$("go").onclick = start;
	$("again").onclick = function () {
		show("start");
	};
	$("next").onclick = function () {
		if (sel === null) return;
		score[QS[order[idx]][0]] += PTS[sel];
		if (idx < QS.length - 1) {
			idx++;
			draw();
		} else finish();
	};
})();
