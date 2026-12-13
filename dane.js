/* =====================================================
   DANE STRONY KNPP
   Tu zmieniasz całą treść strony. Zmieniaj tylko tekst w cudzysłowach '...'.
   Uważaj na przecinki i nawiasy. Apostrof w tekście pisz jako \'
   ===================================================== */
const team=[['Imię Nazwisko','Przewodnicząca/y'],['Imię Nazwisko','Wiceprzewodnicząca/y'],['Imię Nazwisko','Sekretarz'],['Imię Nazwisko','Członek/Członkini'],['Imię Nazwisko','Członek/Członkini'],['Imię Nazwisko','Członek/Członkini']];
const projects=[
 {id:'hebb',t:'Kontekst a uczenie się sekwencji',s:'Zbieranie danych',on:1,area:'Interakcje WM-LTM',who:'Imię Nazwisko, Imię Nazwisko',when:'2026–2027',fund:'Grant uczelniany',
  sum:'Czy zmiana kontekstu wizualnego osłabia stopniowe uczenie się powtarzanej sekwencji (efekt Hebba)?',
  q:'Gdy ta sama sekwencja wraca co kilka prób, ludzie zapamiętują ją coraz lepiej. Sprawdzamy, czy ten zysk zależy od tego, czy sekwencja pojawia się w tym samym kontekście.',
  m:['Eksperyment online, schemat międzygrupowy (2 warunki)','Zadanie: odtwarzanie seryjne sekwencji liter','Uczestnicy: dorośli rekrutowani przez platformę badawczą','Analiza: modele mieszane w R']},
 {id:'interferencja',t:'Interferencja proaktywna w pamięci roboczej',s:'Analiza danych',on:1,area:'Interferencja',who:'Imię Nazwisko',when:'2025–2026',fund:'Bez finansowania',
  sum:'Jak bardzo wcześniejsze listy zakłócają przypominanie nowych, i czy da się to zmniejszyć?',
  q:'Informacje z poprzednich prób "przeciekają" do bieżącej. Mierzymy siłę tego zjawiska i sprawdzamy, co je osłabia.',
  m:['Eksperyment laboratoryjny, schemat wewnątrzosobowy','Zadanie: rozpoznawanie z sondą (recent probes)','Uczestnicy: studenci','Analiza: ANOVA i analiza bayesowska']},
 {id:'pojemnosc',t:'Pojemność pamięci roboczej a wiedza z LTM',s:'Planowanie',on:0,area:'Pamięć robocza',who:'Imię Nazwisko, Imię Nazwisko',when:'2027',fund:'Wniosek w przygotowaniu',
  sum:'Czy znajome układy pozwalają zmieścić w pamięci roboczej więcej informacji?',
  q:'Wiedza z pamięci długotrwałej może pomagać w grupowaniu elementów. Chcemy sprawdzić, o ile zwiększa to efektywną pojemność.',
  m:['Projekt w przygotowaniu','Zadanie: wykrywanie zmiany (change detection)','Preregistracja na OSF przed zbieraniem danych']}
];
const workshops=[
 {id:'labjs',t:'Programowanie eksperymentów w lab.js',d:'2027-01-15',lvl:'Początkujący',len:'3 godz.',who:'Imię Nazwisko',open:1,
  sum:'Od pustego ekranu do działającego eksperymentu online, bez wcześniejszego programowania.',
  plan:[['Jak zbudowany jest eksperyment','Ekrany, pętle, losowanie, zbieranie odpowiedzi'],['Budujemy zadanie krok po kroku','Każdy tworzy prosty eksperyment na swoim laptopie'],['Eksport i uruchomienie online','Jak wrzucić badanie i pobrać dane']],bring:'Laptop z przeglądarką'},
 {id:'r-start',t:'Analiza danych w R dla początkujących',d:'2027-02-12',lvl:'Początkujący',len:'4 godz.',who:'Imię Nazwisko',open:1,
  sum:'Wczytanie danych z eksperymentu, porządkowanie i pierwsze wykresy.',
  plan:[['RStudio i pierwszy skrypt','Projekty, pakiety, wczytywanie plików'],['Porządkowanie danych','tidyverse: filtrowanie, grupowanie, podsumowania'],['Wykresy w ggplot2','Wykres wyników jak do plakatu']],bring:'Laptop z R i RStudio'},
 {id:'plakat',t:'Jak zrobić dobry plakat konferencyjny',d:'2026-10-20',lvl:'Wszyscy',len:'2 godz.',who:'Imię Nazwisko',open:0,
  sum:'Układ, wykresy i krótka opowieść o wynikach, które przyciągają ludzi do plakatu.',
  plan:[['Co ma być na plakacie','Jedna główna teza, reszta ją wspiera'],['Wykresy zamiast tabel','Jak pokazać wynik w 5 sekund'],['Przegląd plakatów członków','Wspólna informacja zwrotna']],bring:'Szkic swojego plakatu, jeśli masz'}
];
const posts=[
 {id:'czym-jest-wm',t:'Czym właściwie jest pamięć robocza?',cat:'Wyjaśniamy',d:'2026-12-01',who:'Imię Nazwisko',min:4,
  sum:'Krótko i bez żargonu o systemie, który trzyma w głowie to, nad czym właśnie myślisz.',
  body:['Pamięć robocza to system, który przez kilka sekund przechowuje i jednocześnie przetwarza informacje. Korzystasz z niej, gdy liczysz w pamięci albo zapamiętujesz numer, który ktoś dyktuje.','Jej pojemność jest mała: według wielu badaczy to około czterech porcji informacji naraz. Te porcje mogą być jednak duże, jeśli potrafimy połączyć elementy w większe całości. To właśnie grupowanie, od którego wzięło się nasze logo.','W kole badamy m.in. to, jak pamięć robocza współpracuje z pamięcią długotrwałą i dlaczego podobne informacje się w niej zakłócają.']},
 {id:'relacja-konferencja',t:'Relacja z konferencji',cat:'Z konferencji',d:'2026-11-20',who:'Imię Nazwisko',min:3,
  sum:'Jak wyglądała nasza pierwsza sesja plakatowa i czego się nauczyliśmy.',
  body:['Tu członkowie koła opisują wyjazd: kto prezentował, jakie pytania padły przy plakacie, które wystąpienia zrobiły największe wrażenie.','Dobry wpis ma kilka zdjęć i jedną rzecz, którą warto zapamiętać na następny raz.']},
 {id:'jak-zaczac',t:'Jak zacząć przygodę z badaniami na studiach',cat:'Z życia koła',d:'2026-10-05',who:'Imię Nazwisko',min:5,
  sum:'Praktyczne wskazówki dla osób, które chcą dołączyć do projektu, ale nie wiedzą, od czego zacząć.',
  body:['Nie musisz mieć gotowego pomysłu. Najłatwiej zacząć od dołączenia do trwającego projektu i pomocy przy zbieraniu danych.','Z czasem przychodzą własne pytania badawcze. Koło pomaga je dopracować, zaprojektować badanie i znaleźć finansowanie.']}
];
const events=[
 ['2026-11','Plakat','Nazwa konferencji, Miasto','Tytuł plakatu o interferencji w pamięci roboczej','Imię Nazwisko, Imię Nazwisko','interferencja'],
 ['2026-10','Warsztaty','Spotkanie koła','Jak zrobić dobry plakat konferencyjny','Imię Nazwisko',''],
 ['2026-09','Wystąpienie','Nazwa konferencji, Miasto','Tytuł wystąpienia o kontekście i uczeniu się sekwencji','Imię Nazwisko','hebb'],
 ['2026-05','Plakat','Studencka konferencja naukowa, Miasto','Tytuł plakatu o pamięci długotrwałej','Imię Nazwisko i in.',''],
 ['2025-11','Wystąpienie','Nazwa konferencji, Miasto','Tytuł wystąpienia','Imię Nazwisko, Imię Nazwisko','']
];
const grants=[['2026–2027','Nazwa programu grantowego (np. uczelniany grant dla kół)','Kontekst a uczenie się sekwencji','Kierownik: Imię Nazwisko'],['2025–2026','Nazwa programu grantowego','Tytuł projektu','Kierownik: Imię Nazwisko']];
/* ===== koniec danych ===== */
