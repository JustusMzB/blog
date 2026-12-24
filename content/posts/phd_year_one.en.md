---
date: 2026-12-19
title: "One Year of PhD: A Look Back"
description: "Two NeurIPS contributions, a top-10 challenge placement, a state-of-the-art EEG pretraining corpus, five students, and the people who made it happen."
draft: false
author: "Justus Meyer zu Bexten"
tags: [PhD, Machine Learning, Data Science, NeurIPS, EEG, Teaching, Personal]
keywords: [Justus Meyer zu Bexten, PhD, NeurIPS 2026, EEG foundation models, EEG pretraining corpus, ScaDS.AI, MPI CBS]
---

My first year of PhD is nearing its end, so it's time for a look back. I started writing this on my 35-hour journey home from [NeurIPS](https://neurips.cc/Conferences/2026) in Sydney, so things seem to be going well enough.

{{< figure src="/sydney_opera_house_2026.jpg" alt="Justus sitting on the harbour wall in Sydney, with the Opera House across the water" caption="Sydney, with the Opera House across the harbour." width="480" align="center" >}}

The year in short:

- **[2 contributions at NeurIPS Sydney](#neurips-sydney)** ([overview](/nips/))
- **[Top-10 placement](#eeg-emg-challenge)** in an international [EEG/EMG competition](https://neural-interfaces26.github.io/)
- **[2 contributions at smaller events](#beyond-neurips)**, at [BIFOLD](https://www.bifold.berlin/) in Berlin and the [ELLIS Unit Manchester](https://www.ellismcr.org/)
- **A state-of-the-art [EEG pretraining corpus](#neurips-contributions)** ([🤗 dataset](https://huggingface.co/datasets/mpi-cbs-neurodslab/eeg-30k-pretraining-corpus)), assembled and shared with the community
- **[5 students](#students)** supervised or collaborated with in thesis, seminar or other projects

All of it with the many people I met along the way. They get [their own section](#thank-you) at the end.

## NeurIPS Sydney

{{< video src="/germany_to_sydney_2026.mp4" poster="/germany_to_sydney_2026_poster.jpg" label="Justus walking through wintry Germany with his luggage, then arriving at the sunny harbour in Sydney" caption="Leaving Germany, arriving in Sydney." width="360" >}}

I closed the year at NeurIPS Sydney with [two accepted contributions](/nips/), and a state-of-the-art EEG pretraining corpus in tow:

- **[From Clever Hans to Hypotheses: Interpreting EEG Foundational Transformers with LRP](/nips/lrp/)** ([arXiv](https://arxiv.org/abs/2605.11885), [code](https://github.com/JustusMzB/interpreting_eeg_foundational_transformers_with_lrp), [🤗 demo](https://justusmzb-labram-attnlrp-physiomi.static.hf.space/)). We use attention-aware layer-wise relevance propagation to look inside EEG foundation models. It both exposes "Clever Hans" shortcuts, where a motor-imagery model leans on eye movements instead of motor activity, and surfaces new, biologically plausible hypotheses.
- **[Representational and Functional Robustness to Electrode Montages in EEG Foundation Models](/nips/montage/)** ([arXiv](https://arxiv.org/abs/2609.36288)), led by [Jakob Steglich](https://www.linkedin.com/in/jakob-steglich-9863493b5/). We ask whether EEG foundation models actually stay stable when the electrode setup changes, and find that this depends as much on how embeddings are aggregated as on the encoder itself.
- Bonus: **[EEG 30K Pretraining Corpus](/nips/eeg30k/)** ([🤗 dataset](https://huggingface.co/datasets/mpi-cbs-neurodslab/eeg-30k-pretraining-corpus)): 30,788 subjects, 30,767 hours, gathered from 551 public datasets. If you are thinking about pretraining but don't want to gather the data yourself, this is for you.
{#neurips-contributions}

Meeting many of the researchers in my field in person, at this point in my PhD, was an incredible opportunity. I am looking forward to possible collaborations, and to reading upcoming works with a whole new layer of context.

{{< figure src="/neurips_2026_poster_hall.jpg" alt="Justus on a balcony above the crowded NeurIPS poster hall" caption="Above the NeurIPS 2026 poster hall in Sydney." width="480" align="center" >}}

NeurIPS was also my first contact with the A* submission and reviewing process. It offered tough feedback on my work, but also more realistic expectations for the future. Nobody from the field will be surprised by this part: looking at my colleagues' submissions next to the posters at the conference, it became clear that the quality of the work is correlated with the reviews' outcomes, though with undeniable variability. Observing this first-hand is something different from just hearing it from colleagues.

The conference also hosted this year's [EEG/EMG Foundation Challenge](https://neural-interfaces26.github.io/), as part of its Brain and Body Workshop. Our collaborating team with [UCF](https://www.ucf.edu/) and [Mila](https://mila.quebec/en) secured **6th place in Track 4** ([leaderboard](https://neural-interfaces26.github.io/leaderboard.html)). Not enough for an award, but a great lesson in international and cross-institutional teamwork. Thanks to [Abhilash](https://sowthewind-reapthewhirlwind.github.io/), [Mahta](https://mahtaao.github.io/bio/), Ghazal and Aljoscha for the ideas, the exchange, and also the raw working hours that we shared on this.
{#eeg-emg-challenge}

## Beyond NeurIPS

I also presented earlier versions of this work at the [AI to Accelerate Scientific Understanding](https://www.bifold.berlin/news-events/events/ai-to-accelerate-scientific-discovery) workshop by [BIFOLD](https://www.bifold.berlin/) and ELLIS Unit Berlin, and at the [Summer School on Machine Learning for Healthcare and Biology](https://www.ellismcr.org/summerschool) of the [ELLIS Unit Manchester](https://www.ellismcr.org/). Both offer much more direct feedback than a large conference. Going forward, I'll prefer venues that are "close" to me, both in terms of relationships and location, simply because further collaborations are more likely to come out of them.

{{< figure src="/manchester_summer_school_2026.jpg" alt="Manchester skyline in evening sun, with the red-brick Kimpton Clock Tower and modern high-rises" caption="Manchester, during the ELLIS summer school." align="center" >}}

This year's surprise was how much I enjoy working with students. After supervising an initial seminar project by [Maximilian Töpfer](https://www.linkedin.com/in/maximiliantoepfer/) and Jonathan Kästner, I quickly started supervising Sarah Doebler's bachelor thesis on self-supervised representation learning for skin lesions, using various approaches to structuring the latent space. I also collaborated with [Ghazal Mostofi](https://github.com/GhazalMst) and [Aljoscha Geier](https://github.com/aljge) on the EEG/EMG challenge, though their initiative makes it hard to call myself their "supervisor".
{#students}

Teaching, leading and evaluating others is deeply fulfilling when the other side grows in the process, and it has made my own standards of quality far more explicit to me. I'm grateful to all five of them for pushing me there.

## Thank you

None of this happened alone.

Thank you, **[Nico Scherf](https://www.cbs.mpg.de/methods-and-development-groups/neural-data-science-and-statistical-computing)** and **[Bogdan Franczyk](https://www.wifa.uni-leipzig.de/institut-fuer-wirtschaftsinformatik/professuren/informationsmanagement/team)**, for your supervision and guidance.

Thank you, **[Jakob Steglich](https://www.linkedin.com/in/jakob-steglich-9863493b5/)**, **[Simon M. Hofmann](https://neural-data-science-lab.github.io/team/simon-hofmann)**, **[Mina Jamshidi Idaji](https://www.bifold.berlin/people/dr-mina-jamshidi-idaji.html)**, **[Shakiba Moradi](https://www.bifold.berlin/people/shakiba-moradi.html)** and **[Laure Ciernik](https://www.bifold.berlin/people/laure-ciernik.html)**, for your collaboration on our shared papers.

Thank you, **[Aljoscha](https://github.com/aljge)**, **[Ghazal](https://github.com/GhazalMst)**, **[Abhilash](https://sowthewind-reapthewhirlwind.github.io/)** and **[Mahta](https://mahtaao.github.io/bio/)**, for the hours we spent on challenge brainstorms and submissions.

Thank you, **Sarah Doebler**, **[Maximilian Töpfer](https://www.linkedin.com/in/maximiliantoepfer/)** and **Jonathan Kästner**, for (briefly) trusting me as your supervisor and corrector. I hope you learned as much from me as I did from you.

And thank you, **[Ourania](https://www.linkedin.com/in/ourania-theologi)**, **[Pegah](https://neural-data-science-lab.github.io/team/pegah-einaliyan)**, **[Deniz](https://neural-data-science-lab.github.io/team/deniz-kucukahmetler)**, **[Nikola](https://www.cbs.mpg.de/person/nmilosevic/1683728)**, **[Kolya](https://neural-data-science-lab.github.io/team/kolya-lettl)**, **[Paula](https://neural-data-science-lab.github.io/team/paula-hagen)**, **[Katja](https://seelikat.github.io/)**, **Leon**, **[Xia](https://neural-data-science-lab.github.io/team/xia-zhang)**, **[Karsten](https://neural-data-science-lab.github.io/team/kasten-mueller)**, **[Clara](https://www.linkedin.com/in/clara-joswig/)**, and all my other delightful colleagues at [ScaDS.AI](https://scads.ai/) and the [MPI CBS](https://www.cbs.mpg.de/methods-and-development-groups/neural-data-science-and-statistical-computing), for your input and company in everyday work. I feel extraordinarily privileged to work with such genuine people in the supportive environment we share.

On to year two.
