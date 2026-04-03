const pageData = {
  "wake-up": {
    tag: "Morning love note",
    title: "Open me when you wake up",
    intro: "A soft page for the first quiet minutes of your day. Open it whenever morning feels slow, gentle, or in need of a little extra love.",
    buttonLabel: "Open today's note",
    shortMessages: [
      "Good morning, my love. You're my favorite reason to smile.",
      "Rise and shine, beautiful. The world is brighter with you in it.",
      "I hope your day starts as softly as my thoughts of you.",
      "Waking up is easier knowing you exist.",
      "Morning, my heart. I wish I was there to hold you."
    ],
    paragraphs: [
      "Good morning, my love. As the day begins, I just want you to remember how special you are to me. Even before the sun rises fully, my heart is already thinking of you. I hope today treats you gently and gives you reasons to smile.",
      "If I could, I'd wake up next to you every day, just to see your sleepy face and hear your quiet morning voice. There's something so peaceful about the thought of starting every day with you.",
      "A new day means new chances, new smiles, and new moments but no matter what changes, my love for you stays the same. Constant, warm, and always yours.",
      "I hope your morning feels light, your thoughts feel calm, and your heart feels loved because you are, more than you know.",
      "Even from afar, I'm sending you a soft good morning kiss and a reminder: you matter, you're loved, and I'm always thinking of you."
    ]
  },
  "napping": {
    tag: "Resting note",
    title: "Open me when you're napping",
    intro: "A little softness for your resting hours. Open this page when your eyes are heavy and the world needs to quiet down for a while.",
    buttonLabel: "Open a sleepy note",
    shortMessages: [
      "Sleep well, my love. You deserve this peace.",
      "Even in your dreams, I hope you feel loved.",
      "Rest gently, I'm right here thinking of you.",
      "Close your eyes, I'll guard your peace.",
      "You look cutest when you're resting even if I can't see you."
    ],
    paragraphs: [
      "Rest, my love. Let everything slow down for a moment. You've done enough, you've been enough, and now it's time to just breathe and exist peacefully.",
      "I wish I could sit beside you while you nap, just watching over you quietly, making sure nothing disturbs your rest. You deserve that kind of care.",
      "Sleep is where the world softens, and I hope your dreams are filled with calm, warmth, and maybe a little bit of me.",
      "Don't worry about anything right now. Just rest your mind and body. I'll be here when you wake up, just like always.",
      "There's something so comforting about knowing you're resting like the world paused just to give you a moment of softness."
    ]
  },
  "hungry": {
    tag: "Care note",
    title: "Open me when you're hungry",
    intro: "A warm reminder that being cared for includes the small things too. Open this one when you need comfort, food, and a little affection with it.",
    buttonLabel: "Open a warm note",
    shortMessages: [
      "Eat something, my love. Take care of yourself.",
      "Don't skip meals, you're too important.",
      "I'd share my food with you any day.",
      "Eat well, so you have energy to smile.",
      "I wish I could cook for you right now."
    ],
    paragraphs: [
      "Please eat something, okay? Taking care of yourself matters to me more than you know. You deserve to feel full, energized, and okay.",
      "One day, I want us to sit together, sharing food, laughing, and stealing bites from each other's plates. Until then, eat well for me.",
      "Every meal you take is a small act of love toward yourself and I love that for you.",
      "I wish I could bring you something warm right now, sit next to you, and make sure you're okay. Just know I'm thinking of you while you eat.",
      "Don't forget: your body deserves care, your heart deserves love, and I want both for you always."
    ]
  },
  "miss-me": {
    tag: "Missing you note",
    title: "Open me when you miss me",
    intro: "For the ache, the tenderness, and the moments when distance feels louder than usual. Open this when you want something soft to meet you there.",
    buttonLabel: "Open a missing-you note",
    shortMessages: [
      "I miss you too... always.",
      "You're never far from my heart.",
      "Missing you just means I love you deeply.",
      "I carry you with me everywhere.",
      "I wish I was with you right now."
    ],
    paragraphs: [
      "Missing you feels like a quiet ache, but it's also a reminder of how much you mean to me. You're always on my mind, in the smallest moments.",
      "If I could, I'd close the distance instantly just to be near you, even if it's just to sit in silence together.",
      "You're in my thoughts, my heart, and everything in between. Even when we're apart, you're still a part of me.",
      "Missing you isn't easy but loving you makes it worth it every time.",
      "No matter where you are, just know there's someone here thinking about you, caring for you, and loving you deeply."
    ]
  },
  "want-me": {
    tag: "Closer note",
    title: "Open me when you want me",
    intro: "For the moments when closeness is all you want. This page is soft, intimate, and meant to feel like a hand reaching back for yours.",
    buttonLabel: "Open a closer note",
    shortMessages: [
      "I'm yours, always.",
      "You don't have to reach far, I'm already here.",
      "I want you just as much.",
      "You have all of me.",
      "Come closer... even if it's just in thought."
    ],
    paragraphs: [
      "When you want me, just remember you already have me. My heart chose you, and it hasn't changed since.",
      "There's something about you that pulls me in every time, something I never want to escape from.",
      "If I were there, I'd hold you close and remind you that you're not alone in this feeling I'm right here with you.",
      "You don't need to wonder if I feel it too I do. Always.",
      "My love for you isn't distant or quiet it's present, real, and always reaching back to you."
    ]
  },
  "locked-memories": {
    tag: "Hidden note",
    title: "Open me: Locked memories",
    intro: "Some things feel sweeter with a little mystery. This page starts closed on purpose, then opens into one of your hidden little memory notes.",
    buttonLabel: "Unlock",
    shortMessages: [
      "Some memories are worth the wait.",
      "Not everything beautiful opens right away.",
      "This one is special... just wait.",
      "A little mystery, just for you.",
      "Something meaningful is waiting here."
    ],
    paragraphs: [
      "Some things are too special to rush. This space holds something meaningful, something that deserves the right moment.",
      "Not every memory needs to be opened immediately. Some are meant to build anticipation, to feel deeper when they finally reveal themselves.",
      "There's something here that carries a piece of us and when it opens, I hope it makes your heart feel full.",
      "This is more than just a message it's a feeling waiting to be experienced at the right time.",
      "When this finally unlocks, I hope it reminds you of something beautiful something real between us."
    ],
    locked: true
  }
};

