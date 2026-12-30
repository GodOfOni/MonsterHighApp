import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "dollector_collection_v1";

const FALLBACK_IMAGE =
  "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/" +
  "c81de9d7-c25c-4367-867d-f701dc88e0d2/df49t2h-3be3db93-9286-4863-b76f-2f2c28d5f213.jpg" +
  "/v1/fill/w_1280,h_720,q_75,strp/frankie_wallpaper_monster_high_by_thevalheryasr_df49t2h-fullview.jpg" +
  "?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzIwIiwicGF0aCI6Ii9mL2M4MWRlOWQ3LWMyNWMtNDM2Ny04NjdkLWY3MDFkYzg4ZTBkMi9kZjQ5dDJoLTNiZTNkYjkzLTkyODYtNDg2My1iNzZmLTJmMmMyOGQ1ZjIxMy5qcGciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.AqGORwhKETyNHmWnLm049cj8CqSsMRljD-FAsjGZnqs";

const DEFAULT_CATALOG = [
        // ROK 2010 — G1
        { id: '2010-basic-frankie', name: 'Frankie Stein (z pieskiem Watzitem)', series: 'Basic – Fala 1 (Pierwsze wydania / Signature)', year: '2010', gen: 'G1' },
        { id: '2010-basic-draculaura', name: 'Draculaura (z nietoperzem Count Fabulousem)', series: 'Basic – Fala 1 (Pierwsze wydania / Signature)', year: '2010', gen: 'G1' },
        { id: '2010-basic-clawdeen', name: 'Clawdeen Wolf (z kotkiem Crescentem)', series: 'Basic – Fala 1 (Pierwsze wydania / Signature)', year: '2010', gen: 'G1' },
        { id: '2010-basic-lagoona', name: 'Lagoona Blue (z piranią Neptuną)', series: 'Basic – Fala 1 (Pierwsze wydania / Signature)', year: '2010', gen: 'G1' },
        { id: '2010-basic-cleo-deuce', name: 'Cleo de Nile i Deuce Gorgon (dwupak ze zwierzakami Hissette i Perseuszem)', series: 'Basic – Fala 1 (Pierwsze wydania / Signature)', year: '2010', gen: 'G1' },
        { id: '2010-basic-ghoulia', name: 'Ghoulia Yelps (z sówką Sir Hoots A Lot – ekskluzywna dla Toys "R" Us)', series: 'Basic – Fala 1 (Pierwsze wydania / Signature)', year: '2010', gen: 'G1' },
        { id: '2010-basic-holt', name: 'Holt Hyde (z kameleonem Crossfade\'em – ekskluzywny dla Target)', series: 'Basic – Fala 1 (Pierwsze wydania / Signature)', year: '2010', gen: 'G1' },
        { id: '2010-dotd-frankie', name: 'Frankie Stein', series: 'Dawn of the Dance (Fala 1)', year: '2010', gen: 'G1' },
        { id: '2010-dotd-clawdeen', name: 'Clawdeen Wolf', series: 'Dawn of the Dance (Fala 1)', year: '2010', gen: 'G1' },
        { id: '2010-dotd-cleo', name: 'Cleo de Nile', series: 'Dawn of the Dance (Fala 1)', year: '2010', gen: 'G1' },
        { id: '2010-gb-frankie', name: 'Frankie Stein', series: 'Gloom Beach', year: '2010', gen: 'G1' },
        { id: '2010-gb-draculaura', name: 'Draculaura', series: 'Gloom Beach', year: '2010', gen: 'G1' },
        { id: '2010-gb-clawdeen', name: 'Clawdeen Wolf', series: 'Gloom Beach', year: '2010', gen: 'G1' },
        { id: '2010-gb-cleo', name: 'Cleo de Nile', series: 'Gloom Beach', year: '2010', gen: 'G1' },
        { id: '2010-gb-jackson', name: 'Jackson Jekyll', series: 'Gloom Beach', year: '2010', gen: 'G1' },
        { id: '2010-gb-5pack', name: 'Zestaw 5-pak: Frankie, Draculaura, Clawdeen, Cleo oraz ekskluzywna Ghoulia Yelps', series: 'Gloom Beach', year: '2010', gen: 'G1' },
        { id: '2010-sdcc-frankie', name: 'Frankie Stein (czarno-biała wersja specjalna)', series: 'San Diego Comic-Con (SDCC) Exclusive 2010', year: '2010', gen: 'G1' },

        // ROK 2011 — G1
        { id: '2011-so-frankie', name: 'Frankie Stein', series: 'School\'s Out (Basic – Fala 2)', year: '2011', gen: 'G1' },
        { id: '2011-so-clawdeen', name: 'Clawdeen Wolf', series: 'School\'s Out (Basic – Fala 2)', year: '2011', gen: 'G1' },
        { id: '2011-so-drac-clawd', name: 'Draculaura i Clawd Wolf (dwupak)', series: 'School\'s Out (Basic – Fala 2)', year: '2011', gen: 'G1' },
        { id: '2011-so-lagoona', name: 'Lagoona Blue', series: 'School\'s Out (Basic – Fala 2)', year: '2011', gen: 'G1' },
        { id: '2011-so-cleo', name: 'Cleo de Nile', series: 'School\'s Out (Basic – Fala 2)', year: '2011', gen: 'G1' },
        { id: '2011-so-spectra', name: 'Spectra Vondergeist (z fretką Rhuen)', series: 'School\'s Out (Basic – Fala 2)', year: '2011', gen: 'G1' },
        { id: '2011-so-abbey', name: 'Abbey Bominable (z mamutem Shiverem)', series: 'School\'s Out (Basic – Fala 2)', year: '2011', gen: 'G1' },
        { id: '2011-dotd-lagoona', name: 'Lagoona Blue', series: 'Dawn of the Dance (Fala 2)', year: '2011', gen: 'G1' },
        { id: '2011-dotd-ghoulia', name: 'Ghoulia Yelps', series: 'Dawn of the Dance (Fala 2)', year: '2011', gen: 'G1' },
        { id: '2011-dotd-deuce', name: 'Deuce Gorgon', series: 'Dawn of the Dance (Fala 2)', year: '2011', gen: 'G1' },
        { id: '2011-dotd-3pack', name: 'Zestaw 3-pak: Draculaura, Clawdeen Wolf, Frankie Stein', series: 'Dawn of the Dance (Fala 2)', year: '2011', gen: 'G1' },
        { id: '2011-dt-frankie', name: 'Frankie Stein', series: 'Dead Tired (Fala 1 – Piżamowa)', year: '2011', gen: 'G1' },
        { id: '2011-dt-draculaura', name: 'Draculaura (oraz zestaw z łóżkiem-trumną)', series: 'Dead Tired (Fala 1 – Piżamowa)', year: '2011', gen: 'G1' },
        { id: '2011-dt-cleo', name: 'Cleo de Nile (oraz zestaw z toaletką)', series: 'Dead Tired (Fala 1 – Piżamowa)', year: '2011', gen: 'G1' },
        { id: '2011-dt-ghoulia', name: 'Ghoulia Yelps', series: 'Dead Tired (Fala 1 – Piżamowa)', year: '2011', gen: 'G1' },
        { id: '2011-dt-lagoona', name: 'Lagoona Blue (zestaw ze stacją nawadniającą – Hydration Station)', series: 'Dead Tired (Fala 1 – Piżamowa)', year: '2011', gen: 'G1' },
        { id: '2011-cls-frankie', name: 'Frankie Stein (nauki ścisłe / Home Ick)', series: 'Classroom (Szkolne lekcje)', year: '2011', gen: 'G1' },
        { id: '2011-cls-ghoulia', name: 'Ghoulia Yelps (WF / Physical Deaducation)', series: 'Classroom (Szkolne lekcje)', year: '2011', gen: 'G1' },
        { id: '2011-cls-lagoona', name: 'Lagoona Blue (ekonomia domowa / Mad Science)', series: 'Classroom (Szkolne lekcje)', year: '2011', gen: 'G1' },
        { id: '2011-cls-cleo-ghoulia', name: 'Dwupak: Cleo de Nile i Ghoulia Yelps (Mad Science)', series: 'Classroom (Szkolne lekcje)', year: '2011', gen: 'G1' },
        { id: '2011-ss-frankie', name: 'Frankie Stein (wersja kolorowa oraz czarno-biała)', series: 'Skull Shores (Wyspa Czaszki)', year: '2011', gen: 'G1' },
        { id: '2011-ss-draculaura', name: 'Draculaura', series: 'Skull Shores (Wyspa Czaszki)', year: '2011', gen: 'G1' },
        { id: '2011-ss-lagoona', name: 'Lagoona Blue', series: 'Skull Shores (Wyspa Czaszki)', year: '2011', gen: 'G1' },
        { id: '2011-ss-ghoulia', name: 'Ghoulia Yelps', series: 'Skull Shores (Wyspa Czaszki)', year: '2011', gen: 'G1' },
        { id: '2011-ss-abbey', name: 'Abbey Bominable', series: 'Skull Shores (Wyspa Czaszki)', year: '2011', gen: 'G1' },
        { id: '2011-ss-gil', name: 'Gillington "Gil" Webber', series: 'Skull Shores (Wyspa Czaszki)', year: '2011', gen: 'G1' },
        { id: '2011-ss-5pack', name: 'Zestaw 5-pak: Frankie, Draculaura, Clawdeen, Cleo oraz ekskluzywny Holt Hyde', series: 'Skull Shores (Wyspa Czaszki)', year: '2011', gen: 'G1' },
        { id: '2011-s1600-draculaura', name: 'Draculaura (zestaw z tortem i kluczem)', series: 'Sweet 1600 (Urodziny Draculaury)', year: '2011', gen: 'G1' },
        { id: '2011-s1600-frankie', name: 'Frankie Stein', series: 'Sweet 1600 (Urodziny Draculaury)', year: '2011', gen: 'G1' },
        { id: '2011-s1600-clawdeen', name: 'Clawdeen Wolf', series: 'Sweet 1600 (Urodziny Draculaury)', year: '2011', gen: 'G1' },
        { id: '2011-s1600-clawd', name: 'Clawd Wolf', series: 'Sweet 1600 (Urodziny Draculaury)', year: '2011', gen: 'G1' },
        { id: '2011-s1600-cupid', name: 'C.A. Cupid', series: 'Sweet 1600 (Urodziny Draculaury)', year: '2011', gen: 'G1' },
        { id: '2011-ks1-frankie', name: 'Frankie Stein (zestaw z dodatkowymi ubraniami)', series: 'Killer Style I (Day at the Maul)', year: '2011', gen: 'G1' },
        { id: '2011-ks1-drac-clawd', name: 'Draculaura i Clawd Wolf (dwupak – zakupy w galerii)', series: 'Killer Style I (Day at the Maul)', year: '2011', gen: 'G1' },
        { id: '2011-fear-3pack', name: 'Zestaw 3-pak: Draculaura, Cleo de Nile, Ghoulia Yelps', series: 'Fearleading (Drużyna cheerleaderek)', year: '2011', gen: 'G1' },
        { id: '2011-ms-cleo-ghoulia', name: 'Dwupak: Cleo de Nile i Ghoulia Yelps', series: 'Maul Session', year: '2011', gen: 'G1' },
        { id: '2011-set-roadster', name: 'Draculaura z kabrioletem (Roadster)', series: 'Zestawy z mebelkami / pojazdami (2010–2011)', year: '2011', gen: 'G1' },
        { id: '2011-set-recharge', name: 'Frankie Stein z łóżkiem-ładowarką (Recharge Chamber)', series: 'Zestawy z mebelkami / pojazdami (2010–2011)', year: '2011', gen: 'G1' },
        { id: '2011-sdcc-ghoulia', name: 'Ghoulia Yelps (Dead Fast)', series: 'San Diego Comic-Con (SDCC) Exclusive 2011', year: '2011', gen: 'G1' },

        // ROK 2012 — G1
        { id: '2012-basic-toralei', name: 'Toralei Stripe (z tygryskiem szablozębnym Sweet Fangiem)', series: 'Basic – Nowe postacie (Fala 3 / 4)', year: '2012', gen: 'G1' },
        { id: '2012-basic-operetta', name: 'Operetta (z pająkiem Memphisem „Daddym O”)', series: 'Basic – Nowe postacie (Fala 3 / 4)', year: '2012', gen: 'G1' },
        { id: '2012-basic-nefera', name: 'Nefera de Nile (z skarabeuszem Azurą)', series: 'Basic – Nowe postacie (Fala 3 / 4)', year: '2012', gen: 'G1' },
        { id: '2012-basic-twins', name: 'Purrsephone i Meowlody (dwupak bliźniaczek)', series: 'Basic – Nowe postacie (Fala 3 / 4)', year: '2012', gen: 'G1' },
        { id: '2012-basic-howleen-clawdeen', name: 'Howleen Wolf i Clawdeen Wolf (dwupak – debiut Howleen z jeżykiem Cushionem)', series: 'Basic – Nowe postacie (Fala 3 / 4)', year: '2012', gen: 'G1' },
        { id: '2012-basic-venus', name: 'Venus McFlytrap (z muchołówką Chewlianem)', series: 'Basic – Nowe postacie (Fala 3 / 4)', year: '2012', gen: 'G1' },
        { id: '2012-basic-robecca', name: 'Robecca Steam (z mechanicznym pingwinem Captainem Pennym)', series: 'Basic – Nowe postacie (Fala 3 / 4)', year: '2012', gen: 'G1' },
        { id: '2012-basic-rochelle', name: 'Rochelle Goyle (z gargulcem Roux)', series: 'Basic – Nowe postacie (Fala 3 / 4)', year: '2012', gen: 'G1' },
        { id: '2012-basic-jackson', name: 'Jackson Jekyll (wersja podstawowa z kameleonem Crossfade\'em)', series: 'Basic – Nowe postacie (Fala 3 / 4)', year: '2012', gen: 'G1' },
        { id: '2012-dt2-clawdeen', name: 'Clawdeen Wolf (oraz zestaw z piętrowym łóżkiem)', series: 'Dead Tired (Fala 2 – Piżamowa)', year: '2012', gen: 'G1' },
        { id: '2012-dt2-abbey', name: 'Abbey Bominable (oraz zestaw z łóżkiem lodowym)', series: 'Dead Tired (Fala 2 – Piżamowa)', year: '2012', gen: 'G1' },
        { id: '2012-dt2-draculaura', name: 'Draculaura (w koszuli nocnej – budżetowa wersja bez łóżka)', series: 'Dead Tired (Fala 2 – Piżamowa)', year: '2012', gen: 'G1' },
        { id: '2012-dt2-spectra', name: 'Spectra Vondergeist (zestaw z łóżkiem)', series: 'Dead Tired (Fala 2 – Piżamowa)', year: '2012', gen: 'G1' },
        { id: '2012-ddg-lagoona', name: 'Lagoona Blue', series: 'Dot Dead Gorgeous', year: '2012', gen: 'G1' },
        { id: '2012-ddg-operetta', name: 'Operetta', series: 'Dot Dead Gorgeous', year: '2012', gen: 'G1' },
        { id: '2012-ddg-spectra', name: 'Spectra Vondergeist', series: 'Dot Dead Gorgeous', year: '2012', gen: 'G1' },
        { id: '2012-ddg-3pack', name: 'Zestaw 3-pak: Abbey Bominable, Ghoulia Yelps, Draculaura', series: 'Dot Dead Gorgeous', year: '2012', gen: 'G1' },
        { id: '2012-rm-frankie', name: 'Frankie Stein', series: 'Skultimate Roller Maze (Wrotkarki)', year: '2012', gen: 'G1' },
        { id: '2012-rm-lagoona', name: 'Lagoona Blue', series: 'Skultimate Roller Maze (Wrotkarki)', year: '2012', gen: 'G1' },
        { id: '2012-rm-operetta', name: 'Operetta', series: 'Skultimate Roller Maze (Wrotkarki)', year: '2012', gen: 'G1' },
        { id: '2012-rm-ghoulia', name: 'Ghoulia Yelps', series: 'Skultimate Roller Maze (Wrotkarki)', year: '2012', gen: 'G1' },
        { id: '2012-rm-duo', name: 'Dwupak: Clawdeen Wolf i Abbey Bominable', series: 'Skultimate Roller Maze (Wrotkarki)', year: '2012', gen: 'G1' },
        { id: '2012-gr-frankie', name: 'Frankie Stein', series: 'Ghouls Rule (Upiorne Halloween)', year: '2012', gen: 'G1' },
        { id: '2012-gr-draculaura', name: 'Draculaura', series: 'Ghouls Rule (Upiorne Halloween)', year: '2012', gen: 'G1' },
        { id: '2012-gr-clawdeen', name: 'Clawdeen Wolf', series: 'Ghouls Rule (Upiorne Halloween)', year: '2012', gen: 'G1' },
        { id: '2012-gr-cleo', name: 'Cleo de Nile', series: 'Ghouls Rule (Upiorne Halloween)', year: '2012', gen: 'G1' },
        { id: '2012-gr-abbey', name: 'Abbey Bominable (ekskluzywna dla Target)', series: 'Ghouls Rule (Upiorne Halloween)', year: '2012', gen: 'G1' },
        { id: '2012-sea-frankie', name: 'Frankie Stein jako Threadarella (Kopciuszek)', series: 'Scarily Ever After (Upiorne Bajki)', year: '2012', gen: 'G1' },
        { id: '2012-sea-draculaura', name: 'Draculaura jako Snow Bite (Królewna Śnieżka)', series: 'Scarily Ever After (Upiorne Bajki)', year: '2012', gen: 'G1' },
        { id: '2012-sea-clawdeen', name: 'Clawdeen Wolf jako Little Dead Riding Wolf (Czerwony Kapturek)', series: 'Scarily Ever After (Upiorne Bajki)', year: '2012', gen: 'G1' },
        { id: '2012-dc-lagoona', name: 'Lagoona Blue', series: 'Dance Class (Lekcje Tańca)', year: '2012', gen: 'G1' },
        { id: '2012-dc-operetta', name: 'Operetta', series: 'Dance Class (Lekcje Tańca)', year: '2012', gen: 'G1' },
        { id: '2012-dc-robecca', name: 'Robecca Steam', series: 'Dance Class (Lekcje Tańca)', year: '2012', gen: 'G1' },
        { id: '2012-dc-howleen', name: 'Howleen Wolf', series: 'Dance Class (Lekcje Tańca)', year: '2012', gen: 'G1' },
        { id: '2012-dc-5pack', name: 'Zestaw 5-pak: Rochelle Goyle, Gillington „Gil” Webber, Operetta, Lagoona Blue, Robecca Steam', series: 'Dance Class (Lekcje Tańca)', year: '2012', gen: 'G1' },
        { id: '2012-ga-frankie', name: 'Frankie Stein', series: 'Ghoul\'s Alive! (Interaktywne z efektami świetlnymi i dźwiękowymi)', year: '2012', gen: 'G1' },
        { id: '2012-ga-clawdeen', name: 'Clawdeen Wolf', series: 'Ghoul\'s Alive! (Interaktywne z efektami świetlnymi i dźwiękowymi)', year: '2012', gen: 'G1' },
        { id: '2012-ga-spectra', name: 'Spectra Vondergeist', series: 'Ghoul\'s Alive! (Interaktywne z efektami świetlnymi i dźwiękowymi)', year: '2012', gen: 'G1' },
        { id: '2012-ihf-frankie', name: 'Frankie Stein', series: 'I Heart Fashion (Fala 1 – z dodatkowymi zestawami ubrań)', year: '2012', gen: 'G1' },
        { id: '2012-ihf-abbey', name: 'Abbey Bominable', series: 'I Heart Fashion (Fala 1 – z dodatkowymi zestawami ubrań)', year: '2012', gen: 'G1' },
        { id: '2012-ihf-scarah', name: 'Scarah Screams (pierwsza regularna wersja)', series: 'I Heart Fashion (Fala 1 – z dodatkowymi zestawami ubrań)', year: '2012', gen: 'G1' },
        { id: '2012-ks2-clawdeen', name: 'Clawdeen Wolf', series: 'Killer Style II (Day at the Maul)', year: '2012', gen: 'G1' },
        { id: '2012-ks2-operetta', name: 'Operetta', series: 'Killer Style II (Day at the Maul)', year: '2012', gen: 'G1' },
        { id: '2012-pd-frankie', name: 'Frankie Stein', series: 'Picture Day (Fala 1 – Wypuszczone pod koniec 2012 na rok 2013)', year: '2012', gen: 'G1' },
        { id: '2012-pd-draculaura', name: 'Draculaura', series: 'Picture Day (Fala 1 – Wypuszczone pod koniec 2012 na rok 2013)', year: '2012', gen: 'G1' },
        { id: '2012-pd-cleo', name: 'Cleo de Nile', series: 'Picture Day (Fala 1 – Wypuszczone pod koniec 2012 na rok 2013)', year: '2012', gen: 'G1' },
        { id: '2012-pd-abbey', name: 'Abbey Bominable', series: 'Picture Day (Fala 1 – Wypuszczone pod koniec 2012 na rok 2013)', year: '2012', gen: 'G1' },
        { id: '2012-pd-spectra', name: 'Spectra Vondergeist', series: 'Picture Day (Fala 1 – Wypuszczone pod koniec 2012 na rok 2013)', year: '2012', gen: 'G1' },
        { id: '2012-cb-clawdeen', name: 'Clawdeen Wolf (w zestawie z kawiarnią Coffin Bean)', series: 'Coffin Bean (Kawiarnia)', year: '2012', gen: 'G1' },
        { id: '2012-multi-werecats', name: 'Werecat Sisters / Zestaw 3-pak: Toralei Stripe, Purrsephone, Meowlody (Toys "R" Us)', series: 'Zestawy wielopaki i ekskluzywne (2012)', year: '2012', gen: 'G1' },
        { id: '2012-multi-maul', name: 'Maul Monsteristas (5-pak): Draculaura, Clawdeen Wolf, Cleo de Nile, Abbey Bominable, Gigi Grant', series: 'Zestawy wielopaki i ekskluzywne (2012)', year: '2012', gen: 'G1' },
        { id: '2012-cam-vam-sea', name: 'Wampir i Potwór Morski (dwupak)', series: 'Create-A-Monster (CAM) – Zestawy do samodzielnego składania', year: '2012', gen: 'G1' },
        { id: '2012-cam-wolf-dragon', name: 'Wilkołak i Smok (dwupak)', series: 'Create-A-Monster (CAM) – Zestawy do samodzielnego składania', year: '2012', gen: 'G1' },
        { id: '2012-cam-mum-gorgon', name: 'Mumia i Gorgona (dwupak)', series: 'Create-A-Monster (CAM) – Zestawy do samodzielnego składania', year: '2012', gen: 'G1' },
        { id: '2012-cam-singles', name: 'Pszczoła, Kot, Wiedźma, Szkielet, Harpia, Yeti, Duch, Żelowy Potwór, Chłopak Wampir, Chłopak Gargulec', series: 'Create-A-Monster (CAM) – Zestawy do samodzielnego składania', year: '2012', gen: 'G1' },
        { id: '2012-cam-cmc', name: 'Color Me Creepy (zestaw ze zmianą koloru)', series: 'Create-A-Monster (CAM) – Zestawy do samodzielnego składania', year: '2012', gen: 'G1' },
        { id: '2012-sdcc-scarah-hoodude', name: 'Scarah Screams i Hoodude Voodoo (dwupak)', series: 'San Diego Comic-Con (SDCC) Exclusive 2012', year: '2012', gen: 'G1' },

        // ROK 2013 — G1
        { id: '2013-scaris-frankie', name: 'Frankie Stein', series: 'Scaris: City of Frights – Główna seria (z walizkami)', year: '2013', gen: 'G1' },
        { id: '2013-scaris-clawdeen', name: 'Clawdeen Wolf', series: 'Scaris: City of Frights – Główna seria (z walizkami)', year: '2013', gen: 'G1' },
        { id: '2013-scaris-rochelle', name: 'Rochelle Goyle', series: 'Scaris: City of Frights – Główna seria (z walizkami)', year: '2013', gen: 'G1' },
        { id: '2013-scaris-jinafire', name: 'Jinafire Long (debiut postaci)', series: 'Scaris: City of Frights – Główna seria (z walizkami)', year: '2013', gen: 'G1' },
        { id: '2013-scaris-skelita', name: 'Skelita Calaveras (debiut postaci)', series: 'Scaris: City of Frights – Główna seria (z walizkami)', year: '2013', gen: 'G1' },
        { id: '2013-scaris-budget-draculaura', name: 'Draculaura', series: 'Scaris: City of Frights – Seria budżetowa (bez walizek)', year: '2013', gen: 'G1' },
        { id: '2013-scaris-budget-abbey', name: 'Abbey Bominable', series: 'Scaris: City of Frights – Seria budżetowa (bez walizek)', year: '2013', gen: 'G1' },
        { id: '2013-scaris-budget-deuce', name: 'Deuce Gorgon', series: 'Scaris: City of Frights – Seria budżetowa (bez walizek)', year: '2013', gen: 'G1' },
        { id: '2013-scaris-budget-ghoulia', name: 'Ghoulia Yelps', series: 'Scaris: City of Frights – Seria budżetowa (bez walizek)', year: '2013', gen: 'G1' },
        { id: '2013-scaris-catrine', name: 'Catrine DeMew (debiut postaci – ekskluzywna dla Walmart)', series: 'Scaris: City of Frights – Zestawy i pojazdy', year: '2013', gen: 'G1' },
        { id: '2013-scaris-cafe', name: 'Draculaura z kawiarnią w Upioryżu (Cafe Cart)', series: 'Scaris: City of Frights – Zestawy i pojazdy', year: '2013', gen: 'G1' },
        { id: '2013-scaris-vehicles', name: 'Skuter dla Ghouli (zestaw bez lalki) i Kabriolet Upioryski (bez lalki)', series: 'Scaris: City of Frights – Zestawy i pojazdy', year: '2013', gen: 'G1' },
        { id: '2013-pd2-operetta', name: 'Operetta', series: 'Picture Day (Fala 2)', year: '2013', gen: 'G1' },
        { id: '2013-pd2-lagoona', name: 'Lagoona Blue', series: 'Picture Day (Fala 2)', year: '2013', gen: 'G1' },
        { id: '2013-13w-frankie', name: 'Frankie Stein', series: '13 Wishes – Główna seria (z latarniami)', year: '2013', gen: 'G1' },
        { id: '2013-13w-draculaura', name: 'Draculaura', series: '13 Wishes – Główna seria (z latarniami)', year: '2013', gen: 'G1' },
        { id: '2013-13w-clawdeen', name: 'Clawdeen Wolf', series: '13 Wishes – Główna seria (z latarniami)', year: '2013', gen: 'G1' },
        { id: '2013-13w-lagoona', name: 'Lagoona Blue (wersja słodkowodna – ze złotymi włosami)', series: '13 Wishes – Główna seria (z latarniami)', year: '2013', gen: 'G1' },
        { id: '2013-13w-twyla', name: 'Twyla (debiut postaci – ze zwierzakiem Dustinem)', series: '13 Wishes – Główna seria (z latarniami)', year: '2013', gen: 'G1' },
        { id: '2013-13w-gigi', name: 'Gigi Grant (debiut postaci – ze skorpionem Sultanem Stingiem)', series: '13 Wishes – Główna seria (z latarniami)', year: '2013', gen: 'G1' },
        { id: '2013-13w-howleen', name: 'Howleen Wolf (w nowej fryzurze – długie różowe włosy)', series: '13 Wishes – Główna seria (z latarniami)', year: '2013', gen: 'G1' },
        { id: '2013-htc-draculaura', name: 'Draculaura', series: '13 Wishes – Seria Haunt the Casbah (imprezowa)', year: '2013', gen: 'G1' },
        { id: '2013-htc-clawdeen', name: 'Clawdeen Wolf', series: '13 Wishes – Seria Haunt the Casbah (imprezowa)', year: '2013', gen: 'G1' },
        { id: '2013-htc-frankie', name: 'Frankie Stein', series: '13 Wishes – Seria Haunt the Casbah (imprezowa)', year: '2013', gen: 'G1' },
        { id: '2013-htc-cleo', name: 'Cleo de Nile (z zestawem Oaza)', series: '13 Wishes – Seria Haunt the Casbah (imprezowa)', year: '2013', gen: 'G1' },
        { id: '2013-13w-dj-spectra', name: 'Spectra Vondergeist (z konsolą DJ-ską)', series: '13 Wishes – Zestaw z DJ-ką', year: '2013', gen: 'G1' },
        { id: '2013-mf-clawdeen', name: 'Clawdeen Wolf', series: 'Music Festival (Festiwal Muzyczny)', year: '2013', gen: 'G1' },
        { id: '2013-mf-abbey', name: 'Abbey Bominable', series: 'Music Festival (Festiwal Muzyczny)', year: '2013', gen: 'G1' },
        { id: '2013-mf-venus', name: 'Venus McFlytrap', series: 'Music Festival (Festiwal Muzyczny)', year: '2013', gen: 'G1' },
        { id: '2013-mf-duo', name: 'Dwupak: Frankie Stein i Jackson Jekyll (ekskluzywny dla Target)', series: 'Music Festival (Festiwal Muzyczny)', year: '2013', gen: 'G1' },
        { id: '2013-pg-frankie', name: 'Frankie Stein jako Voltageous', series: 'Power Ghouls (Superbohaterki)', year: '2013', gen: 'G1' },
        { id: '2013-pg-clawdeen', name: 'Clawdeen Wolf jako Wonder Wolf', series: 'Power Ghouls (Superbohaterki)', year: '2013', gen: 'G1' },
        { id: '2013-pg-toralei', name: 'Toralei Stripe jako Cat Tastrophe', series: 'Power Ghouls (Superbohaterki)', year: '2013', gen: 'G1' },
        { id: '2013-pg-spectra', name: 'Spectra Vondergeist jako Polterghoul', series: 'Power Ghouls (Superbohaterki)', year: '2013', gen: 'G1' },
        { id: '2013-pg-wydowna', name: 'Wydowna Spider jako Webarella (debiut postaci)', series: 'Power Ghouls (Superbohaterki)', year: '2013', gen: 'G1' },
        { id: '2013-swim-lagoona', name: 'Lagoona Blue', series: 'Swim Class / Make a Splash (Basenowe)', year: '2013', gen: 'G1' },
        { id: '2013-swim-draculaura', name: 'Draculaura', series: 'Swim Class / Make a Splash (Basenowe)', year: '2013', gen: 'G1' },
        { id: '2013-swim-venus', name: 'Venus McFlytrap', series: 'Swim Class / Make a Splash (Basenowe)', year: '2013', gen: 'G1' },
        { id: '2013-swim-rochelle', name: 'Rochelle Goyle', series: 'Swim Class / Make a Splash (Basenowe)', year: '2013', gen: 'G1' },
        { id: '2013-swim-holt', name: 'Holt Hyde', series: 'Swim Class / Make a Splash (Basenowe)', year: '2013', gen: 'G1' },
        { id: '2013-swim-jinafire', name: 'Jinafire Long', series: 'Swim Class / Make a Splash (Basenowe)', year: '2013', gen: 'G1' },
        { id: '2013-swim-spectra', name: 'Spectra Vondergeist', series: 'Swim Class / Make a Splash (Basenowe)', year: '2013', gen: 'G1' },
        { id: '2013-gno-lagoona', name: 'Lagoona Blue', series: 'Ghoul\'s Night Out (Wieczorne wyjście)', year: '2013', gen: 'G1' },
        { id: '2013-gno-rochelle', name: 'Rochelle Goyle', series: 'Ghoul\'s Night Out (Wieczorne wyjście)', year: '2013', gen: 'G1' },
        { id: '2013-gno-spectra', name: 'Spectra Vondergeist', series: 'Ghoul\'s Night Out (Wieczorne wyjście)', year: '2013', gen: 'G1' },
        { id: '2013-gno-4pack', name: 'Zestaw 4-pak: Venus McFlytrap, Clawdeen Wolf, Ghoulia Yelps, Rochelle Goyle', series: 'Ghoul\'s Night Out (Wieczorne wyjście)', year: '2013', gen: 'G1' },
        { id: '2013-gs-frankie', name: 'Frankie Stein', series: 'Ghoul Spirit (Duch szkolny / Kibice)', year: '2013', gen: 'G1' },
        { id: '2013-gs-spectra', name: 'Spectra Vondergeist', series: 'Ghoul Spirit (Duch szkolny / Kibice)', year: '2013', gen: 'G1' },
        { id: '2013-gs-venus', name: 'Venus McFlytrap', series: 'Ghoul Spirit (Duch szkolny / Kibice)', year: '2013', gen: 'G1' },
        { id: '2013-gs-sloman', name: 'Sloman „Slo Mo” Mortavitch (debiut postaci)', series: 'Ghoul Spirit (Duch szkolny / Kibice)', year: '2013', gen: 'G1' },
        { id: '2013-ac-draculaura', name: 'Draculaura', series: 'Art Class (Lekcje plastyki)', year: '2013', gen: 'G1' },
        { id: '2013-ac-abbey', name: 'Abbey Bominable', series: 'Art Class (Lekcje plastyki)', year: '2013', gen: 'G1' },
        { id: '2013-ac-robecca', name: 'Robecca Steam', series: 'Art Class (Lekcje plastyki)', year: '2013', gen: 'G1' },
        { id: '2013-ac-skelita', name: 'Skelita Calaveras', series: 'Art Class (Lekcje plastyki)', year: '2013', gen: 'G1' },
        { id: '2013-ss-frankie', name: 'Frankie Stein', series: 'Sweet Screams (Słodkie krzyki – cukierkowa seria)', year: '2013', gen: 'G1' },
        { id: '2013-ss-draculaura', name: 'Draculaura', series: 'Sweet Screams (Słodkie krzyki – cukierkowa seria)', year: '2013', gen: 'G1' },
        { id: '2013-ss-ghoulia', name: 'Ghoulia Yelps', series: 'Sweet Screams (Słodkie krzyki – cukierkowa seria)', year: '2013', gen: 'G1' },
        { id: '2013-ss-abbey', name: 'Abbey Bominable', series: 'Sweet Screams (Słodkie krzyki – cukierkowa seria)', year: '2013', gen: 'G1' },
        { id: '2013-fca-elissabat', name: 'Elissabat (debiut postaci)', series: 'Frights, Camera, Action! – Hauntlywood', year: '2013', gen: 'G1' },
        { id: '2013-fca-viperine', name: 'Viperine Gorgon (debiut postaci)', series: 'Frights, Camera, Action! – Hauntlywood', year: '2013', gen: 'G1' },
        { id: '2013-fca-honey', name: 'Honey Swamp (debiut postaci)', series: 'Frights, Camera, Action! – Hauntlywood', year: '2013', gen: 'G1' },
        { id: '2013-fca-clawdia', name: 'Clawdia Wolf (debiut postaci)', series: 'Frights, Camera, Action! – Hauntlywood', year: '2013', gen: 'G1' },
        { id: '2013-bc-draculaura', name: 'Draculaura', series: 'Frights, Camera, Action! – Black Carpet (Czarny dywan)', year: '2013', gen: 'G1' },
        { id: '2013-bc-clawdeen', name: 'Clawdeen Wolf', series: 'Frights, Camera, Action! – Black Carpet (Czarny dywan)', year: '2013', gen: 'G1' },
        { id: '2013-bc-cleo', name: 'Cleo de Nile', series: 'Frights, Camera, Action! – Black Carpet (Czarny dywan)', year: '2013', gen: 'G1' },
        { id: '2013-bc-lagoona', name: 'Lagoona Blue', series: 'Frights, Camera, Action! – Black Carpet (Czarny dywan)', year: '2013', gen: 'G1' },
        { id: '2013-fca-drac-wardrobe', name: 'Draculaura (zestaw z toaletką / garderobą)', series: 'Frights, Camera, Action! – Zestaw z garderobą', year: '2013', gen: 'G1' },
        { id: '2013-dt3-lagoona', name: 'Lagoona Blue', series: 'Dead Tired (Fala 3 – Piżamowa)', year: '2013', gen: 'G1' },
        { id: '2013-dt3-robecca', name: 'Robecca Steam', series: 'Dead Tired (Fala 3 – Piżamowa)', year: '2013', gen: 'G1' },
        { id: '2013-dt3-spectra', name: 'Spectra Vondergeist', series: 'Dead Tired (Fala 3 – Piżamowa)', year: '2013', gen: 'G1' },
        { id: '2013-ihs-draculaura', name: 'Draculaura', series: 'I Heart Shoes (Kocham Buty – z dodatkowymi parami butów)', year: '2013', gen: 'G1' },
        { id: '2013-ihs-cleo', name: 'Cleo de Nile', series: 'I Heart Shoes (Kocham Buty – z dodatkowymi parami butów)', year: '2013', gen: 'G1' },
        { id: '2013-ihf2-wydowna', name: 'Wydowna Spider', series: 'I Heart Fashion (Fala 2)', year: '2013', gen: 'G1' },
        { id: '2013-ihf2-cleo', name: 'Cleo de Nile', series: 'I Heart Fashion (Fala 2)', year: '2013', gen: 'G1' },
        { id: '2013-spec-bloodgood', name: 'Pani Dyrektor Głowenia Krewnicka z koniem Nightmare (debiut postaci)', series: 'Zestawy specjalne i wielopaki (2013)', year: '2013', gen: 'G1' },
        { id: '2013-ga2-pack', name: 'Ghouls\' Alive! (Fala 2): Toralei Stripe, Robecca Steam, Deuce Gorgon', series: 'Zestawy specjalne i wielopaki (2013)', year: '2013', gen: 'G1' },
        { id: '2013-pack-trouble', name: 'A Pack of Trouble (4-pak): Clawdeen, Clawd, Howleen i Clawdia Wolf', series: 'Zestawy specjalne i wielopaki (2013)', year: '2013', gen: 'G1' },
        { id: '2013-pack-council', name: 'Student Disembody Council (5-pak)', series: 'Zestawy specjalne i wielopaki (2013)', year: '2013', gen: 'G1' },
        { id: '2013-duo-lab', name: 'Lab Partners (Dwupak): Heath Burns i Abbey Bominable', series: 'Zestawy specjalne i wielopaki (2013)', year: '2013', gen: 'G1' },
        { id: '2013-dc-reissue', name: 'Dance Class (5-pak reedycja/wariant): z udziałem Gila Webbera', series: 'Zestawy specjalne i wielopaki (2013)', year: '2013', gen: 'G1' },
        { id: '2013-cam-design-lab', name: 'Create-A-Monster (CAM): Zestawy Design Lab oraz Ghouls', series: 'Zestawy specjalne i wielopaki (2013)', year: '2013', gen: 'G1' },
        { id: '2013-sdcc-wydowna', name: 'Wydowna Spider (Webarella)', series: 'San Diego Comic-Con (SDCC) Exclusive 2013', year: '2013', gen: 'G1' },

        // ROK 2014 — G1
        { id: '2014-ns-clawdeen', name: 'Clawdeen Wolf', series: 'New Scaremester (Nowy Strachomestr)', year: '2014', gen: 'G1' },
        { id: '2014-ns-jinafire', name: 'Jinafire Long', series: 'New Scaremester (Nowy Strachomestr)', year: '2014', gen: 'G1' },
        { id: '2014-ns-catrine', name: 'Catrine DeMew', series: 'New Scaremester (Nowy Strachomestr)', year: '2014', gen: 'G1' },
        { id: '2014-ns-gigi', name: 'Gigi Grant', series: 'New Scaremester (Nowy Strachomestr)', year: '2014', gen: 'G1' },
        { id: '2014-ns-twyla', name: 'Twyla', series: 'New Scaremester (Nowy Strachomestr)', year: '2014', gen: 'G1' },
        { id: '2014-ns-invisi-billy', name: 'Invisi Billy (debiut postaci)', series: 'New Scaremester (Nowy Strachomestr)', year: '2014', gen: 'G1' },
        { id: '2014-ns-catty', name: 'Catty Noir (pierwsza regularna wersja szkolna)', series: 'New Scaremester (Nowy Strachomestr)', year: '2014', gen: 'G1' },
        { id: '2014-basic-jane', name: 'Jane Boolittle (debiut postaci – z leniwcem Needlesem)', series: 'Jane Boolittle (Basic / Signature)', year: '2014', gen: 'G1' },
        { id: '2014-creep-cleo', name: 'Cleo de Nile', series: 'Creepateria (Szkolna stołówka)', year: '2014', gen: 'G1' },
        { id: '2014-creep-howleen', name: 'Howleen Wolf', series: 'Creepateria (Szkolna stołówka)', year: '2014', gen: 'G1' },
        { id: '2014-creep-draculaura', name: 'Draculaura', series: 'Creepateria (Szkolna stołówka)', year: '2014', gen: 'G1' },
        { id: '2014-cb2-frankie', name: 'Frankie Stein', series: 'Coffin Bean (Kawiarnia – fala 2)', year: '2014', gen: 'G1' },
        { id: '2014-cb2-abbey', name: 'Abbey Bominable', series: 'Coffin Bean (Kawiarnia – fala 2)', year: '2014', gen: 'G1' },
        { id: '2014-cb2-robecca', name: 'Robecca Steam', series: 'Coffin Bean (Kawiarnia – fala 2)', year: '2014', gen: 'G1' },
        { id: '2014-cb2-twyla', name: 'Twyla', series: 'Coffin Bean (Kawiarnia – fala 2)', year: '2014', gen: 'G1' },
        { id: '2014-cb2-toralei', name: 'Toralei Stripe', series: 'Coffin Bean (Kawiarnia – fala 2)', year: '2014', gen: 'G1' },
        { id: '2014-cb2-venus', name: 'Venus McFlytrap', series: 'Coffin Bean (Kawiarnia – fala 2)', year: '2014', gen: 'G1' },
        { id: '2014-zs-duo1', name: 'Dwupak 1: Rochelle Goyle i Venus McFlytrap', series: 'Zombie Shake (Zombie Taniec)', year: '2014', gen: 'G1' },
        { id: '2014-zs-duo2', name: 'Dwupak 2: Purrsephone i Meowlody', series: 'Zombie Shake (Zombie Taniec)', year: '2014', gen: 'G1' },
        { id: '2014-ff-sirena', name: 'Sirena Von Boo (syrena + duch)', series: 'Freaky Fusion – Hybrydy (nowe postacie)', year: '2014', gen: 'G1' },
        { id: '2014-ff-avea', name: 'Avea Trotter (harpia + centaur)', series: 'Freaky Fusion – Hybrydy (nowe postacie)', year: '2014', gen: 'G1' },
        { id: '2014-ff-bonita', name: 'Bonita Femur (ćma + kościotrup)', series: 'Freaky Fusion – Hybrydy (nowe postacie)', year: '2014', gen: 'G1' },
        { id: '2014-ff-neighthan', name: 'Neighthan Rot (zombie + jednorożec)', series: 'Freaky Fusion – Hybrydy (nowe postacie)', year: '2014', gen: 'G1' },
        { id: '2014-ff-dracubecca', name: 'Dracubecca (Draculaura + Robecca)', series: 'Freaky Fusion – Freaky Fusions', year: '2014', gen: 'G1' },
        { id: '2014-ff-clawvenus', name: 'Clawvenus (Clawdeen + Venus)', series: 'Freaky Fusion – Freaky Fusions', year: '2014', gen: 'G1' },
        { id: '2014-ff-cleolei', name: 'Cleolei (Cleo + Toralei)', series: 'Freaky Fusion – Freaky Fusions', year: '2014', gen: 'G1' },
        { id: '2014-ff-lagoonafire', name: 'Lagoonafire (Lagoona + Jinafire)', series: 'Freaky Fusion – Freaky Fusions', year: '2014', gen: 'G1' },
        { id: '2014-sf-draculaura', name: 'Draculaura', series: 'Freaky Fusion – Save Frankie! (Uratować Frankie!)', year: '2014', gen: 'G1' },
        { id: '2014-sf-clawdeen', name: 'Clawdeen Wolf', series: 'Freaky Fusion – Save Frankie! (Uratować Frankie!)', year: '2014', gen: 'G1' },
        { id: '2014-sf-jackson', name: 'Jackson Jekyll', series: 'Freaky Fusion – Save Frankie! (Uratować Frankie!)', year: '2014', gen: 'G1' },
        { id: '2014-sf-ghoulia', name: 'Ghoulia Yelps (ekskluzywna dla Target)', series: 'Freaky Fusion – Save Frankie! (Uratować Frankie!)', year: '2014', gen: 'G1' },
        { id: '2014-ff-chamber-frankie', name: 'Frankie Stein (zestaw ze stacją ładowania – Recharge Chamber)', series: 'Freaky Fusion – Zestaw z komorą', year: '2014', gen: 'G1' },
        { id: '2014-im-spooky-sweet', name: 'Spooky Sweet (Różowa)', series: 'Inner Monster (Wewnętrzny Potwór)', year: '2014', gen: 'G1' },
        { id: '2014-im-scary-cute', name: 'Scary Cute (Niebieska)', series: 'Inner Monster (Wewnętrzny Potwór)', year: '2014', gen: 'G1' },
        { id: '2014-im-fangtastic-love', name: 'Fangtastic Love (Fioletowa)', series: 'Inner Monster (Wewnętrzny Potwór)', year: '2014', gen: 'G1' },
        { id: '2014-im-addons', name: 'Zestawy rozszerzające (ubrania i części ciała)', series: 'Inner Monster (Wewnętrzny Potwór)', year: '2014', gen: 'G1' },
        { id: '2014-gs-toralei', name: 'Toralei Stripe (piłka nożna)', series: 'Ghoul Sports (Upiorny Sport)', year: '2014', gen: 'G1' },
        { id: '2014-gs-spectra', name: 'Spectra Vondergeist (tenis)', series: 'Ghoul Sports (Upiorny Sport)', year: '2014', gen: 'G1' },
        { id: '2014-gs-clawdeen', name: 'Clawdeen Wolf (baseball)', series: 'Ghoul Sports (Upiorny Sport)', year: '2014', gen: 'G1' },
        { id: '2014-gb-cleo', name: 'Cleo de Nile', series: 'Gloom and Bloom (Kwitnący Mrok)', year: '2014', gen: 'G1' },
        { id: '2014-gb-jinafire', name: 'Jinafire Long', series: 'Gloom and Bloom (Kwitnący Mrok)', year: '2014', gen: 'G1' },
        { id: '2014-gb-catrine', name: 'Catrine DeMew', series: 'Gloom and Bloom (Kwitnący Mrok)', year: '2014', gen: 'G1' },
        { id: '2014-gb-jane', name: 'Jane Boolittle', series: 'Gloom and Bloom (Kwitnący Mrok)', year: '2014', gen: 'G1' },
        { id: '2014-gb-amanita', name: 'Amanita Nightshade (debiut postaci – zły kwiat)', series: 'Gloom and Bloom (Kwitnący Mrok)', year: '2014', gen: 'G1' },
        { id: '2014-me-draculaura', name: 'Draculaura (wyjazd do Japonii)', series: 'Monster Exchange (Wymiana Upiorków – fala 1)', year: '2014', gen: 'G1' },
        { id: '2014-me-lagoona', name: 'Lagoona Blue (wyjazd do Madrytu)', series: 'Monster Exchange (Wymiana Upiorków – fala 1)', year: '2014', gen: 'G1' },
        { id: '2014-me-lorna', name: 'Lorna McNessie (debiut postaci – ze Szkocji)', series: 'Monster Exchange (Wymiana Upiorków – fala 1)', year: '2014', gen: 'G1' },
        { id: '2014-me-marisol', name: 'Marisol Coxi (debiut postaci – z Monster Picchu)', series: 'Monster Exchange (Wymiana Upiorków – fala 1)', year: '2014', gen: 'G1' },
        { id: '2014-haunted-river', name: 'River Styxx (debiut postaci – córka Ponurego Żniwiarza)', series: 'Haunted – Student Spirits (Upiory – fala 1)', year: '2014', gen: 'G1' },
        { id: '2014-haunted-vandala', name: 'Vandala Doubloons (debiut postaci – duch pirata)', series: 'Haunted – Student Spirits (Upiory – fala 1)', year: '2014', gen: 'G1' },
        { id: '2014-haunted-kiyomi', name: 'Kiyomi Haunterly (debiut postaci – duch bez twarzy)', series: 'Haunted – Student Spirits (Upiory – fala 1)', year: '2014', gen: 'G1' },
        { id: '2014-haunted-porter', name: 'Porter Geiss (debiut postaci – syn poltergeista)', series: 'Haunted – Student Spirits (Upiory – fala 1)', year: '2014', gen: 'G1' },
        { id: '2014-gg-draculaura', name: 'Draculaura', series: 'Haunted – Getting Ghostly (Upiory – fala 1)', year: '2014', gen: 'G1' },
        { id: '2014-gg-clawdeen', name: 'Clawdeen Wolf', series: 'Haunted – Getting Ghostly (Upiory – fala 1)', year: '2014', gen: 'G1' },
        { id: '2014-gg-twyla', name: 'Twyla', series: 'Haunted – Getting Ghostly (Upiory – fala 1)', year: '2014', gen: 'G1' },
        { id: '2014-gg-spectra', name: 'Spectra Vondergeist (zestaw z toaletką)', series: 'Haunted – Getting Ghostly (Upiory – fala 1)', year: '2014', gen: 'G1' },
        { id: '2014-gg-rochelle', name: 'Rochelle Goyle (ekskluzywna dla Walmart)', series: 'Haunted – Getting Ghostly (Upiory – fala 1)', year: '2014', gen: 'G1' },
        { id: '2014-ihf3-venus', name: 'Venus McFlytrap', series: 'I Heart Fashion (Fala 3)', year: '2014', gen: 'G1' },
        { id: '2014-ihf3-iris', name: 'Iris Clops (pierwsza regularna wersja)', series: 'I Heart Fashion (Fala 3)', year: '2014', gen: 'G1' },
        { id: '2014-ihf3-whisp', name: 'Whisp (siostra Gigi Grant – ekskluzywna dla Toys "R" Us)', series: 'I Heart Fashion (Fala 3)', year: '2014', gen: 'G1' },
        { id: '2014-ihs2-draculaura', name: 'Draculaura (nowy wariant)', series: 'I Heart Shoes (Fala 2)', year: '2014', gen: 'G1' },
        { id: '2014-spec-catty', name: 'Catty Noir (13-te urodziny / debiut)', series: 'Zestawy specjalne, wielopaki i ekskluzywne (2014)', year: '2014', gen: 'G1' },
        { id: '2014-spec-casta', name: 'Casta Fierce (debiut postaci)', series: 'Zestawy specjalne, wielopaki i ekskluzywne (2014)', year: '2014', gen: 'G1' },
        { id: '2014-pack-we-are-mh', name: 'We Are Monster High (5-pak)', series: 'Zestawy specjalne, wielopaki i ekskluzywne (2014)', year: '2014', gen: 'G1' },
        { id: '2014-pack-fitness', name: 'Fangtastic Fitness (3-pak / pojedyncze)', series: 'Zestawy specjalne, wielopaki i ekskluzywne (2014)', year: '2014', gen: 'G1' },
        { id: '2014-pack-beast-pet', name: 'Ghouls\' Beast Pet (ze zwierzakami)', series: 'Zestawy specjalne, wielopaki i ekskluzywne (2014)', year: '2014', gen: 'G1' },
        { id: '2014-duo-ghoul-chat', name: 'Ghoul Chat (Dwupak): Rochelle Goyle i Catrine DeMew', series: 'Zestawy specjalne, wielopaki i ekskluzywne (2014)', year: '2014', gen: 'G1' },
        { id: '2014-spec-scarah-tru', name: 'Scarah Screams (ekskluzywna dla Toys "R" Us)', series: 'Zestawy specjalne, wielopaki i ekskluzywne (2014)', year: '2014', gen: 'G1' },
        { id: '2014-duo-love-scaris', name: 'Love in Scaris (Dwupak): Rochelle Goyle i Garrott DuRoque', series: 'Zestawy specjalne, wielopaki i ekskluzywne (2014)', year: '2014', gen: 'G1' },
        { id: '2014-duo-wheel-love', name: 'Wheel Love (Dwupak): Lagoona Blue i Gillington „Gil” Webber', series: 'Zestawy specjalne, wielopaki i ekskluzywne (2014)', year: '2014', gen: 'G1' },
        { id: '2014-duo-manster', name: 'Manster (Dwupak): Deuce Gorgon i Gillington „Gil” Webber', series: 'Zestawy specjalne, wielopaki i ekskluzywne (2014)', year: '2014', gen: 'G1' },
        { id: '2014-acc-goregeous', name: 'Gore-geous Accessories: Frankie Stein, Draculaura', series: 'Zestawy specjalne, wielopaki i ekskluzywne (2014)', year: '2014', gen: 'G1' },
        { id: '2014-set-catacombs', name: 'Zestaw z katakumbami (Monster High Catacombs)', series: 'Zestawy specjalne, wielopaki i ekskluzywne (2014)', year: '2014', gen: 'G1' },
        { id: '2014-sdcc-manny-iris', name: 'Manny Taur i Iris Clops (dwupak)', series: 'San Diego Comic-Con (SDCC) Exclusive 2014', year: '2014', gen: 'G1' },

        // ROK 2015 — G1
        { id: '2015-by-elle', name: 'Elle Eedee (debiut postaci – córka robotów)', series: 'Boo York, Boo York – Gala Ghoulfriends', year: '2015', gen: 'G1' },
        { id: '2015-by-luna', name: 'Luna Mothews (debiut postaci – córka Człowieka-Ćmy)', series: 'Boo York, Boo York – Gala Ghoulfriends', year: '2015', gen: 'G1' },
        { id: '2015-by-mouscedes', name: 'Mouscedes King (debiut postaci – córka Króla Szczurów)', series: 'Boo York, Boo York – Gala Ghoulfriends', year: '2015', gen: 'G1' },
        { id: '2015-by-draculaura', name: 'Draculaura', series: 'Boo York, Boo York – Frightseers (Turyści)', year: '2015', gen: 'G1' },
        { id: '2015-by-clawdeen', name: 'Clawdeen Wolf', series: 'Boo York, Boo York – Frightseers (Turyści)', year: '2015', gen: 'G1' },
        { id: '2015-by-operetta', name: 'Operetta', series: 'Boo York, Boo York – Frightseers (Turyści)', year: '2015', gen: 'G1' },
        { id: '2015-by-catty', name: 'Catty Noir', series: 'Boo York, Boo York – Out-of-Tombers', year: '2015', gen: 'G1' },
        { id: '2015-by-nefera', name: 'Nefera de Nile', series: 'Boo York, Boo York – Out-of-Tombers', year: '2015', gen: 'G1' },
        { id: '2015-by-astranova', name: 'Astranova (debiut postaci – kosmitka ze stacją lewitującą)', series: 'Boo York, Boo York – Out-of-Tombers', year: '2015', gen: 'G1' },
        { id: '2015-by-comet-duo', name: 'Cleo de Nile i Deuce Gorgon', series: 'Boo York, Boo York – Comet-Crossed Couple (Dwupak)', year: '2015', gen: 'G1' },
        { id: '2015-by-3pack', name: 'Boo York City Schemes (3-pak): Catty Noir, Draculaura, Clawdeen Wolf (Walmart)', series: 'Boo York, Boo York – Zestawy ekskluzywne', year: '2015', gen: 'G1' },
        { id: '2015-fdc-frankie', name: 'Frankie Stein (iluzjonistka)', series: 'Freak Du Chic (Upiorny Cyrk)', year: '2015', gen: 'G1' },
        { id: '2015-fdc-jinafire', name: 'Jinafire Long (połykaczka ognia)', series: 'Freak Du Chic (Upiorny Cyrk)', year: '2015', gen: 'G1' },
        { id: '2015-fdc-honey', name: 'Honey Swamp (marionetka)', series: 'Freak Du Chic (Upiorny Cyrk)', year: '2015', gen: 'G1' },
        { id: '2015-fdc-toralei', name: 'Toralei Stripe (linoskoczek)', series: 'Freak Du Chic (Upiorny Cyrk)', year: '2015', gen: 'G1' },
        { id: '2015-fdc-clawdeen', name: 'Clawdeen Wolf (pogromczyni lwów – zestaw ze sceną)', series: 'Freak Du Chic (Upiorny Cyrk)', year: '2015', gen: 'G1' },
        { id: '2015-fdc-twyla', name: 'Twyla (szczudlarz – ekskluzywna dla Target)', series: 'Freak Du Chic (Upiorny Cyrk)', year: '2015', gen: 'G1' },
        { id: '2015-fdc-rochelle', name: 'Rochelle Goyle (mim – zestaw z budką cyrkową)', series: 'Freak Du Chic (Upiorny Cyrk)', year: '2015', gen: 'G1' },
        { id: '2015-fdc-gooliope', name: 'Gooliope Jellington (debiut postaci – ok. 43 cm)', series: 'Freak Du Chic (Upiorny Cyrk)', year: '2015', gen: 'G1' },
        { id: '2015-gs-frankie', name: 'Frankie Stein', series: 'Geek Shriek (Fala 1 i 2)', year: '2015', gen: 'G1' },
        { id: '2015-gs-abbey', name: 'Abbey Bominable', series: 'Geek Shriek (Fala 1 i 2)', year: '2015', gen: 'G1' },
        { id: '2015-gs-howleen', name: 'Howleen Wolf', series: 'Geek Shriek (Fala 1 i 2)', year: '2015', gen: 'G1' },
        { id: '2015-gs-catty', name: 'Catty Noir', series: 'Geek Shriek (Fala 1 i 2)', year: '2015', gen: 'G1' },
        { id: '2015-gs-gigi', name: 'Gigi Grant', series: 'Geek Shriek (Fala 1 i 2)', year: '2015', gen: 'G1' },
        { id: '2015-gs-ghoulia', name: 'Ghoulia Yelps', series: 'Geek Shriek (Fala 1 i 2)', year: '2015', gen: 'G1' },
        { id: '2015-bbs-batsy', name: 'Batsy Claro (debiut postaci – biały nietoperz z Kostaryki)', series: 'Monster Exchange / Brand-Boo Students (fala 2)', year: '2015', gen: 'G1' },
        { id: '2015-bbs-isi', name: 'Isi Dawndancer (debiut postaci – duch jelenia z Boo Hexico)', series: 'Monster Exchange / Brand-Boo Students (fala 2)', year: '2015', gen: 'G1' },
        { id: '2015-bbs-kjersti', name: 'Kjersti Trollsøn (debiut postaci – troll z Goreway)', series: 'Monster Exchange / Brand-Boo Students (fala 2)', year: '2015', gen: 'G1' },
        { id: '2015-gf-elissabat', name: 'Elissabat', series: 'Ghoul Fair (Szkolny kiermasz)', year: '2015', gen: 'G1' },
        { id: '2015-gf-howleen', name: 'Howleen Wolf', series: 'Ghoul Fair (Szkolny kiermasz)', year: '2015', gen: 'G1' },
        { id: '2015-gf-scarah', name: 'Scarah Screams', series: 'Ghoul Fair (Szkolny kiermasz)', year: '2015', gen: 'G1' },
        { id: '2015-gf-heath', name: 'Heath Burns', series: 'Ghoul Fair (Szkolny kiermasz)', year: '2015', gen: 'G1' },
        { id: '2015-gg-jinafire', name: 'Jinafire Long', series: 'Ghouls\' Getaway (Tropikalne wakacje)', year: '2015', gen: 'G1' },
        { id: '2015-gg-jane', name: 'Jane Boolittle', series: 'Ghouls\' Getaway (Tropikalne wakacje)', year: '2015', gen: 'G1' },
        { id: '2015-gg-meowlody', name: 'Meowlody', series: 'Ghouls\' Getaway (Tropikalne wakacje)', year: '2015', gen: 'G1' },
        { id: '2015-gg-spectra', name: 'Spectra Vondergeist', series: 'Ghouls\' Getaway (Tropikalne wakacje)', year: '2015', gen: 'G1' },
        { id: '2015-gg-elissabat', name: 'Elissabat', series: 'Ghouls\' Getaway (Tropikalne wakacje)', year: '2015', gen: 'G1' },
        { id: '2015-sc-draculaura', name: 'Draculaura', series: 'Scarnival (Wesołe miasteczko)', year: '2015', gen: 'G1' },
        { id: '2015-sc-skelita', name: 'Skelita Calaveras', series: 'Scarnival (Wesołe miasteczko)', year: '2015', gen: 'G1' },
        { id: '2015-duo-love-not-dead', name: 'Love Not Dead (Dwupak): Ghoulia Yelps i Sloman „Slo Mo” Mortavitch', series: 'Zestawy specjalne i wielopaki (2015)', year: '2015', gen: 'G1' },
        { id: '2015-pack-newspaper', name: 'Newspaper Club (5-pak)', series: 'Zestawy specjalne i wielopaki (2015)', year: '2015', gen: 'G1' },
        { id: '2015-giant-goregeous', name: 'Gore-geous Ghoul (ok. 43 cm): Beast Freaky Friend', series: 'Zestawy specjalne i wielopaki (2015)', year: '2015', gen: 'G1' },
        { id: '2015-orig-favorites', name: 'Original Favorites (Reedycje podstawowe 2015)', series: 'Zestawy specjalne i wielopaki (2015)', year: '2015', gen: 'G1' },
        { id: '2015-collector-draculaura', name: 'Collector Draculaura 2015 (Adult Collector)', series: 'Zestawy specjalne i wielopaki (2015)', year: '2015', gen: 'G1' },
        { id: '2015-sdcc-valentine-whisp', name: 'Kieran Valentine i Djinni „Whisp” Grant (dwupak)', series: 'San Diego Comic-Con (SDCC) Exclusive 2015', year: '2015', gen: 'G1' },

        // ROK 2016 — G1
        { id: '2016-gsr-lagoona', name: 'Lagoona Blue', series: 'Great Scarrier Reef – Główna seria', year: '2016', gen: 'G1' },
        { id: '2016-gsr-frankie', name: 'Frankie Stein', series: 'Great Scarrier Reef – Główna seria', year: '2016', gen: 'G1' },
        { id: '2016-gsr-toralei', name: 'Toralei Stripe', series: 'Great Scarrier Reef – Główna seria', year: '2016', gen: 'G1' },
        { id: '2016-gsr-peri-pearl', name: 'Peri i Pearl Serpentine (debiut postaci)', series: 'Great Scarrier Reef – Główna seria', year: '2016', gen: 'G1' },
        { id: '2016-gsr-posea', name: 'Posea Reef (debiut postaci)', series: 'Great Scarrier Reef – Główna seria', year: '2016', gen: 'G1' },
        { id: '2016-gsr-kala', name: 'Kala Mer\'ri (debiut postaci)', series: 'Great Scarrier Reef – Główna seria', year: '2016', gen: 'G1' },
        { id: '2016-gsr-budget-clawdeen', name: 'Clawdeen Wolf', series: 'Great Scarrier Reef – Glowsome Ghoulfish', year: '2016', gen: 'G1' },
        { id: '2016-gsr-budget-draculaura', name: 'Draculaura', series: 'Great Scarrier Reef – Glowsome Ghoulfish', year: '2016', gen: 'G1' },
        { id: '2016-gsr-budget-frankie', name: 'Frankie Stein', series: 'Great Scarrier Reef – Glowsome Ghoulfish', year: '2016', gen: 'G1' },
        { id: '2016-fr-duo', name: 'Dwupak: Clawdeen Wolf i Jinafire Long', series: 'Fierce Rockers (Gwiazdy Rocka)', year: '2016', gen: 'G1' },
        { id: '2016-fr-3pack', name: 'Zestaw 3-pak: Toralei Stripe, Purrsephone, Meowlody', series: 'Fierce Rockers (Gwiazdy Rocka)', year: '2016', gen: 'G1' },
        { id: '2016-fft-clawdeen', name: 'Clawdeen Wolf', series: 'Freaky Field Trip (Szkolna wycieczka)', year: '2016', gen: 'G1' },
        { id: '2016-fft-toralei', name: 'Toralei Stripe', series: 'Freaky Field Trip (Szkolna wycieczka)', year: '2016', gen: 'G1' },
        { id: '2016-fft-gigi', name: 'Gigi Grant', series: 'Freaky Field Trip (Szkolna wycieczka)', year: '2016', gen: 'G1' },
        { id: '2016-collector-skelita', name: 'Skelita Calaveras Collector 2016 (Adult Collector)', series: 'Zestawy specjalne i kolekcjonerskie (2016)', year: '2016', gen: 'G1' },
        { id: '2016-set-deadluxe-high', name: 'Deadluxe High School (zestaw bez lalek)', series: 'Zestawy specjalne i kolekcjonerskie (2016)', year: '2016', gen: 'G1' },
        { id: '2016-sdcc-robecca-hexiciah', name: 'Robecca Steam i Hexiciah Steam (dwupak)', series: 'San Diego Comic-Con (SDCC) Exclusive 2016', year: '2016', gen: 'G1' },

        // ROK 2016–2018 — G2
        { id: '2016-g2-wtmh-frankie', name: 'Frankie Stein', series: 'G2 – Welcome to Monster High (Signature)', year: '2016', gen: 'G2' },
        { id: '2016-g2-wtmh-draculaura', name: 'Draculaura', series: 'G2 – Welcome to Monster High (Signature)', year: '2016', gen: 'G2' },
        { id: '2016-g2-wtmh-clawdeen', name: 'Clawdeen Wolf', series: 'G2 – Welcome to Monster High (Signature)', year: '2016', gen: 'G2' },
        { id: '2016-g2-wtmh-cleo', name: 'Cleo de Nile', series: 'G2 – Welcome to Monster High (Signature)', year: '2016', gen: 'G2' },
        { id: '2016-g2-wtmh-lagoona', name: 'Lagoona Blue', series: 'G2 – Welcome to Monster High (Signature)', year: '2016', gen: 'G2' },
        { id: '2016-g2-wtmh-ari', name: 'Ari Hauntington (debiut postaci)', series: 'G2 – Welcome to Monster High (Signature)', year: '2016', gen: 'G2' },
        { id: '2016-g2-wtmh-moanica', name: 'Moanica D\'Kay (debiut postaci)', series: 'G2 – Welcome to Monster High (Signature)', year: '2016', gen: 'G2' },
        { id: '2016-g2-dtfa-frankie', name: 'Frankie Stein', series: 'G2 – Dance the Fright Away', year: '2016', gen: 'G2' },
        { id: '2016-g2-dtfa-draculaura', name: 'Draculaura', series: 'G2 – Dance the Fright Away', year: '2016', gen: 'G2' },
        { id: '2016-g2-dtfa-clawdeen', name: 'Clawdeen Wolf', series: 'G2 – Dance the Fright Away', year: '2016', gen: 'G2' },
        { id: '2016-g2-dtfa-cleo', name: 'Cleo de Nile', series: 'G2 – Dance the Fright Away', year: '2016', gen: 'G2' },
        { id: '2016-g2-dtfa-lagoona', name: 'Lagoona Blue', series: 'G2 – Dance the Fright Away', year: '2016', gen: 'G2' },
        { id: '2016-g2-dtfa-ari', name: 'Ari Hauntington', series: 'G2 – Dance the Fright Away', year: '2016', gen: 'G2' },
        { id: '2016-g2-dtfa-moanica', name: 'Moanica D\'Kay', series: 'G2 – Dance the Fright Away', year: '2016', gen: 'G2' },
        { id: '2016-g2-ghoul-mobile', name: 'Draculaura (Ghoul Mobile)', series: 'G2 – Welcome to Monster High (Zestawy)', year: '2016', gen: 'G2' },
        { id: '2016-g2-singing-ari', name: 'Ari Hauntington (Singing Popstar)', series: 'G2 – Welcome to Monster High (Zestawy)', year: '2016', gen: 'G2' },
        { id: '2016-g2-photobooth', name: 'Frankie Stein i Draculaura (Photo Booth)', series: 'G2 – Welcome to Monster High (Zestawy)', year: '2016', gen: 'G2' },
        { id: '2016-g2-rivals', name: 'Draculaura i Moanica D\'Kay (Monstrous Rivals)', series: 'G2 – Welcome to Monster High (Dwupaki)', year: '2016', gen: 'G2' },
        { id: '2016-g2-budget-fa', name: 'Frightful Adventures / Budget (6 lalek)', series: 'G2 – Welcome to Monster High (Budżetowe)', year: '2016', gen: 'G2' },
        { id: '2016-g2-sw-draculaura', name: 'Draculaura', series: 'G2 – Shriekwrecked – Nautical Ghouls', year: '2016', gen: 'G2' },
        { id: '2016-g2-sw-lagoona', name: 'Lagoona Blue', series: 'G2 – Shriekwrecked – Nautical Ghouls', year: '2016', gen: 'G2' },
        { id: '2016-g2-sw-rochelle', name: 'Rochelle Goyle', series: 'G2 – Shriekwrecked – Nautical Ghouls', year: '2016', gen: 'G2' },
        { id: '2016-g2-sw-dayna', name: 'Dayna Treasura Jones (debiut postaci)', series: 'G2 – Shriekwrecked – Nautical Ghouls', year: '2016', gen: 'G2' },
        { id: '2016-g2-sw-mates', name: 'Shriek Mates (Budżetowe)', series: 'G2 – Shriekwrecked', year: '2016', gen: 'G2' },
        { id: '2016-g2-sw-gooliope', name: 'Gooliope Jellington (piratka – ok. 43 cm)', series: 'G2 – Shriekwrecked', year: '2016', gen: 'G2' },
        { id: '2016-g2-mf-frankie-alivia', name: 'Frankie Stein i Alivia Stein (dwupak)', series: 'G2 – Monster Family', year: '2016', gen: 'G2' },
        { id: '2016-g2-mf-drac-fangelica', name: 'Draculaura i Fangelica (dwupak)', series: 'G2 – Monster Family', year: '2016', gen: 'G2' },
        { id: '2016-g2-mf-clawdeen-pawla', name: 'Clawdeen Wolf i Pawla Wolf (dwupak)', series: 'G2 – Monster Family', year: '2016', gen: 'G2' },
        { id: '2016-g2-mf-lagoona-kelpie', name: 'Lagoona Blue i Kelpie Blue (dwupak)', series: 'G2 – Monster Family', year: '2016', gen: 'G2' },
        { id: '2016-g2-mf-cleo-lux', name: 'Cleo de Nile i Lux de Nile (dwupak)', series: 'G2 – Monster Family', year: '2016', gen: 'G2' },
        { id: '2016-g2-mf-small', name: 'Barker Wolf, Weredith Wolf, Ebbie Blue, Sandy de Nile', series: 'G2 – Monster Family', year: '2016', gen: 'G2' },
        { id: '2017-g2-el-frankie', name: 'Frankie Stein (Hair-Raising)', series: 'G2 – Electrified – High Voltage', year: '2017', gen: 'G2' },
        { id: '2017-g2-el-draculaura', name: 'Draculaura', series: 'G2 – Electrified – High Voltage', year: '2017', gen: 'G2' },
        { id: '2017-g2-el-clawdeen', name: 'Clawdeen Wolf', series: 'G2 – Electrified – High Voltage', year: '2017', gen: 'G2' },
        { id: '2017-g2-el-cleo', name: 'Cleo de Nile', series: 'G2 – Electrified – High Voltage', year: '2017', gen: 'G2' },
        { id: '2017-g2-el-ari', name: 'Ari Hauntington', series: 'G2 – Electrified – High Voltage', year: '2017', gen: 'G2' },
        { id: '2017-g2-el-twyla', name: 'Twyla', series: 'G2 – Electrified – High Voltage', year: '2017', gen: 'G2' },
        { id: '2017-g2-el-venus', name: 'Venus McFlytrap', series: 'G2 – Electrified – High Voltage', year: '2017', gen: 'G2' },
        { id: '2017-g2-el-silvi', name: 'Silvi Timberwolf (debiut postaci)', series: 'G2 – Electrified – High Voltage', year: '2017', gen: 'G2' },
        { id: '2017-g2-el-hair', name: 'Monstrous Hair Ghouls', series: 'G2 – Electrified', year: '2017', gen: 'G2' },
        { id: '2017-g2-el-supercharged', name: 'Supercharged Ghouls (budżetowe)', series: 'G2 – Electrified', year: '2017', gen: 'G2' },
        { id: '2017-g2-gg-treesa', name: 'Treesa Thornwillow (debiut postaci)', series: 'G2 – Garden Ghouls', year: '2017', gen: 'G2' },
        { id: '2017-g2-gg-cleo', name: 'Cleo de Nile', series: 'G2 – Garden Ghouls – Wings', year: '2017', gen: 'G2' },
        { id: '2017-g2-gg-lagoona', name: 'Lagoona Blue', series: 'G2 – Garden Ghouls – Wings', year: '2017', gen: 'G2' },
        { id: '2017-g2-gg-draculaura', name: 'Draculaura', series: 'G2 – Garden Ghouls – Wings', year: '2017', gen: 'G2' },
        { id: '2017-g2-gg-toralei', name: 'Toralei Stripe', series: 'G2 – Garden Ghouls – Wings', year: '2017', gen: 'G2' },
        { id: '2017-g2-gg-critters', name: 'Winged Critters: Twyla, Lumina, Beetrice, Dragonfly', series: 'G2 – Garden Ghouls', year: '2017', gen: 'G2' },
        { id: '2017-g2-hdyb-fdos', name: 'First Day of School (7 lalek)', series: 'G2 – How Do You Boo?', year: '2017', gen: 'G2' },
        { id: '2017-g2-hdyb-gs', name: 'Ghoul Spirit (4 lalki)', series: 'G2 – How Do You Boo?', year: '2017', gen: 'G2' },
        { id: '2017-g2-hdyb-party', name: 'Party Ghouls (Abbey, Rochelle, Venus)', series: 'G2 – How Do You Boo?', year: '2017', gen: 'G2' },
        { id: '2017-g2-hdyb-ballerina', name: 'Ballerina Ghouls (4 lalki)', series: 'G2 – How Do You Boo?', year: '2017', gen: 'G2' },
        { id: '2017-g2-hdyb-beach', name: 'Swimsuit / Beach (4 lalki)', series: 'G2 – How Do You Boo?', year: '2017', gen: 'G2' },
        { id: '2017-g2-hdyb-acc', name: 'Gore-geous Accessories (Frankie, Draculaura, Cleo)', series: 'G2 – How Do You Boo?', year: '2017', gen: 'G2' },
        { id: '2017-g2-hdyb-hair', name: 'Boo-tiful Hair / Styling (Frankie, Draculaura, Clawdeen)', series: 'G2 – How Do You Boo?', year: '2017', gen: 'G2' },
        { id: '2017-g2-ghostbusters-frankie', name: 'Booriginal / Ghostbusters Frankie Stein', series: 'G2 – Zestawy specjalne (2017)', year: '2017', gen: 'G2' },
        { id: '2017-g2-sdcc-cleo-ghoulia', name: 'Cleo de Nile i Ghoulia Yelps (dwupak SDCC 2017)', series: 'G2 – Zestawy specjalne (2017)', year: '2017', gen: 'G2' },
        { id: '2017-g2-loves-not-dead', name: 'Deuce Gorgon i Cleo de Nile (Love\'s Not Dead)', series: 'G2 – Zestawy specjalne (2017)', year: '2017', gen: 'G2' },
        { id: '2017-g2-playsets', name: 'Zestawy mebelków G2 (Snack Shack, Bubbling Spa, sypialnia Cleo)', series: 'G2 – Zestawy mebelków (2017)', year: '2017', gen: 'G2' },
        { id: '2018-g2-minis', name: 'Monster Minis', series: 'G2 – Adventures of the Ghoul Squad (2018)', year: '2018', gen: 'G2' },
        { id: '2018-g2-drac-cart', name: 'Draculaura z wózkiem / Skulltimate Science Class', series: 'G2 – Adventures of the Ghoul Squad (2018)', year: '2018', gen: 'G2' },
        { id: '2018-g2-frankie-lab', name: 'Frankie Stein w laboratorium', series: 'G2 – Adventures of the Ghoul Squad (2018)', year: '2018', gen: 'G2' },
        { id: '2018-g2-clawdeen-room', name: 'Clawdeen Wolf w sypialni', series: 'G2 – Adventures of the Ghoul Squad (2018)', year: '2018', gen: 'G2' },
        { id: '2018-g2-budget-last', name: 'Ostatnie lalki budżetowe (2018 – painted-on tops)', series: 'G2 – Wygaszenie Generacji 2 (2018)', year: '2018', gen: 'G2' },
        { id: '2018-g2-sdcc-draculaura', name: 'Draculaura (SDCC 2018)', series: 'San Diego Comic-Con (SDCC) Exclusive 2018', year: '2018', gen: 'G2' },

        // ROK 2025 — G3
        { id: '2025-g3-core-nefera', name: 'Nefera de Nile', series: 'G3 – Core – Nowe postacie (Fala 2025)', year: '2025', gen: 'G3' },
        { id: '2025-g3-core-skelita', name: 'Skelita Calaveras (wersja podstawowa G3)', series: 'G3 – Core – Nowe postacie (Fala 2025)', year: '2025', gen: 'G3' },
        { id: '2025-g3-ssb-draculaura', name: 'Draculaura', series: 'G3 – Scary Sweet Birthday (Urodzinowa seria)', year: '2025', gen: 'G3' },
        { id: '2025-g3-ssb-frankie', name: 'Frankie Stein', series: 'G3 – Scary Sweet Birthday (Urodzinowa seria)', year: '2025', gen: 'G3' },
        { id: '2025-g3-ssb-cleo', name: 'Cleo de Nile', series: 'G3 – Scary Sweet Birthday (Urodzinowa seria)', year: '2025', gen: 'G3' },
        { id: '2025-g3-ssb-cupid', name: 'Cupid Asteria (debiut C.A. Cupid w G3)', series: 'G3 – Scary Sweet Birthday (Urodzinowa seria)', year: '2025', gen: 'G3' },
        { id: '2025-g3-ssb-clawdeen-cake', name: 'Clawdeen Wolf (Cake Decorating Playset)', series: 'G3 – Scary Sweet Birthday (Zestaw z kuchnią / tortem)', year: '2025', gen: 'G3' },
        { id: '2025-g3-ss6-frankie', name: 'Frankie Stein', series: 'G3 – Skulltimate Secrets – Seria 6: Hauntlywood Mysteries', year: '2025', gen: 'G3' },
        { id: '2025-g3-ss6-clawdeen', name: 'Clawdeen Wolf', series: 'G3 – Skulltimate Secrets – Seria 6: Hauntlywood Mysteries', year: '2025', gen: 'G3' },
        { id: '2025-g3-ss6-catty', name: 'Catty Noir', series: 'G3 – Skulltimate Secrets – Seria 6: Hauntlywood Mysteries', year: '2025', gen: 'G3' },
        { id: '2025-g3-ss7-draculaura', name: 'Draculaura', series: 'G3 – Skulltimate Secrets – Seria 7: Destination: Gore-geous Oasis', year: '2025', gen: 'G3' },
        { id: '2025-g3-ss7-lagoona', name: 'Lagoona Blue', series: 'G3 – Skulltimate Secrets – Seria 7: Destination: Gore-geous Oasis', year: '2025', gen: 'G3' },
        { id: '2025-g3-ss7-jinafire', name: 'Jinafire Long', series: 'G3 – Skulltimate Secrets – Seria 7: Destination: Gore-geous Oasis', year: '2025', gen: 'G3' },
        { id: '2025-g3-fb2-abbey', name: 'Abbey Bominable', series: 'G3 – Fearbook – Fala 2 (Szkolne kluby)', year: '2025', gen: 'G3' },
        { id: '2025-g3-fb2-venus', name: 'Venus McFlytrap', series: 'G3 – Fearbook – Fala 2 (Szkolne kluby)', year: '2025', gen: 'G3' },
        { id: '2025-g3-sss1-draculaura', name: 'Draculaura', series: 'G3 – Self-Scare Secrets – Fala 1 (Domowe spa i relaks)', year: '2025', gen: 'G3' },
        { id: '2025-g3-sss1-cleo', name: 'Cleo de Nile', series: 'G3 – Self-Scare Secrets – Fala 1 (Domowe spa i relaks)', year: '2025', gen: 'G3' },
        { id: '2025-g3-sss1-venus', name: 'Venus McFlytrap', series: 'G3 – Self-Scare Secrets – Fala 1 (Domowe spa i relaks)', year: '2025', gen: 'G3' },
        { id: '2025-g3-bs2', name: 'Seria 2: Scare-mester Style (Frankie, Draculaura, Clawdeen, Toralei)', series: 'G3 – Buried Secrets', year: '2025', gen: 'G3' },
        { id: '2025-g3-bs3', name: 'Seria 3: Haunted Dance (Clawdeen, Lagoona, Cleo, Twyla)', series: 'G3 – Buried Secrets', year: '2025', gen: 'G3' },
        { id: '2025-g3-bs4', name: 'Seria 4: Courtside Fang-Out (Frankie, Clawdeen, Toralei, Ghoulia, Cleo)', series: 'G3 – Buried Secrets', year: '2025', gen: 'G3' },
        { id: '2025-g3-aga-duo', name: 'After Ghoul Activities (Dwupak): Clawdeen Wolf i Lagoona Blue', series: 'G3 – Zestawy specjalne i pojazdy (2025)', year: '2025', gen: 'G3' },
        { id: '2025-g3-scooter', name: 'Vamptastic Scooter: Draculaura ze skuterem', series: 'G3 – Zestawy specjalne i pojazdy (2025)', year: '2025', gen: 'G3' },
        { id: '2025-g3-pet-frankie', name: 'Make-A-Monster Pet: Frankie Stein (zestaw ze zwierzakami)', series: 'G3 – Zestawy specjalne i pojazdy (2025)', year: '2025', gen: 'G3' },
        { id: '2025-g3-dayout-lagoona', name: 'Day Out (uzupełnienie): Lagoona Blue', series: 'G3 – Zestawy specjalne i pojazdy (2025)', year: '2025', gen: 'G3' },

        // ROK 2026 — G3
        { id: '2026-g3-cr2-draculaura', name: 'Draculaura', series: 'G3 – Core Refresh 2 (Drugie odświeżenie)', year: '2026', gen: 'G3' },
        { id: '2026-g3-cr2-frankie', name: 'Frankie Stein', series: 'G3 – Core Refresh 2 (Drugie odświeżenie)', year: '2026', gen: 'G3' },
        { id: '2026-g3-cr2-clawdeen', name: 'Clawdeen Wolf', series: 'G3 – Core Refresh 2 (Drugie odświeżenie)', year: '2026', gen: 'G3' },
        { id: '2026-g3-cr2-cleo', name: 'Cleo de Nile', series: 'G3 – Core Refresh 2 (Drugie odświeżenie)', year: '2026', gen: 'G3' },
        { id: '2026-g3-cr2-lagoona', name: 'Lagoona Blue', series: 'G3 – Core Refresh 2 (Drugie odświeżenie)', year: '2026', gen: 'G3' },
        { id: '2026-g3-core-robecca', name: 'Robecca Steam (debiut w Generacji 3)', series: 'G3 – Core – Nowe postacie (Fala 2026)', year: '2026', gen: 'G3' },
        { id: '2026-g3-core-twyla', name: 'Twyla (wersja podstawowa Core)', series: 'G3 – Core – Nowe postacie (Fala 2026)', year: '2026', gen: 'G3' },
        { id: '2026-g3-mm-layla', name: 'Layla Stone', series: 'G3 – Moonspell Magic (Podseria magiczna)', year: '2026', gen: 'G3' },
        { id: '2026-g3-mm-rae', name: 'Rae Lumina', series: 'G3 – Moonspell Magic (Podseria magiczna)', year: '2026', gen: 'G3' },
        { id: '2026-g3-mm-willow', name: 'Willow Thorne', series: 'G3 – Moonspell Magic (Podseria magiczna)', year: '2026', gen: 'G3' },
        { id: '2026-g3-ss8-clawdeen', name: 'Clawdeen Wolf', series: 'G3 – Skulltimate Secrets – Seria 8: Destination: Cabin Slay-cation', year: '2026', gen: 'G3' },
        { id: '2026-g3-ss8-cupid', name: 'Cupid Asteria', series: 'G3 – Skulltimate Secrets – Seria 8: Destination: Cabin Slay-cation', year: '2026', gen: 'G3' },
        { id: '2026-g3-uss-draculaura', name: 'Draculaura (Duży zestaw z szafą)', series: 'G3 – Ultimate Skulltimate Secrets', year: '2026', gen: 'G3' },
        { id: '2026-g3-fb3-draculaura', name: 'Draculaura', series: 'G3 – Fearbook – Fala 3', year: '2026', gen: 'G3' },
        { id: '2026-g3-fb3-lagoona', name: 'Lagoona Blue', series: 'G3 – Fearbook – Fala 3', year: '2026', gen: 'G3' },
        { id: '2026-g3-fb3-ghoulia', name: 'Ghoulia Yelps', series: 'G3 – Fearbook – Fala 3', year: '2026', gen: 'G3' },
        { id: '2026-g3-sss2-frankie', name: 'Frankie Stein', series: 'G3 – Self-Scare Secrets – Fala 2', year: '2026', gen: 'G3' },
        { id: '2026-g3-sss2-spectra', name: 'Spectra Vondergeist', series: 'G3 – Self-Scare Secrets – Fala 2', year: '2026', gen: 'G3' },
        { id: '2026-g3-sss2-cleo', name: 'Cleo de Nile', series: 'G3 – Self-Scare Secrets – Fala 2', year: '2026', gen: 'G3' },
        { id: '2026-g3-cf-frankie', name: 'Frankie Stein', series: 'G3 – Carnival Frights (Wesołe miasteczko)', year: '2026', gen: 'G3' },
        { id: '2026-g3-cf-draculaura', name: 'Draculaura', series: 'G3 – Carnival Frights (Wesołe miasteczko)', year: '2026', gen: 'G3' },
        { id: '2026-g3-cf-lagoona', name: 'Lagoona Blue', series: 'G3 – Carnival Frights (Wesołe miasteczko)', year: '2026', gen: 'G3' },
        { id: '2026-g3-cf-elissabat', name: 'Elissabat (powrót postaci w G3)', series: 'G3 – Carnival Frights (Wesołe miasteczko)', year: '2026', gen: 'G3' },
        { id: '2026-g3-cc-draculaura', name: 'Draculaura', series: 'G3 – Claws & Charms', year: '2026', gen: 'G3' },
        { id: '2026-g3-cc-clawdeen', name: 'Clawdeen Wolf', series: 'G3 – Claws & Charms', year: '2026', gen: 'G3' },
        { id: '2026-g3-bs5', name: 'Seria 5: Concert Lurks (Draculaura, Cleo, Spectra, Twyla)', series: 'G3 – Buried Secrets (2026)', year: '2026', gen: 'G3' },
        { id: '2026-g3-bs6', name: 'Seria 6: Spooky Pool Party (Draculaura, Clawdeen, Lagoona, Venus)', series: 'G3 – Buried Secrets (2026)', year: '2026', gen: 'G3' },
        { id: '2026-g3-gs-3pack', name: 'Ghoul Spirit (3-pak kibiców): Draculaura, Clawdeen Wolf, Frankie Stein', series: 'G3 – Zestawy specjalne i wielopaki (2026)', year: '2026', gen: 'G3' },
        { id: '2026-g3-monsteristas-2', name: 'Monsteristas – Fala 2 (Budżetowe): Draculaura, Clawdeen, Cleo, Frankie', series: 'G3 – Zestawy specjalne i wielopaki (2026)', year: '2026', gen: 'G3' },
        { id: '2026-g3-scaredo-salon', name: 'Scare-Do Salon: Clawdeen Wolf (zestaw z salonem fryzjerskim)', series: 'G3 – Zestawy specjalne i wielopaki (2026)', year: '2026', gen: 'G3' },
        { id: '2026-g3-potion-reveal', name: 'Potion Reveal Playset: Draculaura (zestaw z kociołkiem)', series: 'G3 – Zestawy specjalne i wielopaki (2026)', year: '2026', gen: 'G3' },

        // 1. SERIA SKULLECTOR (2020–2026) — Collector
        { id: 'skul-2020-pennywise', name: 'Pennywise (To / It)', series: 'SKULLECTOR', year: '2020', gen: 'Collector' },
        { id: 'skul-2020-grady', name: 'Bliźniaczki Grady (dwupak z Lśnienia)', series: 'SKULLECTOR', year: '2020', gen: 'Collector' },
        { id: 'skul-2021-beetlejuice', name: 'Beetlejuice i Lydia Deetz (dwupak z Soku z żuka)', series: 'SKULLECTOR', year: '2021', gen: 'Collector' },
        { id: 'skul-2021-greta', name: 'Greta Gremlin (Gremliny 2)', series: 'SKULLECTOR', year: '2021', gen: 'Collector' },
        { id: 'skul-2022-dracula', name: 'Dracula (klasyczny film Dracula z 1931 r.)', series: 'SKULLECTOR', year: '2022', gen: 'Collector' },
        { id: 'skul-2022-frankenstein', name: 'Frankenstein i Narzeczona Frankensteina (dwupak Bride of Frankenstein)', series: 'SKULLECTOR', year: '2022', gen: 'Collector' },
        { id: 'skul-2023-elvira', name: 'Elvira, Mistress of the Dark (pierwsze wydanie)', series: 'SKULLECTOR', year: '2023', gen: 'Collector' },
        { id: 'skul-2023-chucky-tiffany', name: 'Chucky i Tiffany (dwupak z Narzeczonej laleczki Chucky)', series: 'SKULLECTOR', year: '2023', gen: 'Collector' },
        { id: 'skul-2023-annabelle', name: 'Annabelle (Obecność / Annabelle)', series: 'SKULLECTOR', year: '2023', gen: 'Collector' },
        { id: 'skul-2023-jack-sally', name: 'Jack Skellington i Sally (dwupak z Miasteczka Halloween)', series: 'SKULLECTOR', year: '2023', gen: 'Collector' },
        { id: 'skul-2024-lagoon-creature', name: 'Potwór z Czarnej Laguny (Creature from the Black Lagoon)', series: 'SKULLECTOR', year: '2024', gen: 'Collector' },
        { id: 'skul-2024-addams', name: 'Morticia i Gomez Addams (dwupak Rodzina Addamsów)', series: 'SKULLECTOR', year: '2024', gen: 'Collector' },
        { id: 'skul-2024-young-hee', name: 'Young-Hee (lalka z serialu Squid Game)', series: 'SKULLECTOR', year: '2024', gen: 'Collector' },
        { id: 'skul-2024-hocus-pocus', name: 'Hocus Pocus (3-pak sióstr Sanderson: Winifred, Sarah, Mary)', series: 'SKULLECTOR', year: '2024', gen: 'Collector' },
        { id: 'skul-2025-wedding-beetlejuice', name: 'Beetlejuice i Lydia Deetz (dwupak ślubny Wedding Beetlejuice)', series: 'SKULLECTOR', year: '2025', gen: 'Collector' },
        { id: 'skul-2025-david', name: 'David (Straceni chłopcy / The Lost Boys)', series: 'SKULLECTOR', year: '2025', gen: 'Collector' },
        { id: 'skul-2025-m3gan', name: 'M3GAN', series: 'SKULLECTOR', year: '2025', gen: 'Collector' },
        { id: 'skul-2025-elvira-pride', name: 'Elvira (edycja Pride / reedycja specjalna)', series: 'SKULLECTOR', year: '2025', gen: 'Collector' },
        { id: 'skul-2025-edward', name: 'Edward Nożycoręki (Edward Scissorhands)', series: 'SKULLECTOR', year: '2025', gen: 'Collector' },
        { id: 'skul-2025-winter', name: 'Biancai / Bliźniaczki lub Krampus (edycja zimowa 2025)', series: 'SKULLECTOR', year: '2025', gen: 'Collector' },
        { id: 'skul-2026-coraline', name: 'Coraline (Koralina)', series: 'SKULLECTOR', year: '2026', gen: 'Collector' },
        { id: 'skul-2026-emily-victor', name: 'Emily i Victor (dwupak z Gnijącej Panny Młodej / Corpse Bride)', series: 'SKULLECTOR', year: '2026', gen: 'Collector' },
        { id: 'skul-2026-xenomorph', name: 'Xenomorph (Obcy) / lub kolejne wydania końcówki roku', series: 'SKULLECTOR', year: '2026', gen: 'Collector' },

        // 2. LINIE WEDNESDAY I INNE WSPÓŁPRACE POPKULTUROWE
        { id: 'wed-2024-uniform', name: 'Wednesday Addams (mundurek szkolny Nevermore)', series: 'Wednesday / Współprace popkulturowe', year: '2024', gen: 'Collector' },
        { id: 'wed-2024-raven', name: 'Wednesday Addams (czarna suknia balowa Rave\'N Dance)', series: 'Wednesday / Współprace popkulturowe', year: '2024', gen: 'Collector' },
        { id: 'wed-2024-enid', name: 'Enid Sinclair (kolorowy sweter i beret)', series: 'Wednesday / Współprace popkulturowe', year: '2024', gen: 'Collector' },
        { id: 'wed-2024-fashion-pack', name: 'Zestaw ubrań dla Wednesday (czarna bluza i spódnica z wiolonczelą)', series: 'Wednesday / Współprace popkulturowe', year: '2024', gen: 'Collector' },
        { id: 'wed-2025-bianca', name: 'Bianca Barclay (edycja specjalna)', series: 'Wednesday / Współprace popkulturowe', year: '2025', gen: 'Collector' },
        { id: 'wed-2025-enid-wed', name: 'Enid i Wednesday (zestawy uzupełniające)', series: 'Wednesday / Współprace popkulturowe', year: '2025', gen: 'Collector' },
        { id: 'wed-2026-morticia-wed', name: 'Morticia i Wednesday (zestaw specjalny z 2. sezonu serialu)', series: 'Wednesday / Współprace popkulturowe', year: '2026', gen: 'Collector' },

        // 3. BOO-RIGINAL CREEPRODUCTION (Wierne reedycje G1)
        { id: 'creepro-2022-f1-frankie', name: 'Frankie Stein (wersja podstawowa 2010)', series: 'Boo-riginal Creeproduction – Fala 1', year: '2022', gen: 'G1' },
        { id: 'creepro-2022-f1-draculaura', name: 'Draculaura (wersja podstawowa 2010)', series: 'Boo-riginal Creeproduction – Fala 1', year: '2022', gen: 'G1' },
        { id: 'creepro-2022-f1-clawdeen', name: 'Clawdeen Wolf (wersja podstawowa 2010)', series: 'Boo-riginal Creeproduction – Fala 1', year: '2022', gen: 'G1' },
        { id: 'creepro-2022-f1-lagoona', name: 'Lagoona Blue (wersja podstawowa 2010)', series: 'Boo-riginal Creeproduction – Fala 1', year: '2022', gen: 'G1' },
        { id: 'creepro-2024-f2-cleo-deuce', name: 'Cleo de Nile i Deuce Gorgon (dwupak)', series: 'Boo-riginal Creeproduction – Fala 2', year: '2024', gen: 'G1' },
        { id: 'creepro-2024-f2-ghoulia', name: 'Ghoulia Yelps', series: 'Boo-riginal Creeproduction – Fala 2', year: '2024', gen: 'G1' },
        { id: 'creepro-2024-f2-spectra', name: 'Spectra Vondergeist', series: 'Boo-riginal Creeproduction – Fala 2', year: '2024', gen: 'G1' },
        { id: 'creepro-2024-f2-abbey', name: 'Abbey Bominable', series: 'Boo-riginal Creeproduction – Fala 2', year: '2024', gen: 'G1' },
        { id: 'creepro-2025-f3-toralei', name: 'Toralei Stripe', series: 'Boo-riginal Creeproduction – Fala 3', year: '2025', gen: 'G1' },
        { id: 'creepro-2025-f3-operetta', name: 'Operetta', series: 'Boo-riginal Creeproduction – Fala 3', year: '2025', gen: 'G1' },
        { id: 'creepro-2025-f3-twins', name: 'Purrsephone i Meowlody (dwupak)', series: 'Boo-riginal Creeproduction – Fala 3', year: '2025', gen: 'G1' },
        { id: 'creepro-2026-f4-rochelle', name: 'Rochelle Goyle', series: 'Boo-riginal Creeproduction – Fala 4', year: '2026', gen: 'G1' },
        { id: 'creepro-2026-f4-robecca', name: 'Robecca Steam', series: 'Boo-riginal Creeproduction – Fala 4', year: '2026', gen: 'G1' },
        { id: 'creepro-2026-f4-venus', name: 'Venus McFlytrap', series: 'Boo-riginal Creeproduction – Fala 4', year: '2026', gen: 'G1' },
        { id: 'creepro-2026-dotd-reissue', name: 'Dawn of the Dance – reedycja (Frankie, Clawdeen, Cleo, Draculaura)', series: 'Boo-riginal Creeproduction – Fala 4', year: '2026', gen: 'G1' },

        // 4. HAUNT COUTURE & MIDNIGHT RUNWAY
        { id: 'hc-2022-frankie', name: 'Frankie Stein', series: 'Haunt Couture', year: '2022', gen: 'Collector' },
        { id: 'hc-2022-clawdeen', name: 'Clawdeen Wolf', series: 'Haunt Couture', year: '2022', gen: 'Collector' },
        { id: 'hc-2022-draculaura', name: 'Draculaura', series: 'Haunt Couture', year: '2022', gen: 'Collector' },
        { id: 'hc-2022-cleo', name: 'Cleo de Nile', series: 'Haunt Couture', year: '2022', gen: 'Collector' },
        { id: 'hc-2022-lagoona', name: 'Lagoona Blue', series: 'Haunt Couture', year: '2022', gen: 'Collector' },
        { id: 'hc-2023-mr-frankie', name: 'Frankie Stein (z maską)', series: 'Haunt Couture: Midnight Runway', year: '2023', gen: 'Collector' },
        { id: 'hc-2023-mr-cleo', name: 'Cleo de Nile (z maską)', series: 'Haunt Couture: Midnight Runway', year: '2023', gen: 'Collector' },
        { id: 'hc-2023-mr-spectra', name: 'Spectra Vondergeist (z maską)', series: 'Haunt Couture: Midnight Runway', year: '2023', gen: 'Collector' },

        // 5. HOWLIDAY
        { id: 'howl-2022-draculaura', name: 'Draculaura (zimowa / świąteczna)', series: 'HOWLIDAY', year: '2022', gen: 'Collector' },
        { id: 'howl-2023-cleo-deuce', name: 'Cleo de Nile i Deuce Gorgon (dwupak walentynkowy)', series: 'HOWLIDAY', year: '2023', gen: 'Collector' },
        { id: 'howl-2023-clawdeen', name: 'Clawdeen Wolf (zimowa / świąteczna)', series: 'HOWLIDAY', year: '2023', gen: 'Collector' },
        { id: 'howl-2023-skelita', name: 'Skelita Calaveras (Día de Muertos 2023)', series: 'HOWLIDAY', year: '2023', gen: 'Collector' },
        { id: 'howl-2024-skelita', name: 'Skelita Calaveras (Día de Muertos 2024)', series: 'HOWLIDAY', year: '2024', gen: 'Collector' },
        { id: 'howl-2024-drac-clawd', name: 'Draculaura i Clawd Wolf (dwupak walentynkowy)', series: 'HOWLIDAY', year: '2024', gen: 'Collector' },
        { id: 'howl-2025-skelita', name: 'Skelita Calaveras (Día de Muertos 2025)', series: 'HOWLIDAY', year: '2025', gen: 'Collector' },
        { id: 'howl-2025-catty', name: 'Catty Noir (edycja specjalna zimowa)', series: 'HOWLIDAY', year: '2025', gen: 'Collector' },
        { id: 'howl-2026-skelita', name: 'Skelita Calaveras (Día de Muertos 2026)', series: 'HOWLIDAY', year: '2026', gen: 'Collector' },

        // 6. FANG CLUB, FANG VOTE & SDCC
        { id: 'fv-2023-rochelle', name: 'Rochelle Goyle', series: 'Fang Vote', year: '2023', gen: 'Collector' },
        { id: 'fv-2024-jinafire', name: 'Jinafire Long', series: 'Fang Vote', year: '2024', gen: 'Collector' },
        { id: 'fv-2025-catty', name: 'Catty Noir', series: 'Fang Vote', year: '2025', gen: 'Collector' },
        { id: 'fv-2026-abbey', name: 'Abbey Bominable', series: 'Fang Vote', year: '2026', gen: 'Collector' },
        { id: 'fc-2023-ghoulia', name: 'Ghoulia Yelps', series: 'Fang Club Exclusives', year: '2023', gen: 'Collector' },
        { id: 'fc-2024-operetta', name: 'Operetta (Outta Tombs)', series: 'Fang Club Exclusives', year: '2024', gen: 'Collector' },
        { id: 'fc-2025-venus', name: 'Venus McFlytrap', series: 'Fang Club Exclusives', year: '2025', gen: 'Collector' },
        { id: 'fc-2026-elissabat-toralei', name: 'Elissabat / Toralei', series: 'Fang Club Exclusives', year: '2026', gen: 'Collector' },
        { id: 'sdcc-2022-frankie', name: 'Voltageous Frankie Stein (czarno-biała z czerwonymi akcentami)', series: 'SDCC Exclusives', year: '2022', gen: 'Collector' },
        { id: 'sdcc-2023-draculaura', name: 'Freak Du Chic Draculaura', series: 'SDCC Exclusives', year: '2023', gen: 'Collector' },
        { id: 'sdcc-2024-ghoulia', name: 'Deadfast Ghoulia Yelps', series: 'SDCC Exclusives', year: '2024', gen: 'Collector' },
        { id: 'sdcc-2025-twyla', name: 'Sweet Screams Twyla', series: 'SDCC Exclusives', year: '2025', gen: 'Collector' },
        { id: 'sdcc-2026-anniversary', name: 'Zestaw specjalny SDCC (edycja rocznicowa)', series: 'SDCC Exclusives', year: '2026', gen: 'Collector' },

        // 7. INNE EDYCJE SPECJALNE I DESIGNERSKIE
        { id: 'spec-2023-vh-draculaura', name: 'Vampire Heart Draculaura (Amazon)', series: 'Edycje specjalne i designerskie', year: '2023', gen: 'Collector' },
        { id: 'spec-2023-sis-frankie', name: 'Stitched in Style Frankie Stein (Amazon)', series: 'Edycje specjalne i designerskie', year: '2023', gen: 'Collector' },
        { id: 'spec-2023-offwhite', name: 'Off-White x Monster High (Electra Melody, Harmonie Ghoul, Raven Rhapsody, Symphanee Midnight)', series: 'Off-White x Monster High', year: '2023', gen: 'Collector' },
        { id: 'spec-2024-lenore', name: 'Lenore Loomington (duch ogrodu)', series: 'Edycje specjalne i designerskie', year: '2024', gen: 'Collector' },
        { id: 'spec-2024-rupaul', name: 'RuPaul jako Dragon Queen', series: 'Edycje specjalne i designerskie', year: '2024', gen: 'Collector' },
        { id: 'spec-2024-harris-reed', name: 'Harris Reed x Monster High – Witch Weaver', series: 'Edycje specjalne i designerskie', year: '2024', gen: 'Collector' },
        { id: 'spec-2022-rd', name: 'Reel Drama (Frankie, Draculaura, Clawdeen, Lagoona, Cleo)', series: 'Reel Drama', year: '2022', gen: 'Collector' },
        { id: 'spec-2025-rd-reissue', name: 'Reel Drama – reedycja (Frankie, Draculaura, Clawdeen, Lagoona, Cleo)', series: 'Reel Drama', year: '2025', gen: 'Collector' },
        { id: 'spec-2025-scary-cool-zoma', name: 'Scary Cool / Zoma (Mattel Creations)', series: 'Edycje specjalne i designerskie', year: '2025', gen: 'Collector' }
    ]

