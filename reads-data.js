// The Reads page. One entry per book on a shelf; add a new one at the top of its shelf.
//   title, by   what is printed on the cover and spine
//   src         small label at the top of the cover (venue, site name)
//   pages       sets how thick the book is (for a blog post, use minutes to read)
//   url         where "Read" on the back cover goes
//   note        back-cover text: what it is about, in a sentence or two
window.READS = [
  {
    id: 'blogs', name: 'Blogs', note: 'Posts and essays I read recently.',
    books: [
      { title: 'Popup Timer - Online floating timer and stopwatch', by: 'popup-timer.com', src: 'popup-timer.com', pages: 1, minutes: true,
        url: 'https://popup-timer.com/',
        note: 'Easily create a timer or stopwatch as a popup on your screen, directly from within your browser for free. Configure countdown time, alarm settings and more.' },
      { title: 'Greta’s \'read\' books on Goodreads (43 books)', by: 'Goodreads', src: 'Goodreads', pages: 1, minutes: true,
        url: 'https://www.goodreads.com/review/list/151120206?shelf=read',
        note: 'Greta has 43 books on their read shelf: 107 Days by Kamala Harris, Young Man in a Hurry: A Memoir of Discovery by Gavin Newsom, The Art of Power: My Stor...' },
      { title: 'Cloud Atlas', by: 'David Mitchell', src: 'Goodreads', pages: 509,
        url: 'https://www.goodreads.com/book/show/49628.Cloud_Atlas',
        note: 'A postmodern visionary who is also a master of styles o…' },
      { title: 'The Devil in the White City: Murder, Magic, and Madness at the Fair That Changed America', by: 'Erik Larson', src: 'Goodreads', pages: 464,
        url: 'https://www.goodreads.com/book/show/397483.The_Devil_in_the_White_City',
        note: 'Author Erik Larson imbues the incredible events surroun…' },
      { title: 'Cyber Shakedown', by: 'Citrini', src: 'citriniresearch.com', pages: 8, minutes: true,
        url: 'https://www.citriniresearch.com/p/cyber-shakedown',
        note: 'It’s Time to Freak Out (and Buy Our Stuff!)' },
    ],
  },
  {
    id: 'research', name: 'Research', note: 'Papers on my desk right now.',
    books: [
      { title: 'Longformer: The Long-Document Transformer', by: 'Beltagy, Peters, Cohan', src: 'arXiv 2004.05150', pages: 17,
        url: 'https://arxiv.org/abs/2004.05150',
        note: 'Transformer-based models are unable to process long sequences due to their self-attention operation, which scales quadratically with the sequence length.' },
      { title: 'Second-Best Trade Is Half Efficient in Multidimensional Markets', by: 'Bergemann, Cai, Wang, Wu, Xu', src: 'arXiv 2611.14489', pages: 29,
        url: 'https://arxiv.org/abs/2611.14489',
        note: 'At least half of the first-best gains from trade can always be achieved in multidimensional two-sided markets, by a mechanism that is incentive compatible, individually rational and budget balanced. The bound is already tight for one item and two traders.' },
      { title: 'Asymptotic Universal Alignment', by: 'Cai, Zheng', src: 'arXiv 2601.08777', pages: 36,
        url: 'https://arxiv.org/abs/2601.08777',
        note: 'Users disagree, so the model returns k candidate answers and each user picks one. The best possible win rate is k/(k+1), and standard alignment training wastes the extra samples because its outputs are not diverse.' },
      { title: 'Proving and Improving the Platonic Representation Hypothesis with JEPAs', by: 'Balestriero et al.', src: 'arXiv 2610.39302', pages: 37,
        url: 'https://arxiv.org/abs/2610.39302',
        note: 'JEPAs trained separately on different modalities learn the same representation up to one rotation when their positive pairs are two views of one scene. Next-token prediction gets there too, with about 42 times more data.' },
      { title: 'MoRSE: Mixture of Role-Subtask Experts', by: 'Li, Zhang, Zhang, He, van Dijk, Ying', src: 'arXiv 2608.09251', pages: 25,
        url: 'https://arxiv.org/abs/2608.09251',
        note: 'A multi-agent LLM system that splits a task into a graph of subtasks and gives each agent its own (role, subtask) LoRA expert, picked by a router and trained with a two-level policy-optimisation scheme.' },
      { title: 'DiscoLoop', by: 'Fu, Guo, Wang, Zhu, Lee, Jiao, Russell, Mei', src: 'arXiv 2607.00341', pages: 16,
        url: 'https://arxiv.org/abs/2607.00341',
        note: 'Two-hop reasoning inside a single forward pass. Looped Transformers find the bridge entity but hold it in a form the embedding layer cannot read; looping a discrete embedding channel beside the hidden state closes the gap.' },
      { title: 'Efficient World Models with Context-Aware Tokenization', by: 'Micheli, Alonso, Fleuret', src: 'arXiv 2406.19320', pages: 16,
        url: 'https://arxiv.org/abs/2406.19320',
        note: 'A world-model agent that encodes each frame as the change from the frames before it, so every step needs far fewer tokens and the model scales to visually harder environments.' },
      { title: 'Dream to Control', by: 'Hafner, Lillicrap, Ba, Norouzi', src: 'ICLR 2020', pages: 20,
        url: 'https://arxiv.org/abs/1912.01603',
        note: 'Dreamer. Learns a world model from images, then learns behaviours entirely from imagined rollouts in its latent space, sending value gradients back through the imagined trajectories.' },
    ],
  },
  {
    id: 'books', name: 'Books', note: 'Books I am reading.',
    books: [
      { title: 'Babel', by: 'R.F. Kuang', src: 'Goodreads', pages: 544,
        url: 'https://www.goodreads.com/book/show/57945316-babel',
        note: 'From award-winning author R. F. Kuang comes Babel, a hi…' },
    ],
  },
];
