document.getElementById('urlap').addEventListener('submit', function (e) {
    e.preventDefault();

    let tavolsag = Number(document.getElementById('tavolsag').value);
    let tipus = document.getElementById('tipus').value;
    let kedvezmeny = document.querySelector('input[name="kedvezmeny"]:checked').value;

    let fizetendo = tavolsag * 80;

    if (tipus == 1) {
        fizetendo *= 1.5;
    }

    if (kedvezmeny == 50) {
        fizetendo *= 0.5;
    } else if (kedvezmeny == 70) {
        fizetendo *= 0.3;
    }

    document.getElementById('eredmeny_tavolsag').textContent = tavolsag + " km";
    document.getElementById('eredmeny_tipus').textContent = tipus + ". osztály";

    if (kedvezmeny == 0) {
        document.getElementById('eredmeny_kedvezmeny').textContent = "Nincs kedvezmény";
    } else {
        document.getElementById('eredmeny_kedvezmeny').textContent = kedvezmeny + "%-os kedvezmény";
    }

    document.getElementById('fizetendo').textContent = Math.round(fizetendo) + " Ft";

    document.getElementById('eredmeny_doboz').classList.remove('rejtett');
});