export default function App() {
  const [tab, setTab] = useState("catalog");
  const [query, setQuery] = useState("");
  const [gen, setGen] = useState("all");
  const [year, setYear] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [collection, setCollection] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [customForm, setCustomForm] = useState({
    name: "",
    series: "",
    status: "wishlist",
    image: "",
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
  }, [collection]);

  const byCatalogId = useMemo(() => {
    const map = new Map();
    for (const item of collection) {
      if (item.catalogId) map.set(item.catalogId, item);
    }
    return map;
  }, [collection]);

  const years = useMemo(() => {
    return [...new Set(DEFAULT_CATALOG.map((d) => d.year))].sort();
  }, []);

  const filteredCatalog = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEFAULT_CATALOG.filter((doll) => {
      if (gen !== "all" && doll.gen !== gen) return false;
      if (year !== "all" && doll.year !== year) return false;
      if (!q) return true;
      return (
        doll.name.toLowerCase().includes(q) ||
        doll.series.toLowerCase().includes(q) ||
        doll.year.includes(q)
      );
    });
  }, [query, gen, year]);

  const filteredCollection = useMemo(() => {
    return collection.filter((item) =>
      statusFilter === "all" ? true : item.status === statusFilter
    );
  }, [collection, statusFilter]);

  function setCatalogStatus(doll, status) {
    setCollection((prev) => {
      const idx = prev.findIndex((x) => x.catalogId === doll.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], status };
        return next;
      }
      return [
        ...prev,
        {
          id: `${doll.id}-${Date.now()}`,
          catalogId: doll.id,
          name: doll.name,
          series: doll.series,
          year: doll.year,
          gen: doll.gen,
          image: FALLBACK_IMAGE,
          status,
        },
      ];
    });
  }

  function removeItem(id) {
    setCollection((prev) => prev.filter((x) => x.id !== id));
  }

  function addCustomDoll(e) {
    e.preventDefault();
    const name = customForm.name.trim();
    if (!name) return;

    setCollection((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        name,
        series: customForm.series.trim() || "Nieokreślona",
        status: customForm.status,
        image: customForm.image.trim() || FALLBACK_IMAGE,
      },
    ]);

    setCustomForm({ name: "", series: "", status: "wishlist", image: "" });
    setTab("collection");
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(collection, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dollector-kolekcja.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function importJson(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "[]"));
        if (Array.isArray(parsed)) setCollection(parsed);
      } catch {}
    };
    reader.readAsText(file);
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>DOLLECTOR</h1>

        <div style={styles.tabs}>
          <button style={tab === "catalog" ? styles.tabActive : styles.tab} onClick={() => setTab("catalog")}>
            Katalog lalek ({DEFAULT_CATALOG.length})
          </button>
          <button style={tab === "collection" ? styles.tabActive : styles.tab} onClick={() => setTab("collection")}>
            Moja kolekcja i życzenia ({collection.length})
          </button>
          <button style={tab === "add" ? styles.tabActive : styles.tab} onClick={() => setTab("add")}>
            Dodaj własną
          </button>
        </div>

        {tab === "catalog" && (
          <>
            <div style={styles.panel}>
              <div style={styles.toolbar}>
                <input
                  style={styles.input}
                  placeholder="Szukaj lalki, serii lub zwierzaka..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <select style={styles.select} value={gen} onChange={(e) => setGen(e.target.value)}>
                  <option value="all">Wszystkie linie</option>
                  <option value="G1">G1</option>
                  <option value="G2">G2</option>
                  <option value="G3">G3</option>
                  <option value="Collector">Collector</option>
                </select>
                <select style={styles.select} value={year} onChange={(e) => setYear(e.target.value)}>
                  <option value="all">Wszystkie lata</option>
                  {years.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
              <div style={styles.metaRow}>
                <span>Pokazano: {filteredCatalog.length}</span>
                <div style={styles.rowGap}>
                  <button style={styles.secondaryBtn} onClick={exportJson}>Eksportuj</button>
                  <label style={{ ...styles.secondaryBtn, cursor: "pointer" }}>
                    Importuj
                    <input type="file" accept="application/json" hidden onChange={importJson} />
                  </label>
                </div>
              </div>
            </div>

            <div style={styles.grid}>
              {filteredCatalog.map((doll) => {
                const saved = byCatalogId.get(doll.id);
                return (
                  <article key={doll.id} style={styles.card}>
                    <img
                      src={FALLBACK_IMAGE}
                      alt={doll.name}
                      style={styles.img}
                    />
                    <h3 style={styles.cardTitle}>{doll.name}</h3>
                    <p style={styles.series}>{doll.series}</p>
                    <div style={styles.badges}>
                      <span style={{ ...styles.badge, background: "#6a1b9a" }}>{doll.gen}</span>
                      <span style={{ ...styles.badge, background: "#3949ab" }}>{doll.year}</span>
                      <span
                        style={{
                          ...styles.badge,
                          background: saved?.status === "owned" ? "#2e7d32" : saved?.status === "wishlist" ? "#f57c00" : "#3a3a3a",
                        }}
                      >
                        {saved?.status === "owned" ? "W kolekcji" : saved?.status === "wishlist" ? "Lista życzeń" : "Brak"}
                      </span>
                    </div>
                    <div style={styles.actions}>
                      <button style={{ ...styles.btn, background: "#f57c00" }} onClick={() => setCatalogStatus(doll, "wishlist")}>
                        Lista życzeń
                      </button>
                      <button style={{ ...styles.btn, background: "#2e7d32" }} onClick={() => setCatalogStatus(doll, "owned")}>
                        W kolekcji
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}

        {tab === "collection" && (
          <>
            <div style={styles.panel}>
              <div style={styles.rowGap}>
                <button style={statusFilter === "all" ? styles.tabActive : styles.tab} onClick={() => setStatusFilter("all")}>
                  Wszystkie
                </button>
                <button style={statusFilter === "wishlist" ? styles.tabActive : styles.tab} onClick={() => setStatusFilter("wishlist")}>
                  Lista życzeń
                </button>
                <button style={statusFilter === "owned" ? styles.tabActive : styles.tab} onClick={() => setStatusFilter("owned")}>
                  W kolekcji
                </button>
              </div>
            </div>

            <div style={styles.grid}>
              {filteredCollection.map((item) => (
                <article key={item.id} style={styles.card}>
                  <img
                    src={item.image || FALLBACK_IMAGE}
                    alt={item.name}
                    style={styles.img}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                  <h3 style={styles.cardTitle}>{item.name}</h3>
                  <p style={styles.series}>{item.series}</p>
                  <div style={styles.badges}>
                    <span style={{ ...styles.badge, background: item.status === "owned" ? "#2e7d32" : "#f57c00" }}>
                      {item.status === "owned" ? "W kolekcji" : "Lista życzeń"}
                    </span>
                  </div>
                  <div style={styles.actions}>
                    <button style={{ ...styles.btn, background: "#d32f2f" }} onClick={() => removeItem(item.id)}>
                      Usuń
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {tab === "add" && (
          <form onSubmit={addCustomDoll} style={styles.panel}>
            <div style={styles.field}>
              <label style={styles.label}>Nazwa postaci</label>
              <input
                style={styles.input}
                value={customForm.name}
                onChange={(e) => setCustomForm((f) => ({ ...f, name: e.target.value }))}
                required
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Seria</label>
              <input
                style={styles.input}
                value={customForm.series}
                onChange={(e) => setCustomForm((f) => ({ ...f, series: e.target.value }))}
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Status</label>
              <select
                style={styles.select}
                value={customForm.status}
                onChange={(e) => setCustomForm((f) => ({ ...f, status: e.target.value }))}
              >
                <option value="wishlist">Chcę kupić (Lista życzeń)</option>
                <option value="owned">W kolekcji</option>
              </select>
            </div>
            <div style={styles.field}>
              <label style={styles.label}>URL zdjęcia (opcjonalnie)</label>
              <input
                style={styles.input}
                value={customForm.image}
                onChange={(e) => setCustomForm((f) => ({ ...f, image: e.target.value }))}
              />
            </div>
            <button type="submit" style={{ ...styles.btn, background: "#e91e63" }}>
              Dodaj lalkę
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#121212", color: "#fff", fontFamily: "Segoe UI, sans-serif", padding: 20 },
  container: { maxWidth: 960, margin: "0 auto" },
  title: { textAlign: "center", color: "#e91e63", margin: "0 0 18px" },
  tabs: { display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 20 },
  tab: { background: "#2b2b2b", color: "#fff", border: "1px solid #444", borderRadius: 6, padding: "10px 18px", cursor: "pointer", fontWeight: 600 },
  tabActive: { background: "#e91e63", color: "#fff", border: "1px solid #e91e63", borderRadius: 6, padding: "10px 18px", cursor: "pointer", fontWeight: 600 },
  panel: { background: "#1e1e1e", border: "1px solid #333", borderRadius: 10, padding: 18, marginBottom: 20 },
  toolbar: { display: "flex", gap: 10, flexWrap: "wrap" },
  input: { flex: 1, minWidth: 200, background: "#2b2b2b", color: "#fff", border: "1px solid #444", borderRadius: 6, padding: 10 },
  select: { background: "#2b2b2b", color: "#fff", border: "1px solid #444", borderRadius: 6, padding: 10 },
  metaRow: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginTop: 14, color: "#aaa", fontSize: 14 },
  rowGap: { display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" },
  secondaryBtn: { background: "#333", color: "#fff", border: "none", borderRadius: 6, padding: "8px 14px", cursor: "pointer", fontWeight: 600, fontSize: 13 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 18 },
  card: { background: "#1e1e1e", border: "1px solid #333", borderRadius: 10, padding: 14, display: "flex", flexDirection: "column" },
  img: { width: "100%", height: 150, objectFit: "cover", borderRadius: 6, marginBottom: 10, background: "#2b2b2b" },
  cardTitle: { margin: "0 0 6px", color: "#e91e63", fontSize: 16 },
  series: { margin: 0, color: "#aaa", fontSize: 13 },
  badges: { display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 },
  badge: { color: "#fff", borderRadius: 12, padding: "3px 8px", fontSize: 12, fontWeight: 700 },
  actions: { display: "flex", flexDirection: "column", gap: 8, marginTop: "auto", paddingTop: 12 },
  btn: { color: "#fff", border: "none", borderRadius: 6, padding: "9px 10px", cursor: "pointer", fontWeight: 700, fontSize: 13 },
  field: { marginBottom: 14 },
  label: { display: "block", marginBottom: 6, color: "#aaa", fontSize: 14 },
};
