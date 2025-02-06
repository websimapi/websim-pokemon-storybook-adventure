class PokemonStorybook {
  constructor() {
    this.pages = [
      {
        text: "In a world of Pokemon, a young trainer named Alex began their journey.",
        id: "journey-start"
      },
      {
        text: "Alex's first Pokemon was a brave Charmander, full of spirit and determination.",
        id: "brave-charmander"
      },
      {
        text: "Together, they explored forests, battled wild Pokemon, and made new friends.",
        id: "forest-exploration"
      },
      {
        text: "Their bond grew stronger with each challenge they faced.",
        id: "growing-bond"
      },
      {
        text: "The final chapter awaits - a grand adventure that will test their friendship.",
        id: "final-chapter"
      }
    ];
    this.currentPageIndex = 0;
    
    // Wait for DOM to be fully loaded before setting up listeners
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setupEventListeners());
    } else {
      this.setupEventListeners();
    }
  }

  setupEventListeners() {
    const loginBtn = document.getElementById('loginBtn');
    const autoNarrateBtn = document.getElementById('autoNarrateBtn');
    const nextPageBtn = document.getElementById('nextPageBtn');
    const usernameInput = document.getElementById('usernameInput');
    const passwordInput = document.getElementById('passwordInput');

    if (loginBtn) {
      loginBtn.addEventListener('click', () => {
        if (usernameInput && passwordInput) {
          this.login(usernameInput.value, passwordInput.value);
        }
      });
    }

    if (autoNarrateBtn) {
      autoNarrateBtn.addEventListener('click', () => this.autoNarrate());
    }

    if (nextPageBtn) {
      nextPageBtn.addEventListener('click', () => this.nextPage());
    }
  }

  login(username, password) {
    if (username && password) {
      const loginSection = document.getElementById('loginSection');
      const storySection = document.getElementById('storySection');
      
      if (loginSection && storySection) {
        loginSection.style.display = 'none';
        storySection.style.display = 'block';
        this.updateStoryDisplay();
      }
    } else {
      alert('Please enter both trainer name and trainer code');
    }
  }

  updateStoryDisplay() {
    const storyText = document.getElementById('storyText');
    const storyDisplay = document.getElementById('storyDisplay');
  
    if (!storyText || !storyDisplay) {
      console.error('Story display elements not found');
      return;
    }

    // Remove any previously generated image within the storyDisplay container
    const existingImg = storyDisplay.querySelector('img.story-image');
    if (existingImg) {
      existingImg.remove();
    }

    const currentPage = this.pages[this.currentPageIndex];
    // Update the story text element
    storyText.textContent = currentPage.text;

    // Create a new image element dynamically
    const img = document.createElement('img');
    // As per the logic: set the src to the current page's text,
    // the alt attribute to the same text, and assign a unique id.
    // Note: This assumes that the page's text represents a valid image URL.
    // If not, you might consider using a service like Unsplash:
    // img.src = `https://source.unsplash.com/400x300/?${encodeURIComponent(currentPage.text)}`;
    img.src = currentPage.text;
    img.alt = currentPage.text;
    img.id = `img-${currentPage.id}`;
    img.classList.add('story-image');

    // Insert the generated image at the beginning of the storyDisplay container
    storyDisplay.insertBefore(img, storyDisplay.firstChild);
  }

  nextPage() {
    if (this.currentPageIndex < this.pages.length - 1) {
      this.currentPageIndex++;
      this.updateStoryDisplay();
    } else {
      alert('You have reached the end of the story!');
    }
  }

  autoNarrate() {
    const synth = window.speechSynthesis;
    const currentPage = this.pages[this.currentPageIndex];
    const utterance = new SpeechSynthesisUtterance(currentPage.text);
    synth.speak(utterance);
  }
}

// Create instance after DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.storybook = new PokemonStorybook();
  });
} else {
  window.storybook = new PokemonStorybook();
}