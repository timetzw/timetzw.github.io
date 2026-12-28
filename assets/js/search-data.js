// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "Research",
          description: "My research sorted by year.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "news-i-ve-started-my-student-researcher-internship-at-solana-foundation",
          title: 'I’ve started my Student Researcher internship at Solana Foundation.',
          description: "",
          section: "News",},{id: "news-we-presented-our-hackathon-project-persisting-private-bittorrent-trackers-with-tees-at-the-ic3-blockchain-summer-camp-2025-with-françois-xavier-wicht-aviv-yaish-hang-yin-and-andrew-miller",
          title: 'We presented our hackathon project Persisting Private BitTorrent Trackers with TEEs at the...',
          description: "",
          section: "News",},{id: "news-i-will-be-presenting-privacy-preserving-inclusion-lists-at-taps-at-ncsu",
          title: 'I will be presenting Privacy-Preserving Inclusion Lists  at TAPS at NCSU.',
          description: "",
          section: "News",},{id: "news-our-paper-persistent-bittorrent-trackers-has-been-accepted-at-ieee-euro-s-amp-amp-p-2026",
          title: 'Our paper Persistent BitTorrent Trackers has been accepted at IEEE Euro S&amp;amp;amp;P 2026....',
          description: "",
          section: "News",},{id: "news-i-passed-my-preliminary-exam-and-am-now-a-phd-candidate",
          title: 'I passed my preliminary exam and am now a PhD candidate!',
          description: "",
          section: "News",},{id: "news-our-paper-persistent-bittorrent-trackers-has-also-been-accepted-at-sbc-2026",
          title: 'Our paper Persistent BitTorrent Trackers has also been accepted at SBC 2026!',
          description: "",
          section: "News",},{id: "news-i-presented-our-work-persistent-bittorrent-trackers-at-the-ic3-blockchain-summer-camp-2026",
          title: 'I presented our work Persistent BitTorrent Trackers at the IC3 Blockchain Summer Camp...',
          description: "",
          section: "News",},{id: "news-i-attended-the-casa-summer-school-2026-on-cryptography-and-distributed-computing-in-bochum-germany",
          title: 'I attended the CASA Summer School 2026 on Cryptography and Distributed Computing in...',
          description: "",
          section: "News",},{id: "news-our-paper-privacy-preserving-inclusion-lists-has-been-accepted-at-aft-2026",
          title: 'Our paper Privacy-Preserving Inclusion Lists has been accepted at AFT 2026!',
          description: "",
          section: "News",},{id: "news-i-ve-started-my-internship-at-nethermind",
          title: 'I’ve started my internship at Nethermind.',
          description: "",
          section: "News",},{id: "news-our-paper-spruce-scalable-multiparty-private-set-union-in-constant-rounds-is-available-on-eprint",
          title: 'Our paper SPRUCE: Scalable Multiparty Private Set Union in Constant Rounds is available...',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-an-overview-of-privacy-in-blockchain-systems-at-snz-holding",
          title: 'I gave a talk, An Overview of Privacy in Blockchain Systems, at SNZ...',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-on-out-of-band-data-delivery-for-shielded-transfers-to-the-ethereum-foundation",
          title: 'I gave a talk on out-of-band data delivery for shielded transfers to the...',
          description: "",
          section: "News",},{id: "news-our-paper-spruce-scalable-multiparty-private-set-union-in-constant-rounds-has-been-accepted-at-usenix-security-2027",
          title: 'Our paper SPRUCE: Scalable Multiparty Private Set Union in Constant Rounds has been...',
          description: "",
          section: "News",},{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/zhengwei-tong", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0006-9724-0837", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=E6fSNGUAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/Zhengwei_Tong", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
