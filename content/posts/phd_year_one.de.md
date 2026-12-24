---
date: 2026-12-19
title: "Mein erstes Jahr Promotion"
description: "Zwei Beiträge auf der NeurIPS, eine Top-10-Platzierung, ein SOTA-EEG-Pretraining-Korpus, fünf Studierende und die Menschen, die das möglich gemacht haben."
draft: false
author: "Justus Meyer zu Bexten"
tags: [Promotion, Maschinelles Lernen, Data Science, NeurIPS, EEG, Lehre, Persönliches]
keywords: [Justus Meyer zu Bexten, Promotion, NeurIPS 2026, EEG Foundation Models, EEG-Pretraining-Korpus, ScaDS.AI, MPI CBS]
---

Während ich das schreibe, sitze ich in einem Zug, auf den letzten Metern einer 35-stündigen Heimreise von der [NeurIPS](https://neurips.cc/Conferences/2026) in Sydney, und das erste Jahr meiner Promotion neigt sich dem Ende zu. Gemessen an der Konferenzteilnahme ist es wohl ganz gut gelaufen. Zeit also für einen kurzen Rückblick.

{{< figure src="/sydney_opera_house_2026.jpg" alt="Justus sitzt auf der Hafenmauer in Sydney, im Hintergrund das Opernhaus" caption="Sydney, mit dem Opernhaus auf der anderen Seite des Hafens." width="480" align="center" >}}

Einmal das Jahr, so kurz wie möglich:

- **[2 Beiträge auf der NeurIPS Sydney](#neurips-sydney)** ([Übersicht](/nips/))
- **[Top-10-Platzierung](#eeg-emg-challenge)** in einem internationalen [EEG/EMG-Wettbewerb](https://neural-interfaces26.github.io/)
- **[2 Beiträge auf kleineren Veranstaltungen](#abseits-der-neurips)**, bei [BIFOLD](https://www.bifold.berlin/) in Berlin und der [ELLIS Unit Manchester](https://www.ellismcr.org/)
- **Ein SOTA-[EEG-Pretraining-Korpus](#neurips-contributions)** ([🤗 Datensatz](https://huggingface.co/datasets/mpi-cbs-neurodslab/eeg-30k-pretraining-corpus)) an die Forschungsgemeinschaft weitergereicht
- **[5 Studierende](#studierende)**, die ich in Abschlussarbeiten, Seminaren oder anderen Projekten betreuen durfte

All das kam mit [vielen tollen Menschen](#danke) zustande, die ich auf dem Weg kennengelernt habe.

## NeurIPS Sydney

{{< video src="/germany_to_sydney_2026.mp4" poster="/germany_to_sydney_2026_poster.jpg" label="Justus läuft mit Gepäck durch das winterliche Deutschland und kommt im sonnigen Hafen von Sydney an" caption="Abreise in Deutschland, Ankunft in Sydney." width="360" >}}

Das Jahr habe ich auf der NeurIPS in Sydney abgeschlossen, mit [zwei angenommenen Beiträgen](/nips/) und einem SOTA-EEG-Pretraining-Korpus im Gepäck:

- **[From Clever Hans to Hypotheses: Interpreting EEG Foundational Transformers with LRP](/nips/lrp/)** ([arXiv](https://arxiv.org/abs/2605.11885), [Code](https://github.com/JustusMzB/interpreting_eeg_foundational_transformers_with_lrp), [🤗 Demo](https://justusmzb-labram-attnlrp-physiomi.static.hf.space/)). Mit attention-aware Layer-wise Relevance Propagation schauen wir in EEG Foundation Models hinein. Damit lassen sich einerseits „Clever Hans“-Abkürzungen aufdecken, etwa wenn ein Motor-Imagery-Modell auf Augenbewegungen statt auf motorische Aktivität setzt, und andererseits neue, biologisch plausible Hypothesen finden.
- **[Representational and Functional Robustness to Electrode Montages in EEG Foundation Models](/nips/montage/)** ([arXiv](https://arxiv.org/abs/2609.36288)), federführend war [Jakob Steglich](https://www.linkedin.com/in/jakob-steglich-9863493b5/). Wir haben uns gefragt, ob EEG Foundation Models wirklich stabil bleiben, wenn sich die Elektrodenanordnung ändert. Wie sich zeigt, hängt das nicht nur vom Encoder ab, sondern genauso davon, wie die Embeddings aggregiert werden.
- Bonus: **[EEG 30K Pretraining Corpus](/nips/eeg30k/)** ([🤗 Datensatz](https://huggingface.co/datasets/mpi-cbs-neurodslab/eeg-30k-pretraining-corpus)): 30.788 Versuchspersonen, 30.767 Stunden, zusammengetragen aus 551 öffentlichen Datensätzen. Wer über Pretraining nachdenkt, aber keine Lust hat, die Daten selbst zusammenzusuchen: bitte sehr.
{#neurips-contributions}

Recht früh in meiner Promotion die Forschenden aus meinem Feld persönlich zu treffen, war eine außergewöhnlich gute Gelegenheit. Ich freue mich auf mögliche Kooperationen und darauf, zukünftige Artikel mit einer ganz neuen Schicht an Hintergrund zu lesen.

{{< figure src="/neurips_2026_poster_hall.jpg" alt="Justus auf einer Galerie über der vollen Posterhalle der NeurIPS" caption="Über der Posterhalle der NeurIPS 2026 in Sydney." width="480" align="center" >}}

Die NeurIPS war außerdem mein erster Kontakt mit dem Einreichungs- und Reviewprozess einer Konferenz mit maximalem Ansehen. Ich habe hartes, aber gutes Feedback erhalten. Der Prozess hat mir auch realistischere Erwartungen für die Zukunft mitgegeben. Wer aus dem Feld kommt, wird hier nicht überrascht sein: Sieht man die Einreichungen aus dem eigenen Umfeld neben den Postern auf der Konferenz, wird klar, dass die Qualität einer Arbeit durchaus mit dem Ausgang der Reviews zusammenhängt. Aber die große Zufallskomponente, vielleicht sogar Unzuverlässigkeit des Reviews, ist nicht zu übersehen. Das selbst zu beobachten, ist eindrucksstärker als nur die Erzählungen von KollegInnen...

Im Rahmen des Brain and Body Workshops fand auf der Konferenz auch die diesjährige [EEG/EMG Foundation Challenge](https://neural-interfaces26.github.io/) statt. Unser gemeinsames Team mit der [UCF](https://www.ucf.edu/) und [Mila](https://mila.quebec/en) hat dort den **6. Platz in Track 4** erreicht ([Leaderboard](https://neural-interfaces26.github.io/leaderboard.html)). Für eine Auszeichnung hat das nicht gereicht. Trotzdem war es eine wertvolle Erfahrung in internationaler, institutionsübergreifender Teamarbeit. Danke an [Abhilash](https://sowthewind-reapthewhirlwind.github.io/), [Mahta](https://mahtaao.github.io/bio/), Ghazal und Aljoscha für die Ideen, den Austausch und auch die schiere Arbeitszeit, die wir gemeinsam hineingesteckt haben.
{#eeg-emg-challenge}

## Abseits der NeurIPS

Frühere Versionen meiner Arbeiten konnte ich beim Workshop [AI to Accelerate Scientific Understanding](https://www.bifold.berlin/news-events/events/ai-to-accelerate-scientific-discovery) von [BIFOLD](https://www.bifold.berlin/) und der ELLIS Unit Berlin vorstellen. Dazu kam ein Beitrag auf der [Summer School on Machine Learning for Healthcare and Biology](https://www.ellismcr.org/summerschool) der [ELLIS Unit Manchester](https://www.ellismcr.org/). Beide bieten viel direkteres Feedback als eine große Konferenz. In Zukunft werde ich Veranstaltungen bevorzugen, die mir „nahe“ sind, sowohl menschlich als auch räumlich, einfach weil daraus eher weitere Kooperationen entstehen.

{{< figure src="/manchester_summer_school_2026.jpg" alt="Skyline von Manchester in der Abendsonne, mit dem Kimpton Clock Tower aus rotem Backstein und modernen Hochhäusern" caption="Manchester, zur Zeit der ELLIS Summer School." align="center" >}}

Meine Überraschung dieses Jahres war, wie viel Freude mir die Arbeit mit Studierenden macht. Nach einem ersten Seminarprojekt von [Maximilian Töpfer](https://www.linkedin.com/in/maximiliantoepfer/) und Jonathan Kästner habe ich schon bald Sarah Doeblers Bachelorarbeit betreut. Darin ging es um selbstüberwachtes Repräsentationslernen für Hautläsionen und um verschiedene Ansätze, den latenten Raum dabei zu strukturieren. Außerdem habe ich mit [Ghazal Mostofi](https://github.com/GhazalMst) und [Aljoscha Geier](https://github.com/aljge) an der EEG/EMG-Challenge gearbeitet. Die beiden waren aber rasch so eigenständig, dass es mir schwerfällt, mich als ihren „Betreuer“ zu bezeichnen.
{#studierende}

Andere anzuleiten, ihnen etwas beizubringen und ihre Arbeit zu bewerten, ist unglaublich erfüllend, wenn die andere Seite dabei wächst. Gleichzeitig sind mir dadurch meine eigenen Qualitätsmaßstäbe viel bewusster geworden. Ich möchte allen fünf dafür danken, dass sie mich auf dem Weg zu dieser Einsicht begleitet haben, und auch für ihr gelegentliches Verständnis dabei.

## Danke

<!-- EN 13:
None of this happened alone.
-->
Nichts davon habe ich allein geschafft.

<!-- EN 14:
Thank you, **[Nico Scherf](https://www.cbs.mpg.de/methods-and-development-groups/neural-data-science-and-statistical-computing)** and **[Bogdan Franczyk](https://www.wifa.uni-leipzig.de/institut-fuer-wirtschaftsinformatik/professuren/informationsmanagement/team)**, for your supervision and guidance.
-->
Danke an **[Nico Scherf](https://www.cbs.mpg.de/methods-and-development-groups/neural-data-science-and-statistical-computing)** und **[Bogdan Franczyk](https://www.wifa.uni-leipzig.de/institut-fuer-wirtschaftsinformatik/professuren/informationsmanagement/team)** für die Betreuung und Unterstützung.

<!-- EN 15:
Thank you, **[Jakob Steglich](https://www.linkedin.com/in/jakob-steglich-9863493b5/)**, **[Simon M. Hofmann](https://neural-data-science-lab.github.io/team/simon-hofmann)**, **[Mina Jamshidi Idaji](https://www.bifold.berlin/people/dr-mina-jamshidi-idaji.html)**, **[Shakiba Moradi](https://www.bifold.berlin/people/shakiba-moradi.html)** and **[Laure Ciernik](https://www.bifold.berlin/people/laure-ciernik.html)**, for your collaboration on our shared papers.
-->
Danke an **[Jakob Steglich](https://www.linkedin.com/in/jakob-steglich-9863493b5/)**, **[Simon M. Hofmann](https://neural-data-science-lab.github.io/team/simon-hofmann)**, **[Mina Jamshidi Idaji](https://www.bifold.berlin/people/dr-mina-jamshidi-idaji.html)**, **[Shakiba Moradi](https://www.bifold.berlin/people/shakiba-moradi.html)** und **[Laure Ciernik](https://www.bifold.berlin/people/laure-ciernik.html)** für die Zusammenarbeit an unseren gemeinsamen Papern.

<!-- EN 16:
Thank you, **[Aljoscha](https://github.com/aljge)**, **[Ghazal](https://github.com/GhazalMst)**, **[Abhilash](https://sowthewind-reapthewhirlwind.github.io/)** and **[Mahta](https://mahtaao.github.io/bio/)**, for the hours we spent on challenge brainstorms and submissions.
-->
Danke an **[Aljoscha](https://github.com/aljge)**, **[Ghazal](https://github.com/GhazalMst)**, **[Abhilash](https://sowthewind-reapthewhirlwind.github.io/)** und **[Mahta](https://mahtaao.github.io/bio/)** für die Stunden, die wir mit Brainstorming und Einreichungen für die Challenge verbracht haben.

<!-- EN 17:
Thank you, **Sarah Doebler**, **[Maximilian Töpfer](https://www.linkedin.com/in/maximiliantoepfer/)** and **Jonathan Kästner**, for (briefly) trusting me as your supervisor and corrector. I hope you learned as much from me as I did from you.
-->
Danke an **Sarah Doebler**, **[Maximilian Töpfer](https://www.linkedin.com/in/maximiliantoepfer/)** und **Jonathan Kästner**, die mir (kurzzeitig) als Betreuer und Korrektor vertraut haben. Ich hoffe, sie haben von mir so viel gelernt wie ich von ihnen.

<!-- EN 18:
And thank you, **[Ourania](https://www.linkedin.com/in/ourania-theologi)**, **[Pegah](https://neural-data-science-lab.github.io/team/pegah-einaliyan)**, **[Deniz](https://neural-data-science-lab.github.io/team/deniz-kucukahmetler)**, **[Nikola](https://www.cbs.mpg.de/person/nmilosevic/1683728)**, **[Kolya](https://neural-data-science-lab.github.io/team/kolya-lettl)**, **[Paula](https://neural-data-science-lab.github.io/team/paula-hagen)**, and all my other delightful colleagues at [ScaDS.AI](https://scads.ai/) and the [MPI CBS](https://www.cbs.mpg.de/methods-and-development-groups/neural-data-science-and-statistical-computing), for your input and company in everyday work. I feel extraordinarily privileged to work with such genuine people in the supportive environment we share.
-->
Und danke an **[Ourania](https://www.linkedin.com/in/ourania-theologi)**, **[Pegah](https://neural-data-science-lab.github.io/team/pegah-einaliyan)**, **[Deniz](https://neural-data-science-lab.github.io/team/deniz-kucukahmetler)**, **[Nikola](https://www.cbs.mpg.de/person/nmilosevic/1683728)**, **[Kolya](https://neural-data-science-lab.github.io/team/kolya-lettl)**, **[Paula](https://neural-data-science-lab.github.io/team/paula-hagen)**, **[Katja](https://seelikat.github.io/)**, **Leon**, **[Xia](https://neural-data-science-lab.github.io/team/xia-zhang)**, **[Karsten](https://neural-data-science-lab.github.io/team/kasten-mueller)**, **[Clara](https://www.linkedin.com/in/clara-joswig/)** und all die anderen wunderbaren Menschen am [ScaDS.AI](https://scads.ai/) und am [MPI CBS](https://www.cbs.mpg.de/methods-and-development-groups/neural-data-science-and-statistical-computing) für ihren Input und ihre Gesellschaft im Arbeitsalltag. Ich empfinde es als großes Privileg, mit so aufrichtigen Menschen in einem so unterstützenden Umfeld zusammenzuarbeiten.

<!-- EN 19:
On to year two.
-->
Auf ins zweite Jahr.