const heartsLayer = document.getElementById("hearts-layer");
const modal = document.getElementById("note-modal");
const modalMini = document.getElementById("modal-mini");
const modalMessage = document.getElementById("modal-message");
const modalParagraph = document.getElementById("modal-paragraph");
const modalClose = document.getElementById("modal-close");
const openNoteButton = document.getElementById("open-note-button");
const revealCard = document.getElementById("reveal-card");
const revealMessage = document.getElementById("reveal-message");
const revealParagraph = document.getElementById("reveal-paragraph");
const memoryGallery = document.getElementById("memory-gallery");
const pageKey = document.body.dataset.page;
const page = pageData[pageKey];

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function createHeart(xPosition) {
  if (!heartsLayer) {
    return;
  }

  const heart = document.createElement("span");
  heart.className = "heart";
  const size = 12 + Math.random() * 22;
  heart.style.left = xPosition ?? `${Math.random() * 100}%`;
  heart.style.width = `${size}px`;
  heart.style.height = `${size}px`;
  heart.style.animationDuration = `${6 + Math.random() * 5}s`;
  heart.style.animationDelay = `${Math.random() * 1.2}s`;
  heart.style.setProperty("--drift-x", `${-50 + Math.random() * 100}px`);
  heart.style.setProperty("--scale-end", `${0.8 + Math.random() * 0.8}`);
  heartsLayer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}

function pulseOfLove(burstCount = 10) {
  for (let index = 0; index < burstCount; index += 1) {
    const spread = 40 + Math.random() * 20;
    createHeart(`calc(50% + ${(Math.random() - 0.5) * spread}%)`);
  }
}

function openModal(shortMessage, paragraph, tagText) {
  if (!modal) {
    return;
  }

  modalMini.textContent = tagText;
  modalMessage.textContent = shortMessage;
  modalParagraph.textContent = paragraph;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  pulseOfLove(12);
}

function closeModal() {
  if (!modal) {
    return;
  }

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function showRandomNote() {
  if (!page) {
    return;
  }

  const shortMessage = pickRandom(page.shortMessages);
  const paragraph = pickRandom(page.paragraphs);

  if (page.locked && revealCard) {
    revealCard.classList.add("is-visible");
    revealMessage.textContent = shortMessage;
    revealParagraph.textContent = paragraph;
    if (memoryGallery) {
      memoryGallery.classList.add("is-visible");
      memoryGallery.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
    }
  }

  openModal(shortMessage, paragraph, page.tag);
}

function fillPageContent() {
  if (!page) {
    return;
  }

  const tag = document.getElementById("page-tag");
  const title = document.getElementById("page-title");
  const intro = document.getElementById("page-intro");
  const buttonLabel = document.getElementById("button-label");
  const sideTitle = document.getElementById("side-title");
  const sideCopy = document.getElementById("side-copy");
  const lockedNote = document.getElementById("locked-note");
  const lockedNoteText = document.getElementById("locked-note-text");

  if (tag) {
    tag.textContent = page.tag;
  }
  if (title) {
    title.textContent = page.title;
  }
  if (intro) {
    intro.textContent = page.intro;
  }
  if (buttonLabel) {
    buttonLabel.textContent = page.buttonLabel;
  }
  if (sideTitle) {
    sideTitle.textContent = page.locked ? "A little mystery" : "A soft reminder";
  }
  if (sideCopy) {
    sideCopy.textContent = page.locked
      ? "This page begins with the door gently closed. When you are ready, unlock it and let one hidden memory find you."
      : "Each time you open the note, the page picks a different message and paragraph, like a tiny digital love letter written again just for that moment.";
  }
  if (lockedNote && lockedNoteText) {
    if (page.locked) {
      lockedNote.hidden = false;
      lockedNoteText.textContent = pickRandom(page.shortMessages);
    } else {
      lockedNote.hidden = true;
    }
  }
}

function revealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) {
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  items.forEach((item) => {
    if (!item.classList.contains("is-visible")) {
      observer.observe(item);
    }
  });
}

if (page) {
  fillPageContent();
}

if (openNoteButton) {
  openNoteButton.addEventListener("click", showRandomNote);
}

if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

window.setInterval(() => {
  createHeart();
}, 900);

revealOnScroll();
pulseOfLove(8);
