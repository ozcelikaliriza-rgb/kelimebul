/**
 * Game Sound Manager
 */

export const SOUND_URLS = {
  keyPress: "https://assets.mixkit.co/sfx/preview/mixkit-mechanical-keyboard-single-hit-817.mp3",
  correctWord: "https://assets.mixkit.co/sfx/preview/mixkit-winning-chime-2064.mp3",
  wrongWord: "https://assets.mixkit.co/sfx/preview/mixkit-wrong-answer-buzzer-954.mp3",
  gameOver: "https://assets.mixkit.co/sfx/preview/mixkit-game-over-dark-orchestra-633.mp3",
};

class SoundManager {
  private players: Record<string, HTMLAudioElement> = {};

  constructor() {
    if (typeof window !== "undefined") {
      Object.entries(SOUND_URLS).forEach(([name, url]) => {
        this.players[name] = new Audio(url);
        this.players[name].preload = "auto";
      });
    }
  }

  play(name: keyof typeof SOUND_URLS) {
    const player = this.players[name];
    if (player) {
      player.currentTime = 0;
      player.play().catch(() => {
        // Ignore errors from browser autoplay policies
      });
    }
  }
}

export const sounds = new SoundManager();
