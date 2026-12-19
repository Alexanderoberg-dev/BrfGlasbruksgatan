/* Kakfri besöksstatistik med GoatCounter (gratis, servrar i EU, inga kakor, inga IP-adresser sparas).
   Beskrivs i integritetspolicyn (#statistik). Kör bara på den riktiga domänen,
   så att lokala tester i Live Server inte räknas.
   Byt KOD mot det namn du valde när du skapade kontot på goatcounter.com
   (statistiken ligger då på https://KOD.goatcounter.com). */
(function () {
  var KOD = 'brfglasbruksgatan';
  if (location.hostname !== 'brfglasbruksgatan.se' || KOD === 'XXXXXXXX') return;
  var s = document.createElement('script');
  s.async = true;
  s.setAttribute('data-goatcounter', 'https://' + KOD + '.goatcounter.com/count');
  s.src = 'https://gc.zgo.at/count.js';
  document.head.appendChild(s);
})();
